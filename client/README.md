# Leaf & Lore — Boutique Bookstore Web App

A responsive React experience themed for a modern bookstore. The project showcases hooks, React Router, context state management, Tailwind CSS styling, and data sourced from the free Open Library API.

## ✨ Features
- **Multi-page experience** crafted with `react-router-dom` (Home, Products, Reviews)
- **Tailwind CSS** for fast, cohesive styling and responsive layout tokens
- **React Context** (`BookProvider`) to share featured books and favorites state globally
- **Custom hook** (`useBooks`) that fetches product data from Open Library in real time
- **Mobile-first design** with adaptive hero blocks, cards, and testimonials

## 🧠 Strategy & Architecture
| Concern | Approach |
|--------|----------|
| App Scaffolding | Generated via Create React App to keep React 19 tooling simple |
| Styling System | Tailwind 3.x configured with custom fonts and brand palette for elegant, bookstore vibes |
| Routing | `Layout` component wraps `Outlet` pages ensuring consistent navigation + footer |
| State Sharing | Context + reducer maintain featured catalog + favorites toggle logic |
| Data Fetching | `useBooks` hook encapsulates loading/error states and transforms Open Library fields into UI-friendly props |
| Responsiveness | CSS grid + flex utilities, fluid typography, and spacing tokens tested across small–large breakpoints |

## 🚀 Getting Started
```bash
cd client
npm install
npm start
```
The app runs at `http://localhost:3000` by default.

## 📡 API Source
Products are fetched from [Open Library Search](https://openlibrary.org/dev/docs/api/search) using a general `bookstore` query, ensuring publicly available data.

## 🧪 Testing & Verification
- CRA scripts still available via `npm test`
- Manually verified responsive breakpoints (mobile, tablet, desktop) using browser dev tools

## 📚 Pages Overview
- **Home**: Hero, featured selections, and experience highlights powered by Context
- **Products**: Gallery of Open Library results with pricing + rating derived from dataset
- **Reviews**: Community testimonials and CTA for review circles

---
Crafted with ❤️ for readers everywhere.
