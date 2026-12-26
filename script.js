

const liveClock = document.getElementById("liveClock");

function updateClock() {
  const now = new Date();

  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");

  liveClock.textContent = `${hours}:${minutes}:${seconds}`;
}

updateClock();
setInterval(updateClock, 1000);


// 2. HAMBURGER MENU

const menuBtn = document.getElementById("menuBtn");
const socialMenu = document.getElementById("socialMenu");

function setMenuOpen(isOpen) {
  socialMenu.classList.toggle("active", isOpen);
  socialMenu.setAttribute("aria-hidden", String(!isOpen));
  menuBtn.setAttribute("aria-expanded", String(isOpen));
  menuBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  document.getElementById("menuIcon").className = isOpen
    ? "fa-solid fa-xmark"
    : "fa-solid fa-bars";
}

menuBtn.addEventListener("click", () => {
  setMenuOpen(!socialMenu.classList.contains("active"));
});

document.getElementById("closeMenuBtn").addEventListener("click", () => {
  setMenuOpen(false);
});

socialMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("click", event => {
  if (!socialMenu.contains(event.target) && !menuBtn.contains(event.target)) {
    setMenuOpen(false);
  }
});


// 3. EDUCATION / EXPERIENCE TABS

const journeyData = {

  education: `
    <h3 class="text-2xl font-bold gold-text">Education</h3>
    <div class="mt-6 border-l-2 border-[#e45d45] pl-5">
      <p class="font-bold text-xl">Bachelor of Science (B.Sc.)</p>
      <p class="text-slate-600 mt-2">M.D. College, Pallu, Hanumangarh</p>
      <p class="text-slate-600 mt-2">2022 - 2025</p>
    </div>
  `,

  experience: `
    <h3 class="text-2xl font-bold gold-text">Experience</h3>
    <div class="mt-6 border-l-2 border-[#138b83] pl-5">
      <p class="font-bold text-xl">Frontend Development</p>
      <p class="text-slate-600 mt-2">Currently building practical projects and improving my skills in HTML, CSS and JavaScript.</p>
      <p class="text-slate-500 mt-2">Personal learning & project experience</p>
    </div>
  `,

  certifications: `
    <h3 class="text-2xl font-bold gold-text">Certifications</h3>
    <div class="mt-6 border-l-2 border-[#138b83] pl-5">
      <p class="font-bold text-xl">RS-CIT</p>
      <p class="text-slate-600 mt-2">Rajasthan State Certificate in Information Technology</p>
      <p class="text-slate-500 mt-2">Completed</p>
    </div>
  `

};

const journeyContent = document.getElementById("journeyContent");
const tabButtons = document.querySelectorAll(".tab-btn");

journeyContent.innerHTML = journeyData.education;

tabButtons.forEach(button => {

  button.addEventListener("click", () => {

    tabButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    journeyContent.innerHTML = journeyData[button.dataset.tab];

  });

});


// 4. PROJECT DATA

const projects = [

  {
    title: "Creative Portfolio",
    category: "javascript",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=85",
    description: "A modern personal portfolio with interactive animations and clean design.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "#",
    github: "https://github.com/"
  },

  {
    title: "Fashion Store",
    category: "react",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85",
    description: "A modern online fashion shopping experience.",
    tech: ["React", "Tailwind CSS"],
    live: "#",
    github: "https://github.com/"
  },

  {
    title: "Weather Dashboard",
    category: "javascript",
    image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=1200&q=85",
    description: "A weather interface displaying current weather information.",
    tech: ["JavaScript", "API", "CSS"],
    live: "#",
    github: "https://github.com/"
  },

  {
    title: "Restaurant Website",
    category: "html",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=85",
    description: "A restaurant website with menu and contact sections.",
    tech: ["HTML", "CSS"],
    live: "#",
    github: "https://github.com/"
  },

  {
    title: "Task Manager",
    category: "javascript",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1200&q=85",
    description: "An interactive task manager to organize daily activities.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "#",
    github: "https://github.com/"
  },

  {
    title: "Travel Explorer",
    category: "react",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=85",
    description: "A travel website showcasing destinations and experiences.",
    tech: ["React", "CSS"],
    live: "#",
    github: "https://github.com/"
  },

  {
    title: "Photography Page",
    category: "html",
    image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=1200&q=85",
    description: "A creative photography portfolio layout.",
    tech: ["HTML", "CSS"],
    live: "#",
    github: "https://github.com/"
  },

  {
    title: "Quiz Application",
    category: "javascript",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85",
    description: "A quiz application with interactive questions and scoring.",
    tech: ["JavaScript", "HTML", "CSS"],
    live: "#",
    github: "https://github.com/"
  }

];


