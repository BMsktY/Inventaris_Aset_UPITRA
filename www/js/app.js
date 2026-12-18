const BUILDINGS = [
  "Gedung 1",
  "Gedung 2",
  "Gedung 3",
  "Gedung 4",
  "Gedung 5",
  "Gedung 6",
  "Gedung 7"
];

const ASSET_CATEGORIES = [
  { code: "11", name: "Fixed Assets Land" },
  { code: "21", name: "Fixed Assets Building" },
  { code: "31", name: "Fixed Assets Machine (DC)" },
  { code: "32", name: "Fixed Assets Machine (OPEX)" },
  { code: "41", name: "Fixed Assets Vehicle (DC)" },
  { code: "42", name: "Fixed Assets Vehicle (OPEX)" },
  { code: "51", name: "Fixed Assets Computer (DC)" },
  { code: "52", name: "Fixed Assets Computer (OPEX)" },
  { code: "61", name: "Fixed Assets Office Equipment (DC)" },
  { code: "62", name: "Fixed Assets Office Equipment (OPEX)" },
  { code: "71", name: "Fixed Assets School & Laboratory Equipment" },
  { code: "81", name: "Fixed Assets Furniture & Fixtures (DC)" },
  { code: "82", name: "Fixed Assets Furniture & Fixtures (OPEX)" },
  { code: "91", name: "Fixed Assets Installation (DC)" },
  { code: "92", name: "Fixed Assets Installation (OPEX)" }
];

const ASSET_BUREAUS = [
  { code: "11", name: "FEB" },
  { code: "12", name: "FST" },
  { code: "13", name: "FSH" },
  { code: "14", name: "Vokasi" },
  { code: "211", name: "Biro Administrasi akademik (BAA)" },
  { code: "212", name: "UPT pusat karir" },
  { code: "213", name: "Biro sarana dan prasarana" },
  { code: "214", name: "Biro Keuangan" },
  { code: "215", name: "Biro SDM & hukum / kepegawaian" },
  { code: "216", name: "Biro teknologi informasi" },
  { code: "217", name: "UPT Laboratorium" },
  { code: "218", name: "Perpustakaan" },
  { code: "219", name: "Lembaga pengembangan mutu (LPM)" },
  { code: "221", name: "Lembaga penelitian dan pengabdian kepada masyarakat (LPPM)" },
  { code: "222", name: "Biro marketing" },
  { code: "223", name: "Operasional" },
  { code: "224", name: "Biro kerja sama" },
  { code: "225", name: "Rektorat" },
  { code: "226", name: "Biro kemahasiswaan" },
  { code: "227", name: "Yayasan TEN" }
];

const SAMPLE_ASSETS = [
  { id: "asset-001", id_barang: "PRYT.MFHL.01", kode: "INV.SRPS.91.213.0226.PRYT.MFHL.0001", nama_barang: "Proyektor", kat: "Fixed Assets Installation (DC)", kat_code: "91", qty: 1, biro: "Biro sarana dan prasarana", biro_code: "213", tanggal_pembelian: "2026-02-15", gedung: "Gedung 6", lokasi: "Gedung 6 · Lantai 1", ruangan: "Multi Function Hall", area_penempatan: "Multi Function Hall", status: "Baik", foto_barang: "", scanHistory: [{ scannedBy: "Bima Sakti", scannerRole: "Pengguna", scannedAt: "2026-11-15T09:41:00.000Z", location: "Multi Function Hall" }] },
  { id: "asset-002", id_barang: "PRYT.MFHL.02", kode: "INV.SRPS.91.213.0226.PRYT.MFHL.0002", nama_barang: "Proyektor", kat: "Fixed Assets Installation (DC)", kat_code: "91", qty: 1, biro: "Biro sarana dan prasarana", biro_code: "213", tanggal_pembelian: "2026-02-15", gedung: "Gedung 6", lokasi: "Gedung 6 · Lantai 1", ruangan: "Multi Function Hall", area_penempatan: "Multi Function Hall", status: "Maintenance", foto_barang: "", scanHistory: [] },
  { id: "asset-003", id_barang: "KRSI.MFHL.01", kode: "INV.SRPS.81.213.0226.KRSI.MFHL.0001", nama_barang: "Kursi", kat: "Fixed Assets Furniture & Fixtures (DC)", kat_code: "81", qty: 60, biro: "Biro sarana dan prasarana", biro_code: "213", tanggal_pembelian: "2025-08-10", gedung: "Gedung 6", lokasi: "Gedung 6 · Lantai 1", ruangan: "Multi Function Hall", area_penempatan: "Multi Function Hall", status: "Baik", foto_barang: "", scanHistory: [] },
  { id: "asset-004", id_barang: "MEJA.MFHL.01", kode: "INV.SRPS.81.213.0226.MEJA.MFHL.0001", nama_barang: "Meja", kat: "Fixed Assets Furniture & Fixtures (DC)", kat_code: "81", qty: 20, biro: "Biro sarana dan prasarana", biro_code: "213", tanggal_pembelian: "2025-08-10", gedung: "Gedung 6", lokasi: "Gedung 6 · Lantai 1", ruangan: "Multi Function Hall", area_penempatan: "Multi Function Hall", status: "Baik", foto_barang: "", scanHistory: [] },
  { id: "asset-005", id_barang: "AC.MFHL.01", kode: "INV.SRPS.91.213.0524.AC.MFHL.0001", nama_barang: "Pendingin ruangan", kat: "Fixed Assets Installation (DC)", kat_code: "91", qty: 4, biro: "Biro sarana dan prasarana", biro_code: "213", tanggal_pembelian: "2024-05-12", gedung: "Gedung 6", lokasi: "Gedung 6 · Lantai 1", ruangan: "Multi Function Hall", area_penempatan: "Multi Function Hall", status: "Baik", foto_barang: "", scanHistory: [] },
  { id: "asset-006", id_barang: "KRSI.FEB.01", kode: "INV.SRPS.81.213.0824.KRSI.FEB.0001", nama_barang: "Kursi", kat: "Fixed Assets Furniture & Fixtures (DC)", kat_code: "81", qty: 32, biro: "Biro sarana dan prasarana", biro_code: "213", tanggal_pembelian: "2024-08-20", gedung: "Gedung 6", lokasi: "Gedung 6 · Lantai 1", ruangan: "Ruang kelas FEB", area_penempatan: "KLS6.1", status: "Baik", foto_barang: "", scanHistory: [] },
  { id: "asset-007", id_barang: "AC.FEB.01", kode: "INV.SRPS.91.213.0423.AC.FEB.0001", nama_barang: "Pendingin ruangan", kat: "Fixed Assets Installation (DC)", kat_code: "91", qty: 24, biro: "Biro sarana dan prasarana", biro_code: "213", tanggal_pembelian: "2023-04-10", gedung: "Gedung 6", lokasi: "Gedung 6 · Lantai 1", ruangan: "Ruang dosen FEB", area_penempatan: "DSN6.1", status: "Baik", foto_barang: "", scanHistory: [] }
];

const DEFAULT_SAMPLE_REPORTS = [
  {
    id: "report-demo-1",
    senderUid: "bima",
    senderName: "Bima Sakti",
    senderEmail: "bima@upt.ac.id",
    targetRole: "admin",
    room: "Multi Function Hall",
    assetId: "asset-002",
    assetItemId: "PRYT.MFHL.02",
    assetCode: "INV.SRPS.91.213.0226.PRYT.MFHL.0002",
    assetName: "Proyektor",
    assetLocation: "Gedung 6 · Lantai 1",
    assetArea: "Multi Function Hall",
    assetPhoto: "",
    message: "Proyektor unit 02 sering mati saat digunakan. Mohon diperiksa.",
    feedback: "Terima kasih, Bima. Tim kami akan memeriksa proyektor siang ini. Status aset telah diperbarui.",
    feedbackAt: "2026-11-15T09:28:00.000Z",
    statusBadge: "Maintenance",
    createdAt: "2026-11-15T09:15:00.000Z"
  }
];

