
interface params {
    
    skiptDuration: number,
    sizeTrim: number,
    inputDir: string
}


export const concatenatorFetch = async ({skiptDuration, sizeTrim, inputDir}:params) => {

    const params = new URLSearchParams({
        input_dir:inputDir,
        max_duration:skiptDuration.toLocaleString(),
        size_trim:sizeTrim.toLocaleString()
    })

    try {
        const response = await fetch(`http://localhost:5000/concatenator?${params.toString()}`)
        const data = await response.json()
        if (response.ok) {
            alert(data.message)
        }else{
            alert("Error en la API: " + data.error)
        }
    } catch (error) {
        console.error("No se pudo conectar con la API de Python:", error)
        alert("¿Está la API de Python encendida?")
        
    }finally{
    }

}