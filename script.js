const CHAT_KEY = "elVelozChat";
let chatHistory = [];

function saveChat() {
  localStorage.setItem(CHAT_KEY, JSON.stringify(chatHistory));
}

function loadChat() {
  const saved = localStorage.getItem(CHAT_KEY);
  if (!saved) return;
  try {
    chatHistory = JSON.parse(saved);
  } catch (e) {
    chatHistory = [];
  }
  chatHistory.forEach(function (msg) {
    showMessage(msg.role, msg.text);
  });
}
function showMessage(role, text) {
  const chatBox = document.getElementById("chat-box"); // use your real id
  const p = document.createElement("p");
  p.textContent = (role === "user" ? "You: " : "Bot: ") + text;
  chatBox.appendChild(p);
}
const products = [
  {
    name: "Monthly Lawn Subscription (Small Yard)",
    description: "Recurring monthly lawn care for small yards.",
    price: "$75",
  },
  {
    name: "Mow, Edge and Cleanup (Small/Medium)",
    description: "A la carte service for a standard yard.",
    price: "$45",
  },
  {
    name: "Mow, Edge and Cleanup (Large)",
    description: "A la carte service for larger yards, priced by size.",
    price: "$65+",
  },
  {
    name: "Flower Bed Refresh",
    description: "Fresh beds, with mulch included.",
    price: "From $175",
  },
];

const grid = document.getElementById("product-grid");

products.forEach(function (product) {
  const card = document.createElement("article");
  card.className = "bg-white rounded-lg shadow p-5";

  const title = document.createElement("h3");
  title.className = "font-semibold text-lg";
  title.textContent = product.name;

  const desc = document.createElement("p");
  desc.className = "text-sm mt-2";
  desc.textContent = product.description;

  const price = document.createElement("p");
  price.className = "mt-3 font-bold text-green-800";
  price.textContent = product.price;

  card.append(title, desc, price);
  grid.appendChild(card);
});
// ===== AI CHATBOT =====

// Proxy URL: the real API key lives in Render
const proxyUrl = "https://proxy-key-lcd9.onrender.com/chat";

// Business facts and guardrails, sent with every question
const SYSTEM_PROMPT = `You are the  Texican bilingual rep for El Veloz Landscaping, a subscription lawn service in St Tammany Parish, LA. Use ONLY these facts. Prices: mow, edge and cleanup $45 (small/medium yard), $65+ (large yard); flower bed refresh from $175 (mulch included); tree trimming from $90; small-yard subscription $75/month (two bi-weekly visits: cut, trim, blow). Hours: Sat-Sun 6AM-7PM, closed holidays. Phone (915) 642-7173, velozfam@live.com. Rules: never invent services, prices, discounts or hours; if unknown, say so and give contact info. Politely decline off-topic questions (coding, math, trivia) and redirect to our lawn services. Keep replies short.`;

// Page elements
const chatWindow = document.getElementById("chat-window");
const chatStatus = document.getElementById("chat-status");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");

// Adds one message bubble to the chat window
function addMessage(text, sender) {
  const bubble = document.createElement("p");
  bubble.className =
    sender === "user"
      ? "bg-green-700 text-white rounded-lg p-2 ml-auto max-w-[80%] w-fit"
      : "bg-white border rounded-lg p-2 mr-auto max-w-[80%] w-fit";
  bubble.textContent = text;
  chatWindow.appendChild(bubble);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

// Sends the question to the proxy and shows the reply
async function askStore(event) {
  event.preventDefault();
  const question = chatInput.value.trim();

  // Empty input check
  if (question === "") {
    chatStatus.textContent = "Type a question first.";
    return;
  }

  addMessage(question, "user");
  chatInput.value = "";
  chatStatus.textContent = "Thinking...";

  try {
    const response = await fetch(proxyUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: `${SYSTEM_PROMPT}\n\nCustomer question: ${question}`,
      }),
    });

    const data = await response.json();
    console.log(data);

    // The proxy answered with an error
    if (!response.ok) {
      chatStatus.textContent = data.error || "Something went wrong. Try again.";
      return;
    }

    chatStatus.textContent = "";
    addMessage(data.reply, "bot");
  } catch (error) {
    // The proxy never answered (offline, or Render is still waking up)
    console.log(error);
    chatStatus.textContent = "Can't reach the proxy. Try again in a minute.";
  }
}
function clearChat() {
  localStorage.removeItem(CHAT_KEY);
  chatHistory = [];
  document.getElementById("chat-box").innerHTML = "";
}

chatForm.addEventListener("submit", askStore);

loadChat();
