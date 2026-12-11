# Pooja Vidhi frontend

Next.js 16 frontend for booking poojas with trusted pandits. It uses the REST API in `../backend`.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Set `NEXT_PUBLIC_API_URL` in `.env.local` only if the backend is not at `http://localhost:5000/api`.

## SEO and production setup

The public pooja and pandit pages are server-rendered and included in the sitemap. Before deploying, configure these environment variables in the hosting provider:

- `NEXT_PUBLIC_SITE_URL=https://pooja-vidhi-fe.vercel.app`
- `NEXT_PUBLIC_API_URL=https://<your-production-backend>/api`

The backend must be reachable by the Next.js server and allow unauthenticated `GET /poojas` and `GET /pandits` requests for public listings. After deployment, check `/robots.txt` and `/sitemap.xml`, then add the site to Google Search Console and submit the sitemap.
