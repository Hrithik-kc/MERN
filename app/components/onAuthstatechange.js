// 👉 onAuthStateChanged tracks the user by listening to Firebase’s stored authentication session and triggers whenever the login state changes.

// 💡 Important interview concept:
// onAuthStateChanged runs in 3 situations:
// User logs in
// User logs out
// Page refresh (Firebase restores session)

// Explanation
// 👉 Firestore Offline Persistence stores data in the browser so the app can read/write data offline and automatically sync with the database when the internet returns.