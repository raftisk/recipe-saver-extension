const DEFAULT_URL = "http://localhost:8000";

const input = document.getElementById("api-url");
const saveBtn = document.getElementById("save-btn");
const status = document.getElementById("status");

chrome.storage.local.get("apiBaseUrl", ({ apiBaseUrl }) => {
  input.value = apiBaseUrl || DEFAULT_URL;
});

saveBtn.addEventListener("click", () => {
  const url = input.value.trim() || DEFAULT_URL;
  chrome.storage.local.set({ apiBaseUrl: url }, () => {
    status.textContent = "Saved.";
    setTimeout(() => { status.textContent = ""; }, 2000);
  });
});
