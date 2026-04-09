

# 🚀 Video Portal - Video Concatenator

**Video Portal** es una aplicación de escritorio diseñada para automatizar la concatenación de videos de forma inteligente. Combina una interfaz moderna construida con **React** y **Electron**, con un potente motor de procesamiento de video en **Python** utilizando **MoviePy**.

## 🛠️ Arquitectura del Proyecto

La aplicación utiliza un modelo híbrido:
- **Frontend:** React + TypeScript + Tailwind CSS (Vite).
- **Desktop Wrapper:** Electron.
- **Backend:** Flask API empaquetada con PyInstaller.
- **Procesamiento:** MoviePy / FFmpeg.

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:
* [Node.js](https://nodejs.org/) (v18 o superior)
* [Python](https://www.python.org/) (v3.9 o superior)
* [FFmpeg](https://ffmpeg.org/) (Necesario para el procesamiento de video)

## 🔧 Instalación y Configuración

### 1. Clonar el repositorio
```bash
git clone https://github.com/Josemiguel736/video_concatenator_desktop.git
cd video-portal
```

### 2. Configurar el Frontend (Node.js)
```bash
npm install
```

### 3. Configurar el Backend (Python)
Se recomienda usar un entorno virtual:
```bash
cd src/backend  
python -m venv venv
source venv/scripts/activate  # En Windows: venv\Scripts\activate
pip install -r requirements.txt

https://github.com/Josemiguel736/video_concatenator_API.git # Repositorio del backend
```

## 🚀 Desarrollo

Para ejecutar la aplicación en modo desarrollo:

1. **Inicia el Backend de Python:**
   ```bash
   python main.py
   ```
2. **Inicia Electron (en otra terminal):**
   ```bash
   npm run dev
   ```

## 📦 Empaquetado (Producción)

Para generar el instalador final `.exe` para Windows:

### Paso 1: Compilar el ejecutable de Python
Es necesario convertir el script de Python en un binario que Electron pueda ejecutar:
```bash
pyinstaller --onefile --noconsole --collect-all imageio --collect-all moviepy main.py
```
*Mueve el archivo `main.exe` resultante a la carpeta `resources/backend/`.*

### Paso 2: Construir la App de Electron
```bash
npm run build:win
```
El instalador se generará en la carpeta `dist_electron/`.

## 📂 Estructura de Carpetas Clave

- `src/main`: Lógica del proceso principal de Electron (gestión de ventanas y ciclo de vida del backend).
- `src/renderer`: Código de la interfaz de usuario en React.
- `resources/backend`: Ubicación del binario de Python para producción.
- `concatenator.py`: Lógica central de procesamiento de video.

## 🤝 Contribución

1. Haz un Fork del proyecto.
2. Crea una rama para tu mejora: `git checkout -b feature/MejoraIncreible`
3. Haz un commit de tus cambios: `git commit -m 'Añadir mejora'`
4. Sube los cambios: `git push origin feature/MejoraIncreible`
5. Abre un Pull Request.

---
Creado con ❤️ por [Tu Nombre/Usuario] - 2026

---

### Unos consejos extra para tu README:

1. **Capturas de pantalla:** Si puedes, añade una carpeta llamada `screenshots` y pon una imagen de la app. Se añade así: `![Preview](screenshots/app_main.png)`.
2. **Requirements.txt:** No olvides crear ese archivo en tu carpeta de Python ejecutando `pip freeze > requirements.txt` para que otros puedan instalar las librerías exactas.
3. **Licencia:** Si piensas hacerlo público en GitHub, considera añadir un archivo `LICENSE` (MIT es la más común).

¿Hay alguna funcionalidad específica que quieras destacar en la descripción, como el filtrado por duración o el formato de salida?