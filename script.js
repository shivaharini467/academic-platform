import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyD1NFFYhax8XsIayAJLYMjmyY03qG4lR9o",
    authDomain: "academic-platform-56fd8.firebaseapp.com",
    projectId: "academic-platform-56fd8",
    storageBucket: "academic-platform-56fd8.firebasestorage.app",
    messagingSenderId: "435235039267",
    appId: "1:435235039267:web:c7df70557e9df522b4e996",
    measurementId: "G-D11REJZ0FG"
  };
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

window.register = function() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("Registered Successfully!");
      window.location.href = "dashboard.html";
    })
    .catch(error => alert(error.message));
}

window.login = function() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      window.location.href = "dashboard.html";
    })
    .catch(error => alert(error.message));
}