const App = {
  currentUser: null,
  assets: [],
  rooms: [],
  buildings: [],
  reports: [],
  nativeBadgeSupported: null,
  nativeBadgeCount: 0,
  selectedBuilding: "Gedung 6",
  fnfState: {
    room: null,
    categoryName: null,
    selectedAssetId: null
  },
  expandedCategoryId: null,
  selectedUnitCode: null,
  selectedUnitSeq: null,
  assetFormUnitCode: null,
  adminReportsFilter: "all",
  adminActiveReportId: null,
  userActiveReportId: null,
  reportDraftAssetId: null,
  reportComposeMode: false,
  markingReportReads: new Set(),
  activeLabelAsset: null,
  activeLabelUnitCode: null,
  activeLabelEntries: [],
  cameraStream: null,
  cameraFrame: null,
  cameraReaderControls: null,
  scanProcessing: false,
  lastCameraScanValue: null,
  cameraTorchSupported: false,
  cameraTorchEnabled: false,
  assetPhotoStream: null,
  pendingAssetPhoto: null,
  inventoryStatus: "",
  managedUserRoleFilter: "",
  managedUsers: [],
  managedUserProfileRequest: null,
  selectedManagedUserId: null,
  roomCategoryFilter: "Semua",
  assetFormReturnTab: "tab-dashboard",
  labelReturnTab: "tab-dashboard",
  navigationHistory: [],
  localDataForMigration: { assets: [], rooms: [], reports: [] },

  async init() {
    this.bindEvents();
    this.populateAssetClassificationOptions();
    this.assets = this.readLocalData("sarpras_assets", SAMPLE_ASSETS);
    this.rooms = this.readLocalData("sarpras_rooms", []);
    this.buildings = this.readLocalData("sarpras_buildings", []);
    this.reports = this.readLocalData("sarpras_reports", DEFAULT_SAMPLE_REPORTS);
    localStorage.removeItem("sarpras_search_history");
    this.setStorageStatus();

    const migrateBtn = document.getElementById("btn-migrate-local");
    if (migrateBtn) {
      migrateBtn.addEventListener("click", async () => {
        if (!confirm("Firebase masih kosong. Pindahkan data yang tersimpan di perangkat ini ke Firebase?")) return;
        try {
          const count = await SyncService.migrateLocalData();
          document.getElementById("migration-actions").classList.add("hidden");
          this.setStorageStatus(`Data lokal (${count} catatan) berhasil dipindahkan ke Firebase.`);
        } catch (error) {
          alert(`Pemindahan data gagal: ${error.message}`);
        }
      });
    }

    try {
      this.currentUser = await AuthService.restoreSession();
      if (this.currentUser) await this.onAuthenticated();
    } catch (error) {
      console.error("Sesi aplikasi tidak dapat dipulihkan.", error);
      this.currentUser = null;
      document.getElementById("app-shell").classList.add("hidden");
      document.getElementById("view-login").classList.remove("hidden");
      document.body.classList.add("login-active");
      if (FirebaseService.auth && FirebaseService.auth.currentUser) {
        try {
          await FirebaseService.auth.signOut();
        } catch (signOutError) {
          console.error("Sesi Firebase gagal ditutup.", signOutError);
        }
      }
      this.setStorageStatus(`Koneksi Firebase gagal: ${error.message}`);
      document.getElementById("login-storage-status").classList.remove("hidden");
    }
  },

  setStorageStatus(message) {
    const banner = document.getElementById("storage-status");
    const loginBanner = document.getElementById("login-storage-status");
    const migrationActions = document.getElementById("migration-actions");
    if (!FirebaseService.configured) {
      const text = "Mode lokal: Berjalan secara mandiri di perangkat.";
      if (banner) banner.textContent = text;
      if (loginBanner) loginBanner.textContent = text;
      return;
    }
    if (!message && FirebaseService.ready) {
      console.info("Firebase siap. Data aset dan laporan tersinkron antarperangkat.");
      [banner, loginBanner].forEach((element) => {
        if (element) {
          element.textContent = "";
          element.classList.add("hidden");
        }
      });
      return;
    }
    const text = message || `Firebase belum siap${FirebaseService.error ? `: ${FirebaseService.error.message}` : ". Periksa koneksi internet."}`;
    if (banner) {
      banner.textContent = text;
      banner.classList.remove("hidden");
    }
    if (loginBanner) {
      loginBanner.textContent = text;
      loginBanner.classList.remove("hidden");
    }
  },

  readLocalData(key, fallback) {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(fallback));
    } catch (error) {
      console.error(`Data lokal ${key} tidak dapat dibaca.`, error);
      return JSON.parse(JSON.stringify(fallback));
    }
  },

  persistAssets() {
    localStorage.setItem("sarpras_assets", JSON.stringify(this.assets));
  },

  persistRooms() {
    localStorage.setItem("sarpras_rooms", JSON.stringify(this.rooms));
  },

  bindEvents() {
    let baselineViewportHeight = window.innerHeight;
    const updateKeyboardInset = () => {
      const activeElement = document.activeElement;
      const isEditing = Boolean(activeElement && activeElement.matches(
        "input, textarea, select, [contenteditable='true']"
      ));
      const viewport = window.visualViewport;
      const currentHeight = viewport ? viewport.height : window.innerHeight;
      if (!isEditing && currentHeight > 0) {
        baselineViewportHeight = Math.max(baselineViewportHeight, currentHeight);
      }
      const inset = isEditing && viewport
        ? Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)
        : 0;
      const resizeShrink = isEditing ? Math.max(0, baselineViewportHeight - currentHeight) : 0;
      document.documentElement.style.setProperty("--keyboard-inset", `${Math.round(inset)}px`);
      document.body.classList.toggle("keyboard-open", isEditing && (inset > 100 || resizeShrink > 140));
    };
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", updateKeyboardInset);
      window.visualViewport.addEventListener("scroll", updateKeyboardInset);
    }
    window.addEventListener("resize", updateKeyboardInset);
    document.addEventListener("focusin", () => window.setTimeout(updateKeyboardInset, 100));
    document.addEventListener("focusout", () => window.setTimeout(updateKeyboardInset, 150));

    document.querySelectorAll("[data-password-toggle]").forEach((toggle) => {
      toggle.addEventListener("click", () => {
        const input = document.getElementById(toggle.dataset.passwordToggle);
        if (!input) return;
        const [showIcon, hideIcon] = toggle.querySelectorAll("svg");
        const showPassword = input.type === "password";
        input.type = showPassword ? "text" : "password";
        showIcon.classList.toggle("hidden", showPassword);
        hideIcon.classList.toggle("hidden", !showPassword);
        toggle.setAttribute("aria-label", showPassword ? "Sembunyikan kata sandi" : "Lihat kata sandi");
      });
    });
    document.getElementById("user-crud-form").addEventListener("reset", () => {
      const passwordInput = document.getElementById("managed-password");
      const toggle = document.querySelector('[data-password-toggle="managed-password"]');
      if (passwordInput) passwordInput.type = "password";
      if (toggle) {
        const [showIcon, hideIcon] = toggle.querySelectorAll("svg");
        showIcon.classList.remove("hidden");
        hideIcon.classList.add("hidden");
        toggle.setAttribute("aria-label", "Lihat kata sandi");
      }
      this.setManagedUserFeedback("", "form");
    });

    // Login Form
    document.getElementById("login-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("login-email").value.trim();
      const pass = document.getElementById("login-password").value;
      const errEl = document.getElementById("login-error");
      errEl.textContent = "";
      try {
        this.currentUser = await AuthService.login(email, pass);
        await this.onAuthenticated();
      } catch (err) {
        SyncService.unsubscribe();
        if (FirebaseService.auth && FirebaseService.auth.currentUser) {
          try {
            await FirebaseService.auth.signOut();
          } catch (signOutError) {
            console.error("Sesi Firebase gagal ditutup setelah proses login gagal.", signOutError);
            err.message += ` Sesi juga gagal ditutup: ${signOutError.message}`;
          }
        }
        this.currentUser = null;
        document.getElementById("app-shell").classList.add("hidden");
        document.getElementById("view-login").classList.remove("hidden");
        document.body.classList.add("login-active");
        document.getElementById("login-storage-status").classList.remove("hidden");
        errEl.textContent = "Login gagal: " + AuthService.getLoginErrorMessage(err);
      }
    });

    // Logout
    document.getElementById("btn-logout").addEventListener("click", async () => {
      this.stopCameraScanner();
      document.body.classList.remove("report-chat-active");
      try {
        await AuthService.logout();
      } catch (error) {
        alert(`Logout gagal: ${error.message}`);
        return;
      }
      SyncService.unsubscribe();
      this.currentUser = null;
      this.reports = [];
      this.adminActiveReportId = null;
      this.userActiveReportId = null;
      this.reportDraftAssetId = null;
      this.reportComposeMode = false;
      this.navigationHistory = [];
      this.scanProcessing = false;
      this.markingReportReads.clear();
      this.selectedUnitCode = null;
      this.selectedUnitSeq = null;
      this.fnfState = { room: null, categoryName: null, selectedAssetId: null };
      this.clearReportAttachedAsset();
      document.getElementById("report-message").value = "";
      document.getElementById("migration-actions").classList.add("hidden");
      document.getElementById("app-shell").classList.add("hidden");
      document.getElementById("view-login").classList.remove("hidden");
      document.body.classList.add("login-active");
      this.setStorageStatus();
    });

    // Navigation Buttons
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const isAdmin = this.currentUser && this.currentUser.role === "admin";
        const targetTab = btn.dataset.tab || (isAdmin ? btn.dataset.adminTab : btn.dataset.userTab);
        if (targetTab === "tab-dashboard") {
          this.fnfReset();
        }
        this.switchTab(targetTab);
      });
    });
    document.getElementById("building-filter").addEventListener("click", (event) => {
      const button = event.target.closest("button[data-building]");
      if (button) this.selectBuilding(button.dataset.building);
    });
    document.getElementById("fnf-content").addEventListener("click", (event) => {
      const roomCard = event.target.closest("[data-room-key]");
      if (roomCard) this.fnfOpenRoom(roomCard.dataset.roomKey);
    });

    // Header Back Button
    document.getElementById("btn-header-back").addEventListener("click", () => {
      if (!document.getElementById("panel-asset-form").classList.contains("hidden")) {
        this.closeAssetForm();
        return;
      }
      if (!document.getElementById("panel-print-label").classList.contains("hidden")) {
        this.closePrintLabel();
        return;
      }
      if (this.fnfState.selectedAssetId) {
        this.fnfBackToCategory();
        return;
      }
      if (this.fnfState.categoryName) {
        this.fnfBackToRoom();
        return;
      }
      if (this.fnfState.room && document.getElementById("tab-dashboard").classList.contains("hidden") === false) {
        this.fnfReset();
        return;
      }
      this.fnfReset();
      this.switchTab("tab-dashboard");
    });

    // Search Shortcut from Dashboard
    document.getElementById("dashboard-search-shortcut").addEventListener("click", () => {
      this.switchTab("tab-search");
      document.getElementById("search-input").focus();
    });

    // Notification Button
    document.getElementById("btn-notif").addEventListener("click", () => {
      this.switchTab("tab-reports");
      this.renderReportsTimeline();
    });

    // Search Input & Filters
    document.getElementById("search-input").addEventListener("input", (e) => {
      this.renderSearchResults(e.target.value, document.getElementById("search-room-filter").value);
    });

    document.getElementById("btn-clear-search").addEventListener("click", () => {
      document.getElementById("search-input").value = "";
      this.renderSearchResults("", document.getElementById("search-room-filter").value);
      document.getElementById("search-input").focus();
    });

    document.getElementById("btn-process-scan").addEventListener("click", () => this.processScanInput());

    document.getElementById("search-room-filter").addEventListener("change", (e) => {
      this.renderSearchResults(document.getElementById("search-input").value, e.target.value);
    });

    // Inventory Search & Filter
    document.getElementById("inventory-search").addEventListener("input", () => this.renderInventory());
    document.getElementById("inventory-status-filter").addEventListener("click", (event) => {
      const button = event.target.closest("button[data-status]");
      if (!button) return;
      this.inventoryStatus = button.dataset.status;
      document.querySelectorAll("#inventory-status-filter .chip").forEach((chip) => {
        chip.classList.toggle("active", chip === button);
      });
      this.renderInventory();
    });

    // Managed Users Search & Filter
    document.getElementById("managed-users-search").addEventListener("input", () => this.renderManagedUsers());
    const userRoleFilter = document.getElementById("managed-users-filter");
    if (userRoleFilter) {
      userRoleFilter.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-role]");
        if (!btn) return;
        this.managedUserRoleFilter = btn.dataset.role;
        userRoleFilter.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === btn));
        this.renderManagedUsers();
      });
    }

    // Camera Scan
    document.getElementById("btn-camera-capture").addEventListener("click", () => {
      this.toggleCameraScanner();
    });
    document.getElementById("btn-flash-toggle").addEventListener("click", () => {
      this.toggleCameraTorch();
    });
    document.getElementById("btn-photo-camera").addEventListener("click", () => {
      this.assetPhotoCameraTrigger = document.getElementById("btn-photo-camera");
      void this.captureAssetPhoto("camera");
    });
    document.getElementById("btn-photo-library").addEventListener("click", () => {
      void this.captureAssetPhoto("library");
    });
    document.getElementById("btn-photo-camera-capture").addEventListener("click", () => {
      void this.takeAssetPhoto();
    });
    ["btn-photo-camera-close", "btn-photo-camera-cancel"].forEach((id) => {
      document.getElementById(id).addEventListener("click", () => this.closeAssetPhotoCamera());
    });
    document.getElementById("asset-photo-file").addEventListener("change", (event) => {
      this.readSelectedAssetPhoto(event.target.files[0]);
    });
    document.getElementById("f-gedung").addEventListener("change", () => {
      this.updateAssetRoomOptions(document.getElementById("f-ruangan").value);
      this.updateAssetIdentityPreview();
    });
    document.getElementById("f-ruangan-select").addEventListener("change", () => {
      this.syncAssetRoomFields();
      this.updateAssetIdentityPreview();
    });
    document.getElementById("f-kat-select").addEventListener("change", () => {
      this.syncAssetClassificationFields();
      this.updateAssetIdentityPreview();
    });
    document.getElementById("f-biro-select").addEventListener("change", () => {
      this.syncAssetClassificationFields();
      this.updateAssetIdentityPreview();
    });
    ["f-nama", "f-kbr", "f-area", "f-area-code", "f-tgl", "f-qty"].forEach((id) => {
      const input = document.getElementById(id);
      input.addEventListener("input", () => {
        if (input.matches("#f-kbr, #f-area-code")) {
          input.value = input.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
        }
        this.updateAssetIdentityPreview();
      });
      input.addEventListener("change", () => this.updateAssetIdentityPreview());
    });
    document.getElementById("scan-raw-input").addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        document.getElementById("btn-process-scan").click();
      }
    });

    // Status Chip Selector in Asset Form
    const chipSelector = document.getElementById("status-chip-selector");
    if (chipSelector) {
      chipSelector.addEventListener("click", (e) => {
        const btn = e.target.closest(".status-chip");
        if (!btn) return;
        chipSelector.querySelectorAll(".status-chip").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById("f-status").value = btn.dataset.val;
      });
    }

    // Send Report Form
    document.getElementById("report-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!this.currentUser) {
        alert("Silakan masuk terlebih dahulu untuk mengirim laporan.");
        return;
      }
      if (this.currentUser.role !== "user" || !this.reportDraftAssetId) {
        alert("Pilih aset terlebih dahulu dari detail barang untuk membuat laporan.");
        return;
      }
      const asset = this.reportDraftAssetId
        ? this.assets.find((item) => item.id === this.reportDraftAssetId)
        : null;
      if (this.reportDraftAssetId && !asset) {
        alert("Aset tidak ditemukan. Pilih kembali aset yang akan dilaporkan.");
        this.clearReportAttachedAsset();
        return;
      }
      const room = document.getElementById("report-room")?.value.trim() || asset?.ruangan || "";
      const assetId = document.getElementById("report-asset-id")?.value.trim() || asset.id;
      const assetItemId = document.getElementById("report-asset-item-id")?.value.trim() || asset.id_barang || "";
      const assetCode = document.getElementById("report-asset-code")?.value.trim() || asset.kode || "";
      const assetName = document.getElementById("report-asset-name")?.value.trim() || asset.nama_barang || "";
      const assetLocation = document.getElementById("report-asset-location")?.value.trim() || asset.lokasi || "";
      const assetArea = document.getElementById("report-asset-area")?.value.trim() || asset.area_penempatan || "";
      const assetPhoto = document.getElementById("report-asset-photo")?.value.trim() || asset.foto_barang || "";
      const message = document.getElementById("report-message").value.trim();
      if (!message) return;
      if (message.length > 2000) {
        alert("Pesan laporan maksimal 2.000 karakter.");
        return;
      }

      const reportId = "report-" + Date.now();
      const createdAt = new Date().toISOString();
      const report = {
        id: reportId,
        senderUid: this.currentUser.uid,
        senderName: this.currentUser.name || "Pengguna",
        senderEmail: this.currentUser.email,
        targetRole: "admin",
        room,
        assetId,
        assetItemId,
        assetCode,
        assetName,
        assetLocation,
        assetArea,
        assetPhoto,
        message,
        messages: [{
          id: `${reportId}-initial`,
          senderUid: this.currentUser.uid,
          senderName: this.currentUser.name || "Pengguna",
          senderRole: "user",
          text: message,
          sentAt: createdAt
        }],
        adminUnreadCount: 1,
        userUnreadCount: 0,
        status: "new",
        feedback: "",
        createdAt
      };
      this.reports.push(report);
      try {
        await SyncService.saveReport(report);
      } catch (error) {
        this.reports = this.reports.filter((item) => item.id !== report.id);
        alert(`Laporan gagal dikirim: ${this.formatReportWriteError(error)}`);
        return;
      }
      this.userActiveReportId = report.id;
      this.reportDraftAssetId = null;
      this.reportComposeMode = false;
      this.clearReportAttachedAsset();
      this.renderReportsTimeline();
      this.updateNotification();
      document.getElementById("report-message").value = "";
    });

    document.getElementById("admin-reply-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (this.adminActiveReportId) {
        await this.sendChatMessage(this.adminActiveReportId, "admin-reply-message");
      }
    });

    document.getElementById("user-chat-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (this.userActiveReportId) {
        await this.sendChatMessage(this.userActiveReportId, "user-chat-message");
      }
    });

    // Asset Form Submit
    document.getElementById("asset-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!this.currentUser || this.currentUser.role !== "admin") {
        alert("Akses ditolak: hanya Admin yang dapat menambah atau mengubah data inventaris.");
        return;
      }

      const docId = document.getElementById("asset-doc-id").value;
      const [building, floor] = JSON.parse(document.getElementById("f-gedung").value);
      const identity = this.getAssetFormIdentity();
      const requestedQty = Math.max(parseInt(document.getElementById("f-qty").value, 10) || 1, 1);
      const payload = {
        id_barang: identity.shortCode,
        kode: identity.fullCode,
        kode_barang: identity.itemCode,
        kode_area: identity.areaCode,
        nama_barang: document.getElementById("f-nama").value.trim(),
        kat: document.getElementById("f-kat").value.trim(),
        kat_code: document.getElementById("f-kat-code").value.trim(),
        qty: requestedQty,
        biro: document.getElementById("f-biro").value.trim(),
        biro_code: document.getElementById("f-biro-code").value.trim(),
        tanggal_pembelian: document.getElementById("f-tgl").value,
        gedung: this.normalizeBuildingName(building),
        lokasi: `${this.normalizeBuildingName(building)} · ${this.normalizeFloorName(floor)}`,
        ruangan: document.getElementById("f-ruangan").value.trim(),
        area_penempatan: document.getElementById("f-area").value.trim(),
        status: document.getElementById("f-status").value,
        foto_barang: document.getElementById("f-foto-url").value.trim()
      };
      const baseAssetId = docId || "asset-" + Date.now();
      const existingAssetIndex = docId
        ? this.assets.findIndex((asset) => asset.id === docId)
        : -1;
      if (docId && existingAssetIndex < 0) {
        alert("Data aset tidak ditemukan.");
        return;
      }

      if (this.pendingAssetPhoto) {
        const photoStatus = document.getElementById("asset-photo-status");
        if (photoStatus) photoStatus.textContent = "Mengunggah foto aset...";
        try {
          payload.foto_barang = await SyncService.uploadAssetPhoto(this.pendingAssetPhoto, baseAssetId);
        } catch (error) {
          if (photoStatus) photoStatus.textContent = `Foto gagal diunggah: ${error.message}`;
          alert(`Foto aset gagal disimpan: ${error.message}`);
          return;
        }
      }

      if (docId) {
        const previousAsset = this.assets[existingAssetIndex];
        if (this.assetFormUnitCode) {
          const unitStatusKey = this.getAssetUnitStatusKey(this.assetFormUnitCode);
          if (!unitStatusKey) {
            alert("ID unit tidak valid. Tutup formulir dan pilih unit kembali.");
            return;
          }
          this.assets[existingAssetIndex] = {
            ...previousAsset,
            unitStatuses: {
              ...(previousAsset.unitStatuses || {}),
              [unitStatusKey]: payload.status
            }
          };
          try {
            await SyncService.saveAsset(this.assets[existingAssetIndex]);
          } catch (error) {
            this.assets[existingAssetIndex] = previousAsset;
            alert(`Aset gagal disimpan: ${error.message}`);
            return;
          }
        } else if ((Number(previousAsset.qty) || 1) === 1 && requestedQty > 1) {
          const updatedCurrent = {
            ...previousAsset,
            ...payload,
            qty: 1,
            unitStatuses: previousAsset.unitStatuses || {}
          };
          this.assets[existingAssetIndex] = updatedCurrent;
          const nextStartSeq = this.getAssetIdentitySequence(
            null,
            payload.nama_barang,
            payload.gedung,
            floor,
            payload.ruangan,
            1
          );
          const extraAssets = Array.from({ length: requestedQty - 1 }, (_, index) => {
            const unitIds = this.buildAssetUnitIdentity(identity, nextStartSeq + index);
            return {
              ...payload,
              id: `asset-${Date.now()}-${String(index + 1).padStart(3, "0")}`,
              id_barang: unitIds.shortCode,
              kode: unitIds.fullCode,
              qty: 1,
              scanHistory: []
            };
          });
          this.assets.push(...extraAssets);
          try {
            await SyncService.saveAssetsBatch([updatedCurrent, ...extraAssets]);
          } catch (error) {
            const extraIds = new Set(extraAssets.map((item) => item.id));
            this.assets[existingAssetIndex] = previousAsset;
            this.assets = this.assets.filter((item) => !extraIds.has(item.id));
            alert(`Aset gagal disimpan: ${error.message}`);
            return;
          }
        } else {
          this.assets[existingAssetIndex] = {
            ...previousAsset,
            ...payload,
            unitStatuses: previousAsset.unitStatuses || {}
          };
          try {
            await SyncService.saveAsset(this.assets[existingAssetIndex]);
          } catch (error) {
            this.assets[existingAssetIndex] = previousAsset;
            alert(`Aset gagal disimpan: ${error.message}`);
            return;
          }
        }
      } else {
        const createdAssets = Array.from({ length: requestedQty }, (_, index) => {
          const unitIds = this.buildAssetUnitIdentity(identity, identity.sequence + index);
          return {
            ...payload,
            id: requestedQty === 1
              ? baseAssetId
              : `${baseAssetId}-${String(index + 1).padStart(3, "0")}`,
            id_barang: unitIds.shortCode,
            kode: unitIds.fullCode,
            qty: 1,
            scanHistory: []
          };
        });
        this.assets.push(...createdAssets);
        try {
          await SyncService.saveAssetsBatch(createdAssets);
        } catch (error) {
          const createdIds = new Set(createdAssets.map((item) => item.id));
          this.assets = this.assets.filter((asset) => !createdIds.has(asset.id));
          alert(`Aset gagal disimpan: ${error.message}`);
          return;
        }
      }
      this.pendingAssetPhoto = null;
      this.persistAssets();
      this.renderAssetLocationOptions();
      this.closeAssetForm();
      this.renderBuildingFilter();
      this.renderDashboardStats();
      this.renderFNF();
      this.renderRoomManagement();
      this.populateSearchRooms();
      this.renderSearchResults(document.getElementById("search-input").value, document.getElementById("search-room-filter").value);
      this.renderInventory();
      alert("Data inventaris berhasil disimpan.");
    });

    document.getElementById("room-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = document.getElementById("room-form-status");
      if (!this.currentUser || this.currentUser.role !== "admin") {
        status.textContent = "Hanya Admin yang dapat menambahkan ruangan.";
        return;
      }

      const name = document.getElementById("room-name").value.trim();
      const building = this.normalizeBuildingName(document.getElementById("room-building").value);
      const floor = this.normalizeFloorName(document.getElementById("room-floor").value);
      if (!name || !building || !floor) {
        status.textContent = "Nama ruangan, gedung, dan lantai wajib diisi.";
        return;
      }
      if (!this.getFloorsForBuilding(building).includes(floor)) {
        status.textContent = "Pilih lantai yang sudah terdaftar pada gedung ini.";
        return;
      }

      const room = {
        id: `room-${Date.now()}`,
        name,
        gedung: building,
        lantai: floor,
        kode: name.toUpperCase().replace(/[^A-Z0-9]+/g, ".").replace(/^\.+|\.+$/g, ""),
        createdAt: new Date().toISOString(),
        createdByUid: this.currentUser.uid
      };
      const roomKey = this.fnfRoomKey(room).toLowerCase();
      const exists = this.rooms.some((savedRoom) => this.fnfRoomKey(savedRoom).toLowerCase() === roomKey)
        || this.assets.some((asset) => asset.ruangan && this.fnfRoomKey(asset).toLowerCase() === roomKey);
      if (exists) {
        status.textContent = "Ruangan dengan gedung dan lantai tersebut sudah terdaftar.";
        return;
      }

      this.rooms.push(room);
      try {
        await SyncService.saveRoom(room);
      } catch (error) {
        this.rooms = this.rooms.filter((savedRoom) => savedRoom.id !== room.id);
        status.textContent = `Ruangan gagal disimpan: ${error.message}`;
        return;
      }
      this.persistRooms();
      this.selectedBuilding = building;
      this.fnfState = { room: null, categoryName: null, selectedAssetId: null };
      document.getElementById("room-form").reset();
      status.textContent = `Ruangan "${name}" berhasil ditambahkan.`;
      this.renderBuildingFilter();
      this.renderDashboardStats();
      this.renderFNF();
      this.renderRoomManagement();
      this.renderAssetLocationOptions();
      this.populateSearchRooms();
    });

    document.getElementById("room-building").addEventListener("change", () => {
      this.renderRoomFloorOptions();
    });
    document.getElementById("building-admin-list").addEventListener("click", (event) => {
      this.handleBuildingManagementAction(event);
    });

    document.getElementById("building-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = document.getElementById("building-form-status");
      if (!this.currentUser || this.currentUser.role !== "admin") {
        status.textContent = "Hanya Admin yang dapat mengelola gedung dan lantai.";
        return;
      }

      const name = this.normalizeBuildingName(document.getElementById("building-name").value);
      const floor = this.normalizeFloorName(document.getElementById("building-floor").value);
      if (!name || !floor) {
        status.textContent = "Nama gedung dan lantai wajib diisi.";
        return;
      }

      const existing = this.buildings.find((building) => building.name.toLowerCase() === name.toLowerCase());
      const building = existing || {
        id: `building-${Date.now()}`,
        name,
        floors: this.getFloorsForBuilding(name),
        createdAt: new Date().toISOString(),
        createdByUid: this.currentUser.uid
      };
      const previousFloors = [...(building.floors || [])];
      const floors = [...new Set([...previousFloors.map((value) => this.normalizeFloorName(value)), floor])];
      if (existing && floors.length === previousFloors.length) {
        status.textContent = `${floor} sudah terdaftar pada ${name}.`;
        return;
      }
      building.floors = floors;
      building.updatedAt = new Date().toISOString();
      if (!existing) this.buildings.push(building);

      try {
        await SyncService.saveBuilding(building);
      } catch (error) {
        if (existing) building.floors = previousFloors;
        else this.buildings = this.buildings.filter((item) => item.id !== building.id);
        status.textContent = `Gedung/lantai gagal disimpan: ${error.message}`;
        return;
      }
      localStorage.setItem("sarpras_buildings", JSON.stringify(this.buildings));
      document.getElementById("building-form").reset();
      document.getElementById("building-floor").value = "Lantai 1";
      status.textContent = `${name} · ${floor} berhasil disimpan.`;
      this.renderBuildingFilter();
      this.renderBuildingManagement();
      this.renderRoomBuildingOptions(name);
      this.renderAssetLocationOptions();
      this.renderDashboardStats();
      this.renderFNF();
    });

    // User Form Submit
    document.getElementById("user-crud-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!this.currentUser || this.currentUser.role !== "admin") {
        alert("Hanya Admin yang dapat membuat akun dan mengatur peran.");
        return;
      }
      const form = e.target;
      const submitButton = e.submitter || form.querySelector('button[type="submit"]');
      const submitLabel = submitButton ? submitButton.textContent : "";
      const isEditingUser = Boolean(document.getElementById("managed-uid").value.trim());
      form.setAttribute("aria-busy", "true");
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = isEditingUser ? "Menyimpan perubahan..." : "Membuat akun...";
      }
      this.setManagedUserFeedback("Sedang menyimpan ke Firebase. Jangan tutup formulir dulu.", "form");
      this.setManagedUserFeedback("", "list");
      try {
        await AuthService.upsertUserAccount({
          id: document.getElementById("managed-uid").value.trim(),
          name: document.getElementById("managed-name").value.trim(),
          email: document.getElementById("managed-email").value.trim(),
          unit: document.getElementById("managed-unit").value.trim(),
          role: document.getElementById("managed-role").value,
          password: document.getElementById("managed-password").value
        });
        e.target.reset();
        document.getElementById("user-form-panel").open = false;
        document.getElementById("managed-uid").value = "";
        document.getElementById("managed-password").required = true;
        document.getElementById("managed-password-hint").textContent = "(wajib untuk akun baru)";
        this.setManagedUserFormMode(false);
        await this.renderManagedUsers();
        this.setManagedUserFeedback(
          isEditingUser ? "Perubahan akun berhasil disimpan." : "Akun baru berhasil dibuat.",
          "list",
          "success"
        );
      } catch (error) {
        const isFunctionConnectionFailure = Boolean(window.cordova) && (
          error.code === "functions/unavailable"
          || error.message.includes("CORS")
          || error.message.includes("Failed to fetch")
        );
        const message = isFunctionConnectionFailure
          ? "Cloud Function Admin tidak dapat diakses dari Cordova. Pastikan fungsi sudah di-deploy dan periksa koneksi perangkat."
          : error.message;
        document.getElementById("user-form-panel").open = true;
        this.setManagedUserFeedback(`Akun tidak dapat disimpan: ${message}`, "form", "error");
      } finally {
        form.removeAttribute("aria-busy");
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = submitLabel;
        }
      }
    });

    document.getElementById("btn-cancel-managed-user").addEventListener("click", () => {
      this.cancelUserForm();
    });
  },

  async onAuthenticated() {
    const isAdmin = this.currentUser && this.currentUser.role === "admin";
    this.adminActiveReportId = null;
    this.userActiveReportId = null;
    this.reportDraftAssetId = null;
    this.reportComposeMode = false;
    this.navigationHistory = [];
    this.markingReportReads.clear();
    document.body.classList.toggle("role-admin", isAdmin);

    const secondaryNav = document.getElementById("nav-secondary");
    if (secondaryNav) {
      secondaryNav.dataset.tab = "";
      const userIcon = secondaryNav.querySelector(".icon-nav-user");
      const adminIcon = secondaryNav.querySelector(".icon-nav-admin");
      if (userIcon) userIcon.classList.toggle("hidden", isAdmin);
      if (adminIcon) adminIcon.classList.toggle("hidden", !isAdmin);
      const label = document.getElementById("nav-secondary-label");
      if (label) label.textContent = isAdmin ? "Aset" : "Cari";
    }

    const profileLabel = document.getElementById("nav-profile-label");
    if (profileLabel) profileLabel.textContent = isAdmin ? "Akun" : "Profil";

    document.querySelectorAll(".admin-only").forEach((el) => el.classList.toggle("hidden", !isAdmin));
    document.querySelectorAll(".user-only").forEach((el) => el.classList.toggle("hidden", isAdmin));

    const hour = new Date().getHours();
    const greeting = hour < 11 ? "pagi" : hour < 15 ? "siang" : hour < 18 ? "sore" : "malam";
    document.getElementById("dashboard-greeting").textContent =
      `Selamat ${greeting}, ${isAdmin ? "Admin" : (this.currentUser.name || "Pengguna")}`;

    try {
      const data = await SyncService.loadInitialData();
      this.assets = data.assets === null
        ? this.readLocalData("sarpras_assets", SAMPLE_ASSETS)
        : data.assets;
      this.rooms = data.rooms === null
        ? this.readLocalData("sarpras_rooms", [])
        : data.rooms;
      this.buildings = data.buildings === null
        ? this.readLocalData("sarpras_buildings", [])
        : data.buildings;
      const localReports = this.readLocalData("sarpras_reports", DEFAULT_SAMPLE_REPORTS);
      this.reports = data.reports === null
        ? (isAdmin ? localReports : localReports.filter((report) => report.senderUid === this.currentUser.uid))
        : data.reports;
      this.persistAssets();
      this.persistRooms();
      localStorage.setItem("sarpras_buildings", JSON.stringify(this.buildings));
      if (data.reports === null && isAdmin) {
        localStorage.setItem("sarpras_reports", JSON.stringify(this.reports));
      }
    } catch (error) {
      this.currentUser = null;
      document.getElementById("app-shell").classList.add("hidden");
      document.getElementById("view-login").classList.remove("hidden");
      document.getElementById("login-storage-status").classList.remove("hidden");
      throw new Error(`Data akun tidak dapat dimuat: ${error.message}`);
    }

    document.getElementById("view-login").classList.add("hidden");
    document.getElementById("login-storage-status").classList.add("hidden");
    document.getElementById("app-shell").classList.remove("hidden");
    document.body.classList.remove("login-active");

    this.renderDashboardStats();
    this.renderBuildingFilter();
    this.renderAssetLocationOptions();
    this.renderFNF();
    this.renderInventory();
    this.populateSearchRooms();
    this.renderSearchResults("", "");
    this.renderReportsTimeline();
    this.renderProfile();
    this.renderRoomManagement();
    this.renderBuildingManagement();
    if (isAdmin) this.renderManagedUsers();
    this.updateNotification();
    this.switchTab("tab-dashboard", { fromHistory: true });

    if (SyncService.firebaseEnabled) {
      SyncService.subscribe({
        onAssets: (assets) => {
          this.assets = assets;
          this.persistAssets();
          this.renderBuildingFilter();
          this.renderAssetLocationOptions();
          this.renderDashboardStats();
          this.renderFNF();
          this.renderRoomManagement();
          this.renderInventory();
          this.populateSearchRooms();
        },
        onRooms: (rooms) => {
          this.rooms = rooms;
          this.persistRooms();
          this.renderBuildingFilter();
          this.renderDashboardStats();
          this.renderFNF();
          this.renderRoomManagement();
          this.renderAssetLocationOptions();
          this.populateSearchRooms();
        },
        onBuildings: (buildings) => {
          this.buildings = buildings;
          localStorage.setItem("sarpras_buildings", JSON.stringify(this.buildings));
          this.renderBuildingFilter();
          this.renderBuildingManagement();
          this.renderRoomBuildingOptions();
          this.renderAssetLocationOptions();
          this.renderDashboardStats();
          this.renderFNF();
        },
        onReports: (reports) => {
          this.reports = reports;
          this.renderReportsTimeline();
          this.updateNotification();
          const activeReportId = isAdmin ? this.adminActiveReportId : this.userActiveReportId;
          if (activeReportId) this.markReportRead(activeReportId);
        },
        onScans: (scans) => {
          const scansByAsset = new Map();
          scans.forEach((scan) => {
            if (!scansByAsset.has(scan.assetId)) scansByAsset.set(scan.assetId, []);
            scansByAsset.get(scan.assetId).push({
              scannedBy: scan.scannedBy,
              scannerRole: scan.scannerRole,
              scannedAt: scan.scannedAt,
              rawInput: scan.rawInput,
              matchedIdBarang: scan.matchedIdBarang
            });
          });
          this.assets.forEach((asset) => {
            asset.scanHistory = scansByAsset.get(asset.id) || [];
          });
          this.renderFNF();
        },
        onError: (error) => {
          console.error("Sinkronisasi data gagal.", error);
          this.setStorageStatus(`Sinkronisasi terganggu: ${error.message}`);
        }
      });
    }
  },

  getReportUnreadCount(report, role) {
    const field = role === "admin" ? "adminUnreadCount" : "userUnreadCount";
    if (Object.prototype.hasOwnProperty.call(report, field)) {
      return Math.max(0, Number(report[field]) || 0);
    }
    const latestMessage = this.getReportMessages(report).slice(-1)[0];
    if (role === "admin") return latestMessage && latestMessage.senderRole !== "admin" ? 1 : 0;
    return latestMessage && latestMessage.senderRole === "admin" ? 1 : 0;
  },

  updateNotification() {
    const dot = document.getElementById("notif-dot");
    const navBadge = document.getElementById("nav-report-unread");
    const reportNavButton = document.querySelector('.nav-btn[data-tab="tab-reports"]');
    if (!this.currentUser) {
      if (dot) dot.classList.add("hidden");
      if (navBadge) navBadge.classList.add("hidden");
      this.updateNativeNotificationBadge(0);
      return;
    }

    const userId = this.currentUser.uid || this.currentUser.id;
    const reports = this.currentUser.role === "admin"
      ? this.reports
      : this.reports.filter((report) => report.senderUid === userId);
    const unreadCount = reports.reduce(
      (total, report) => total + this.getReportUnreadCount(report, this.currentUser.role),
      0
    );
    this.updateNativeNotificationBadge(unreadCount);
    const countLabel = unreadCount > 99 ? "99+" : String(unreadCount);
    if (dot) {
      dot.textContent = countLabel;
      dot.classList.toggle("hidden", unreadCount === 0);
    }
    if (navBadge) {
      navBadge.textContent = countLabel;
      navBadge.classList.toggle("hidden", unreadCount === 0);
      navBadge.setAttribute("aria-label", `${unreadCount} pesan laporan belum dibaca`);
    }
    const notificationButton = document.getElementById("btn-notif");
    if (notificationButton) {
      notificationButton.setAttribute(
        "aria-label",
        unreadCount > 0 ? `${unreadCount} pesan belum dibaca` : "Notifikasi pesan"
      );
    }
    if (reportNavButton) {
      reportNavButton.setAttribute(
        "aria-label",
        unreadCount > 0 ? `Laporan, ${unreadCount} pesan belum dibaca` : "Laporan"
      );
    }
  },

  updateNativeNotificationBadge(count) {
    const badge = window.cordova
      && window.cordova.plugins
      && window.cordova.plugins.notification
      && window.cordova.plugins.notification.badge;
    if (!badge || typeof badge.set !== "function" || typeof badge.isSupported !== "function") return;
    this.nativeBadgeCount = count;
    if (this.nativeBadgeSupported === false) return;
    if (this.nativeBadgeSupported === true) {
      badge.set(count);
      return;
    }
    badge.isSupported((supported) => {
      this.nativeBadgeSupported = Boolean(supported);
      if (!supported) {
        console.info("Peluncur perangkat tidak mendukung badge angka aplikasi.");
        return;
      }
      badge.set(this.nativeBadgeCount);
    });
  },

  async markReportRead(reportId, showError = false) {
    const report = this.reports.find((item) => item.id === reportId);
    if (!report || !this.currentUser || this.markingReportReads.has(reportId)) return;
    const role = this.currentUser.role;
    if (this.getReportUnreadCount(report, role) === 0) return;

    this.markingReportReads.add(reportId);
    try {
      await SyncService.markReportRead(reportId, role);
      report[role === "admin" ? "adminUnreadCount" : "userUnreadCount"] = 0;
      localStorage.setItem("sarpras_reports", JSON.stringify(this.reports));
      this.updateNotification();
      this.renderReportsTimeline();
    } catch (error) {
      console.error("Status baca laporan gagal disimpan.", error);
      if (showError) {
        const detail = error.code === "permission-denied"
          || /Missing or insufficient permissions/i.test(error.message || "")
          ? "Aturan Firestore belum mengizinkan pembaruan status laporan. Jalankan firebase deploy --only firestore:rules --project sistem-inventaris-aset, lalu buka ulang chat."
          : error.message;
        alert(`Laporan belum dapat ditandai sudah dibaca: ${detail}`);
      }
    } finally {
      this.markingReportReads.delete(reportId);
    }
  },

  scanBarcodeWithCordovaCamera(statusElement = document.getElementById("scan-camera-status")) {
    if (!navigator.camera || !window.Camera || !window.Code39Scanner) {
      return false;
    }
    navigator.camera.getPicture(async (photoData) => {
      try {
        const rawValue = await window.Code39Scanner.decodeImage(photoData);
        document.getElementById("scan-raw-input").value = rawValue;
        await this.processScanInput();
      } catch (error) {
        if (statusElement) statusElement.textContent = `Barcode tidak terbaca dari foto: ${error.message}`;
      }
    }, (error) => {
      if (statusElement) statusElement.textContent = `Pemindaian dibatalkan atau gagal: ${error}`;
    }, {
      quality: 90,
      destinationType: window.Camera.DestinationType.DATA_URL,
      sourceType: window.Camera.PictureSourceType.CAMERA,
      encodingType: window.Camera.EncodingType.JPEG,
      mediaType: window.Camera.MediaType.PICTURE,
      targetWidth: 1920,
      targetHeight: 1080,
      correctOrientation: true,
      allowEdit: false,
      saveToPhotoAlbum: false
    });
    return true;
  },

  async toggleCameraScanner() {
    if (this.cameraStream || this.cameraReaderControls || this.cameraFrame) {
      this.stopCameraScanner();
      return;
    }
    this.lastCameraScanValue = null;
    const status = document.getElementById("scan-camera-status");
    const resultBox = document.getElementById("scan-result-box");
    const video = document.getElementById("scan-camera-video");
    const placeholder = document.getElementById("scan-idle-placeholder");
    const viewport = document.getElementById("scan-viewport");
    const indicator = document.getElementById("scan-camera-indicator");
    const flashButton = document.getElementById("btn-flash-toggle");

    if (resultBox) resultBox.innerHTML = "";

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (this.scanBarcodeWithCordovaCamera(status)) return;
      alert("Kamera tidak didukung pada browser ini. Anda dapat memasukkan kode secara langsung.");
      return;
    }

    try {
      const constraintProfiles = [
        { audio: false, video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 }, height: { ideal: 1080 } } },
        { audio: false, video: { facingMode: "environment" } },
        { audio: false, video: true }
      ];
      let streamError = null;
      for (const constraints of constraintProfiles) {
        try {
          this.cameraStream = await navigator.mediaDevices.getUserMedia(constraints);
          streamError = null;
          break;
        } catch (err) {
          streamError = err;
          if (err && (err.name === "NotAllowedError" || err.name === "PermissionDeniedError")) {
            break;
          }
        }
      }
      if (streamError) throw streamError;
      const videoTrack = this.cameraStream.getVideoTracks()[0];
      const capabilities = videoTrack && videoTrack.getCapabilities
        ? videoTrack.getCapabilities()
        : {};
      this.cameraTorchSupported = Boolean(capabilities && capabilities.torch);

      // Apply focus/exposure independently from zoom so autofocus is never blocked if zoom fails
      const focusEnhancements = [];
      if (Array.isArray(capabilities.focusMode) && capabilities.focusMode.includes("continuous")) {
        focusEnhancements.push({ focusMode: "continuous" });
      }
      if (Array.isArray(capabilities.exposureMode) && capabilities.exposureMode.includes("continuous")) {
        focusEnhancements.push({ exposureMode: "continuous" });
      }
      if (focusEnhancements.length) {
        try {
          await videoTrack.applyConstraints({ advanced: focusEnhancements });
        } catch (error) {
          console.warn("Autofokus atau eksposur kontinu tidak dapat diterapkan.", error);
        }
      }

      let hardwareZoomRequested = false;
      if (capabilities.zoom && typeof capabilities.zoom.max === "number") {
        const zoom = Math.min(capabilities.zoom.max, Math.max(capabilities.zoom.min || 1, 1.8));
        try {
          await videoTrack.applyConstraints({ advanced: [{ zoom }] });
          hardwareZoomRequested = true;
        } catch (error) {
          hardwareZoomRequested = false;
          console.warn("Zoom perangkat keras kamera tidak dapat diterapkan.", error);
        }
      }

      if (video) {
        video.srcObject = this.cameraStream;
        video.classList.toggle("scan-camera-digital-zoom", !hardwareZoomRequested);
        video.classList.remove("hidden");
        await video.play();
      }
      if (placeholder) placeholder.classList.add("hidden");
      if (viewport) viewport.classList.add("is-camera-active");
      if (indicator) {
        indicator.classList.remove("is-inactive");
        indicator.classList.add("is-active");
        indicator.querySelector(".scan-camera-indicator-label").textContent = "KAMERA AKTIF";
      }
      if (flashButton) {
        flashButton.classList.remove("hidden");
        flashButton.disabled = !this.cameraTorchSupported;
        flashButton.title = this.cameraTorchSupported
          ? "Nyalakan lampu"
          : "Lampu flash tidak didukung perangkat ini";
        flashButton.setAttribute("aria-label", flashButton.title);
      }
      const btn = document.getElementById("btn-camera-capture");
      const btnLabel = document.getElementById("camera-button-label");
      if (btnLabel) btnLabel.textContent = "Tutup kamera";
      if (btn) btn.setAttribute("aria-pressed", "true");
      const completeScan = async (rawValue) => {
        if (
          !this.cameraStream
          || this.scanProcessing
          || rawValue === this.lastCameraScanValue
        ) return;
        this.scanProcessing = true;
        this.lastCameraScanValue = rawValue;
        document.getElementById("scan-raw-input").value = rawValue;
        try {
          const result = await this.processScanInput();
          if (!result.found) {
            if (status) status.textContent = "";
            window.setTimeout(() => {
              if (this.lastCameraScanValue === rawValue) {
                this.lastCameraScanValue = null;
              }
            }, 2500);
          }
        } finally {
          this.scanProcessing = false;
        }
      };

      if ("BarcodeDetector" in window) {
        try {
          const supportedFormats = await window.BarcodeDetector.getSupportedFormats();
          if (supportedFormats.includes("code_39")) {
            const nativeDetector = new window.BarcodeDetector({ formats: ["code_39"] });
            let lastNativeCheck = 0;
            const detectNativeFrame = async (timestamp) => {
              if (!this.cameraStream || !video) return;
              if (timestamp - lastNativeCheck >= 90 && video.readyState >= 2 && video.videoWidth > 0) {
                lastNativeCheck = timestamp;
                try {
                  const results = await nativeDetector.detect(video);
                  if (results.length && results[0].rawValue) {
                    await completeScan(results[0].rawValue);
                    return;
                  }
                } catch (nativeErr) {
                  console.warn("BarcodeDetector native berhenti; beralih penuh ke Code39Scanner.", nativeErr);
                  this.cameraFrame = null;
                  return;
                }
              }
              if (this.cameraStream) {
                this.cameraFrame = requestAnimationFrame(detectNativeFrame);
              }
            };
            this.cameraFrame = requestAnimationFrame(detectNativeFrame);
          }
        } catch (error) {
          console.warn("BarcodeDetector Code 39 tidak tersedia; menggunakan Code39Scanner.", error);
        }
      }

      if (window.Code39Scanner) {
        if (status) status.textContent = "";
        this.cameraReaderControls = await window.Code39Scanner.start(
          video,
          (rawValue) => {
            completeScan(rawValue).catch((error) => {
              console.error("Hasil pemindaian barcode gagal diproses.", error);
              if (status) status.textContent = `Hasil barcode gagal diproses. Kamera tetap aktif: ${error.message}`;
            });
          },
          (error) => {
            console.error("Pembacaan barcode Code 39 gagal.", error);
            if (status) {
              status.textContent = `Pembacaan barcode gagal. Kamera tetap aktif; coba atur posisi barcode: ${error.message}`;
            }
          }
        );
      } else if (!this.cameraFrame && status) {
        status.textContent = "Pemindai belum termuat. Masukkan ID barang secara manual.";
      }
    } catch (err) {
      this.stopCameraScanner();
      if (window.cordova && this.scanBarcodeWithCordovaCamera(status)) {
        return;
      }
      const isDenied = err && (err.name === "NotAllowedError" || err.name === "PermissionDeniedError" || /permission|denied/i.test(err.message || ""));
      if (status) {
        status.textContent = isDenied
          ? "Kamera tidak aktif: Izin kamera ditolak. Berikan izin kamera di pengaturan aplikasi lalu coba lagi."
          : `Kamera tidak aktif: ${err.message}`;
      }
    }
  },

  async toggleCameraTorch() {
    const track = this.cameraStream && this.cameraStream.getVideoTracks()[0];
    const status = document.getElementById("scan-camera-status");
    const button = document.getElementById("btn-flash-toggle");
    if (!track || !this.cameraTorchSupported) {
      return;
    }

    const nextState = !this.cameraTorchEnabled;
    try {
      await track.applyConstraints({ advanced: [{ torch: nextState }] });
      this.cameraTorchEnabled = nextState;
      if (button) {
        button.classList.toggle("flash-active", nextState);
        button.setAttribute("aria-pressed", String(nextState));
        button.setAttribute("aria-label", nextState ? "Matikan lampu" : "Nyalakan lampu");
        button.title = nextState ? "Matikan lampu" : "Nyalakan lampu";
      }
    } catch (error) {
      if (status) status.textContent = `Lampu kamera gagal diubah: ${error.message}`;
    }
  },

  stopCameraScanner() {
    if (this.cameraFrame) cancelAnimationFrame(this.cameraFrame);
    this.cameraFrame = null;
    this.scanProcessing = false;
    this.lastCameraScanValue = null;
    if (this.cameraReaderControls) {
      this.cameraReaderControls.stop();
      this.cameraReaderControls = null;
    }
    if (this.cameraStream) {
      this.cameraStream.getTracks().forEach((t) => t.stop());
      this.cameraStream = null;
    }
    const video = document.getElementById("scan-camera-video");
    const placeholder = document.getElementById("scan-idle-placeholder");
    const viewport = document.getElementById("scan-viewport");
    const indicator = document.getElementById("scan-camera-indicator");
    const flashButton = document.getElementById("btn-flash-toggle");
    if (video) {
      video.classList.add("hidden");
      video.classList.remove("scan-camera-digital-zoom");
      video.srcObject = null;
    }
    if (placeholder) placeholder.classList.remove("hidden");
    if (viewport) viewport.classList.remove("is-camera-active");
    if (indicator) {
      indicator.classList.remove("is-active");
      indicator.classList.add("is-inactive");
      indicator.querySelector(".scan-camera-indicator-label").textContent = "KAMERA NONAKTIF";
    }
    this.cameraTorchSupported = false;
    this.cameraTorchEnabled = false;
    if (flashButton) {
      flashButton.classList.add("hidden");
      flashButton.classList.remove("flash-active");
      flashButton.disabled = true;
      flashButton.setAttribute("aria-pressed", "false");
      flashButton.setAttribute("aria-label", "Lampu flash tidak didukung");
      flashButton.title = "Lampu flash belum tersedia";
    }
    const btn = document.getElementById("btn-camera-capture");
    const btnLabel = document.getElementById("camera-button-label");
    if (btnLabel) btnLabel.textContent = "Buka kamera";
    if (btn) btn.setAttribute("aria-pressed", "false");
    const status = document.getElementById("scan-camera-status");
    if (status) status.textContent = "";
  },

  async processScanInput() {
    const raw = document.getElementById("scan-raw-input").value.trim();
    const res = await ScanService.processScan(raw, this.assets, this.currentUser);
    if (res.found) {
      try {
        await SyncService.recordScan(res.asset.id, res.asset.scanHistory[0]);
      } catch (error) {
        alert(`Aset ditemukan, tetapi riwayat scan gagal disimpan: ${error.message}`);
      }
      const isGrouped = (Number(res.asset.qty) || 1) > 1;
      this.openSearchAsset(res.asset.id, res.expectedOutputId, isGrouped);
      return res;
    }
    this.renderScanResult(res);
    return res;
  },

  handleDeviceBack() {
    if (this.cameraStream || this.cameraReaderControls) {
      this.stopCameraScanner();
      return;
    }
    if (document.body.classList.contains("keyboard-open")) {
      if (document.activeElement && typeof document.activeElement.blur === "function") {
        document.activeElement.blur();
      }
      return;
    }
    if (!document.getElementById("panel-asset-form").classList.contains("hidden")) {
      this.closeAssetForm();
      return;
    }
    if (!document.getElementById("panel-print-label").classList.contains("hidden")) {
      this.closePrintLabel();
      return;
    }
    if (!document.getElementById("tab-reports").classList.contains("hidden")) {
      if (this.currentUser && this.currentUser.role === "admin" && this.adminActiveReportId) {
        this.backToAdminReportList();
        return;
      }
      if (this.currentUser && this.currentUser.role === "user"
        && (this.userActiveReportId || this.reportComposeMode || this.reportDraftAssetId)) {
        this.backToUserReports();
        return;
      }
    }
    if (!document.getElementById("tab-dashboard").classList.contains("hidden")) {
      if (this.fnfState.selectedAssetId || this.fnfState.categoryName || this.fnfState.room) {
        document.getElementById("btn-header-back").click();
      }
      return;
    }

    const previousTab = this.navigationHistory.pop();
    if (previousTab) {
      this.switchTab(previousTab, { fromHistory: true });
      return;
    }
    this.fnfReset();
    this.switchTab("tab-dashboard", { fromHistory: true });
  },

  switchTab(tabId, { fromHistory = false } = {}) {
    if (tabId === "tab-inventory" && (!this.currentUser || this.currentUser.role !== "admin")) return;
    if (tabId === "panel-print-label" && (!this.currentUser || this.currentUser.role !== "admin")) {
      alert("Hanya Admin yang dapat mencetak label aset.");
      return;
    }
    const currentTab = Array.from(document.querySelectorAll(".tab-view"))
      .find((view) => !view.classList.contains("hidden"));
    if (!fromHistory && currentTab && currentTab.id.startsWith("tab-")
      && typeof tabId === "string" && tabId.startsWith("tab-") && currentTab.id !== tabId) {
      this.navigationHistory.push(currentTab.id);
      this.navigationHistory = this.navigationHistory.slice(-20);
    }
    this.stopCameraScanner();
    document.body.classList.toggle("report-chat-active", tabId === "tab-reports");
    document.querySelectorAll(".tab-view").forEach((v) => v.classList.add("hidden"));

    const targetEl = document.getElementById(tabId);
    if (targetEl) targetEl.classList.remove("hidden");

    const isDashboard = tabId === "tab-dashboard";
    const isAdmin = this.currentUser && this.currentUser.role === "admin";
    const titles = {
      "tab-search": "Pencarian aset",
      "tab-scan": "Scan barcode",
      "tab-reports": isAdmin ? "Kotak Masuk Laporan" : "Laporan saya",
      "tab-profile": isAdmin ? "Kelola akun pengguna" : "Profil saya",
      "tab-inventory": "Data inventaris",
      "panel-asset-form": "Tambah aset",
      "panel-print-label": "Cetak label barcode"
    };

    const brandLockup = document.querySelector(".brand-lockup");
    const backBtn = document.getElementById("btn-header-back");
    const notifBtn = document.getElementById("btn-notif");
    const adminBadge = document.getElementById("header-admin-badge");
    const titleSpan = document.getElementById("header-page-title");

    if (brandLockup) brandLockup.classList.toggle("hidden", !isDashboard);
    if (backBtn) backBtn.classList.toggle("hidden", isDashboard);
    if (notifBtn) notifBtn.classList.toggle("hidden", !isDashboard);
    if (titleSpan) titleSpan.textContent = titles[tabId] || "";

    // Show Admin badge on admin specific screens
    if (adminBadge) {
      const showAdmin = isAdmin && ["tab-inventory", "panel-asset-form", "panel-print-label", "tab-profile"].includes(tabId);
      adminBadge.classList.toggle("hidden", !showAdmin);
    }

    if (isDashboard) this.updateFNFHeader();

    document.querySelectorAll(".nav-btn").forEach((b) => {
      const navTarget = b.dataset.tab || (isAdmin ? b.dataset.adminTab : b.dataset.userTab);
      b.classList.toggle("active", navTarget === tabId);
    });
    window.scrollTo(0, 0);
  },

  renderInventory() {
    const search = document.getElementById("inventory-search");
    const list = document.getElementById("inventory-list");
    if (!search || !list) return;

    const term = search.value.trim().toLowerCase();
    const inventoryCounts = this.assets.reduce((counts, asset) => {
      this.getAssetUnitEntries(asset).forEach((unit) => {
        counts.total += 1;
        const status = String(unit.status || "Baik").trim().toLowerCase();
        if (status === "baik") counts.good += 1;
        else if (status === "maintenance" || status === "rusak") counts.maintenance += 1;
        else if (status === "hilang") counts.lost += 1;
      });
      return counts;
    }, { total: 0, good: 0, maintenance: 0, lost: 0 });

    document.getElementById("inventory-total").textContent = inventoryCounts.total.toLocaleString("id-ID");
    document.getElementById("inventory-good").textContent = inventoryCounts.good.toLocaleString("id-ID");
    document.getElementById("inventory-maintenance").textContent = inventoryCounts.maintenance.toLocaleString("id-ID");
    document.getElementById("inventory-lost").textContent = inventoryCounts.lost.toLocaleString("id-ID");

    const filtered = this.assets.filter((asset) => {
      const matchesStatus = !this.inventoryStatus
        || this.getAssetUnitEntries(asset).some((unit) => unit.status === this.inventoryStatus);
      const haystack = `${asset.nama_barang} ${asset.id_barang} ${asset.kode} ${asset.ruangan} ${asset.gedung}`.toLowerCase();
      return matchesStatus && haystack.includes(term);
    });

    document.getElementById("inventory-count").textContent = `${filtered.length} aset`;

    list.innerHTML = filtered.length
      ? filtered.map((asset) => `
        <article class="inventory-item-card">
          <div class="inventory-item-meta" onclick="App.openSearchAsset('${asset.id}')" style="cursor:pointer;">
            <strong>${asset.nama_barang}</strong>
            <small>${asset.id_barang} · ${asset.gedung ? asset.gedung.replace("Gedung ", "Gd. ") : "Gd. 6"}</small>
            <div style="margin-top:2px;">
              ${this.renderAssetStatusBadges(asset)}
            </div>
          </div>
          <div class="inventory-item-actions">
            <button type="button" class="btn-icon-square btn-icon-edit" aria-label="Edit ${asset.nama_barang}" onclick="App.editAsset('${asset.id}')">
              <svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
            </button>
            <button type="button" class="btn-icon-square btn-icon-delete" aria-label="Hapus ${asset.nama_barang}" onclick="App.deleteAsset('${asset.id}')">
              <svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
            </button>
          </div>
        </article>`).join("")
      : `<div class="card" style="text-align:center; color:var(--text-muted); padding:20px;">Tidak ada data aset ditemukan.</div>`;
  },

  updateFNFHeader() {
    const active = !document.getElementById("tab-dashboard").classList.contains("hidden");
    if (!active) return;
    const { room, categoryName, selectedAssetId } = this.fnfState;
    const asset = selectedAssetId ? this.assets.find((item) => item.id === selectedAssetId) : null;
    const hasDrilldown = active && Boolean(room);

    document.querySelector(".brand-lockup").classList.toggle("hidden", hasDrilldown);
    document.getElementById("btn-header-back").classList.toggle("hidden", !hasDrilldown);
    document.getElementById("btn-notif").classList.toggle("hidden", hasDrilldown);
    document.getElementById("dashboard-main-view").classList.toggle("hidden", hasDrilldown);

    const titleEl = document.getElementById("header-page-title");
    if (asset) {
      titleEl.textContent = "Detail aset";
    } else if (categoryName) {
      titleEl.textContent = categoryName;
    } else if (room) {
      titleEl.textContent = this.fnfRoomLabel(room);
    }
  },

  populateAssetClassificationOptions() {
    const categorySelect = document.getElementById("f-kat-select");
    const bureauSelect = document.getElementById("f-biro-select");
    if (categorySelect) {
      categorySelect.innerHTML = `<option value="">Pilih kategori KAT</option>${ASSET_CATEGORIES.map(
        ({ code, name }) => `<option value="${code}">${code} - ${this.escapeHTML(name)}</option>`
      ).join("")}`;
    }
    if (bureauSelect) {
      bureauSelect.innerHTML = `<option value="">Pilih unit pemilik</option>${ASSET_BUREAUS.map(
        ({ code, name }) => `<option value="${code}">${code} - ${this.escapeHTML(name)}</option>`
      ).join("")}`;
    }
  },

  syncAssetClassificationFields() {
    const category = ASSET_CATEGORIES.find(
      (item) => item.code === document.getElementById("f-kat-select").value
    );
    const bureau = ASSET_BUREAUS.find(
      (item) => item.code === document.getElementById("f-biro-select").value
    );
    document.getElementById("f-kat").value = category ? category.name : "";
    document.getElementById("f-kat-code").value = category ? category.code : "";
    document.getElementById("f-biro").value = bureau ? bureau.name : "";
    document.getElementById("f-biro-code").value = bureau ? bureau.code : "";
  },

  findClassificationCode(options, code, label) {
    const storedCode = String(code || "").trim();
    const storedLabel = String(label || "").replace(/^\s*\d+\s*-\s*/, "").trim().toLowerCase();
    const exactCode = options.find((item) => item.code === storedCode);
    if (exactCode) return exactCode.code;
    if (!storedLabel) return "";
    const matchingLabel = options.find((item) => item.name.toLowerCase() === storedLabel)
      || options.find((item) => item.name.replace(/^biro\s+/i, "").toLowerCase() === storedLabel)
      || options.find((item) => item.name.toLowerCase().includes(storedLabel));
    if (!matchingLabel && options === ASSET_BUREAUS) {
      const legacyBureauCodes = {
        sarpras: "213",
        akademik: "211",
        "it & jaringan": "216"
      };
      return legacyBureauCodes[storedLabel] || "";
    }
    return matchingLabel ? matchingLabel.code : "";
  },

  selectAssetClassifications(asset) {
    document.getElementById("f-kat-select").value = this.findClassificationCode(
      ASSET_CATEGORIES,
      asset.kat_code,
      asset.kat
    );
    document.getElementById("f-biro-select").value = this.findClassificationCode(
      ASSET_BUREAUS,
      asset.biro_code,
      asset.biro
    );
    this.syncAssetClassificationFields();
  },

  getAssetNumber(asset) {
    const longCodeNumber = String(asset.kode || "").match(/\.(\d{4,})$/);
    if (longCodeNumber && Number(longCodeNumber[1]) > 0) return Number(longCodeNumber[1]);
    const shortCodeNumber = String(asset.id_barang || "").match(/\.(\d+)$/);
    return shortCodeNumber && Number(shortCodeNumber[1]) > 0 ? Number(shortCodeNumber[1]) : 1;
  },

  getAssetUnitCode(asset, unitIndex) {
    const prefix = String(asset.id_barang || "").replace(/\.\d+$/, "");
    const startNumber = this.getAssetNumber(asset) || 1;
    const number = startNumber + Math.max(Number(unitIndex) || 1, 1) - 1;
    return `${prefix}.${String(number).padStart(2, "0")}`;
  },

  getAssetUnitStatus(asset, unitCode) {
    const statusKey = String(unitCode || "").match(/\.(\d+)$/)?.[1];
    return (statusKey && asset.unitStatuses?.[statusKey]) || asset.status || "Baik";
  },

  getAssetUnitEntries(asset) {
    const quantity = Math.max(Number(asset.qty) || 1, 1);
    return Array.from({ length: quantity }, (_, index) => {
      const unitCode = quantity === 1
        ? asset.id_barang
        : this.getAssetUnitCode(asset, index + 1);
      return {
        code: unitCode,
        status: this.getAssetUnitStatus(asset, unitCode)
      };
    });
  },

  renderAssetStatusBadges(asset) {
    const counts = new Map();
    this.getAssetUnitEntries(asset).forEach(({ status }) => {
      counts.set(status, (counts.get(status) || 0) + 1);
    });
    return [...counts.entries()].map(([status, count]) => `
      <span class="status-badge status-${this.escapeHTML(status)}">${this.escapeHTML(status)}${count > 1 ? ` · ${count} unit` : ""}</span>
    `).join(" ");
  },

  getAssetUnitStatusKey(unitCode) {
    return String(unitCode || "").match(/\.(\d+)$/)?.[1] || null;
  },

  setAssetUnitEditMode(unitCode) {
    const unitStatusNote = document.getElementById("asset-unit-status-note");
    if (unitStatusNote) {
      unitStatusNote.classList.toggle("hidden", !unitCode);
      unitStatusNote.textContent = unitCode
        ? `Status hanya diubah untuk unit ${unitCode}. Data umum barang berlaku untuk semua unit.`
        : "";
    }

    [
      "f-nama",
      "f-kbr",
      "f-kat",
      "f-kat-code",
      "f-kat-select",
      "f-biro-select",
      "f-qty",
      "f-biro",
      "f-biro-code",
      "f-tgl",
      "f-gedung",
      "f-ruangan",
      "f-ruangan-select",
      "f-area",
      "f-area-code",
      "f-foto-url",
      "asset-photo-file",
      "btn-photo-camera",
      "btn-photo-library"
    ].forEach((id) => {
      const field = document.getElementById(id);
      if (field) field.disabled = Boolean(unitCode);
    });
  },

  getAssetUnitIndex(asset, unitCode) {
    const match = String(unitCode || "").match(/\.(\d+)$/);
    if (!match) return 1;
    const startNumber = this.getAssetNumber(asset) || 1;
    return Math.max(Number(match[1]) - startNumber + 1, 1);
  },

  getAssetIdentitySequence(assetId, name, building, floor, room, quantity) {
    const normalizedName = String(name || "").trim().toLocaleLowerCase("id");
    if (!normalizedName || !room) return 1;
    const roomKey = this.fnfRoomKey({ gedung: building, lantai: floor, ruangan: room }).toLowerCase();
    const sameRoomAssets = this.assets.filter((asset) =>
      asset.id !== assetId
      && String(asset.nama_barang || "").trim().toLocaleLowerCase("id") === normalizedName
      && this.fnfRoomKey(asset).toLowerCase() === roomKey
    );
    const nextNumber = sameRoomAssets.reduce((highest, asset) => {
      const start = this.getAssetNumber(asset);
      const occupied = Math.max(Number(asset.qty) || 1, 1);
      return Math.max(highest, start + occupied - 1);
    }, 0) + 1;
    const currentAsset = this.assets.find((asset) => asset.id === assetId);
    if (
      currentAsset
      && String(currentAsset.nama_barang || "").trim().toLocaleLowerCase("id") === normalizedName
      && this.fnfRoomKey(currentAsset).toLowerCase() === roomKey
    ) {
      const currentNumber = this.getAssetNumber(currentAsset);
      const currentEnd = currentNumber + Math.max(Number(quantity) || 1, 1) - 1;
      const overlaps = sameRoomAssets.some((asset) => {
        const otherStart = this.getAssetNumber(asset);
        const otherEnd = otherStart + Math.max(Number(asset.qty) || 1, 1) - 1;
        return currentNumber <= otherEnd && otherStart <= currentEnd;
      });
      if (currentNumber > 0 && !overlaps) return currentNumber;
    }
    return nextNumber;
  },

  buildAssetUnitIdentity(identity, sequence) {
    const suffix = String(sequence).padStart(2, "0");
    const paddedSeq = String(sequence).padStart(4, "0");
    return {
      shortCode: `${identity.itemCode || "KBR"}.${identity.areaCode || "LOC"}.${suffix}`,
      fullCode: `INV.SRPS.${identity.categoryCode}.${identity.bureauCode}.${identity.dateCode}.${identity.itemCode || "KBR"}.${identity.areaCode || "LOC"}.${paddedSeq}`
    };
  },

  getAssetFormIdentity() {
    let location = [];
    try {
      location = JSON.parse(document.getElementById("f-gedung").value);
    } catch (error) {
      location = [];
    }
    const [building = "", floor = ""] = location;
    const name = document.getElementById("f-nama").value.trim();
    const itemCode = document.getElementById("f-kbr").value.trim().toUpperCase();
    const areaName = document.getElementById("f-area").value.trim();
    const areaCode = document.getElementById("f-area-code").value.trim().toUpperCase();
    const room = document.getElementById("f-ruangan").value.trim();
    const quantity = Math.max(Number(document.getElementById("f-qty").value) || 1, 1);
    const sequence = this.getAssetIdentitySequence(
      document.getElementById("asset-doc-id").value,
      name,
      building,
      floor,
      room,
      quantity
    );
    const dateValue = document.getElementById("f-tgl").value;
    const dateCode = dateValue ? `${dateValue.slice(5, 7)}${dateValue.slice(2, 4)}` : "MMYY";
    const categoryCode = document.getElementById("f-kat-code").value || "KAT";
    const bureauCode = document.getElementById("f-biro-code").value || "BIRO";
    const baseIdentity = {
      name,
      itemCode,
      areaName,
      areaCode,
      categoryCode,
      bureauCode,
      dateCode,
      sequence,
      quantity
    };
    const unitIds = this.buildAssetUnitIdentity(baseIdentity, sequence);
    return { ...baseIdentity, ...unitIds };
  },

  updateAssetIdentityPreview() {
    const identity = this.getAssetFormIdentity();
    const isNew = !document.getElementById("asset-doc-id").value;
    document.getElementById("f-id-barang").value = identity.shortCode;
    document.getElementById("f-kode").value = identity.fullCode;
    if (isNew && identity.quantity > 1) {
      const lastSeq = identity.sequence + identity.quantity - 1;
      const lastUnitIds = this.buildAssetUnitIdentity(identity, lastSeq);
      document.getElementById("preview-auto-id").textContent =
        `${identity.shortCode} – ${lastUnitIds.shortCode} (${identity.quantity} unit terpisah)`;
      document.getElementById("preview-auto-fullcode").textContent =
        `${identity.fullCode} – ...${String(lastSeq).padStart(4, "0")}`;
    } else {
      document.getElementById("preview-auto-id").textContent = identity.shortCode;
      document.getElementById("preview-auto-fullcode").textContent = identity.fullCode;
    }
  },

  getFilteredAssetsByBuilding() {
    return this.assets.filter((asset) => {
      return this.selectedBuilding === "Semua"
        || (asset.gedung || "").toLowerCase() === this.selectedBuilding.toLowerCase();
    });
  },

  getBuildingOptions() {
    const additionalBuildings = [
      ...this.buildings.map((building) => building.name),
      ...this.assets.map((asset) => asset.gedung),
      ...this.rooms.map((room) => room.gedung)
    ]
      .filter((building) => building && !BUILDINGS.includes(building));
    return [...new Set([...BUILDINGS, ...additionalBuildings])];
  },

  getFloorsForBuilding(buildingName) {
    const building = this.buildings.find((item) => item.name.toLowerCase() === buildingName.toLowerCase());
    const floors = [
      ...(building && Array.isArray(building.floors) ? building.floors : []),
      ...(BUILDINGS.includes(buildingName) ? ["Lantai 1"] : []),
      ...this.assets
        .filter((asset) => asset.gedung === buildingName)
        .map((asset) => this.getAssetFloor(asset)),
      ...this.rooms
        .filter((room) => room.gedung === buildingName)
        .map((room) => this.normalizeFloorName(room.lantai))
    ].map((floor) => this.normalizeFloorName(floor)).filter(Boolean);
    return [...new Set(floors)].sort((a, b) => a.localeCompare(b, "id", { numeric: true }));
  },

  renderDashboardStats() {
    const list = this.getFilteredAssetsByBuilding();
    const rooms = new Set(list.filter((asset) => asset.ruangan).map((asset) => this.fnfRoomKey(asset)));
    this.rooms.forEach((room) => {
      const matchesBuilding = this.selectedBuilding === "Semua"
        || room.gedung === this.selectedBuilding;
      if (matchesBuilding) rooms.add(this.fnfRoomKey(room));
    });
    const totalQty = list.reduce((sum, asset) => sum + (Number(asset.qty) || 0), 0);
    document.getElementById("stat-rooms").textContent = rooms.size.toLocaleString("id-ID");
    document.getElementById("stat-assets").textContent = totalQty.toLocaleString("id-ID");
    document.getElementById("room-count-label").textContent = `${rooms.size.toLocaleString("id-ID")} ruangan`;
    document.getElementById("building-caption").textContent =
      this.selectedBuilding === "Semua"
        ? "SEMUA GEDUNG"
        : this.selectedBuilding.toUpperCase();
  },

  renderBuildingFilter() {
    const container = document.getElementById("building-filter");
    if (!container) return;
    const buildings = this.getBuildingOptions();
    container.innerHTML = buildings.map(
      (building) =>
        `<button type="button" class="chip ${this.selectedBuilding === building ? "active" : ""}" data-building="${this.escapeHTML(building)}" aria-pressed="${this.selectedBuilding === building}">${this.escapeHTML(building.replace("Gedung ", "Gd. "))}</button>`
    ).join("");
    this.renderRoomBuildingOptions();
  },

  selectBuilding(building) {
    this.selectedBuilding = building;
    this.fnfState = { room: null, categoryName: null, selectedAssetId: null };
    this.renderBuildingFilter();
    this.renderDashboardStats();
    this.renderFNF();
  },

  renderRoomBuildingOptions(preferredBuilding = "") {
    const select = document.getElementById("room-building");
    if (!select) return;
    const buildings = this.getBuildingOptions();
    const current = preferredBuilding || select.value || this.selectedBuilding;
    select.innerHTML = buildings.map((building) =>
      `<option value="${this.escapeHTML(building)}">${this.escapeHTML(building)}</option>`
    ).join("");
    select.value = buildings.includes(current) ? current : buildings[0] || "";
    this.renderRoomFloorOptions();
  },

  renderRoomFloorOptions(preferredFloor = "") {
    const building = document.getElementById("room-building")?.value;
    const select = document.getElementById("room-floor");
    if (!select) return;
    const currentFloor = preferredFloor || select.value;
    const floors = this.getFloorsForBuilding(building || "");
    select.innerHTML = floors.map((floor) =>
      `<option value="${this.escapeHTML(floor)}">${this.escapeHTML(floor)}</option>`
    ).join("");
    select.value = floors.includes(currentFloor) ? currentFloor : floors[0] || "";
  },

  normalizeBuildingName(value) {
    const cleaned = String(value || "").trim().replace(/\s+/g, " ");
    if (!cleaned) return "";
    const match = cleaned.match(/^(?:gedung|gd\.?)\s*(.*)$/i);
    const name = match ? match[1].trim() : cleaned;
    return name ? `Gedung ${name}` : "";
  },

  normalizeFloorName(value) {
    const cleaned = String(value || "").trim().replace(/\s+/g, " ");
    if (!cleaned) return "";
    const floor = /^lantai\b/i.test(cleaned)
      ? cleaned.replace(/^lantai\b\s*/i, "").trim()
      : cleaned;
    return floor ? `Lantai ${floor}` : "";
  },

  getAssetFloor(item) {
    if (item && item.lantai) return this.normalizeFloorName(item.lantai);
    const location = String(item && item.lokasi || "");
    const match = location.match(/lantai\s*([^\s·,-]+)/i);
    return match ? this.normalizeFloorName(match[1]) : "Lantai 1";
  },

  fnfRoomKey(item) {
    const building = item.gedung || "-";
    const floor = item.lantai || this.getAssetFloor(item);
    const name = item.ruangan || item.name || "Tanpa Ruangan";
    return `${building}::${this.normalizeFloorName(floor)}::${name}`;
  },

  fnfRoomLabel(roomKey) {
    return roomKey.split("::").slice(2).join("::") || roomKey;
  },

  renderRoomManagement() {
    const list = document.getElementById("room-admin-list");
    const count = document.getElementById("room-admin-count");
    if (!list || !count) return;
    count.textContent = `${this.rooms.length.toLocaleString("id-ID")} ruangan`;
    if (!this.rooms.length) {
      list.innerHTML = `<p class="room-admin-empty">Belum ada ruangan tambahan.</p>`;
      return;
    }
    list.innerHTML = [...this.rooms]
      .sort((a, b) => a.name.localeCompare(b.name, "id"))
      .map((room) => {
        const assetCount = this.assets
          .filter((asset) => this.fnfRoomKey(asset) === this.fnfRoomKey(room))
          .reduce((sum, asset) => sum + (Number(asset.qty) || 0), 0);
        return `
          <div class="room-admin-item">
            <div class="room-icon-box" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M3 21h18M5 21V6l7-3 7 3v15M9 9h.01M15 9h.01M9 13h.01M15 13h.01M10 21v-4h4v4"/></svg>
            </div>
            <div class="room-admin-item-info">
              <strong>${this.escapeHTML(room.name)}</strong>
              <small>${this.escapeHTML(room.gedung)} · ${this.escapeHTML(this.normalizeFloorName(room.lantai))}</small>
            </div>
            <span class="room-admin-asset-count">${assetCount.toLocaleString("id-ID")} aset</span>
          </div>`;
      }).join("");
  },

  renderBuildingManagement() {
    const list = document.getElementById("building-admin-list");
    if (!list) return;
    if (!this.buildings.length) {
      list.innerHTML = `<p class="room-admin-empty">Belum ada gedung tersimpan di Firebase.</p>`;
      return;
    }

    list.innerHTML = [...this.buildings]
      .sort((a, b) => a.name.localeCompare(b.name, "id"))
      .map((building) => {
        const floors = this.getFloorsForBuilding(building.name);
        return `
          <section class="building-admin-item">
            <div class="building-admin-heading">
              <strong>${this.escapeHTML(building.name)}</strong>
              <div class="building-admin-actions">
                <button type="button" class="btn-icon-square btn-icon-edit" data-building-action="rename-building" data-building-id="${this.escapeHTML(building.id)}" aria-label="Ubah nama ${this.escapeHTML(building.name)}">Ubah</button>
                <button type="button" class="btn-icon-square btn-icon-delete" data-building-action="delete-building" data-building-id="${this.escapeHTML(building.id)}" aria-label="Hapus ${this.escapeHTML(building.name)}">Hapus</button>
              </div>
            </div>
            <div class="building-floor-list">
              ${floors.map((floor) => `
                <div class="building-floor-item">
                  <span>${this.escapeHTML(floor)}</span>
                  <div class="building-admin-actions">
                    <button type="button" class="building-text-action" data-building-action="rename-floor" data-building-id="${this.escapeHTML(building.id)}" data-floor="${this.escapeHTML(floor)}">Ubah</button>
                    <button type="button" class="building-text-action is-danger" data-building-action="delete-floor" data-building-id="${this.escapeHTML(building.id)}" data-floor="${this.escapeHTML(floor)}">Hapus</button>
                  </div>
                </div>
              `).join("")}
            </div>
          </section>`;
      }).join("");
  },

  async handleBuildingManagementAction(event) {
    const button = event.target.closest("button[data-building-action]");
    if (!button || !this.currentUser || this.currentUser.role !== "admin") return;
    const building = this.buildings.find((item) => item.id === button.dataset.buildingId);
    if (!building) return;
    const status = document.getElementById("building-form-status");
    const action = button.dataset.buildingAction;

    try {
      if (action === "rename-building") {
        const value = prompt("Nama gedung baru:", building.name);
        if (value === null) return;
        const newName = this.normalizeBuildingName(value);
        if (!newName) throw new Error("Nama gedung wajib diisi.");
        if (this.buildings.some((item) => item.id !== building.id && item.name.toLowerCase() === newName.toLowerCase())) {
          throw new Error("Nama gedung tersebut sudah digunakan.");
        }
        const oldName = building.name;
        await SyncService.renameBuilding(building, newName);
        building.name = newName;
        this.assets.forEach((asset) => {
          if (asset.gedung !== oldName) return;
          asset.gedung = newName;
          if (typeof asset.lokasi === "string" && asset.lokasi.startsWith(oldName)) {
            asset.lokasi = `${newName}${asset.lokasi.slice(oldName.length)}`;
          }
        });
        this.rooms.forEach((room) => {
          if (room.gedung === oldName) room.gedung = newName;
        });
        if (this.selectedBuilding === oldName) this.selectedBuilding = newName;
        status.textContent = `Nama gedung diperbarui menjadi ${newName}.`;
      } else if (action === "delete-building") {
        const inUse = this.assets.some((asset) => asset.gedung === building.name)
          || this.rooms.some((room) => room.gedung === building.name);
        if (inUse) {
          throw new Error("Gedung masih digunakan oleh aset atau ruangan. Pindahkan datanya terlebih dahulu.");
        }
        if (!confirm(`Hapus ${building.name} beserta daftar lantainya?`)) return;
        await SyncService.deleteBuilding(building.id);
        this.buildings = this.buildings.filter((item) => item.id !== building.id);
        if (this.selectedBuilding === building.name) {
          this.selectedBuilding = "Semua";
        }
        status.textContent = `${building.name} berhasil dihapus.`;
      } else {
        const oldFloor = button.dataset.floor;
        if (!oldFloor) return;
        const nextFloors = [...(building.floors || [])];
        const floorIndex = nextFloors.findIndex((floor) => this.normalizeFloorName(floor) === oldFloor);
        if (floorIndex < 0) return;

        if (action === "rename-floor") {
          const value = prompt("Nama lantai baru:", oldFloor);
          if (value === null) return;
          const newFloor = this.normalizeFloorName(value);
          if (newFloor === "Lantai " || !newFloor.trim()) throw new Error("Nama lantai wajib diisi.");
          if (nextFloors.some((floor, index) => index !== floorIndex
            && this.normalizeFloorName(floor).toLowerCase() === newFloor.toLowerCase())) {
            throw new Error("Nama lantai tersebut sudah digunakan.");
          }
          nextFloors[floorIndex] = newFloor;
          await SyncService.renameFloor(building, oldFloor, newFloor, nextFloors);
          building.floors = nextFloors;
          this.assets.forEach((asset) => {
            if (asset.gedung !== building.name || this.getAssetFloor(asset) !== oldFloor) return;
            asset.lantai = newFloor;
            if (typeof asset.lokasi === "string" && /lantai\s*[^·,-]+/i.test(asset.lokasi)) {
              asset.lokasi = asset.lokasi.replace(/lantai\s*[^·,-]+/i, newFloor);
            } else {
              asset.lokasi = `${building.name} · ${newFloor}`;
            }
          });
          this.rooms.forEach((room) => {
            if (room.gedung === building.name && this.normalizeFloorName(room.lantai) === oldFloor) {
              room.lantai = newFloor;
            }
          });
          status.textContent = `${building.name} · ${oldFloor} berhasil diubah menjadi ${newFloor}.`;
        } else if (action === "delete-floor") {
          const inUse = this.assets.some((asset) => asset.gedung === building.name && this.getAssetFloor(asset) === oldFloor)
            || this.rooms.some((room) => room.gedung === building.name && this.normalizeFloorName(room.lantai) === oldFloor);
          if (inUse) {
            throw new Error("Lantai masih digunakan oleh aset atau ruangan. Pindahkan datanya terlebih dahulu.");
          }
          if (nextFloors.length <= 1) {
            throw new Error("Setiap gedung harus memiliki minimal satu lantai.");
          }
          if (!confirm(`Hapus ${oldFloor} dari ${building.name}?`)) return;
          const updatedBuilding = {
            ...building,
            floors: nextFloors.filter((_, index) => index !== floorIndex),
            updatedAt: new Date().toISOString()
          };
          await SyncService.saveBuilding(updatedBuilding);
          building.floors = updatedBuilding.floors;
          status.textContent = `${oldFloor} berhasil dihapus dari ${building.name}.`;
        }
      }
      localStorage.setItem("sarpras_buildings", JSON.stringify(this.buildings));
      this.persistAssets();
      this.persistRooms();
      this.renderBuildingManagement();
      this.renderBuildingFilter();
      this.renderRoomBuildingOptions();
      this.renderAssetLocationOptions();
      this.renderRoomManagement();
      this.renderDashboardStats();
      this.renderFNF();
      this.renderInventory();
    } catch (error) {
      status.textContent = `Perubahan gedung/lantai gagal: ${error.message}`;
    }
  },

  renderAssetLocationOptions(preferredAsset = null) {
    const locationSelect = document.getElementById("f-gedung");
    if (!locationSelect) return;

    const locations = new Map();
    const addLocation = (building, floor) => {
      if (!building) return;
      const location = [this.normalizeBuildingName(building), this.normalizeFloorName(floor)];
      const key = JSON.stringify(location);
      if (!locations.has(key)) locations.set(key, location);
    };
    BUILDINGS.forEach((building) => addLocation(building, "Lantai 1"));
    this.buildings.forEach((building) => {
      (building.floors || []).forEach((floor) => addLocation(building.name, floor));
    });
    this.assets.forEach((asset) => addLocation(asset.gedung, this.getAssetFloor(asset)));
    this.rooms.forEach((room) => addLocation(room.gedung, room.lantai));

    let previousLocation = null;
    try {
      previousLocation = JSON.parse(locationSelect.value);
    } catch (error) {
      previousLocation = null;
    }
    const building = preferredAsset?.gedung || previousLocation?.[0] || "Gedung 6";
    const floor = preferredAsset
      ? this.getAssetFloor(preferredAsset)
      : previousLocation?.[1] || "Lantai 1";
    addLocation(building, floor);
    const selectedLocation = JSON.stringify([
      this.normalizeBuildingName(building),
      this.normalizeFloorName(floor)
    ]);

    locationSelect.innerHTML = [...locations.values()]
      .map((location) => {
        const value = JSON.stringify(location);
        const label = `${location[0]} · ${location[1]}`;
        return `<option value="${this.escapeHTML(value)}">${this.escapeHTML(label)}</option>`;
      }).join("");
    locationSelect.value = selectedLocation;
    this.updateAssetRoomOptions(
      preferredAsset?.ruangan || (selectedLocation === JSON.stringify(["Gedung 6", "Lantai 1"])
        ? "Multi Function Hall"
        : "")
    );
  },

  updateAssetRoomOptions(preferredName = "") {
    const locationSelect = document.getElementById("f-gedung");
    const roomSelect = document.getElementById("f-ruangan-select");
    if (!locationSelect || !roomSelect) return;

    let selectedLocation;
    try {
      selectedLocation = JSON.parse(locationSelect.value);
    } catch (error) {
      selectedLocation = [];
    }
    const [building, floor] = selectedLocation;
    const options = new Map();
    const addRoom = (name, roomBuilding, roomFloor) => {
      if (!name || roomBuilding !== building || this.normalizeFloorName(roomFloor) !== floor) return;
      const key = name.toLowerCase();
      if (!options.has(key)) options.set(key, { name });
    };
    this.assets.forEach((asset) => {
      addRoom(asset.ruangan, asset.gedung, this.getAssetFloor(asset));
    });
    this.rooms.forEach((room) => {
      addRoom(room.name, room.gedung, room.lantai);
    });

    const roomOptions = [...options.values()].sort((a, b) => a.name.localeCompare(b.name, "id"));
    roomSelect.innerHTML = `<option value="">Pilih ruangan</option>` + roomOptions.map((room) =>
      `<option value="${this.escapeHTML(room.name)}">${this.escapeHTML(room.name)}</option>`
    ).join("");
    roomSelect.value = roomOptions.some((room) => room.name === preferredName) ? preferredName : "";
    this.syncAssetRoomFields();
  },

  syncAssetRoomFields() {
    const roomSelect = document.getElementById("f-ruangan-select");
    const roomField = document.getElementById("f-ruangan");
    if (!roomSelect || !roomField) return;
    roomField.value = roomSelect.value;
  },

  calculateAssetAge(dateStr) {
    if (!dateStr) return "Tanggal belum diketahui";
    const parts = dateStr.split("-").map(Number);
    const start = parts.length === 3 ? new Date(parts[0], parts[1] - 1, parts[2]) : new Date(dateStr);
    if (isNaN(start.getTime())) return "Tanggal belum valid";
    const now = new Date();
    let months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
    if (now < start) return "Tanggal pembelian mendatang";
    if (now.getDate() < start.getDate()) months -= 1;
    if (months <= 0) return "Kurang dari 1 bulan";
    if (months >= 12) {
      const y = Math.floor(months / 12);
      const m = months % 12;
      return m > 0 ? `${y} tahun ${m} bulan` : `${y} tahun`;
    }
    return `${months} bulan`;
  },

  formatAssetDate(dateStr) {
    if (!dateStr) return "Tanggal belum diketahui";
    const parts = dateStr.split("-").map(Number);
    const date = parts.length === 3
      ? new Date(parts[0], parts[1] - 1, parts[2])
      : new Date(dateStr);
    return Number.isNaN(date.getTime())
      ? "Tanggal belum valid"
      : date.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  },

  updateAssetPhotoPreview(photoUrl) {
    const image = document.getElementById("photo-thumb-img");
    const placeholder = document.getElementById("photo-thumb-placeholder");
    const name = document.getElementById("photo-name-label");
    const meta = document.getElementById("photo-meta-label");
    if (!image || !placeholder || !name || !meta) return;
    const hasPhoto = Boolean(photoUrl);
    image.classList.toggle("hidden", !hasPhoto);
    placeholder.classList.toggle("hidden", hasPhoto);
    if (hasPhoto) image.src = photoUrl;
    else image.removeAttribute("src");
    name.textContent = hasPhoto ? "Foto barang tersedia" : "Foto bukti belum tersedia";
    meta.textContent = hasPhoto ? "Dokumentasi aset" : "Ikon barang digunakan sebagai pengganti foto.";
  },

  async captureAssetPhoto(source) {
    if (!this.currentUser || this.currentUser.role !== "admin") {
      alert("Hanya Admin yang dapat menambahkan foto aset.");
      return;
    }

    const camera = navigator.camera;
    const cameraConstants = window.Camera;
    if (camera && cameraConstants && cameraConstants.DestinationType && cameraConstants.PictureSourceType) {
      const options = {
        quality: 82,
        destinationType: cameraConstants.DestinationType.DATA_URL,
        sourceType: source === "library"
          ? cameraConstants.PictureSourceType.PHOTOLIBRARY
          : cameraConstants.PictureSourceType.CAMERA,
        encodingType: cameraConstants.EncodingType.JPEG,
        mediaType: cameraConstants.MediaType.PICTURE,
        targetWidth: 1280,
        targetHeight: 1280,
        correctOrientation: true,
        allowEdit: false,
        saveToPhotoAlbum: false
      };
      camera.getPicture(
        (photoData) => this.prepareAssetPhoto(photoData),
        (error) => {
          const status = document.getElementById("asset-photo-status");
          if (status) status.textContent = `Pengambilan foto gagal atau dibatalkan: ${error}`;
        },
        options
      );
      return;
    }

    const status = document.getElementById("asset-photo-status");
    if (
      source === "camera"
      && navigator.mediaDevices
      && navigator.mediaDevices.getUserMedia
      && window.isSecureContext
    ) {
      try {
        if (status) status.textContent = "Meminta izin kamera...";
        this.assetPhotoStream = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: {
            facingMode: { ideal: "environment" },
            width: { ideal: 1280 },
            height: { ideal: 1280 }
          }
        });
        const dialog = document.getElementById("asset-photo-camera-dialog");
        const video = document.getElementById("asset-photo-camera-video");
        video.srcObject = this.assetPhotoStream;
        dialog.classList.remove("hidden");
        dialog.setAttribute("aria-hidden", "false");
        await video.play();
        if (status) status.textContent = "Kamera aktif. Posisikan aset lalu ambil foto.";
      } catch (error) {
        this.closeAssetPhotoCamera();
        console.error("Kamera foto aset gagal dibuka.", error);
        if (status) status.textContent = `Kamera tidak dapat dibuka: ${error.message}`;
      }
      return;
    }

    const input = document.getElementById("asset-photo-file");
    input.dataset.source = source;
    if (source === "camera") input.setAttribute("capture", "environment");
    else input.removeAttribute("capture");
    input.click();
  },

  async takeAssetPhoto() {
    const video = document.getElementById("asset-photo-camera-video");
    if (!this.assetPhotoStream || !video.videoWidth || !video.videoHeight) {
      const status = document.getElementById("asset-photo-status");
      if (status) status.textContent = "Kamera belum siap. Tunggu sebentar lalu coba lagi.";
      return;
    }
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext("2d");
    if (!context) {
      const status = document.getElementById("asset-photo-status");
      if (status) status.textContent = "Perangkat tidak dapat mengambil gambar dari kamera.";
      return;
    }
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    const photoData = canvas.toDataURL("image/jpeg", 0.88);
    this.closeAssetPhotoCamera();
    await this.prepareAssetPhoto(photoData);
  },

  closeAssetPhotoCamera() {
    if (this.assetPhotoStream) {
      this.assetPhotoStream.getTracks().forEach((track) => track.stop());
      this.assetPhotoStream = null;
    }
    const video = document.getElementById("asset-photo-camera-video");
    if (video) video.srcObject = null;
    const dialog = document.getElementById("asset-photo-camera-dialog");
    const restoreCameraFocus = Boolean(dialog && dialog.contains(document.activeElement));
    if (dialog) {
      if (restoreCameraFocus) {
        document.activeElement.blur();
      }
      dialog.classList.add("hidden");
      dialog.setAttribute("aria-hidden", "true");
    }
    if (restoreCameraFocus) {
      const focusTarget = this.assetPhotoCameraTrigger || document.getElementById("btn-photo-camera");
      if (focusTarget && focusTarget.isConnected) focusTarget.focus();
    }
    const status = document.getElementById("asset-photo-status");
    if (status && status.textContent.startsWith("Kamera aktif.")) {
      status.textContent = "Kamera ditutup.";
    }
  },

  readSelectedAssetPhoto(file) {
    const input = document.getElementById("asset-photo-file");
    if (input) input.value = "";
    if (!file) return;
    const status = document.getElementById("asset-photo-status");
    if (!file.type.startsWith("image/")) {
      if (status) status.textContent = "File yang dipilih harus berupa gambar.";
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => {
      if (status) status.textContent = "Foto tidak dapat dibaca dari perangkat.";
    };
    reader.onload = () => this.prepareAssetPhoto(reader.result);
    reader.readAsDataURL(file);
  },

  async prepareAssetPhoto(photoData) {
    const status = document.getElementById("asset-photo-status");
    try {
      const dataUrl = String(photoData || "").startsWith("data:image/")
        ? String(photoData)
        : `data:image/jpeg;base64,${photoData}`;
      const compressedPhoto = await new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => {
          const scale = Math.min(1, 1280 / Math.max(image.naturalWidth, image.naturalHeight));
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
          canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
          const context = canvas.getContext("2d");
          if (!context) {
            reject(new Error("Perangkat tidak dapat memproses foto."));
            return;
          }
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.78));
        };
        image.onerror = () => reject(new Error("Format foto tidak dapat dibaca."));
        image.src = dataUrl;
      });
      this.pendingAssetPhoto = compressedPhoto;
      this.updateAssetPhotoPreview(compressedPhoto);
      if (status) status.textContent = "Foto siap. Tekan Simpan aset untuk mengunggahnya.";
    } catch (error) {
      console.error("Pemrosesan foto aset gagal.", error);
      if (status) status.textContent = `Foto tidak dapat diproses: ${error.message}`;
    }
  },

  escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
  },

  renderFNF() {
    this.updateFNFHeader();
    const list = this.getFilteredAssetsByBuilding();
    const bcEl = document.getElementById("fnf-breadcrumb");
    const contentEl = document.getElementById("fnf-content");
    const { room, categoryName, selectedAssetId } = this.fnfState;

    // Level 3: Detail Aset (04 · Detail aset)
    if (selectedAssetId) {
      const asset = this.assets.find((a) => a.id === selectedAssetId);
      if (asset) {
        bcEl.innerHTML = `<span onclick="App.fnfBackToCategory()">← Kembali ke ${categoryName || "Daftar"}</span>`;
        contentEl.innerHTML = this.renderAssetDetailCard(asset);
        return;
      }
    }

    // Level 2: Kategori / Barang di dalam Ruangan (03 · Aset per ruangan)
    if (room) {
      const roomAssets = list.filter((a) => this.fnfRoomKey(a) === room);
      const roomMetadata = this.rooms.find((entry) => this.fnfRoomKey(entry) === room);
      const filteredCategoryAssets = roomAssets.filter((a) => {
        if (!this.roomCategoryFilter || this.roomCategoryFilter === "Semua") return true;
        if (this.roomCategoryFilter === "Perabot") return a.kat && a.kat.includes("Furniture");
        if (this.roomCategoryFilter === "Instalasi") return a.kat && (a.kat.includes("Installation") || a.kat.includes("Electronic") || a.kat.includes("Computer"));
        return true;
      });
      const categoriesByName = new Map();
      filteredCategoryAssets.forEach((asset) => {
        const categoryKey = String(asset.nama_barang || "").trim().toLocaleLowerCase("id") || asset.id;
        if (!categoriesByName.has(categoryKey)) {
          categoriesByName.set(categoryKey, {
            id: asset.id,
            name: asset.nama_barang || "Barang tanpa nama",
            category: asset.kat || "",
            assets: [],
            qty: 0
          });
        }
        const category = categoriesByName.get(categoryKey);
        category.assets.push(asset);
        category.qty += Math.max(Number(asset.qty) || 1, 1);
      });
      const assetCategories = [...categoriesByName.values()].map((category) => ({
        ...category,
        assets: [...category.assets].sort((first, second) =>
          this.getAssetNumber(first) - this.getAssetNumber(second)
        )
      }));
      const roomLabel = this.fnfRoomLabel(room);
      const totalUnits = roomAssets.reduce((sum, a) => sum + (Number(a.qty) || 0), 0);
      const codeLoc = roomMetadata?.kode || roomLabel;
      const gedungName = roomMetadata?.gedung || roomAssets[0]?.gedung || room.split("::")[0];
      const floorName = roomMetadata?.lantai || this.getAssetFloor(roomAssets[0]);

      bcEl.innerHTML = `<span onclick="App.fnfReset()">← Jelajahi ruangan</span> / ${this.escapeHTML(roomLabel)}`;

      contentEl.innerHTML = `
        <div class="room-summary-card">
          <div class="room-summary-left">
            <svg class="room-summary-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 21h18M5 21V6l7-3 7 3v15M9 9h.01M15 9h.01M9 13h.01M15 13h.01M10 21v-4h4v4"/>
            </svg>
            <div>
              <div class="room-summary-title">${this.escapeHTML(gedungName)} · ${this.escapeHTML(floorName)}</div>
              <div class="room-summary-code">Kode ruangan: ${this.escapeHTML(codeLoc)}</div>
            </div>
          </div>
          <span class="room-summary-badge">${totalUnits} aset</span>
        </div>

        <div class="search-bar" style="margin-bottom:12px;">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.3"/><path d="m16 16 4.2 4.2"/></svg>
          <input type="search" placeholder="Cari barang di ruangan ini" oninput="App.filterRoomAssets(this.value)" />
        </div>

        <div class="section-heading room-assets-heading" style="margin-top:6px;">
          <h2>Aset di ruangan</h2>
          ${this.currentUser && this.currentUser.role === "admin"
    ? '<button type="button" class="btn btn-primary room-print-label-button" onclick="App.printAllRoomLabels()">Cetak semua label</button>'
    : ""}
        </div>

        <div class="inventory-filter" style="margin-bottom:8px;">
          <button class="chip ${this.roomCategoryFilter === 'Semua' ? 'active' : ''}" type="button" onclick="App.filterRoomByCategory('Semua')">Semua</button>
          <button class="chip ${this.roomCategoryFilter === 'Perabot' ? 'active' : ''}" type="button" onclick="App.filterRoomByCategory('Perabot')">Perabot</button>
          <button class="chip ${this.roomCategoryFilter === 'Instalasi' ? 'active' : ''}" type="button" onclick="App.filterRoomByCategory('Instalasi')">Instalasi</button>
        </div>

        <div style="font-size:10px; color:var(--text-muted); margin-bottom:10px;">
          ${assetCategories.length} kategori barang · ${assetCategories.reduce((sum, category) => sum + category.qty, 0)} unit
        </div>

        <div id="room-asset-items">
          ${assetCategories.length ? assetCategories.map((category) => {
            const isExpanded = this.expandedCategoryId === category.id;

            let unitsHtml = "";
            if (isExpanded) {
              const rows = category.assets.flatMap((asset) => {
                const assetUnits = this.getAssetUnitEntries(asset);
                const assetQty = assetUnits.length;
                return assetUnits.map((unit, index) => {
                  const unitIndex = index + 1;
                  const unitCode = unit.code;
                  const unitNumber = assetQty === 1
                    ? this.getAssetNumber(asset)
                    : this.getAssetNumber(asset) + unitIndex - 1;
                  const openUnit = assetQty === 1
                    ? `App.fnfOpenAsset('${asset.id}')`
                    : `App.fnfOpenUnit('${asset.id}', '${unitCode}', ${unitIndex}, ${assetQty})`;
                  return `
                    <button type="button" class="unit-item-row" onclick="${openUnit}">
                      <div class="unit-item-info">
                        <strong>${this.escapeHTML(unitCode)}</strong>
                        <small>${this.escapeHTML(asset.nama_barang)} · Unit ${String(unitNumber).padStart(2, "0")}</small>
                        <small class="unit-item-location">${this.escapeHTML(asset.lokasi || `${gedungName} · ${floorName}`)} · ${this.escapeHTML(unit.status)}</small>
                      </div>
                      <span class="unit-chevron">›</span>
                    </button>
                  `;
                });
              });
              unitsHtml = `
                <div class="unit-dropdown-panel">
                  <div class="unit-dropdown-header">
                    <strong>${this.escapeHTML(category.name)}</strong>
                    <span>${this.escapeHTML(gedungName)} · ${this.escapeHTML(floorName)} · ${category.qty} unit</span>
                  </div>
                  <div class="unit-items-container">
                    ${rows.join("")}
                  </div>
                </div>
              `;
            }

            return `
              <div style="margin-bottom: ${isExpanded ? '0' : '8px'};">
                <button type="button" class="asset-category-card ${isExpanded ? 'is-expanded' : ''}" data-category-id="${this.escapeHTML(category.id)}" aria-expanded="${isExpanded}" onclick="App.toggleCategoryExpand('${category.id}')">
                  <div class="room-icon-box">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4.5 7.8 7.5 4.4 7.5-4.4M12 12.2V21"/></svg>
                  </div>
                  <div class="room-info-meta">
                    <strong>${this.escapeHTML(category.name)}</strong>
                    <small>${category.qty} unit · ${category.category.includes("Furniture") ? "Perabot" : "Instalasi"}</small>
                  </div>
                  <span class="room-chevron-icon">›</span>
                </button>
                ${unitsHtml}
              </div>
            `;
          }).join("") : `<div class="card room-assets-empty">Belum ada aset yang terdaftar di ruangan ini.</div>`}
        </div>
      `;
      return;
    }

    // Level 1: Daftar Ruangan (02 · Beranda)
    const roomMap = {};
    for (const a of list) {
      const r = a.ruangan || "Tanpa Ruangan";
      const key = this.fnfRoomKey(a);
      if (!roomMap[key]) roomMap[key] = {
        key,
        ruangan: r,
        gedung: a.gedung || "-",
        lantai: this.getAssetFloor(a),
        lokasi: a.lokasi || "",
        area: a.area_penempatan || "",
        qty: 0
      };
      roomMap[key].qty += Number(a.qty) || 0;
    }
    this.rooms.forEach((roomEntry) => {
      if (this.selectedBuilding !== "Semua" && roomEntry.gedung !== this.selectedBuilding) return;
      const key = this.fnfRoomKey(roomEntry);
      if (!roomMap[key]) {
        roomMap[key] = {
          key,
          ruangan: roomEntry.name,
          gedung: roomEntry.gedung,
          lantai: this.normalizeFloorName(roomEntry.lantai),
          lokasi: `${roomEntry.gedung} · ${this.normalizeFloorName(roomEntry.lantai)}`,
          area: roomEntry.kode || roomEntry.name,
          qty: 0
        };
      }
    });

    bcEl.textContent = "";
    const roomsArr = Object.values(roomMap);
    if (!roomsArr.length) {
      contentEl.innerHTML = `<div class="card"><p style="font-size:12px; color:var(--text-muted); text-align:center;">Belum ada data aset untuk gedung ini.</p></div>`;
      return;
    }

    const locationGroups = new Map();
    roomsArr.forEach((entry) => {
      const floor = this.normalizeFloorName(entry.lantai);
      const groupKey = `${entry.gedung}::${floor}`;
      if (!locationGroups.has(groupKey)) locationGroups.set(groupKey, []);
      locationGroups.get(groupKey).push({ ...entry, lantai: floor });
    });
    const sortedGroups = [...locationGroups.entries()].sort(([first], [second]) => {
      const [firstBuilding, firstFloor] = first.split("::");
      const [secondBuilding, secondFloor] = second.split("::");
      return firstBuilding.localeCompare(secondBuilding, "id", { numeric: true })
        || firstFloor.localeCompare(secondFloor, "id", { numeric: true });
    });
    contentEl.innerHTML = sortedGroups.map(([groupKey, groupedRooms]) => {
      const [building, floor] = groupKey.split("::");
      const roomCards = groupedRooms
        .sort((a, b) => a.ruangan.localeCompare(b.ruangan, "id"))
        .map((r) => `
          <button type="button" class="room-card" data-room-key="${this.escapeHTML(r.key)}">
            <div class="room-icon-box">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M3 21h18M5 21V6l7-3 7 3v15M9 9h.01M15 9h.01M9 13h.01M15 13h.01M10 21v-4h4v4"/>
              </svg>
            </div>
            <div class="room-info-meta">
              <strong>${this.escapeHTML(r.ruangan)}</strong>
              <small>${r.qty.toLocaleString("id-ID")} aset</small>
            </div>
            <span class="room-chevron-icon">›</span>
          </button>
        `).join("");
      return `
        <section class="room-location-group" aria-labelledby="room-location-${this.escapeHTML(groupKey)}">
          <h3 class="room-location-heading" id="room-location-${this.escapeHTML(groupKey)}">
            <span>${this.escapeHTML(building)} / ${this.escapeHTML(floor)}</span>
          </h3>
          <div class="room-location-list">${roomCards}</div>
        </section>
      `;
    }).join("");
  },

  toggleCategoryExpand(catId) {
    if (this.expandedCategoryId === catId) {
      this.expandedCategoryId = null;
      const trigger = [...document.querySelectorAll(".asset-category-card")]
        .find((button) => button.dataset.categoryId === catId);
      const panel = trigger && trigger.parentElement.querySelector(".unit-dropdown-panel");
      if (trigger) {
        trigger.classList.remove("is-expanded");
        trigger.setAttribute("aria-expanded", "false");
      }
      if (panel) {
        panel.classList.add("is-closing");
        window.setTimeout(() => this.renderFNF(), 180);
      } else {
        this.renderFNF();
      }
    } else {
      this.expandedCategoryId = catId;
      this.renderFNF();
    }
  },

  fnfOpenUnit(assetId, unitCode, unitNumber, totalUnits) {
    this.selectedUnitCode = unitCode;
    const tot = totalUnits || 60;
    this.selectedUnitSeq = `${String(unitNumber).padStart(2, '0')}/${String(tot).padStart(2, '0')}`;
    this.fnfOpenAsset(assetId);
  },

  filterRoomByCategory(cat) {
    this.roomCategoryFilter = cat;
    this.renderFNF();
  },

  filterRoomAssets(term) {
    const q = (term || "").toLowerCase();
    const items = document.querySelectorAll("#room-asset-items .asset-category-card");
    items.forEach((item) => {
      const text = item.textContent.toLowerCase();
      item.parentElement.style.display = text.includes(q) ? "block" : "none";
    });
  },

  fnfOpenRoom(roomKey) {
    this.roomCategoryFilter = "Semua";
    this.expandedCategoryId = null;
    this.fnfState = { room: roomKey, categoryName: null, selectedAssetId: null };
    this.renderFNF();
  },

  fnfOpenCategory(encodedCat) {
    this.fnfState.categoryName = decodeURIComponent(encodedCat);
    this.fnfState.selectedAssetId = null;
    this.renderFNF();
  },

  fnfOpenAsset(assetId) {
    const asset = this.assets.find((item) => item.id === assetId);
    if (asset && (Number(asset.qty) || 1) === 1) {
      this.selectedUnitCode = null;
      this.selectedUnitSeq = null;
    }
    this.fnfState.selectedAssetId = assetId;
    this.renderFNF();
  },

  openSearchAsset(assetId, unitCode = null, selectUnit = false) {
    const asset = this.assets.find((item) => item.id === assetId);
    if (!asset) return;
    this.selectedBuilding = asset.gedung || "Semua";
    this.selectedUnitCode = unitCode && (selectUnit || unitCode !== asset.id_barang) ? unitCode : null;
    const unitIndex = this.selectedUnitCode ? this.getAssetUnitIndex(asset, this.selectedUnitCode) : 0;
    this.selectedUnitSeq = unitIndex
      ? `${String(unitIndex).padStart(2, "0")}/${String(asset.qty).padStart(2, "0")}`
      : null;
    this.fnfState = {
      room: this.fnfRoomKey(asset),
      categoryName: asset.nama_barang,
      selectedAssetId: asset.id
    };
    this.switchTab("tab-dashboard");
    this.renderBuildingFilter();
    this.renderDashboardStats();
    this.renderFNF();
  },

  fnfBackToCategory() {
    this.fnfState.selectedAssetId = null;
    this.selectedUnitCode = null;
    this.selectedUnitSeq = null;
    this.renderFNF();
  },

  fnfBackToRoom() {
    this.fnfState.categoryName = null;
    this.fnfState.selectedAssetId = null;
    this.selectedUnitCode = null;
    this.selectedUnitSeq = null;
    this.expandedCategoryId = null;
    this.renderFNF();
  },

  fnfReset() {
    this.selectedUnitCode = null;
    this.selectedUnitSeq = null;
    this.expandedCategoryId = null;
    this.fnfState = { room: null, categoryName: null, selectedAssetId: null };
    this.renderFNF();
  },

  // 04 · Detail aset
  renderAssetDetailCard(asset) {
    const isAdmin = this.currentUser && this.currentUser.role === "admin";
    const unitStatus = this.selectedUnitCode
      ? this.getAssetUnitStatus(asset, this.selectedUnitCode)
      : asset.status || "Baik";
    const statusMarkup = this.selectedUnitCode
      ? `<span class="status-badge status-${this.escapeHTML(unitStatus)}">${this.escapeHTML(unitStatus)}</span>`
      : this.renderAssetStatusBadges(asset);
    const ageText = this.calculateAssetAge(asset.tanggal_pembelian);
    const categoryText = asset.kat_code ? `${asset.kat_code} - ${asset.kat || ""}` : asset.kat || "Belum ditentukan";
    const bureauText = asset.biro_code ? `${asset.biro_code} - ${asset.biro || ""}` : asset.biro || "Belum ditentukan";
    const unitCode = this.selectedUnitCode || asset.id_barang || "PRYT.MFHL.01";
    const unitSeq = this.selectedUnitSeq || (asset.qty > 1 ? `01/${String(asset.qty).padStart(2, '0')}` : "1 unit");
    const barcodeCode = this.selectedUnitCode || asset.id_barang || "";
    const unitIndex = this.selectedUnitCode ? this.getAssetUnitIndex(asset, this.selectedUnitCode) : 1;
    const unitNumber = (this.getAssetNumber(asset) || 1) + unitIndex - 1;
    const fullBarcodeCode = this.selectedUnitCode && asset.kode
      ? asset.kode.replace(/\.\d{4,}$/, `.${String(unitNumber).padStart(4, "0")}`)
      : asset.kode || "";
    const code39Text = barcodeCode
      ? this.escapeHTML(ScanService.formatCode39(barcodeCode))
      : "";
    const scanHistory = [...(asset.scanHistory || [])].sort(
      (first, second) => (Date.parse(second.scannedAt) || 0) - (Date.parse(first.scannedAt) || 0)
    );
    const scanHistoryItems = scanHistory.map((entry, index) => {
      const scannedAt = Date.parse(entry.scannedAt);
      const timeLabel = Number.isFinite(scannedAt)
        ? new Date(scannedAt).toLocaleString("id-ID")
        : "Waktu tidak tersedia";
      const location = entry.location || asset.lokasi || asset.ruangan || "Lokasi tidak tersedia";
      return `
        <div class="scan-timeline-item ${index >= 5 ? "scan-timeline-extra hidden" : ""}">
          <span class="scan-timeline-marker" aria-hidden="true"></span>
          <div class="scan-timeline-content">
            <strong>${this.escapeHTML(entry.scannedBy || "Pengguna")} · ${this.escapeHTML(entry.scannerRole || "Pengguna")}</strong>
            <small>${this.escapeHTML(timeLabel)} · ${this.escapeHTML(location)}</small>
          </div>
        </div>
      `;
    }).join("");
    const purchaseDate = this.formatAssetDate(asset.tanggal_pembelian);
    const todayDate = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

    return `
      <div class="asset-detail-card">
        ${asset.foto_barang ? `
          <div class="asset-photo-container">
            <img src="${asset.foto_barang}" alt="${asset.nama_barang}" class="asset-photo-img" />
            <span class="asset-photo-tag">Dokumentasi</span>
          </div>
        ` : `
          <div class="asset-photo-placeholder">
            <div class="placeholder-icon-circle">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/>
                <path d="m4.5 7.8 7.5 4.4 7.5-4.4M12 12.2V21"/>
              </svg>
            </div>
            <div class="placeholder-title">${asset.nama_barang}</div>
            <div class="placeholder-subtitle">Foto bukti fisik belum diunggah</div>
          </div>
        `}

        <div class="asset-header-row">
          <h2 class="asset-header-name">${asset.nama_barang}</h2>
          <span>${statusMarkup}</span>
        </div>
        <div class="asset-header-code">${unitCode} · ${unitSeq}</div>

        <!-- Label Barcode Resmi 2-Panel Sesuai Gambar UPITRA (Item 3) -->
        <div class="official-barcode-label">
          <div class="label-left-brand">
            <img src="img/Logo-upitra_Nama.png" alt="Logo Universitas Pignatelli Triputra" class="label-brand-logo" />
          </div>
          <div class="label-right-content">
            <div class="label-barcode-bars">${code39Text}</div>
            <div class="label-code-text">${this.escapeHTML(fullBarcodeCode || "Kode barang belum tersedia")}</div>
          </div>
        </div>

        <div class="section-heading" style="margin-top:14px; margin-bottom:8px;">
          <h2>Informasi aset</h2>
        </div>

        <div class="info-grid">
          <div class="info-grid-item">
            <label>Nama barang</label>
            <strong>${asset.nama_barang}</strong>
          </div>
          <div class="info-grid-item">
            <label>Qty unit ini</label>
            <strong>${this.selectedUnitCode ? `${this.selectedUnitSeq}` : `${asset.qty} unit`}</strong>
          </div>
          <div class="info-grid-item">
            <label>Lokasi</label>
            <strong>${asset.lokasi || `${asset.gedung || "Gedung 6"} · Lantai 1`}</strong>
          </div>
          <div class="info-grid-item">
            <label>Ruangan</label>
            <strong>${this.escapeHTML(asset.ruangan || "Belum ditentukan")}</strong>
          </div>
          <div class="info-grid-item">
            <label>Area penempatan</label>
            <strong>${this.escapeHTML(asset.area_penempatan || "Belum ditentukan")}</strong>
          </div>
          <div class="info-grid-item">
            <label>Tanggal pembelian</label>
            <strong>${purchaseDate}</strong>
          </div>
          <div class="info-grid-item">
            <label>Biro pemilik</label>
            <strong>${this.escapeHTML(bureauText)}</strong>
          </div>
          <div class="info-grid-item info-grid-full">
            <label>Kategori akun keuangan (KAT)</label>
            <strong>${this.escapeHTML(categoryText)}</strong>
          </div>
        </div>

        <!-- Usia Aset Timeline Horizontal (Item 5) -->
        <div class="age-timeline-card">
          <div class="age-timeline-header">
            <div class="age-timeline-badge">
              <span> Usia aset: ${ageText}</span>
            </div>
          </div>
          <div class="age-timeline-track">
            <div class="age-timeline-node"></div>
            <div class="age-timeline-line"></div>
            <div class="age-timeline-node"></div>
          </div>
          <div class="age-timeline-labels">
            <span class="age-timeline-start">${purchaseDate}</span>
            <span class="age-timeline-end">Hari ini · ${todayDate}</span>
          </div>
        </div>

        <div class="section-heading" style="margin-top:14px; margin-bottom:6px;">
          <h2>Terakhir dipindai</h2>
        </div>
        <div class="scan-history-card">
          ${scanHistoryItems || '<p class="scan-history-empty">Belum pernah dipindai.</p>'}
          ${scanHistory.length > 5 ? '<button type="button" class="managed-user-history-toggle scan-history-toggle" aria-expanded="false" onclick="App.toggleAssetScanHistory(this)">See all</button>' : ""}
        </div>

        <div class="asset-actions-row">
          <button type="button" class="btn btn-outline-primary" onclick="App.reportFromAssetCurrent()">Laporkan kondisi</button>
          ${isAdmin ? `<button type="button" class="btn btn-primary" onclick="App.openPrintLabel('${asset.id}')">Cetak label</button>` : ""}
        </div>

        ${isAdmin ? `
          <div style="display:flex; gap:8px; margin-top:8px;">
            <button type="button" class="btn btn-secondary" style="flex:1;" onclick="App.editAsset('${asset.id}')">Edit aset</button>
            <button type="button" class="btn btn-danger" style="flex:1;" onclick="App.deleteAsset('${asset.id}')">Hapus aset</button>
          </div>
        ` : ""}
      </div>
    `;
  },

  reportFromAssetCurrent() {
    const asset = this.assets.find(a => a.id === this.fnfState.selectedAssetId);
    if (!asset) return;
    this.reportFromAsset(asset);
  },

  populateSearchRooms() {
    const sel = document.getElementById("search-room-filter");
    if (!sel) return;
    const current = sel.value;
    const roomsByKey = new Map(
      this.assets
        .filter((asset) => asset.ruangan)
        .map((asset) => [this.fnfRoomKey(asset), asset])
    );
    this.rooms.forEach((room) => {
      const key = this.fnfRoomKey(room);
      if (!roomsByKey.has(key)) roomsByKey.set(key, room);
    });
    sel.innerHTML =
      `<option value="">Semua Ruangan</option>` +
      [...roomsByKey].map(([key, room]) => {
        const value = encodeURIComponent(key);
        const label = `${room.ruangan || room.name} · ${room.gedung} · ${room.lantai || this.getAssetFloor(room)}`;
        return `<option value="${value}" ${value === current ? "selected" : ""}>${this.escapeHTML(label)}</option>`;
      }).join("");
  },

  // 05 · Pencarian
  renderSearchResults(query, roomFilter) {
    const q = (query || "").trim().toLowerCase();
    const resEl = document.getElementById("search-results");
    if (!resEl) return;

    const filtered = this.assets.filter((a) => {
      const matchRoom = !roomFilter || this.fnfRoomKey(a) === decodeURIComponent(roomFilter);
      const haystack = `${a.nama_barang} ${a.area_penempatan} ${a.ruangan} ${a.lokasi} ${a.kode} ${a.id_barang}`.toLowerCase();
      const matchQuery = !q || haystack.includes(q);
      return matchRoom && matchQuery;
    });

    document.getElementById("search-count").textContent = `${filtered.length} aset ditemukan`;

    resEl.innerHTML = filtered.length
      ? filtered.map((item) => `
        <div class="card" onclick="App.openSearchAsset('${item.id}')" style="cursor:pointer; display:flex; align-items:center; gap:12px; padding:12px 14px;">
          <div class="room-icon-box">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4.5 7.8 7.5 4.4 7.5-4.4M12 12.2V21"/></svg>
          </div>
          <div style="flex:1;">
            <div style="font-size:13px; font-weight:700; color:var(--text-main);">${item.nama_barang}</div>
            <div style="font-size:10px; color:var(--text-muted);">${item.id_barang}</div>
            <div style="font-size:10px; color:var(--text-muted); margin-top:2px;">Ruangan: ${this.escapeHTML(item.ruangan || "-")} · Area: ${this.escapeHTML(item.area_penempatan || "-")} · ${item.gedung ? this.escapeHTML(item.gedung.replace("Gedung ", "Gd. ")) : "Gd. 6"}</div>
          </div>
          <div style="text-align:right;">${this.renderAssetStatusBadges(item)}</div>
          <span class="room-chevron-icon" style="margin-left:4px;">›</span>
        </div>`
      ).join("")
      : `<div class="card" style="text-align:center; color:var(--text-muted); font-size:11px; padding:20px;">Tidak ada aset yang sesuai kata kunci.</div>`;
  },

  // 06 · Scan barcode hasil
  renderScanResult(res) {
    const box = document.getElementById("scan-result-box");
    if (!box) return;
    if (!res.found) {
      box.innerHTML = `<div class="card"><p style="color:var(--danger); font-size:12px; font-weight:600; text-align:center;">${res.message}</p></div>`;
      return;
    }
    box.innerHTML = `
      <div class="scan-result-card">
        <div class="scan-result-header">
          <div class="scan-check-icon">
            <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span>Barcode berhasil ditemukan</span>
        </div>
        <div style="margin-top:6px;">
          <h3 style="font-size:14px; font-weight:800; color:var(--text-main);">${this.escapeHTML(res.asset.nama_barang)}</h3>
          <div style="font-size:10px; color:var(--text-muted); margin-top:2px;">ID barang: ${this.escapeHTML(res.expectedOutputId)} · ${this.escapeHTML(res.asset.ruangan || "")}</div>
          <div style="font-size:9px; color:var(--text-muted); margin-top:4px;">Pemindai: ${this.escapeHTML(this.currentUser ? this.currentUser.name : "")} · ${new Date().toLocaleString("id-ID")}</div>
        </div>
      </div>
      <button type="button" class="btn btn-primary" style="width:100%; margin-top:10px; min-height:44px;" onclick="App.openSearchAsset('${res.asset.id}', '${this.escapeHTML(res.expectedOutputId)}', ${(Number(res.asset.qty) || 1) > 1})">Lihat detail aset</button>
    `;
  },

  reportFromAsset(assetOrRoom, code) {
    if (!this.currentUser || this.currentUser.role !== "user") {
      alert("Pelaporan kondisi barang tersedia untuk akun pengguna.");
      return;
    }
    let asset = null;
    if (typeof assetOrRoom === "object" && assetOrRoom !== null) {
      asset = assetOrRoom;
    } else if (typeof assetOrRoom === "string") {
      asset = this.assets.find((item) =>
        item.kode === code || item.id_barang === code || item.id === code
      );
    }

    if (!asset || !asset.id || !this.assets.some((item) => item.id === asset.id)) {
      alert("Pilih aset yang sudah teridentifikasi dari daftar inventaris terlebih dahulu.");
      return;
    }

    const rEl = document.getElementById("report-room");
    const idEl = document.getElementById("report-asset-id");
    const itemIdEl = document.getElementById("report-asset-item-id");
    const cEl = document.getElementById("report-asset-code");
    const nEl = document.getElementById("report-asset-name");
    const lEl = document.getElementById("report-asset-location");
    const aEl = document.getElementById("report-asset-area");
    const pEl = document.getElementById("report-asset-photo");

    if (rEl) rEl.value = asset.ruangan || "";
    if (idEl) idEl.value = asset.id;
    if (itemIdEl) itemIdEl.value = this.selectedUnitCode || asset.id_barang || "";
    const unitIndex = this.selectedUnitSeq ? Number(this.selectedUnitSeq.split("/")[0]) : 0;
    const unitNumber = unitIndex ? (this.getAssetNumber(asset) || 1) + unitIndex - 1 : 0;
    const fullCode = asset.kode && unitNumber
      ? asset.kode.replace(/\.\d{4,}$/, `.${String(unitNumber).padStart(4, "0")}`)
      : asset.kode || "";
    if (cEl) cEl.value = fullCode;
    if (nEl) nEl.value = asset.nama_barang || "";
    if (lEl) lEl.value = asset.lokasi || `${asset.gedung || "Gedung 6"} · Lantai 1`;
    if (aEl) aEl.value = asset.area_penempatan || "";
    if (pEl) pEl.value = asset.foto_barang || "";

    const banner = document.getElementById("report-attached-asset-banner");
    const nameEl = document.getElementById("report-attached-name");
    const metaEl = document.getElementById("report-attached-meta");
    const iconEl = document.getElementById("report-attached-icon");
    document.getElementById("report-context-room-title").textContent = asset.ruangan || "Laporan aset";
    document.getElementById("report-context-room-sub").textContent =
      asset.lokasi || `${asset.gedung || "Gedung 6"} · Lantai 1`;
    if (banner && nameEl && metaEl) {
      nameEl.textContent = asset.nama_barang || "Aset teridentifikasi";
      metaEl.textContent = `${this.selectedUnitCode || asset.id_barang || ""} · ${fullCode}`;
      if (iconEl) {
        iconEl.innerHTML = asset.foto_barang
          ? `<img src="${this.escapeHTML(asset.foto_barang)}" alt="" style="width:36px;height:36px;border-radius:6px;object-fit:cover;" />`
          : `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4.5 7.8 7.5 4.4 7.5-4.4M12 12.2V21"/></svg>`;
      }
      banner.classList.remove("hidden");
    }
    this.adminActiveReportId = null;
    this.userActiveReportId = null;
    this.reportDraftAssetId = asset.id;
    this.reportComposeMode = true;
    document.getElementById("report-message").placeholder = "Tulis kondisi aset...";
    this.switchTab("tab-reports");
    this.renderReportsTimeline();
  },

  clearReportAttachedAsset() {
    const wasDraft = Boolean(this.reportDraftAssetId);
    this.reportDraftAssetId = null;
    const banner = document.getElementById("report-attached-asset-banner");
    if (banner) banner.classList.add("hidden");
    const idEl = document.getElementById("report-asset-id");
    const itemIdEl = document.getElementById("report-asset-item-id");
    const cEl = document.getElementById("report-asset-code");
    const nEl = document.getElementById("report-asset-name");
    const lEl = document.getElementById("report-asset-location");
    const aEl = document.getElementById("report-asset-area");
    const pEl = document.getElementById("report-asset-photo");
    if (idEl) idEl.value = "";
    if (itemIdEl) itemIdEl.value = "";
    if (cEl) cEl.value = "";
    if (nEl) nEl.value = "";
    if (lEl) lEl.value = "";
    if (aEl) aEl.value = "";
    if (pEl) pEl.value = "";
    if (wasDraft && this.currentUser && this.currentUser.role === "user") {
      this.reportComposeMode = false;
      this.renderReportsTimeline();
    }
  },

  filterAdminReports(filter) {
    this.adminReportsFilter = filter;
    ["all", "new", "on_process", "pending", "done", "cancelled"].forEach(f => {
      const btn = document.getElementById(`filter-rep-${f}`);
      if (btn) btn.classList.toggle("active", f === filter);
    });
    this.renderReportsTimeline();
  },

  getReportLinkedAsset(report) {
    if (!report) return null;
    const asset = this.assets.find((item) => item.id === report.assetId);
    if (asset) return asset;
    const itemCode = report.assetItemId || report.assetCode;
    if (!itemCode) return null;
    return this.assets.find((item) =>
      item.id_barang === itemCode
      || item.kode === itemCode
      || this.getAssetUnitEntries(item).some((unit) => unit.code === itemCode)
    ) || null;
  },

  openReportedAsset(reportId) {
    const report = this.reports.find((item) => item.id === reportId);
    const asset = this.getReportLinkedAsset(report);
    if (!report || !asset) {
      alert("Aset yang terhubung dengan laporan tidak ditemukan.");
      return;
    }
    this.openSearchAsset(asset.id, report.assetItemId || report.assetCode || null, true);
  },

  openAdminReportChat(reportId) {
    this.adminActiveReportId = reportId;
    this.renderReportsTimeline();
    this.markReportRead(reportId, true);
  },

  async changeReportStatus(nextStatus) {
    if (!this.currentUser || this.currentUser.role !== "admin" || !this.adminActiveReportId) return;
    const report = this.reports.find((item) => item.id === this.adminActiveReportId);
    if (!report) return;
    const allowedStatuses = ["new", "on_process", "pending", "cancelled", "done"];
    if (!allowedStatuses.includes(nextStatus)) {
      alert("Status laporan tidak valid.");
      this.renderReportsTimeline();
      return;
    }
    const previousStatus = this.getReportStatus(report);
    if (previousStatus === nextStatus) return;
    const statusLabels = {
      new: "New",
      on_process: "On Process",
      pending: "Pending",
      cancelled: "Cancelled",
      done: "Done"
    };
    const sentAt = new Date().toISOString();
    const message = {
      id: `status-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      senderUid: this.currentUser.uid,
      senderName: this.currentUser.name || "Admin Sarpras",
      senderRole: "admin",
      text: `Status laporan diubah: ${statusLabels[previousStatus]} -> ${statusLabels[nextStatus]}.`,
      sentAt
    };
    try {
      const unreadCounts = await SyncService.appendReportMessage(report.id, message, nextStatus);
      report.messages = [...(Array.isArray(report.messages) ? report.messages : []), message];
      report.adminUnreadCount = unreadCounts.adminUnreadCount;
      report.userUnreadCount = unreadCounts.userUnreadCount;
      report.status = nextStatus;
      report.feedback = message.text;
      report.feedbackAt = sentAt;
      localStorage.setItem("sarpras_reports", JSON.stringify(this.reports));
      this.updateNotification();
      this.renderReportsTimeline();
    } catch (error) {
      alert(`Status laporan gagal diperbarui: ${this.formatReportWriteError(error)}`);
      this.renderReportsTimeline();
    }
  },

  formatReportWriteError(error) {
    if (
      error
      && (error.code === "permission-denied"
        || /Missing or insufficient permissions/i.test(error.message || ""))
    ) {
      return "Firestore menolak perubahan karena aturan Firebase aktif belum diperbarui. Jalankan `firebase deploy --only firestore:rules --project sistem-inventaris-aset`, lalu muat ulang aplikasi.";
    }
    return error && error.message ? error.message : "Kesalahan tidak diketahui.";
  },

  openUserReportChat(reportId) {
    this.reportComposeMode = false;
    this.reportDraftAssetId = null;
    this.userActiveReportId = reportId;
    this.renderReportsTimeline();
    this.markReportRead(reportId, true);
  },

  backToAdminReportList() {
    this.adminActiveReportId = null;
    this.renderReportsTimeline();
  },

  backToUserReports() {
    if (this.reportDraftAssetId) this.clearReportAttachedAsset();
    this.userActiveReportId = null;
    this.reportComposeMode = false;
    this.reportDraftAssetId = null;
    this.renderReportsTimeline();
  },

  getReportMessages(report) {
    const messages = Array.isArray(report.messages)
      ? report.messages.filter((message) => message && typeof message.text === "string")
      : [];
    const hasInitial = messages.some((message) => message.id === `${report.id}-initial`);
    const legacyMessages = [];
    if (report.message && !hasInitial) {
      legacyMessages.push({
        id: `${report.id}-initial`,
        senderUid: report.senderUid,
        senderName: report.senderName || "Pengguna",
        senderRole: "user",
        text: report.message,
        sentAt: report.createdAt || ""
      });
    }
    if (report.feedback && !messages.some((message) =>
      message.senderRole === "admin" && message.text === report.feedback
    )) {
      legacyMessages.push({
        id: `${report.id}-feedback`,
        senderUid: "",
        senderName: "Admin Sarpras",
        senderRole: "admin",
        text: report.feedback,
        sentAt: report.feedbackAt || report.createdAt || ""
      });
    }
    return [...legacyMessages, ...messages].sort(
      (first, second) => new Date(first.sentAt || 0) - new Date(second.sentAt || 0)
    );
  },

  getReportStatusChange(message) {
    if (!message || message.senderRole !== "admin" || typeof message.text !== "string") return null;
    const labels = {
      New: "new",
      "On Process": "on_process",
      Pending: "pending",
      Cancelled: "cancelled",
      Done: "done"
    };
    const match = message.text.match(/^Status laporan diubah: .+ -> (New|On Process|Pending|Cancelled|Done)\.$/);
    return match ? labels[match[1]] : null;
  },

  getReportStatus(report) {
    const legacyStatuses = {
      masuk: "new",
      diproses: "on_process",
      selesai: "done"
    };
    const messages = this.getReportMessages(report);
    let lastStatusChange = null;
    let lastUserMessageIndex = -1;
    messages.forEach((message, index) => {
      const status = this.getReportStatusChange(message);
      if (status) lastStatusChange = { index, status };
      if (message.senderRole === "user") lastUserMessageIndex = index;
    });
    if (lastStatusChange) {
      return lastUserMessageIndex > lastStatusChange.index ? "new" : lastStatusChange.status;
    }
    if (messages.length && messages[messages.length - 1].senderRole === "user") return "new";
    if (["new", "on_process", "pending", "cancelled", "done"].includes(report.status)) {
      return report.status;
    }
    if (legacyStatuses[report.status]) return legacyStatuses[report.status];
    const latestMessage = messages.slice(-1)[0];
    return latestMessage && latestMessage.senderRole === "admin" ? "on_process" : "new";
  },

  // 07 · Laporan aset dan percakapan
  renderReportsTimeline() {
    const timelineEl = document.getElementById("reports-timeline");
    const adminListView = document.getElementById("admin-reports-view");
    const userListView = document.getElementById("user-reports-view");
    const chatView = document.getElementById("report-chat-view");
    const adminBackBar = document.getElementById("admin-chat-back-bar");
    const userBackBar = document.getElementById("user-chat-back-bar");
    const reportComposer = document.getElementById("report-compose-card");
    const userComposer = document.getElementById("user-chat-compose");
    const adminComposer = document.getElementById("admin-reply-compose");
    const adminStatusPanel = document.getElementById("admin-report-status-panel");
    const isAdmin = this.currentUser && this.currentUser.role === "admin";
    const isDraft = !isAdmin && (this.reportComposeMode || Boolean(this.reportDraftAssetId));
    const selectedReportId = isAdmin ? this.adminActiveReportId : this.userActiveReportId;
    const activeReport = selectedReportId
      ? this.reports.find((report) => report.id === selectedReportId)
      : null;
    const activeReportHasAsset = Boolean(activeReport
      && (activeReport.assetId || activeReport.assetItemId || activeReport.assetCode));
    const isConversationOpen = isAdmin
      ? Boolean(this.adminActiveReportId)
      : isDraft || Boolean(activeReport);

    if (adminListView) adminListView.classList.toggle("hidden", !isAdmin || isConversationOpen);
    if (userListView) userListView.classList.toggle("hidden", isAdmin || isConversationOpen);
    if (chatView) chatView.classList.toggle("hidden", !isConversationOpen);
    if (reportComposer) reportComposer.classList.toggle("hidden", !isDraft);
    if (userComposer) userComposer.classList.toggle("hidden", isAdmin || isDraft || !activeReportHasAsset);
    if (adminComposer) adminComposer.classList.toggle("hidden", !isAdmin || !activeReportHasAsset);
    if (adminStatusPanel) adminStatusPanel.classList.toggle("hidden", !isAdmin || !activeReport);
    if (adminBackBar) adminBackBar.classList.toggle("hidden", !isAdmin || !activeReport);
    if (userBackBar) userBackBar.classList.toggle("hidden", isAdmin || !isConversationOpen);

    if (!isConversationOpen) {
      if (isAdmin) {
        const listContainer = document.getElementById("admin-reports-list");
        if (!listContainer) return;
        let filteredReports = [...this.reports]
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        if (this.adminReportsFilter !== "all") {
          filteredReports = filteredReports.filter((report) =>
            this.getReportStatus(report) === this.adminReportsFilter
          );
        }

        if (filteredReports.length === 0) {
          listContainer.innerHTML = `<div class="card" style="text-align:center; padding:20px; color:var(--text-muted); font-size:12px;">Tidak ada laporan pada kategori ini.</div>`;
          return;
        }

        listContainer.innerHTML = filteredReports.map(r => {
          const latestMessage = this.getReportMessages(r).slice(-1)[0];
          const status = this.getReportStatus(r);
          const statusLabel = {
            new: "New",
            on_process: "On Process",
            pending: "Pending",
            cancelled: "Cancelled",
            done: "Done"
          }[status];
          const timeStr = r.createdAt
            ? new Date(r.createdAt).toLocaleString("id-ID", { dateStyle: "short", timeStyle: "short" })
            : "";
          const itemId = this.escapeHTML(r.assetItemId || r.assetCode || "");
          const assetName = this.escapeHTML(r.assetName || (r.assetId ? "Laporan aset" : "Laporan umum"));
          const unreadCount = this.getReportUnreadCount(r, "admin");
          const hasLinkedAsset = Boolean(r.assetId || r.assetItemId || r.assetCode);
          return `
            <article class="admin-report-card">
              <button type="button" class="admin-report-main" onclick="App.openAdminReportChat('${this.escapeHTML(r.id)}')">
                <span class="admin-report-header">
                  <span class="admin-report-avatar" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>
                  </span>
                  <span class="admin-report-identity">
                    <span class="admin-report-sender">${this.escapeHTML(r.senderName || "Pengguna")}</span>
                    <span class="admin-report-role">Pelapor</span>
                  </span>
                  <span class="admin-report-time">${timeStr}</span>
                  ${unreadCount ? `<span class="report-unread-count">${unreadCount > 99 ? "99+" : unreadCount}</span>` : ""}
                </span>
                <span class="admin-report-snippet">${this.escapeHTML(latestMessage ? latestMessage.text : r.message || "")}</span>
                <span class="admin-report-footer">
                  <span>${this.escapeHTML(r.room || "Lokasi tidak dicantumkan")}</span>
                  <span class="status-badge status-report-${status}">${statusLabel}</span>
                </span>
                <span class="admin-report-open-label">Buka percakapan</span>
              </button>
              ${hasLinkedAsset ? `
                <button type="button" class="admin-report-asset-link" onclick="App.openReportedAsset('${this.escapeHTML(r.id)}')">
                  <span class="admin-report-asset-badge">${assetName}${itemId ? ` · ${itemId}` : ""}</span>
                  <span>Lihat detail aset <span aria-hidden="true">›</span></span>
                </button>
              ` : ""}
            </article>
          `;
        }).join("");
      } else {
        const listContainer = document.getElementById("user-reports-list");
        if (!listContainer) return;
        const userReports = this.reports
          .filter((report) => report.senderUid === this.currentUser.uid)
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        listContainer.innerHTML = userReports.length
          ? userReports.map((report) => {
            const latestMessage = this.getReportMessages(report).slice(-1)[0];
            const unreadCount = this.getReportUnreadCount(report, "user");
            const status = this.getReportStatus(report);
            const statusLabel = {
              new: "New",
              on_process: "On Process",
              pending: "Pending",
              cancelled: "Cancelled",
              done: "Done"
            }[status];
            const reportTitle = report.assetName || (report.assetId ? "Laporan aset" : "Laporan umum");
            const time = report.createdAt
              ? new Date(report.createdAt).toLocaleString("id-ID", { dateStyle: "short", timeStyle: "short" })
              : "";
            const hasLinkedAsset = Boolean(report.assetId || report.assetItemId || report.assetCode);
            return `
              <article class="admin-report-card user-report-card">
                <button type="button" class="admin-report-main" onclick="App.openUserReportChat('${this.escapeHTML(report.id)}')">
                  <span class="admin-report-header">
                    <span class="admin-report-identity">
                      <span class="admin-report-sender">${this.escapeHTML(reportTitle)}</span>
                    </span>
                    <span class="admin-report-time">${time}</span>
                    ${unreadCount ? `<span class="report-unread-count">${unreadCount > 99 ? "99+" : unreadCount}</span>` : ""}
                  </span>
                  <span class="admin-report-snippet">${this.escapeHTML(latestMessage ? latestMessage.text : report.message || "")}</span>
                  <span class="admin-report-footer">
                    <span>${this.escapeHTML(report.assetLocation || report.room || "")}</span>
                    <span class="status-badge status-report-${status}">${statusLabel}</span>
                  </span>
                  <span class="admin-report-open-label">Buka percakapan</span>
                </button>
                ${hasLinkedAsset ? `
                  <button type="button" class="admin-report-asset-link" onclick="App.openReportedAsset('${this.escapeHTML(report.id)}')">
                    <span class="admin-report-asset-badge">${this.escapeHTML(report.assetItemId || report.assetCode || report.assetName || "Aset teridentifikasi")}</span>
                    <span>Lihat detail aset <span aria-hidden="true">›</span></span>
                  </button>
                ` : ""}
              </article>
            `;
          }).join("")
          : `<div class="card report-empty-state">Belum ada laporan. Buka detail barang lalu pilih Laporkan kondisi untuk membuat laporan.</div>`;
      }
      return;
    }

    if (!timelineEl) return;
    if (isAdmin && !activeReport) {
      timelineEl.innerHTML = `<div class="card" role="status">Laporan tidak ditemukan atau sudah tidak tersedia.</div>`;
      return;
    }

    if (activeReport) {
      if (isAdmin) {
        const status = this.getReportStatus(activeReport);
        const statusSelect = document.getElementById("admin-report-status-select");
        statusSelect.value = status;
        statusSelect.className = `report-status-select status-report-${status}`;
      }
      document.getElementById("report-context-room-title").textContent =
        activeReport.room || activeReport.assetName || "Laporan umum";
      document.getElementById("report-context-room-sub").textContent = activeReport.assetLocation
        || activeReport.assetArea
        || (activeReport.assetId ? "Lokasi aset belum dicantumkan" : "Laporan lama");
      document.getElementById("report-attached-asset-banner").classList.add("hidden");
    } else if (isDraft) {
      const draftAsset = this.reportDraftAssetId
        ? this.assets.find((asset) => asset.id === this.reportDraftAssetId)
        : null;
      document.getElementById("report-context-room-title").textContent =
        draftAsset?.ruangan || draftAsset?.nama_barang || "Laporan barang";
      document.getElementById("report-context-room-sub").textContent =
        draftAsset?.lokasi || draftAsset?.gedung || "Pilih barang yang akan dilaporkan";
    }

    if (isDraft) {
      timelineEl.innerHTML = `<div class="card report-empty-state">${this.reportDraftAssetId
        ? "Tulis kondisi barang untuk memulai laporan dan percakapan dengan Admin."
        : "Buka detail barang dan pilih Laporkan kondisi untuk memulai laporan."}</div>`;
      return;
    }

    const assetSummary = activeReport.assetName || activeReport.assetItemId || activeReport.assetCode || activeReport.assetId
      ? `<button type="button" class="chat-structured-asset" onclick="App.openReportedAsset('${this.escapeHTML(activeReport.id)}')">
          <span class="chat-structured-placeholder" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4.5 7.8 7.5 4.4 7.5-4.4M12 12.2V21"/></svg>
          </span>
          <span class="chat-structured-meta">
            <strong class="chat-structured-name">${this.escapeHTML(activeReport.assetName || "Aset teridentifikasi")}</strong>
            <span class="chat-structured-code">${this.escapeHTML(activeReport.assetItemId || activeReport.assetCode || "")}</span>
            <small class="chat-structured-loc">${this.escapeHTML(activeReport.assetLocation || activeReport.room || "")}</small>
          </span>
          <span class="chat-structured-open">Lihat detail</span>
        </button>`
      : "";
    const messages = this.getReportMessages(activeReport);
    const messageMarkup = messages.map((message) => {
      const senderRole = message.senderRole === "admin" ? "admin" : "user";
      const status = this.getReportStatusChange(message);
      const senderName = message.senderName || (senderRole === "admin" ? "Admin Sarpras" : "Pengguna");
      const time = message.sentAt
        ? new Date(message.sentAt).toLocaleString("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit"
        })
        : "";
      if (status) {
        const statusLabel = {
          new: "New",
          on_process: "On Progress",
          pending: "Pending",
          cancelled: "Cancelled",
          done: "Done"
        }[status];
        return `
          <div class="chat-status-event" role="note" aria-label="Status laporan ${statusLabel}, ${time}">
            <span class="chat-status-line" aria-hidden="true"></span>
            <span class="chat-status-pill status-report-${status}">${statusLabel}</span>
            <span class="chat-status-line" aria-hidden="true"></span>
            <time class="chat-status-time">${time}</time>
          </div>
        `;
      }
      const currentUid = this.currentUser && (this.currentUser.uid || this.currentUser.id);
      const isOwnMessage = message.senderUid
        ? message.senderUid === currentUid
        : Boolean(this.currentUser && senderRole === this.currentUser.role);
      return `
        <div class="chat-bubble-${isOwnMessage ? "user" : "admin"}">
          <div class="chat-meta">${this.escapeHTML(senderName)} · ${time}</div>
          <div class="chat-text">${this.escapeHTML(message.text)}</div>
        </div>
      `;
    }).join("");
    const firstMessageDate = messages[0]?.sentAt ? new Date(messages[0].sentAt) : null;
    const dateDivider = document.getElementById("report-date-divider");
    if (dateDivider) {
      if (!firstMessageDate || Number.isNaN(firstMessageDate.getTime())) {
        dateDivider.textContent = "Percakapan";
      } else {
        const now = new Date();
        const isToday = firstMessageDate.toDateString() === now.toDateString();
        const yesterday = new Date(now);
        yesterday.setDate(now.getDate() - 1);
        dateDivider.textContent = isToday
          ? "Hari ini"
          : firstMessageDate.toDateString() === yesterday.toDateString()
            ? "Kemarin"
            : firstMessageDate.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
      }
    }
    timelineEl.innerHTML = `${assetSummary}${messageMarkup || `<div class="card report-empty-state">Belum ada pesan dalam percakapan ini.</div>`}`;
  },

  async sendChatMessage(reportId, inputId) {
    if (!this.currentUser) return;
    const report = this.reports.find((item) => item.id === reportId);
    const isAdmin = this.currentUser.role === "admin";
    if (!report || (!isAdmin && report.senderUid !== this.currentUser.uid)) return;
    const input = document.getElementById(inputId);
    const val = input ? input.value.trim() : "";
    if (!val) return;
    if (val.length > 2000) {
      alert("Pesan maksimal 2.000 karakter.");
      return;
    }
    const sentAt = new Date().toISOString();
    const message = {
      id: `message-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      senderUid: this.currentUser.uid,
      senderName: this.currentUser.name || (isAdmin ? "Admin Sarpras" : "Pengguna"),
      senderRole: this.currentUser.role,
      text: val,
      sentAt
    };
    try {
      const unreadCounts = await SyncService.appendReportMessage(reportId, message);
      report.messages = [...(Array.isArray(report.messages) ? report.messages : []), message];
      report.adminUnreadCount = unreadCounts.adminUnreadCount;
      report.userUnreadCount = unreadCounts.userUnreadCount;
      report.status = unreadCounts.status || (isAdmin ? this.getReportStatus(report) : "new");
      if (isAdmin) {
        report.feedback = val;
        report.feedbackAt = sentAt;
      }
      localStorage.setItem("sarpras_reports", JSON.stringify(this.reports));
    } catch (err) {
      alert(`Pesan gagal dikirim: ${this.formatReportWriteError(err)}`);
      this.renderReportsTimeline();
      return;
    }
    if (input) input.value = "";
    this.updateNotification();
    this.renderReportsTimeline();
  },

  // 08 · Profil pengguna
  renderProfile() {
    const u = this.currentUser || { name: "Bima Sakti", email: "bima@upt.ac.id", unit: "Fakultas Ekonomi dan Bisnis", role: "user" };
    const cardEl = document.getElementById("profile-card");
    if (!cardEl) return;
    const historyEntries = [...(Array.isArray(u.loginHistory) ? u.loginHistory : [])].sort(
      (first, second) => (Date.parse(second.timestamp) || 0) - (Date.parse(first.timestamp) || 0)
    );
    const loginHistory = historyEntries.map((entry, index) => `
      <div class="login-history-item ${index >= 5 ? "login-history-extra hidden" : ""}">
        <svg class="login-history-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        <div>
          <div class="login-history-text">${this.escapeHTML(new Date(entry.timestamp).toLocaleString("id-ID"))}</div>
          <div class="login-history-device">${this.escapeHTML(entry.device || "Perangkat")}</div>
        </div>
      </div>
    `).join("");

    cardEl.innerHTML = `
      <div class="page-intro profile-view-heading"><h1>Profil saya</h1></div>
      <div class="profile-info-card card">
        <div class="profile-card-header">
          <img src="img/logo-upitra.png" alt="UPITRA" class="profile-avatar-logo" />
          <div class="profile-header-meta">
            <h2 class="profile-name">${this.escapeHTML(u.name || "Bima Sakti")}</h2>
            <div class="profile-email">${this.escapeHTML(u.email || "bima@upt.ac.id")}</div>
            <span class="profile-role-badge">${u.role === "admin" ? "Admin" : "Pengguna"}</span>
          </div>
        </div>
        <div class="profile-unit-text">Unit: ${this.escapeHTML(u.unit || "Fakultas Ekonomi dan Bisnis")}</div>
      </div>

      <div class="profile-access-card">
        <svg class="profile-access-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>
        </svg>
        <div class="profile-access-body">
          <strong>Akses pengguna</strong>
          <p>Lihat aset, scan, dan kirim laporan.<br>Perubahan data dilakukan oleh admin.</p>
        </div>
      </div>

      ${historyEntries.length ? `
        <div class="login-history-group">
          <div class="login-history-title">Riwayat masuk</div>
          <div class="login-history-card card">
            ${loginHistory}
          </div>
          ${historyEntries.length > 5 ? '<button type="button" class="managed-user-history-toggle" aria-expanded="false" onclick="App.toggleProfileLoginHistory(this)">See all</button>' : ""}
        </div>
      ` : ""}
      <p class="profile-account-note">Akun dibuat dan dikelola oleh admin Sarpras.</p>
    `;
  },

  toggleAssetScanHistory(button) {
    const historyCard = button && button.closest(".scan-history-card");
    if (!historyCard) return;
    const expanded = button.getAttribute("aria-expanded") !== "true";
    historyCard.querySelectorAll(".scan-timeline-extra").forEach((entry) => {
      entry.classList.toggle("hidden", !expanded);
    });
    button.setAttribute("aria-expanded", String(expanded));
    button.textContent = expanded ? "Show less" : "See all";
  },

  toggleProfileLoginHistory(button) {
    const historyGroup = button && button.closest(".login-history-group");
    if (!historyGroup) return;
    const expanded = button.getAttribute("aria-expanded") !== "true";
    historyGroup.querySelectorAll(".login-history-extra").forEach((entry) => {
      entry.classList.toggle("hidden", !expanded);
    });
    button.setAttribute("aria-expanded", String(expanded));
    button.textContent = expanded ? "Show less" : "See all";
  },

  // 12 · Kelola akun pengguna (Admin)
  async renderManagedUsers() {
    try {
      const users = await AuthService.getAllUsers();
      this.managedUsers = users;
      if (!users.some((user) => user.id === this.selectedManagedUserId)) {
        this.selectedManagedUserId = null;
        this.managedUserProfileRequest = null;
      }
      const searchEl = document.getElementById("managed-users-search");
      const term = searchEl ? searchEl.value.trim().toLowerCase() : "";
      const roleFilter = this.managedUserRoleFilter;

      const filtered = users.filter((u) => {
        const matchesRole = !roleFilter || u.role === roleFilter;
        const matchesTerm = `${u.name} ${u.email}`.toLowerCase().includes(term);
        return matchesRole && matchesTerm;
      });
      if (!filtered.some((user) => user.id === this.selectedManagedUserId)) {
        this.selectedManagedUserId = null;
        this.managedUserProfileRequest = null;
      }

      const totalCount = users.length;
      const adminCount = users.filter(u => u.role === "admin").length;
      const userCount = users.filter(u => u.role === "user").length;

      document.getElementById("account-total").textContent = `${totalCount} akun aktif`;
      document.getElementById("account-users-detail").textContent = `${adminCount} admin · ${userCount} pengguna`;

      const listEl = document.getElementById("managed-users-list");
      if (!listEl) return;

      listEl.innerHTML = filtered.length ? filtered.map((u) => {
        const isExpanded = this.selectedManagedUserId === u.id;
        const userId = this.escapeHTML(u.id);
        return `
        <div class="managed-user-item ${isExpanded ? "is-expanded" : ""}">
          <button type="button" class="managed-user-profile-button" aria-expanded="${isExpanded}" onclick="App.openManagedUserProfile('${userId}')">
            <span class="managed-user-avatar" aria-hidden="true">${this.escapeHTML((u.name || u.email || "?").trim().charAt(0).toUpperCase())}</span>
            <span class="managed-user-meta">
              <strong>${this.escapeHTML(u.name || u.email)}</strong>
              <small>${this.escapeHTML(u.email)}</small>
              <small>${this.escapeHTML(u.unit || "Unit belum diatur")}</small>
              <span class="status-badge ${u.role === "admin" ? "status-Baik" : "status-Hilang"}" style="margin-top:2px;">
                ${u.role === "admin" ? "Admin" : "Pengguna"}
              </span>
              <span class="managed-user-profile-hint">${isExpanded ? "Tutup detail profil" : "Lihat profil dan riwayat masuk"}</span>
            </span>
          </button>
          <div class="inventory-item-actions">
            <button type="button" class="btn-icon-square btn-icon-edit" aria-label="Edit akun ${this.escapeHTML(u.name || u.email)}" onclick="App.prefillUserForm('${this.escapeHTML(u.id)}')">
              <svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
            </button>
          </div>
          ${isExpanded ? `
            <div class="managed-user-expanded-details">
              <div class="managed-user-expanded-profile">
                <strong>Profil akun</strong>
                <span>${this.escapeHTML(u.name || u.email)}</span>
                <span>${this.escapeHTML(u.email || "")}</span>
                <span>${this.escapeHTML(u.unit || "Unit belum diatur")} · ${u.role === "admin" ? "Admin" : "Pengguna"}</span>
              </div>
              <div id="managed-user-login-history-${userId}" class="managed-user-expanded-history"></div>
            </div>
          ` : ""}
        </div>
      `;
      }).join("") : `<div class="card managed-users-empty">${term ? "Tidak ada akun yang cocok dengan pencarian." : "Belum ada akun pengguna."}</div>`;
    } catch (err) {
      const listEl = document.getElementById("managed-users-list");
      if (listEl) listEl.textContent = `Daftar akun gagal dimuat: ${err.message}`;
      console.error("Gagal memuat pengguna.", err);
    }
  },

  async openManagedUserProfile(userId) {
    if (!this.currentUser || this.currentUser.role !== "admin") {
      alert("Hanya Admin yang dapat melihat profil dan riwayat masuk pengguna.");
      return;
    }
    if (!this.managedUsers.some((item) => item.id === userId)) {
      alert("Data akun tidak ditemukan. Muat ulang daftar akun lalu coba kembali.");
      return;
    }

    if (this.selectedManagedUserId === userId) {
      this.selectedManagedUserId = null;
      this.managedUserProfileRequest = null;
      await this.renderManagedUsers();
      return;
    }

    this.selectedManagedUserId = userId;
    this.managedUserProfileRequest = userId;
    await this.renderManagedUsers();

    const historyContainer = document.getElementById(`managed-user-login-history-${userId}`);
    if (!historyContainer) return;
    if (historyContainer) historyContainer.textContent = "Memuat riwayat masuk...";
    try {
      const history = await AuthService.getUserLoginHistory(userId);
      if (this.managedUserProfileRequest !== userId) return;
      const entries = history.map((entry, index) => `
        <div class="login-history-item ${index >= 5 ? "login-history-extra hidden" : ""}">
          <svg class="login-history-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          <div>
            <div class="login-history-text">${this.escapeHTML(new Date(entry.timestamp).toLocaleString("id-ID"))}</div>
            <div class="login-history-device">${this.escapeHTML(entry.device || "Perangkat")}</div>
          </div>
        </div>
      `).join("");
      if (historyContainer) {
        historyContainer.innerHTML = entries
          ? `<section class="managed-user-login-history">
              <h3>Riwayat masuk</h3>
              <div class="login-history-card">${entries}</div>
              ${history.length > 5 ? '<button type="button" class="managed-user-history-toggle" aria-expanded="false" onclick="App.toggleManagedUserLoginHistory(this)">See all</button>' : ""}
            </section>`
          : "";
      }
    } catch (error) {
      if (this.managedUserProfileRequest !== userId) return;
      if (historyContainer) {
        historyContainer.textContent = `Riwayat masuk gagal dimuat: ${error.message}`;
        historyContainer.classList.add("managed-user-history-error");
      }
    }
  },

  toggleManagedUserLoginHistory(button) {
    const historySection = button && button.closest(".managed-user-login-history");
    if (!historySection) return;
    const expanded = button.getAttribute("aria-expanded") !== "true";
    historySection.querySelectorAll(".login-history-extra").forEach((entry) => {
      entry.classList.toggle("hidden", !expanded);
    });
    button.setAttribute("aria-expanded", String(expanded));
    button.textContent = expanded ? "Show less" : "See all";
  },

  setManagedUserFeedback(message, target, tone = "info") {
    const element = document.getElementById(
      target === "form" ? "managed-form-status" : "managed-users-feedback"
    );
    if (!element) return;
    element.textContent = message;
    element.classList.toggle("hidden", !message);
    element.classList.toggle("is-success", tone === "success");
    element.classList.toggle("is-error", tone === "error");
    element.setAttribute("role", tone === "error" ? "alert" : "status");
  },

  setManagedUserFormMode(isEditing) {
    document.getElementById("managed-form-summary").textContent =
      isEditing ? "Edit akun pengguna" : "Tambah akun pengguna";
    document.getElementById("managed-form-title").textContent =
      isEditing ? "Edit akun pengguna" : "Tambah akun pengguna";
    document.getElementById("managed-form-description").textContent = isEditing
      ? "Perbarui profil dan peran akun. Email atau kata sandi hanya berubah jika layanan Admin tersedia."
      : "Buat akun baru untuk masuk ke aplikasi inventaris.";
    document.getElementById("btn-save-managed-user").textContent =
      isEditing ? "Simpan perubahan" : "Buat akun";
    document.getElementById("managed-password").required = !isEditing;
    document.getElementById("managed-password-hint").textContent = isEditing
      ? "(opsional; perubahan memerlukan layanan Admin)"
      : "(wajib untuk akun baru)";
  },

  cancelUserForm() {
    document.getElementById("user-crud-form").reset();
    document.getElementById("managed-uid").value = "";
    document.getElementById("user-form-panel").open = false;
    this.setManagedUserFormMode(false);
    this.setManagedUserFeedback("", "form");
  },

  placeUserFormAboveList() {
    const panel = document.getElementById("user-form-panel");
    const list = document.getElementById("managed-users-list");
    if (panel && list && panel.parentElement === list.parentElement) {
      list.parentElement.insertBefore(panel, list);
    }
  },

  openUserForm() {
    if (!this.currentUser || this.currentUser.role !== "admin") {
      alert("Hanya Admin yang dapat membuat akun dan mengatur peran.");
      return;
    }
    const form = document.getElementById("user-crud-form");
    if (form) form.reset();
    document.getElementById("managed-uid").value = "";
    this.setManagedUserFormMode(false);
    this.setManagedUserFeedback("", "form");
    this.setManagedUserFeedback("", "list");
    this.placeUserFormAboveList();
    const panel = document.getElementById("user-form-panel");
    panel.open = true;
    panel.scrollIntoView({ behavior: "smooth", block: "start" });
    document.getElementById("managed-name").focus();
  },

  async prefillUserForm(id) {
    try {
      const users = await AuthService.getAllUsers();
      const target = users.find((u) => u.id === id);
      if (!target) {
        alert("Akun tidak ditemukan.");
        return;
      }
      document.getElementById("user-crud-form").reset();
      document.getElementById("managed-uid").value = target.id;
      document.getElementById("managed-name").value = target.name || "";
      document.getElementById("managed-email").value = target.email || "";
      document.getElementById("managed-unit").value = target.unit || "";
      document.getElementById("managed-role").value = target.role || "user";
      document.getElementById("managed-password").value = "";
      this.setManagedUserFormMode(true);
      this.setManagedUserFeedback("", "form");
      this.placeUserFormAboveList();
      const panel = document.getElementById("user-form-panel");
      panel.open = true;
      panel.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (error) {
      alert(`Data akun gagal dimuat: ${error.message}`);
    }
  },

  // 10 · Tambah aset
  openAddAsset() {
    if (!this.currentUser || this.currentUser.role !== "admin") return;
    this.assetFormUnitCode = null;
    this.setAssetUnitEditMode(null);
    const activeView = document.querySelector(".tab-view:not(.hidden)");
    this.assetFormReturnTab = activeView ? activeView.id : "tab-inventory";
    this.closeAssetPhotoCamera();
    this.pendingAssetPhoto = null;
    const form = document.getElementById("asset-form");
    if (form) form.reset();
    document.getElementById("asset-doc-id").value = "";
    document.getElementById("asset-photo-status").textContent = "";
    document.getElementById("asset-photo-file").value = "";
    this.renderAssetLocationOptions({
      gedung: "Gedung 6",
      lokasi: "Gedung 6 · Lantai 1",
      ruangan: "Multi Function Hall"
    });
    this.updateAssetPhotoPreview("");
    this.updateAssetIdentityPreview();
    this.switchTab("panel-asset-form");
  },

  editAsset(assetId) {
    if (!this.currentUser || this.currentUser.role !== "admin") return;
    const item = this.assets.find((a) => a.id === assetId);
    if (!item) return;
    const isSelectedUnitDetail = !document.getElementById("tab-dashboard").classList.contains("hidden")
      && this.fnfState.selectedAssetId === assetId;
    this.assetFormUnitCode = isSelectedUnitDetail
      ? this.selectedUnitCode
      : null;
    this.setAssetUnitEditMode(this.assetFormUnitCode);
    const activeView = document.querySelector(".tab-view:not(.hidden)");
    this.assetFormReturnTab = activeView ? activeView.id : "tab-inventory";
    this.closeAssetPhotoCamera();
    this.pendingAssetPhoto = null;
    document.getElementById("asset-photo-status").textContent = "";
    document.getElementById("asset-photo-file").value = "";
    this.renderAssetLocationOptions(item);
    document.getElementById("asset-doc-id").value = item.id;
    document.getElementById("f-nama").value = item.nama_barang || "";
    const shortCodeParts = String(item.id_barang || "").split(".");
    const fullCodeParts = String(item.kode || "").split(".");
    document.getElementById("f-kbr").value =
      item.kode_barang || fullCodeParts[5] || shortCodeParts[0] || "";
    document.getElementById("f-area-code").value =
      item.kode_area || fullCodeParts[6] || shortCodeParts[1] || "";
    document.getElementById("f-id-barang").value = item.id_barang || "";
    document.getElementById("f-kode").value = item.kode || "";
    this.selectAssetClassifications(item);
    document.getElementById("f-qty").value = item.qty || 1;
    document.getElementById("f-foto-url").value = item.foto_barang || "";
    this.updateAssetPhotoPreview(item.foto_barang || "");
    document.getElementById("f-area").value = item.area_penempatan || "";
    document.getElementById("f-tgl").value = item.tanggal_pembelian || "";
    const selectedStatus = this.assetFormUnitCode
      ? this.getAssetUnitStatus(item, this.assetFormUnitCode)
      : item.status || "Baik";
    document.getElementById("f-status").value = selectedStatus;
    document.getElementById("preview-auto-id").textContent = item.id_barang;
    document.getElementById("preview-auto-fullcode").textContent = item.kode;

    const chipSelector = document.getElementById("status-chip-selector");
    if (chipSelector) {
      chipSelector.querySelectorAll(".status-chip").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.val === selectedStatus);
      });
    }
    this.updateAssetIdentityPreview();
    this.switchTab("panel-asset-form");
  },

  async deleteAsset(assetId) {
    if (!this.currentUser || this.currentUser.role !== "admin") return;
    if (!confirm("Hapus data aset ini?")) return;
    const deletedAsset = this.assets.find((asset) => asset.id === assetId);
    if (!deletedAsset) {
      alert("Data aset tidak ditemukan.");
      return;
    }
    this.assets = this.assets.filter((a) => a.id !== assetId);
    try {
      await SyncService.deleteAsset(assetId);
    } catch (error) {
      this.assets.push(deletedAsset);
      alert(`Aset tidak dapat dihapus: ${error.message}`);
      return;
    }
    this.persistAssets();
    this.renderInventory();
    this.renderBuildingFilter();
    this.renderAssetLocationOptions();
    this.renderDashboardStats();
    this.renderFNF();
    this.renderRoomManagement();
  },

  closeAssetForm() {
    this.closeAssetPhotoCamera();
    this.pendingAssetPhoto = null;
    this.assetFormUnitCode = null;
    this.setAssetUnitEditMode(null);
    document.getElementById("asset-photo-status").textContent = "";
    this.switchTab(this.assetFormReturnTab || "tab-inventory");
  },

  // 11 · Cetak label
  openPrintLabel(assetId) {
    if (!this.currentUser || this.currentUser.role !== "admin") {
      alert("Hanya Admin yang dapat mencetak label aset.");
      return;
    }
    const asset = this.assets.find((a) => a.id === assetId);
    if (!asset) return;
    this.activeLabelAsset = asset;
    this.activeLabelUnitCode = this.fnfState.selectedAssetId === assetId ? this.selectedUnitCode : null;
    this.activeLabelEntries = [this.getPrintLabelEntry(asset, this.activeLabelUnitCode)];
    this.labelReturnTab = "tab-dashboard";

    document.getElementById("print-selected-title").textContent = `1 label · ${asset.nama_barang}`;
    document.getElementById("print-selected-sub").textContent = this.activeLabelEntries[0].fullBarcodeCode;
    document.getElementById("preview-pager-badge").textContent = "1 dari 1";

    this.renderStickerPreview();
    this.switchTab("panel-print-label");
  },

  getPrintLabelEntry(asset, unitCode = null) {
    const barcodeCode = unitCode || asset.id_barang || "";
    const unitNumber = unitCode
      ? (this.getAssetNumber(asset) || 1) + this.getAssetUnitIndex(asset, unitCode) - 1
      : 0;
    const fullBarcodeCode = unitNumber && asset.kode
      ? asset.kode.replace(/\.\d{4,}$/, `.${String(unitNumber).padStart(4, "0")}`)
      : asset.kode || "";
    return { asset, barcodeCode, fullBarcodeCode };
  },

  printAllRoomLabels() {
    if (!this.currentUser || this.currentUser.role !== "admin") {
      alert("Hanya Admin yang dapat mencetak label aset.");
      return;
    }
    const roomKey = this.fnfState.room;
    if (!roomKey) return;

    const roomAssets = this.assets
      .filter((asset) => this.fnfRoomKey(asset) === roomKey)
      .sort((first, second) =>
        String(first.kode || first.id_barang || "").localeCompare(
          String(second.kode || second.id_barang || ""),
          "id",
          { numeric: true }
        )
      );
    this.activeLabelEntries = roomAssets.flatMap((asset) =>
      this.getAssetUnitEntries(asset).map((unit) => this.getPrintLabelEntry(asset, unit.code))
    ).sort((first, second) =>
      first.fullBarcodeCode.localeCompare(second.fullBarcodeCode, "id", { numeric: true })
        || first.barcodeCode.localeCompare(second.barcodeCode, "id", { numeric: true })
    );

    if (!this.activeLabelEntries.length) {
      alert("Tidak ada label aset yang dapat dicetak di ruangan ini.");
      return;
    }

    this.activeLabelAsset = this.activeLabelEntries[0].asset;
    this.activeLabelUnitCode = this.activeLabelEntries[0].barcodeCode;
    this.labelReturnTab = "tab-dashboard";
    document.getElementById("print-selected-title").textContent =
      `${this.activeLabelEntries.length} label · ${this.fnfRoomLabel(roomKey)}`;
    document.getElementById("print-selected-sub").textContent =
      `${this.activeLabelEntries[0].fullBarcodeCode} – ${this.activeLabelEntries[this.activeLabelEntries.length - 1].fullBarcodeCode}`;
    document.getElementById("preview-pager-badge").textContent = `1 dari ${this.activeLabelEntries.length}`;
    this.renderStickerPreview();
    this.switchTab("panel-print-label");
  },

  updateLabelSize() {
    this.renderStickerPreview();
  },

  renderStickerPreview() {
    const entry = this.activeLabelEntries[0]
      || (this.activeLabelAsset
        ? this.getPrintLabelEntry(this.activeLabelAsset, this.activeLabelUnitCode)
        : null);
    if (!entry) return;
    document.getElementById("sticker-preview-container").innerHTML = this.renderPrintLabelMarkup(entry);
  },

  renderPrintLabelMarkup(entry) {
    const code39Text = entry.barcodeCode
      ? this.escapeHTML(ScanService.formatCode39(entry.barcodeCode))
      : "";
    const labelSize = document.getElementById("label-size-select")?.value || "A4";
    return `
      <div class="official-barcode-label sticker-card" data-size="${this.escapeHTML(labelSize)}">
        <div class="label-left-brand">
          <img src="img/Logo-upitra_Nama.png" alt="Logo Universitas Pignatelli Triputra" class="label-brand-logo" />
        </div>
        <div class="label-right-content">
          <div class="label-barcode-bars">${code39Text}</div>
          <div class="label-code-text">${this.escapeHTML(entry.fullBarcodeCode || "Kode barang belum tersedia")}</div>
        </div>
      </div>
    `;
  },

  async printLabels() {
    if (!this.currentUser || this.currentUser.role !== "admin") {
      alert("Hanya Admin yang dapat mencetak label aset.");
      return;
    }
    try {
      if (document.fonts && document.fonts.load) {
        const loadedFonts = await document.fonts.load('12px "Libre Barcode 39"');
        if (!loadedFonts.length) {
          throw new Error("Font Libre Barcode 39 tidak tersedia.");
        }
      }
      const entries = this.activeLabelEntries.length
        ? this.activeLabelEntries
        : this.activeLabelAsset
          ? [this.getPrintLabelEntry(this.activeLabelAsset, this.activeLabelUnitCode)]
          : [];
      if (!entries.length) {
        throw new Error("Pilih aset yang memiliki label terlebih dahulu.");
      }
      const copiesInput = document.getElementById("label-copies-input");
      const copies = Number(copiesInput.value);
      if (!Number.isInteger(copies) || copies < 1 || copies > 100) {
        throw new Error("Jumlah salinan harus berupa angka antara 1 dan 100.");
      }
      const labels = entries.flatMap((entry) => Array.from({ length: copies }, () => entry));
      const printSheet = document.getElementById("label-print-sheet");
      printSheet.innerHTML = labels.map((entry) => this.renderPrintLabelMarkup(entry)).join("");
      await Promise.all([...printSheet.querySelectorAll("img")].map((image) => {
        if (image.complete) {
          return image.naturalWidth
            ? Promise.resolve()
            : Promise.reject(new Error("Logo label gagal dimuat."));
        }
        return new Promise((resolve, reject) => {
          image.addEventListener("load", resolve, { once: true });
          image.addEventListener("error", () => reject(new Error("Logo label gagal dimuat.")), { once: true });
        });
      }));
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
      const originalTitle = document.title;
      const printContext = document.getElementById("print-selected-title").textContent;
      const safeContext = printContext.replace(/[^\p{L}\p{N}.-]+/gu, "-").replace(/^-+|-+$/g, "");
      document.title = `Label-${safeContext}-${labels.length}`;
      try {
        if (window.cordova) {
          const printer = window.cordova.plugins && window.cordova.plugins.printer;
          if (!printer || typeof printer.print !== "function") {
            throw new Error("Fitur cetak native belum tersedia pada aplikasi.");
          }
          printer.print(null, {
            name: document.title,
            orientation: "portrait",
            duplex: "none",
            margin: false
          }, (completed) => {
            if (completed) console.info("Dokumen label selesai dicetak atau disimpan.");
          });
        } else {
          window.print();
        }
      } finally {
        document.title = originalTitle;
      }
    } catch (error) {
      console.error("PDF label gagal dibuat.", error);
      alert(`PDF label tidak dapat dibuat: ${error.message}`);
    }
  },

  closePrintLabel() {
    this.switchTab(this.labelReturnTab || "tab-dashboard");
  }
};

if (window.cordova) {
  document.addEventListener("deviceready", () => {
    const platform = window.cordova.platformId || "unknown";
    document.body.classList.toggle("cordova-android", platform === "android");
    document.addEventListener("backbutton", (event) => {
      event.preventDefault();
      App.handleDeviceBack();
    }, false);
    document.addEventListener("pause", () => App.stopCameraScanner(), false);
    document.addEventListener("resume", () => App.updateNotification(), false);
    App.updateNotification();
    console.info("[Cordova] Siap.", {
      platform,
      version: window.cordova.version || "unknown"
    });
    console.info(FirebaseService.ready
      ? "[Integrasi] Firebase dan Cordova siap."
      : "[Integrasi] Cordova siap; Firebase belum siap.");
  }, { once: true });
} else {
  console.info("[Runtime] Mode browser aktif; plugin Cordova tidak digunakan.");
}

document.addEventListener("DOMContentLoaded", () => App.init());
