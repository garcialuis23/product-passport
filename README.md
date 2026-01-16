# product-passport
A platform where a ‘Brand’ creates digital products and a ‘User’ can scan them (simulating NFC/QR) from their mobile phone to view their history or authenticity.

PRODUCT-PASSPORT/
├── .gitignore
├── README.md
├── Estructura.md
│
├── 📂 supabase/            # 🟢 FASE 1: AQUÍ EMPIEZAS
│   ├── migrations/         # Scripts SQL para crear tablas (automático con CLI)
│   ├── seed.sql            # Datos de prueba iniciales
│   └── config.toml         # Configuración local de Supabase
│
├── 📂 web/                 # 🔵 FASE 2: DASHBOARD (Next.js)
│   ├── public/             # Imágenes estáticas
│   ├── src/
│   │   ├── app/            # Rutas y páginas
│   │   ├── components/     # Botones, formularios, etc.
│   │   ├── lib/            # Configuración de Supabase (Cliente Web)
│   │   └── types/          # ⚠️ Aquí guardarás los Types generados de la BBDD
│   ├── package.json
│   └── tsconfig.json
│
└── 📂 mobile/              # 🟣 FASE 3: APP (React Native / Expo)
    ├── assets/
    ├── src/
    │   ├── screens/        # Home, Scanner, Details
    │   ├── components/
    │   ├── lib/            # Configuración de Supabase (Cliente Móvil)
    │   └── types/          # Copia de los Types de la BBDD
    ├── package.json
    └── tsconfig.json
