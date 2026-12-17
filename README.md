# Joe Joseph · Developer Portfolio

A dark-first personal portfolio built with **React 19, Vite, Tailwind CSS 4, Framer Motion and Lucide icons**.

Sections: hero (animated roles + code editor visual), about, skills, projects, experience timeline, education, certifications, contact form, footer. Also includes a boot loader, dark/light theme toggle, mobile menu, scroll progress bar, back-to-top button, custom 404 page, favicon, SEO / Open Graph metadata and a downloadable resume.

## Run it locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```bash
npm run build      # production build into dist/
npm run preview    # serve the production build at http://localhost:4173
npm run lint       # ESLint
```

## Make it yours

Almost everything lives in **`src/data/config.js`**:

| What | Where |
| --- | --- |
| Name, headline, rotating roles, intro | `profile` |
| Email, GitHub, LinkedIn | `links` |
| About text and interests | `about` |
| Skill groups | `skillGroups` |
| Projects (description, tags, repo, demo, screenshot) | `projects` |
| Internships / jobs | `experience` |
| Degree, institution, year, details | `education` |
| Certifications | `certifications` |

Any value left as `null` shows on the page as a dashed **"Add …"** marker, so you can see what's still missing. Nothing on the site is invented: experience, certifications, institution and links are placeholders until you fill them in.

**Other files to replace**

- `public/resume.pdf`: a one-page placeholder. Drop in your real resume with the same name.
- `public/profile.jpg` (optional): add a square photo, then set `profile.photo: 'profile.jpg'`.
- Project screenshots (optional): put images in `public/projects/` (WebP recommended, ~1200×750) and set `image: 'projects/your-file.webp'` on the project. Otherwise the built-in illustrations are used.
- `public/og-image.jpg`: the link-preview image for social media.
- `index.html`: after your first deploy, replace `https://joe-joseph.vercel.app/` in the canonical, `og:url` and `og:image` tags with your real domain.

**Contact form**

The form validates name, email, subject and message. To deliver messages:

- Set `links.email` and the form opens the visitor's email app with the message filled in, **or**
- Create a free form at [Formspree](https://formspree.io), then set `formEndpoint` to its URL (e.g. `https://formspree.io/f/abcdwxyz`) to send messages directly without leaving the page.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In [Vercel](https://vercel.com/new), import the repository. It detects Vite automatically (settings are also pinned in `vercel.json`: build `npm run build`, output `dist`).
3. Click **Deploy**.

Or from the command line:

```bash
npm i -g vercel
vercel           # preview deployment
vercel --prod    # production
```

Unknown URLs are served `dist/404.html`, the custom not-found page.

## Project structure

```
├─ index.html              # SEO, Open Graph, JSON-LD, theme bootstrap, boot loader
├─ 404.html                # Not-found entry
├─ public/                 # favicon, resume.pdf, og-image.jpg
├─ scripts/make-placeholder-resume.mjs
└─ src/
   ├─ data/config.js       # ← all personal content
   ├─ hooks/               # useTheme, useActiveSection
   ├─ lib/motion.js        # shared easing
   ├─ components/          # Navbar, Hero, About, Skills, Projects, Experience,
   │                       # Education, Contact, Footer, NotFound, …
   ├─ App.jsx
   ├─ main.jsx             # app entry + loader fade-out
   ├─ notfound.jsx         # 404 entry
   └─ index.css            # Tailwind theme tokens (dark + light), utilities
```

## Notes

- Animations respect the operating system's **reduce motion** setting.
- The theme choice is remembered in `localStorage`; dark is the default.
- Fonts: Geist and Geist Mono from Google Fonts.
