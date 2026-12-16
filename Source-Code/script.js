
let timeFormat = 12;

function updateClock() {
    const now = new Date();

    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    const ampm = hours >= 12 ? "PM" : "AM";

    if (timeFormat === 12) {
        hours = hours % 12 || 12;
    }

    const formattedHours = String(hours).padStart(2, "0");

    document.getElementById("hours").textContent = formattedHours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;

    document.getElementById("ampm").textContent =
        timeFormat === 12 ? ampm : "24 HOUR FORMAT";

    const dateOptions = {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    };

    document.getElementById("date").textContent =
        now.toLocaleDateString("en-IN", dateOptions);

    if (now.getHours() < 12) {
        document.getElementById("greeting").textContent = "Good Morning";
    } else if (now.getHours() < 17) {
        document.getElementById("greeting").textContent = "Good Afternoon";
    } else {
        document.getElementById("greeting").textContent = "Good Evening";
    }
}

function setFormat(format) {
    timeFormat = format;

    document.getElementById("format12").classList.toggle("active", format === 12);
    document.getElementById("format24").classList.toggle("active", format === 24);

    updateClock();
}

function toggleTheme() {
    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    document.getElementById("themeBtn").textContent =
        isLight ? "🌙 Dark Mode" : "☀️ Light Mode";
}

updateClock();
setInterval(updateClock, 1000);
