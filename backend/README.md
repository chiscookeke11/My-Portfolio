# Portfolio payment API

This folder is deployed as a separate Vercel project from the portfolio frontend.

## Vercel project setup

1. Import the same GitHub repository into Vercel as a **new project**.
2. Set **Root Directory** to `backend`.
3. Deploy the project. Vercel detects the functions under `api/`.
4. Add these environment variables to the backend Vercel project:
   - `CRYPTOMUS_MERCHANT_UUID`
   - `CRYPTOMUS_PAYMENT_API_KEY`
   - `FRONTEND_URL=https://www.okekechinedu.xyz`
   - `BACKEND_URL=https://YOUR-BACKEND-PROJECT.vercel.app`
5. Redeploy after setting the variables.

The invoice endpoint is `https://YOUR-BACKEND-PROJECT.vercel.app/api/cryptomus/create-invoice`.
The Cryptomus callback is `https://YOUR-BACKEND-PROJECT.vercel.app/api/cryptomus/webhook`.

## Frontend setup

Set `VITE_API_BASE_URL` in the frontend Vercel project to the backend project's base URL, without a trailing slash. For local development, put the same variable in the frontend `.env.local`.

The API accepts a service ID and customer details. Prices are resolved from the backend catalogue; client-submitted prices are never trusted.

## Important

The webhook verifies Cryptomus signatures and logs verified payment events. It does not yet persist orders to a database or provide an order-management dashboard.
