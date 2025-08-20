#!/usr/bin/env node
"use strict";
/**
 * paycalc CLI
 * Usage:
 *   paycalc --rate 45 --hours 40 --weeks 50 [--currency USD] [--locale en-US]
 */
Object.defineProperty(exports, "__esModule", { value: true });
function parseArgs(argv) {
    const args = { currency: "USD", locale: "en-US" };
    for (let i = 2; i < argv.length; i++) {
        const key = argv[i];
        const val = argv[i + 1];
        if (!val || val.startsWith("-"))
            continue;
        switch (key) {
            case "--rate":
            case "-r":
                args.rate = Number(val);
                i++;
                break;
            case "--hours":
            case "-h":
                args.hours = Number(val);
                i++;
                break;
            case "--weeks":
            case "-w":
                args.weeks = Number(val);
                i++;
                break;
            case "--currency":
            case "-c":
                args.currency = val.toUpperCase();
                i++;
                break;
            case "--locale":
            case "-l":
                args.locale = val;
                i++;
                break;
            default:
                // ignore unknown flags so we stay friendly
                break;
        }
    }
    return args;
}
function formatMoney(locale, currency, value) {
    try {
        return new Intl.NumberFormat(locale, {
            style: "currency",
            currency,
        }).format(value);
    }
    catch {
        // Fallback if currency/locale is invalid
        return value.toFixed(2);
    }
}
function isFinitePositive(n) {
    return typeof n === "number" && isFinite(n) && n > 0;
}
function printHelp() {
    console.log(`
Usage:
  paycalc --rate <number> --hours <number> --weeks <number> [--currency USD] [--locale en-US]

Examples:
  paycalc --rate 45 --hours 40 --weeks 50
  paycalc -r 35 -h 20 -w 48 --currency USD --locale en-US

Notes:
  • "rate" is your hourly rate.
  • "hours" is expected hours per week.
  • "weeks" is how many weeks you'll work (e.g., 52 for full year, 50 if 2 weeks off).
`);
}
function main() {
    const { rate, hours, weeks, currency, locale } = parseArgs(process.argv);
    if (!isFinitePositive(rate) ||
        !isFinitePositive(hours) ||
        !isFinitePositive(weeks)) {
        console.error("Error: Missing or invalid inputs.");
        printHelp();
        process.exit(1);
    }
    // Core math
    const weekly = rate * hours;
    const annual = weekly * weeks;
    const monthly = annual / 12;
    // Output
    const f = (n) => formatMoney(locale, currency, n);
    console.log("\n💼 Compensation Projection");
    console.log("--------------------------");
    console.log(`Hourly Rate : ${f(rate)} / hr`);
    console.log(`Weekly Hrs  : ${hours.toFixed(2)} hrs`);
    console.log(`Work Weeks  : ${weeks.toFixed(0)} weeks\n`);
    console.log(`Weekly Pay  : ${f(weekly)}`);
    console.log(`Monthly Pay : ${f(monthly)}`);
    console.log(`Annual Pay  : ${f(annual)}\n`);
}
if (require.main === module) {
    main();
}
//# sourceMappingURL=index.js.map