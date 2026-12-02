// Dark / light mode
var theme = document.getElementById("theme");
theme.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    theme.textContent = document.body.classList.contains("dark") ? "Light mode" : "Dark mode";
});

// Show more / less
var moreBtn = document.getElementById("more-btn");
var more = document.getElementById("more");
moreBtn.addEventListener("click", function () {
    more.hidden = !more.hidden;
    moreBtn.textContent = more.hidden ? "Show more" : "Show less";
});

// Counting numbers
document.querySelectorAll("[data-count]").forEach(function (el) {
    var target = parseInt(el.dataset.count, 10), n = 0;
    var step = Math.max(1, Math.ceil(target / 40));
    var timer = setInterval(function () {
        n = Math.min(target, n + step);
        el.textContent = n;
        if (n === target) clearInterval(timer);
    }, 30);
});

// Filter places
var filterBtns = document.querySelectorAll(".filters button");
filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        document.querySelectorAll(".cards article").forEach(function (a) {
            a.hidden = btn.dataset.filter !== "all" && a.dataset.type !== btn.dataset.filter;
        });
    });
});

// Image slider
var slides = [
    { bg: "#f6b26b", fg: "#7f1d1d", text: "Morning at the main building" },
    { bg: "#9fc5e8", fg: "#1c4587", text: "Lunch at the canteen" },
    { bg: "#b6d7a8", fg: "#274e13", text: "Sunset at the sports field" }
];
var current = 0;
function showSlide() {
    var s = slides[current];
    document.getElementById("slide").innerHTML =
        '<rect width="400" height="200" fill="' + s.bg + '"/>' +
        '<circle cx="320" cy="50" r="26" fill="#fff2cc"/>' +
        '<rect x="90" y="90" width="220" height="110" fill="' + s.fg + '"/>' +
        '<polygon points="70,90 200,35 330,90" fill="' + s.fg + '" opacity="0.8"/>';
    document.getElementById("caption").textContent = (current + 1) + " / " + slides.length + " - " + s.text;
}
document.getElementById("prev").addEventListener("click", function () {
    current = (current + slides.length - 1) % slides.length; showSlide();
});
document.getElementById("next").addEventListener("click", function () {
    current = (current + 1) % slides.length; showSlide();
});
showSlide();

// Quiz
var questions = [
    { q: "In which district is KMITL located?", a: ["Siam", "Ladkrabang", "Silom"], ok: 1 },
    { q: "What is the name of the coding school on campus?", a: ["42 Bangkok", "Code Land", "Dev Town"], ok: 0 },
    { q: "Which place is best for a quiet study?", a: ["Sports field", "Canteen", "Library"], ok: 2 }
];
var qi = 0, score = 0;
var qEl = document.getElementById("question");
var aEl = document.getElementById("answers");
var rEl = document.getElementById("result");
var restart = document.getElementById("restart");
function showQuestion() {
    var item = questions[qi];
    qEl.textContent = "Question " + (qi + 1) + "/" + questions.length + ": " + item.q;
    aEl.innerHTML = "";
    restart.hidden = true;
    item.a.forEach(function (text, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = text;
        b.addEventListener("click", function () { answer(i); });
        aEl.appendChild(b);
    });
}
function answer(i) {
    if (i === questions[qi].ok) { score++; rEl.textContent = "Correct!"; }
    else { rEl.textContent = "Not quite."; }
    qi++;
    if (qi < questions.length) { showQuestion(); }
    else {
        qEl.textContent = "Finished!";
        aEl.innerHTML = "";
        rEl.textContent = "Your score: " + score + " / " + questions.length;
        restart.hidden = false;
    }
}
restart.addEventListener("click", function () { qi = 0; score = 0; rEl.textContent = ""; showQuestion(); });
showQuestion();

// Contact form
document.getElementById("form").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("name").value.trim();
    document.getElementById("thanks").textContent = "Thank you, " + name + "! We got your message.";
    this.reset();
});

// Highlight the current section in the menu
var links = document.querySelectorAll("nav ul a");
window.addEventListener("scroll", function () {
    var pos = window.scrollY + 120, active = null;
    links.forEach(function (l) {
        var sec = document.querySelector(l.getAttribute("href"));
        if (sec && sec.offsetTop <= pos) active = l;
    });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) active = links[links.length - 1];
    links.forEach(function (l) { l.classList.toggle("current", l === active); });
});
