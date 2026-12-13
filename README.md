# On The Way · Website

The public website: home, services, how it works, find, fees, safety, FAQ, about, contact, become a worker or traveller, post a task, terms and privacy. Bangla and English (`/bn/…`, `/en/…`).

The project has three repos:

| Repo | What it holds |
|---|---|
| [on-the-way-website](https://github.com/tanvir15437/on-the-way-website) | This site |
| [on-the-way-merchant](https://github.com/tanvir15437/on-the-way-merchant) | Merchant dashboard, log in and sign up |
| [on-the-way-backend](https://github.com/tanvir15437/on-the-way-backend) | API |

## Run it

```bash
npm install
cp .env.example .env.local   # addresses of the website and the merchant dashboard
npm run dev                  # http://localhost:3000
```

Log in, sign up and the account pages live in the merchant dashboard. Links to them use `NEXT_PUBLIC_MERCHANT_URL`; run that repo too (port 3001) to follow them locally. Every route of both apps is listed in `src/config/routes.ts`, and `href()` adds the other app's address when a page belongs to it.

The history before the split (December 2026) is the history of the former `on-the-way` repo.
