import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore, collection, addDoc, getDocs, updateDoc, doc} 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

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
const db = getFirestore(app);
const auth = getAuth(app);
let currentUser = null;

onAuthStateChanged(auth, (user) => {
  if (user) {
    currentUser = user;
    loadTasks();
  } else {
    window.location.href = "index.html";
  }
});
// Post Doubt
window.postDoubt = async function () {
  const title = document.getElementById("title").value;
  const subject = document.getElementById("subject").value;
  const description = document.getElementById("description").value;

  if (title === "" || description === "") {
    alert("Please fill all fields");
    return;
  }

  await addDoc(collection(db, "tasks"), {
  title: title,
  date: date,
  completed: false,
  userId: auth.currentUser.uid
});

  alert("Doubt Posted!");
  loadDoubts();
};

// Load Doubts
async function loadDoubts() {
  const querySnapshot = await getDocs(collection(db, "doubts"));
  const doubtList = document.getElementById("doubtList");
  doubtList.innerHTML = "";

  querySnapshot.forEach((doc) => {
    const data = doc.data();
    const doubtId = doc.id;

    doubtList.innerHTML += `
      <div class="card">
        <strong>${data.title}</strong><br>
        <em>${data.subject}</em><br>
        <p>${data.description}</p>

        <input type="text" id="comment-${doubtId}" placeholder="Write a comment">
        <button onclick="postComment('${doubtId}')">Post Comment</button>

        <div id="comments-${doubtId}" style="margin-top:10px;"></div>
      </div>
    `;

    loadComments(doubtId);
  });
}

loadDoubts();
// Post Comment
window.postComment = async function(doubtId) {
  const commentText = document.getElementById(`comment-${doubtId}`).value;

  if (commentText === "") {
    alert("Enter a comment");
    return;
  }

  await addDoc(collection(db, "comments"), {
    doubtId: doubtId,
    text: commentText,
    timestamp: new Date()
  });

  document.getElementById(`comment-${doubtId}`).value = "";
  loadComments(doubtId);
};

// Load Comments
async function loadComments(doubtId) {
  const querySnapshot = await getDocs(collection(db, "comments"));
  const commentSection = document.getElementById(`comments-${doubtId}`);
  commentSection.innerHTML = "";

  querySnapshot.forEach((doc) => {
    const data = doc.data();

    if (data.doubtId === doubtId) {
      commentSection.innerHTML += `
        <p style="background:#f1f1f1; padding:5px; margin:5px 0;">
          ${data.text}
        </p>
      `;
    }
  });
}
// Add Task
window.addTask = async function() {
  const title = document.getElementById("taskTitle").value;
  const date = document.getElementById("taskDate").value;

  if (!currentUser) {
    alert("User not authenticated yet. Refresh page.");
    return;
  }

  if (title === "" || date === "") {
    alert("Fill all fields");
    return;
  }

  await addDoc(collection(db, "tasks"), {
    title: title,
    date: date,
    completed: false,
    userId: currentUser.uid
  });

  document.getElementById("taskTitle").value = "";
  document.getElementById("taskDate").value = "";

  loadTasks();
};

// Load Tasks
async function loadTasks() {
  const querySnapshot = await getDocs(collection(db, "tasks"));
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  querySnapshot.forEach((taskDoc) => {
    const data = taskDoc.data();

    if (auth.currentUser && data.userId === auth.currentUser.uid) {

      const taskId = taskDoc.id;

      taskList.innerHTML += `
        <div class="card">
          <strong>${data.title}</strong><br>
          Deadline: ${data.date}<br>
          Status: ${data.completed ? "✅ Completed" : "❌ Pending"}<br>
          <button onclick="markComplete('${taskId}', ${data.completed})">
            ${data.completed ? "Undo" : "Mark Complete"}
          </button>
        </div>
      `;
    }
  });
}
window.markComplete = async function(taskId, currentStatus) {
  const taskRef = doc(db, "tasks", taskId);

  await updateDoc(taskRef, {
    completed: !currentStatus
  });

  loadTasks();
};
// Add Resource
window.addResource = async function() {
  const title = document.getElementById("resourceTitle").value;
  const subject = document.getElementById("resourceSubject").value;
  const link = document.getElementById("resourceLink").value;

  if (title === "" || subject === "" || link === "") {
    alert("Fill all fields");
    return;
  }

  await addDoc(collection(db, "resources"), {
    title: title,
    subject: subject,
    link: link,
    timestamp: new Date()
  });

  document.getElementById("resourceTitle").value = "";
  document.getElementById("resourceSubject").value = "";
  document.getElementById("resourceLink").value = "";

  loadResources();
};

// Load Resources
async function loadResources() {
  const querySnapshot = await getDocs(collection(db, "resources"));
  const resourceList = document.getElementById("resourceList");
  resourceList.innerHTML = "";

  querySnapshot.forEach((doc) => {
    const data = doc.data();

    resourceList.innerHTML += `
      <div class="card">
        <strong>${data.title}</strong><br>
        Subject: ${data.subject}<br>
        <a href="${data.link}" target="_blank">Open Resource</a>
      </div>
    `;
  });
}

loadResources();
window.logout = async function() {
  await signOut(auth);
  window.location.href = "index.html";
};