// Based on the example backend in CodeYourFuture's Decomposition Sprint 1 prep.
import express from "express";

const app = express();
const port = 3000;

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

function pickRandomQuote() {
  const index = Math.floor(Math.random() * quotes.length);
  return quotes[index];
}

app.get("/", (req, res) => {
  console.error("Received a request for a quote");
  const { quote, author } = pickRandomQuote();
  res.send(`"${quote}" -${author}`);
});

app.listen(port, "127.0.0.1", () => {
  console.error(`Quote server listening on port ${port}`);
});
