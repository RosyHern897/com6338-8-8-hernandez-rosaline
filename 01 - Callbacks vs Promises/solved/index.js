// Callback hell
setTimeout(function() {
  console.log("I guess I'll do the dishes")
  setTimeout(function() {
    console.log('Gotta get groceries')
    setTimeout(function() {
      console.log('Time to vacuum')
      setTimeout(function() {
        console.log('Ugh, laundry')
      }, 1000)
    }, 1000)
  }, 1000)
}, 1000)

// VS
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

// Promise Chains
setTimeoutAsync(function() {
  console.log("I guess I'll do the dishes")
}, 1000)
.then(function() {
  return setTimeoutAsync(function() {
    console.log("Gotta get groceries")
  }, 1000)
})
.then(function() {
  return setTimeoutAsync(function() {
    console.log("Time to vacuum")
  }, 1000)
})
.then(function() {
  return setTimeoutAsync(function() {
    throw new Error('oh no')
    console.log("Ugh, laundry") // won't run
  }, 1000)
})
.catch(function(err) {
  console.log(err)
})
