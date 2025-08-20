Here’s the full content you can **copy and paste directly** into your `README.md` file:

```markdown
# 💱 CON-Currency-RealTimeCurrencyConversion

CON-Currency is a real-time currency converter built with **React**. This app fetches real-time currency exchange rates using the **Frankfurter API**, which provides rates from the **European Central Bank (ECB)**. Rates are refreshed daily, allowing users to quickly and accurately convert currencies for travel, shopping, or financial needs.

---

## 🚀 Features

- 🔄 Real-time currency conversion
- 🌍 Supports multiple currencies
- 💡 Minimal and clean UI
- 📦 Custom React Hook (`useCurrencyInfo`) for API data fetching (optional)

---

## 🖼️ Preview

> A sleek UI where users can:
> - Select source and target currencies
> - Input an amount
> - Instantly see converted values

---

## 🧰 Tech Stack

- ⚛️ React (with Hooks)
- 🎣 Custom Hook (`useCurrencyInfo`)
- 🌐 API: [Frankfurter API](https://www.frankfurter.app/)
- 💄 Tailwind CSS (optional — based on usage)

---

## 📂 Project Structure

```

src/
│
├── App.jsx               # Main application logic
├── InputBox.jsx          # Currency input component
└── useCurrencyInfo.js    # Custom hook for fetching currency data

````

---

## 📦 How to Run

1. **Clone the repository**
   ```bash
   git clone https://github.com/HarshKumar0503/CON-Currency-RealTimeCurrencyConversion.git
   cd CON-Currency-RealTimeCurrencyConversion
````

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the dev server**

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📡 API Info

This app uses a free and fast API from Frankfurter:

```
https://api.frankfurter.app/latest
```

No authentication or API key required!

---

## 🙌 Acknowledgments

* [Frankfurter API](https://www.frankfurter.app/) for currency data
* React Team for a beautiful developer experience

---

## 🧑‍💻 Author

Built by Harsh Kumar

````

After pasting this, save the file and follow these commands in your terminal to finish merging and push:  

```bash
git add README.md
git commit -m "Resolve merge conflict in README.md"
git push -u origin main
````

