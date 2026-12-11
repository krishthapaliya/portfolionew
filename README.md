# portfolionew

Portfolio website for **Krish Thapaliya** (`@krishthapaliya`), built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and Motion.

## Features

- Dark Mode & Light Mode toggle with persistent preference
- Theme-aware project previews across Hero and Production Systems (School Management System, Billing Software, E-Commerce, POS Terminal, Travel Agency, News Portal)
- Interactive Lab widgets & Tech Stack bento
- Direct Gmail contact delivery via `/api/contact` (`nodemailer`) with Gmail Web Compose fallback

## Getting Started

```bash
npm install
npm run dev
```

To enable automatic background email delivery to Gmail, copy `.env.example` to `.env.local` and add your Gmail App Password:

```env
GMAIL_USER=ramthapaliya8888@gmail.com
GMAIL_APP_PASSWORD=your_16_char_app_password
```
