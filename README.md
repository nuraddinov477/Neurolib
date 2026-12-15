<h1 align="center">Neurolib</h1>

<p align="center">
  An online bookstore with a built-in PDF reader, an AI book assistant and a full admin panel.<br>
  <sub>web · React · Node.js / Express · Gemini API</sub>
</p>

<p align="center"><a href="https://nerurolib.vercel.app"><b>Live demo</b></a> · <a href="#part-2-for-engineers">For engineers</a></p>

---

# Part 1: the product

## A small bookshop needs more than a product list

A reader wants to find a book, look inside before buying and get a recommendation. The shop owner
wants to add books, see orders and know what people read, without a developer for every change.

Neurolib covers both sides in one web app.

## For readers

- Browse the catalogue by category and search by title or author.
- Read PDF books in the browser (`react-pdf`).
- Keep favourites, fill a cart and place an order.
- Ask the AI assistant (Google Gemini) about books.

## For the administrator

A dashboard with analytics (page and book views), and management of books, categories, users, orders,
the PDF library, audiobooks, subscriptions, moderation and site settings. Book descriptions can be
drafted with AI.

---

# Part 2: for engineers

## How it fits together

- **Frontend** (`src/`): React (Create React App), React Router, pages in `src/pages/`, admin components in `src/components/Admin*.js`.
- **API** (`server.js`, `routes/`): Express with `helmet`, CORS allow-list and `express-rate-limit`.
  Routes: `/api/books`, `/api/categories`, `/api/users`, `/api/orders`, `/api/analytics`, `/api/admin`, `/api/ai`, `/api/settings`.
- **Storage** (`db/database.js`): JSON files in `data/`, no database server needed.
- **AI** (`routes/ai.js`): Gemini with a fallback list of models; the key stays on the server.
- **Admin auth** (`middleware/auth.js`): password from `ADMIN_PASSWORD`, compared in constant time.
- `backend/` (Django) and `main.py` (Flask) are earlier versions of the API, kept for reference.

## Run it locally

```bash
git clone https://github.com/nuraddinov477/Neurolib.git
cd Neurolib
npm install
# set ADMIN_PASSWORD and GEMINI_API_KEY in your shell or a .env file
npm run all      # React on :3000, API on :3001
```

## Deploy

`railway.json`: build with `npm run build`, start with `node server.js` (it serves the built React app and the API).
