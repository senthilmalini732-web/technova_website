function toggleMenu() {
    document.getElementById("links").classList.toggle("show");
}

// Services
const services = [
    ["Web Development", "Fast, secure and responsive websites and web applications."],
    ["Mobile App Development", "Android and iOS apps with smooth user experience."],
    ["UI/UX Design", "Beautiful and user-friendly designs for web and mobile."],
    ["Cloud Solutions", "Cloud migration, hosting and maintenance services."],
    ["AI Solutions", "Chatbots, automation and intelligent data solutions."],
    ["Digital Marketing", "SEO, social media and online marketing to grow your brand."]
];

document.getElementById("serviceGrid").innerHTML = services.map(function(s) {
    return `<div class="card"><h3>${s[0]}</h3><p>${s[1]}</p></div>`;
}).join("");

// Portfolio
const works = [
    ["E-Commerce Website", "web", "photo-1556742049-0cfed4f6a45d"],
    ["Food Delivery App", "mobile", "photo-1512941937669-90a1b58e7e9c"],
    ["AI Chatbot", "ai", "photo-1531746790731-6c087fecd65a"],
    ["Hospital Management", "web", "photo-1576091160399-112ba8d25d1d"],
    ["Fitness App", "mobile", "photo-1476480862126-209bfaa8edc8"],
    ["Face Recognition", "ai", "photo-1507146426996-ef05306b995a"]
];

function showWork(type) {
    document.getElementById("workGrid").innerHTML = works
        .filter(function(w) {
            return type === "all" || w[1] === type;
        })
        .map(function(w) {
            return `
            <div class="card">
                <img src="https://images.unsplash.com/${w[2]}?w=600">
                <h3>${w[0]}</h3>
                <p>Category: ${w[1].toUpperCase()}</p>
            </div>`;
        }).join("");
}

showWork("all");

function filterWork(type, btn) {
    document.querySelectorAll(".filter button").forEach(function(b) {
        b.classList.remove("active");
    });

    btn.classList.add("active");
    showWork(type);
}

// Testimonials
const tests = [
    ['"TechNova delivered our website on time with excellent quality."', "- David, Retail Company"],
    ['"Best software team we have worked with. Highly recommended!"', "- Anitha, Startup Founder"],
    ['"Our mobile app downloads increased after TechNova redesigned it."', "- Karthik, Fitness Company"]
];

let ti = 0;

function showTest() {
    document.getElementById("testText").textContent = tests[ti][0];
    document.getElementById("testName").textContent = tests[ti][1];
}

function changeTest(n) {
    ti = (ti + n + tests.length) % tests.length;
    showTest();
}

showTest();
setInterval(function() {
    changeTest(1);
}, 4000);

// FAQ
const faqs = [
    ["How long does a website take?", "A basic website takes 2 to 4 weeks depending on requirements."],
    ["Do you provide maintenance?", "Yes, we provide maintenance and technical support after delivery."],
    ["What is the cost of an app?", "Cost depends on features. Contact us for a free quotation."],
    ["Do you work with startups?", "Yes, we work with startups, small businesses and enterprises."]
];

document.getElementById("faq").innerHTML = faqs.map(function(f) {
    return `
    <div class="faq-item">
        <button class="faq-q" onclick="toggleFaq(this)">${f[0]} +</button>
        <div class="faq-a">${f[1]}</div>
    </div>`;
}).join("");

function toggleFaq(btn) {
    const answer = btn.nextElementSibling;

    if (answer.style.display === "block") {
        answer.style.display = "none";
    } else {
        answer.style.display = "block";
    }
}

// Forms
function submitForm(event, text) {
    event.preventDefault();
    event.target.querySelector(".msg").textContent = text;
    event.target.reset();
    return false;
}

// Counter Animation
document.querySelectorAll(".count").forEach(function(c) {
    let target = Number(c.dataset.target);
    let count = 0;

    let timer = setInterval(function() {
        count += Math.ceil(target / 50);

        if (count >= target) {
            count = target;
            clearInterval(timer);
        }

        c.textContent = count;
    }, 30);
});