#!/bin/bash

# Development setup script for gist-widget-sdk
# This script creates a symlink in the global node_modules for local development

echo "Setting up development environment for gist-widget-sdk..."

# Get the absolute path of the current directory
CURRENT_DIR=$(pwd)
PACKAGE_NAME="@gistplatform/messenger-js-sdk"

# Create a global symlink
echo "Creating global symlink..."
npm link

echo "Development setup complete!"
echo ""
echo "To use this package in your main app:"
echo "1. In your main app directory, run: npm link @gistplatform/messenger-js-sdk"
echo "2. Start the watch mode in this package: npm run watch"
echo "3. Changes will automatically reflect in your main app"
echo ""
echo "To unlink when done:"
echo "1. In your main app: npm unlink @gistplatform/messenger-js-sdk"
echo "2. In this package: npm unlink" 