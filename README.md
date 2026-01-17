# 🔐 ProductPassport

A comprehensive digital product authentication platform where brands create and manage products with unique digital identities, and users scan them via QR codes to verify authenticity and view detailed product history and metadata.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Development](#development)
- [Testing](#testing)
- [Contributing](#contributing) 

---

## 🎯 Overview

ProductPassport is a full-stack application designed to combat counterfeiting and provide transparency in product supply chains. It consists of three main components:

- **Web Dashboard**: Brand administrators manage products, generate QR codes, and track scan history
- **Mobile App**: End users scan QR codes to verify product authenticity and view product journey
- **Backend**: Serverless infrastructure powered by Supabase for authentication, data storage, and APIs

---

## ✨ Features

### Web Dashboard
- 🔓 Brand authentication and account management
- ➕ Create and manage product inventory
- 🎫 Automatic QR code generation for each product
- 📊 Track product scans and user interactions
- 🏷️ Product status management (active, verified, archived)
- 📱 Responsive design optimized for all devices

### Mobile App
- 📸 QR code scanner using device camera
- 🔍 Product verification and authenticity details
- 📜 View complete product history and metadata
- 💾 Offline support with local storage
- 🔐 Secure Supabase authentication
- ✅ TypeScript support for type safety

### Backend Infrastructure
- 🗄️ Scalable PostgreSQL database (Supabase)
- 🔐 Row-Level Security (RLS) policies
- 🔑 JWT-based authentication
- 📡 Real-time database subscriptions
- 🚀 Serverless API endpoints

---

## 🛠️ Tech Stack

| Technology | Purpose | Package |
|-----------|---------|---------|
| **Next.js 16** | Web dashboard framework | `next@^16.1.3` |
| **React Native** | Cross-platform mobile app | `react-native@^0.81.5` |
| **Expo** | React Native development platform | `expo@~54.0.31` |
| **TypeScript** | Static typing for entire project | `typescript@~5.9.2` |
| **Supabase** | Backend as a Service | `@supabase/supabase-js@^2.90.1` |
| **Tailwind CSS** | Utility-first styling | `@tailwindcss/postcss@^4` |
| **QR Code** | QR generation for products | `qrcode.react@^4.2.0` |
| **Jest** | Unit testing framework | `jest@^30.2.0` |
| **React Testing Library** | Component testing utilities | `@testing-library/react@^16.3.1` |

---

## 📁 Project Structure

```
product-passport/
├── web/                           # Next.js web dashboard
│   ├── src/
│   │   ├── app/                  # Next.js app directory
│   │   │   ├── layout.tsx        # Root layout
│   │   │   ├── page.tsx          # Home page
│   │   │   └── products/
│   │   │       ├── [id]/         # Product detail page
│   │   │       └── create/       # Create product page
│   │   ├── components/           # Reusable React components
│   │   │   └── StatusBadge.tsx   # Product status indicator
│   │   ├── lib/
│   │   │   ├── supabase.ts       # Supabase client setup
│   │   │   └── types/
│   │   │       └── supabase.ts   # Auto-generated TypeScript types
│   │   └── __tests__/            # Test files
│   ├── package.json
│   ├── tsconfig.json
│   ├── jest.config.js
│   ├── next.config.ts
│   └── tailwind.config.ts
│
├── mobile/                        # React Native Expo app
│   ├── App.tsx                   # Root component
│   ├── index.ts                  # Entry point
│   ├── lib/
│   │   └── supabase.ts           # Supabase client for mobile
│   ├── assets/                   # Images, fonts
│   ├── package.json
│   └── tsconfig.json
│
└── README.md                      # This file
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 18 (LTS recommended)
- **npm** or **yarn** package manager
- **Supabase Account** - Create at [supabase.com](https://supabase.com)
- **Android/iOS Device or Emulator** (for mobile testing)

### Installation

#### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/product-passport.git
cd product-passport
```

#### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Create the following tables:
   - `products` (id, name, description, image_url, digital_id, created_at, status)
   - `scans` (id, product_id, scanned_at, location, user_id)
3. Enable Row-Level Security (RLS) policies
4. Get your **Supabase URL** and **Anon Key**

#### 3. Web Dashboard Setup

```bash
cd web

# Install dependencies
npm install

# Create .env.local file with Supabase credentials
echo "NEXT_PUBLIC_SUPABASE_URL=your_supabase_url" > .env.local
echo "NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key" >> .env.local

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

#### 4. Mobile App Setup

```bash
cd mobile

# Install dependencies
npm install

# Start Expo development server
npm start

# Choose platform:
# Press 'a' for Android
# Press 'i' for iOS
# Press 'w' for Web preview
```

---

## 💻 Development

### Web Dashboard

```bash
cd web

# Development
npm run dev          # Start dev server (localhost:3000)

# Production build
npm run build        # Build for production
npm run start        # Run production build

# Code quality
npm run lint         # Run ESLint
npm run test         # Run Jest tests
```

### Mobile App

```bash
cd mobile

# Development
npm start            # Start Expo CLI

# Build
npm run android      # Build for Android
npm run ios          # Build for iOS
npm run web          # Build for Web

# Run tests
npm test
```

### Available Scripts Summary

| Command | Location | Purpose |
|---------|----------|---------|
| `npm run dev` | web | Start development server |
| `npm run build` | web | Build production bundle |
| `npm run lint` | web | Run ESLint linter |
| `npm run test` | web | Run Jest tests |
| `npm start` | mobile | Start Expo CLI |
| `npm run android` | mobile | Build Android APK/AAB |
| `npm run ios` | mobile | Build iOS app |

---

## 🧪 Testing

### Web Dashboard Tests

```bash
cd web

# Run all tests
npm run test

# Run tests in watch mode
npm run test -- --watch

# Run tests for specific file
npm run test StatusBadge.test.tsx
```

### Example Test

Tests are located in `web/src/__tests__/` and use Jest + React Testing Library:

```typescript
import { render, screen } from '@testing-library/react'
import StatusBadge from '@/components/StatusBadge'

describe('StatusBadge', () => {
  it('renders active status correctly', () => {
    render(<StatusBadge status="active" />)
    expect(screen.getByRole('status')).toHaveTextContent('Activo')
  })
})
```

---

## 🏗️ Architecture

### Data Flow

1. **Brand Admin** → Web Dashboard → Creates Product
2. Web Dashboard → **Supabase** → Stores Product & Generates QR
3. **End User** → Mobile App → Scans QR Code
4. Mobile App → **Supabase** → Fetches Product Details & Records Scan
5. **Scan History** → Updated in Supabase Dashboard

### Supabase Schema Overview

```sql
-- Products table
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  digital_id TEXT UNIQUE NOT NULL,
  status TEXT DEFAULT 'active' -- 'active', 'verified', 'archived'
  image_url TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Scans/History table
CREATE TABLE scans (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID NOT NULL REFERENCES products(id),
  scanned_at TIMESTAMP DEFAULT NOW(),
  location TEXT,
  user_id TEXT
);
```

---

## 🔒 Security Features

- ✅ Row-Level Security (RLS) - Only authorized users can access their data
- ✅ JWT Authentication - Secure token-based auth
- ✅ TypeScript - Static typing prevents runtime errors
- ✅ Environment Variables - Secrets stored securely
- ✅ HTTPS - Encrypted data transmission
- ✅ Unique Digital IDs - Prevent product duplication

---

## 📚 Learning Path

This project demonstrates:

1. **TypeScript** - Full project written in TS for type safety
2. **Next.js** - Modern React framework with SSR and API routes
3. **React Native** - Cross-platform mobile development
4. **Supabase** - Backend-as-a-Service and database design
5. **Testing** - Jest and React Testing Library for component tests
6. **Tailwind CSS** - Utility-first CSS framework
7. **Full-Stack Architecture** - From mobile to web to backend

---

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/amazing-feature`
3. Commit changes: `git commit -m 'feat: add amazing feature'`
4. Push to branch: `git push origin feat/amazing-feature`
5. Open a Pull Request

### Commit Convention

- `feat:` - New feature
- `fix:` - Bug fix
- `chore:` - Build/dependency update
- `docs:` - Documentation only
- `style:` - Code formatting
- `refactor:` - Code improvement without feature changes
- `test:` - Add/update tests

---

## 📞 Support

For questions or issues:

1. Check existing GitHub Issues
2. Create a new Issue with detailed description
3. Include steps to reproduce and expected behavior

---

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

---

## 🎯 Roadmap

- [ ] Implement advanced product analytics
- [ ] Add multi-language support
- [ ] Real-time notifications for brand admins
- [ ] Product batch operations
- [ ] Advanced scan analytics dashboard
- [ ] Integration with NFC chips
- [ ] Mobile app release to app stores

---

**Made with ❤️ for product authentication and supply chain transparency**

