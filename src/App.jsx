import Typebar from './components/Typebar'
import './App.css'
import PokemonContainer from './components/PokemonContainer'
import { useEffect, useState } from "react"

function App() {
  
  const [type, setType] = useState('fire')
  return (
    <>
     <label>pokedex</label>
     <Typebar
      setType={setType}
     />
     <h1>{type}</h1>
     <PokemonContainer 
     type= {type}/>
    </>
  )
}

export default App
