// Weather App - Module 8
// Rosaline Hernandez

// get the elements from the page
var form = document.querySelector('#weather-app form');
var input = document.querySelector('#weather-search');
var weather = document.querySelector('#weather');

// listen for the form being submitted
form.addEventListener('submit', function (event) {
  event.preventDefault(); // stop page reload

  var userQuery = input.value.trim(); // get what the user typed
  if (!userQuery) return; // stop if empty

  // clear old results and the input box
  weather.innerHTML = '';
  input.value = '';

  // create the URL using string concatenation (like in the instructions)
  var weatherUrl = 'https://api.openweathermap.org/data/2.5/weather';
  var queryString = '?units=imperial&appid=' + '223f8739d5f2747d003c9e984f21585a' + '&q=' + userQuery;
  var fetchUrl = weatherUrl + queryString;

  // make the fetch call
  fetch(fetchUrl)
    .then(function (res) {
      // if location not found
      if (!res.ok) {
        throw new Error('not found');
      }
      return res.json();
    })
    .then(function (data) {
      // --- create the elements to show on the page ---

      // city and country
      var title = document.createElement('h2');
      title.textContent = data.name + ', ' + data.sys.country;
      weather.appendChild(title);

      // google maps link
      var link = document.createElement('a');
      link.href = 'https://www.google.com/maps/search/?api=1&query=' + data.coord.lat + ',' + data.coord.lon;
      link.target = '__BLANK';
      link.textContent = 'Click to view map';
      weather.appendChild(link);

      // weather icon
      var icon = document.createElement('img');
      icon.src = 'https://openweathermap.org/img/wn/' + data.weather[0].icon + '@2x.png';
      weather.appendChild(icon);

      // description
      var desc = document.createElement('p');
      desc.textContent = data.weather[0].description;
      desc.style.textTransform = 'capitalize';
      weather.appendChild(desc);

      // temperature
      var temp = document.createElement('p');
      temp.textContent = 'Current: ' + Math.round(data.main.temp) + '° F';
      weather.appendChild(temp);

      // feels like
      var feels = document.createElement('p');
      feels.textContent = 'Feels like: ' + Math.round(data.main.feels_like) + '° F';
      weather.appendChild(feels);

      // last updated time
      var ms = data.dt * 1000; // convert seconds to milliseconds
      var timeString = new Date(ms).toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit'
      });
      var updated = document.createElement('p');
      updated.textContent = 'Last updated: ' + timeString;
      weather.appendChild(updated);
    })
    .catch(function () {
      // show message if location not found
      var notFound = document.createElement('h2');
      notFound.textContent = 'Location not found';
      weather.appendChild(notFound);
    });
});
