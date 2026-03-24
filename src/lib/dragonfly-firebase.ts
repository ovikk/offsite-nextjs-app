import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

let app: App | null = null;

function getDragonflyApp(): App {
  if (app) return app;

  const existing = getApps().find((a) => a.name === "dragonfly");
  if (existing) {
    app = existing;
    return app;
  }

  const projectId = process.env.DRAGONFLY_FIREBASE_PROJECT_ID;
  const clientEmail = process.env.DRAGONFLY_FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.DRAGONFLY_FIREBASE_PRIVATE_KEY;

  if (!projectId || !clientEmail || !privateKey) {
    throw new Error(
      "Missing Dragonfly Firebase credentials. " +
        "Set DRAGONFLY_FIREBASE_PROJECT_ID, DRAGONFLY_FIREBASE_CLIENT_EMAIL, DRAGONFLY_FIREBASE_PRIVATE_KEY"
    );
  }

  app = initializeApp(
    {
      credential: cert({
        projectId,
        clientEmail,
        privateKey: privateKey.replace(/\\n/g, "\n"),
      }),
    },
    "dragonfly"
  );

  return app;
}

export function getDragonflyFirestore(): Firestore {
  return getFirestore(getDragonflyApp());
}
