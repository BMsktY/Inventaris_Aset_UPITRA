const http = require("node:http");
const { spawn } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { blocksLastAdminDemotion } = require("./functions/admin-account-policy");

const root = path.resolve(__dirname, "www");
const preferredPort = Number(process.env.PORT) || 8000;
const allowPortFallback = !process.env.PORT;
const packageMetadata = require("./package.json");
const startedAt = Date.now();
const maxAdminRequestBytes = 16 * 1024;
let firebaseAdminServices;
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ttf": "font/ttf"
};

function hasFirebaseConfiguration() {
  const configPath = path.resolve(__dirname, "www/js/firebase-config.js");
  if (!fs.existsSync(configPath)) return false;
  const source = fs.readFileSync(configPath, "utf8");
  const config = source.match(/const FIREBASE_CONFIG = \{([\s\S]*?)\};/);
  if (!config) return false;

  return ["apiKey", "authDomain", "projectId", "storageBucket", "appId"]
    .every((key) => new RegExp(`${key}:\\s*"[^"\\s]+"`).test(config[1]));
}

const progressChecks = [
  {
    id: "web",
    label: "Aplikasi web",
    description: "Halaman dan logika inventaris tersedia.",
    files: ["www/index.html", "www/js/app.js"]
  },
  {
    id: "firebase",
    label: "Firebase dan sinkronisasi",
    description: "SDK, konfigurasi, layanan sinkronisasi, dan rules tersedia.",
    files: [
      "www/js/firebase-sdk.js",
      "www/js/firebase-config.js",
      "www/js/sync-service.js",
      "firestore.rules",
      "storage.rules"
    ],
    validate: hasFirebaseConfiguration
  },
  {
    id: "api",
    label: "API server dan akun Admin",
    description: "Endpoint pemantauan dan pengelolaan akun tersedia.",
    files: ["server.js", "package.json"],
    validate: () => Boolean(packageMetadata.dependencies && packageMetadata.dependencies["firebase-admin"])
  },
  {
    id: "cordova",
    label: "Cordova Android",
    description: "Konfigurasi aplikasi dan plugin kamera tersedia.",
    files: ["config.xml", "plugins/cordova-plugin-camera/plugin.xml"]
  }
];

function sendJson(request, response, statusCode, data) {
  response.writeHead(statusCode, {
    "Cache-Control": "no-store",
    "Content-Type": "application/json; charset=utf-8"
  });
  response.end(request.method === "HEAD" ? undefined : JSON.stringify(data));
}

function getFirebaseProjectId() {
  if (process.env.FIREBASE_PROJECT_ID) return process.env.FIREBASE_PROJECT_ID;
  const configPath = path.resolve(__dirname, "www/js/firebase-config.js");
  const source = fs.readFileSync(configPath, "utf8");
  const match = source.match(/projectId:\s*"([^"]+)"/);
  if (!match) throw new Error("FIREBASE_PROJECT_ID belum diatur.");
  return match[1];
}

function getLocalAdminCredentialsError() {
  const serviceAccountPath = process.env.GOOGLE_APPLICATION_CREDENTIALS;
  if (serviceAccountPath) {
    return fs.existsSync(path.resolve(serviceAccountPath))
      ? null
      : "File pada GOOGLE_APPLICATION_CREDENTIALS tidak ditemukan.";
  }

  const cloudRuntime = process.env.K_SERVICE
    || process.env.FUNCTION_TARGET
    || process.env.GAE_ENV
    || process.env.GCE_METADATA_HOST;
  if (cloudRuntime) return null;

  const gcloudConfigDirectory = process.env.CLOUDSDK_CONFIG
    ? path.resolve(process.env.CLOUDSDK_CONFIG)
    : process.env.APPDATA
      ? path.join(process.env.APPDATA, "gcloud")
      : path.join(os.homedir(), ".config", "gcloud");
  const applicationDefaultCredentials = path.join(
    gcloudConfigDirectory,
    "application_default_credentials.json"
  );
  return fs.existsSync(applicationDefaultCredentials)
    ? null
    : "Kredensial Firebase Admin belum ditemukan. Atur GOOGLE_APPLICATION_CREDENTIALS ke service-account JSON di luar repository, atau jalankan gcloud auth application-default login.";
}

