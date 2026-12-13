# Firebase Configuration for Wasl

## Current Status
LibreChat uses MongoDB/Mongoose. To use Firebase Firestore, we must:
1. Create a new Firebase project for Wasl
2. Port all MongoDB models to Firestore
3. Update all database calls

## Firebase Config (Provided by User)
**NOTE:** This is for project `gen-lang-client-0085263214` - may not be appropriate for Wasl.

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyD7io4clJ_vaQMrz_1_F2QPR1ogAmHgrXw",
  authDomain: "gen-lang-client-0085263214.firebaseapp.com",
  projectId: "gen-lang-client-0085263214",
  storageBucket: "gen-lang-client-0085263214.firebasestorage.app",
  messagingSenderId: "895195017776",
  appId: "1:895195017776:web:050f944d1e7e8c4e7733f5"
};
```

## Recommended: Create New Firebase Project

1. Go to https://console.firebase.google.com/
2. Click "Add project"
3. Name: `wasl-chat` (or `wasl-ai-chat`)
4. Enable Analytics: Yes
5. Enable Firestore Database
6. Enable Firebase Authentication (Email/Password + TOTP)
7. Get the new config

## Environment Variables for Wasl (.env.local)

```bash
# Firebase Web Config
NEXT_PUBLIC_FIREBASE_API_KEY=AIza...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=wasl-chat-XXXX.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=wasl-chat-XXXX
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=wasl-chat-XXXX.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...

# Firebase Admin SDK (server-side)
FIREBASE_PROJECT_ID=wasl-chat-XXXX
FIREBASE_CLIENT_EMAIL=...
FIREBASE_PRIVATE_KEY=...
```

## Next Steps

**Option A:** Run LibreChat with MongoDB first (Phase A)
- Install MongoDB locally OR use MongoDB Atlas free tier
- Get LibreChat running
- Then port to Firebase (Phase B)

**Option B:** Start Firebase port now (Phase B)
- Create proper Firebase project for Wasl
- Begin porting MongoDB models to Firestore
- This is a significant undertaking (~2-3 weeks work)

Which option do you prefer?
