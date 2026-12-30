const billingSwitch = document.getElementById("billing-switch");
const labelMonthly = document.getElementById("label-monthly");
const labelYearly = document.getElementById("label-yearly");
const currencySelect = document.getElementById("currency-select");
const priceAmounts = document.querySelectorAll(".price-amount");
const currencySymbols = document.querySelectorAll(".currency");
const billingNotes = document.querySelectorAll(".billing-note");

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

const faqItems = document.querySelectorAll(".faq-item");

const planModal = document.getElementById("plan-modal");
const modalClose = document.getElementById("modal-close");
const modalTitle = document.getElementById("modal-title");
const modalSummary = document.getElementById("modal-summary");
const signupForm = document.getElementById("signup-form");
const userEmail = document.getElementById("user-email");
const ctaButtons = document.querySelectorAll(".cta-btn[data-plan]");
const toast = document.getElementById("toast");

const CURRENCIES = {
  USD: { symbol: "$", rate: 1 },
  INR: { symbol: "₹", rate: 84 },
  EUR: { symbol: "€", rate: 0.92 },
};

let isYearly = false;
let currentCurrency = "USD";
let selectedPlan = "Pro";
let toastTimer = null;

function formatAmount(usdAmount) {
  const { rate } = CURRENCIES[currentCurrency];
  return Math.round(usdAmount * rate).toLocaleString();
}

function updatePrices() {
  const { symbol } = CURRENCIES[currentCurrency];

  currencySymbols.forEach((el) => {
    el.textContent = symbol;
  });

  priceAmounts.forEach((el) => {
    const baseMonthly = Number(el.dataset.monthly);
    const baseYearly = Number(el.dataset.yearly);
    const activeUsd = isYearly ? baseYearly : baseMonthly;

    el.classList.add("is-updating");
    window.setTimeout(() => {
      el.textContent = formatAmount(activeUsd);
      el.classList.remove("is-updating");
    }, 120);
  });

  billingNotes.forEach((el, idx) => {
    const amountEl = priceAmounts[idx];
    const baseMonthly = Number(amountEl.dataset.monthly);
    const baseYearly = Number(amountEl.dataset.yearly);

    if (isYearly) {
      const yearlyTotal = formatAmount(baseYearly * 12);
      const savings = formatAmount((baseMonthly - baseYearly) * 12);
      el.textContent = `Billed ${symbol}${yearlyTotal} yearly (save ${symbol}${savings})`;
    } else {
      el.textContent = "Billed monthly";
    }
  });
}

function setBillingCycle(yearly) {
  isYearly = yearly;
  billingSwitch.setAttribute("aria-checked", String(isYearly));
  labelMonthly.classList.toggle("is-active", !isYearly);
  labelYearly.classList.toggle("is-active", isYearly);
  updatePrices();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2800);
}

/* Billing toggle events */
billingSwitch.addEventListener("click", () => setBillingCycle(!isYearly));
labelMonthly.addEventListener("click", () => {
  if (isYearly) setBillingCycle(false);
});
labelYearly.addEventListener("click", () => {
  if (!isYearly) setBillingCycle(true);
});

/* Currency selector */
currencySelect.addEventListener("change", (e) => {
  currentCurrency = e.target.value;
  updatePrices();
  showToast(`Prices updated to ${currentCurrency}`);
});

/* Theme toggle with localStorage persistence */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeIcon.textContent = theme === "dark" ? "☀" : "☾";
  localStorage.setItem("cloudflow-theme", theme);
}

const savedTheme = localStorage.getItem("cloudflow-theme");
if (savedTheme === "dark") {
  applyTheme("dark");
}

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  applyTheme(isDark ? "light" : "dark");
});

/* Mobile menu */
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

/* FAQ accordion */
faqItems.forEach((item) => {
  const btn = item.querySelector(".faq-question");
  const answer = item.querySelector(".faq-answer");

  btn.addEventListener("click", () => {
    const isOpen = item.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", String(isOpen));
    answer.style.maxHeight = isOpen ? `${answer.scrollHeight}px` : "0px";
  });
});

/* Modal open / close / submit */
function openModal(planName, priceText, cycleText) {
  selectedPlan = planName;
  modalTitle.textContent = `Start your ${planName} plan`;
  modalSummary.textContent = `${priceText} · ${cycleText}`;
  planModal.hidden = false;
  userEmail.focus();
}

function closeModal() {
  planModal.hidden = true;
}

ctaButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".pricing-card");
    const plan = btn.dataset.plan;
    const symbol = card.querySelector(".currency").textContent;
    const amount = card.querySelector(".price-amount").textContent;
    const cycleText = isYearly ? "Billed yearly" : "Billed monthly";
    openModal(plan, `${symbol}${amount}/mo`, cycleText);
  });
});

modalClose.addEventListener("click", closeModal);

planModal.addEventListener("click", (e) => {
  if (e.target === planModal) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !planModal.hidden) closeModal();
});

signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = userEmail.value.trim();
  if (!email) return;
  closeModal();
  signupForm.reset();
  showToast(`Welcome! ${selectedPlan} trial sent to ${email}`);
});
