import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
const firebaseConfig = {
  apiKey: "AIzaSyDGHYDceCfBBF8puqJ9elFsU5PaW3zvkyw",
  authDomain: "smartbridge-7c880.firebaseapp.com",
  databaseURL: "https://smartbridge-7c880-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "smartbridge-7c880",
  storageBucket: "smartbridge-7c880.firebasestorage.app",
  messagingSenderId: "1060475708462",
  appId: "1:1060475708462:web:02d1c74eea7c65be462bbf"
};
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const bridgeRef = ref(db, "bridge");
onValue(bridgeRef, (snapshot) => {
  const data = snapshot.val();
  if (!data) return;
  document.getElementById("temp").innerText = data.temperature + " °C";
  document.getElementById("distance").innerText = data.distance + " mm";
  document.getElementById("vibration").innerText = data.vibration;
  const statusElement = document.getElementById("status");
  statusElement.innerText = data.status;
  statusElement.style.color = (data.status === "DANGER") ? "red" : "lime";
  const logElement = document.getElementById("log");
  logElement.innerText = ""; // clear old
  logElement.innerText = `Alandi Bridge: T=${data.temperature}°C | D=${data.distance}mm | V=${data.vibration}Hz → ${data.status}`;

});