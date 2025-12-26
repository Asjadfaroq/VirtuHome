#!/bin/bash
echo "Building VirtuHome Web for production..."
cd Web && npm run build
echo "Build complete. Output is in Web/dist/"
