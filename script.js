// DOM Elements
const authBtn = document.getElementById("auth-btn");
const modal = document.getElementById("auth-modal");
const closeBtn = document.querySelector(".close");
const tabBtns = document.querySelectorAll(".tab-btn");
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const dashboard = document.getElementById("dashboard");
const closeDash = document.getElementById("close-dash");
const userName = document.getElementById("user-name");
const userPoints = document.getElementById("user-points");

// Open Modal
authBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

// Close Modal
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// Tab Switching
tabBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    tabBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const tab = btn.dataset.tab;
    loginForm.classList.toggle("active", tab === "login");
    signupForm.classList.toggle("active", tab === "signup");
  });
});

// Close modal on outside click
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
// Carousel logic
let slides = document.querySelectorAll(".slide");
let dotsContainer = document.querySelector(".carousel-dots");
let prevBtn = document.querySelector(".prev");
let nextBtn = document.querySelector(".next");
let index = 0;

// Create dots
slides.forEach((_, i) => {
  let dot = document.createElement("span");
  if (i === 0) dot.classList.add("active");
  dot.addEventListener("click", () => showSlide(i));
  dotsContainer.appendChild(dot);
});
let dots = document.querySelectorAll(".carousel-dots span");

function showSlide(i) {
  slides.forEach((slide, idx) => {
    slide.classList.remove("active");
    dots[idx].classList.remove("active");
  });
  slides[i].classList.add("active");
  dots[i].classList.add("active");
  index = i;
}

function nextSlide() {
  index = (index + 1) % slides.length;
  showSlide(index);
}

function prevSlide() {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
}

nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

// Auto slide every 5 sec
setInterval(nextSlide, 5000);


// Simple Login/Signup (demo)
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = loginForm.querySelector("input[type='email']").value;
  const name = email.split("@")[0];
  showDashboard(name);
  modal.style.display = "none";
});

signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = signupForm.querySelector("input[type='text']").value;
  showDashboard(name);
  modal.style.display = "none";
});

function showDashboard(name) {
  userName.textContent = name;
  userPoints.textContent = Math.floor(Math.random() * 200); // demo points
  dashboard.classList.remove("hidden");
}

closeDash.addEventListener("click", () => {
  dashboard.classList.add("hidden");
});

// Optional: Auto-add points on product click
document.querySelectorAll(".product-card").forEach(card => {
  card.querySelector("button").addEventListener("click", () => {
    const points = parseInt(card.dataset.points);
    if (!dashboard.classList.contains("hidden")) {
      let current = parseInt(userPoints.textContent);
      userPoints.textContent = current + points;
      alert(`+${points} pikë u shtuan!`);
    }
  });
});

// Hero primary CTA scroll to products (single-page fallback)
const heroPrimaryCtaLegacy = document.querySelector('.hero .btn-primary');
if (heroPrimaryCtaLegacy) {
  heroPrimaryCtaLegacy.addEventListener('click', () => {
    const products = document.getElementById('products');
    if (products) products.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, { once: true });
}

// Reward Redemption (demo)
document.querySelectorAll(".reward-card button").forEach(btn => {
  btn.addEventListener("click", () => {
    if (dashboard.classList.contains("hidden")) {
      alert("Ju lutemi hyni për të shkëmbyer shpërblimet.");
      return;
    }
    const cost = parseInt(btn.parentElement.dataset.cost);
    const current = parseInt(userPoints.textContent);
    if (current >= cost) {
      userPoints.textContent = current - cost;
      alert(`Shpërblimi u shkëmbye! -${cost} pikë`);
    } else {
      alert("Nuk keni pikë të mjaftueshme!");
    }
  });
});

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobile-menu');
const siteNav = document.getElementById('site-nav');
if (mobileMenuBtn && siteNav) {
  mobileMenuBtn.addEventListener('click', () => {
    siteNav.classList.toggle('open');
  });
}

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealEls.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('visible'));
}

// Lamp activation on scroll to About section
const lamp = document.querySelector('.lamp');
const aboutSection = document.getElementById('AboutUs');

if (lamp && aboutSection) {
  const lampObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Lamp enters viewport - turn it on
        lamp.classList.add('active');
      } else {
        // Lamp leaves viewport - turn it off
        lamp.classList.remove('active');
      }
    });
  }, { 
    threshold: 0.3,
    rootMargin: '-50px 0px -50px 0px'
  });
  
  lampObserver.observe(aboutSection);
}

// AI Recommendation System
const aiInputField = document.getElementById('ai-input-field');
const aiSendBtn = document.getElementById('ai-send-btn');
const userInputDisplay = document.getElementById('user-input-display');
const aiResponse = document.getElementById('ai-response');
const aiResponseText = document.getElementById('ai-response-text');
const aiRecommendations = document.getElementById('ai-recommendations');
const questionBtns = document.querySelectorAll('.question-btn');

