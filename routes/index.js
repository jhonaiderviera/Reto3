var express = require('express');
var router = express.Router();
var dataService = require('../data/dataService'); 

// Ruta inicio
router.get('/', function(req, res) {
  const pokemons = dataService.findAllPokemons(); 
  const tipos = Array.from(dataService.findAllPokemonTypes()); 
  res.render('index', { pokemons: pokemons, tipos: tipos }); 
});

// Ruta para ver un Pokemon por  ID
router.get('/pokemon/:id', function(req, res) {
  const id = req.params.id;
  const pokemon = dataService.findPokemonById(id);
  const tipos = Array.from(dataService.findAllPokemonTypes()); 
  if (pokemon) {
    res.render('pokemon', { pokemon: pokemon, tipos: tipos }); 
  } else {
    res.status(404).send('Pokémon no encontrado');
  }
});

// Ruta para Pokemon por tipo
router.get('/tipo/:type', function(req, res) {
  const type = req.params.type;
  const pokemonsByType = dataService.findAllPokemonsByType(type);
  const tipos = Array.from(dataService.findAllPokemonTypes()); 
  res.render('index', { pokemons: pokemonsByType, tipos: tipos }); 
});

module.exports = router;
