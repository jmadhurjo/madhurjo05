# Jannatul Maowa Madhurjo — Portfolio Website

Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion + Lucide icons. Ready to deploy on Vercel.

## 1. Required software

- **Node.js 20 or newer** (https://nodejs.org) — includes npm
- A code editor such as VS Code (optional but helpful)

## 2. Run locally

```bash
npm install
npm run dev        # development: http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
```

## 3. Edit your information

All content lives in `src/data/`:

| File | What it controls |
| --- | --- |
| `profile.ts` | Name, title, email, WhatsApp, About text, skills, experience, education, training |
| `services.ts` | The 16 service cards and their WhatsApp messages |
| `projects.ts` | Portfolio images and categories |
| `social-links.ts` | Facebook, LinkedIn, Instagram, WhatsApp links |

Colors are defined as variables at the top of `src/app/globals.css` (light and dark values).

### Your profile photo

Your original photo is used exactly as uploaded: `public/images/profile-photo.png` (a byte-for-byte copy, not resized, compressed or converted). It is displayed in full with `object-fit: contain`, so nothing is cropped. To replace it later, overwrite that file (keep the same name) and update `photoSize` in `src/data/profile.ts` if the dimensions change.

## 4. Add new portfolio images

1. Copy the image into `public/images/portfolio/`.
2. Open `src/data/projects.ts` and add an entry:

```ts
{
  id: "my-new-design",
  title: "Birthday Invitation",
  category: "Invitation & Visiting Card",   // must match one of the categories
  src: "/images/portfolio/my-new-design.jpg",
  alt: "Short description of the design",
  width: 1200,   // the image's real pixel width
  height: 1600,  // the image's real pixel height
},
```

Categories with no images show a friendly "no designs yet" message. Only add your own work.

## 5. Change social media links

Edit `src/data/social-links.ts`.

**Instagram:** no URL was provided, so the Instagram icon is hidden. When you have the real link, set `NEXT_PUBLIC_INSTAGRAM_URL` (see below) or paste it into `social-links.ts`. The icon then appears automatically in the Contact section and Footer.

## 6. Environment variables

Copy `.env.example` to `.env.local` for local use. On Vercel, add the same names under **Project → Settings → Environment Variables**, then redeploy.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your live URL (e.g. `https://yourdomain.com`). Used for canonical URL, sitemap and social previews |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | Contact form endpoint |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 Measurement ID |
| `NEXT_PUBLIC_INSTAGRAM_URL` | Instagram profile URL |

## 7. Configure the contact form (Formspree)

1. Create a free account at https://formspree.io and click **New Form**.
2. Use your email address as the recipient and confirm it.
3. Copy the form endpoint, which looks like `https://formspree.io/f/xxxxxxxx`.
4. Set it as `NEXT_PUBLIC_FORMSPREE_ENDPOINT` and redeploy.

Until this is set, the form shows a notice that it is not connected and directs visitors to email or WhatsApp. It never pretends a message was sent. Spam protection: a hidden honeypot field (and you can enable reCAPTCHA in your Formspree dashboard).

## 8. Google Analytics 4

1. In Google Analytics, create a GA4 property and a Web data stream.
2. Copy the Measurement ID (`G-XXXXXXXXXX`).
3. Set `NEXT_PUBLIC_GA_ID` and redeploy.

If the variable is empty or invalid, analytics stays completely off.

## 9. Deploy to Vercel

1. Create a free account at https://vercel.com and a GitHub account if you do not have one.
2. Create a new GitHub repository and upload this project (without `node_modules`; `.gitignore` already excludes it).
3. In Vercel choose **Add New → Project**, import the repository. Framework preset: **Next.js** (auto-detected). No build settings need changing.
4. Add the environment variables from section 6, then click **Deploy**.

Alternative with the CLI: `npm i -g vercel`, then run `vercel` in this folder.

## 10. Connect a custom domain

1. Buy a domain from any registrar.
2. In Vercel open **Project → Settings → Domains → Add**, and enter your domain.
3. Add the DNS records Vercel shows (an `A` record for the root domain, a `CNAME` for `www`) at your registrar.
4. When it shows as valid, set `NEXT_PUBLIC_SITE_URL` to `https://yourdomain.com` and redeploy so canonical URLs, sitemap and previews use it.

## Notes

- **Email address:** the website uses `jmadhurjo1026@gmail.com`. Your flyer image shows `jmadhurjo05@gmail.com`. That image is displayed unchanged; if the flyer email is the correct one, update `email` in `src/data/profile.ts`.
- **Fonts** (Inter and Playfair Display) are bundled via npm, so no external font requests are made.
- **SEO:** metadata, Open Graph, Twitter card, JSON-LD (Person), `robots.txt` and `sitemap.xml` are generated automatically. The sitemap stays empty until a site URL is known.
- **Not included by design:** pricing, testimonials, ratings, statistics, a blog, a CV download button.
- Not yet provided, so not shown: CGPA, training certificate, Instagram link.
