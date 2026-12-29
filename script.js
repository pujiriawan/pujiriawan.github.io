
const navbar = document.getElementById("navbar");
const toggle = document.getElementById("menuToggle");

// Mobile navigation
toggle.addEventListener("click", () => {
  navbar.classList.toggle("show");
});

// Dropdown navigation
document.querySelectorAll(".nav-button").forEach(button => {
  button.addEventListener("click", event => {
    event.stopPropagation();

    const parent = button.closest(".nav-dropdown");
    const isOpen = parent.classList.contains("open");

    document.querySelectorAll(".nav-dropdown").forEach(item => {
      item.classList.remove("open");
    });

    if (!isOpen) {
      parent.classList.add("open");
    }
  });
});

// Close dropdown when clicking outside
document.addEventListener("click", event => {
  if (!event.target.closest(".nav-dropdown")) {
    document.querySelectorAll(".nav-dropdown").forEach(item => {
      item.classList.remove("open");
    });
  }
});

// Dynamic page navigation
const pages = {
  home: {
    title: "Home",
    content: `
      <section class="content-section">
        <h2>About Me</h2>
        <p>Halo! Saya Puji Riawan. Selamat datang di personal website saya. Website ini berisi profil, penelitian, project, pengalaman dan aktivitas profesional saya.</p>
      </section>
      <section class="content-section">
        <h2>Research</h2>
        <p>Research interests: Post Quantum Cryptography, Security Engineering and Infrastructure Security.</p>
      </section>
      <section class="content-section">
        <h2>News</h2>
        <ul class="news-list">
          <li>2026: Latest professional activities.</li>
          <li>2026: Research and technical exploration.</li>
        </ul>
      </section>
      <section class="content-section">
        <h2>Bio</h2>
        <p>Professional biography and career journey.</p>
      </section>
    `
  }
};

document.querySelectorAll("[data-page]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();

    const page = link.dataset.page;
    const content = document.getElementById("mainContent");

    if (page === "home") {
      content.innerHTML = `
        <div class="breadcrumb">Home <span></span></div>
        ${pages.home.content}
      `;
    } else {
      const labels = {
        pqc: "Post Quantum Cryptography",
        security: "Security Engineer",
        infrastructure: "Infrastructure Security Engineer",
        work: "Work Gallery",
        fun: "Have Fun",
        articles: "Articles",
        notes: "Technical Notes",
        hijab: "Hijab Collection",
        diy: "DIY Products",
        maps: "My Location & Maps"
      };

      content.innerHTML = `
        <div class="breadcrumb">
          Home <span></span> ${labels[page] || page}
        </div>
        <section class="content-section">
          <h2>${labels[page] || page}</h2>
          <p>Content for ${labels[page] || page} will be displayed here.</p>
        </section>
      `;
    }

    document.querySelectorAll(".nav-dropdown").forEach(item => {
      item.classList.remove("open");
    });

    navbar.classList.remove("show");
    window.scrollTo({top: 0, behavior: "smooth"});
  });
});
