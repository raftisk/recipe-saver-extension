import { isSessionValid, login, logout, getSession } from "./auth.js";

const loginView = document.getElementById("login-view");
const signedInView = document.getElementById("signed-in-view");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const loginBtn = document.getElementById("login-btn");
const loginError = document.getElementById("login-error");
const userEmailLabel = document.getElementById("user-email-label");
const signOutLink = document.getElementById("sign-out-link");

async function showSignedIn() {
  const session = await getSession();
  userEmailLabel.textContent = session?.email || "";
  loginView.classList.add("hidden");
  signedInView.classList.remove("hidden");
}

function showLogin(errorMsg = "") {
  signedInView.classList.add("hidden");
  loginView.classList.remove("hidden");
  loginError.textContent = errorMsg;
  passwordInput.value = "";
}

async function init() {
  if (await isSessionValid()) {
    showSignedIn();
  } else {
    showLogin();
  }
}

loginBtn.addEventListener("click", async () => {
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  if (!email || !password) {
    loginError.textContent = "Email and password are required.";
    return;
  }
  loginBtn.disabled = true;
  loginBtn.textContent = "Signing in…";
  loginError.textContent = "";
  try {
    await login(email, password);
    showSignedIn();
  } catch (err) {
    showLogin(err.message || "Sign-in failed.");
  } finally {
    loginBtn.disabled = false;
    loginBtn.textContent = "Sign in";
  }
});

signOutLink.addEventListener("click", async () => {
  await logout();
  showLogin();
});

init();
