# The JavaScript Fetch API

(**NOTE:** View a rendered version of this file in VS Code with `ctrl-shift-v` or `cmd-shift-v`)

In this lesson we're going to cover some essentials of how to make HTTP requests for data from JavaScript. You'll want to install the [JSON formatter](https://chrome.google.com/webstore/detail/json-formatter/bcjindcccaagfpapjjmafapmmgkkhgoa) chrome extension ahead of time.

&nbsp;
## AJAX and XHR Requests

[Asynchronous JavaScript and XML (AJAX)](https://developer.mozilla.org/en-US/docs/Web/Guide/AJAX) is not a technology, but a practice that has become vogue since the release of web apps like Gmail and Google maps around 2004. While traditionally web servers would respond to requests with a new HTML document, frequently updating apps would provide a poor user experience with this traditional model (think of Mapquest in the early 2000's).

AJAX calls allow websites to ask for and receive JSON data only, as opposed to entire HTML pages. In this way, the responsibility for rendering new user views shifted from the server to the browser in complex web applications.

In JavaScript, this originally was accomplished using the XMLHttpRequest (XHR) API, which had the following syntax:

```js
var xhr = new XMLHttpRequest();
xhr.addEventListener("load", function() {
  console.log(this.responseText);
});
xhr.open("GET", "http://www.example.org/example.txt");
xhr.send();
```
&nbsp;

In the above example the response data is received as text and still needs to be parsed into whatever format is appropriate (JSON, HTML, etc.). If the above code looks intimidating, do not fret. There is a newer API in JavaScript that can be used to make AJAX calls.

&nbsp;
## The Fetch API

The XHR API is slightly verbous and onerous to use, so [the fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) was developed in more recent JS versions.

Here's a basic GET request performed with `fetch`:

```js
fetch('https://randomuser.me/api/')
.then(function(res) {
  return res.json()
})
.then(function(res) {
  console.log(res)
})
```
&nbsp;

It takes a non-negligible amount of time to communicate with servers through HTTP, so AJAX calls are asynchronous in JavaScript. This means that we can make a request to a server in our code and not freeze the web page while waiting on a response. While this is a good thing for users, for us as developers this means that we must make concessions in our code to accommodate things happening asynchronously.

[The fetch API is promise-based](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous/Promises), which is a newer way of handling asynchronous JavaScript code. Note the `.then` statements in the above code. These denote functions that are being called as the previous function calls are finished. Let's examine the above code further:

```js
fetch('https://randomuser.me/api/') // make the request
.then(function(res) {
  return res.json() // when the response is received, convert to json
})
.then(function(res) {
  console.log(res) // when the json is converted, log it
  // our code using the received data MUST happen here inside the .then statement
})
```
&nbsp;

If you're wondering why there are two `.then` statements, this is because we have two promise-based function calls in a row. The first is `fetch` itself, and the second is `.json`, which processes a response into JSON format. This processing could take a long time (consider the possibility of large amounts of JSON data), so this function is promise-based as well. We `return` the second promise which allows us to chain another `.then` statement. In this way, we can chain promises together to ensure that our promises happen in the order we intend them to.

We could make two API calls in succession for example:

```js
fetch('https://first.api/')
.then(function(res) {
  return res.json()
})
.then(function(res) {
  // do what we need with the first API's data
  return fetch('https://second.api/')
})
.then(function(res) {
  return res.json()
})
.then(function(res) {
  // do what we need with the second API's data
})
```
&nbsp;