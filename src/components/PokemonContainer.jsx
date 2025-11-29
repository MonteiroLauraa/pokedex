import { useState, useEffect } from "react"
import { apiFetch } from "../utils/api-fetch"
import PokemonCard from "./pokemonCard"

export default function PokemonContainer({ type }) {
    const [pokemons, setPokemons] = useState([])

    useEffect(() => {
        load()
    }, [type])

    const load = async () => {
        const retornoAPI = await apiFetch('/type/'+type);
        setPokemons(retornoAPI.pokemon);
    }

    return (
        <div>
            {
                pokemons.map((pokemonCorrenteDoFor,index) => {
                    return (
                        <PokemonCard
                        key={index}
                        pokemon={pokemonCorrenteDoFor.pokemon}
                        />
                    )
                })
            }
        </div>
    )
}