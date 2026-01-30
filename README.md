# Smart User Registration Portal

A modern, intelligent, and fully automated user registration system for software engineering assignments and real-world SaaS/fintech onboarding.

## ✨ Features
- **Beautiful, Responsive UI**: Glassmorphism, soft shadows, rounded fields, and mobile-first design.
- **Smart Validations**: Inline errors, summary feedback, password strength meter, disposable email blocking, and dynamic phone validation.
- **Dynamic Dropdowns**: Country, state, and city fields update in real time.
- **Modern UX**: Smooth animations, progress feedback, and a success popup.
- **Automation Ready**: Complete Cypress E2E tests for negative, positive, and logic validation scenarios.
- **Optional Backend**: Node.js/Express server simulates registration API.

## 🚀 Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Start the backend server**
   ```bash
   npm start
   ```
   The app will be available at [http://localhost:8080](http://localhost:8080)
3. **Run Cypress tests**
   - Open Cypress UI:
     ```bash
     npm run cypress:open
     ```
   - Or run all tests headlessly:
     ```bash
     npm run cypress:run
     ```

## 🧪 Automation Testing
- All flows (negative, positive, logic) are covered in `cypress/e2e/registration_flow.cy.js`.
- Screenshots are saved automatically for error and success states.

## 📁 Project Structure
```
Smart User Registration Portal/
├── index.html         # Main registration page
├── style.css          # Modern, responsive styles
├── script.js          # Dynamic logic and validation
├── server.js          # Optional backend (Node.js/Express)
├── package.json       # Project config and scripts
├── cypress/           # Cypress E2E tests
│   └── e2e/
│       └── registration_flow.cy.js
├── .gitignore         # Git ignore rules
└── README.md          # This file
```

## 👨‍💻 Author Experience
- Clean, well-commented code for easy learning and extension.
- Designed to impress both instructors and real-world teams.

## 💡 Bonus
- UI inspired by modern fintech/startup onboarding.
- Glassmorphism and minimal design for a premium look.

---

> Made with ❤️ for next-gen software engineers. Pull requests and feedback welcome!
