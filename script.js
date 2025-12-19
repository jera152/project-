 
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
  console.log("Hamburger menu geopend/gesloten");
});



const countdownElement = document.getElementById("countdown");


const doelDatum = new Date("2026-04-25T00:00:00");

function updateCountdown() {
  const nu = new Date();
  const verschil = doelDatum - nu;

  if (verschil <= 0) {
    countdownElement.textContent = "Het is 25 april 2026!";
    return;
  }

  const dagen = Math.floor(verschil / (1000 * 60 * 60 * 24));
  const uren = Math.floor((verschil / (1000 * 60 * 60)) % 24);
  const minuten = Math.floor((verschil / (1000 * 60)) % 60);
  const seconden = Math.floor((verschil / 1000) % 60);

  countdownElement.textContent =
    `${dagen} dagen ${uren} uur ${minuten} minuten ${seconden} seconden`;

  console.log("Countdown geüpdatet");
}

updateCountdown();
setInterval(updateCountdown, 1000);


const toast = document.getElementById("toast");
const begroeting = document.getElementById("begroeting");

const uur = new Date().getHours();

if (uur < 12) {
  begroeting.textContent = "Goedemorgen!";
} else if (uur < 18) {
  begroeting.textContent = "Goedemiddag!";
} else {
  begroeting.textContent = "Goedenavond!";
}

setTimeout(() => {
  toast.classList.add("show");
  console.log("Toast pop-up getoond");
}, 500);

function sluitToast() {
  toast.classList.remove("show");
}

    
function setCookie(name, value, days) {
  const expires = days
    ? "; expires=" + new Date(Date.now() + days * 864e5).toUTCString()
    : "";
  document.cookie = name + "=" + encodeURIComponent(value) + expires + "; path=/; SameSite=Lax";
}

function getCookie(name) {
  return document.cookie
    .split("; ")
    .find(row => row.startsWith(name + "="))
    ?.split("=")[1] || null;
}


const cookieBanner = document.getElementById("cookieBanner");
const acceptBtn = document.getElementById("acceptCookies");
const declineBtn = document.getElementById("declineCookies");


if (!localStorage.getItem("cookies")) {
  cookieBanner.style.display = "flex";
}

acceptBtn.addEventListener("click", () => {
  localStorage.setItem("cookies", "accepted");
  cookieBanner.style.display = "none";
  console.log("Cookies geaccepteerd");
});

declineBtn.addEventListener("click", () => {
  localStorage.setItem("cookies", "necessary");
  cookieBanner.style.display = "none";
  console.log("Alleen noodzakelijke cookies");
});


if (localStorage.getItem("darkmode") === "true") {
  document.body.classList.add("dark-mode");
}



document.getElementById("darkToggle").addEventListener("click", function() {
    document.body.classList.toggle("dark");
});

