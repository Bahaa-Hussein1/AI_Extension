console.log("🚀 AI Extension Running");

let activeInput = null;
let suggestionBox = null;
let currentSuggestion = "";

/* =========================
   CREATE UI BOX
========================= */
function createBox() {
  suggestionBox = document.createElement("div");

  suggestionBox.style.position = "fixed";
  suggestionBox.style.bottom = "20px";
  suggestionBox.style.right = "20px";

  suggestionBox.style.background = "#0d0d0d";
  suggestionBox.style.color = "#00ff88";
  suggestionBox.style.border = "1px solid #00ff88";

  suggestionBox.style.padding = "12px 14px";
  suggestionBox.style.fontSize = "15px";
  suggestionBox.style.fontWeight = "bold";

  suggestionBox.style.zIndex = "999999999";
  suggestionBox.style.borderRadius = "10px";

  suggestionBox.style.boxShadow = "0 0 15px rgba(0,255,136,0.6)";
  suggestionBox.style.fontFamily = "Arial, sans-serif";

  document.body.appendChild(suggestionBox);
}

/* =========================
   AI FUNCTION (SAFE MOCK)
========================= */
async function getSuggestion(text) {
  if (!text) return "";

  try {
    // 🔒 SAFE VERSION (no API key, no external calls)
    // replace later with backend call
    return text + "...";
  } catch (err) {
    console.error("AI ERROR:", err);
    return "";
  }
}

/* =========================
   INPUT LISTENER
========================= */
document.addEventListener("input", async (e) => {
  const el = e.target;

  if (!el || (el.tagName !== "INPUT" && el.tagName !== "TEXTAREA")) return;

  activeInput = el;

  currentSuggestion = await getSuggestion(el.value);

  if (!suggestionBox) createBox();

  suggestionBox.innerText = "💡 " + currentSuggestion;
});

/* =========================
   FOCUS
========================= */
document.addEventListener("focusin", (e) => {
  const el = e.target;

  if (!el || (el.tagName !== "INPUT" && el.tagName !== "TEXTAREA")) return;

  activeInput = el;

  if (!suggestionBox) createBox();
});

/* =========================
   TAB TO ACCEPT
========================= */
document.addEventListener("keydown", (e) => {
  if (e.key === "Tab") {
    if (!activeInput || !currentSuggestion) return;

    e.preventDefault();

    activeInput.value = currentSuggestion;

    activeInput.dispatchEvent(new Event("input"));
  }
});