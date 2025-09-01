import { useState } from 'react'
import './App.css'

function App() {

  var nome = "Silvio"

  const [name, setName] = useState("Valor Inicial")

  function mudarNome(event) {
    nome = event.target.value;
    setName(event.target.value)

  }
  var sobrenome = "Varella"
  
    const [sobrename, setSobrename] = useState("Valor Inicial")
    
  function mudarSobrenome(event) {
    sobrenome = event.target.value;
    setSobrename(event.target.value)
  
  }
  return (
    <>
      <p>Informe seu nome</p>
      <input onChange={mudarNome} />

      <p>{nome}</p>
      <p>Agora via useState : {name}</p>



            <p>Informe seu sobrenome</p>
      <input onChange={mudarSobrenome} />

      <p>{sobrenome}</p>
      <p>Agora via useState : {sobrename}</p>
    </>
  )
}

export default App;
