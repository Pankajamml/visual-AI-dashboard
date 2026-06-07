# Visual AI Dashboard — CRM

A full-stack CRM dashboard built with **Laravel 13** (REST API) + **React 18** (TypeScript) + **Claude AI** integration.

Built as a portfolio project to demonstrate full-stack engineering skills for roles in Dubai and Europe.

---

## Features

- **Sales Enquiries** — track, filter, and update enquiry status in real time
- **Products & New Launches** — catalogue with launch highlights and stock tracking
- **Social Media** — post management with per-platform engagement metrics
- **Client Management** — tiered client profiles (Standard → Platinum)
- **Analytics Dashboard** — KPI cards, bar/pie charts, cached for performance
- **AI Assistant** — Claude-powered chat that answers questions about live data
- **AI Caption Generator** — generates platform-optimised social media copy

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Laravel 13, PHP 8.5, SQLite |
| API Auth | Laravel Sanctum |
| Frontend | React 18, TypeScript, Vite |
| Styling | Tailwind CSS v4 |
| Charts | Recharts |
| State | TanStack Query (React Query) |
| AI | Anthropic Claude API (Haiku) |

---

## Getting Started

### Prerequisites
- PHP 8.2+, Composer
- Node 18+, npm

### Backend

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate

# Create SQLite database
touch database/dashboard.sqlite

# Run migrations + seed with sample data
php artisan migrate --seed

# Start API server
php artisan serve
# → http://localhost:8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
# → http://localhost:5173
```

### AI Features (optional)

Add your Anthropic API key to `backend/.env`:

```
ANTHROPIC_API_KEY=sk-ant-...
```

---

## API Endpoints

```
GET  /api/v1/dashboard/kpis
GET  /api/v1/dashboard/charts
GET  /api/v1/enquiries
GET  /api/v1/enquiries/stats
GET  /api/v1/products
GET  /api/v1/products/new-launches
GET  /api/v1/social-posts
GET  /api/v1/social-posts/stats
GET  /api/v1/clients
POST /api/v1/ai/chat
POST /api/v1/ai/generate-caption
```

---

## Project Structure

```
visual-ai-dashboard/
├── backend/          Laravel 13 REST API
│   ├── app/Models/
│   ├── app/Http/Controllers/
│   ├── database/migrations/
│   ├── database/seeders/
│   └── routes/api.php
└── frontend/         React + Vite
    └── src/
        ├── api/          Typed API client
        ├── components/   Layout + UI components
        ├── pages/        6 dashboard pages
        └── types/        TypeScript interfaces
```

---

## License

MIT
