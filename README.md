# Enomy-Finances — Frontend

Frontend for **Enomy-Finances**, a currency conversion and personalised investment quote platform built with a secure, modern interface for smart financial tracking.

Built as part of the **ESOFT Metro Campus HND (Software Engineering) — Unit 07: Software Development Lifecycles (SDLC)** assignment.

---

##  Live Features

###  Authentication
- **Register** — Full Name, Email Address, Password
- **Login** — Email Address, Password
- Authenticated session shown in navbar (`Hi, <username>`) with Logout option
- Protected routes — Currency Converter and Investment Calculator only accessible when logged in

###  Currency Converter
- Convert between **GBP, USD, EUR, BRL, JPY, and TRY** at live exchange rates
- Transaction limits: **Min £300 – Max £5000** per transaction, enforced with inline validation
- Conversion result breakdown includes:
  - Initial amount
  - Exchange rate applied
  - Fee (3.5%)
  - Final amount received

###  Investment Calculator
- Select from savings/investment **plans** (e.g. Basic Savings Plan)
- Enter **Initial Lump Sum** (optional) and **Monthly Investment**
- Displays plan constraints: max/year, min monthly, min lump sum, expected returns range
- Generates a **personalised quote** across multiple timeframes (1 / 5 / 10 years), showing:
  - Value range
  - Profit range
  - Fees paid
  - Tax range

---

##   Tech Stack

- **React** (Vite)
- **Tailwind CSS**
- **React Router** for client-side routing
- Connects to a Node.js/Express + MongoDB backend ([enomy-finances-backend](https://github.com/kavishkaRash/enomy-finances-backend))

---

##  Project Structure
-src/
-pages/
-Login.jsx
-Register.jsx
-CurrencyConverter.jsx
-InvestmentCalculator.jsx
-components/       # Reusable UI components (navbar, forms, cards, etc.)
-App.jsx
-main.jsx
-index.css

---

##  Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- Backend API running locally or deployed (see backend repo)

### Installation

```bash
git clone https://github.com/kavishkaRash/enomy-finances-frontend.git
cd enomy-finances-frontend
npm install
```

### Environment Variables
Create a `.env` file in the project root:

### Run Development Server

```bash
npm run dev
```

Runs on **http://localhost:5173** by default.

### Build for Production

```bash
npm run build
```

---

##  Related Repository

- **Backend API:** [enomy-finances-backend](https://github.com/kavishkaRash/enomy-finances-backend) — Node.js/Express + MongoDB Atlas API handling authentication, currency conversion logic, and investment quote calculations.

---

##  Assignment Context

This project was developed for **Unit 07 — Software Development Lifecycles (SDLC)**, demonstrating the full lifecycle of a web-based financial tracking system: requirements, design, implementation, testing, and deployment considerations.

---

##  Author

**Kavishka Rashen**
ESOFT Metro Campus — HND in Computing (Software Engineering)
