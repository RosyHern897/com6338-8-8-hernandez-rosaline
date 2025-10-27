fetch('https://randomuser.me/api/') // make the request
.then(function(res) {
  return res.json() // when the response is received, convert to json
})
.then(function(res) {
  console.log(res) // when the json is converted, log it
})
.catch(function(err) {
  console.log(err)
})

console.log('Here!') // note this will log BEFORE fetch is finished