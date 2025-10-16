const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const newQuoteBtn = document.getElementById("newQuoteBtn");
const copyBtn = document.getElementById("copyBtn");

let currentQuote = null;

const fallbackQuotes = [
  {
    body: "Be yourself; everyone else is already taken.",
    author: "Oscar Wilde",
  },
  { body: "The purpose of our lives is to be happy.", author: "Dalai Lama" },
  {
    body: "Life is what happens when you're busy making other plans.",
    author: "John Lennon",
  },
  { body: "Turn your wounds into wisdom.", author: "Oprah Winfrey" },
  {
    body: "In the middle of difficulty lies opportunity.",
    author: "Albert Einstein",
  },
];

function changeBackground() {
  const colors = [
    "#f6d365,#fda085",
    "#a1c4fd,#c2e9fb",
    "#f093fb,#f5576c",
    "#43e97b,#38f9d7",
    "#fa709a,#fee140",
  ];
  const random = colors[Math.floor(Math.random() * colors.length)];
  document.body.style.background = `linear-gradient(135deg, ${random})`;
}

async function getQuote() {
  quoteText.textContent = "Loading...";
  quoteAuthor.textContent = "";
  changeBackground();
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000); 
    const res = await fetch("https://favqs.com/api/qotd", {
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    const data = await res.json();
    currentQuote = data.quote;
    showQuote();
  } catch (error) {
    console.error(error);
    showFallbackQuote();
  }
}

function showQuote() {
  if (!currentQuote) return;
  quoteText.textContent = `"${currentQuote.body}"`;
  quoteAuthor.textContent = currentQuote.author
    ? `— ${currentQuote.author}`
    : "— Unknown";
}

function showFallbackQuote() {
  const random =
    fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
  currentQuote = random;
  quoteText.textContent = `"${random.body}"`;
  quoteAuthor.textContent = random.author;
}

copyBtn.addEventListener("click", () => {
  if (!currentQuote) return;
  const text = `"${currentQuote.body}" — ${currentQuote.author}`;
  navigator.clipboard.writeText(text);
  alert("📋 Quote copied!");
});

newQuoteBtn.addEventListener("click", getQuote);

getQuote();
