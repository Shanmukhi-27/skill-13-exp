# Full-Stack Application — Spring Boot + React

## Project Structure
```
├── backend/                  # Spring Boot (Java 17, Maven)
│   ├── src/main/java/com/app/
│   │   ├── Application.java
│   │   └── controller/AppController.java
│   ├── src/main/resources/application.properties
│   └── pom.xml
├── frontend/                 # React 18
│   ├── src/
│   │   ├── index.js
│   │   └── App.js
│   ├── public/index.html
│   ├── .env                  # Local env vars
│   ├── .env.production       # Production env vars
│   └── package.json
├── nginx/
│   └── fullstack.conf        # Nginx reverse proxy config
├── deploy.sh                 # Linux/macOS deployment script
├── deploy.bat                # Windows deployment script
└── README.md
```

---

## Prerequisites
- Java 17+
- Maven 3.8+
- Node.js 18+ & npm
- Nginx (for production deployment)

---

## Task 1 — Generate React Production Build

```bash
cd frontend
npm install
npm run build
# Output: frontend/build/
```

---

## Task 2 — Package Spring Boot Backend as JAR

```bash
cd backend
mvn clean package -DskipTests
# Output: backend/target/fullstack-backend-1.0.0.jar
```

---

## Task 3 — Configure Environment Variables

React reads env vars prefixed with `REACT_APP_` at **build time**.

**`frontend/.env`** (local development):
```
REACT_APP_API_URL=http://localhost:8080
```

**`frontend/.env.production`** (production build):
```
REACT_APP_API_URL=http://your-server-ip:8080
```

To apply production vars, run:
```bash
npm run build   # automatically picks up .env.production
```

Spring Boot env vars (set before running JAR):
```bash
export PORT=8080
export CORS_ORIGIN=http://your-domain.com
```

---

## Task 4 — Run Backend JAR & Verify APIs

```bash
cd backend
java -jar target/fullstack-backend-1.0.0.jar
```

Verify endpoints:
```bash
# Health check
curl http://localhost:8080/api/health

# Get products
curl http://localhost:8080/api/products

# Add a product
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Monitor","price":349.99}'
```

Expected health response:
```json
{"status":"UP","message":"Backend is running!"}
```

---

## Task 5 — Deploy React Build Using Nginx

### Option A: Nginx (Recommended for Production)

```bash
# Copy React build to web root
sudo mkdir -p /var/www/fullstack/frontend
sudo cp -r frontend/build /var/www/fullstack/frontend/

# Install Nginx config
sudo cp nginx/fullstack.conf /etc/nginx/sites-available/fullstack
sudo ln -s /etc/nginx/sites-available/fullstack /etc/nginx/sites-enabled/fullstack
sudo nginx -t
sudo systemctl reload nginx
```

### Option B: Serve via Spring Boot Static Folder

Copy the React build into Spring Boot's static resources:
```bash
cp -r frontend/build/* backend/src/main/resources/static/
mvn clean package -DskipTests
java -jar target/fullstack-backend-1.0.0.jar
# Frontend available at http://localhost:8080
```

---

## Task 6 — Test Deployed Application

1. Open browser → `http://localhost` (Nginx) or `http://localhost:8080` (Spring Boot static)
2. Verify the **Backend Health** card shows ✅ green status
3. Verify the **Products** table loads 3 items from the API
4. Use the **Add Product** form → submit → new row appears in the table
5. Open browser DevTools → Network tab → confirm `/api/health` and `/api/products` return HTTP 200

---

## Quick Start (Windows)

```bat
deploy.bat
```

## Quick Start (Linux/macOS)

```bash
chmod +x deploy.sh
./deploy.sh
```

---

## API Reference

| Method | Endpoint        | Description          |
|--------|-----------------|----------------------|
| GET    | /api/health     | Backend health check |
| GET    | /api/products   | List all products    |
| POST   | /api/products   | Add a new product    |
