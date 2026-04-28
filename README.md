This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## How to Run This on Your Laptop

To view and edit the website on your laptop:

1. Open a terminal in this folder.
2. Run the following command:
```bash
npm run dev
```
3. Open your browser and go to [http://localhost:3000](http://localhost:3000)

## How to Publish to Cloudflare Pages (Free)

I have configured the project for a **static export**, making it 100% compatible with Cloudflare Pages.

1. **Push to GitHub**: Make sure this folder is pushed to a GitHub repository.
2. **Log into Cloudflare**: Go to the Cloudflare Dashboard and click on **"Workers & Pages"** on the left sidebar.
3. **Create Project**: Click the blue **"Create application"** button, then select the **"Pages"** tab, and click **"Connect to Git"**.
4. **Select Repository**: Select your GitHub account and choose the repository where this code lives.
5. **Setup Build Settings**: 
   - Framework preset: `Next.js`
   - Build command: `npm run build`
   - Build output directory: `out`
6. Click **Save and Deploy**. Cloudflare will now build and publish your site!

## Connecting Your Custom Domain

Once the site is published on Cloudflare Pages:
1. Go to your Pages project in the Cloudflare Dashboard.
2. Click on the **"Custom Domains"** tab.
3. Click **"Set up a custom domain"**.
4. Type your domain name (e.g., `arrowmedia.in` or `www.arrowmedia.in`) and click Continue.
5. Cloudflare will automatically add the correct DNS records if your domain is managed by Cloudflare. If it's managed elsewhere (like GoDaddy), it will give you a `CNAME` record to copy and paste into your domain provider's DNS settings.
