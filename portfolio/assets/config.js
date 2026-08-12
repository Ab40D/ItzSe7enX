/* ============================================================
   LINKS CONFIGURATION — edit this one file to update all links
   ============================================================ */

const LINKS = {
  linkedin: "https://www.linkedin.com/in/abdelkhalekmammeri/",
  github:   "https://github.com/Ab40D",
  youtube:  "https://www.youtube.com/@abdelkhalekmammeri",
  email:    "abdelkhalekmammeri@gmail.com",
  cv:       "cv.pdf",                                          // path to your CV PDF
};

/* Applies the links above — no need to edit below this line */

document.querySelectorAll("[data-link]").forEach(function (el) {
  const key = el.getAttribute("data-link");

  if (key === "email") {
    el.href = "mailto:" + LINKS.email;
  } else if (LINKS[key]) {
    el.href = LINKS[key];
    // LinkedIn, GitHub and YouTube open in a new tab
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  }
});

/* CV buttons (index.html/cv.html) */
document.querySelectorAll("[data-cv]").forEach(function (el) {
  el.href = LINKS.cv;
  if (el.getAttribute("data-cv") === "view") {
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  }
});