// 5. PROJECT FILTER AND SLIDER

const projectContainer = document.getElementById("projectContainer");
const filterButtons = document.querySelectorAll(".filter-btn");

let currentFilter = "all";
let currentPage = 0;
const projectsPerPage = 3;

function getFilteredProjects() {

  if (currentFilter === "all") {
    return projects;
  }

  return projects.filter(project =>
    project.category === currentFilter
  );

}

function showProjects() {

  const filtered = getFilteredProjects();

  const start = currentPage * projectsPerPage;

  const visible = filtered.slice(start, start + projectsPerPage);

  projectContainer.innerHTML = "";

  visible.forEach((project, index) => {

    projectContainer.innerHTML += `

      <div class="project-card bg-[#ffffff] border border-slate-200 rounded-2xl overflow-hidden reveal show"
        style="animation: fadeDown 0.5s ease ${index * 0.12}s both">

        <img src="${project.image}"
          alt="${project.title}"
          class="w-full h-52 object-cover">

        <div class="p-6">

          <p class="text-xs gold-text font-bold tracking-widest">
            ${project.category.toUpperCase()}
          </p>

          <h3 class="heading text-xl font-bold mt-3">
            ${project.title}
          </h3>

          <p class="text-slate-600 text-sm leading-7 mt-3">
            ${project.description}
          </p>

          <div class="flex flex-wrap gap-2 mt-5">

            ${project.tech.map(item =>
      `<span class="bg-[#e45d45]/10 text-[#e45d45] text-xs px-3 py-2 rounded-full">${item}</span>`
    ).join("")}

          </div>

          <button class="view-project mt-6 text-[#138b83] font-semibold"
            data-index="${projects.indexOf(project)}">
            Explore Project
            <i class="fa-solid fa-arrow-right ml-2"></i>
          </button>

        </div>

      </div>

    `;

  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / projectsPerPage));

  document.getElementById("pageNumber").textContent =
    `${currentPage + 1} / ${totalPages}`;

  document.getElementById("prevProject").disabled = currentPage === 0;

  document.getElementById("nextProject").disabled =
    currentPage >= totalPages - 1;

}

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    filterButtons.forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    currentFilter = button.dataset.filter;
    currentPage = 0;

    showProjects();

  });

});

document.getElementById("prevProject").addEventListener("click", () => {

  if (currentPage > 0) {
    currentPage--;
    showProjects();
  }

});

document.getElementById("nextProject").addEventListener("click", () => {

  const totalPages = Math.ceil(
    getFilteredProjects().length / projectsPerPage
  );

  if (currentPage < totalPages - 1) {
    currentPage++;
    showProjects();
  }

});

showProjects();


// 6. PROJECT DETAILS POPUP

const projectModal = document.getElementById("projectModal");

projectContainer.addEventListener("click", event => {

  const button = event.target.closest(".view-project");

  if (!button) return;

  const project = projects[Number(button.dataset.index)];

  document.getElementById("modalImage").src = project.image;
  document.getElementById("modalTitle").textContent = project.title;
  document.getElementById("modalDescription").textContent = project.description;

  document.getElementById("modalTech").innerHTML =
    project.tech.map(item =>
      `<span class="bg-[#e45d45]/10 text-[#e45d45] px-3 py-2 rounded-full text-xs">${item}</span>`
    ).join("");

  document.getElementById("modalLive").href = project.live;
  document.getElementById("modalGithub").href = project.github;

  projectModal.classList.add("active");

});

