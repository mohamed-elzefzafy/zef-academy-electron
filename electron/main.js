const { app, BrowserWindow } = require('electron')
const path = require('path')

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
     icon: path.join(__dirname, 'assets/zef-acemy-hero.ico'),
     autoHideMenuBar: true,
  })

  // موقعك على Vercel
  win.loadURL('https://zef-academy.vercel.app/')
}

app.whenReady().then(createWindow)