function getFirebaseAdminServices() {
  if (firebaseAdminServices) return firebaseAdminServices;
  const credentialsError = getLocalAdminCredentialsError();
  if (credentialsError) {
    throw createApiError(503, "admin/credentials-missing", credentialsError);
  }

  const { applicationDefault, getApps, initializeApp } = require("firebase-admin/app");
  const { getAuth } = require("firebase-admin/auth");
  const { FieldValue, getFirestore } = require("firebase-admin/firestore");
  const app = getApps().length
    ? getApps()[0]
    : initializeApp({
      credential: applicationDefault(),
      projectId: getFirebaseProjectId()
    });

  firebaseAdminServices = {
    auth: getAuth(app),
    db: getFirestore(app),
    FieldValue
  };
  return firebaseAdminServices;
}

function createApiError(statusCode, code, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  error.code = code;
  return error;
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    const contentType = String(request.headers["content-type"] || "");
    if (!/^application\/json(?:\s*;|$)/i.test(contentType)) {
      reject(createApiError(415, "invalid-content-type", "Permintaan harus menggunakan JSON."));
      return;
    }

    let size = 0;
    let tooLarge = false;
    const chunks = [];
    request.on("data", (chunk) => {
      size += chunk.length;
      if (size > maxAdminRequestBytes) {
        tooLarge = true;
        chunks.length = 0;
        return;
      }
      if (!tooLarge) chunks.push(chunk);
    });
    request.on("end", () => {
      if (tooLarge) {
        reject(createApiError(413, "request-too-large", "Data permintaan terlalu besar."));
        return;
      }

      try {
        const data = JSON.parse(Buffer.concat(chunks).toString("utf8"));
        if (!data || typeof data !== "object" || Array.isArray(data)) {
          throw new Error("JSON body harus berupa objek.");
        }
        resolve(data);
      } catch (error) {
        reject(createApiError(400, "invalid-json", "Data permintaan tidak valid."));
      }
    });
    request.on("error", reject);
  });
}

function getBearerToken(request) {
  const authorization = String(request.headers.authorization || "");
  const tokenMatch = authorization.match(/^Bearer\s+(.+)$/i);
  if (!tokenMatch) {
    throw createApiError(401, "unauthenticated", "Silakan masuk terlebih dahulu.");
  }
  return tokenMatch[1];
}

async function requireAdmin(token, services) {
  let decodedToken;
  try {
    decodedToken = await services.auth.verifyIdToken(token);
  } catch (error) {
    throw createApiError(401, "unauthenticated", "Sesi login tidak valid atau sudah kedaluwarsa.");
  }

  const profile = await services.db.collection("users").doc(decodedToken.uid).get();
  if (!profile.exists || profile.data().role !== "admin") {
    throw createApiError(403, "permission-denied", "Hanya Admin yang dapat mengelola akun.");
  }
  return { uid: decodedToken.uid };
}

function sendAdminApiError(response, error) {
  const authErrors = {
    "auth/email-already-exists": { status: 409, message: "Email sudah digunakan akun lain." },
    "auth/uid-already-exists": { status: 409, message: "UID akun sudah digunakan." },
    "auth/invalid-email": { status: 400, message: "Email tidak valid." },
    "auth/invalid-password": { status: 400, message: "Kata sandi minimal 6 karakter." },
    "auth/weak-password": { status: 400, message: "Kata sandi minimal 6 karakter." },
    "auth/user-not-found": { status: 404, message: "Akun autentikasi tidak ditemukan." }
  };
  const mapped = authErrors[error.code];
  const statusCode = error.statusCode || (mapped && mapped.status) || 500;
  const message = error.statusCode
    ? error.message
    : mapped
      ? mapped.message
      : "Operasi akun gagal. Periksa kredensial Firebase Admin dan log server.";

  if (statusCode >= 500) {
    console.error("[Admin API] Operasi akun gagal.", { code: error.code || "server/unknown" });
  }
  response.writeHead(statusCode, {
    "Cache-Control": "no-store",
    "Content-Type": "application/json; charset=utf-8"
  });
  response.end(JSON.stringify({
    error: message,
    code: error.code || "internal"
  }));
}

