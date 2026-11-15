const cards = [...document.querySelectorAll(".gallery-item")];
const copyButton = document.getElementById("copyCss");
const snippet = document.getElementById("cssSnippet");
const toast = document.getElementById("toast");

cards.forEach((card) => {
  card.addEventListener("click", () => {
    const wasActive = card.classList.contains("is-active");
    cards.forEach((item) => item.classList.remove("is-active"));
    if (!wasActive) card.classList.add("is-active");
  });
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1600);
}

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(snippet.textContent);
    showToast("CSS copied");
  } catch {
    showToast("Clipboard unavailable — select the code to copy");
  }
});
