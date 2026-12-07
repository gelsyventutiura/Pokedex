const LOCALSTORAGEKEY = "pokedexdata";

const pokemonIniciales = [
    { number: 1, name: "Bulbasaur", type: "Planta", height: 0.7, weight: 6.9,
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png",
      description: "Lleva una semilla en el lomo desde que nace y crece junto con él." },
    { number: 4, name: "Charmander", type: "Fuego", height: 0.6, weight: 8.5,
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png",
      description: "La llama de su cola indica su salud y su estado de ánimo." },
    { number: 7, name: "Squirtle", type: "Agua", height: 0.5, weight: 9.0,
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png",
      description: "Se esconde en su caparazón y lanza chorros de agua a sus rivales." },
    { number: 25, name: "Pikachu", type: "Eléctrico", height: 0.4, weight: 6.0,
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
      description: "Almacena electricidad en las mejillas y la descarga cuando se siente en peligro." },
    { number: 39, name: "Jigglypuff", type: "Normal", height: 0.5, weight: 5.5,
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/39.png",
      description: "Canta una melodía que da sueño a todo el que la escucha." },
    { number: 133, name: "Eevee", type: "Normal", height: 0.3, weight: 6.5,
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/133.png",
      description: "Su cuerpo es tan inestable que puede evolucionar de muchas formas distintas." },
];

let pokedex = {
    entries: pokemonIniciales,
    lastSync: null
};

function saveToLocalStorage() {
    pokedex.lastSync = new Date().toISOString();
    window.localStorage.setItem(LOCALSTORAGEKEY, JSON.stringify(pokedex));
}

function loadFromLocalStorage() {
    const tmp = window.localStorage.getItem(LOCALSTORAGEKEY);
    if (tmp) {
        pokedex = JSON.parse(tmp);
    }
}

function getEntries() {
    return [...pokedex.entries].sort((a, b) => a.number - b.number);
}

function getEntry(number) {
    return pokedex.entries.find((e) => e.number === Number(number));
}

function savePokemon(pokemon) {
    const index = pokedex.entries.findIndex((e) => e.number === pokemon.number);
    if (index >= 0) {
        pokedex.entries[index] = { ...pokedex.entries[index], ...pokemon, updated: new Date().toISOString() };
    } else {
        pokedex.entries.push({ ...pokemon, created: new Date().toISOString() });
    }
    saveToLocalStorage();
}

function deletePokemon(number) {
    pokedex.entries = pokedex.entries.filter((e) => e.number !== Number(number));
    saveToLocalStorage();
}

export {
    loadFromLocalStorage,
    getEntries,
    getEntry,
    savePokemon,
    deletePokemon
}