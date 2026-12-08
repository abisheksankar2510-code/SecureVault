# Installation Guide

## 1. Prerequisites
- Java 21 installed (`java -version`)
- Maven installed (`mvn -version`)
- Node.js & npm installed (`node -v`)
- MySQL Server installed and running

## 2. Database Setup
1. Open MySQL Workbench or Terminal.
2. Run the `SecureVault_DB.sql` script located in the `/database` folder to create the schema and tables.

## 3. Backend Setup
1. Navigate to `/securevault-backend`
2. Open `src/main/resources/application.properties`.
3. Update MySQL username and password:
   ```properties
   spring.datasource.username=YOUR_MYSQL_USER
   spring.datasource.password=YOUR_MYSQL_PASSWORD
   ```
4. Update AWS Credentials:
   ```properties
   cloud.aws.credentials.access-key=YOUR_ACCESS_KEY
   cloud.aws.credentials.secret-key=YOUR_SECRET_KEY
   cloud.aws.s3.bucket=YOUR_BUCKET_NAME
   ```
5. Run the application:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```
   The backend will start on `http://localhost:8080`.

## 4. Frontend Setup
1. Navigate to `/securevault-frontend`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React server:
   ```bash
   npm run dev
   ```
   The frontend will start on `http://localhost:5173`.
