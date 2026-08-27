# LibPredict AI — Library Book Demand Prediction

A fully interactive college-project web application for predicting library book demand.

## Features
- AI-assisted future demand forecasting
- Book catalog management
- High/Medium/Low demand classification
- Purchase/reorder recommendations
- Borrowing trend dashboard
- Category analytics
- Search and category filtering
- Add/delete books
- CSV export
- Responsive mobile interface
- Browser persistence with localStorage
- No backend required for GitHub Pages

## How the demo AI works
The browser model combines:
- recent borrowing volume
- month-to-month borrowing trend
- available copies
- an academic/seasonal demand signal

It produces a forecast, demand level and estimated additional copies.

This is a **working browser-based prototype**, not a claim that a trained ML model has been deployed. For a production ML system, replace `forecast()` in `app.js` with a model served by a backend.

## GitHub Pages
1. Create a GitHub repository.
2. Upload `index.html`, `style.css`, `app.js`, and `README.md`.
3. Go to Settings → Pages.
4. Select Deploy from branch → main → root.
5. Save and open the GitHub Pages URL.

## Production architecture
Frontend (GitHub Pages)
→ API/backend (FastAPI/Flask)
→ trained forecasting model
→ MySQL/PostgreSQL/Firebase
→ librarian/admin dashboard.

A starter backend is included in `/backend`.
