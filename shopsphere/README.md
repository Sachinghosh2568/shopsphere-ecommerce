# ShopSphere — Role-Based E-Commerce Platform

Full-stack e-commerce assessment project. Stack: React + Vite, Express/Node.js, MongoDB Atlas, JWT, bcrypt, Cloudinary and Razorpay Test Mode.

## Features
- Register/login with bcrypt password hashing and JWT sessions.
- Backend role guards (`admin`, `sales`, `user`). Registration always creates a `user`; elevated roles are assigned by an administrator in the database.
- Public product listing, keyword search and category filtering.
- Product create/update/delete with backend seller ownership checks.
- Cloudinary signed image upload: API returns a short-lived signed upload payload; browser uploads image directly to Cloudinary; only secure URL is stored in MongoDB.
- Cart with quantity changes, wishlist add/remove, Razorpay order creation and HMAC signature verification.
- Order records; users see own orders, sales role sees orders with their products, admins see all; basic admin stats.

## Local setup
Prerequisites: Node 18+, MongoDB Atlas (or local MongoDB), Cloudinary account and Razorpay account.

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
Set backend environment variables in `backend/.env`. Then in another terminal:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Frontend defaults to `http://localhost:5173`, backend to `http://localhost:5000`.

## Environment variables
Backend: `PORT`, `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`.
Frontend: `VITE_API_URL`.
Never commit `.env` or real credentials. See `backend/.env.example` and `frontend/.env.example`.

## Roles and test accounts
For safety, public registration creates only the `user` role. Create three accounts via `/api/auth/register`, then promote the test admin and sales accounts in MongoDB Atlas Data Explorer (replace email values):

```javascript
db.users.updateOne({ email: "admin@example.com" }, { $set: { role: "admin" } });
db.users.updateOne({ email: "sales@example.com" }, { $set: { role: "sales" } });
```

Use the passwords you registered. Do not publish real credentials. Put assessment-only credentials in a private submission note or README only if the recruiter explicitly requests them; use throwaway test accounts.

## Deployment
### Render (backend)
- Push repository to GitHub.
- Create a Render Web Service, root directory `backend`.
- Build command: `npm install`; start command: `npm start`.
- Add backend environment variables from `.env.example`; set `CLIENT_URL` to the deployed Vercel frontend origin.
- Health check: `/api/health`.

### Vercel (frontend)
- Import same GitHub repository; root directory `frontend`.
- Add `VITE_API_URL=https://YOUR-RENDER-SERVICE.onrender.com/api`.
- Deploy; update backend `CLIENT_URL` to the exact Vercel origin and redeploy backend.

## Razorpay test mode
Use test-mode keys from Razorpay Dashboard only. Do not use live keys or make real transactions. Test checkout requires the Razorpay checkout script and configured keys.

## Git workflow (required)
Suggested milestone commits:
1. `chore: scaffold frontend and backend`
2. `feat: add user authentication and jwt middleware`
3. `feat: add product models and role-protected crud`
4. `feat: integrate cloudinary signed image uploads`
5. `feat: add cart and wishlist endpoints`
6. `feat: add razorpay test checkout and verification`
7. `feat: add order history and admin stats`
8. `feat: build responsive storefront and role navigation`
9. `docs: add setup and deployment guide`

Create a feature branch, push it, open a Pull Request into `main`, merge it, and ensure the PR appears in GitHub.

## Feature completion / implementation report
- Authentication: bcrypt hashes passwords; JWT is issued on login; auth middleware validates tokens.
- RBAC: server-side role middleware protects seller/admin actions; seller ownership checked for product mutations.
- Products: CRUD, search and category/price filtering on API.
- Images: browser uploads to Cloudinary using backend-generated signature; database stores image URL.
- Wishlist/cart: API persists user-specific items and cart quantities.
- Payment: backend creates Razorpay order and verifies payment signature before order creation and cart clearing.
- Orders: stored after verified payment; API filters by user or seller role; admin stats endpoint.
- Limitations to finish/verify before submission: run full end-to-end testing, add dedicated dashboard/order UI and admin user-role UI, verify inventory/stock handling and duplicate-payment protection, configure provider accounts, capture 2–3 screenshots, and deploy. This starter is not yet a deployed or fully verified production system.

## URLs
- Frontend: add your actual Vercel URL after deployment.
- Backend: add your actual Render URL after deployment.
- Repository: add your GitHub URL after pushing.
