import React, { useId } from "react";

function InputBox({
  label = "Amount",
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "usd",
  amountDisable = false,
  currencyDisable = false,
}) {
  const amountInputId = useId();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      {/* Smaller 3D-like container */}
      <div className="bg-white p-3 rounded-2xl shadow-2xl w-52 transform transition-transform hover:scale-105">
        {/* Amount Label & Input */}
        <label htmlFor={amountInputId} className="block text-sm font-semibold text-gray-700 mb-1">
          {label}
        </label>
        <input
          id={amountInputId}
          type="number"
          value={amount}
          onChange={onAmountChange}
          disabled={amountDisable}
          className="w-full p-2 mb-2 rounded-md border border-gray-300 shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm transition-transform hover:scale-105"
        />

        {/* Currency Select */}
        {currencyOptions.length > 0 && (
          <select
            value={selectCurrency}
            onChange={onCurrencyChange}
            disabled={currencyDisable}
            className="w-full p-2 rounded-md border border-gray-300 shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm transition-transform hover:scale-105"
          >
            {currencyOptions.map((cur) => (
              <option key={cur} value={cur}>
                {cur.toUpperCase()}
              </option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
}

export { InputBox };
