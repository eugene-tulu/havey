"use client";

import { useId, useMemo, useState } from "react";
import { calculatorBands, calculatorDefaults } from "@/content/consultation";

const numberFormat = new Intl.NumberFormat("en-KE", {
  maximumFractionDigits: 0,
});

function toNumber(value: string) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 0) return 0;
  return parsed;
}

const ESSENTIAL_MONTHLY = 40000;

export function CostCalculator() {
  const baseId = useId();
  const [days, setDays] = useState(calculatorDefaults.days);
  const [costPerDay, setCostPerDay] = useState(calculatorDefaults.costPerDay);
  const [employees, setEmployees] = useState(calculatorDefaults.employees);
  const total = useMemo(() => days * costPerDay, [days, costPerDay]);
  const perEmployeeYear = employees > 0 ? Math.round(total / employees) : 0;
  const essentialPerEmployee = employees > 0 ? Math.round(ESSENTIAL_MONTHLY / employees) : 0;

  return (
    <div className="panel">
      <div className="eye">Cost Calculator</div>
      <h2 className="panel-title">What are lost days costing you?</h2>
      <p className="panel-note">
        A simple estimate for your leadership conversation. Use your own
        figures.
      </p>

      <div className="calc-fields">
        <div className="field">
          <label className="field-label" htmlFor={`${baseId}-employees`}>
            Employees
          </label>
          <input
            id={`${baseId}-employees`}
            type="number"
            min={0}
            inputMode="numeric"
            value={employees}
            onChange={(event) => setEmployees(toNumber(event.target.value))}
            className="field-input"
          />
        </div>
        <div className="field">
          <label className="field-label" htmlFor={`${baseId}-days`}>
            Working days lost to pain in a year
          </label>
          <input
            id={`${baseId}-days`}
            type="number"
            min={0}
            inputMode="numeric"
            value={days}
            onChange={(event) => setDays(toNumber(event.target.value))}
            className="field-input"
          />
        </div>
        <div className="field">
          <label className="field-label" htmlFor={`${baseId}-cost`}>
            Average cost of one working day (KSh)
          </label>
          <input
            id={`${baseId}-cost`}
            type="number"
            min={0}
            inputMode="numeric"
            value={costPerDay}
            onChange={(event) => setCostPerDay(toNumber(event.target.value))}
            className="field-input"
          />
        </div>
      </div>

      <div className="calc-presets">
        {calculatorBands.map((band) => {
          const selected =
            band.days === days &&
            band.costPerDay === costPerDay &&
            band.employees === employees;
          return (
            <button
              key={band.label}
              type="button"
              onClick={() => {
                setDays(band.days);
                setCostPerDay(band.costPerDay);
                setEmployees(band.employees);
              }}
              aria-pressed={selected}
              className={`chip-btn${selected ? " is-active" : ""}`}
            >
              {band.label}
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="calc-result">
        <div className="eye">Estimated Cost</div>
        <p className="calc-number">
          KSh {numberFormat.format(total)} <span>a year</span>
        </p>
        {employees > 0 ? (
          <p className="calc-per">
            About KSh {numberFormat.format(perEmployeeYear)} per employee, per
            year.
          </p>
        ) : null}
      </div>

      <p className="panel-note calc-note">
        Your own estimates. Salary cost only, not a promised saving.
        {employees > 0 ? (
          <>
            {" "}
            A Havey programme starts at KSh 40,000 a month — about KSh{" "}
            {numberFormat.format(essentialPerEmployee)} per employee, per month
            at {numberFormat.format(employees)} staff.
          </>
        ) : null}
      </p>
    </div>
  );
}
