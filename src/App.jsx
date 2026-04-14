import { useState } from 'react'
import './App.css'

function App() {
  const [mensaje, setMensaje] = useState("")
  const[arreglo, setArreglo] = useState([])
  return (
    <div>
      <h1>AI chat</h1>
      <input type="text" value={mensaje} onChange={(e)=> setMensaje(e.target.value)} />
      <button onClick={async () => {

  // 1. guardar mensaje usuario
  setArreglo([...arreglo, {
    texto: mensaje,
    tipo: "usuario"
  }])

  setMensaje("")

  // 2. llamada a IA
const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${import.meta.env.VITE_API_KEY}`
  },
  body: JSON.stringify({
    model: "openrouter/auto",
    messages: [
      {
        role: "user",
        content: mensaje
      }
    ]
  })
})

const data = await res.json()


if (!res.ok) {
  console.error("Error:", data)
  return
}

const respuestaIA = data.choices[0].message.content


  // 3. guardar respuesta IA
  setArreglo(prev => [
    ...prev,
    {
      texto: respuestaIA,
      tipo: "ia"
    }
  ])

}}>
  Enviar
</button>
      
    {arreglo.map((item, index) => (
        <div
         key={index}
         style={{
          textAlign: item.tipo==="usuario" ? "right" : "left" 
         }
         }
         >
          <span>{item.texto}</span>
        </div>
        
      ))}
    </div>
    
    
  )
}

export default App
