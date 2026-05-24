# Offline Notes App

## Overview

This project is a React Native Offline Notes App built using Expo Router and TypeScript. The application allows users to create and store notes locally on their device using AsyncStorage.

The main purpose of this project is to demonstrate persistent local storage in a mobile application. Unlike temporary state-based applications, this app retains user notes even after the application is closed and reopened.

---

# Features

- Add notes using a TextInput field
- Save notes locally using AsyncStorage
- Automatically load saved notes on app startup
- Display notes using FlatList
- Prevent saving empty notes
- Persistent offline data storage

---

# Technologies Used

- React Native
- Expo
- TypeScript
- Expo Router
- AsyncStorage

---

# Installation

## Clone the Repository

```bash
git clone <your-github-repository-url>
```

## Navigate Into the Project Folder

```bash
cd OfflineNotesApp
```

## Install Dependencies

```bash
npm install
```

## Install AsyncStorage

```bash
npx expo install @react-native-async-storage/async-storage
```

## Start the Expo Development Server

```bash
npx expo start
```

---

# Project Structure

```plaintext
OfflineNotesApp/
│
├── src/
│   └── app/
│       └── index.tsx
│
├── package.json
├── app.json
└── README.md
```

---

# How It Works

## Saving Notes

When the user presses the **Save Note** button:

1. The note is added to the notes state array
2. The updated array is converted into a string using `JSON.stringify()`
3. The string is saved locally using `AsyncStorage.setItem()`

## Loading Notes

When the app starts:

1. `useEffect` runs once when the component mounts
2. `AsyncStorage.getItem()` retrieves saved data
3. `JSON.parse()` converts the string back into an array
4. The notes state is updated with the saved notes

---

# AsyncStorage Key

```ts
'@user_notes'
```

---

# Test Cases

## Normal Test Cases

### Test Case 1: Save a Single Note

**Input:**
- "Buy groceries"

**Expected Result:**
- The note appears in the FlatList
- The note remains after restarting the app

**Result:**
- Passed

---

### Test Case 2: Save Multiple Notes

**Input:**
- "Homework"
- "Workout"
- "Meeting at 5"

**Expected Result:**
- All notes display correctly in order
- Notes persist after app restart

**Result:**
- Passed

---

### Test Case 3: Reload Saved Notes

**Action:**
- Close and reopen the app

**Expected Result:**
- Previously saved notes automatically load

**Result:**
- Passed

---

## Edge Test Cases

### Test Case 4: Empty Note Input

**Input:**
- ""

**Expected Result:**
- No note is saved

**Result:**
- Passed

---

### Test Case 5: Whitespace Only Input

**Input:**
- "     "

**Expected Result:**
- No note is saved

**Result:**
- Passed

---

### Test Case 6: Very Long Note

**Input:**
- A very large paragraph of text

**Expected Result:**
- Note saves and displays correctly without crashing

**Result:**
- Passed

---

# Future Improvements

- Delete notes
- Edit existing notes
- Dark mode support
- Categorized notes
- Search functionality

---

## Youtube
https://www.youtube.com/watch?v=Ej71Pq09L5k

---

# Author

Denniz Garza