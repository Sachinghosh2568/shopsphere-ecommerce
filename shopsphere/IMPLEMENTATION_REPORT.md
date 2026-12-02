# Implementation Report — ShopSphere

## Implemented in starter
- JWT authentication with bcrypt password hashing.
- Role-based route guards for admin/sales/user and seller ownership checks.
- Product create/read/update/delete; public keyword/category/price filtering.
- Signed Cloudinary upload flow, direct browser upload, secure image URL stored.
- User-specific cart and wishlist endpoints.
- Razorpay test-order creation and backend HMAC signature verification.
- Order creation after verified payment; order access filters by role.
- Admin basic sales/order statistics.
- React responsive storefront and basic auth/product/cart screens.

## Design
MongoDB collections: Users, Products, Carts, Wishlists and Orders. Products reference their seller/owner. Orders snapshot item name, price, quantity and seller to preserve order history if product details later change.

## Security decisions
- Passwords are hashed with bcrypt (12 rounds).
- JWT secret and third-party credentials are environment variables.
- Registration cannot self-assign admin or sales roles.
- Role and product-owner checks run on the backend.
- Payment signature is verified server-side before an order is persisted.

## Known limitations / remaining validation
- Configure MongoDB, Cloudinary and Razorpay test credentials.
- Create throwaway admin/sales/user test accounts and verify all permissions.
- Add full admin role-management interface and complete dashboard/order UI.
- Test stock validation, payment replay/idempotency, duplicate webhook/callback handling and failed-payment states.
- Run live end-to-end test after Render/Vercel deployment.
- Add screenshots and actual repository/live URLs to README after deployment.
