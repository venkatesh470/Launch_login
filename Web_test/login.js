import { auth } 
from "./firebase.js";

import {
signInWithEmailAndPassword,
sendPasswordResetEmail
}
from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

document
.getElementById("loginBtn")
.addEventListener("click", async ()=>{

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

try{

await signInWithEmailAndPassword(
auth,
email,
password
);

alert("Login successful");

window.location.href =
"home.html";

}catch(error){

alert(error.message);

}

});


document
.getElementById("forgotBtn")
.addEventListener("click", async ()=>{

const email =
document.getElementById("email").value;

if(!email){

alert("Please enter your email");
return;

}

try{

await sendPasswordResetEmail(
auth,
email
);

alert("Password reset email sent. Check your inbox.");

}catch(error){

alert(error.message);

}

});