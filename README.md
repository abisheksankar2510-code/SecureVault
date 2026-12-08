# SecureVault - Secure File Upload, Encryption & Sharing System

## Overview
SecureVault is an industry-level Web Application that provides highly secure file storage. It leverages Java Full Stack technologies, integrating Cloud Computing (AWS S3) and Cyber Security features like AES-256 Encryption, BCrypt password hashing, and JWT Role-Based Authentication.

## Tech Stack
- **Frontend**: React.js, React Router, Axios, Bootstrap 5
- **Backend**: Spring Boot 3.2, Java 21, Spring Data JPA, Spring Security
- **Database**: MySQL 8
- **Cloud**: Amazon Web Services (AWS) S3
- **Security**: AES-256, BCrypt, JSON Web Tokens (JWT)

## Features
- **User Authentication**: Secure Login & Registration using JWT.
- **Role-Based Access**: User and Admin dashboards.
- **Secure Upload**: Files are encrypted using AES-256 before being uploaded to AWS S3.
- **Secure Download**: Files are retrieved from S3 and decrypted on-the-fly for authorized users.
- **Audit Logs**: Download history tracking.

## Architecture
- Presentation Layer: React SPA.
- Business Logic Layer: Spring Boot Controllers and Services.
- Data Access Layer: Spring Data JPA Repositories.
- Cloud Layer: AWS S3 Bucket storage.

## Important Links
- See `InstallationGuide.md` for local setup steps.
- See `TestingGuide.md` for API endpoint tests.
- See `DeploymentGuide.md` for cloud deployment instructions.
