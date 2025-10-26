import React, { useId } from "react";

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "usd",
  amountDisable = false,
  currencyDisable = false,
  className = "",
}) {
  const amountInputId = useId();

  return (
    <div className={`bg-white/90 p-3 rounded-lg flex flex-col sm:flex-row gap-2 ${className}`}>
      <div className="flex-1">
        <label htmlFor={amountInputId} className="text-gray-600 mb-1 block font-medium">
          {label}
        </label>
        <input
          id={amountInputId}
          type="number"
          placeholder="Amount"
          className="w-full py-2 px-3 rounded-lg border border-gray-300 outline-none focus:ring-2 focus:ring-blue-500"
          value={amount}
          disabled={amountDisable}
          onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
        />
      </div>

      <div className="flex-1">
        <label className="text-gray-600 mb-1 block font-medium">Currency</label>
        <select
          className="w-full py-2 px-3 rounded-lg border border-gray-300 outline-none cursor-pointer focus:ring-2 focus:ring-blue-500"
          value={selectCurrency}
          onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
          disabled={currencyDisable}
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency.toUpperCase()}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default InputBox;
