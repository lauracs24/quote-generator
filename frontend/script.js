const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);
const api = isLocal
  ? "http://127.0.0.1:3000/"
  : "https://crbkoh4vahdoygcgph3ybx4j.trainees.hosting.cyf.academy/";

const quote = document.querySelector("#quote");
const author = document.querySelector("#author");
const nextButton = document.querySelector("#next");
const copyButton = document.querySelector("#copy");
const message = document.querySelector("#status");

async function showQuote() {
  nextButton.disabled = true;
  copyButton.disabled = true;
  message.textContent = "Loading…";

  const url = new URL(api);
  if (quote.textContent) {
    url.searchParams.set("exclude", quote.textContent);
  }

  try {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) {
      throw new Error("Could not load a quote");
    }
    const data = await response.json();
    quote.textContent = data.quote;
    author.textContent = data.author;
    message.textContent = "";
    nextButton.querySelector("span").textContent = "New quote";
  } catch {
    message.textContent = "Couldn’t load a quote. Check that the server is running.";
    nextButton.querySelector("span").textContent = "Try again";
  } finally {
    nextButton.disabled = false;
    copyButton.disabled = !quote.textContent;
  }
}

async function copyQuote() {
  try {
    await navigator.clipboard.writeText(`“${quote.textContent}” — ${author.textContent}`);
    message.textContent = "Quote copied.";
  } catch {
    message.textContent = "Select the quote to copy it manually.";
  }
}

nextButton.addEventListener("click", showQuote);
copyButton.addEventListener("click", copyQuote);
showQuote();
