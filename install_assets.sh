#!/bin/bash
# Helper script to copy AI generated assets to the source directory
mkdir -p src/assets

echo "Copying Hero Background..."
cp "/Users/donghokim/.gemini/antigravity/brain/4369e8d6-39b0-4cd9-bbdf-d6be4c26a917/hero_background_light_tech_1771191018460.png" "src/assets/hero-bg.png"

echo "Copying Finance Card Background..."
cp "/Users/donghokim/.gemini/antigravity/brain/4369e8d6-39b0-4cd9-bbdf-d6be4c26a917/finance_card_abstract_1771191034153.png" "src/assets/finance-card.png"

echo "Copying Energy Card Background..."
cp "/Users/donghokim/.gemini/antigravity/brain/4369e8d6-39b0-4cd9-bbdf-d6be4c26a917/energy_card_abstract_1771191048701.png" "src/assets/energy-card.png"

echo "Done! Assets are ready in src/assets/"
