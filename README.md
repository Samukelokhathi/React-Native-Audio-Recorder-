# 🎙️ React Native Audio Recorder — Voice Journal

<p align="center">
  <img src="https://socialify.git.ci/Samukelokhathi/React-Native-Audio-Recorder-/image?language=1&owner=1&name=1&stargazers=1&theme=Light" alt="Voice Journal" width="640" />
</p>

Voice Journal is a mobile audio recording application built with **React Native, TypeScript and Expo**. It provides users with a simple and organized space to record, save, manage and listen to personal voice notes directly from their mobile devices.

The application allows users to record audio using their device's microphone, view saved recordings, play and pause audio, navigate through recordings, rename voice notes, delete recordings and search their recording library.

The application uses **Expo Audio** to access the device microphone and handle audio playback, **Expo FileSystem** to manage audio files, and **AsyncStorage** to persist recording information locally. Its structure separates screens, reusable components, services and TypeScript models to keep the code organized and maintainable.

## 🚀 Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm
- Git
- Visual Studio Code or another code editor
- Expo Go on an Android or iOS device, or a compatible development build
- A physical mobile device with a working microphone, recommended for testing audio recording
- An Expo-compatible development environment

### Clone the repository

```bash
git clone https://github.com/Samukelokhathi/React-Native-Audio-Recorder-.git
cd React-Native-Audio-Recorder-
```

### 1. Install Dependencies

Install the project dependencies:

```bash
npm install
```

Install or verify the Expo-compatible package versions:

```bash
npx expo install --check
```

### 2. Start the Application

Start the Expo development server:

```bash
npx expo start
```

After starting the development server:

- Scan the QR code using Expo Go on your mobile device, if the installed native modules are supported by your Expo Go version.
- Press `a` to open the application in an Android emulator.
- Use a compatible development build if your device or installed native modules require one.

For a clean restart of the development server, use:

```bash
npx expo start -c
```

> **Note:** Voice Journal is designed to work offline. Audio files and recording information are stored locally on the device. Recordings are not automatically synchronized between devices or uploaded to cloud storage.

## ✨ Features

### 🎙️ Audio Recording

- Request microphone permissions before recording.
- Record audio using the device's microphone.
- Start and stop audio recordings.
- Display the recording-in-progress state.
- Display the recording duration.
- Save actual audio files to the device.
- Use high-quality recording settings.

### 🎧 Audio Playback

- Play saved voice recordings.
- Pause audio playback.
- Resume paused recordings.
- Navigate through audio using playback seeking.
- Display the current playback position.
- Display the total recording duration.
- View playback progress.

### 📁 Recording Management

- View saved voice recordings.
- Display recording names.
- Display recording dates and times.
- Display recording durations.
- Rename existing recordings.
- Delete unwanted recordings.
- Remove the associated audio file when deleting a recording.

### 🔍 Search and Organization

- Search recordings by name.
- Filter the recording library using search input.
- Display saved recordings in an organized list.
- View recording information without opening the audio file.

### 💾 Storage and Persistence

- Save audio files locally on the device.
- Store recording metadata using AsyncStorage.
- Keep recordings available after closing and reopening the application.
- Retrieve previously saved recordings when the application starts.
- Manage audio files using Expo FileSystem.
- Support offline access to locally saved recordings.

### 🎨 Application Features

- Dark-themed user interface.
- Simple recording interface.
- Clear recording status and duration display.
- Reusable React Native components.
- Responsive mobile layout.
- Local data persistence.
- User-friendly recording controls.

## 🛠️ Technologies Used

### Frontend and Mobile Development

- React Native
- TypeScript
- Expo
- React Native StyleSheet
- React Native components
- React Hooks

### Audio Recording and Playback

- `expo-audio`
- `AudioModule`
- `useAudioRecorder`
- `useAudioRecorderState`
- `useAudioPlayer`
- `useAudioPlayerStatus`
- `RecordingPresets`

### Data Storage and File Management

- `@react-native-async-storage/async-storage`
- `expo-file-system`
- Local device file storage
- JSON-based recording metadata

### Development Tools

- Git and GitHub
- npm
- Visual Studio Code
- Expo CLI
- Expo Go / Development Build
- TypeScript Compiler
- Expo Doctor
- EAS Build

## 📚 What I Learned

- Building mobile applications using React Native and Expo.
- Developing applications using TypeScript.
- Organizing a React Native project using reusable components.
- Working with Expo Audio.
- Requesting and handling microphone permissions.
- Accessing the device microphone.
- Recording actual audio from a mobile device.
- Starting and stopping audio recordings.
- Saving audio files locally.
- Playing saved audio recordings.
- Implementing play, pause and resume functionality.
- Managing audio playback progress and seeking.
- Displaying recording duration and playback position.
- Working with AsyncStorage for persistent data storage.
- Managing files using Expo FileSystem.
- Implementing CRUD operations (Create, Read, Update and Delete).
- Renaming and deleting saved recordings.
- Implementing search functionality.
- Managing asynchronous operations with JavaScript and TypeScript.
- Testing and debugging a React Native application.
- Using Git and GitHub for version control.

