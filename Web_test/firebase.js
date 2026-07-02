import { initializeApp }
from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";

import { getAuth }
from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

import { getFirestore }
from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

const firebaseConfig = {
 apiKey: "AIzaSyBus0Fsd_ZyRVvsB6uIUz9EcbWTv97eb68",
 authDomain: "userlogin-e48ab.firebaseapp.com",
 projectId: "userlogin-e48ab",
 storageBucket: "userlogin-e48ab.firebasestorage.app",
 messagingSenderId: "557212242807",
 appId: "1:557212242807:web:919c0f7793673767ec0772"
};

const app=initializeApp(firebaseConfig);

export const auth=getAuth(app);
export const db=getFirestore(app);