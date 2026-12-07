
/* ==================================
   CREATIVE STUDIO BY SJ
   MAIN WEBSITE INTERACTIONS
================================== */



/* ==================================
   CINEMATIC INTRO VIDEO
================================== */

const welcomeVideo = document.getElementById("welcomeVideo");
const toggleSoundBtn = document.getElementById("toggleSoundBtn");
const replayIntroBtn = document.getElementById("replayIntroBtn");

if (welcomeVideo && toggleSoundBtn && replayIntroBtn) {

  // Start video muted
  welcomeVideo.muted = true;

  // Keep sound button synchronized with video controls
  function updateSoundButton() {
    const soundEnabled = !welcomeVideo.muted;

    toggleSoundBtn.textContent = soundEnabled
      ? "SOUND ON"
      : "SOUND OFF";

    toggleSoundBtn.setAttribute(
      "aria-pressed",
      String(soundEnabled)
    );
  }

  updateSoundButton();

  // SOUND ON / OFF
  toggleSoundBtn.addEventListener("click", () => {
    welcomeVideo.muted = !welcomeVideo.muted;
    updateSoundButton();
  });

  // Also update the button if visitors use native video controls
  welcomeVideo.addEventListener("volumechange", updateSoundButton);

  // REPLAY VIDEO
  replayIntroBtn.addEventListener("click", async () => {
    try {
      welcomeVideo.currentTime = 0;
      await welcomeVideo.play();
    } catch (error) {
      console.log("Unable to replay the intro video:", error);
    }
  });

}



/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );

  menuToggle.textContent = isOpen ? "×" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});


/* PORTFOLIO PROJECT DATA

   Replace example filenames and titles
   with your actual video projects.

   Categories:
   product, cinematic, commercial,
   fashion, reels, animation
*/

const projects = [
  {
    title: "Cinematic Product Commercial",
    category: "cinematic",
    video: "project-1.mp4",
    image: "project-1.jpg"
  },
  {
    title: "Cinematic Product Commercial",
    category: "cinematic",
    video: "project-2.mp4",
    image: "project-2.jpg"
  },
  {
    title: "Cinematic Product Commercial",
    category: "cinematic",
    video: "project-3.mp4",
    image: "project-3.jpg"
  },
  {
    title: "Cinematic Product Commercial",
    category: "cinematic",
    video: "project-4.mp4",
    image: "project-4.jpg"
  },
  {
    title: "AI Character Spokesperson Commercial",
    category: "commercial",
    video: "project-5.mp4",
    image: "project-5.jpg"
  },
  {
    title: "Cinematic Product Commercial",
    category: "cinematic",
    video: "project-6.mp4",
    image: "project-6.jpg"
  },
  {
    title: "AI Character Spokesperson Commercial",
    category: "commercial",
    video: "project-7.mp4",
    image: "project-7.jpg"
  },
  {
    title: "Cinematic Product Commercial",
    category: "cinematic",
    video: "project-8.mp4",
    image: "project-8.jpg"
  },
  {
    title: "Fashion Editorial",
    category: "fashion",
    video: "project-9.mp4",
    image: "project-9.jpg"
  },
  {
    title: "Fashion Editorial",
    category: "fashion",
    video: "project-10.mp4",
    image: "project-10.jpg"
  },
  {
    title: "AI Character Spokesperson Commercial",
    category: "commercial",
    video: "project-11.mp4",
    image: "project-11.jpg"
  },
  {
    title: "Social Media Campaign",
    category: "reels",
    video: "project-12.mp4",
    image: "project-12.jpg"
  },
  {
    title: "UGC-Style Product Ad",
    category: "product",
    video: "project-13.mp4",
    image: "project-13.jpg"
  },
  {
    title: "UGC-Style Product Ad",
    category: "product",
    video: "project-14.mp4",
    image: "project-14.jpg"
  },
  {
    title: "UGC-Style Product Ad",
    category: "product",
    video: "project-15.mp4",
    image: "project-15.jpg"
  },
  {
    title: "Social Media Campaign",
    category: "reels",
    video: "project-16.mp4",
    image: "project-16.jpg"
  },
  {
    title: "Social Media Campaign",
    category: "reels",
    video: "project-17.mp4",
    image: "project-17.jpg"
  },
  {
    title: "Social Media Campaign",
    category: "reels",
    video: "project-18.mp4",
    image: "project-18.jpg"
  },
  {
    title: "Visual Experiments",
    category: "animation",
    video: "project-19.mp4",
    image: "project-19.jpg"
  },
  {
    title: "Visual Experiments",
    category: "animation",
    video: "project-20.mp4",
    image: "project-20.jpg"
  },
  {
    title: "Visual Experiments",
    category: "animation",
    video: "project-21.mp4",
    image: "project-21.jpg"
  },
  {
    title: "UGC-Style Product Review",
    category: "product",
    video: "project-22.mp4",
    image: "project-22.jpg"
  },
  {
    title: "UGC-Style Product Ad",
    category: "product",
    video: "project-23.mp4",
    image: "project-23.jpg"
  },
  {
    title: "UGC-Style Product Review",
    category: "product",
    video: "project-24.mp4",
    image: "project-24.jpg"
  },
  {
    title: "Product Ad",
    category: "product",
    video: "project-25.mp4",
    image: "project-25.jpg"
  },
  {
    title: "Product Ad",
    category: "product",
    video: "project-26.mp4",
    image: "project-26.jpg"
  },
  {
   title: "Product Ad",
    category: "product",
    video: "project-27.mp4",
    image: "project-27.jpg"
  },
  {
    title: "Product Ad",
    category: "product",
    video: "project-28.mp4",
    image: "project-28.jpg"
  },
  {
    title: "Product Ad",
    category: "product",
    video: "project-29.mp4",
    image: "project-29.jpg"
  },
  {
    title: "Product Ad",
    category: "product",
    video: "project-30.mp4",
    image: "project-30.jpg"
  },
  {
    title: "Social Media Campaign",
    category: "reels",
    video: "project-31.mp4",
    image: "project-31.jpg"
  },
  {
    title: "Social Media Campaign",
    category: "reels",
    video: "project-32.mp4",
    image: "project-32.jpg"
  },
  {
    title: "Visual Experiments",
    category: "animation",
    video: "project-33.mp4",
    image: "project-33.jpg"
  },
  {
    title: "AI Character Spokesperson Commercial",
    category: "commercial",
    video: "project-34.mp4",
    image: "project-34.jpg"
  },
  {
    title: "AI Character Spokesperson Commercial",
    category: "commercial",
    video: "project-35.mp4",
    image: "project-35.jpg"
  },
  {
    title: "AI Character Spokesperson Commercial",
    category: "commercial",
    video: "project-36.mp4",
    image: "project-36.jpg"
  },
  {
    title: "AI Character Spokesperson Commercial",
    category: "commercial",
    video: "project-37.mp4",
    image: "project-37.jpg"
  },
  {
    title: "AI Character Spokesperson Commercial",
    category: "commercial",
    video: "project-38.mp4",
    image: "project-38.jpg"
  },
  {
    title: "AI Character Spokesperson Commercial",
    category: "commercial",
    video: "project-39.mp4",
    image: "project-39.jpg"
  },
  {
    title: "Product Ad",
    category: "product",
    video: "project-40.mp4",
    image: "project-40.jpg"
  },
  {
    title: "Product Ad",
    category: "product",
    video: "project-41.mp4",
    image: "project-41.jpg"
  },
  {
    title: "Product Ad",
    category: "product",
    video: "project-42.mp4",
    image: "project-42.jpg"
  },
  {
    title: "Social Media Campaign",
    category: "reels",
    video: "project-43.mp4",
    image: "project-43.jpg"
  }
];


