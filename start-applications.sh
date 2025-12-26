#!/bin/bash
trap 'kill %1; kill %2' SIGINT

echo "Starting VirtuHome API..."
cd Api && npm run dev &

echo "Starting VirtuHome Web..."
cd Web && npm run dev &

wait
