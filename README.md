# E2E – Playwright Test Automation Framework

A maintainable end-to-end test automation framework built with **Playwright and JavaScript**, designed to validate critical user journeys of [Practice Software Testing – Toolshop](https://practicesoftwaretesting.com), an Angular-based e-commerce application for construction tools.

This project demonstrates practical QA automation techniques applied to a real-world third-party application. Since the application is not owned or controlled by this project, the framework is designed to handle the challenges of black-box testing, including dynamic elements, locator reliability, test data management, application state, and independent test execution.

The main objective is to build a scalable automation solution that improves test coverage, reliability, maintainability, and execution efficiency.

---

## Application Under Test

Toolshop is a feature-rich e-commerce application covering multiple business workflows:

- **Product Catalogue:** Product browsing, categories, filtering, sorting, search, and pagination.
- **Authentication:** User registration, login, logout, and session management.
- **Shopping Cart:** Add/remove products, quantity management, and cart persistence.
- **Checkout:** Customer information, address management, payment, and order confirmation.
- **User Account:** Profile management, order history, invoices, and favourites.
- **Contact:** Contact form submission and input validation.
- **Administration:** User management, product management, and reporting.
- **REST API:** Backend endpoints documented through Swagger.

**Application URL:** https://practicesoftwaretesting.com  
**API Documentation:** https://api.practicesoftwaretesting.com/api/documentation

---

## Test Strategy & Coverage

The framework follows a layered testing approach, combining browser-based end-to-end testing with API-assisted test setup.

### 1. End-to-End UI Testing

Automated tests validate critical business workflows from the user's perspective.

| Feature | Test Coverage |
|---|---|
| Authentication | Registration, login, validation, logout, session persistence |
| Products | Browsing, search, filtering, sorting, pagination, product details |
| Shopping Cart | Adding/removing products, quantity updates, cart persistence |
| Checkout | Address management, payment workflow, order confirmation |
| User Account | Profile updates, order history, favourites |
| Contact | Form submission and validation |
| Administration | Product and user management |

### 2. API-Assisted Test Setup  --- still on going 

The framework leverages Playwright's API testing capabilities (`APIRequestContext`) to prepare test data and application preconditions wherever supported.

Examples include:
- Creating test users through API requests.
- Preparing test data before UI execution.
- Validating backend responses.
- Reducing unnecessary UI interactions during test setup.

This approach improves execution speed, reduces dependencies between tests, and allows UI tests to focus on the functionality they are intended to validate.

### 3. Smoke Testing

A dedicated smoke test suite validates the application's most critical functionalities before executing the full regression suite.

The execution strategy is designed to:
- Run critical-path tests first.
- Identify major application failures early.
- Prevent unnecessary execution when the smoke suite fails.
- Provide faster feedback on application stability.

---

## Technology Stack & Tools

| Technology | Purpose |
|---|---|
| JavaScript | Programming language |
| Playwright Test | Test automation framework and assertions |
| Chromium, Firefox, WebKit | Cross-browser testing |
| Page Object Model (POM) | Maintainable test architecture |
| APIRequestContext | API testing and test data preparation |
| Git & GitHub | Version control and collaboration |
| GitHub Actions | CI/CD and automated test execution |
| Playwright HTML Reporter | Test execution reports and debugging |

---

## Framework Architecture

The project follows a modular structure based on the Page Object Model (POM), separating test scenarios, page interactions, reusable utilities, and test data.


├── data/                 # Test users, products, constantsPage Object Models
├── auth/                 # Authentication
├── pages/                # Page Object Models
│
├── tests/
│   ├── auth/             # Registration, login, logout, session
│   ├── products/         # Browse, search, filter, sort, details
│   ├── cart/             # Add, remove, update quantity
│   ├── checkout/         # Address, payment, confirmation
│   ├── account/          # Profile, orders, favourites
│   ├── contact/          # Contact form validation
│   
```

---

