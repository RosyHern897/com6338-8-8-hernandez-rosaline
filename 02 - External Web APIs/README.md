# External Web APIs and AJAX calls

(**NOTE:** View a rendered version of this file in VS Code with `ctrl-shift-v` or `cmd-shift-v`)

&nbsp;
## What is an API again?

An API, or Application Programming Interface, is how two pieces of software communicate with each other. The term API can be applied to the way any software that communicates with another technology.

In the browser, we can describe communicating with the browser's DOM by saying we use the JavaScript DOM API. We also have the [Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API) and the [Media Capture and Streams API](https://developer.mozilla.org/en-US/docs/Web/API/Media_Streams_API) for accessing microphones and webcams using JavaScript.

In this module, we're going to learn about external web APIs. These APIs are not going to be part of JavaScript or the browser, but instead 3rd party servers that we request data from. We will use the JavaScript [fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API) to communicate with these servers using HTTP requests.

These APIs are commonly referred to as [REST APIs](https://www.redhat.com/en/topics/api/what-is-a-rest-api), which stands for representation state transfer. REST APIs follow a certain convention of using HTTP methods for specific actions when accessing and modifying data. Although not all external web APIs are RESTful, most of the ones we will deal with follow this convention. For sake of simplicity, we'll call external APIs REST APIs from here on out.

&nbsp;
## Asynchronous JavaScript and XML (AJAX)

AJAX refers to a methodology rather than a specific technology. Making AJAX requests describes a pattern of requesting data from a server and using that data to change the page using JavaScript as opposed to asking the server to build and send the page to the browser.

AJAX technology, while created by Microsoft for its Outlook email client, was popularized around 2004 with the release of Gmail and Google Maps. Maps in particular demonstrated a powerful user experience compared to alternatives like MapQuest, which at the time required the user to download a whole new webpage when moving the map on the page. Google Maps instead allowed users to explore the globe freely without having to wait for new pages to load with each click.

&nbsp;
## Accessing REST APIs

Because REST APIs are created by 3rd parties, accessing them is going to differ from service to service. Some will require authorization in order to access data, while others will be "open" to any requests. Some will require the use of query parameters, while others will use URL parameters. Each API will typically have documentation that we can use to learn how to communicate with it.

For learning purposes, I recommend avoiding APIs that either don't support CORS (a browser security feature) or require complicated authorization/authentication to use. Sticking to APIs that are open or only require API Keys will allow us to focus on learning AJAX and not get bogged down configuring our code to access any APIs.

[Here is a list of APIs](https://github.com/public-apis/public-apis) that also notes the security features of each API. Try to only work with APIs that match these criteria:

1. Use HTTPS
1. Are CORS-enabled
1. Have no authentication or require an API key (avoid OAuth)

&nbsp;
## HyperText Transfer Protocol (HTTP)

HyperText Transfer Protocol (HTTP) is the ["foundation of any data exchange on the web"](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview). Whenever we type a URL into our browsers, we're performing an HTTP request to a server that responds with files or data in the form of text that our browsers convert into images, web pages, and other content. HTTP specifies both requests and responses.

## HTTP Methods, Status Codes, and Headers

HTTP requests and responses carry meta data about the requests and responses themselves in addition to the data being transferred.

&nbsp;
### **HTTP Methods**

HTTP methods allow us to make multiple types of requests to the same URL. For example, we can make a GET request to a URL like`https://exampleapi.com/api/v1/users` to retrieve user data, but we could also make a POST request and send data to the same URL to add a user to the API.

Whenever we type a URL into our browser's address bar and press 'enter', we're always making an HTTP GET request to a server.

Here's a list of the most common HTTP methods and their typical usage in REST APIs:

- GET (read)
- POST (create)
- PUT (full update)
- PATCH (partial update)
- DELETE (delete)

&nbsp;
### **Status Codes**

In an HTTP response, we will receive a status code that tells us what happened with our request. The most infamous of these is undoubtedly `404`, which means "resource not found". Status codes are grouped by the digit in the hundred column of the number, so `404` for example belongs to the `400` series of codes. Here's a list of the status code classes:

- `100` series - Continue (rare)
- `200` series - Success
- `300` series - Redirect
- `400` series - User Error
- `500` series - Server Error

For a more information about specific codes, [you can view a list on MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status#information_responses).

&nbsp;
### **Headers**

HTTP headers contain information about a request or response. This could be an API key, the type of data being transferred, or cookies. [You can read more about headers on MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers).

&nbsp;
## HTTP GET Requests

HTTP GET requests are the first type of requests we're going to work with. Remember that when we enter a URL into our browser's address bar, we're performing a GET request to a server. So if we type [google.com](https://www.google.com) and press "enter", we are making a GET request.

Open chrome's developer tools and look at the "Network" tab, then visit a website. You'll see all of the HTTP requests and responses happening and be able to view the headers, method, and status of each request and response.

&nbsp;
## JavaScript Object Notation (JSON)

For the sake of making dynamic web applications with JavaScript, we're going to focus on retrieving data in the form of JavaScript Object Notation (JSON). JSON will allow us to make requests for data from a server that we can easily work with in our web apps to display dynamic content.

JSON formatting is similar to regular JavaScript with a few exceptions. Namely, keys in objects must be wrapped in double quotes, and trailing commas are forbidden. [You can read more about JSON on MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON).

Let's make a GET request and look at some JSON data. Click this link: [https://randomuser.me/api/](https://randomuser.me/api/)

**NOTE:** [You can install a chrome extension to "pretty-print" JSON data](https://chrome.google.com/webstore/detail/bcjindcccaagfpapjjmafapmmgkkhgoa).

&nbsp;
## Query Strings

Query strings allow us to send data to servers when performing HTTP GET requests. This additional data can be passed to perform a search, request the returned data to be formatted in a certain way, limit the amount of results, etc. GET requests are not meant to have a request body, meaning we cannot send data to the server except if we use the URL itself. [The URL query string (or parameters)](https://developer.mozilla.org/en-US/docs/Learn/Common_questions/What_is_a_URL#parameters) is an optional portion of a URL that we can use to pass data to a server.

Query strings are composed of key/value pairs, much like objects in JavaScript. A query string will always start with `?`, and each additional key/value pair is separated by `&`. The key/value pairs themselves are separated by `=`.

Let's look at our previous example of a GET request. Before we used the URL [https://randomuser.me/api/](https://randomuser.me/api/) to request example user data from the [Random User API](https://randomuser.me/). If we click the link, we'll get one user returned to us as JSON. But what about if we want more than one user?

We could add some query parameters to request more users: [https://randomuser.me/api/?results=10](https://randomuser.me/api/?results=10)

Or request more users and specify that those users are Canadian: [https://randomuser.me/api/?results=10&nat=ca](https://randomuser.me/api/?results=10&nat=ca)

And additionally we could ask to only recieve name and picture information: [https://randomuser.me/api/?results=10&nat=ca&inc=name,picture](https://randomuser.me/api/?results=10&nat=ca&inc=name,picture)

Ultimately, what query parameters are valid and useful will depend entirely on the server we are communicating with. Be sure to check each server's documentation to understand how to send valid requests to an API.


