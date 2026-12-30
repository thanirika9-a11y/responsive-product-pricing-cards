# CloudFlow — Responsive Product Pricing Cards

A modern, responsive, and interactive SaaS pricing webpage built with vanilla **HTML**, **CSS**, and **JavaScript**.

## Live Demo
🔗 **[View Live Site](https://thanirika9-a11y.github.io/responsive-product-pricing-cards/)**

## Features
- **Responsive Pricing Cards** — Three plans (**Starter**, **Pro**, and **Team**) built with CSS Grid that adapts smoothly across desktop, tablet, and mobile screens.
- **Monthly / Yearly Billing Toggle** — Interactive switch with animated price transitions and automatic **20% yearly savings** calculation.
- **Card Badge Ribbons** — Diagonal corner ribbons highlighting **Most Popular** (*Pro*) and **Best Value** (*Team*).
- **CSS Transitions & Hover Effects** — Smooth lift, scale, and border/shadow highlights on hover.
- **Currency Switcher** — Instantly converts prices between **USD ($)**, **INR (₹)**, and **EUR (€)**.
- **Dark / Light Mode** — Theme toggle with `localStorage` persistence and a CloudFlow sky-inspired background.
- **Feature Comparison Table** — Side-by-side plan breakdown (horizontally scrollable on small screens).
- **Interactive FAQ Accordion** — Smooth expand/collapse animations.
- **Plan Signup Modal & Toast** — Accessible modal dialog (`Esc` and backdrop close) with email validation and confirmation toast notifications.

## Project Structure
```text
pricing-cards/
├── index.html      # Semantic HTML markup
├── styles.css      # Responsive styling, themes, ribbons, animations
├── script.js       # Toggle logic, currency converter, modal, FAQ, theme
└── README.md       # Project documentation
```

## Run Locally
1. Clone this repository:
   ```bash
   git clone https://github.com/thanirika9-a11y/responsive-product-pricing-cards.git
   ```
2. Open `index.html` directly in your browser, or use the **Live Server** extension in VS Code.

## Tech Stack
- HTML5
- CSS3 (Grid, Flexbox, Custom Properties, Transitions & Transforms)
- Vanilla JavaScript (ES6+)
