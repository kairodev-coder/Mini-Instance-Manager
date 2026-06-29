# Mini Instance Manager

A clean, full-stack instance management dashboard.

- **Backend**: Flask + SQLAlchemy + SQLite
- **Frontend**: React + TypeScript + Vite + Tailwind CSS

## Features

- Create, read, update, and delete instances
- Instance lifecycle controls: start, stop, restart
- Responsive dark-themed UI with real-time status badges

## Quick Start

### Prerequisites

- Python 3.9+
- Node.js 18+

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:5173`.

## Project Structure

```
├── backend/
│   ├── app.py
│   ├── models.py
│   ├── routes.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── api.ts
│   │   ├── App.tsx
│   │   ├── components/
│   │   ├── types.ts
│   │   └── ...
│   └── ...
└── README.md
```

## License

MIT
