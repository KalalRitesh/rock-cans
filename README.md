# Rock Cans

Party essentials, delivered fast. Rock Cans is a quick-commerce web app for cold drinks, ice and snacks, with age-confirmed access to alcohol.

Instead of last-minute store runs before a party, customers will be able to order soft drinks, hard drinks (for legal-age customers), ice and snacks in one place and get them delivered quickly.

## Current Status

Work in progress. The authentication UI is built; the storefront and backend are next.

- [x] Login page with form validation
- [x] Signup page with password confirmation
- [x] Legal drinking age confirmation
- [x] Responsive layout
- [ ] Product listing (cold drinks, ice, snacks)
- [ ] Cart and checkout
- [ ] Backend and real authentication

## Tech Stack

- React (functional components, props, state with hooks)
- Vite
- Plain CSS

## Getting Started

Make sure Node.js (LTS) is installed, then:

```bash
git clone https://github.com/KalalRitesh/rock-cans.git
cd rock-cans
npm install
npm run dev
```

Open the local URL shown in the terminal (usually http://localhost:5173).

## Project Structure

```
src/
  App.jsx            Switches between the login and signup pages
  Login.jsx          Login form with validation
  Signup.jsx         Signup form with validation
  InputField.jsx     Reusable input component
  IceBackground.jsx  SVG ice and can scene
  Login.css          Styles
```

## Author

Ritesh Kalal