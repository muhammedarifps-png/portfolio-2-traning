/* =====================================================
   EDIT YOUR DATA HERE
   ===================================================== */
const skills = {
  "Programming languages": ["C", "Python", "Java", "JavaScript"],
  "Web development": ["HTML", "CSS", "JavaScript"],
  "CS fundamentals (learning)": ["Data Structures & Algorithms", "OOP", "DBMS", "Computer Networks", "Operating Systems"],
  "Tools and platforms": ["Git & GitHub", "VS Code", "MySQL", "Linux basics"]
};

// image: path such as "images/proof1.jpg". link: full URL. Leave "" if none.
const achievements = [
  { category: "Academic", title: "[Sample] Semester result or academic award", text: "Add your grade, subject or department recognition." },
  { category: "Programming", title: "[Sample] Coding practice milestone", text: "Add problems solved on HackerRank or a contest you joined." },
  { category: "Projects", title: "[Sample] Project milestone", text: "Describe a project you finished, such as this portfolio or a calculator." },
  { category: "Technical events", title: "[Sample] Hackathon or paper presentation", text: "Add the event name and your role." },
  { category: "Learning", title: "[Sample] Online or NPTEL course", text: "Add the course name and what you learned." },
  { category: "Leadership", title: "[Sample] Volunteering or peer learning", text: "Add the event or club and what you did." }
].map(a => ({ date: "[Academic year]", image: "", link: "", ...a }));

const projects = [
  ["Personal Portfolio Website", "A responsive site presenting my learning journey.", "HTML, CSS, JavaScript"],
  ["Simple Calculator", "Basic arithmetic with a clean button layout.", "HTML, CSS, JavaScript"],
  ["Student Record Management System", "Add, search and update student records.", "Python"],
  ["To-Do List Application", "Add, complete and delete daily tasks.", "JavaScript"],
  ["Library Management System", "Track books, members and issue dates.", "Python, MySQL"],
  ["Number Guessing Game", "Guess a random number with hints.", "Python"],
  ["Tic-Tac-Toe Game", "A two-player browser game.", "HTML, CSS, JavaScript"]
].map(([title, text, tech]) => ({ title, text, tech, image: "", github: "", demo: "" }));

const certificates = ["Programming", "Python", "Web development", "Database", "Technical workshop", "Online course completion"]
  .map(type => ({ title: `[Sample] ${type} certificate`, issuer: "[Issuing organization]", date: "[Completion date]", image: "" }));

const activities = ["College workshop", "Technical seminar", "Coding bootcamp", "Hackathon", "Department activity", "Tech fest", "Volunteering", "Peer-learning session"];

/* =====================================================
   BUILD THE PAGE
   ===================================================== */
const $ = id => document.getElementById(id);

// Creates a simple picture with text, used until you add a real image
function placeholder(label) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240"><rect width="400" height="240" fill="#E5DED3"/><rect x="8" y="8" width="384" height="224" fill="none" stroke="#343434" stroke-dasharray="8"/><text x="200" y="125" fill="#262626" font-family="sans-serif" font-size="20" text-anchor="middle">${label}</text></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}
const picture = (src, label) => `<img src="${src || placeholder(label)}" alt="${label}">`;
// A real link if a URL exists, otherwise a button that explains how to add one
const linkButton = (url, label) => url
  ? `<a class="btn" href="${url}" target="_blank" rel="noopener">${label}</a>`
  : `<button class="btn alt" data-msg="Add the ${label} link in js/script.js">${label}</button>`;

$("skillList").innerHTML = Object.entries(skills).map(([group, list]) =>
  `<article class="card"><h3>${group}</h3>${list.map(s => `<span class="tag">${s}</span>`).join("")}</article>`).join("");

function showAchievements(filter) {
  $("achievementList").innerHTML = achievements
    .filter(a => filter === "All" || a.category === filter)
    .map(a => `<article class="card">${picture(a.image, "Certificate or proof")}
      <span class="tag">${a.category}</span> <span class="tag">${a.date}</span>
      <h3>${a.title}</h3><p>${a.text}</p>
      <div class="row">${linkButton(a.link, "Proof")}</div></article>`).join("");
}
["All", ...achievements.map(a => a.category)].filter((c, i, list) => list.indexOf(c) === i).forEach(category => {
  const button = document.createElement("button");
  button.className = category === "All" ? "btn" : "btn alt";
  button.textContent = category;
  button.onclick = () => {
    document.querySelectorAll("#filters .btn").forEach(b => b.className = "btn alt");
    button.className = "btn";
    showAchievements(category);
  };
  $("filters").appendChild(button);
});
showAchievements("All");

