// ================= NAVBAR SCROLL =================
window.addEventListener("scroll", () => {
    const navbar = document.getElementById("navbar");
    if (navbar) {
        navbar.classList.toggle("scrolled", window.scrollY > 50);
    }
});


// ================= INDEX PAGE =================
function explore() {
    alert("Welcome to Neel Travels ✈️\nLet's plan your luxury trip!");
}


// ================= ABOUT PAGE =================
function toggleText() {
    let more = document.getElementById("moreText");
    if (more) {
        more.style.display = (more.style.display === "none") ? "block" : "none";
    }
}

// Counter Animation
function animateCounter(id, target) {
    let count = 0;
    let speed = target / 100;

    let interval = setInterval(() => {
        count += speed;
        if (count >= target) {
            count = target;
            clearInterval(interval);
        }
        let el = document.getElementById(id);
        if (el) el.innerText = Math.floor(count);
    }, 20);
}

window.addEventListener("load", () => {
    if (document.getElementById("clients")) {
        animateCounter("clients", 500);
        animateCounter("trips", 1200);
        animateCounter("countries", 80);
    }
});


// ================= DESTINATIONS =================
function filterPlaces(category) {
    let places = document.querySelectorAll(".place");
    places.forEach(p => {
        p.style.display =
            (category === "all" || p.classList.contains(category))
                ? "block"
                : "none";
    });
}

function searchPlace(value) {
    let places = document.querySelectorAll(".place");
    places.forEach(p => {
        p.style.display = p.innerText.toLowerCase().includes(value.toLowerCase())
            ? "block"
            : "none";
    });
}

function openModal(name) {
    let modal = document.getElementById("modal");
    let text = document.getElementById("modalText");

    if (modal && text) {
        modal.style.display = "flex";
        text.innerText = name + " - Luxury Package Coming Soon!";
    }
}

function closeModal() {
    let modal = document.getElementById("modal");
    if (modal) modal.style.display = "none";
}


// ================= SERVICES =================
function filterServices(category) {
    let cards = document.querySelectorAll(".service-card");
    cards.forEach(card => {
        card.style.display =
            (category === "all" || card.classList.contains(category))
                ? "block"
                : "none";
    });
}

function book(service) {
    let modal = document.getElementById("modal");
    let name = document.getElementById("serviceName");

    if (modal && name) {
        modal.style.display = "flex";
        name.innerText = service;
    }
}


// ================= CONTACT =================
function handleSubmit(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {
        alert("Please fill all fields!");
        return;
    }

    let msg = document.getElementById("successMsg");
    if (msg) {
        msg.style.display = "block";
        setTimeout(() => {
            msg.style.display = "none";
        }, 3000);
    }

    e.target.reset();
}

function toggleMap() {
    let map = document.getElementById("map");
    if (map) {
        map.style.display =
            map.style.display === "block" ? "none" : "block";
    }
}


// ================= SCROLL ANIMATIONS =================
window.addEventListener("scroll", () => {
    document.querySelectorAll(".card, .place, .service-card, .highlight-box")
        .forEach(el => {
            let top = el.getBoundingClientRect().top;
            if (top < window.innerHeight - 50) {
                el.classList.add("show");
            }
        });
});