/* GENERATE VIDEO GALLERY */

const grid = document.getElementById("videoGrid");
const filters = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lightboxVideo = document.getElementById("lightboxVideo");
const closeLightbox = document.getElementById("lightboxClose");

function renderProjects(category = "all") {
  grid.innerHTML = "";

  const filteredProjects = projects.filter(project =>
    category === "all" || project.category === category
  );

  if (filteredProjects.length === 0) {
    grid.innerHTML =
      '<p class="empty-gallery">No projects in this category yet.</p>';
    return;
  }

  filteredProjects.forEach(project => {
    const card = document.createElement("article");
    card.className = "video-card";

    const thumbnail = document.createElement("button");
    thumbnail.className = "video-thumb";
    thumbnail.type = "button";
    thumbnail.setAttribute(
      "aria-label",
      "Play " + project.title
    );

    const img = document.createElement("img");
    img.src = "assets/images/" + project.image;
    img.alt = project.title;
    img.loading = "lazy";

    const play = document.createElement("span");
    play.className = "play-icon";
    play.textContent = "▶";
    play.setAttribute("aria-hidden", "true");

    thumbnail.append(img, play);

    const info = document.createElement("div");
    info.className = "card-info";

    const title = document.createElement("h3");
    title.textContent = project.title;

    const categoryLabel = document.createElement("span");
    categoryLabel.textContent =
      project.category.toUpperCase();

    info.append(title, categoryLabel);
    card.append(thumbnail, info);
    grid.appendChild(card);

    thumbnail.addEventListener("click", () => {
      openVideo(project);
    });
  });
}


/* VIDEO LIGHTBOX */

function openVideo(project) {
  lightboxVideo.src = "assets/videos/" + project.video;

  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");

  document.body.classList.add("modal-open");

  lightboxVideo.play().catch(() => {
    // Visitor can start playback with video controls.
  });

  closeLightbox.focus();
}

function closeVideo() {
  lightboxVideo.pause();
  lightboxVideo.removeAttribute("src");
  lightboxVideo.load();

  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");

  document.body.classList.remove("modal-open");
}

closeLightbox.addEventListener("click", closeVideo);

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) {
    closeVideo();
  }
});

document.addEventListener("keydown", event => {
  if (
    event.key === "Escape" &&
    lightbox.classList.contains("open")
  ) {
    closeVideo();
  }
});


/* CATEGORY FILTERS */

filters.forEach(button => {
  button.addEventListener("click", () => {

    filters.forEach(filter =>
      filter.classList.remove("active")
    );

    button.classList.add("active");

    renderProjects(button.dataset.filter);
  });
});


/* INITIALIZE */

renderProjects("all");
