#!/bin/bash
echo "Installing Api dependencies..."
cd Api && npm install
cd ..

echo "Installing Web dependencies..."
cd Web && npm install --legacy-peer-deps
cd ..

echo "Setup complete! You can now run './start-applications.sh'"
