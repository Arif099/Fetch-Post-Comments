**Objective:** Create a simple program using async/await that prompts the user for a post ID, fetches the post and corresponding comments using an API, and displays them in a formatted template literal.

## API Base URL
```
https://jsonplaceholder.typicode.com
```

## Steps
1. Add a function named `fetchData` that accepts a URL and returns the JSON data using `fetch` and async/await.
```javascript
async function fetchData(url) {
  const response = await fetch(url);
  return await response.json();
}
```
2. Create an async function named `displayPostAndComments` that will display the post and comments based on the user's input.
```javascript
async function displayPostAndComments() {
```
3. Use `parseInt` along with `prompt` to get the post ID from the user and store it in a variable named `postId`.
```javascript
  const postId = parseInt(prompt('Enter a post ID: '));
```
4. Use the `fetchData` function and template literals to fetch the post data from the URL provided.
```javascript
  const post = await fetchData(`https://jsonplaceholder.typicode.com/posts/${postId}`);
```
5. Similarly, fetch the comments data for the post using the `fetchData` function.
```javascript
  const comments = await fetchData(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`);
```
6. Display the post's title and body using `console.log` and template literals.
```javascript
  console.log(`Title: ${post.title}\n\nBody: ${post.body}`);
```
7. Use a `for...of` loop to iteratively display each comment's name, email, and body.
```javascript
  for (const comment of comments) {
    console.log(`\nComment:\nName: ${comment.name}\nEmail: ${comment.email}\n${comment.body}`);
  }
}
```
8. Call the `displayPostAndComments` function and test the program with different post IDs.
```javascript
displayPostAndComments();
```

<details>
<summary>Full Code</summary>

```javascript
async function fetchData(url) {
  const response = await fetch(url);
  return await response.json();
}

async function displayPostAndComments() {
  const postId = parseInt(prompt('Enter a post ID: '));
  const post = await fetchData(`https://jsonplaceholder.typicode.com/posts/${postId}`);
  const comments = await fetchData(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`);

  console.log(`Title: ${post.title}\n\nBody: ${post.body}`);

  for (const comment of comments) {
    console.log(`\nComment:\nName: ${comment.name}\nEmail: ${comment.email}\n${comment.body}`);
  }
}

displayPostAndComments();
```
</details>