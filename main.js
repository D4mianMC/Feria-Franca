const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
    const win = new BrowserWindow({
        width: 900,
        height: 700,
        title: 'Feria Franca 1911',
        webPreferences: {
            nodeIntegration: false
        }
    });

    win.loadFile('Feria1911.html');
    win.setMenuBarVisibility(false);
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    app.quit();
});