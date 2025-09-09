@echo off
echo Starting Personal Task Manager Backend...
echo.
echo Note: This requires Maven and MySQL to be installed
echo.
echo To install Maven:
echo   choco install maven -y
echo.
echo To install MySQL:
echo   choco install mysql -y
echo.
echo To set up database:
echo   mysql -u root -p ^< backend/database-setup.sql
echo.
echo Then run:
echo   cd backend
echo   mvn clean install
echo   mvn spring-boot:run
echo.
pause
