# Exercise 5 – Adding a quote to the server

In Exercise 4, the quote and the author's name came back as one line of text. If I wanted to put the author in bold, how would I know where the quote ended? Splitting the line at a dash could go wrong if the quote itself contained a dash.

Now `GET /` returns a JSON object with separate `quote` and `author` fields. The frontend can use each field directly.

## How I checked it

With the [server](../backend/server.js) running, I sent a quote from PowerShell.

```powershell
curl.exe -X POST --data '{"author": "Ibrahim", "quote": "Hello"}' http://127.0.0.1:3000/
```

The server replied `ok`. To check that it had actually saved the quote, I asked for a random one again.

```powershell
curl.exe http://127.0.0.1:3000/
```

I got Ibrahim's quote back as JSON.

```json
{"quote":"Hello","author":"Ibrahim"}
```

The two original quotes also came back on other requests. The server adds each new quote to the same array it picks from, so there's no guarantee the newest one will come up first. Restarting the server resets the array to the two original quotes.

I also tried sending just `{"author":"Ibrahim"}`. The server returned `400 Bad Request` because the quote was missing. That stops an incomplete entry from turning up later when someone asks for a quote.
