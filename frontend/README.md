# ReMart Frontend

## Local setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Vite serves the application at `http://localhost:5173` by default.

Create a production build:

```bash
npm run build
npm run preview
```

## Docker

```bash
docker build -t remart-frontend ./frontend
docker run --rm -p 3000:80 remart-frontend
```

The Nginx container proxies `/api` and `/uploads` to `backend:8080` and provides the React Router fallback.

## Environment

- `VITE_API_BASE_URL`: backend API base URL. Development default: `http://localhost:8080/api`.
- `VITE_ASSET_BASE_URL`: image origin. Development default: `http://localhost:8080`; Docker builds use an empty value for relative paths.

## API contract status

The repository's `docs/API-CONTRACT.md` is empty, so endpoint and response shapes cannot be verified. The service layer currently uses conventional ReMart REST routes and reads successful payloads through `response.data.data`. Backend owners must confirm these routes and field names before integration sign-off:

- Auth: `/auth/login`, `/auth/register`
- Products: `/products`, `/products/{id}`, `/products/my-listings`, `/products/{id}/sold`, `/products/{id}/contact`
- Categories: `/categories`
- Wishlist: `/wishlist`, `/wishlist/{productId}`
- User: `/users/me`

The UI intentionally does not contain hard-coded products, categories, profiles, or wishlist data. Missing/failed data is shown with skeleton, empty, or error states.

## Multipart contract

Product creation and update use `FormData` without manually setting the multipart boundary:

- Product JSON: `product` field, `application/json` Blob
- New images: one `images` field per file

## Frontend testing checklist

- Home page loads navigation, categories, fresh listings, and footer.
- Mobile navigation and filter drawer fit small screens.
- Listing search, category, price, location, condition, and sort update API parameters.
- Pagination changes the requested page.
- Card image, title, price, location, date, condition, wishlist, and sold state render correctly.
- Product details show gallery thumbnails and details.
- Seller phone appears only after authenticated contact action.
- Login validation, loading, show/hide password, and protected-route redirect work.
- Registration checks required fields and matching passwords.
- Sell form validates, previews/removes images, drag-and-drops files, and sends multipart data.
- Edit form loads existing data and reuses the creation form.
- My Listings available/sold tabs, edit, sold, delete, and confirmation dialog work.
- Wishlist add/remove and removal from saved products work.
- Profile edit and logout work.
- 401, 403, 404, and validation responses display safely.
- 404 route renders the custom not-found page.

## Integration testing

1. Start PostgreSQL/database and Spring Boot backend on port `8080`.
2. Confirm `VITE_API_BASE_URL=http://localhost:8080/api` and `VITE_ASSET_BASE_URL=http://localhost:8080`.
3. Start the frontend with `npm run dev`.
4. Use browser network tools to verify `response.data.data` payload handling.
5. Confirm API route names and response fields against the backend implementation.
6. Register and log in, verify the JWT is stored in `sessionStorage`, and verify logout and expiration clear it.
7. Upload a product and inspect the request: `product` must be an `application/json` Blob and image files must be `images`.
8. Test listing filters and pagination with the real API.
9. Test authenticated contact, wishlist, edit/delete/sold, profile, and image replacement flows.
10. Run `npm run build`, then verify SPA routing and Nginx `/api` and `/uploads` proxies in Docker.