async function handleAdminUpsert(request, response) {
  try {
    const token = getBearerToken(request);
    const services = getFirebaseAdminServices();
    const actor = await requireAdmin(token, services);
    const data = await readJsonBody(request);
    if (typeof data.name !== "string" || !data.name.trim()) {
      throw createApiError(400, "invalid-argument", "Nama wajib diisi.");
    }
    if (typeof data.email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      throw createApiError(400, "invalid-argument", "Email tidak valid.");
    }
    if (typeof data.unit !== "string" || !data.unit.trim()) {
      throw createApiError(400, "invalid-argument", "Unit wajib diisi.");
    }
    if (!["admin", "user"].includes(data.role)) {
      throw createApiError(400, "invalid-argument", "Peran akun tidak valid.");
    }
    if (data.uid !== undefined && data.uid !== null && typeof data.uid !== "string") {
      throw createApiError(400, "invalid-argument", "UID akun tidak valid.");
    }
    if (data.password !== undefined && data.password !== "" &&
        (typeof data.password !== "string" || data.password.length < 6)) {
      throw createApiError(400, "invalid-argument", "Kata sandi minimal 6 karakter.");
    }

    const uid = data.uid || null;
    if (uid === actor.uid && data.role !== "admin") {
      throw createApiError(400, "invalid-argument", "Admin yang sedang digunakan tidak dapat mengubah perannya sendiri.");
    }
    const email = data.email.trim().toLowerCase();
    const name = data.name.trim();
    const profileRef = uid ? services.db.collection("users").doc(uid) : null;
    let userRecord;
    let createdAuthUser = false;
    let createdAt = services.FieldValue.serverTimestamp();

    if (uid) {
      const oldProfile = await profileRef.get();
      if (oldProfile.exists && oldProfile.data().role === "admin" && data.role !== "admin") {
        const admins = await services.db.collection("users").where("role", "==", "admin").limit(2).get();
        if (blocksLastAdminDemotion(oldProfile.data().role, data.role, admins.size)) {
          throw createApiError(409, "failed-precondition", "Admin terakhir tidak dapat diturunkan perannya.");
        }
      }
      userRecord = await services.auth.updateUser(uid, {
        email,
        displayName: name,
        ...(typeof data.password === "string" && data.password.length >= 6
          ? { password: data.password }
          : {})
      });
      if (oldProfile.exists && oldProfile.data().createdAt) {
        createdAt = oldProfile.data().createdAt;
      }
    } else {
      if (typeof data.password !== "string" || data.password.length < 6) {
        throw createApiError(400, "invalid-argument", "Kata sandi wajib diisi dan minimal 6 karakter untuk akun baru.");
      }
      userRecord = await services.auth.createUser({ email, displayName: name, password: data.password });
      createdAuthUser = true;
    }

    try {
      await services.db.collection("users").doc(userRecord.uid).set({
        uid: userRecord.uid,
        name,
        email,
        unit: data.unit.trim(),
        role: data.role,
        createdAt,
        updatedAt: services.FieldValue.serverTimestamp()
      });
    } catch (error) {
      if (createdAuthUser) {
        try {
          await services.auth.deleteUser(userRecord.uid);
        } catch (cleanupError) {
          console.error("[Admin API] Gagal membatalkan akun Auth setelah profil gagal disimpan.", {
            code: cleanupError.code || "auth/unknown"
          });
          throw createApiError(
            500,
            "profile-rollback-failed",
            "Profil gagal disimpan dan akun autentikasi belum dapat dibatalkan. Hubungi administrator."
          );
        }
      }
      throw createApiError(
        500,
        "profile-write-failed",
        "Profil akun gagal disimpan. Periksa koneksi Firestore dan log server."
      );
    }

    sendJson(request, response, 200, { uid: userRecord.uid });
  } catch (error) {
    sendAdminApiError(response, error);
  }
}

async function handleAdminDelete(request, response, uid) {
  try {
    const token = getBearerToken(request);
    const services = getFirebaseAdminServices();
    const actor = await requireAdmin(token, services);
    if (!uid || uid === actor.uid) {
      throw createApiError(400, "invalid-argument", "Akun ini tidak dapat dihapus.");
    }

    const profileRef = services.db.collection("users").doc(uid);
    const profile = await profileRef.get();
    if (!profile.exists) {
      throw createApiError(404, "not-found", "Profil akun tidak ditemukan.");
    }
    if (profile.data().role === "admin") {
      const admins = await services.db.collection("users").where("role", "==", "admin").limit(2).get();
      if (admins.size <= 1) {
        throw createApiError(409, "failed-precondition", "Admin terakhir tidak dapat dihapus.");
      }
    }

    try {
      await services.auth.deleteUser(uid);
    } catch (error) {
      if (error.code !== "auth/user-not-found") throw error;
    }
    await profileRef.delete();
    sendJson(request, response, 200, { uid });
  } catch (error) {
    sendAdminApiError(response, error);
  }
}

