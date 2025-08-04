  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

  import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

  const firebaseConfig = {
    apiKey: "AIzaSyCTgvZ8hJfc5ZxIegAmRYXc_AXYhmfn960",
    authDomain: "login-signup-5ffa0.firebaseapp.com",
    projectId: "login-signup-5ffa0",
    storageBucket: "login-signup-5ffa0.firebasestorage.app",
    messagingSenderId: "250279366660",
    appId: "1:250279366660:web:fc4b823ddef20faaf7a551",
    measurementId: "G-6ZHKTF43Y0"
  };

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);

  let getsbtn = document.querySelector("#sbtn")
  getsbtn.addEventListener("click", () =>{
    let email = document.querySelector("#email").value.trim()
    let password = document.querySelector("#pass").value.trim()

    createUserWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    const user = userCredential.user;
    console.log(user.email);
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.log(errorCode )
  });

  })

//   function signup() {
//     console.log("check");
//   }
//   window.signup = signup