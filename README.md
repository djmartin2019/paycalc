# 💼 paycalc — Hourly Rate → Salary Projection CLI

A simple TypeScript-powered CLI tool that converts your hourly rate into **weekly, monthly, and annual salary projections**.  
Built for quick financial estimations, job negotiations, and side project validation.

---

## ✨ Features

- Enter **hourly rate**, **weekly hours**, and **work weeks** (e.g., 52 for full year, 50 for 2 weeks off).
- Outputs **weekly, monthly, and annual pay**.
- Supports different **currencies and locales** for proper formatting.
- Lightweight, no dependencies outside Node + TypeScript.

---

## 📦 Installation

Clone this repo and install dependencies:

```bash
git clone https://github.com/YOUR-USERNAME/hourly-salary-calc.git
cd hourly-salary-calc
npm install
npm run build
npm link
paycalc --help
```

---

## 🚀 Usage

```bash
paycalc --rate <hourly-rate> --hours <hours-per-week> --weeks <work-weeks> [--currency USD] [--locale en-US]
```

### Examples

```bash
# Full-time year (52 weeks)
paycalc --rate 50 --hours 40 --weeks 52

# Two weeks off (50 weeks)
paycalc -r 35 -h 40 -w 50

# Canadian locale + CAD currency
paycalc -r 42 -h 37.5 -w 50 --currency CAD --locale en-CA
```

### Sample Output

```bash
💼 Compensation Projection
--------------------------
Hourly Rate : $35.00 / hr
Weekly Hrs  : 40.00 hrs
Work Weeks  : 50 weeks

Weekly Pay  : $1,400.00
Monthly Pay : $5,833.33
Annual Pay  : $70,000.00
```

---

## 🛠 Development

Run directly with `tsx` (no build step):

```bash
npx tsx src/index.ts --rate 35 --hours 40 --weeks 50
```

Watch + rebuild on changes:

```bash
npm run dev
```

---

## 🔮 Roadmap Ideas

- `--overtime` support (e.g., 1.5x over 40 hours).
- `--deductions` flag for tax/net pay estimates.
- `--json` output for piping into other tools.