// Product database for AI recommendations
const productDatabase = {
  'banjo': [
    { name: 'Armatura e Mençur e Banjos', description: 'Kontroll nga telefoni, sensorë të temperaturës', points: 30, category: 'Banjo' },
    { name: 'Pasqyra e Mençur e Banjos', description: 'Ndriçim LED, kontroll nga telefoni', points: 45, category: 'Banjo' },
    { name: 'Dushi i Mençur', description: 'Kontroll i temperaturës dhe presionit', points: 35, category: 'Banjo' }
  ],
  'ndriçim': [
    { name: 'Sistemi LED i Mençur', description: 'Kontroll nga telefoni, AI automatikë', points: 50, category: 'Ndriçim' },
    { name: 'Llambat LED të Mençura', description: 'Kontroll nga telefoni, kursim energjie', points: 25, category: 'Ndriçim' },
    { name: 'Strips LED të Mençur', description: 'Kontroll nga telefoni, ngjyra të ndryshueshme', points: 30, category: 'Ndriçim' }
  ],
  'siguri': [
    { name: 'Kamera e Sigurisë AI', description: 'Njohje e fytyrës, detektim lëvizjeje', points: 25, category: 'Siguri' },
    { name: 'Kyçi i Mençur i Shtëpisë', description: 'Njohje e fytyrës, kontroll nga telefoni', points: 55, category: 'Siguri' },
    { name: 'Sistemi i Alarmit i Mençur', description: 'Detektim automatik, lidhje me policinë', points: 40, category: 'Siguri' }
  ],
  'temperatura': [
    { name: 'Termostat i Mençur AI', description: 'Kontroll i temperaturës me AI', points: 40, category: 'Temperatura' },
    { name: 'Klima e Mençur', description: 'Kontroll nga telefoni, optimizim automatik', points: 60, category: 'Temperatura' },
    { name: 'Ngrohësi i Mençur', description: 'Kontroll nga telefoni, kursim energjie', points: 35, category: 'Temperatura' }
  ]
};

// AI response generation function
function generateAIResponse(userInput) {
  const input = userInput.toLowerCase();
  let recommendations = [];
  
  // Check for keywords and get recommendations
  if (input.includes('banjo') || input.includes('bathroom')) {
    recommendations = productDatabase.banjo;
  } else if (input.includes('ndriçim') || input.includes('lighting') || input.includes('llambat')) {
    recommendations = productDatabase.ndriçim;
  } else if (input.includes('siguri') || input.includes('security') || input.includes('kamera')) {
    recommendations = productDatabase.siguri;
  } else if (input.includes('temperatura') || input.includes('temperature') || input.includes('ngrohje')) {
    recommendations = productDatabase.temperatura;
  } else {
    // General recommendations
    recommendations = [
      ...productDatabase.banjo.slice(0, 1),
      ...productDatabase.ndriçim.slice(0, 1),
      ...productDatabase.siguri.slice(0, 1)
    ];
  }
  
  return {
    text: `Bazuar në kërkesën tuaj "${userInput}", ju rekomandoj këto produkte të përshtatshme:`,
    recommendations: recommendations
  };
}

// Display AI response
function displayAIResponse(userInput) {
  const response = generateAIResponse(userInput);
  
  aiResponseText.textContent = response.text;
  
  // Clear previous recommendations
  aiRecommendations.innerHTML = '';
  
  // Add new recommendations
  response.recommendations.forEach(product => {
    const recItem = document.createElement('div');
    recItem.className = 'recommendation-item';
    recItem.innerHTML = `
      <h4>${product.name}</h4>
      <p>${product.description}</p>
      <small>${product.points} pikë | ${product.category}</small>
    `;
    aiRecommendations.appendChild(recItem);
  });
  
  // Show AI response
  aiResponse.style.display = 'flex';
  
  // Scroll to response
  aiResponse.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Handle send button click
if (aiSendBtn) {
  aiSendBtn.addEventListener('click', () => {
    const userInput = aiInputField.value.trim();
    if (userInput) {
      userInputDisplay.textContent = userInput;
      displayAIResponse(userInput);
      aiInputField.value = '';
    }
  });
}

// Handle Enter key in input field
if (aiInputField) {
  aiInputField.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      const userInput = aiInputField.value.trim();
      if (userInput) {
        userInputDisplay.textContent = userInput;
        displayAIResponse(userInput);
        aiInputField.value = '';
      }
    }
  });
}

// Handle quick question buttons
questionBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const question = btn.dataset.question;
    userInputDisplay.textContent = question;
    displayAIResponse(question);
  });
});

// Parallax effect for hero images
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const y = window.scrollY;
  document.querySelectorAll('.slide img').forEach(img => {
    img.style.transform = `translateY(${y * 0.1}px) scale(1.05)`;
  });
});

// Update hero CTA to go to products page if exists
const heroPrimaryCta = document.querySelector('.hero .btn-primary');
if (heroPrimaryCta) {
  heroPrimaryCta.addEventListener('click', () => {
    const productsPage = 'products.html';
    // If we're on single-page, fallback to section scroll
    fetch(productsPage, { method: 'HEAD' }).then(() => {
      window.location.href = productsPage;
    }).catch(() => {
      const products = document.getElementById('products');
      if (products) products.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, { once: true });
}