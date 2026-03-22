const { app, BrowserWindow } = require('electron');
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 400,
    height: 450,
    resizable: false,
    icon: path.join(__dirname, 'assets/a_sock.png')
  });

  win.loadFile('index.html');
}

app.whenReady().then(createWindow);