function getProgress() {
  const checks = progressChecks.map(({ id, label, description, files, validate }) => {
    const ready = files.every((file) => fs.existsSync(path.resolve(__dirname, file)))
      && (!validate || validate());
    return { id, label, description, status: ready ? "ready" : "incomplete" };
  });
  const completed = checks.filter((check) => check.status === "ready").length;

  return {
    status: completed === checks.length ? "ready" : "incomplete",
    completed,
    total: checks.length,
    percentage: Math.round((completed / checks.length) * 100),
    checks,
    note: "Status ini memeriksa kesiapan berkas integrasi. Koneksi Firebase diverifikasi oleh aplikasi setelah pengguna masuk."
  };
}

function openBrowser(url) {
  if (process.env.BROWSER === "none") return;

  const command = process.platform === "win32"
    ? "cmd.exe"
    : process.platform === "darwin" ? "open" : "xdg-open";
  const args = process.platform === "win32" ? ["/c", "start", "", url] : [url];
  const browser = spawn(command, args, { detached: true, stdio: "ignore", windowsHide: true });
  browser.once("error", (error) => {
    console.warn(`Browser tidak dapat dibuka otomatis (${error.message}). Buka ${url} secara manual.`);
  });
  browser.unref();
}

const server = http.createServer((request, response) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  } catch (error) {
    sendJson(request, response, 400, { error: "Bad request" });
    return;
  }

  if (pathname === "/api/admin/users") {
    if (request.method !== "POST") {
      response.writeHead(405, { Allow: "POST" }).end();
      return;
    }
    handleAdminUpsert(request, response);
    return;
  }

  const adminUserMatch = pathname.match(/^\/api\/admin\/users\/([^/]+)$/);
  if (adminUserMatch) {
    if (request.method !== "DELETE") {
      response.writeHead(405, { Allow: "DELETE" }).end();
      return;
    }
    handleAdminDelete(request, response, adminUserMatch[1]);
    return;
  }

  if (pathname.startsWith("/api/")) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      response.writeHead(405, { Allow: "GET, HEAD" });
      response.end();
      return;
    }

    if (pathname === "/api/health") {
      sendJson(request, response, 200, {
        status: "ok",
        service: packageMetadata.name,
        version: packageMetadata.version,
        uptimeSeconds: Math.floor((Date.now() - startedAt) / 1000),
        timestamp: new Date().toISOString()
      });
      return;
    }

    if (pathname === "/api/progress") {
      const progress = getProgress();
      sendJson(request, response, progress.status === "ready" ? 200 : 503, progress);
      return;
    }

    sendJson(request, response, 404, { error: "API endpoint tidak ditemukan." });
    return;
  }

  const relativePath = pathname === "/" ? "index.html" : pathname.slice(1);
  const filePath = path.resolve(root, relativePath);
  if (!filePath.startsWith(root + path.sep)) {
    response.writeHead(403).end("Forbidden");
    return;
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end("Method not allowed");
    return;
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      response.writeHead(error.code === "ENOENT" ? 404 : 500).end("File tidak dapat dibuka.");
      return;
    }

    response.writeHead(200, {
      "Cache-Control": "no-store",
      "Content-Type": contentTypes[path.extname(filePath).toLowerCase()] || "application/octet-stream"
    });
    response.end(request.method === "HEAD" ? undefined : content);
  });
});

function listenOnPort(port) {
  const handleError = (error) => {
    if (error.code === "EADDRINUSE" && allowPortFallback && port < preferredPort + 20) {
      console.warn(`Port ${port} sedang digunakan; mencoba port ${port + 1}.`);
      listenOnPort(port + 1);
      return;
    }

    if (error.code === "EADDRINUSE") {
      console.error(`Port ${port} sedang digunakan. Pilih port lain dengan mengatur variabel PORT.`);
      process.exitCode = 1;
      return;
    }

    console.error("Server gagal dijalankan.", error);
    process.exitCode = 1;
  };
  server.once("error", handleError);
  server.once("listening", () => server.removeListener("error", handleError));
  server.listen(port, "0.0.0.0", () => {
    const appUrl = `http://localhost:${port}`;
    console.log(`Aplikasi siap di ${appUrl}`);
    console.log(`Progress integrasi: ${appUrl}/progress.html`);
    openBrowser(appUrl);
    const addresses = Object.values(os.networkInterfaces())
      .flat()
      .filter((address) => address && address.family === "IPv4" && !address.internal)
      .map((address) => `http://${address.address}:${port}`);
    addresses.forEach((address) => console.log(`Akses dari ponsel: ${address}`));
  });
}

listenOnPort(preferredPort);
