# 🛒 Sauce Demo Automation

A Playwright-based end-to-end test automation framework for the [Sauce Demo](https://www.saucedemo.com) e-commerce application. This project validates the complete user journey — from login to checkout — using a clean, data-driven approach with centralized test data.

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Test Coverage](#-test-coverage)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Running Tests](#-running-tests)
- [Test Data](#-test-data)
- [Reporting](#-reporting)
- [Author](#-author)

---

## 📖 Overview

**sauce-demo-automation** is designed to verify the core functionalities of the Sauce Demo web app, including authentication, product sorting, cart management, and the full checkout flow. It leverages Playwright's powerful test runner along with externalized constants and user fixtures to keep tests maintainable and scalable.

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| **Playwright** | Test runner & browser automation |
| **JavaScript (Node.js)** | Test scripting language |
| **HTML Reporter** | Built-in Playwright test reporting |
| **npm** | Dependency management |

---


---

## ✅ Test Coverage

### 🔐 Authentication
- Valid login with `standard_user`
- Locked-out user validation with `locked_out_user`

### 📦 Inventory
- Verify product listing page title (`Products`)
- Validate product names:
  - `Sauce Labs Backpack`
  - `Sauce Labs Bike Light`
- Sorting functionality:
  - Name (A to Z)
  - Name (Z to A)
  - Price (low to high)
  - Price (high to low)

### 🛒 Cart
- Add products to cart
- Remove products from cart
- Validate cart page contents

### 💳 Checkout
- Complete checkout with customer details (First Name, Last Name, Postal Code)
- Validate checkout step two page
- Verify order confirmation / thank-you page

---

## ⚙️ Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- npm (comes with Node.js)

---

## 🚀 Installation

1. **Clone the repository**
   

2.Install dependencies
npm install

3.Install Playwright browsers
npx playwright install

▶️ Running Tests
Run all tests in headless mode:

bash
npx playwright test
Run tests in headed mode (see the browser):



bash
npx playwright test --headed

Run a specific test file:

bash
npx playwright test tests/login.spec.js
Run tests in a specific browser (Chromium, Firefox, WebKit):

bash
npx playwright test --project=chromium
🧪 Test Data
Test data is centralized for easy maintenance:

constants.js
javascript
module.exports = {
    urls: {
        login: '/',
        inventory: '/inventory.html',
        cart: '/cart.html',
        checkout2url: '/checkout-step-two.html',
        thankYouPageUrl: 'checkout-complete.html'
    },
    text: {
        productTitle: 'Products',
        sauceLabsBackPackText: 'Sauce Labs Backpack',
        sauceLabsBikeLightText: 'Sauce Labs Bike Light'
    },
    sortOptions: {
        nameAsc: 'Name (A to Z)',
        nameDesc: 'Name (Z to A)',
        priceAsc: 'Price (low to high)',
        priceDesc: 'Price (high to low)'
    },
    checkoutData: {
        firstName: 'Zaid',
        lastName: 'Saleem',
        postalCode: '75300'
    }
};
users.js
javascript
module.exports = {
    standardUser: {
        username: 'standard_user',
        password: 'secret_sauce'
    },
    lockedOutUser: {
        username: 'locked_out_user',
        password: 'secret_sauce'
    }
};
📊 Reporting
Playwright generates a detailed HTML report after test execution.

To view the latest report:

bash
npx playwright show-report
The report is also available as index.html in the project root.

👤 Author
Zaid Saleem

GitHub: (https://github.com/zaids375/Saurce-Demo-Automation-)



















📃 License
This project is intended for learning and demonstration purposes only.






## 📂 Project Structure
