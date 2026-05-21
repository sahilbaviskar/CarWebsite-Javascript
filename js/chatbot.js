/* =====================================================
   Travilia Chatbot (JS-only with Groq / Demo fallback)
   ===================================================== */

/* --------------------
   Chat configuration
-------------------- */
const CHAT_CONFIG = {
  apiUrl: "https://api.groq.com/openai/v1/chat/completions",
  apiKey: "", // leave empty for demo mode
  model: "meta-llama/llama-4-scout-17b-16e-instruct",
  maxTokens: 256,
  temperature: 0.7,
};

/* --------------------
   Simulator (Demo mode)
-------------------- */
const simulateAiResponse = async (message) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`🤖 Demo response for: "${message}"`);
    }, 800);
  });
};

/* --------------------
   Decide live vs demo
-------------------- */
const shouldUseLiveAi = () => {
  return Boolean(CHAT_CONFIG.apiKey && CHAT_CONFIG.apiKey.startsWith("gsk_"));
};

/* --------------------
   Get AI response
-------------------- */
const getAiResponse = async (message) => {
  if (!shouldUseLiveAi()) {
    return simulateAiResponse(message);
  }

  try {
    const response = await fetch(CHAT_CONFIG.apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${CHAT_CONFIG.apiKey}`,
      },
      body: JSON.stringify({
        model: CHAT_CONFIG.model,
        max_tokens: CHAT_CONFIG.maxTokens,
        temperature: CHAT_CONFIG.temperature,
        messages: [
          {
            role: "system",
            content:
              "You are Travilia, a friendly and concise car marketplace assistant.",
          },
          { role: "user", content: message },
        ],
      }),
    });

    if (!response.ok) {
      console.error("Groq error:", response.status);
      return simulateAiResponse(message);
    }

    const data = await response.json();
    console.log("Groq response:", data);

    return (
      data?.choices?.[0]?.message?.content?.trim() ||
      simulateAiResponse(message)
    );
  } catch (err) {
    console.error("Groq request failed:", err);
    return simulateAiResponse(message);
  }
};

/* --------------------
   UI logic
-------------------- */
document.addEventListener("DOMContentLoaded", () => {
  const chatBtn = document.getElementById("chatbot-btn");
  const chatBox = document.getElementById("chatbot");
  const chatClose = document.getElementById("chatbot-close");
  const chatMessages = document.getElementById("chatbot-messages");
  const chatInput = document.getElementById("chatInput");
  const chatSend = document.getElementById("chatSend");

  if (!chatBtn || !chatBox) {
    console.error("Chatbot HTML elements not found");
    return;
  }

  let isBusy = false;
  let welcomeShown = false;

  const addMessage = (text, sender) => {
    const msg = document.createElement("div");

    if (sender === "user") {
      msg.className =
        "ml-auto bg-blue-600 text-white p-2 rounded-lg max-w-[80%]";
      msg.textContent = text;
    } else {
      msg.className =
        "mr-auto bg-white p-3 rounded-lg max-w-[80%] text-gray-800 text-sm leading-relaxed";
      msg.innerHTML = formatBotMessage(text);
    }

    chatMessages.appendChild(msg);
    chatMessages.scrollTo({
      top: chatMessages.scrollHeight,
      behavior: "smooth",
    });
  };

  const formatBotMessage = (text) => {
    if (!text) return "";

    // Basic escape
    let html = text.replace(/</g, "&lt;").replace(/>/g, "&gt;");

    // Section titles (lines ending with :)
    html = html.replace(
      /^(.+?):$/gm,
      `<div class="mt-3 mb-1 font-semibold text-blue-600">$1</div>`,
    );

    // Bold (**text**)
    html = html.replace(
      /\*\*(.*?)\*\*/g,
      `<span class="font-semibold">$1</span>`,
    );

    // Bullet points (• item)
    html = html.replace(
      /^[•\-]\s*(.+)$/gm,
      `<div class="flex gap-2 bg-gray-50 px-3 py-2 rounded-md my-1">
      <span class="text-blue-600">•</span>
      <span>$1</span>
    </div>`,
    );

    // USD prices highlight
    html = html.replace(
      /\$([\d,]+)\s*-\s*\$([\d,]+)/g,
      `<span class="font-medium text-green-600">$$$1 – $$$2</span>`,
    );

    // Single prices
    html = html.replace(
      /\$([\d,]+)/g,
      `<span class="font-medium text-green-600">$$$1</span>`,
    );

    // Line breaks
    html = html.replace(/\n+/g, "<br>");

    return html;
  };

  const showWelcome = () => {
    if (welcomeShown) return;
    addMessage(
      "👋 Hi! I’m Travilia.\nAsk me about car prices, EVs, or brands.",
      "bot",
    );
    welcomeShown = true;
  };

  chatBtn.addEventListener("click", () => {
    chatBox.classList.toggle("hidden");
    if (!chatBox.classList.contains("hidden")) showWelcome();
  });

  chatClose.addEventListener("click", () => {
    chatBox.classList.add("hidden");
  });

  const sendMessage = async () => {
    if (isBusy) return;
    const text = chatInput.value.trim();
    if (!text) return;

    addMessage(text, "user");
    chatInput.value = "";
    addMessage("Typing...", "bot");

    isBusy = true;

    try {
      const reply = await getAiResponse(text);
      chatMessages.lastChild.remove();
      addMessage(reply, "bot");
    } catch {
      chatMessages.lastChild.remove();
      addMessage("Something went wrong.", "bot");
    } finally {
      isBusy = false;
    }
  };

  chatSend.addEventListener("click", sendMessage);
  chatInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendMessage();
  });
});
