import { useState } from "react"

export default function Typebar(){
    const [types, setTypes] = useState([
        'fire','ice','water'
    ])
    return(
      
        types.map((type)=> {
        return (
            <>
                <br/>
                <label>{type}</label>
            </>
        )})
)
}