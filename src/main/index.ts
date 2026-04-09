import { app, shell, BrowserWindow, ipcMain,  dialog } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.ico?asset'
import { spawn, ChildProcess } from 'child_process' 
import path from 'path'

let pythonBackend: ChildProcess | null = null

function startPythonBackend(): void {
  const isProd = app.isPackaged
  
  const backendPath = isProd
    ? path.join(process.resourcesPath, 'backend', 'main.exe')
    : path.join(app.getAppPath(), 'resources', 'backend', 'main.exe')

  console.log('Iniciando backend en:', backendPath)

  // Lanzamos el proceso
  pythonBackend = spawn(backendPath)

  pythonBackend.stdout?.on('data', (data) => {
    console.log(`Python: ${data}`)
  })

  pythonBackend.stderr?.on('data', (data) => {
    console.error(`Python Error: ${data}`)
  })

  pythonBackend.on('close', (code) => {
    console.log(`Proceso de Python cerrado con código: ${code}`)
  })
}

function createWindow(): void {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 900,
    height: 670,
    show: false,
    autoHideMenuBar: true,
    ...(process.platform === 'linux' ? { icon } : {}),icon:icon,
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // HMR for renderer base on electron-vite cli.
  // Load the remote URL for development or the local html file for production.
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  // Set app user model id for windows
  electronApp.setAppUserModelId('com.electron')

  // Default open or close DevTools by F12 in development
  // and ignore CommandOrControl + R in production.
  // see https://github.com/alex8088/electron-toolkit/tree/master/packages/utils
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })
startPythonBackend() 

  // IPC test
  ipcMain.on('ping', () => console.log('pong'))

  createWindow()

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

ipcMain.handle('dialog:open-directory', async () => {
  const result = await dialog.showOpenDialog({
    properties: ['openDirectory', 'createDirectory'],
    title: 'Selecciona la carpeta de origen de videos',
    buttonLabel: 'Seleccionar Carpeta'
  })
  
  if (result.canceled) {
    return null
  } else {
    return result.filePaths[0] // Esto es lo que React recibirá: "C:\Users\..."
  }
})
// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {

  if (pythonBackend) {
    if (process.platform === 'win32') {
      spawn('taskkill', ['/pid', pythonBackend.pid?.toString() || '', '/f', '/t'])
    } else {
      pythonBackend.kill()
    }
    console.log('Backend de Python finalizado.')
  }
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.
