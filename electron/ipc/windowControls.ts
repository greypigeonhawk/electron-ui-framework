import { ipcMain, BrowserWindow } from "electron";

export function registerWindowControls(): void {
  ipcMain.handle("window:minimize", (event) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    win?.minimize();
  });

  ipcMain.handle("window:maximize", (event) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    if (win?.isMaximized()) {
      win.unmaximize();
    } else {
      win?.maximize();
    }
  });

  ipcMain.handle("window:close", (event) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    win?.close();
  });

  ipcMain.handle("window:isMaximized", (event) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    return win?.isMaximized() ?? false;
  });

  const notifyMaximizeChange = (win: BrowserWindow): void => {
    win.webContents.send("window:maximizeChange", win.isMaximized());
  };

  BrowserWindow.getAllWindows().forEach((win) => {
    win.on("maximize", () => notifyMaximizeChange(win));
    win.on("unmaximize", () => notifyMaximizeChange(win));
  });
}
