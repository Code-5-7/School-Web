# EduManage Backend (Local Production - Sequelize + PostgreSQL)

## What you get
- Sequelize models & migrations for: roles, users, teachers, students, classes, teacher_classes
- Seeder to populate demo data (admin/teacher/student)
- Simple Express server to verify DB connectivity
- Instructions to run locally (no Docker)

## Quick setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a PostgreSQL database (example):
   ```sql
   CREATE DATABASE edumanage;
   ```

3. Create a `.env` file in the project root with:
   ```env
   NODE_ENV=development
   DB_HOST=127.0.0.1
   DB_PORT=5432
   DB_USER=your_pg_user
   DB_PASS=your_pg_password
   DB_NAME=edumanage
   PORT=4000
   ```

4. Run migrations:
   ```bash
   npx sequelize-cli db:migrate
   ```

5. Run seeders (demo data):
   ```bash
   npx sequelize-cli db:seed:all
   ```

6. Start app:
   ```bash
   npm run dev
   ```

## Notes
- Passwords in the demo are hashed (`admin123`, `teacher123`, `student123`).
- For production, set a secure DB user and use environment variables appropriately.
- Consider adding validation, request sanitization, and more controllers/routes as next steps.
