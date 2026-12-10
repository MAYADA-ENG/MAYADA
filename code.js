// ===== البداية =====
document.getElementById("startBtn").addEventListener("click", function () {
  document.getElementById("intro").textContent = "Welcome! Your journey starts now.";
  window.alert("Welcome to Egypt!");
});

// ===== المدن =====
document.getElementById("cairoBtn").addEventListener("click", function () {
  document.getElementById("info").textContent = "Cairo: visit Khan el-Khalili and the Citadel.";
});

document.getElementById("gizaBtn").addEventListener("click", function () {
  document.getElementById("info").textContent = "Giza: see the Pyramids and the Great Sphinx.";
});

document.getElementById("luxorBtn").addEventListener("click", function () {
  document.getElementById("info").textContent = "Luxor: walk through Karnak Temple.";
});

document.getElementById("aswanBtn").addEventListener("click", function () {
  document.getElementById("info").textContent = "Aswan: visit Philae Temple and the Nubian village.";
});

document.getElementById("alexBtn").addEventListener("click", function () {
  document.getElementById("info").textContent = "Alexandria: visit the Library and Qaitbay Citadel.";
});

document.getElementById("sharmBtn").addEventListener("click", function () {
  document.getElementById("info").textContent = "Sharm El Sheikh: dive and see the coral reefs.";
});

// ===== النيل =====
document.getElementById("sailBtn").addEventListener("click", function () {
  document.getElementById("sail").textContent = "You are sailing on the Nile. Enjoy the view!";
});

// ===== المسابقة =====
document.getElementById("q1a").addEventListener("click", function () {
  document.getElementById("r1").textContent = "Correct! ✅";
});

document.getElementById("q1b").addEventListener("click", function () {
  document.getElementById("r1").textContent = "Wrong, try again ❌";
});

document.getElementById("q2a").addEventListener("click", function () {
  document.getElementById("r2").textContent = "Wrong, try again ❌";
});

document.getElementById("q2b").addEventListener("click", function () {
  document.getElementById("r2").textContent = "Correct! ✅";
});

document.getElementById("q3a").addEventListener("click", function () {
  document.getElementById("r3").textContent = "Correct! ✅";
});

document.getElementById("q3b").addEventListener("click", function () {
  document.getElementById("r3").textContent = "Wrong, try again ❌";
});

// ===== الباقات =====
document.getElementById("classicBtn").addEventListener("click", function () {
  document.getElementById("booking").textContent = "You booked the Classic package.";
});

document.getElementById("royalBtn").addEventListener("click", function () {
  document.getElementById("booking").textContent = "You booked the Royal package.";
});

document.getElementById("seaBtn").addEventListener("click", function () {
  document.getElementById("booking").textContent = "You booked the Sea package.";
});

// ===== التسجيل =====
document.getElementById("joinBtn").addEventListener("click", function () {
  document.getElementById("message").textContent = "Thank you for joining us!";
  window.alert("Registration done!");
});