## 🏗️ Application Architecture

Voice Journal follows a simple layered architecture. The screen handles the main user interface, reusable components provide the playback and rename interfaces, services manage recording information and audio files, and device storage keeps the recordings available between application sessions.

```text
┌────────────────────────────────────┐
│           React Native UI          │
│                                    │
│          Voice Journal             │
│                                    │
│   Recording · Recording Library    │
│   Search · Playback · Management   │
└──────────────────┬─────────────────┘
                   |
                   | User interactions
                   v
┌────────────────────────────────────┐
│         Reusable Components        │
│                                    │
│       RecordingPlayer              │
│       RenameRecordingModal         │
│                                    │
└──────────────────┬─────────────────┘
                   |
                   | Function calls
                   v
┌────────────────────────────────────┐
│             Services               │
│                                    │
│        RecordingService            │
│                                    │
│   Save · Retrieve · Rename         │
│          Delete Recordings         │
└──────────────────┬─────────────────┘
                   |
                   | Local data operations
                   v
┌────────────────────────────────────┐
│          Device Storage            │
│                                    │
│     Expo FileSystem                │
│     AsyncStorage                   │
│                                    │
│     Audio Files                    │
│     Recording Metadata             │
└────────────────────────────────────┘

┌────────────────────────────────────┐
│            Expo Audio              │
│                                    │
│   Microphone · Audio Recording     │
│          Audio Playback            │
└────────────────────────────────────┘
```

### Application Flow

1. A user opens Voice Journal.
2. The application requests microphone permission when the user starts recording.
3. The user starts recording using the device microphone.
4. The application displays the recording status and elapsed duration.
5. The user stops the recording.
6. The actual audio file is saved on the device.
7. Recording information, including its name, file location, duration and creation date, is stored using AsyncStorage.
8. The saved recording appears in the recording library.
9. The user can play, pause, resume and seek through saved recordings.
10. The user can search for recordings by name.
11. The user can rename or delete recordings.
12. The application retrieves saved recording information when it is reopened.

## 📁 Project Structure

```text
React-Native-Audio-Recorder-/
├── README.md
├── app.json
├── eas.json
├── package.json
├── tsconfig.json
├── assets/
│   └── ...
└── src/
    ├── app/
    │   ├── _layout.tsx
    │   └── index.tsx
    ├── components/
    │   ├── RecordingPlayer.tsx
    │   └── RenameRecordingModal.tsx
    ├── services/
    │   └── recordingService.ts
    └── types/
        └── recording.ts
```

### Folder Responsibilities

| Folder | Responsibility |
|---|---|
| `app/` | Application screens and Expo Router navigation |
| `components/` | Reusable recording playback and rename components |
| `services/` | Saving, retrieving, renaming and deleting recording information and files |
| `types/` | TypeScript models for recording data |
| `assets/` | Application images, icons and other static resources |

### Main Files

| File | Responsibility |
|---|---|
| `index.tsx` | Main Voice Journal screen, recording controls, recording library and search |
| `_layout.tsx` | Root application layout and navigation configuration |
| `RecordingPlayer.tsx` | Audio playback controls and playback progress |
| `RenameRecordingModal.tsx` | Interface for renaming saved recordings |
| `recordingService.ts` | Local recording metadata and audio file operations |
| `recording.ts` | TypeScript definition for recording information |

## 🔧 Application Commands

### Start Development Server

```bash
npx expo start
```

### Start with Cache Cleared

```bash
npx expo start -c
```

### Check TypeScript

```bash
npx tsc --noEmit
```

### Run Expo Diagnostics

```bash
npx expo-doctor
```

### Check Expo Package Versions

```bash
npx expo install --check
```

### Fix Expo Package Versions

```bash
npx expo install --fix
```

## 📱 Building the Application

Voice Journal can be prepared for Android distribution using Expo Application Services (EAS).

Log in to Expo:

```bash
npx eas-cli@latest login
```

Configure EAS Build if it has not already been configured:

```bash
npx eas-cli@latest build:configure
```

Create an Android APK using the preview profile:

```bash
npx eas-cli@latest build -p android --profile preview
```

> **Note:** The `preview` profile in `eas.json` must be configured for APK distribution if you want an installable Android APK. Native configuration changes may require a new development build.

For more information, see the [Expo EAS Build documentation](https://docs.expo.dev/build/introduction/).

## 🔐 Storage and Data Management

Voice Journal uses local device storage to manage audio recordings and their information.

- **Expo Audio:** Handles microphone permissions, audio recording and playback.
- **Expo FileSystem:** Manages the actual audio files saved on the device.
- **AsyncStorage:** Stores recording metadata, including recording names, file URIs, durations and creation dates.
- **Local storage:** Allows users to access saved recordings without an internet connection.

## 🌐 Project Links

- 💻 **GitHub Repository:** [React Native Audio Recorder](https://github.com/Samukelokhathi/React-Native-Audio-Recorder-)

