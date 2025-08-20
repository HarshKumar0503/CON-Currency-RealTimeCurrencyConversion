"use client"

import { useEffect, useState } from "react"

function Home() {
  const [amount, setAmount] = useState(1)
  const [fromCurrency, setFromCurrency] = useState("USD")
  const [toCurrency, setToCurrency] = useState("INR")
  const [result, setResult] = useState(null)
  const [currencies, setCurrencies] = useState([])

  useEffect(() => {
    fetch("https://api.frankfurter.app/currencies")
      .then((res) => res.json())
      .then((data) => setCurrencies(Object.keys(data)))
      .catch((err) => console.error("Error fetching currencies:", err))
  }, [])

  const convertCurrency = () => {
    if (fromCurrency === toCurrency) {
      setResult(`${amount} ${fromCurrency} = ${amount} ${toCurrency}`)
      return
    }
    fetch(`https://api.frankfurter.app/latest?amount=${amount}&from=${fromCurrency}&to=${toCurrency}`)
      .then((res) => res.json())
      .then((data) => {
        setResult(`${amount} ${fromCurrency} = ${data.rates[toCurrency]} ${toCurrency}`)
      })
      .catch((err) => console.error("Error converting currency:", err))
  }

  return (
    <main className="flex justify-center items-center min-h-screen bg-gradient-to-r from-blue-500 to-indigo-600 px-4">
      {/* Card */}
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md text-center">
        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-800 mb-6">💱 Currency Converter</h1>

        {/* Amount */}
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full px-4 py-3 mb-4 bg-gray-100 text-gray-800 rounded-lg shadow-lg focus:ring-2 focus:ring-blue-400 focus:outline-none border-2 border-gray-200 font-medium"
          placeholder="Enter amount"
        />

        {/* Dropdowns */}
        <div className="flex gap-4 mb-4">
          <select
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
            className="flex-1 px-4 py-3 bg-gray-100 text-gray-800 rounded-lg shadow-lg focus:ring-2 focus:ring-blue-400 focus:outline-none border-2 border-gray-200 font-medium"
          >
            {currencies.map((cur) => (
              <option key={cur} value={cur}>
                {cur}
              </option>
            ))}
          </select>

          <select
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
            className="flex-1 px-4 py-3 bg-gray-100 text-gray-800 rounded-lg shadow-lg focus:ring-2 focus:ring-blue-400 focus:outline-none border-2 border-gray-200 font-medium"
          >
            {currencies.map((cur) => (
              <option key={cur} value={cur}>
                {cur}
              </option>
            ))}
          </select>
        </div>

        {/* Convert Button */}
        <button
          onClick={convertCurrency}
          className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg shadow-lg hover:bg-blue-700 hover:translate-y-1 active:translate-y-0 transition transform border-2 border-blue-600"
        >
          Click to Convert
        </button>

        {/* Result */}
        {result && (
          <div className="mt-6 p-4 bg-blue-50 border-2 border-blue-200 rounded-lg shadow-sm">
            <p className="text-lg font-medium text-gray-800">{result}</p>
          </div>
        )}
      </div>
    </main>
  )
}

export default Home
