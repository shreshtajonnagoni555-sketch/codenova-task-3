#!/bin/bash
# Installation Verification Script for To-Do Application

echo "╔════════════════════════════════════════════════╗"
echo "║  To-Do Application - Setup Verification      ║"
echo "╚════════════════════════════════════════════════╝"
echo ""

# Check Node.js
echo "✓ Checking Node.js..."
if command -v node &> /dev/null
then
    echo "  ✓ Node.js installed: $(node --version)"
else
    echo "  ✗ Node.js NOT installed"
    exit 1
fi

# Check npm
echo "✓ Checking npm..."
if command -v npm &> /dev/null
then
    echo "  ✓ npm installed: $(npm --version)"
else
    echo "  ✗ npm NOT installed"
    exit 1
fi

# Check MongoDB
echo "✓ Checking MongoDB..."
if command -v mongod &> /dev/null
then
    echo "  ✓ MongoDB installed: $(mongod --version | head -n 1)"
else
    echo "  ⚠ MongoDB NOT installed (using MongoDB Atlas instead)"
fi

echo ""
echo "╔════════════════════════════════════════════════╗"
echo "║          Backend Setup Instructions           ║"
echo "╚════════════════════════════════════════════════╝"
echo ""
echo "1. Navigate to backend:"
echo "   cd backend"
echo ""
echo "2. Install dependencies:"
echo "   npm install"
echo ""
echo "3. Review .env file and update MongoDB URI"
echo ""
echo "4. Start backend server:"
echo "   npm start"
echo ""
echo "Backend will run on: http://localhost:5000"
echo ""

echo "╔════════════════════════════════════════════════╗"
echo "║          Frontend Setup Instructions          ║"
echo "╚════════════════════════════════════════════════╝"
echo ""
echo "1. Navigate to frontend (in new terminal):"
echo "   cd frontend"
echo ""
echo "2. Install dependencies:"
echo "   npm install"
echo ""
echo "3. Review .env file (should be already configured)"
echo ""
echo "4. Start frontend server:"
echo "   npm start"
echo ""
echo "Frontend will run on: http://localhost:3000"
echo ""

echo "╔════════════════════════════════════════════════╗"
echo "║            Verification Complete              ║"
echo "╚════════════════════════════════════════════════╝"
echo ""
echo "✓ All prerequisites are installed!"
echo "✓ Ready to install dependencies and run servers!"
echo ""
echo "Next steps:"
echo "1. Open backend/.env and configure MongoDB URI"
echo "2. Run: cd backend && npm install && npm start"
echo "3. In new terminal: cd frontend && npm install && npm start"
echo ""
