# Quickstart: Multi-Tenant Todo App

## Prerequisites
- Python 3.12+
- Node.js 18+
- Wildcard DNS entry for `*.lvh.me` (points to 127.0.0.1 by default)

## Backend Setup (Django)
1. `cd backend`
2. `python -m venv venv`
3. `source venv/bin/activate` (or `venv\Scripts\activate` on Windows)
4. `pip install -r requirements.txt`
5. `python manage.py migrate`
6. `python manage.py runserver 8000`

## Frontend Setup (Next.js)
1. `cd frontend`
2. `npm install`
3. `npm run dev` (Runs on port 3000)

## Accessing the App
- **Landing Page**: `http://lvh.me:3000`
- **User Subdomain**: `http://{subdomain}.lvh.me:3000`

## Local Development Notes
- The backend listens on `lvh.me:8000`.
- The frontend proxy or API client must point to the backend using the same subdomain base.
