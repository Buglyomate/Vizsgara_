# Jegykezelő Rendszer

Fullstack jegykezelő alkalmazás Django REST Framework backenddel és React frontenddel.

## Projekt Struktúra

```
Vizsgara_/
├── backend/           # Django REST API
│   ├── config/        # Django projekt konfiguráció
│   ├── tickets/       # Tickets alkalmazás
│   ├── manage.py      # Django management
│   └── README.md
│
└── frontend/          # React alkalmazás
    ├── src/
    │   ├── pages/     # React oldalak
    │   └── api.js     # API kommunikáció
    ├── package.json
    └── README.md
```

## Gyors Indítás

### Backend

```bash
cd backend

# Virtuális környezet (opcionális)
python -m venv venv
venv\Scripts\activate  # Windows

# Függőségek
pip install django djangorestframework django-cors-headers

# Adatbázis
python manage.py migrate

# Teszt felhasználók
python manage.py shell
from django.contrib.auth.models import User
User.objects.create_user('clerk1', password='pass123')
User.objects.create_user('clerk2', password='pass123')
exit()

# Futtatás
python manage.py runserver
```

Backend elérhető: `http://127.0.0.1:8000/`

### Frontend

```bash
cd frontend

# Függőségek
npm install

# Futtatás
npm run dev
```

Frontend elérhető: `http://localhost:5173/`

## Funkciók

- **Jegykérés**: Posta vagy Okmányiroda szolgáltatásra
- **Ügyintézői panel**: Jegyek hívása és státusz kezelése
- **Kijelző**: Aktuális jegyek megjelenítése
- **Autentikáció**: Token alapú bejelentkezés

## Technológiák

**Backend:**
- Django 5.x
- Django REST Framework
- SQLite adatbázis
- Token autentikáció

**Frontend:**
- React 18
- React Router
- Axios
- Vite

## Részletes Dokumentáció

- [Backend README](backend/README.md)
- [Frontend README](frontend/README.md)

## Fejlesztés

A projekt két különálló részből áll:
- A backend egy Django REST API (`backend/`)
- A frontend egy React SPA (`frontend/`)

Mind a kettő külön futtatható és külön fejleszthető.
