// script.js

document.addEventListener("DOMContentLoaded", () => {
  const loginSection = document.getElementById("login");
  const signupSection = document.getElementById("signup");
  const showLoginBtn = document.getElementById("showLogin");
  const showSignupBtn = document.getElementById("showSignup");

  if (showLoginBtn && showSignupBtn && loginSection && signupSection) {
    showLoginBtn.addEventListener("click", () => {
      loginSection.style.display = "block";
      signupSection.style.display = "none";
    });

    showSignupBtn.addEventListener("click", () => {
      loginSection.style.display = "none";
      signupSection.style.display = "block";
    });
  }

  window.togglePassword = function (inputId, toggleIcon) {
    const input = document.getElementById(inputId);
    if (!input) return;

    const svgEyeOpen = `
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M12 5C7 5 2.73 8.11 1 12c1.73 3.89 6 7 11 7s9.27-3.11 11-7c-1.73-3.89-6-7-11-7Zm0 12a5 5 0 1 1 0-10 5 5 0 0 1 0 10Z" fill="currentColor"/>
        <circle cx="12" cy="12" r="3" fill="#fff"/>
      </svg>`;

    const svgEyeClosed = `
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M2 5.27 3.28 4 20 20.72 18.73 22l-2.54-2.54A12.49 12.49 0 0 1 12 19C7 19 2.73 15.89 1 12a13.88 13.88 0 0 1 4.41-5.27L2 5.27Zm7.11 7.11a2.99 2.99 0 0 0 4.51 1.1l-1.5-1.5a1.5 1.5 0 0 1-1.51-1.51l-1.5-1.5a2.99 2.99 0 0 0 0 3.41ZM12 7c5 0 9.27 3.11 11 7-.64 1.43-1.67 2.76-2.98 3.86L18.2 16.04c1.13-.78 2.03-1.76 2.64-2.79C19.18 10.53 15.82 8 12 8c-.49 0-.97.03-1.44.1L8.92 6.46C9.93 6.16 10.95 6 12 6Z" fill="currentColor"/>
      </svg>`;

    const isCurrentlyPassword = input.type === "password";
    input.type = isCurrentlyPassword ? "text" : "password";
    toggleIcon.innerHTML = isCurrentlyPassword ? svgEyeClosed : svgEyeOpen;
    toggleIcon.setAttribute("aria-pressed", String(isCurrentlyPassword));
  };

  // ===================== SIGNUP =====================
  const signupBtn = document.getElementById("signup-btn");
  if (signupBtn) {
    signupBtn.addEventListener("click", signupHandler);

    // Handle enter key
    const signupForm = document.getElementById("signup-form") || document;
    signupForm.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        signupHandler();
      }
    });
  }

  function signupHandler() {
    const username = document.getElementById("signup-username").value.trim();
    const email = document.getElementById("signup-email").value.trim();
    const password = document.getElementById("signup-password").value;
    const confirmPassword = document.getElementById("signup-confirm-password").value;
    const agreeTerms = document.getElementById("agree-terms")?.checked;
    const agreePrivacy = document.getElementById("agree-privacy")?.checked;
    const agreeFeedback = document.getElementById("agree-feedback")?.checked;

    if (!username || !email || !password || !confirmPassword) {
      alert("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    if (!agreeTerms || !agreePrivacy || !agreeFeedback) {
      alert("Please agree to all required checkboxes.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("musicPlayerUsers") || "[]");
    const emailExists = users.some(u => u.email === email);
    if (emailExists) {
      alert("Email already registered. Please login.");
      return;
    }

    users.push({ username, email, password });
    localStorage.setItem("musicPlayerUsers", JSON.stringify(users));
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("loggedInUser", username);
    alert("Signup successful! Redirecting to Home...");
    window.location.href = "index.html";
  }

  // ===================== LOGIN =====================
  const loginBtn = document.getElementById("login-btn");
  if (loginBtn) {
    loginBtn.addEventListener("click", loginHandler);

    // Handle enter key
    const loginForm = document.getElementById("login-form") || document;
    loginForm.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        loginHandler();
      }
    });
  }

  function loginHandler() {
    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;
    const rememberMe = document.getElementById("remember-me")?.checked;

    const users = JSON.parse(localStorage.getItem("musicPlayerUsers") || "[]");
    const foundUser = users.find(u => u.email === email && u.password === password);

    if (!foundUser) {
      alert("Invalid email or password.");
      return;
    }

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("loggedInUser", foundUser.username);
    if (rememberMe) {
      localStorage.setItem("rememberMe", "true");
    } else {
      localStorage.removeItem("rememberMe");
    }

    alert(`Welcome back, ${foundUser.username}! Redirecting to Home...`);
    window.location.href = "index.html";
  }

  if (localStorage.getItem("rememberMe") === "true") {
    localStorage.setItem("isLoggedIn", "true");
  }

  const welcomeUser = document.getElementById("welcome-user");
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const loggedInUsername = localStorage.getItem("loggedInUser");

  if (welcomeUser && isLoggedIn === "true" && loggedInUsername) {
    welcomeUser.textContent = `🎉 Welcome, ${loggedInUsername}!`;
  }

  const isProtectedPage = !window.location.pathname.includes("login.html") && !window.location.pathname.includes("signup.html");
  if (isProtectedPage && isLoggedIn !== "true") {
    window.location.href = "login.html";
  }

  const logoutBtn = document.querySelector(".logout");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("loggedInUser");
      localStorage.removeItem("rememberMe");
      alert("You have been logged out.");
      window.location.href = "login.html";
    });
  }

  const loginLink = document.getElementById("login-link");
  const signupLink = document.getElementById("signup-link");
  const logoutButton = document.getElementById("logout-btn");

  if (isLoggedIn === "true") {
    if (loginLink) loginLink.style.display = "none";
    if (signupLink) signupLink.style.display = "none";
    if (logoutButton) logoutButton.style.display = "inline-block";
  } else {
    if (loginLink) loginLink.style.display = "inline-block";
    if (signupLink) signupLink.style.display = "inline-block";
    if (logoutButton) logoutButton.style.display = "none";
  }

  document.addEventListener("keydown", (event) => {
    if (event.code === "Space" && event.target.tagName !== "INPUT" && event.target.tagName !== "TEXTAREA") {
      event.preventDefault();

      const audio = document.getElementById("audio-player");
      const togglePlayBtn = document.getElementById("toggle-play-btn");

      if (audio && togglePlayBtn) {
        if (audio.paused) {
          audio.play();
          togglePlayBtn.textContent = "⏸️ Pause";
        } else {
          audio.pause();
          togglePlayBtn.textContent = "▶️ Play";
        }
      }
    }
  });

  
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
      e.preventDefault();
      alert("🎉 Your message has been sent!");
      this.reset();
    });
  }
});
