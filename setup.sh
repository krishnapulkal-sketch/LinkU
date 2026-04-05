#!/bin/bash
echo "🔧 Setting up LinkU..."
echo ""

# Install deps
echo "📦 Installing dependencies..."
npm install

# Generate Prisma client & push schema to SQLite
echo "🗄️  Setting up SQLite database..."
npx prisma generate
npx prisma db push

echo ""
echo "✅ Setup complete!"
echo ""
echo "▶️  Run: npm run dev"
echo "🌐 Open: http://localhost:3000"
echo ""
echo "ℹ️  Database file created at: prisma/linku.db"
echo "ℹ️  To view data visually: npx prisma studio"