$("projectList").innerHTML = projects.map(p => `<article class="card">${picture(p.image, "Project preview")}
  <h3>${p.title}</h3><p>${p.text}</p><span class="tag">${p.tech}</span>
  <div class="row">${linkButton(p.github, "GitHub")}${linkButton(p.demo, "Live demo")}</div></article>`).join("");

$("certList").innerHTML = certificates.map((c, i) => `<article class="card"><h3>${c.title}</h3>
  <p>${c.issuer}<br>${c.date}</p><div class="row"><button class="btn" data-cert="${i}">View certificate</button></div></article>`).join("");

$("activityList").innerHTML = activities.map(a => `<li><h3>${a}</h3><p>[Date]: add the event name and what you learned.</p></li>`).join("");

document.querySelectorAll("img[data-ph]").forEach(img => img.src = placeholder(img.dataset.ph));

/* ---------- Toast, certificate preview, resume ---------- */
function toast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  setTimeout(() => $("toast").classList.remove("show"), 2500);
}
document.addEventListener("click", e => {
  if (e.target.dataset.msg) toast(e.target.dataset.msg);
  if (e.target.dataset.cert) {
    const c = certificates[e.target.dataset.cert];
    $("previewTitle").textContent = c.title;
    $("previewImg").src = c.image || placeholder("Add certificate image");
    $("previewImg").alt = c.title;
    $("preview").showModal();
  }
});
$("closeBtn").onclick = () => $("preview").close();

// Downloads a text resume. To use a PDF, replace this with a link to your file.
$("resumeBtn").onclick = () => {
  const text = "Muhammed Arif\nBCA 1st-Year Student, Jain University\nEmail: [your email]\nSkills: [your skills]\nProjects: [your projects]";
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
  a.download = "Muhammed_Arif_Resume.txt";
  a.click();
};

/* ---------- Menu and theme ---------- */
function setMenu(open) {
  $("menu").classList.toggle("open", open);
  $("menuBtn").setAttribute("aria-expanded", open);
}
$("menuBtn").onclick = () => setMenu(!$("menu").classList.contains("open"));
document.querySelectorAll("#menu a").forEach(a => a.onclick = () => setMenu(false));
$("themeBtn").onclick = () => document.body.classList.toggle("dark");

/* ---------- Scroll: active link and back-to-top ---------- */
function onScroll() {
  let current = "home";
  document.querySelectorAll("main section").forEach(s => {
    if (s.getBoundingClientRect().top < 150) current = s.id;
  });
  // The last section may be too short to reach the top
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) current = "contact";
  document.querySelectorAll("#menu a").forEach(a => a.classList.toggle("active", a.hash === "#" + current));
  $("topBtn").classList.toggle("show", window.scrollY > 500);
}
window.addEventListener("scroll", onScroll);
onScroll();
$("topBtn").onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

/* ---------- Reveal on scroll ---------- */
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) {
    entry.target.classList.add("visible");
    observer.unobserve(entry.target);
  }
}));
document.querySelectorAll("main section:not(.hero)").forEach(s => {
  s.classList.add("reveal");
  observer.observe(s);
});

/* ---------- Typing animation ---------- */
const words = ["learning to code", "building small projects", "exploring web design", "a BCA student"];
let word = 0, letter = 0, deleting = false;
function type() {
  letter += deleting ? -1 : 1;
  $("typed").textContent = words[word].slice(0, letter);
  let delay = deleting ? 40 : 90;
  if (!deleting && letter === words[word].length) { deleting = true; delay = 1400; }
  else if (deleting && letter === 0) { deleting = false; word = (word + 1) % words.length; }
  setTimeout(type, delay);
}
type();

/* ---------- Contact form validation ---------- */
$("form").onsubmit = e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  let error = "";
  if (Object.values(data).some(v => !v.trim())) error = "Please fill in every field.";
  else if (!/^\S+@\S+\.\S+$/.test(data.email)) error = "Please enter a valid email address.";
  else if (data.message.trim().length < 10) error = "Message must be at least 10 characters.";
  $("formMsg").textContent = error || "Your email app should open. The message is not sent until you press Send there.";
  if (!error) location.href = `mailto:your.email@example.com?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(`${data.message}\n\nFrom: ${data.name} (${data.email})`)}`;
};
