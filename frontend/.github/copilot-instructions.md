# Radio & TV Potencia - Copilot Instructions

## Project Overview
React Native mobile app (Expo SDK 54, React 19) for Radio Tele Potencia International, providing live radio streaming, TV live channel, and video-on-demand content. Uses Expo Router for file-based navigation.

## Architecture

### Navigation Structure
- **File-based routing** via Expo Router (v6)
- Root: `app/_layout.tsx` - wraps with `GestureHandlerRootView` and `Stack` navigator
- Splash: `app/index.tsx` - 2s delay then redirects to `/(tabs)`
- Tabs: `app/(tabs)/_layout.tsx` - bottom tabs with dark theme (#111827 bg, #6366f1 active)
  - Home (`index.tsx`): Radio player with live stream
  - TV (`tv.tsx`): Twitch live embed + video grid
  - About (`about.tsx`): Static info with LinearGradient
  - Contact (`contact.tsx`): Contact info with deep links
- Dynamic: `app/video/[id].tsx` - Video player using params `?title=...&link=...`

### Key Technologies
- **Expo SDK 54** with Router v6 (file-based navigation)
- **React Native 0.81.4** with React 19.1
- **Audio**: `expo-av` for radio streaming and video playback
- **Video**: Twitch WebView embed for live TV, `expo-av` Video for on-demand
- **UI**: `expo-linear-gradient`, `@expo/vector-icons` (Ionicons), dark theme (#111827, #6366f1)
- **Package Manager**: Yarn 1.22.22 (lockfile present)

### Platform-Specific Behavior

#### Audio Configuration
Home screen (`app/(tabs)/index.tsx`) sets audio mode on mount:
```typescript
await Audio.setAudioModeAsync({
  playsInSilentModeIOS: true,
  staysActiveInBackground: true,
  shouldDuckAndroid: true,
});
```
Audio continues playing when navigating tabs (cleanup only unloads if `!isPlaying`).

#### Twitch Embed (TV Screen)
- **Web**: Uses iframe with dynamic parent domain detection (`window.location.hostname`)
- **Native**: Uses WebView with hardcoded `parent=localhost`
- Platform check: `Platform.OS === 'web'`

#### Safe Area Handling
- All tab screens use `SafeAreaView` from `react-native-safe-area-context`
- Tab bar uses platform-specific heights and padding (iOS: 85px height with 20px bottom padding, Android: 70px height with 8px bottom padding, default: 60px height with 8px bottom padding)
- Tab bar is positioned using default flow layout (not absolute positioning) to ensure visibility on all devices including tablets

## Development Workflows

### Running the App
Use the interactive launcher:
```bash
./run.sh  # Interactive menu for web/android/ios/expo-go/cache-reset
```

Or directly via npm scripts:
```bash
npm start          # Expo dev server with QR code
npm run web        # Browser (http://localhost:8081)
npm run android    # Android emulator
npm run ios        # iOS simulator
npm run dev        # Clear cache on start
npm run reset      # Full cache reset
```

### Build & Deploy
EAS Build configured (`eas.json`):
```bash
eas build --profile development  # Dev client
eas build --profile preview      # Internal distribution
eas build --profile production   # Auto-increment version
```

### Environment Variables
Create `.env` in root (not committed):
```properties
EXPO_PUBLIC_BACKEND_URL=<backend-url>  # Accessed via process.env.EXPO_PUBLIC_BACKEND_URL
```
Only `EXPO_PUBLIC_*` vars are exposed to client code.

## Code Patterns & Conventions

### Styling
- **Dark theme**: Primary bg `#111827`, accent `#6366f1`, text `#fff`/`#9ca3af`
- **Linear gradients**: Used for visual interest (see About/Contact screens)
- **Inline StyleSheet.create()**: All styles defined at bottom of each file
- **Tab bar positioning**: Uses default flow layout with platform-specific heights for better tablet support

### Deep Linking
Contact screen demonstrates pattern:
```typescript
Linking.openURL(`mailto:${email}`).catch(() => Alert.alert('Error', '...'));
```
Used for: email, phone (`tel:`), WhatsApp (`whatsapp://send`), social media URLs.

### Animated Components
- Home screen: Audio visualizer bars using `Animated.Value` with `loop + sequence`
- TV screen: Pulsing LIVE indicator using `opacity` interpolation
- All use `useNativeDriver: true/false` appropriately (false for height/opacity on some)

### TypeScript
- Strict mode enabled (`tsconfig.json`)
- Path alias: `@/*` maps to project root (though not actively used in codebase)
- Interface definitions: See `VideoItem` in `tv.tsx`

## Common Tasks

### Adding a New Tab
1. Create file in `app/(tabs)/new-tab.tsx`
2. Add `<Tabs.Screen>` to `app/(tabs)/_layout.tsx`:
```typescript
<Tabs.Screen
  name="new-tab"
  options={{
    title: 'Display Name',
    tabBarIcon: ({ color, size }) => <Ionicons name="icon-name" size={size} color={color} />
  }}
/>
```

### Adding a Video to TV Screen
Edit `videos` array in `app/(tabs)/tv.tsx`:
```typescript
{ id: 5, title: 'Video Title', link: 'https://...mp4', thumbnail: 'https://...jpg' }
```
Navigation auto-handled by existing `router.push()` with query params.

### Changing Radio Stream
Update `radioUrl` in `app/(tabs)/index.tsx` (currently points to Zeno.fm stream).

### Modifying App Metadata
Edit `app.json`:
- `expo.name`: Display name
- `expo.icon`: App icon path
- iOS: `expo.ios.bundleIdentifier` + background modes in `infoPlist`
- Android: `expo.android.package` + permissions array

## Platform Quirks

### iOS
- Background audio requires `UIBackgroundModes: ["audio"]` in `app.json`
- SafeArea bottom padding larger (88 vs 60) for notched devices

### Android
- Permissions in `app.json`: `FOREGROUND_SERVICE`, `WAKE_LOCK` for background playback
- StatusBar `translucent` prop used in root layout

### Web
- Twitch embed requires parent domain matching
- Some Expo modules have limited web support (check docs when adding new features)
- Metro cache shared via `METRO_CACHE_ROOT` env var

## Troubleshooting

### Cache Issues
```bash
npm run reset  # or ./run.sh option 5
```

### Native Build Issues
```bash
cd ios && pod install && cd ..       # iOS dependencies
cd android && ./gradlew clean && cd ..  # Android clean
```

### Audio Not Playing
- Check `Audio.setAudioModeAsync()` configuration in home screen
- Verify iOS background modes in `app.json`
- Check network connectivity to stream URL
