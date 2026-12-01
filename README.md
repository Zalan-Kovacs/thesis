# Log Assistant – Logüzenetek kezelése Python alapon

ELTE IK BSc szakdolgozat (Kovács Zalán, témavezető: Pataki Norbert).
Naplóelemző webalkalmazás hibrid (BM25 + vektoros) kereséssel és
csapaton belüli tudásbázissal az ismétlődő hibák megoldásaihoz.

## Technológiák

- Backend: Python 3.12, FastAPI, SQLite, sentence-transformers (all-MiniLM-L6-v2)
- Keresőmotor: OpenSearch 2.12
- Frontend: React + TypeScript, Vite, Pico CSS
- Futtatás: Docker Compose (3 konténer)

## Követelmények

- Docker Desktop / Docker Engine + Docker Compose
- Min. 4 GB, ajánlott 8 GB RAM, kb. 3 GB szabad hely

## Indítás

    docker compose up --build -d

vagy (Linux / macOS / WSL2):
./start.sh

- Felület: http://localhost:5173
- Backend állapot: http://localhost:8000/health
- API dokumentáció (Swagger): http://localhost:8000/docs

Az első indítás lassabb, mert letöltődik a modell. Ha a keresés nem működik,
mert az indexek nem jöttek létre: `docker compose restart backend`

## Tesztadatok

A `logs/` mappában:

- `Log1.log` és a szolgáltatás-logok (api-gateway, database stb.): szintetikus minták
- `OpenStack_2k.log`: Loghub adathalmaz
- `perf_*.log`: nagy adattömeges mérések (5 000 – 100 000 sor)

A perf fájlok újragenerálhatók:
cd backend && python log_generator.py

## Felépítés

    backend/    FastAPI szerver (routers/auth.py, routers/logs.py, embeddings.py)
    frontend/   React kliens (Auth, LogLoad, LogSearch komponensek)
    logs/       tesztadatok

Részletes leírás: a szakdolgozat 2. (felhasználói) és 3. (fejlesztői) fejezete.
