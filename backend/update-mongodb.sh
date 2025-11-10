#!/bin/bash

echo "🔧 MongoDB Connection String Updater"
echo "======================================"
echo ""
echo "Please enter your MongoDB Atlas connection string:"
echo "Example: mongodb+srv://username:password@cluster.mongodb.net/travel-planner?retryWrites=true&w=majority"
echo ""
read -p "Connection String: " MONGODB_URI

if [ -z "$MONGODB_URI" ]; then
    echo "❌ Error: Connection string cannot be empty"
    exit 1
fi

# Update .env file
if [ -f .env ]; then
    # Replace MONGODB_URI line
    if grep -q "MONGODB_URI=" .env; then
        sed -i '' "s|MONGODB_URI=.*|MONGODB_URI=$MONGODB_URI|" .env
        echo "✅ Updated .env file with new MongoDB connection string"
    else
        echo "MONGODB_URI=$MONGODB_URI" >> .env
        echo "✅ Added MongoDB connection string to .env file"
    fi
    
    echo ""
    echo "📋 Updated .env file:"
    grep MONGODB_URI .env
    echo ""
    echo "🚀 Next steps:"
    echo "1. Run: node seed.js (to seed the database)"
    echo "2. Restart the backend server"
    echo "3. Try registering at http://localhost:3000"
else
    echo "❌ Error: .env file not found"
    exit 1
fi

