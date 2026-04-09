import { Input } from "../ui/input"
import { Label } from "../ui/label"


export interface SettingsProps {
    config:{
        skiptDuration: number,
        sizeTrim: number,
    }
    updateConfig: (key:string, value:any) => void
}

export function VideoSettings({config, updateConfig}: SettingsProps): React.JSX.Element {
    return (
    <div className="grid grid-cols-2 gap-5 p-4 bg-zinc-900/50 border border-zinc-800 rounded-lg ">
      <div className="flex flex-col gap-2  ">
        <Label htmlFor="skiptDuration">Duración máxima de los vídeos a elegir (en segundos)</Label>
        <Input 
          id="skiptDuration" 
          placeholder="10" 
          type="number"
          value={config.skiptDuration}
          onChange={(e) => updateConfig('skiptDuration', e.target.value)}
          className="bg-zinc-950 border-zinc-700 hover:border-zinc-600 "
        />
      </div>
      <div className="flex flex-col gap-2" >
        <Label htmlFor="sizetrim">Recorte a aplicar a los vídeos (en segundos)</Label>
        <Input 
          id="sizetrim" 
          type="number" 
          placeholder="1" 
          value={config.sizeTrim}
          onChange={(e) => updateConfig('sizetrim', e.target.value)}
          className="bg-zinc-950 border-zinc-700 hover:border-zinc-600"
        />
      </div>
    </div>
  )
}