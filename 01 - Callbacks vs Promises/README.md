# Promises and Callbacks

(**NOTE:** View a rendered version of this file in VS Code with `ctrl-shift-v` or `cmd-shift-v`)

&nbsp;

Promises and callback functions can often be confusing concepts for new JavaScript developers. At their core, both deal with asynchronous code execution within JavaScript programs which allows scripts to respond to external sources without affecting user experience.

&nbsp;
## Callback functions

Callback functions are typically functions passed to other functions that are then called later:

```js
function doLater(callback) {
  // things happen
  callback()
}

doLater(function() {
  console.log('things are happening!')
})
```
&nbsp;

We've seen this pattern in things like event listeners:

```js
document
  .querySelector('button')
  .addEventListener('click', function() {
    console.log('clicked!')
  })
```
&nbsp;

and `setTimeout()`:

```js
setTimeout(function() {
  console.log("I'm gonna happen in a second")
}, 1000);
```
&nbsp;

However, with callbacks and asynchronous code, in order to make events happen in sequence, we will often need to nest code execution. Deeply nested code is harder to read and debug, though:

```js
setTimeout(function() {
  console.log("I'm gonna happen first!")
  setTimeout(function() {
    console.log("I'm gonna happen second!")
  }, 1000);
}, 1000);
```
&nbsp;

&nbsp;
## Promises

Promises were created as a way to alleviate the nesting issue introduced by callback functions. Promises are "syntactic sugar", that allow us to write asynchronous code in a way that is easier to read:

```js
setTimeoutAsync(function() {
  console.log("I happen first!")
}, 1000)
.then(function() {
  return setTimeoutAsync(function() {
    console.log("I happen second!")
  }, 1000)
})
.then(function() {
  return setTimeoutAsync(function() {
    console.log("I happen third!")
  }, 1000)
})
```
&nbsp;

Promises work by wrapping the callback code and returning a promise object that contains a `.then()` method. Whenever the promise resolves, the function passed to `.then()` is run. Here's the implementation for `setTimeoutAsync()` using JavaScript's native promise implementation:

```js
function setTimeoutAsync(callback, ms) {
  return new Promise(function(resolve, reject) {
    setTimeout(function() {
      try {
        resolve(callback())
      } catch(err) {
        reject(err)
      }
    }, ms)
  })
}
```
&nbsp;

Most of the code we write will need to deal with code that already returns a promise (like the `fetch` API) and we won't often have to wrap code in promises.

&nbsp;
### Promise errors

Promises may either `resolve` or `reject`. We've seen that if a promise resolves, it will run the function passed to `.then()`. If a promise rejects, it will run a function passed to its `.catch()` and skip the remainder of its chained `.then()` calls:

```js
setTimeoutAsync(function() {
  console.log("I happen first!") // this runs
}, 1000)
.then(function() {
  return setTimeoutAsync(function() {
    throw new Error('oh no') // promise rejects here
  }, 1000)
})
.then(function() {
  return setTimeoutAsync(function() {
    console.log("I happen third!") // this won't run
  }, 1000)
})
.catch(function(err) {
  console.log(err) // oh no
})
```
&nbsp;