# 💰 Personal Finance Tracker (PWA)

![License](https://img.shields.io/badge/license-MIT-blue.svg) ![Status](https://img.shields.io/badge/status-Live-success.svg) ![PWA](https://img.shields.io/badge/PWA-Offline%20Capable-orange)

### 📡 No Signal? No Problem.
**This app is engineered to work 100% Offline.**

Unlike standard websites, this **Progressive Web App (PWA)** uses an advanced **Service Worker** to cache all assets immediately upon the first load. This means you can track your expenses, manage your budget, and check your savings in "dead zones," on airplanes, or without a data plan. **Your data lives on your device, not in the cloud.**

🔗 **[Click Here to Try the Live Demo]([https://finance-demo.netlify.app](https://finance-tracker-by-cldev.netlify.app/))** 

---

## 📱 Overview

A lightweight, privacy-focused personal finance tool designed for mobile use. It allows users to track weekly budgets, log expenses, manage savings, and take notes—all without needing an account, a login, or an internet connection.

## ✨ Key Features

### ⚡ **Core Functionality**
* **Smart Weekly Budgeting:** Set a weekly limit (e.g., ₱2,000) and track spending with a visual progress bar.
* **Intelligent Reset:** "Start New Week" feature automatically resets the progress bar while preserving history.
* **Expense Tracking:** Categorize spending (Food 🍔, Transport 🚗, etc.) with automatic timestamping.
* **Savings Manager:** Dedicated vault for depositing and withdrawing savings.
* **Quick Notes:** Auto-saving notepad for shopping lists or reminders.

### 🛠 **Technical Architecture**
* **Offline-First:** Implements `sw.js` (Service Worker) to intercept network requests and serve cached files when offline.
* **Local Storage Database:** Uses the browser's `localStorage` API to persist financial data. Zero server-side dependency.
* **JSON Data Portability:** Built-in **Backup & Restore** system allows users to export their database as a `.json` file.
* **Dark Mode:** CSS Variable-based theme toggling for low-light environments.
* **Native App Experience:** Utilizing `manifest.json`, the app installs to the home screen without browser bars (standalone mode).

---

## 🚀 How to Install

Since this is a PWA, it does not require an App Store download.

1.  **Visit the Website:** Open the link in **Chrome** (Android) or **Safari** (iOS).
2.  **Add to Home Screen:**
    * **Android:** Tap **⋮ (Three Dots)** → "Add to Home Screen".
    * **iOS:** Tap **Share Icon** → "Add to Home Screen".
3.  **Launch:** The app will appear on your device and launch in full-screen mode, just like a native app.

---

## 💻 Local Development

If you want to customize this project or run it locally:

### **1. Clone the Repository**
```bash
git clone [https://github.com/yourusername/finance-tracker.git](https://github.com/yourusername/finance-tracker.git)
cd finance-tracker
2. Structure
index.html: Contains all UI, Styles (CSS), and Logic (Vanilla JS).

sw.js: The Service Worker logic for caching and offline support.

manifest.json: Configuration for the app icon, name, and theme color on mobile devices.

3. Customization
To change the currency or default budget, open index.html and edit the initialization line:

JavaScript
// Change '2000' to your preferred starting budget
let data = JSON.parse(localStorage.getItem('financeData')) || { budget: 2000, savings: 0, expenses: [] };
⚠️ Data Privacy Note
This application operates on a Local-Only model for maximum privacy.

Security: Your financial data is stored only on your specific device. The developer has no access to it.

Persistency: Clearing your browser's "Cookies and Site Data" will erase the app's database. Always use the "Backup" button to save your data externally before clearing cache.

📄 License
This project is open-source and available under the MIT License. Feel free to use, modify, and distribute it for personal or educational purposes.

Created by: Christian Lascuña
