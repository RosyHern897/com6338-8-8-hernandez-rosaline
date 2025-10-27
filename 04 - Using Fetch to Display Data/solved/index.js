var usersEl = document.getElementById('users')
var btn = document.querySelector('button')

btn.onclick = function() {
  fetch('https://randomuser.me/api/?results=10&nat=us') // make the request
  .then(function(res) {
    return res.json() // when the response is received, convert to json
  })
  .then(function(res) {
    renderUsers(res.results)
  })
}

function renderUsers(users) {
  usersEl.innerHTML = ""
  users.forEach(user => {
    var userContainer = document.createElement('div')
    // userContainer.classList.add('user-container')

    var pic = document.createElement('img')
    pic.src = user.picture.medium
    pic.style = "float: left; margin-right: 12px;"
    userContainer.appendChild(pic)

    var username = document.createElement('h3')
    username.textContent = user.name.title + ". " + user.name.first + " " + user.name.last
    userContainer.appendChild(username)

    var cell = document.createElement('a')
    cell.style.display = 'block'
    cell.textContent = user.cell
    cell.href = "tel:" + user.cell
    userContainer.appendChild(cell)

    var email = document.createElement('a')
    email.style.display = 'block'
    email.textContent = user.email
    email.href = "mailto:" + user.email
    userContainer.appendChild(email)

    userContainer.appendChild(
      document.createElement('hr')
    )

    usersEl.appendChild(userContainer)
  });
}