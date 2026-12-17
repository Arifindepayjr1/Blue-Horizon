import admin from "firebase-admin";

// FIREBASE_SERVICE_ACCOUNT holds the service account JSON. Never commit the key file.
if (!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)),
    });
}

export default admin;
