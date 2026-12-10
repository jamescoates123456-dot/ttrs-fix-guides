# TT RS 8J Fix Guides

A small full-stack app for storing and searching repair guides for the Audi TT RS (8J, 2.5 TFSI).

## Run it
Needs **Node.js 22 or newer**.

    npm install
    npm start

Then open http://localhost:3000

Delete `guides.db` to start again with the 9 starter guides.

## How it fits together

| Layer     | File                | What it does |
|-----------|---------------------|--------------|
| Front end | `public/index.html`, `style.css`, `app.js` | The page you see. It calls the API with `fetch()`. |
| Back end  | `server.js`         | Express server with the REST API routes. |
| Database  | `db.js`             | SQLite (built into Node), table `guides`. |
| Data      | `seed.js`           | Starter guides added on first run. |

## API
- `GET    /api/guides?q=boost&category=Engine`: search and filter
- `GET    /api/guides/:id`: get one guide
- `POST   /api/guides`: create a guide
- `PUT    /api/guides/:id`: update a guide
- `DELETE /api/guides/:id`: delete a guide
- `GET    /api/categories`: list categories

> These are community-style notes, not the official workshop manual. Check torque specs
> and procedures for your car's VIN.
