const sendBtn = document.getElementById("sendBtn");
const input = document.getElementById("userInput");
const output = document.getElementById("chatOutput");

// Send quick suggestion
function sendQuick(text) {
  input.value = text;
  sendMessage();
}

// Voice recognition
const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
recognition.continuous = false;
recognition.interimResults = false;
recognition.lang = "en-US";

// Optional: trigger voice input on double-click
input.addEventListener("dblclick", () => {
  recognition.start();
});

recognition.onresult = (event) => {
  input.value = event.results[0][0].transcript;
  sendMessage();
};

recognition.onerror = (event) => {
  console.error("Voice recognition error:", event.error);
};

// Text-to-speech
function speak(text) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  speechSynthesis.speak(utterance);
}

// Send message to backend
async function sendMessage() {
  const message = input.value.trim();
  if (!message) return;

  output.innerText += `\nYou: ${message}`;
  input.value = "";

  try {
    const res = await fetch("/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });

    const data = await res.json();
    const reply = data.reply || "No response received.";
    output.innerText += `\nAI: ${reply}`;
    speak(reply);
  } catch (error) {
    console.error("Error sending message:", error);
    output.innerText += `\nError: ${error.message}`;
  }
}
