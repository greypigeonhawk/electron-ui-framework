import { app, BrowserWindow, protocol } from "electron";
import path from "path";
import fs from "fs";
import { registerWindowControls } from "./ipc/windowControls";
import { registerAppearanceIpc } from "./ipc/modules/settings/appearanceIpc";
import { registerThemesIpc } from "./ipc/modules/settings/themesIpc";
import { registerGeneralIpc } from "./ipc/modules/settings/generalIpc";
import { registerSettingsManager } from "./ipc/modules/settings/settingsManager";

let mainWindow: BrowserWindow | null = null;

// Register custom protocol before app.ready
protocol.registerSchemesAsPrivileged([
  {
    scheme: "local-file",
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      bypassCSP: true,
      stream: true,
    },
  },
]);

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    frame: false,
    transparent: true,
    titleBarStyle: "hidden",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  if (process.env.VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(path.join(__dirname, "../dist/index.html"));
  }

  mainWindow.on("maximize", () => {
    mainWindow?.webContents.send("window:maximizeChange", true);
  });

  mainWindow.on("unmaximize", () => {
    mainWindow?.webContents.send("window:maximizeChange", false);
  });
}

app.whenReady().then(() => {
  protocol.handle("local-file", (request) => {
    const url = request.url.replace("local-file://", "");
    const decoded = decodeURIComponent(url);
    const filePath = decoded.startsWith("/") ? decoded : "/" + decoded;
    try {
      const stat = fs.statSync(filePath);
      const stream = fs.createReadStream(filePath);
      return new Response(stream as any, {
        status: 200,
        headers: {
          "Content-Type": getMimeType(filePath),
          "Content-Length": String(stat.size),
          "Access-Control-Allow-Origin": "*",
        },
      });
    } catch {
      return new Response("Not Found", { status: 404 });
    }
  });

  registerWindowControls();
  registerAppearanceIpc();
  registerThemesIpc();
  registerGeneralIpc();
  registerSettingsManager();
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

function getMimeType(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  const map: Record<string, string> = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".gif": "image/gif",
    ".mp4": "video/mp4",
    ".webm": "video/webm",
    ".mov": "video/quicktime",
    ".mkv": "video/x-matroska",
  };
  return map[ext] || "application/octet-stream";
}

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
