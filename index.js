// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

async function fetchData(url) {
  try {
    const response = await fetch(url);
    return await response.json();
  } catch (error) {
    console.log('Error in fetch, ', error);
  }
}

async function displayPostAndComments() {
  const postID = parseInt(prompt('Enter a post ID: '));
  const post = await fetchData(
    `https://jsonplaceholder.typicode.com/posts/${postID}`
  );
  const comments = await fetchData(
    `https://jsonplaceholder.typicode.com/posts/${postID}/comments`
  );
  console.log(`Title: ${post.title}\n\nBody: ${post.body}`);
  for (const comment of comments) {
    console.log(
      `\nComment:\nName: ${comment.name}\nEmail: ${comment.email}\n${comment.body}`
    );
  }
}

displayPostAndComments();
