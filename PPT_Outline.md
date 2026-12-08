# SecureVault - PowerPoint Outline (10-12 Slides)

**Slide 1: Title Slide**
- Project Title: SecureVault – Secure File Upload, Encryption & Sharing System
- Subtitle: A Cloud-based Cyber Security Web Application
- Presented By: [Your Name]
- Guided By: [Guide's Name]

**Slide 2: Introduction**
- What is SecureVault? 
- A web application for secure file storage.
- Addresses data breaches by ensuring files are encrypted before leaving the client/server to the cloud.

**Slide 3: Problem Statement**
- Cloud storage providers have access to your raw files.
- Unauthorized access and data leaks.
- Need for a zero-trust model where data is encrypted at rest and in transit.

**Slide 4: Objectives**
- Implement AES-256 for file encryption.
- Use AWS S3 for scalable cloud storage.
- Secure API endpoints using JWT and Spring Security.
- Provide Role-Based Access Control (RBAC).

**Slide 5: System Architecture**
- Diagram Description:
  - React.js Frontend (Client)
  - Spring Boot Backend (REST API)
  - MySQL Database (Metadata Storage)
  - AWS S3 (Encrypted Blob Storage)

**Slide 6: Technology Stack**
- Frontend: React.js, Bootstrap 5
- Backend: Java 21, Spring Boot 3
- Database: MySQL 8
- Security: Spring Security, JWT, AES-256, BCrypt
- Cloud: AWS S3 SDK

**Slide 7: Security Features Implemented**
- Authentication vs Authorization (JWT)
- Password Hashing (BCrypt)
- AES-256 Symmetric Encryption
- Preventing SQL Injection (Hibernate ORM)
- CORS and CSRF Protection

**Slide 8: Workflow (File Upload)**
1. User logs in -> gets JWT.
2. User selects a file in React dashboard.
3. Spring Boot receives file, validates it.
4. AesUtils encrypts file byte-stream.
5. Encrypted bytes sent to AWS S3.
6. DB stores metadata (s3_url, original_name).

**Slide 9: Workflow (File Download)**
1. User requests download.
2. Spring Boot checks authorization & DB.
3. Fetches encrypted bytes from AWS S3.
4. AesUtils decrypts bytes using secret key.
5. Decrypted file streamed to React frontend.

**Slide 10: Future Enhancements**
- Implement Asymmetric Encryption (RSA) for sharing files securely between two users.
- Add Multi-Factor Authentication (MFA).
- Implement File expiration links.

**Slide 11: Conclusion**
- Successfully demonstrated a robust, secure, and cloud-ready application.
- Learned enterprise-level Java and Cyber Security principles.

**Slide 12: Q&A**
- Thank You!
- Any Questions?
