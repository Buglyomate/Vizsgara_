# Backend - Django REST API

Django REST Framework alapú backend a jegyrendszerhez.

## Struktúra

- `config/` - Django projekt konfiguráció (settings, urls, wsgi, asgi)
- `tickets/` - Tickets alkalmazás (models, views, serializers, urls)
- `manage.py` - Django management parancsok

## Telepítés

1. Virtuális környezet létrehozása és aktiválása:
```bash
python -m venv venv
venv\Scripts\activate  # Windows
# vagy
source venv/bin/activate  # Linux/Mac
```

2. Függőségek telepítése:
```bash
pip install django djangorestframework django-cors-headers
```

3. Adatbázis migrációk futtatása:
```bash
python manage.py migrate
```

4. Szuperuser létrehozása (opcionális):
```bash
python manage.py createsuperuser
```

5. Teszt felhasználók létrehozása:
```bash
python manage.py shell
from django.contrib.auth.models import User
User.objects.create_user('clerk1', password='pass123')
User.objects.create_user('clerk2', password='pass123')
```

## Futtatás

```bash
python manage.py runserver
```

API elérhető: `http://127.0.0.1:8000/api/`

## API Endpointok

- `POST /api/login/` - Bejelentkezés (token szerzése)
- `POST /api/tickets/create/` - Új jegy létrehozása
- `GET /api/tickets/check/?service=<service>` - Következő jegy lekérdezése
- `POST /api/tickets/next/` - Következő jegy hívása
- `GET /api/tickets/` - Összes jegy listázása
- `DELETE /api/tickets/<id>/` - Jegy törlése
- `PATCH /api/tickets/<id>/update/` - Jegy státusz frissítése
- `POST /api/tickets/<id>/status/` - Jegy státusz módosítása

## Konfiguráció

- `config/settings.py` - Fő beállítások
- `config/urls.py` - URL routing
- CORS beállítva minden origin-re (fejlesztési környezetben)
