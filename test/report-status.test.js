const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

function createSyncService(status) {
  const context = {
    App: {
      reports: [{
        id: "report-test",
        status,
        adminUnreadCount: 0,
        userUnreadCount: 0
      }]
    },
    FirebaseService: { ready: false },
    localStorage: { setItem() {} }
  };
  const source = fs.readFileSync(
    path.join(__dirname, "..", "www", "js", "sync-service.js"),
    "utf8"
  );
  vm.runInNewContext(`${source}\nthis.SyncService = SyncService;`, context);
  return context.SyncService;
}

function createFirebaseSyncService(status) {
  const report = {
    id: "report-test",
    status,
    adminUnreadCount: 0,
    userUnreadCount: 0
  };
  const attemptedUpdates = [];
  const reportRef = {};
  const context = {
    App: { reports: [report] },
    FirebaseService: {
      ready: true,
      db: {
        collection: () => ({ doc: () => reportRef }),
        runTransaction: async (callback) => {
          let updates;
          const transaction = {
            get: async () => ({ exists: true, data: () => ({ ...report }) }),
            update: (reference, value) => {
              updates = value;
            }
          };
          const result = await callback(transaction);
          attemptedUpdates.push(updates);
          if (Object.prototype.hasOwnProperty.call(updates, "status")) {
            const error = new Error("Missing or insufficient permissions.");
            error.code = "permission-denied";
            throw error;
          }
          Object.assign(report, updates);
          return result;
        }
      }
    },
    firebase: {
      firestore: {
        FieldValue: { arrayUnion: (message) => ({ arrayUnion: message }) }
      }
    }
  };
  const source = fs.readFileSync(
    path.join(__dirname, "..", "www", "js", "sync-service.js"),
    "utf8"
  );
  vm.runInNewContext(`${source}\nthis.SyncService = SyncService;`, context);
  return { syncService: context.SyncService, attemptedUpdates };
}

function createApp() {
  const context = {
    window: {},
    document: { addEventListener() {} },
    console
  };
  const source = fs.readFileSync(
    path.join(__dirname, "..", "www", "js", "app.js"),
    "utf8"
  );
  vm.runInNewContext(`${source}\nthis.App = App;`, context);
  return context.App;
}

test("a new user message reopens the report as New and marks it unread for Admin", async () => {
  const syncService = createSyncService("pending");
  const result = await syncService.appendReportMessage("report-test", {
    senderRole: "user"
  });

  assert.equal(result.status, "new");
  assert.equal(result.adminUnreadCount, 1);
  assert.equal(result.userUnreadCount, 0);
});

test("legacy Firestore rules still allow chat messages when status changes are denied", async () => {
  const { syncService, attemptedUpdates } = createFirebaseSyncService("pending");
  const result = await syncService.appendReportMessage("report-test", {
    senderRole: "user"
  });

  assert.equal(attemptedUpdates.length, 2);
  assert.equal(Object.prototype.hasOwnProperty.call(attemptedUpdates[0], "status"), true);
  assert.equal(Object.prototype.hasOwnProperty.call(attemptedUpdates[1], "status"), false);
  assert.equal(result.status, "pending");
  assert.equal(result.statusFieldFallback, true);
});

test("legacy Firestore rules can store a status change in its chat event", async () => {
  const { syncService, attemptedUpdates } = createFirebaseSyncService("new");
  const result = await syncService.appendReportMessage(
    "report-test",
    { senderRole: "admin", text: "Status laporan diubah: New -> Pending." },
    "pending"
  );
  assert.equal(attemptedUpdates.length, 2);
  assert.equal(Object.prototype.hasOwnProperty.call(attemptedUpdates[1], "status"), false);
  assert.equal(result.status, "new");
  assert.equal(result.statusFieldFallback, true);
});

test("report status is reconstructed from audit messages when the status field is stale", () => {
  const app = createApp();
  const report = {
    id: "report-test",
    status: "new",
    messages: [
      {
        senderRole: "user",
        text: "Barang rusak",
        sentAt: "2026-12-02T10:00:00.000Z"
      },
      {
        senderRole: "admin",
        text: "Status laporan diubah: New -> Pending.",
        sentAt: "2026-12-02T10:01:00.000Z"
      }
    ]
  };

  assert.equal(app.getReportStatus(report), "pending");
  report.messages.push({
    senderRole: "user",
    text: "Ada tambahan informasi",
    sentAt: "2026-12-02T10:02:00.000Z"
  });
  assert.equal(app.getReportStatus(report), "new");
});

test("an Admin status change records the selected state and notifies the user", async () => {
  const syncService = createSyncService("new");
  const result = await syncService.appendReportMessage("report-test", {
    senderRole: "admin"
  }, "pending");

  assert.equal(result.status, "pending");
  assert.equal(result.adminUnreadCount, 0);
  assert.equal(result.userUnreadCount, 1);
});

test("Admin replies preserve the equivalent status used by older reports", async () => {
  const syncService = createSyncService("diproses");
  const result = await syncService.appendReportMessage("report-test", {
    senderRole: "admin"
  });

  assert.equal(result.status, "on_process");
});
