// libs/firebase/client.ts

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBstzth3gWBHQJImvJUiw_DbO2phvf8Y3Q",
  authDomain: "social-b1db9.firebaseapp.com",
  projectId: "social-b1db9",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);