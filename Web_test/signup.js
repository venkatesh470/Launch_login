import { auth,db }
from "./firebase.js";

import {
createUserWithEmailAndPassword
}
from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

import {
doc,
setDoc
}
from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

document
.getElementById("signupBtn")
.addEventListener("click",async()=>{

const name=
document.getElementById("name").value;

const email=
document.getElementById("email").value;

const password=
document.getElementById("password").value;

const confirm=
document.getElementById("confirmPassword").value;

if(password!==confirm){

alert("Passwords don't match");
return;

}

try{

const userCredential=
await createUserWithEmailAndPassword(
auth,
email,
password
);

await setDoc(
doc(
db,
"users",
userCredential.user.uid
),
{
name:name,
email:email
}
);

alert("Signup successful");

window.location.href=
"login.html";

}catch(error){

alert(error.message);

}

});