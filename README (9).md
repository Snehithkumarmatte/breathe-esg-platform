# Breathe ESG Prototype

## Overview

Breathe ESG is a multi-tenant sustainability data platform built with Django REST Framework and React.

## Features

- Multi-tenant architecture
- CSV/Excel ingestion
- Emissions calculations (Scope 1/2/3)
- Review workflows
- Audit logs
- ESG analytics dashboard
- KPI reporting

## Technology Stack

### Backend
- Python
- Django
- Django REST Framework

### Frontend
- React
- Vite
- Tailwind CSS
- Axios
- Recharts

## API Endpoints

### Tenants
GET /api/tenants/
POST /api/tenants/

### Uploads
POST /api/ingestion/upload/

### Reviews
GET /api/reviews/
POST /api/reviews/

### Audits
GET /api/audits/

### Analytics
GET /api/emissions/summary/
GET /api/emissions/by-category/
GET /api/emissions/by-scope/
GET /api/emissions/by-tenant/

## Local Setup

Backend:
python manage.py migrate
python manage.py runserver

Frontend:
npm install
npm run dev

## Author

Matte Babi Snehith Kumar
NIT Andhra Pradesh
