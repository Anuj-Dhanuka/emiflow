# EMIFlow

Hi, I'm Anuj Dhanuka. I'm a frontend engineer with about two years of experience building web and mobile products. I enjoy working with React and JavaScript to make interfaces that are clear, responsive, and easy to use.

A responsive React loan EMI calculator for the Credit Samadhaan Stage 2 frontend task.

## Run locally

Requires Node.js 22.12+ and npm.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. To check the project, run `npm test`, `npm run lint`, and `npm run build`.

## What it does

- Accepts a loan amount, annual interest rate, and tenure in years or months.
- Validates each field and explains errors beside the input. Invalid values do not show a stale estimate.
- Updates the monthly EMI and total interest as inputs change, with Indian currency formatting.
- Shows principal and interest in a chart and a text breakdown.
- Extra feature: light and dark themes follow the system preference by default and remember a manual choice.

## Calculation and scope

For principal `P`, monthly rate `r = annual rate / 1200`, and `n` monthly payments, the calculator uses `EMI = P × r / (1 − (1 + r)^−n)`. At 0% interest, EMI is `P / n`. Display values are rounded to two decimals; calculations use unrounded values.

The estimate assumes a fixed rate and monthly repayments. It excludes lender fees, insurance, prepayments, and rate changes. All calculations run in the browser; no account or backend is needed.

## Implementation

Built with React, Vite, CSS Modules, Recharts, Lucide icons, and locally hosted Poppins and Open Sans fonts. Calculation and validation live in standalone utilities with Node tests. The chart loads separately so the calculator and result can render first.
