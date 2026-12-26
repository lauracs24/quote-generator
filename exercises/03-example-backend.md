# Exercise 3 – Running the quote server

The first time the page loaded, it showed the Clive James quote. The same quote came up on the first refresh. What told me the refresh had worked was a new line in the server log.

## What appeared in the terminal

When Node started the server, it printed `Quote server listening on port 3000` once. Then `Received a request for a quote` appeared five times, once for the first visit and once for each of the four refreshes.

Both messages went to `stderr` because the code uses `console.error()`. In this example they just show when the server started and when it received a request.

## Why the quote can repeat

Each time I refresh the page, the browser sends a `GET` request for `/` to port 3000 on my computer. Express runs the function for that route. It logs the request, picks a quote at random and sends the quote and author back to the browser with `res.send()`.

The server picks from the same two quotes each time, so it can pick the same one twice in a row. The second refresh brought up Benjamin Franklin's quote.

## How to run it again

From the project folder, run these commands with Node.js installed.

```sh
cd backend
npm ci
npm start
```

Open [the local quote server](http://127.0.0.1:3000/) and refresh the page a few times. Watch the terminal for a new line each time. Press Ctrl+C to stop the server.

Based on the [CodeYourFuture example backend](https://sdc.codeyourfuture.io/decomposition/sprints/1/prep/#example-backend).
