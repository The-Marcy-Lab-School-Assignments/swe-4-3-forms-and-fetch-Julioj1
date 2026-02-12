export const renderPokemon = (pokemonObj) => {

    const pokemonList = document.querySelector('#discovered-list');

    const li = document.createElement('li');
    const nameH3 = document.createElement('h3');
    const typesP = document.createElement('p');
    const spriteImg = document.createElement('img');

    nameH3.textContent = pokemonObj.name;
    typesP.textContent = pokemonObj.type;
    spriteImg.src = pokemonObj.sprite;
    spriteImg.alt = pokemonObj.name;

    li.append(nameH3, typesP, spriteImg);

    pokemonList.append(li);
}

export const renderError = (msg) => {
    const errorElement = document.querySelector('#error');
    errorElement.textContent = msg;
}

export const renderSuccsess = (msg) => {
    const successElement = document.querySelector('#success');
    successElement.textContent = msg
}