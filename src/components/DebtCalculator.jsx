import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";



const CURRENCY_LABEL = {
  USD: "US Dollars (USD)",
  CAD: "Canadian Dollars (CAD)",
};

function formatMoney(amount, currency) {
  return amount.toLocaleString(undefined, {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    currencySign: "standard",
    useGrouping: true,
    maximumFractionDigits: 0,
  });
}



function computeScenario(
  principal,
  multiplier,
  termMonths,
  extraInterestRate = 0.1
) {
  const total = Math.round(principal * multiplier);
  const monthly = Math.round(total / termMonths);
  const months = termMonths;
  const years = Math.round(months / 12);
  const totalInterest = Math.round(total * extraInterestRate);
  const totalPayments = total + totalInterest;

  return { total, monthly, months, years, totalPayments, totalInterest };
}

export default function DebtCalculator() {
  const [value, setValue] = useState(15000);
  const [currency, setCurrency] = useState("USD");

  const min = 5000;
  const max = 250000;
  const termMonths = 60; // 5 years

  const { consumer, consolidation, paying } = useMemo(() => {
    return {
      consumer: computeScenario(value, 1.0, termMonths, 0.05),        // light fees
      consolidation: computeScenario(value, 1.2, termMonths, 0.15),   // higher cost
      paying: computeScenario(value, 1.0, termMonths, 0.0),           // no extra interest
    };
  }, [value]);

  return (
    <section
      aria-labelledby="debt-calculator"
      className="max-w-4xl mx-auto py-12"
    >
      <h2 id="debt-calculator" className="text-3xl font-heading mb-4">
        Debt Calculator
      </h2>

      {/* Currency toggle */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <span className="text-sm font-medium">Currency:</span>
        <div className="inline-flex rounded-lg bg-slate-800 p-1">
          {["USD", "CAD"].map((cur) => (
            <button
              key={cur}
              type="button"
              onClick={() => setCurrency(cur)}
              className={`px-3 py-1 text-xs font-medium rounded-md transition ${currency === cur
                ? "bg-slate-100 text-slate-900"
                : "text-slate-200 hover:bg-slate-700"
                }`}
            >
              {cur}
            </button>
          ))}
        </div>
        <span className="text-xs text-slate-300">
          Showing values in {CURRENCY_LABEL[currency]}
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass p-6 rounded-lg"
      >
        {/* Slider */}
        <div className="mb-6">
          <label className="text-sm block mb-1">
            Total unsecured debt you want to fix:
          </label>
          <div className="flex items-baseline justify-between">
            <span className="text-lg font-semibold">
              {formatMoney(value, currency)}
            </span>
            <span className="text-xs text-slate-300">
              Range: {formatMoney(min, currency)} –{" "}
              {formatMoney(max, currency)}
            </span>
          </div>
          <input
            aria-label="Total debt"
            type="range"
            min={min}
            max={max}
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            className="w-full mt-2"
          />
        </div>

        {/* Result cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <ResultCard
            title="Consumer Proposal"
            description="Negotiate a reduced amount with fixed monthly payments."
            result={consumer}
            currency={currency}
          />
          <ResultCard
            title="Debt Consolidation"
            description="Roll everything into one new loan with interest."
            result={consolidation}
            currency={currency}
          />
          <ResultCard
            title="Paying In Full"
            description="Keep your current payments and pay everything off."
            result={paying}
            currency={currency}
          />
        </div>
      </motion.div>
    </section>
  );
}



function ResultCard({ title, description, result, currency }) {
  const { total, monthly, years, months, totalPayments, totalInterest } =
    result;

  return (
    <div className="p-4 rounded-lg glass flex flex-col h-full">
      <h4 className="font-semibold text-lg">{title}</h4>
      <p className="mt-1 text-xs text-slate-300">{description}</p>

      <p className="mt-3 text-sm text-slate-300">New balance to settle</p>
      <p className="text-2xl font-bold">
        {formatMoney(total, currency)}
      </p>

      <p className="mt-3 text-sm text-slate-300">
        Estimated monthly payment
      </p>
      <p className="text-lg font-semibold">
        {formatMoney(monthly, currency)}
      </p>

      <div className="mt-3 space-y-1 text-xs text-slate-300">
        <p>
          Time to become debt‑free: <strong>{years}</strong> years (
          {months} months)
        </p>
        <p>
          Total you pay over time:{" "}
          <strong>{formatMoney(totalPayments, currency)}</strong>
        </p>
        <p>
          Estimated extra cost / interest:{" "}
          <strong>{formatMoney(totalInterest, currency)}</strong>
        </p>
      </div>

      <p className="mt-3 text-[11px] text-slate-400">
        These numbers are estimates only and do not replace professional
        financial advice.
      </p>
    </div>
  );
}
