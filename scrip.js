if (localStorage.getItem("darkmode") === "true") {
  document.body.classList.add("dark-mode");
}


document.getElementById("darkToggle").addEventListener("click", function() {
    document.body.classList.toggle("dark");
});

