const pokemons = [
    { id: 7, nome: "Squirtle", tipo: "Água" },
    { id: 4, nome: "Charmander", tipo: "Fogo" },
    { id: 1, nome: "Bulbasaur", tipo: "Planta" },
    { id: 37, nome: "Vulpix", tipo: "Fogo" }
];

const nomes = pokemons.map((pokemon)=> pokemon.nome)
console.log(nomes);

const apenasFogo = pokemons.filter((pokemon)=> pokemon.tipo === "Fogo");
console.log(apenasFogo);

const encontraPorId = pokemons.find((pokemon)=>pokemon.id == 7 )
console.log(encontraPorId);

const nomeTipo = pokemons.forEach((pokemon)=> console.log(`${pokemon.nome} - ${pokemon.tipo}`));

const ordenar = pokemons.sort((a, b)=>a.nome.localeCompare(b.nome))
console.log(ordenar);
    