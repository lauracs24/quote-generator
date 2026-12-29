// Based on the example backend in CodeYourFuture's Decomposition Sprint 1 prep.
import express from "express";

const app = express();
const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || "127.0.0.1";

const quotes = [
  {
    quote: "Either write something worth reading or do something worth writing.",
    author: "Benjamin Franklin",
  },
  {
    quote: "I should have been more kind.",
    author: "Clive James",
  },
];

function pickRandomQuote(previousQuote) {
  const choices = quotes.filter((item) => item.quote !== previousQuote);
  const index = Math.floor(Math.random() * choices.length);
  return choices[index];
}

app.get("/", (req, res) => {
  console.error("Received a request for a quote");
  // The frontend runs on a different port, so allow it to read this public response.
  res.set("Access-Control-Allow-Origin", "*");
  res.json(pickRandomQuote(req.query.exclude));
});

// curl --data sends a form content type even when the body contains JSON.
const readQuote = express.json({
  type: ["application/json", "application/x-www-form-urlencoded", "text/plain"],
});

app.post("/", readQuote, (req, res) => {
  const { quote, author } = req.body ?? {};
  if (typeof quote !== "string" || typeof author !== "string") {
    return res.status(400).send("The quote and author must both be strings.");
  }
  if (!quote.trim() || !author.trim()) {
    return res.status(400).send("Please enter both a quote and an author.");
  }

  quotes.push({ quote, author });
  res.send("ok");
});

app.use((error, req, res, next) => {
  if (error.type === "entity.parse.failed") {
    return res.status(400).send("Please send valid JSON.");
  }
  next(error);
});

app.listen(port, host, () => {
  console.error(`Quote server listening on port ${port}`);
});
