# Akfamakon Backend

Express + MongoDB API that powers akfamakon.uz. Handles admin auth, content sections (news, services, partners, banners, sliders, portfolios, products, receptions), visitor statistics, and file uploads to AWS S3 while also serving the built frontend from `dist/`.

## Stack
- Node.js 20+, Express, Mongoose, JWT auth, bcrypt
- AWS S3 uploads via `multer-s3`
- Helmet, CORS, body parsing middleware

## Getting Started
1. Create `.env` (see below) if it does not exist.
2. `npm install`
3. `npm start` (default port 3000, see `PORT`).

### Required environment
```
PORT=3000
DB_URI=mongodb+srv://...
SECRET=super-secret-jwt
S3_ACCESS_KEY_ID=...
S3_SECRET_ACCESS_KEY=...
S3_BUCKET_REGION=eu-central-1
S3_BUCKET_NAME=akfamakon-assets
```

## API Surface
- `POST /api/auth/register|login`, `PUT /api/auth/change-password`, profile update and `GET /api/auth/my-data`
- CRUD groups for `file`, `partners`, `service`, `product`, `portfolio`, `news`, `slider`, `banner`, `reception`, `statistics`, `visit`
- `settings` exposes global site configuration
- Upload endpoints stream files directly to S3 using folder params; `FileController.DeleteMany` keeps DB/S3 in sync.

All protected routes require `Authorization: Bearer <token>` verified by `AuthMiddleware`. Content schemas in `models/` provide multi-language fields where applicable.