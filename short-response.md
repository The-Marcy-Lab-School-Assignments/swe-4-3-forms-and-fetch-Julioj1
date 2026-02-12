# Short Response Questions

## Question 1: Promise Chaining

The following code logs `undefined` in the second `.then()`. Identify the bug and fix it.

```js
fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
  .then((response) => {
    if (!response.ok) throw Error(`Fetch failed.`);
    const readingPromise = response.json();
  })
  .then((data) => {
    console.log(data); // undefined!
  })
  .catch((error) => console.error(error.message));
```

**Your Answer:**

The bug is that the first `.then()` does not return the `response.json()` promise. Because nothing is returned, the next `.then()` receives undefined.

In promise chaining, each `.then()` must return a value (or promise) for the next `.then()` to receive it.

```js
fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
  .then((response) => {
    if (!response.ok) throw Error(`Fetch failed.`);
    return response.json();
  })
  .then((data) => {
    console.log(data);
  })
  .catch((error) => console.error(error.message));
```

## Question 2: Development Servers and CORS

A student opens their `index.html` file directly in the browser (using the `file://` protocol). Their `<script type="module">` tag and `fetch()` call both fail. Explain why, and what they should do instead.

**Your Answer:**

When opening `index.html` using the `file://` protocol, the browser blocks module imports and fetch requests due to security restrictions. Browsers enforce **CORS** (Cross-Origin Resource Sharing) policies, and the `file://` protocol does not provide a proper origin.

The student should use a development server instead of opening the file directly. For example: Use `npm run dev`.

## Question 3: The `fetch` Response Object

When we use `fetch()`, why do we check `response.ok` before reading the response body? What kinds of errors does this catch that `.catch()` alone would miss if we skipped this step as shown in the code below:

```js
const response = await fetch(url);
const data = await response.json();
```

**Your Answer:**

We check **response.ok** to make sure the HTTP request was successful before reading the response body.

`fetch()` only rejects the promise for network errors like no internet. It does not reject for HTTP errors like `404 Not Found`, `500 Server Error`, `403 Forbidden`.

In those cases, `fetch()` still resolves the promise, but **response.ok** will be false.

If we skip checking **response.ok**, the code may try to read invalid data and cause unexpected errors.

## Question 4: Async/Await Conversion

Rewrite the following `.then()`-based code using `async`/`await` with `try`/`catch`:

```js
const getJoke = () => {
  return fetch("https://v2.jokeapi.dev/joke/Programming?type=twopart")
    .then((response) => {
      if (!response.ok) throw Error(`Fetch failed. ${response.status}`);
      return response.json();
    })
    .then((data) => {
      return { data, error: null };
    })
    .catch((error) => {
      return { data: null, error };
    });
};
```

**Your Answer:**

```js
const getJoke = async () => {
  try {
    const response = await fetch(
      "https://v2.jokeapi.dev/joke/Programming?type=twopart",
    );

    if (!response.ok) {
      throw new Error(`Fetch failed. ${response.status}`);
    }

    const data = await response.json();

    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};
```

## Question 5: `event.preventDefault()` and Form Handling

A student writes a form handler but the data never displays. Their code:

```js
form.addEventListener("submit", (event) => {
  const name = form.elements.name.value;
  document.querySelector("#output").textContent = name;
});
```

What is wrong? What happens when they click submit, and how do they fix it?

**Your Answer:**

He forgot to call `event.preventDefault()`.

By default, when a form is submitted, the browser reloads the page. This reload happens immediately, so the displayed data disappears before the user can see it. To fix it he needs to add `event.preventDefault()` to stop the page reload.

## Question 6: Putting It All Together

The steps below describe how to build a form that fetches Pokemon data from `https://pokeapi.co/api/v2/pokemon/{name}` based on the name entered in the form and displays the pokemon's data on the page. The steps are listed in a **random order**. Rearrange them into the correct sequence.

- A. Parse the response body with `await response.json()`
- B. Call `event.preventDefault()` to stop the page from reloading
- C. Check `response.ok` and throw an error if the response failed
- D. Update the DOM with the Pokemon's data
- E. Add a `'submit'` event listener to the form
- F. Handle errors in the `catch` block (display an error message)
- G. Extract the Pokemon name from the form input
- H. Send a GET request with `fetch()` using the Pokemon name in the URL
- I. Reset the form with `form.reset()`
- J. Create the HTML form with a name input and output elements for displaying results

**Your Answer:**

- J. Create the HTML form

- E. Add submit event listener

- B. Prevent page reload

- G. Extract Pokemon name from input

- H. Send fetch request

- C. Check if response is OK

- A. Parse JSON data

- D. Update the DOM

- I. Reset the form

- F. Handle errors in catch block
