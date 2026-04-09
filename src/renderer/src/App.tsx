import { useState } from 'react'
import video_compilator_logo from './assets/video_compilator_logo.png'
import { VideoSettings } from './components/sections/settings'
import { Button } from './components/ui/button'
import { concatenatorFetch } from './api/concatenatorFetch'

function App(): React.JSX.Element {
  const [config, setConfig] = useState({skiptDuration: 10, sizeTrim: 1})
  const [path, setPath] = useState("")

  const selectFolder = async () => {
    try {
      // @ts-ignore
      const ruta = await window.api.selectFolder()
      if (ruta) {
        console.log("Ruta elegida con éxito:", ruta)
        setPath(ruta)
        // Aquí podrías guardar la ruta en un estado (useState) para mostrarla en pantalla
      }
    } catch (error) {
      console.error("Error al abrir el selector:", error)
    }
  }


  const updateConfig = (key:string, value:any) => {
    setConfig({...config, [key]: value})
  }

  return (
    <>
      <img alt="logo" className="max-w-1/2" src={video_compilator_logo} />

      <section className="gap-4 p-4 bg-zinc-900/50 border border-zinc-800 rounded-lg">

      <div className="flex justify-center mb-15 border-zinc-700 border-2 hover:border-zinc-600">
        <Button onClick={selectFolder} size="lg">
          {!path ? "Seleccionar Carpeta de Videos" : path}
          
        </Button>
      </div>

      <div className="flex justify-center mb-15">
        <VideoSettings config={config} updateConfig={updateConfig} />
      </div>

    <Button 
        onClick={() => concatenatorFetch({skiptDuration: config.skiptDuration, sizeTrim: config.sizeTrim, inputDir: path})}
        disabled={!path }
        className={`w-full ${!path ? "bg-gray-400" :"bg-green-600"}   hover:bg-red-700`}
> Iniciar compilación
        </Button>

      </section>

      
    </>
  )
}

export default App