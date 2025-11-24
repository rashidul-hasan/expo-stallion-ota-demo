# Stallion OTA Updates Integration Guide

A comprehensive guide for integrating Stallion OTA (Over-The-Air) updates with Expo and React Native applications.

## Table of Contents

- [Overview](#overview)
- [Prerequisites](#prerequisites)
- [Initial Setup](#initial-setup)
- [Installation](#installation)
- [Platform Configuration](#platform-configuration)
- [App Integration](#app-integration)
- [Publishing Updates](#publishing-updates)
- [Managing Releases](#managing-releases)
- [Alternative Solutions](#alternative-solutions)

---

## Overview

Stallion provides OTA update capabilities for React Native and Expo applications, allowing you to push JavaScript bundle updates to your users without requiring app store submissions.

## Prerequisites

- React Native or Expo project
- Node.js and npm installed
- Stallion account (create at [console.stalliontech.io](https://console.stalliontech.io/auth/signup))

---

## Initial Setup

### 1. Create Stallion Account and Project

1. Sign up at [https://console.stalliontech.io/auth/signup](https://console.stalliontech.io/auth/signup)
2. Create or join an organization
3. Create a new project

### 2. Generate App Token

1. Navigate to your project settings
2. Create an app token (format: `spb_...` - 46 characters long)
3. Save your token securely (e.g., `spb_ZRYlX_07R1xS0yklutQUxGhuqod8k5f41AdnvKKqPb`)

### 3. Create Storage Bucket

1. Go to your project details view
2. Create a bucket where your release bundles will be stored
3. Note the bucket name for later use

---

## Installation

### Core Dependencies

```bash
npm install react-native-stallion
npm install --save-dev stallion-cli
```

### For Expo Projects

```bash
npm install --save-dev \
  @react-native-community/cli \
  @react-native/metro-config \
  babel-plugin-module-resolver \
  babel-preset-expo
```

### For Standard React Native

```bash
npm install --save-dev @react-native-community/cli
npm install --save-dev @react-native/metro-config
```

---

## Platform Configuration

### Android Configuration

#### 1. Update MainApplication File

**For Kotlin (newer versions):** Edit `android/app/src/main/java/[...]/MainApplication.kt`

```kotlin
// Add import
import com.stallion.Stallion

// In your ReactNativeHost implementation
override val reactNativeHost: ReactNativeHost =
  object : DefaultReactNativeHost(this) {
    override fun getPackages(): List<ReactPackage> = 
      PackageList(this).packages.apply {
        // Add your custom packages here
      }

    // Add this method
    override fun getJSBundleFile(): String? {
      return Stallion.getJSBundleFile(applicationContext)
    }
  }
```

**For Java (older versions):** Edit `android/app/src/main/java/[...]/MainApplication.java`

Follow similar pattern, overriding `getJSBundleFile()` method.

#### 2. Add Configuration to strings.xml

Edit `android/app/src/main/res/values/strings.xml`:

```xml
<resources>
  <string name="app_name">my_app</string>
  
  <!-- Stallion Configuration -->
  <string name="StallionProjectId">YOUR_PROJECT_ID</string>
  <!-- Make sure app token starts with spb_... and is 46 characters long -->
  <string name="StallionAppToken">YOUR_APP_TOKEN</string>
</resources>
```

### iOS Configuration

#### 1. Update AppDelegate

**For React Native < 76:** Edit `ios/[AppName]/AppDelegate.mm`

```objective-c
// Add import
#import "StallionModule.h"

@implementation AppDelegate

// Update or add bundleURL method
- (NSURL *)bundleURL
{
#if DEBUG
  return [[RCTBundleURLProvider sharedSettings] jsBundleURLForBundleRoot:@"index"];
#else
  return [StallionModule getBundleURL];
#endif
}

@end
```

**For React Native >= 76:** Edit `ios/[AppName]/AppDelegate.swift`

```swift
// Add import
import react_native_stallion

// Update or add bundleURL method
override func bundleURL() -> URL? {
  #if DEBUG
    RCTBundleURLProvider.sharedSettings().jsBundleURL(forBundleRoot: "index")
  #else
    StallionModule.getBundleURL()
  #endif
}
```

#### 2. Add Configuration to Info.plist

Edit `ios/[AppName]/Info.plist`:

```xml
<plist version="1.0">
  <dict>
    <!-- ...other configs... -->
    
    <key>StallionProjectId</key>
    <string>YOUR_PROJECT_ID</string>
    
    <!-- Make sure app token starts with spb_... and is 46 characters long -->
    <key>StallionAppToken</key>
    <string>YOUR_APP_TOKEN</string>
    
    <!-- ...other configs... -->
  </dict>
</plist>
```

---

## App Integration

### Wrap Your App Component

Edit your main `App.js` or `App.tsx`:

```jsx
import { withStallion } from 'react-native-stallion';

function App() {
  // Your app code
  return (
    // Your app components
  );
}

export default withStallion(App);
```

---

## Publishing Updates

### Setup Metro Configuration (Required)

#### For Expo Projects

1. **Generate metro config:**
   ```bash
   npx expo customize metro.config.js
   ```

2. **Edit `metro.config.js`:**
   ```javascript
   const { getDefaultConfig } = require("@expo/metro-config");
   const path = require("path");

   const projectRoot = __dirname;
   const config = getDefaultConfig(projectRoot);

   config.resolver.alias = {
     ...config.resolver.alias,
     "@": path.resolve(projectRoot),
   };

   module.exports = config;
   ```

3. **Edit `babel.config.js`:**
   ```javascript
   module.exports = function (api) {
     api.cache(true);
     return {
       presets: ["babel-preset-expo"],
       plugins: [
         [
           "module-resolver",
           {
             root: ["./"],
             alias: {
               "@": "./",
             },
           },
         ],
       ],
     };
   };
   ```

#### For Standard React Native

Ensure `metro.config.js` exists in your project root. If not, create one with default configuration.

### Login to Stallion CLI

```bash
npx stallion login
```

### Publish Bundle Commands

#### Standard React Native

```bash
npx stallion publish-bundle \
  --upload-path=orgname/project-name/bucket-name \
  --platform=android \
  --release-note="Your release notes here"
```

Replace `--platform=android` with `--platform=ios` for iOS builds.

#### Expo Projects

For Expo projects, especially those using Expo Router:

```bash
npx stallion publish-bundle \
  --upload-path=orgname/project-name/bucket-name \
  --platform=android \
  --release-note="Your release notes here" \
  --entry-file=node_modules/expo-router/entry.js
```

**Note:** For Expo Router apps, the entry file is `node_modules/expo-router/entry.js`

### Troubleshooting Build Issues

If you encounter errors during publishing:

```bash
# Clear Metro cache
npx expo start --reset-cache

# Then try publishing again
npx stallion publish-bundle [your-options]
```

---

## Managing Releases

### Promote Bundle to Production

After successfully publishing a bundle:

1. Navigate to your bucket in the Stallion console
2. Find your newly published bundle
3. Click "Promote to Production"
4. Provide the target app version (e.g., Android app version that will receive this update)
5. Set the rollout percentage:
   - Initially set to **0%** (no users receive the update)
   - Edit the release to increase rollout to **100%** to make it available to all users
   - Use incremental rollouts (e.g., 10%, 25%, 50%) for gradual releases

### Best Practices

- Test bundles thoroughly before promoting to production
- Use incremental rollouts for major updates
- Always include meaningful release notes
- Monitor user feedback after rollouts
- Keep bundle versions aligned with your app versions

---

## Alternative Solutions

If you're looking for alternative OTA update solutions, consider these open-source options:

1. **Xavia OTA**: [https://github.com/xavia-io/xavia-ota](https://github.com/xavia-io/xavia-ota)
2. **React Native OTA Hot Update**: [https://github.com/vantuan88291/react-native-ota-hot-update](https://github.com/vantuan88291/react-native-ota-hot-update)

---

## Additional Resources

- [Stallion Documentation](https://learn.stalliontech.io/docs/cli/usage-api-reference)
- [Expo Integration Guide](https://learn.stalliontech.io/docs/expo-integration-with-stallion)
- [Stallion Console](https://console.stalliontech.io)

---

## Quick Reference

### Key Information Format

- **App Token Format**: `spb_...` (46 characters)
- **Upload Path Format**: `orgname/project-name/bucket-name`
- **Expo Router Entry File**: `node_modules/expo-router/entry.js`

### Common Commands

```bash
# Login
npx stallion login

# Publish (Standard RN)
npx stallion publish-bundle --upload-path=org/proj/bucket --platform=android --release-note="notes"

# Publish (Expo Router)
npx stallion publish-bundle --upload-path=org/proj/bucket --platform=ios --release-note="notes" --entry-file=node_modules/expo-router/entry.js

# Clear cache
npx expo start --reset-cache
```