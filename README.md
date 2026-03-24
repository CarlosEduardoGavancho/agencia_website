# Machu Picchu Andean Trip — Next.js Website

## 🚀 Setup & Deployment

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Copy `.env.example` to `.env.local` and fill in your values:
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```
ADMIN_USERNAME=admin
ADMIN_PASSWORD=YourSecurePassword123!
JWT_SECRET=your-64-character-random-string-here

# Email (Hostinger SMTP)
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=info@yourdomain.com
SMTP_PASS=your-email-password
EMAIL_FROM=info@yourdomain.com

AGENCY_WHATSAPP=51984005363
AGENCY_EMAIL=cubyjuany@hotmail.com
```

### 3. Run locally
```bash
npm run dev
```
Open http://localhost:3000

### 4. Build for production
```bash
npm run build
npm run start
```

---

## 🗂️ Project Structure

```
├── app/
│   ├── [locale]/          # Main site (EN/ES/PT)
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── admin/             # Admin panel (no i18n)
│   │   ├── page.tsx       # Login
│   │   └── dashboard/
│   │       └── page.tsx   # CMS Dashboard
│   └── api/
│       ├── booking/       # POST — send booking email
│       ├── settings/      # GET — public settings
│       └── admin/
│           ├── login/     # POST/DELETE
│           ├── tours/     # CRUD
│           └── settings/  # GET/PUT
├── components/            # All React components
├── data/
│   ├── tours.json         # Tour data (editable via admin)
│   └── settings.json      # Site settings (editable via admin)
├── lib/                   # Utility functions
├── messages/              # i18n translations
│   ├── en.json            # English (default)
│   ├── es.json            # Spanish
│   └── pt.json            # Portuguese
├── public/
│   └── logo.webp          # Brand logo
├── middleware.ts           # i18n routing + locale detection
└── .env.local             # Environment variables (never commit)
```

---

## 🛠️ Admin Panel

Access at: `yourdomain.com/admin`

Default credentials (change in .env.local):
- Username: `admin`
- Password: `MachupichuAdmin2024!`

### Features:
- **Tours Tab**: Add, edit, hide/show, delete tour packages
  - Edit name/description in 3 languages (EN/ES/PT)
  - Update prices (Soles and USD)
  - Change images (URL-based)
  - Toggle visibility per tour
- **Settings Tab**:
  - **Show/Hide Prices** globally across all tour cards
  - Show/Hide reviews section
  - Show/Hide chatbot (for future use)
  - Update agency contact info (WhatsApp, phone, email)

---

## 🌐 Internationalization (i18n)

- **Auto-detect**: Browser language detected via `Accept-Language` header
- **Default locale**: English (`/en`)
- **Supported**: `/en`, `/es`, `/pt`
- **Override**: Language switcher in navbar saves preference to cookie

---

## 📧 Email Configuration

Booking form sends confirmation emails via SMTP (Nodemailer).

For **Hostinger** email:
```
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=your@email.com
SMTP_PASS=yourpassword
```

For **Gmail**:
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your@gmail.com
SMTP_PASS=your-app-password
```

---

## 🚀 Deploy to Hostinger

1. Upload project to Hostinger via Git or File Manager
2. Set up Node.js hosting (LTS version)
3. Set environment variables in Hostinger control panel
4. Run `npm install && npm run build`
5. Start with `npm run start` or configure PM2

### Hostinger PM2 config:
```json
{
  "apps": [{
    "name": "andean-trip",
    "script": "node_modules/.bin/next",
    "args": "start",
    "env": { "NODE_ENV": "production", "PORT": 3000 }
  }]
}
```

---

## 🔒 Security Notes

- Change `ADMIN_PASSWORD` and `JWT_SECRET` before deploying
- JWT tokens expire in 24 hours
- Admin routes are protected by httpOnly cookies
- API routes validate auth on every request
- `.env.local` is in `.gitignore`

---

## 📋 PBI Checklist

- [x] PBI-01: Next.js 14 + Tailwind CSS setup
- [x] PBI-02: Premium homepage with Hero section
- [x] PBI-03: Fully responsive (mobile hamburger menu)
- [x] PBI-04: Dynamic tour cards with full data
- [x] PBI-05: Category + duration filters (client-side)
- [x] PBI-06: EN/ES/PT with auto-detect
- [x] PBI-07: Interactive calendar booking (react-day-picker)
- [x] PBI-09: Floating WhatsApp with pre-filled message
- [x] PBI-10: Payment via agency contact (in booking email)
- [x] PBI-11: Admin CMS panel (login + CRUD tours + settings)
- [x] PBI-12: next/image optimization, WebP, lazy loading
