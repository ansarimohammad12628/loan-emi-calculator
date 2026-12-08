# Loan EMI Calculator

A clean and responsive **Loan EMI Calculator** built with **React**. Enter the loan amount, interest rate and tenure, and instantly see your monthly EMI, total interest and total payment.

---

## Features

- **Instant EMI calculation** using the standard reducing-balance formula
- **Field-wise validation** with SweetAlert2 popups (Loan Amount, Interest Rate, Loan Tenure)
- **Red highlight** on invalid fields — red border, red label and a small error message under the field
- **Loading state** on the Calculate button while the result is being prepared
- **Fully responsive layout**
  - Mobile: form on top, result below
  - Laptop / desktop: form on the left, result on the right
- **Indian currency formatting** (₹ with `en-IN` number format)
- Zero-interest loans supported (0% per year)

---

## Tech Stack

| Technology  | Usage                                 |
| ----------- | ------------------------------------- |
| React       | UI and component state                |
| Bootstrap 5 | Layout, cards, form controls, spinner |
| SweetAlert2 | Validation error popups               |
| CSS3        | Custom styling and media queries      |

---

## Getting Started

### Prerequisites

- Node.js (v14 or above)
- npm

### Installation

    # clone the project
    git clone <your-repo-url>
    cd emi-calculator

    # install dependencies
    npm install

    # start the development server
    npm start

The app opens at **http://localhost:3000**

### Production build

    npm run build

---

## Project Structure

    emi-calculator/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── assets/
    │   │   └── css/
    │   │       └── LoanEMICalculator.css
    │   ├── components/
    │   │   └── LoanEMICalculator.js
    │   ├── App.js
    │   ├── App.css
    │   ├── index.css
    │   └── index.js
    ├── package.json
    └── README.md

---

## How the EMI is Calculated

    EMI = [P × r × (1 + r)^n] / [(1 + r)^n − 1]

Where:

- **P** = principal loan amount
- **r** = monthly interest rate (annual rate ÷ 12 ÷ 100)
- **n** = loan tenure in months (years × 12)

If the interest rate is **0%**, EMI is simply P ÷ n.

- **Total Payment** = EMI × months
- **Total Interest** = Total Payment − Principal

---

## Validation Rules

| Field         | Valid input                              |
| ------------- | ---------------------------------------- |
| Loan Amount   | Positive whole number                    |
| Interest Rate | 0 or more (decimals allowed, e.g. 8.5)   |
| Loan Tenure   | Positive whole number of years           |

If any field is invalid, it turns **red** (border, label and a small message under the field) and a SweetAlert popup shows the exact problem for that field.

---

## Example

For a loan of **₹5,00,000** at **10% per year** for **5 years**:

- Monthly EMI: **≈ ₹10,623**
- Total Interest: **≈ ₹1,37,380**
- Total Payment: **≈ ₹6,37,380**

---

## Responsive Behaviour

| Screen           | Layout                                |
| ---------------- | ------------------------------------- |
| Mobile (<576px)  | Single column, result below form      |
| Tablet           | Single column                         |
| Desktop (≥992px) | Two columns — form left, result right |

---

## License

This project is open for learning and personal use.

---

## Author

Your Name — [GitHub](https://github.personal-com/)