document.getElementById("closeProjectModal").addEventListener("click", () => {
  projectModal.classList.remove("active");
});


// 7. ANIMATED COUNTERS

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries, observer) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      const counter = entry.target;
      const target = Number(counter.dataset.target);
      const duration = 1800;
      const startTime = performance.now();

      function animateNumber(currentTime) {

        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        const smoothProgress = 1 - Math.pow(1 - progress, 4);

        counter.textContent =
          Math.floor(target * smoothProgress) + "+";

        if (progress < 1) {
          requestAnimationFrame(animateNumber);
        } else {
          counter.textContent = target + "+";
        }

      }

      requestAnimationFrame(animateNumber);

      observer.unobserve(counter);

    }

  });

}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));


// 8. TESTIMONIAL SLIDER

const testimonials = [

  {
    text: "Abhishek is a dedicated learner who brings creativity and attention to detail to every project.",
    name: "Jordan Lee",
    role: "Project Mentor"
  },

  {
    text: "Working together was a great experience. Alex always brings fresh ideas and enthusiasm.",
    name: "Taylor Smith",
    role: "Team Collaborator"
  }

];

let reviewIndex = 0;

function showReview() {

  document.getElementById("testimonialText").textContent =
    testimonials[reviewIndex].text;

  document.getElementById("testimonialName").textContent =
    testimonials[reviewIndex].name;

  document.getElementById("testimonialRole").textContent =
    testimonials[reviewIndex].role;

}

document.getElementById("nextReview").addEventListener("click", () => {

  reviewIndex = (reviewIndex + 1) % testimonials.length;
  showReview();

});

document.getElementById("prevReview").addEventListener("click", () => {

  reviewIndex =
    (reviewIndex - 1 + testimonials.length) % testimonials.length;

  showReview();

});


// 9. FAQ ACCORDION

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

  const question = item.querySelector(".faq-question");
  const icon = question.querySelector("i");

  question.addEventListener("click", () => {

    const wasActive = item.classList.contains("active");

    faqItems.forEach(faq => {

      faq.classList.remove("active");

      const faqIcon = faq.querySelector("i");
      faqIcon.classList.replace("fa-minus", "fa-plus");

    });

    if (!wasActive) {

      item.classList.add("active");
      icon.classList.replace("fa-plus", "fa-minus");

    }

  });

});


// 10. CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", event => {

  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  document.getElementById("nameError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("messageError").textContent = "";

  let valid = true;

  if (name.length < 2) {

    document.getElementById("nameError").textContent =
      "Please enter at least 2 characters.";

    valid = false;

  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {

    document.getElementById("emailError").textContent =
      "Please enter a valid email.";

    valid = false;

  }

  const wordCount = message.split(/\s+/).filter(word => word.length > 0).length;

  if (wordCount < 10) {

    document.getElementById("messageError").textContent =
      "Message must contain at least 10 words.";

    valid = false;

  }

  if (valid) {

    document.getElementById("successModal").classList.add("active");
    contactForm.reset();

  }

});

document.getElementById("closeSuccess").addEventListener("click", () => {

  document.getElementById("successModal").classList.remove("active");

});


// 11. BACK TO TOP

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

  if (window.scrollY > 400) {
    backToTop.style.display = "flex";
  } else {
    backToTop.style.display = "none";
  }

});

backToTop.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


// 12. SCROLL REVEAL

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries, observer) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("show");
      observer.unobserve(entry.target);

    }

  });

}, { threshold: 0.15 });

revealElements.forEach(element => revealObserver.observe(element));


// 13. SKILL BAR ANIMATION

const skillObserver = new IntersectionObserver((entries, observer) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      const bar = entry.target;
      bar.style.width = bar.dataset.width;

      observer.unobserve(bar);

    }

  });

}, { threshold: 0.5 });

document.querySelectorAll(".skill-fill").forEach(bar => {
  skillObserver.observe(bar);
});


// 14. ESCAPE KEY

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {

    projectModal.classList.remove("active");
    document.getElementById("successModal").classList.remove("active");
    setMenuOpen(false);

  }

});
