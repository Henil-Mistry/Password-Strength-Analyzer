#!/usr/bin/env bash

echo "====================================="
echo "    Password Strength Analyzer"
echo "====================================="
echo

echo "Starting server..."

node server.js &
SERVER_PID=$!

sleep 2

xdg-open "http://localhost:3000" >/dev/null 2>&1 &

wait "$SERVER_PID"

