# Exercise 6 – Getting a new quote without refreshing the page

In Exercise 3, refreshing the browser sometimes gave me the same quote twice. That made me wonder how someone clicking **New quote** would know the button had worked.

When the page opens, `showQuote()` uses `fetch()` to ask the server for a quote. It reads the JSON and puts the quote and the author's name into separate parts of the page. All the quotes live on the server.

Clicking the button calls the same function again. This time it sends the current quote in a query parameter called `exclude`. The server leaves that quote out when it picks the next one. With the two starting quotes, the button switches between them.

## How I checked it

I clicked **New quote** three times at desktop width and three times at phone width. The quote and author changed on every click. I left enough room for the longer quote so the button stayed in the same place.

## Running it locally

1. From the `backend` folder, run `npm ci` if the dependencies aren't installed yet, then `npm start`.
2. Open `frontend/index.html` with Live Server in VS Code.
3. Click **New quote**. If the server is offline, start it and click **Try again**.

The page and the API use different ports, so the browser treats them as different origins. The server sets the `Access-Control-Allow-Origin` header on the public quote response so the page can read it.
