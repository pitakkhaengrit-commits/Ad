// main.js — Electron entry point for "จูนแอด คิต"
// เปิดหน้าต่างแอปและโหลด index.html
// ปิด webSecurity เพื่อให้เรียก API ของ AI (api.anthropic.com / api.openai.com) ได้ตรง ๆ
// ** ปลอดภัยเพราะเป็นแอปใช้ในทีมเอง ไม่ใช่เว็บสาธารณะ **

const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 900,
    minWidth: 380,
    title: 'จูนแอด คิต',
    autoHideMenuBar: true,
    webPreferences: {
      // ปิด web security เพื่อให้ fetch ไป AI API ไม่ติด CORS
      webSecurity: false,
      // ไม่เปิด nodeIntegration เพื่อความปลอดภัย (หน้าเว็บไม่ต้องใช้ node โดยตรง)
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  win.loadFile(path.join(__dirname, 'index.html'));

  // เปิด DevTools อัตโนมัติ เอาออกได้ถ้าไม่ต้องการ
  // win.webContents.openDevTools();
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
