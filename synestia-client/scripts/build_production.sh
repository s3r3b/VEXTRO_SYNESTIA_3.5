#!/bin/bash
# STEP 5: Production Build Script
echo "Executing EAS Build for Production with signing certificates..."
eas build --platform all --profile production
echo "Uploading to App Store Connect and Google Play Console..."
eas submit -p all
