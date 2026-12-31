# LuxeMart

A demo shop with an admin portal. There is no database or server: sample data ships with the app, and every change is saved in the visitor's own browser.

## Run it

```bash
npm install
npm run dev
```

Shop: http://localhost:3000. Admin: http://localhost:3000/admin

| | Sign-in |
| --- | --- |
| Admin | `admin@luxemart.com` / `Admin123!` |
| Sample customer | `charlotte.hughes@example.com`, no password |

Discount code: `WELCOME10`, 10% off orders of £50 or more.

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Good to know

- **Data stays in one browser.** Another browser or device starts from the sample data. Reset it in Admin, Settings.
- **Sign-in is for show.** The admin password is in the code that reaches the browser. Don't protect anything real with it.
- **No payments.** Checkout never asks for card details.
- **Uploaded images** are shrunk and kept in browser storage, which holds about 5 MB in total.
- **Policies are placeholders.** Have them reviewed before trading.

## Where things are

| Folder | Holds |
| --- | --- |
| `src/app/(shop)` | Shop pages |
| `src/app/admin` | Admin pages |
| `src/components` | Interface, grouped by shop, admin and shared |
| `src/data` | Sample products, orders, customers and settings |
| `src/stores` | Saved state |
| `src/services` | Actions such as placing an order |
| `src/lib` | Pricing, storage, validation and reporting |

The store name, contact details, delivery rates and banners are edited in Admin, Settings. Their defaults are in `src/data/settings.ts`.

Photo credits are in `public/images/CREDITS.md`.
