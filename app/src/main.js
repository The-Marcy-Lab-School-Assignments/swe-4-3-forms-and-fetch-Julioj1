import { getRandomPokemon, postDiscoveredPokemon } from './fetch-helpers';
import { renderPokemon, renderError, renderSuccsess } from './dom-helpers';
const button = document.querySelector('#discover-button');
const form = document.querySelector('form');
 const newPokemon = new Set();

const getAndRenderPokemon = async () => {
    const pokemon = await getRandomPokemon();

    if (pokemon.error) {
        renderError(pokemon.error);
        return;
    }
    renderPokemon(pokemon.data);
    renderSuccsess(`${pokemon.data.name} was discovered`);
     newPokemon.add(pokemon.data.name.toLowerCase());
};

getAndRenderPokemon();

button.addEventListener('click', () => {
    getAndRenderPokemon();
})

form.addEventListener('submit', async(event) => {
    console.log(event);
    event.preventDefault();
    const formData = new FormData(form);
    const formValues = {
        name: formData.get('name'),
        types: formData.get('types'),
        isfavorite: Boolean(formData.get('favorite'))
    }
    const data = await postDiscoveredPokemon(formValues);
    if(data.error){
        renderError(`Error: unable to capture Pokemon. Please try again later`);
        return;
    } else if(!newPokemon.has(formValues.name.toLowerCase())){
        renderError(`Error: you haven't discovered this Pokemon`);
        return;
    }
    renderSuccsess(`${formValues.name} has been captured!`);
    form.reset();
})