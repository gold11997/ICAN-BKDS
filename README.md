# 🏛️ ICAN Bonny Kingdom & District Society — Official Web Portal

> **Promoting Excellence, Professionalism, and Integrity in Accounting within the Bonny Kingdom, the economic heart of Rivers State, Nigeria.**

---

## 📋 Table of Contents

- [About the Project](#-about-the-project)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Database Setup](#-database-setup)
- [Available Scripts](#-available-scripts)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## 📌 About the Project

This is the official web portal for the **ICAN Bonny Kingdom & District Society (ICAN BKDS)** — a district chapter of the Institute of Chartered Accountants of Nigeria (ICAN). The platform serves as a comprehensive hub for members, providing:

- Public-facing information about the society's mission, vision, and activities
- A secure **member portal** for registration, login, and profile management
- **Online payments** for annual subscriptions and levies via Paystack
- An **e-voting system** for district elections
- A **technical sessions library** for professional development resources

**Mission:** To produce world-class Chartered Accountants and continually enhance their ethical standards and technical competence in the public interest.

**Vision:** To be a leading global professional body.

**Motto:** *"Accuracy and Integrity."*

---

## ✨ Features

| Feature | Description |
|---|---|
| 🏠 **Landing Page** | Animated hero, stats section, mission & vision, activities marquee |
| 📖 **About Us** | Detailed information about the society and leadership |
| 👥 **Member Directory** | Browse registered members of the district |
| 🔐 **Auth Portal** | Secure sign-up and login for members |
| 📝 **Membership Registration** | Online membership application form |
| 💳 **Payments** | Paystack-integrated payment gateway for subscriptions & levies |
| 🗳️ **E-Voting** | Anonymous, secure election system for district officers |
| 📚 **Technical Sessions** | Library of professional development session recordings |
| 💬 **Contact Us** | Contact form for enquiries |
| 📊 **Dashboard** | Member dashboard for profile and activity overview |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) |
| **UI** | React 19 + Vanilla CSS (custom design system) |
| **Backend / DB** | [Supabase](https://supabase.com/) (PostgreSQL + Auth + RLS) |
| **Payments** | [Paystack](https://paystack.com/) |
| **Notifications** | [React Hot Toast](https://react-hot-toast.com/) |
| **Linting** | ESLint 9 (Next.js config) |
| **Deployment** | [Vercel](https://vercel.com/) *(recommended)* |

---

## 📁 Project Structure

```
ICAN_BKDS/
├── public/
│   └── images/               # Static images (hero, gallery, etc.)
├── src/
│   ├── app/
│   │   ├── about-us/         # About the society page
│   │   ├── auth/             # Login & sign-up pages
│   │   ├── contact-us/       # Contact form page
│   │   ├── dashboard/        # Member dashboard
│   │   ├── evoting/          # E-voting system
│   │   ├── insight/          # Gallery / activities page
│   │   ├── members/          # Member directory
│   │   ├── membership/       # Membership application
│   │   ├── payments/         # Payment portal (Paystack)
│   │   ├── register/         # Registration flow
│   │   ├── globals.css       # Global design system & CSS variables
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Home page
│   ├── components/           # Reusable UI components (Navbar, Footer, etc.)
│   └── utils/                # Helper utilities & Supabase client
├── supabase_schema.sql       # Full database schema (run in Supabase SQL Editor)
├── next.config.ts            # Next.js configuration
├── tsconfig.json             # TypeScript configuration
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:

- **Node.js** `v18+` — [Download](https://nodejs.org/)
- **npm** `v9+` (comes with Node.js)
- A **Supabase** account and project — [supabase.com](https://supabase.com)
- A **Paystack** account (for payments) — [paystack.com](https://paystack.com)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/ICAN_BKDS.git
   cd ICAN_BKDS
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables** (see [Environment Variables](#-environment-variables) below):
   ```bash
   cp .env.local.example .env.local
   # Then fill in your actual credentials
   ```

4. **Set up the database** (see [Database Setup](#-database-setup) below).

5. **Run the development server:**
   ```bash
   npm run dev
   ```

6. **Open your browser** at [http://localhost:3000](http://localhost:3000) 🎉

---

## 🔑 Environment Variables

Create a `.env.local` file in the project root with the following variables:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Paystack
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=your_paystack_public_key
```

> ⚠️ **Never commit `.env.local` to version control.** It is already excluded via `.gitignore`.

You can find your Supabase credentials at: **Supabase Dashboard → Project Settings → API**.

---

## 🗄️ Database Setup

The project uses **Supabase** as the backend database with **Row Level Security (RLS)** enabled on all tables.

### Tables

| Table | Description |
|---|---|
| `members` | Registered ICAN BKDS members (linked to Supabase Auth) |
| `payments` | Payment records with Paystack references |
| `elections` | District elections (upcoming, active, completed) |
| `votes` | Anonymous vote records (hashed voter identity) |
| `technical_sessions` | Professional development session recordings |

### Running the Schema

1. Log in to your **Supabase Dashboard**.
2. Navigate to **SQL Editor**.
3. Copy and paste the contents of [`supabase_schema.sql`](./supabase_schema.sql).
4. Click **Run** to execute.

> The schema will create all tables, enable RLS, set up policies, and grant the appropriate permissions.

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local development server at `http://localhost:3000` |
| `npm run build` | Build the production-ready application |
| `npm run start` | Start the production server (requires `npm run build` first) |
| `npm run lint` | Run ESLint to check for code issues |

---

## 🚢 Deployment

The recommended platform for deployment is **Vercel** (the creators of Next.js).

### Deploy to Vercel

1. Push your code to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Add your **Environment Variables** in the Vercel project settings.
4. Click **Deploy**. Vercel will automatically build and deploy your app.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

For other deployment options, refer to the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).

---

## 🤝 Contributing

Contributions are welcome! If you'd like to contribute:

1. Fork the repository.
2. Create a new branch: `git checkout -b feature/your-feature-name`
3. Make your changes and commit: `git commit -m 'feat: add your feature'`
4. Push to your branch: `git push origin feature/your-feature-name`
5. Open a **Pull Request**.

Please ensure your code passes linting before submitting: `npm run lint`.

---

## 📄 License

This project is private and maintained by the **ICAN Bonny Kingdom & District Society**. All rights reserved.

---

<p align="center">
  Built with ❤️ for the ICAN Bonny Kingdom & District Society
</p>
