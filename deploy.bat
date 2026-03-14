@echo off
echo === Step 1: Build React frontend ===
cd frontend
call npm install
call npm run build
echo React build complete -^> frontend/build/
cd ..

echo.
echo === Step 2: Package Spring Boot backend ===
cd backend
call mvn clean package -DskipTests
echo JAR created -^> backend/target/fullstack-backend-1.0.0.jar
cd ..

echo.
echo === Step 3: Run Spring Boot backend ===
set PORT=8080
set CORS_ORIGIN=http://localhost:3000
start "SpringBoot" java -jar backend\target\fullstack-backend-1.0.0.jar

echo.
echo === Step 4: Verify APIs (wait 10s for startup) ===
timeout /t 10 /nobreak
curl -s http://localhost:8080/api/health
echo.
curl -s http://localhost:8080/api/products
echo.

echo === Done! Run 'cd frontend ^&^& npm start' to test frontend locally ===
pause
