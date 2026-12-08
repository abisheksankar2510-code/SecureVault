# API Testing Guide (Postman)

## 1. Authentication

### Register
- **Method**: POST
- **URL**: `http://localhost:8080/api/auth/register`
- **Body** (JSON):
  ```json
  {
      "username": "john_doe",
      "email": "john@example.com",
      "password": "Password123",
      "role": "ROLE_USER"
  }
  ```

### Login
- **Method**: POST
- **URL**: `http://localhost:8080/api/auth/login`
- **Body** (JSON):
  ```json
  {
      "username": "john_doe",
      "password": "Password123"
  }
  ```
- **Response**: Copy the `token` from the response.

## 2. Setting Up Authorization in Postman
For all subsequent requests, go to the **Authorization** tab in Postman:
- Type: **Bearer Token**
- Token: *Paste the copied token here*

## 3. File Operations

### Upload File
- **Method**: POST
- **URL**: `http://localhost:8080/api/files/upload`
- **Body**: Select `form-data`
  - Key: `file` (Change type to 'File')
  - Value: *Select a file from your computer*

### Get All User Files
- **Method**: GET
- **URL**: `http://localhost:8080/api/files`

### Download File
- **Method**: GET
- **URL**: `http://localhost:8080/api/files/download/{file_id}`
- *Note: In Postman, click "Send and Download" instead of "Send" to save the file properly.*

### Delete File
- **Method**: DELETE
- **URL**: `http://localhost:8080/api/files/{file_id}`
