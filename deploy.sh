#!/bin/bash
set -e

echo "=== Step 1: Build React frontend ==="
cd frontend
npm install
npm run build
echo "React build complete -> frontend/build/"

echo ""
echo "=== Step 2: Package Spring Boot backend ==="
cd ../backend
mvn clean package -DskipTests
echo "JAR created -> backend/target/fullstack-backend-1.0.0.jar"

echo ""
echo "=== Step 3: Deploy React build via Nginx ==="
sudo mkdir -p /var/www/fullstack/frontend
sudo cp -r ../frontend/build /var/www/fullstack/frontend/
sudo cp ../nginx/fullstack.conf /etc/nginx/sites-available/fullstack
sudo ln -sf /etc/nginx/sites-available/fullstack /etc/nginx/sites-enabled/fullstack
sudo nginx -t && sudo systemctl reload nginx
echo "React app deployed to Nginx"

echo ""
echo "=== Step 4: Run Spring Boot backend ==="
export PORT=8080
export CORS_ORIGIN=http://localhost
nohup java -jar target/fullstack-backend-1.0.0.jar > ../backend.log 2>&1 &
echo "Backend started (PID $!). Logs -> backend.log"

echo ""
echo "=== Step 5: Verify APIs ==="
sleep 5
curl -s http://localhost:8080/api/health
echo ""
curl -s http://localhost:8080/api/products
echo ""
echo "=== Deployment complete! Open http://localhost in your browser ==="
