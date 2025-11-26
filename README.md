# Dnyx-Blog

A simple blog built using **Next.js (App Router)** and **Tailwind CSS**, showcasing:
- Pages & layouts
- Dynamic routing
- Static blog posts
- Reusable components
- Clean UI with Tailwind

This project was created as part of a development task to demonstrate basic full-stack workflow:  
Next.js ➝ GitHub ➝ Vercel Deployment.

---

## 🚀 Live Demo

🔗 **Production URL:**  
https://dnyx-blog-gqrr8746n-dinesh-ss-projects-77d974fe.vercel.app

---

## 📦 GitHub Repository

🔗 https://github.com/Dinz-S/Dnyx-Blog

---

## 🛠 Technologies Used

- **Next.js 14+** (App Router)
- **React**
- **Tailwind CSS**
- **TypeScript**
- **Vercel Hosting**
- **Git & GitHub** for version control

---

## 📂 Project Structure

Dnyx-Blog/
│── app/
│ ├── layout.tsx
│ ├── page.tsx → Home Page
│ ├── about/
│ │ └── page.tsx → About Page
│ ├── blog/
│ │ ├── page.tsx → Blog List Page
│ │ ├── loading.tsx → Loader for blog pages
│ │ └── [slug]/
│ │ └── page.tsx → Dynamic Post Page
│── components/
│ └── Navbar.tsx
│── posts.ts → Static posts data
│── styles/globals.css
│── package.json
│── tailwind.config.js
│── tsconfig.json

yaml
Copy code

---

## 📝 Pages & Routing

### `/` – Home
- Title + Welcome text  
- Button linking to Blog

### `/about`
- Small description about the author

### `/blog`
- Lists blog posts from a static array  
- Each post card has: Title, Excerpt, Category badge, Read More link

### `/blog/[slug]`
- Dynamic blog post page  
- Uses `params.slug` to render individual posts  
- Displays full content  
- “Back to Blog” link

---

## ⚙️ How to Run Locally

```bash
# Clone the repo
git clone https://github.com/Dinz-S/Dnyx-Blog

# Move into project folder
cd Dnyx-Blog

# Install dependencies
npm install

# Run dev server
npm run dev
Visit:
👉 http://localhost:3000

🚀 Deployment
This project is deployed using Vercel.

To redeploy manually:

bash
Copy code
vercel --prod
Automatic deployments are enabled when pushing changes to GitHub.

📌 Features Implemented
✔ Next.js 14 App Router
✔ Tailwind CSS styling
✔ Active navbar highlighting
✔ Blog list + dynamic blog pages
✔ Static posts
✔ Category badges
✔ Loading state for dynamic routes
✔ Metadata for SEO
✔ Deployed on Vercel

✨ Future Improvements (Optional)
Blog search

Markdown support

Dark mode

Pagination

Admin panel for posts

👨‍💻 Author
Dinesh S
GitHub: https://github.com/Dinz-S
