# hethmaheswari.com

Personal site built with [Astro](https://astro.build). Static, fast, and set up for Google indexing (sitemap, robots.txt, canonical URLs, Open Graph and structured data).

## Run it on your computer

Install Node.js 20 or newer, then:

```bash
npm install
npm run dev        # opens http://localhost:4321, updates live as you edit
```

In dev mode, the green "todo" boxes on project pages show you what to fill in. They're hidden on the live site.

## Where things live

| What | File |
|---|---|
| Home page text, email, social links | `src/pages/index.astro` (edit `EMAIL` and `LINKS` at the top) |
| Projects | `src/content/projects/*.md`, one file per project |
| Colours and fonts | `src/styles/global.css` (the `:root` block) |
| Nav and footer | `src/layouts/Base.astro` |
| Images | `public/images/<project>/...`, referenced as `/images/<project>/photo.jpg` |

## Add a project

1. Copy any file in `src/content/projects/` and rename it, for example `robotic-arm-v2.md`. The file name becomes the URL: `/projects/robotic-arm-v2/`.
2. Edit the header between the `---` lines:
   - `status`: `Built`, `In progress` or `Planned`
   - `featured: true` puts it on the home page (top 3 by `order`)
   - `cover: /images/robotic-arm-v2/cover.jpg` sets the card image
   - `video`: a YouTube **embed** URL (`https://www.youtube.com/embed/VIDEO_ID`)
3. Write the page in Markdown. Every `## Heading` shows up in the side menu automatically.

Images in the body: `![Wiring diagram](/images/aeroguard/wiring.png)`. Keep photos under ~400 KB (export JPGs at 1600px wide).

## Deploy (Vercel, free)

1. Create a GitHub repo and push this folder:
   ```bash
   git init && git add . && git commit -m "First version of site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/hethmaheswari.com.git
   git push -u origin main
   ```
2. Sign in at vercel.com with GitHub, choose **Add New → Project**, and import the repo. It detects Astro on its own; click **Deploy**.
3. In the project, open **Settings → Domains**, add `hethmaheswari.com` and `www.hethmaheswari.com`, and copy the DNS records Vercel shows into your domain registrar's DNS settings. It usually goes live within an hour.

After that, every `git push` updates the site automatically.

## Google Search Console and Bing Webmaster Tools

Ownership is handled through Cloudflare, so no verification environment variables or verification meta tags are required.

1. Submit `https://hethmaheswari.com/sitemap-index.xml` in Google Search Console under **Sitemaps**.
2. Submit the same sitemap URL in Bing Webmaster Tools.
3. Optionally request indexing or crawling for `/`, `/projects/`, `/experiences/`, and `/credentials/`.

The site also declares `Sitemap: https://hethmaheswari.com/sitemap-index.xml` in `/robots.txt`, allowing both search engines to discover it while crawling. Indexing usually takes several days to a few weeks.
