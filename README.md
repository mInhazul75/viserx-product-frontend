# VISER X product showcase

Next.js frontend for the Product Management API.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Set `NEXT_PUBLIC_API_URL` in `.env.local` to the API base URL. The API must be running.

| Page | Purpose |
| --- | --- |
| `/` | Products in category tabs, open to everyone |
| `/products/[slug]` | Product details, open to everyone |
| `/user/login` | Log in with an API user |
| `/user/dashboard` | Create, update and delete products |

## Test account

| Email | Password |
| --- | --- |
| `viserx@gmail.com` | `123456` |

The account comes with the API's sample database. Users can edit and delete only the products they created, so add a product first to try both. On other products the API responds with "This action is unauthorized."
