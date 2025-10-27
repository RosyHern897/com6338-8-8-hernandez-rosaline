var pokemonDiv = document.getElementById('pokemon')
var form = document.querySelector('form')

form.onsubmit = function(e) {
  e.preventDefault()
  var inputValue = this.pokemonName.value.trim()
  if (!inputValue) return
  fetch('https://pokeapi.co/api/v2/pokemon/' + inputValue)
  .then(function(res) {
    if (res.status !== 200) throw new Error('Pokemon not found')
    return res.json()
  })
  .then(renderPokemon)
  .catch(function(err) {
    pokemonDiv.innerHTML = err.message
  })
}

function renderPokemon(pokemon) {
  this.pokemonName.value = ""
  pokemonDiv.innerHTML = ""

  var h3 = document.createElement('h3')
  h3.textContent = pokemon.name.toUpperCase()
  pokemonDiv.appendChild(h3)

  var img = document.createElement('img')
  img.src = pokemon.sprites.front_default
  img.alt = pokemon.name
  pokemonDiv.appendChild(img)

  var heightP = document.createElement('p')
  heightP.textContent = convertToInches(pokemon.height) + ' in'
  pokemonDiv.appendChild(heightP)

  var weightP = document.createElement('p')
  weightP.textContent = convertToPounds(pokemon.weight) + ' lbs'
  pokemonDiv.appendChild(weightP)

  var typesP = document.createElement('p')
  typesP.textContent = "Types: " + pokemon.types.map(function(typeObj) {
    return typeObj.type.name
  }).join(", ")
  pokemonDiv.appendChild(typesP)
}

function convertToInches(decimeters) {
  return Math.round(decimeters * 10 / 2.54)
}

function convertToPounds(hectograms) {
  return Math.round(hectograms / 10 * 2.2)
}