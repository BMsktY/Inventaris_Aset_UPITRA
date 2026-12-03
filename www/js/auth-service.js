const AuthService = {
  usersKey: "sarpras_users",
  sessionKey: "sarpras_session",

  get firebaseEnabled() {
    return FirebaseService.ready;
  },

  getUsers() {
    let users;
    try {
      users = JSON.parse(localStorage.getItem(this.usersKey) || "null");
    } catch (error) {
      throw new Error("Data akun lokal tidak dapat dibaca.");
    }

    const defaultUsers = [
      { id: "admin", name: "Administrator Sarpras", email: "admin@upitra.ac.id", password: "admin123", unit: "Sarana dan Prasarana", role: "admin", loginHistory: [] },
      { id: "staff", name: "Staf Sarpras", email: "staff@upitra.ac.id", password: "staff123", unit: "FEB", role: "user", loginHistory: [] },
      { id: "bima", name: "Bima Sakti", email: "bima@upt.ac.id", password: "bima123", unit: "Fakultas Ekonomi dan Bisnis", role: "user", loginHistory: [] }
    ];

    if (!Array.isArray(users) || users.length === 0) {
      users = defaultUsers;
      this.saveUsers(users);
    } else {
      // Pastikan akun default selalu ada
      let modified = false;
      defaultUsers.forEach(def => {
        if (!users.some(u => u.email.toLowerCase() === def.email.toLowerCase())) {
          users.push(def);
          modified = true;
        }
      });
      if (modified) this.saveUsers(users);
    }
    return users;
  },

  saveUsers(users) {
    localStorage.setItem(this.usersKey, JSON.stringify(users));
  },

  getLoginErrorMessage(error) {
    const messages = {
      "auth/invalid-credential": "Email atau kata sandi salah.",
      "auth/invalid-login-credentials": "Email atau kata sandi salah.",
      "auth/user-not-found": "Akun belum terdaftar.",
      "auth/wrong-password": "Kata sandi tidak sesuai.",
      "auth/operation-not-allowed": "Login Email/Password belum diaktifkan.",
      "auth/network-request-failed": "Tidak dapat terhubung. Periksa koneksi internet perangkaty.",
      "auth/too-many-requests": "Terlalu banyak percobaan login. Tunggu sebentar lalu coba lagi."
    };
    return messages[error.code] || error.message || "Terjadi kesalahan saat login.";
  },

  async restoreSession() {
    if (!this.firebaseEnabled) {
      if (FirebaseService.configured) {
        throw new Error(FirebaseService.error
          ? `Firebase gagal diinisialisasi: ${FirebaseService.error.message}`
          : "Firebase dikonfigurasi tetapi belum siap. Periksa konfigurasi dan koneksi internet.");
      }
      return this.getSession();
    }
    return new Promise((resolve, reject) => {
      let unsubscribe;
      unsubscribe = FirebaseService.auth.onAuthStateChanged(async (user) => {
        unsubscribe();
        if (!user) {
          localStorage.removeItem(this.sessionKey);
          resolve(null);
          return;
        }
        try {
          resolve(await this.loadFirebaseProfile(user));
        } catch (error) {
          reject(error);
        }
      }, reject);
    });
  },

  async loadFirebaseProfile(user) {
    const snapshot = await FirebaseService.db.collection("users").doc(user.uid).get();
    if (!snapshot.exists) {
      await FirebaseService.auth.signOut();
      throw new Error(`Profil users/${user.uid} belum tersedia di Firestore.`);
    }

    const profile = snapshot.data();
    if (profile.uid && profile.uid !== user.uid) {
      await FirebaseService.auth.signOut();
      throw new Error("UID profil Firestore tidak cocok dengan akun Firebase.");
    }
    if (!["admin", "user"].includes(profile.role)) {
      await FirebaseService.auth.signOut();
      throw new Error("Role profil Firestore harus bernilai admin atau user.");
    }

    const session = {
      uid: user.uid,
      id: user.uid,
      name: profile.name || user.displayName || user.email,
      email: user.email,
      unit: profile.unit || "",
      role: profile.role,
      loginHistory: []
    };
    localStorage.setItem(this.sessionKey, JSON.stringify(session));
    return session;
  },

  async login(email, password) {
    if (this.firebaseEnabled) {
      let credential;
      try {
        credential = await FirebaseService.auth.signInWithEmailAndPassword(email.trim(), password);
      } catch (error) {
        console.warn("[Firebase Auth] Login gagal.", {
          code: error.code || "auth/unknown"
        });
        throw error;
      }
      const session = await this.loadFirebaseProfile(credential.user);
      const loginEntry = {
        uid: credential.user.uid,
        timestamp: new Date().toISOString(),
        device: /Android|iPhone|iPad/i.test(navigator.userAgent) || window.cordova ? "Mobile" : "Web"
      };
      try {
        const historySnapshot = await FirebaseService.db.collection("loginHistory")
          .where("uid", "==", credential.user.uid)
          .orderBy("timestamp", "desc")
          .get();
        session.loginHistory = historySnapshot.docs.map((doc) => {
          const entry = doc.data();
          return {
            timestamp: entry.timestamp,
            device: entry.device || "Aplikasi"
          };
        });
      } catch (error) {
        console.warn(
          `[Firebase Auth] Riwayat masuk tidak dapat dimuat; login tetap dilanjutkan (${error.code || "firestore/unknown"}).`
        );
      }
      try {
        await FirebaseService.db.collection("loginHistory").add(loginEntry);
        session.loginHistory = [loginEntry, ...(session.loginHistory || [])];
      } catch (error) {
        console.warn(
          `[Firebase Auth] Riwayat masuk tidak dapat disimpan; login tetap dilanjutkan (${error.code || "firestore/unknown"}).`
        );
      }
      localStorage.setItem(this.sessionKey, JSON.stringify(session));
      return session;
    }

    if (FirebaseService.configured) {
      throw new Error(FirebaseService.error
        ? `Firebase gagal diinisialisasi: ${FirebaseService.error.message}`
        : "Firebase dikonfigurasi tetapi belum siap. Periksa konfigurasi dan koneksi internet.");
    }

    const users = this.getUsers();
    const user = users.find((item) => item.email.toLowerCase() === email.trim().toLowerCase() && item.password === password);
    if (!user) throw new Error("Email atau kata sandi tidak sesuai.");

    const entry = {
      timestamp: new Date().toISOString(),
      device: /Android|iPhone|iPad/i.test(navigator.userAgent) ? "Mobile" : "Web"
    };
    user.loginHistory = [entry, ...(user.loginHistory || [])];
    this.saveUsers(users);
    const session = { ...user, uid: user.id };
    delete session.password;
    localStorage.setItem(this.sessionKey, JSON.stringify(session));
    return session;
  },

  getSession() {
    try {
      return JSON.parse(localStorage.getItem(this.sessionKey) || "null");
    } catch (error) {
      return null;
    }
  },

  requireAdminSession() {
    const session = this.getSession();
    if (!session || session.role !== "admin") {
      throw new Error("Hanya Admin yang dapat membuat akun dan mengatur peran.");
    }
  },

  async logout() {
    if (this.firebaseEnabled && FirebaseService.auth.currentUser) {
      await FirebaseService.auth.signOut();
    }
    localStorage.removeItem(this.sessionKey);
  },

  async getAllUsers() {
    this.requireAdminSession();
    if (this.firebaseEnabled) {
      const snapshot = await FirebaseService.db.collection("users").orderBy("name").get();
      return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    }
    return this.getUsers().map(({ password, ...user }) => user);
  },

  async getUserLoginHistory(userId) {
    this.requireAdminSession();
    if (!userId) throw new Error("ID akun tidak ditemukan.");
    if (this.firebaseEnabled) {
      const snapshot = await FirebaseService.db.collection("loginHistory")
        .where("uid", "==", userId)
        .get();
      return snapshot.docs
        .map((doc) => {
          const entry = doc.data();
          return {
            timestamp: entry.timestamp,
            device: entry.device || "Aplikasi"
          };
        })
        .sort((first, second) => Date.parse(second.timestamp) - Date.parse(first.timestamp));
    }

    const user = this.getUsers().find((item) => item.id === userId);
    if (!user) throw new Error("Profil akun tidak ditemukan.");
    return Array.isArray(user.loginHistory) ? user.loginHistory : [];
  },

  async requestAdminApi(path, method, data) {
    const user = FirebaseService.auth && FirebaseService.auth.currentUser;
    if (!user) throw new Error("Sesi login berakhir. Silakan masuk kembali.");

    const token = await user.getIdToken();
    let response;
    try {
      response = await fetch(path, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
          ...(data ? { "Content-Type": "application/json" } : {})
        },
        ...(data ? { body: JSON.stringify(data) } : {})
      });
    } catch (error) {
      throw new Error(
        `Koneksi API Admin ke ${window.location.origin} terputus (${error.message}). Pastikan aplikasi dijalankan dengan \`npm start\` dan terminal server tetap terbuka.`
      );
    }

    let result;
    try {
      result = await response.json();
    } catch (error) {
      if (response.status === 404) {
        const notFoundError = new Error("API Admin tidak ditemukan. Pastikan aplikasi dijalankan melalui `npm start`, bukan server berkas statis.");
        notFoundError.code = "server/not-found";
        notFoundError.statusCode = 404;
        throw notFoundError;
      }
      const parseError = new Error(`Respons Server Admin tidak valid (HTTP ${response.status}).`);
      parseError.statusCode = response.status;
      throw parseError;
    }
    if (!response.ok) {
      const apiError = new Error(result.error || `Server Admin gagal memproses permintaan (HTTP ${response.status}).`);
      apiError.code = result.code || "server/error";
      apiError.statusCode = response.status;
      throw apiError;
    }
    return result;
  },

  async callAdminFunction(functionName, payload) {
    const user = FirebaseService.auth && FirebaseService.auth.currentUser;
    if (!user) throw new Error("Sesi login berakhir. Silakan masuk kembali.");
    try {
      const result = await FirebaseService.functions.httpsCallable(functionName)(payload);
      return result.data;
    } catch (error) {
      const message = String(error && error.message || "");
      if (
        error.code === "functions/unavailable" ||
        error.code === "functions/not-found" ||
        (error.code === "functions/internal" &&
          (/^internal(\s*\[0\])?$/i.test(message) || /CORS|Failed to fetch|network/i.test(message)))
      ) {
        const fnError = new Error(
          `Cloud Function ${functionName} belum tersedia atau belum dapat diakses. Pastikan fungsi Admin sudah di-deploy ke Firebase (region us-central1) dan perangkat terhubung internet.`
        );
        fnError.code = error.code;
        throw fnError;
      }
      throw error;
    }
  },

  async upsertUserViaClientSdk(requestData) {
    const db = FirebaseService.db;
    const user = FirebaseService.auth && FirebaseService.auth.currentUser;
    if (!user || !db) throw new Error("Sesi login berakhir. Silakan masuk kembali.");

    if (requestData.uid) {
      const targetRef = db.collection("users").doc(requestData.uid);
      const snapshot = await targetRef.get();
      if (!snapshot.exists) {
        throw new Error("Profil akun tidak ditemukan.");
      }
      const oldProfile = snapshot.data();
      if (
        oldProfile.email
        && requestData.email
        && oldProfile.email.trim().toLowerCase() !== requestData.email.trim().toLowerCase()
      ) {
        throw new Error(
          "Email tidak dapat diubah karena layanan Firebase Admin belum tersedia. Email Authentication dan profil tetap tidak berubah."
        );
      }
      if (requestData.uid === user.uid && requestData.role !== "admin") {
        throw new Error("Admin yang sedang digunakan tidak dapat mengubah perannya sendiri.");
      }
      if (oldProfile.role === "admin" && requestData.role !== "admin") {
        const admins = await db.collection("users").where("role", "==", "admin").limit(2).get();
        if (admins.size <= 1) {
          throw new Error("Admin terakhir tidak dapat diturunkan perannya.");
        }
      }
      if (requestData.password) {
        throw new Error("Perubahan kata sandi akun lain memerlukan API Admin server atau Cloud Functions. Kosongkan kolom kata sandi jika hanya mengubah nama, unit, atau peran.");
      }
      await targetRef.set({
        uid: requestData.uid,
        name: requestData.name,
        email: oldProfile.email || requestData.email,
        unit: requestData.unit,
        role: requestData.role,
        createdAt: oldProfile.createdAt || firebase.firestore.FieldValue.serverTimestamp(),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      });
      return { uid: requestData.uid };
    }

    const secondaryName = "AdminUserCreator";
    const secondaryApp = firebase.apps.find((app) => app.name === secondaryName)
      || firebase.initializeApp(FIREBASE_CONFIG, secondaryName);
    const secondaryAuth = secondaryApp.auth();
    let createdUser = null;
    try {
      const credential = await secondaryAuth.createUserWithEmailAndPassword(
        requestData.email,
        requestData.password
      );
      createdUser = credential.user;
      try {
        await createdUser.updateProfile({ displayName: requestData.name });
      } catch (profileErr) {
        console.warn("[Auth] Gagal mengatur displayName akun baru.", profileErr);
      }

      try {
        await db.collection("users").doc(createdUser.uid).set({
          uid: createdUser.uid,
          name: requestData.name,
          email: requestData.email,
          unit: requestData.unit,
          role: requestData.role,
          createdAt: firebase.firestore.FieldValue.serverTimestamp(),
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
      } catch (firestoreError) {
        try {
          await createdUser.delete();
        } catch (cleanupError) {
          console.error("[Auth] Gagal membatalkan akun Auth setelah Firestore gagal.", cleanupError);
        }
        if (firestoreError.code === "permission-denied") {
          throw new Error(
            "Profil akun ditolak oleh Firestore Rules. Jalankan `firebase deploy --only firestore:rules --project sistem-inventaris-aset` terlebih dahulu."
          );
        }
        throw firestoreError;
      }

      return { uid: createdUser.uid };
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        throw new Error("Email sudah digunakan akun lain.");
      }
      if (error.code === "auth/invalid-email") {
        throw new Error("Email tidak valid.");
      }
      if (error.code === "auth/weak-password") {
        throw new Error("Kata sandi minimal 6 karakter.");
      }
      if (error.code === "auth/operation-not-allowed") {
        throw new Error("Login Email/Password belum diaktifkan di Firebase Authentication.");
      }
      throw error;
    } finally {
      try {
        if (secondaryAuth.currentUser) {
          await secondaryAuth.signOut();
        }
      } catch (signOutError) {
        console.warn("[Auth] Gagal menutup sesi sementara pembuat akun.", signOutError);
      }
    }
  },

  async deleteUserViaClientSdk(userId) {
    const db = FirebaseService.db;
    const user = FirebaseService.auth && FirebaseService.auth.currentUser;
    if (!user || !db) throw new Error("Sesi login berakhir. Silakan masuk kembali.");
    if (!userId || userId === user.uid) {
      throw new Error("Akun yang sedang digunakan tidak dapat dihapus.");
    }
    const targetRef = db.collection("users").doc(userId);
    const snapshot = await targetRef.get();
    if (!snapshot.exists) {
      throw new Error("Profil akun tidak ditemukan.");
    }
    throw new Error(
      "Akun tidak dapat dihapus penuh karena layanan Firebase Admin belum tersedia. Profil Firestore tidak dihapus agar akun Authentication tidak tertinggal tanpa profil."
    );
  },

  async upsertUserAccount(payload) {
    this.requireAdminSession();
    const id = payload.id ? String(payload.id).trim() : "";
    const password = typeof payload.password === "string" ? payload.password : "";
    if (!id && password.length < 6) {
      throw new Error("Kata sandi wajib diisi minimal 6 karakter untuk akun baru.");
    }
    if (password && password.length < 6) {
      throw new Error("Kata sandi minimal 6 karakter.");
    }

    if (this.firebaseEnabled) {
      const requestData = {
        uid: id || null,
        name: payload.name.trim(),
        email: payload.email.trim().toLowerCase(),
        unit: payload.unit.trim(),
        role: payload.role === "admin" ? "admin" : "user",
        password
      };
      if (window.cordova) {
        try {
          return await this.callAdminFunction("adminUpsertUser", requestData);
        } catch (error) {
          if (error.code && String(error.code).startsWith("functions/")) {
            return this.upsertUserViaClientSdk(requestData);
          }
          throw error;
        }
      }
      try {
        return await this.requestAdminApi("/api/admin/users", "POST", requestData);
      } catch (error) {
        if (error.code === "admin/credentials-missing" || error.code === "server/not-found" || error.statusCode === 404) {
          return this.upsertUserViaClientSdk(requestData);
        }
        throw error;
      }
    }

    const users = this.getUsers();
    const email = payload.email.trim().toLowerCase();
    const duplicate = users.find((user) => user.email.toLowerCase() === email && user.id !== payload.id);
    if (duplicate) throw new Error("Email sudah digunakan akun lain.");

    const existing = users.find((user) => user.id === payload.id);
    if (existing) {
      Object.assign(existing, {
        name: payload.name.trim(),
        email,
        unit: payload.unit.trim(),
        role: payload.role === "admin" ? "admin" : "user"
      });
      if (payload.password) existing.password = payload.password;
    } else {
      if (!payload.password) throw new Error("Kata sandi wajib diisi untuk akun baru.");
      users.push({
        id: "user-" + Date.now(),
        name: payload.name.trim(),
        email,
        password: payload.password,
        unit: payload.unit.trim(),
        role: payload.role === "admin" ? "admin" : "user",
        loginHistory: []
      });
    }
    this.saveUsers(users);
  },

  async deleteUserAccount(userId) {
    this.requireAdminSession();
    if (this.firebaseEnabled) {
      if (window.cordova) {
        try {
          await this.callAdminFunction("adminDeleteUser", { uid: userId });
          return;
        } catch (error) {
          if (error.code && String(error.code).startsWith("functions/")) {
            await this.deleteUserViaClientSdk(userId);
            return;
          }
          throw error;
        }
      }
      try {
        await this.requestAdminApi(`/api/admin/users/${encodeURIComponent(userId)}`, "DELETE");
      } catch (error) {
        if (error.code === "admin/credentials-missing" || error.code === "server/not-found" || error.statusCode === 404) {
          await this.deleteUserViaClientSdk(userId);
          return;
        }
        throw error;
      }
      return;
    }
    if (userId === "admin") throw new Error("Akun admin utama tidak dapat dihapus.");
    this.saveUsers(this.getUsers().filter((user) => user.id !== userId));
  }
};
