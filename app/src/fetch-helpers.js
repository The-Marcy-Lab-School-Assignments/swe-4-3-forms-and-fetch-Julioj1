export const getRandomPokemon = async () => {

    try {
        const randomID = Math.floor(Math.random() * 150 + 1);

        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomID}`);

        const data = await response.json();

        const name = data.name;

        const types = data.types.map((type) => {
            return type.type.name;
        })

        const typeString = types.join(', ');

        const sprite = data.sprites.front_default;

        const pokemonObj = {
            name: name,
            type: typeString,
            sprite: sprite
        };

        return {data: pokemonObj, error: null};

    } catch(error) {
        return { data: null, error: error };
    }
}

export const postDiscoveredPokemon = async(formData) => {
    try {
        const response = await fetch('https://formspree.io/f/xdalkkql', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'accept': 'application/json'
            },
            body: JSON.stringify(formData)
        })
        if(!response.ok){
            throw new Error('Failed');
        }
        const responseData = await response.json();
        return { data: responseData, error: null };
    }
    catch(error) {
        return { data: null, error: error }
    }
}