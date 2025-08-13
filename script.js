/* ==========================
   Editable data block (change values here)
   ========================== */

const DATA = {
  // Problem counts per platform
  platforms: {
    LeetCode: 56,
    GFG: 63,
    CodeChef: 125,
    "Naukri/Code360": 31
  },

  // Project language breakdowns (project-level). Percentages (or relative weights) per project
  projects: {
    "Media Uploader": { Python: 70, HTML: 10, CSS: 20 },
    "Weather App": { HTML: 50, CSS: 30, JS: 20 },
    "Password Generator": { HTML: 60, CSS: 20, JS: 20 }
  },

  // Activity example (monthly or weekly sample)
  activity: {
    labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
    values: [3,5,2,4,6,0,1] // replace with your actual activity numbers
  },

  // Counts for counters (optional)
  totals: {
    problems: null, // if null it will sum platform totals
    projects: 5,
    commits: 420 // example number
  }
};

/* ==========================
   Utility helpers
   ========================== */

function sum(obj){
  return Object.values(obj).reduce((s,v)=>s+(typeof v === "number" ? v : 0),0);
}

/* ==========================
   Setup counters & charts
   ========================== */

document.addEventListener("DOMContentLoaded", () => {
  // compute totals
  const platformSum = sum(DATA.platforms);
  DATA.totals.problems = DATA.totals.problems || platformSum;

  // animate counters
  animateCounter("totalProblems", DATA.totals.problems);
  animateCounter("totalProjects", DATA.totals.projects);
  animateCounter("totalCommits", DATA.totals.commits);

  // build combined language breakdown across projects
  const combinedLang = combineProjectLangs(DATA.projects);

  // create charts
  createBarChart("barChart", DATA.platforms);
  createPieChart("pieChart", combinedLang);
  createLineChart("lineChart", DATA.activity);

  // reveal animations on scroll
  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll(); // initial call

  // theme toggle
  const themeBtn = document.getElementById("theme-toggle");
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    themeBtn.textContent = document.body.classList.contains("light-mode") ? "🌙" : "☀️";
  });

  // smooth nav links
  document.querySelectorAll('.nav-link').forEach(a=>{
    a.addEventListener('click', (e)=>{
      // anchor target
      const href = a.getAttribute('href');
      if(!href || !href.startsWith('#')) return;
      e.preventDefault();
      const target = document.querySelector(href);
      if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });

  // start raindrops canvas
  initRaindrops();
});

/* ==========================
   Counter animation
   ========================== */
function animateCounter(id, target){
  const el = document.getElementById(id);
  if(!el) return;
  const duration = 1200;
  const fps = 60;
  const steps = Math.round(duration / (1000 / fps));
  const stepVal = target / steps;
  let current = 0;
  let i = 0;
  const t = setInterval(()=>{
    i++;
    current = Math.min(target, Math.round(current + stepVal));
    el.textContent = current;
    if(i >= steps) {
      el.textContent = target;
      clearInterval(t);
    }
  }, 1000 / fps);
}

/* ==========================
   Charts (Chart.js wrappers)
   ========================== */

function createBarChart(canvasId, dataObj){
  const ctx = document.getElementById(canvasId).getContext('2d');
  const labels = Object.keys(dataObj);
  const values = Object.values(dataObj);
  return new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Problems',
        data: values,
        backgroundColor: ['#4fc3f7','#7efcbf','#ffd166','#ff7eb6'],
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display:false } },
      animation: { duration: 900 }
    }
  });
}

function createPieChart(canvasId, dataObj){
  const ctx = document.getElementById(canvasId).getContext('2d');
  const labels = Object.keys(dataObj);
  const values = Object.values(dataObj);
  return new Chart(ctx, {
    type: 'pie',
    data: { labels, datasets: [{ data: values, backgroundColor: ['#1abc9c','#3498db','#f1c40f','#e74c3c','#9b59b6'] }] },
    options: { responsive:true, animation:{animateRotate:true,duration:900} }
  });
}

function createLineChart(canvasId, activity){
  const ctx = document.getElementById(canvasId).getContext('2d');
  return new Chart(ctx, {
    type: 'line',
    data: {
      labels: activity.labels,
      datasets: [{
        label: 'Activity',
        data: activity.values,
        borderColor: '#ff7eb6',
        backgroundColor: 'rgba(255,126,182,0.12)',
        fill: true,
        tension: 0.35,
        pointRadius: 4
      }]
    },
    options: { responsive:true, plugins: { legend: { display:false } }, animation:{duration:900} }
  });
}

/* ==========================
   Combine project languages to a single distribution
   (averages each project weight equally)
   ========================== */
function combineProjectLangs(projects){
  // accumulate
  const totals = {};
  const projectCount = Object.keys(projects).length;
  for(const proj of Object.keys(projects)){
    const langs = projects[proj];
    for(const k of Object.keys(langs)){
      totals[k] = (totals[k] || 0) + langs[k];
    }
  }
  // average across projects (so percentages scale)
  for(const k of Object.keys(totals)) totals[k] = +(totals[k] / projectCount).toFixed(1);
  return totals;
}

/* ==========================
   Reveal on scroll (fade-in)
   ========================== */
function revealOnScroll(){
  const fadeEls = document.querySelectorAll('.card, .counter');
  fadeEls.forEach(el=>{
    const rect = el.getBoundingClientRect();
    if(rect.top < window.innerHeight - 80){
      el.classList.add('visible');
      el.classList.remove('fade');
    } else {
      // optional: keep visible once shown; comment out next line to keep once visible
      // el.classList.remove('visible');
      // el.classList.add('fade');
    }
  });
}

// Toggle menu for mobile
function toggleMenu() {
  document.querySelector('.sidebar').classList.toggle('active');
}

// Close menu when clicking close button
function closeMenu() {
  document.querySelector('.sidebar').classList.remove('active');
}

// Example Chart.js graph
const ctx = document.getElementById('myChart').getContext('2d');
new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['LeetCode', 'GFG', 'CodeChef', 'Naukri/Code360'],
    datasets: [{
      label: 'Problem Solving',
      data: [56, 63, 125, 31],
      backgroundColor: ['#4cafef', '#ff9800', '#f44336', '#8bc34a']
    }]
  }
});
// === Theme Toggle ===
const themeToggleBtn = document.getElementById("theme-toggle");
const body = document.body;

// Load saved theme preference
if (localStorage.getItem("theme") === "light") {
  body.classList.add("light-mode");
  themeToggleBtn.textContent = "🌙";
} else {
  themeToggleBtn.textContent = "☀️";
}

themeToggleBtn.addEventListener("click", () => {
  body.classList.toggle("light-mode");

  if (body.classList.contains("light-mode")) {
    localStorage.setItem("theme", "light");
    themeToggleBtn.textContent = "🌙";
  } else {
    localStorage.setItem("theme", "dark");
    themeToggleBtn.textContent = "☀️";
  }
});

