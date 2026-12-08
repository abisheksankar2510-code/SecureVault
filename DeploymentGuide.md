# Deployment Guide

## 1. Backend Deployment (Render / Railway / EC2)

### A. AWS EC2 Setup (Recommended)
1. Launch an Ubuntu EC2 instance on AWS.
2. SSH into the instance: `ssh -i key.pem ubuntu@public_ip`
3. Install Java 21 and Maven.
4. Clone your project code or upload it via SCP.
5. In your `application.properties`, configure the RDS (MySQL) endpoint and AWS S3 credentials.
6. Build the jar: `mvn clean package -DskipTests`
7. Run the application in background: `nohup java -jar target/securevault-backend-0.0.1-SNAPSHOT.jar &`

### B. Heroku / Render / Railway
1. Connect your GitHub repository.
2. Add Environment Variables (`SPRING_DATASOURCE_URL`, `AWS_ACCESS_KEY`, etc.).
3. The platform will automatically detect Maven and build the project.

## 2. Frontend Deployment (Vercel / Netlify)
1. Ensure your React code `API_URL` points to your deployed backend URL, not `localhost`.
   - Edit `src/services/auth.service.js` and `file.service.js`.
2. Push your React code to GitHub.
3. Log in to Vercel or Netlify.
4. Import the repository.
5. Set Build Command: `npm run build`
6. Set Output Directory: `dist`
7. Click **Deploy**.

## 3. Database Deployment (AWS RDS)
1. Open AWS Management Console -> RDS.
2. Create a MySQL Database.
3. Set Public Accessibility to Yes (if testing) or No (if connecting only via EC2).
4. Update the endpoint in `application.properties`.
