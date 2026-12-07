
/* ==========================================
   THE DAILY CHRONICLE
   Complete Website JavaScript
========================================== */

// ------------------------------------------
// 1. NEWS DATABASE
// Self-created demonstration articles
// ------------------------------------------

const articles = [
  {
    id: 1,
    title: "Artificial Intelligence Is Reshaping the Future of Technology",
    category: "technology",
    author: "Technology Desk",
    date: "December 6, 2026",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200",
    description: "Artificial intelligence continues to transform industries, education and everyday life.",
    content: "Artificial intelligence is becoming an increasingly important part of modern society. From helping students learn to supporting scientific research, AI tools are changing how people work and communicate. Researchers continue to explore ways to make these systems more useful, reliable and responsible."
  },
  {
    id: 2,
    title: "The Future of Renewable Energy and Global Climate Action",
    category: "world",
    author: "World Desk",
    date: "December 6, 2026",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200",
    description: "Countries continue exploring renewable energy as part of their sustainability strategies.",
    content: "Renewable energy has become an important subject in global discussions about sustainability. Solar, wind and other clean energy sources offer alternatives to conventional energy systems. Governments and researchers continue exploring ways to improve energy access and efficiency."
  },
  {
    id: 3,
    title: "India's Digital Transformation Opens New Possibilities",
    category: "nation",
    author: "National Desk",
    date: "December 5, 2026",
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200",
    description: "Digital infrastructure continues to influence public services and everyday communication.",
    content: "India's digital ecosystem has developed across payments, education, communication and public services. Digital infrastructure has created new opportunities for individuals and businesses while also raising questions about accessibility, privacy and digital literacy."
  },
  {
    id: 4,
    title: "Technology Startups Explore New Business Opportunities",
    category: "business",
    author: "Business Desk",
    date: "December 5, 2026",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200",
    description: "Emerging companies are exploring innovative approaches to business and technology.",
    content: "Startups are continuing to explore opportunities across technology, finance and digital services. Innovation, investment and customer needs play important roles in shaping the startup ecosystem."
  },
  {
    id: 5,
    title: "Young Athletes Prepare for the Next Sporting Season",
    category: "sports",
    author: "Sports Desk",
    date: "December 4, 2026",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200",
    description: "Athletes and teams continue preparing for upcoming sporting competitions.",
    content: "Preparation for a sporting season involves training, teamwork and consistent performance. Young athletes continue to develop their skills through competitions, coaching and dedication."
  },
  {
    id: 6,
    title: "The Changing Landscape of the Entertainment Industry",
    category: "entertainment",
    author: "Entertainment Desk",
    date: "December 4, 2026",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200",
    description: "Streaming platforms and changing audience preferences are reshaping entertainment.",
    content: "The entertainment industry continues to evolve as audiences explore films, series and digital content across multiple platforms. New formats and distribution models are changing how creative work reaches viewers."
  },
  {
    id: 7,
    title: "Researchers Explore the Next Generation of Computing",
    category: "technology",
    author: "Science Desk",
    date: "December 3, 2026",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200",
    description: "Computing research continues to explore faster and more efficient systems.",
    content: "Computing research covers hardware design, algorithms, artificial intelligence and energy efficiency. Researchers continue to investigate technologies that could support future applications."
  },
  {
    id: 8,
    title: "International Communities Focus on Sustainable Cities",
    category: "world",
    author: "World Desk",
    date: "December 3, 2026",
    image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1200",
    description: "Urban planners explore ways to make cities more sustainable and accessible.",
    content: "Sustainable cities require thoughtful planning, accessible public transport, green spaces and efficient infrastructure. Urban communities are exploring different approaches to improve quality of life."
  },
  {
    id: 9,
    title: "Innovation and Entrepreneurship Among Young Indians",
    category: "nation",
    author: "National Desk",
    date: "December 2, 2026",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200",
    description: "Young entrepreneurs are exploring ideas across a range of industries.",
    content: "Entrepreneurship provides opportunities to experiment with new ideas, build businesses and solve practical problems. Access to mentorship, funding and education can support this ecosystem."
  },
  {
    id: 10,
    title: "The Growing Role of Technology in Modern Business",
    category: "business",
    author: "Business Desk",
    date: "December 2, 2026",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200",
    description: "Businesses are increasingly exploring digital tools and new ways of working.",
    content: "Digital tools can help organisations communicate, manage information and understand customers. Businesses continue to evaluate how technology can support their operations."
  },
  {
    id: 11,
    title: "The Importance of Teamwork in Competitive Sports",
    category: "sports",
    author: "Sports Desk",
    date: "December 1, 2026",
    image: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?w=1200",
    description: "Teamwork and preparation remain central to sporting performance.",
    content: "Competitive sports involve more than individual skill. Communication, preparation and cooperation can all contribute to a team's performance."
  },
  {
    id: 12,
    title: "How Digital Platforms Are Changing Storytelling",
    category: "entertainment",
    author: "Culture Desk",
    date: "December 1, 2026",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200",
    description: "Digital platforms are creating new opportunities for creators and audiences.",
    content: "Digital platforms have made it possible for creators to share stories with audiences around the world. Online communities and new forms of media continue to influence creative expression."
  },
  {
    id: 13,
    title: "How Artificial Intelligence Is Transforming Education",
    category: "technology",
    author: "Technology Desk",
    date: "November 30, 2026",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200",
    description: "Digital learning tools are changing how students access knowledge.",
    content: "Technology is creating new possibilities in education. Digital platforms, interactive learning tools and AI-based applications are becoming part of discussions about the future of classrooms."
  },
  {
    id: 14,
    title: "A Changing World: The Future of International Cooperation",
    category: "world",
    author: "World Desk",
    date: "November 30, 2026",
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=1200",
    description: "International cooperation remains important in addressing shared challenges.",
    content: "Countries face challenges that extend beyond national borders. International cooperation provides opportunities to exchange knowledge, coordinate responses and work towards shared objectives."
  },
  {
    id: 15,
    title: "Education and Innovation: New Ideas for the Classroom",
    category: "nation",
    author: "Education Desk",
    date: "November 29, 2026",
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1200",
    description: "Educational institutions are exploring new approaches to learning and teaching.",
    content: "Education continues to adapt to changing student needs. Digital learning tools, practical projects and collaborative activities are among the approaches being explored by educational institutions."
  },
  {
    id: 16,
    title: "The Global Economy and the Role of Emerging Businesses",
    category: "business",
    author: "Business Desk",
    date: "November 29, 2026",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200",
    description: "Businesses are adapting to changes in markets and consumer behaviour.",
    content: "Businesses operate in an environment shaped by changing markets, technology and consumer preferences. Adaptability and responsible planning remain important for long-term development."
  },
  {
    id: 17,
    title: "Inside the World of Competitive International Sports",
    category: "sports",
    author: "Sports Desk",
    date: "November 28, 2026",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200",
    description: "Athletes train throughout the year to prepare for major competitions.",
    content: "International sports bring together athletes from different countries and backgrounds. Preparation, discipline and teamwork are important elements of competitive performance."
  },
  {
    id: 18,
    title: "How Cinema Continues to Influence Popular Culture",
    category: "entertainment",
    author: "Entertainment Desk",
    date: "November 28, 2026",
    image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1200",
    description: "Films continue to shape conversations, creativity and popular culture.",
    content: "Cinema remains an influential form of storytelling. Filmmakers use different genres, techniques and perspectives to explore ideas and connect with audiences."
  },
  {
    id: 19,
    title: "The Next Era of Robotics and Intelligent Machines",
    category: "technology",
    author: "Technology Desk",
    date: "November 27, 2026",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200",
    description: "Robotics research continues to explore new applications for intelligent machines.",
    content: "Robotics combines engineering, computing and artificial intelligence. Research in this field explores how machines can assist with manufacturing, healthcare, exploration and other complex tasks."
  },
  {
    id: 20,
    title: "Communities Around the World Embrace Cultural Exchange",
    category: "world",
    author: "World Desk",
    date: "November 27, 2026",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200",
    description: "Cultural exchange creates opportunities for learning and understanding.",
    content: "Cultural exchange allows communities to share traditions, perspectives and creative practices. Education, travel and digital communication help people connect across borders."
  },
  {
    id: 21,
    title: "Young Innovators Find New Ways to Solve Local Problems",
    category: "nation",
    author: "National Desk",
    date: "November 26, 2026",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200",
    description: "Innovation and practical problem-solving are encouraging new ideas.",
    content: "Young innovators are exploring solutions in areas such as education, sustainability and technology. Projects and collaborative initiatives can help turn ideas into practical applications."
  },
  {
    id: 22,
    title: "Digital Payments and the Evolution of Modern Commerce",
    category: "business",
    author: "Business Desk",
    date: "November 26, 2026",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200",
    description: "Digital payment systems continue to influence how people shop and transact.",
    content: "Digital payment systems have changed the way consumers and businesses handle transactions. Convenience, accessibility and security remain important considerations in the development of payment technology."
  },
  {
    id: 23,
    title: "The Role of Fitness and Preparation in Athletic Performance",
    category: "sports",
    author: "Sports Desk",
    date: "November 25, 2026",
    image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=1200",
    description: "Training and preparation are essential elements of athletic development.",
    content: "Athletic performance depends on a combination of physical preparation, technique, recovery and mental focus. Structured training helps athletes develop their abilities over time."
  },
  {
    id: 24,
    title: "The Rise of Independent Creators in Digital Media",
    category: "entertainment",
    author: "Entertainment Desk",
    date: "November 25, 2026",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200",
    description: "Digital platforms are giving independent creators new ways to reach audiences.",
    content: "Independent creators are using digital platforms to share music, videos, writing and other creative work. Online communities provide new ways to discover and support emerging talent."
  }
];


// ------------------------------------------
// 2. WEBSITE ELEMENTS
// ------------------------------------------

const hero = document.getElementById("hero");
const cards = document.getElementById("cards");
const sectionHeading = document.getElementById("section-heading");
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const menu = document.getElementById("menu");
const menuBtn = document.getElementById("menu-btn");
const message = document.getElementById("message");
const trending = document.getElementById("trending");

let currentCategory = "general";
let currentSearch = "";


// ------------------------------------------
// 3. HELPER FUNCTIONS
// ------------------------------------------

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function categoryName(category) {
  return category.charAt(0).toUpperCase() + category.slice(1);
}

function imageHTML(article) {
  return `
    <img
      src="${escapeHTML(article.image)}"
      alt="${escapeHTML(article.title)}"
      loading="lazy"
      onerror="this.style.display='none'; this.parentElement.classList.add('image-fallback');"
    >
  `;
}


// ------------------------------------------
// 4. ARTICLE MODAL
// ------------------------------------------

function createModal() {
  if (document.getElementById("article-modal")) return;

  const modal = document.createElement("div");

  modal.id = "article-modal";
  modal.className = "article-modal";
  modal.setAttribute("aria-hidden", "true");

  modal.innerHTML = `
    <div class="modal-backdrop"></div>

    <article class="modal-content" role="dialog" aria-modal="true">

      <button class="modal-close" type="button" aria-label="Close article">
        &times;
      </button>

      <div id="modal-article-content"></div>

    </article>
  `;

  document.body.appendChild(modal);

  modal.querySelector(".modal-close").addEventListener("click", function(event) {
    event.preventDefault();
    event.stopPropagation();
    closeArticle();
  });

  modal.querySelector(".modal-backdrop").addEventListener("click", closeArticle);
}

function openArticle(id) {
  const article = articles.find(item => item.id === Number(id));

  if (!article) return;

  createModal();

  const modal = document.getElementById("article-modal");
  const content = document.getElementById("modal-article-content");

  content.innerHTML = `
    <div class="modal-image">
      ${imageHTML(article)}
    </div>

    <div class="modal-description">

      <span class="category-tag">
        ${escapeHTML(categoryName(article.category))}
      </span>

      <p class="article-meta">
        ${escapeHTML(article.author)} | ${escapeHTML(article.date)}
      </p>

      <h2 id="modal-title">
        ${escapeHTML(article.title)}
      </h2>

      <p class="article-intro">
        ${escapeHTML(article.description)}
      </p>

      <div class="modal-full-content">
        <p>${escapeHTML(article.content)}</p>
      </div>

      <p class="modal-note">
        Demonstration article created for The Daily Chronicle project.
      </p>

    </div>
  `;

  modal.classList.add("visible");
  modal.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";
}

function closeArticle() {
  const modal = document.getElementById("article-modal");

  if (!modal) return;

  modal.classList.remove("visible");
  modal.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";
}


// ------------------------------------------
// 5. FEATURED ARTICLE
// ------------------------------------------

function displayFeatured(article) {
  if (!article) {
    hero.innerHTML = "";
    return;
  }

  hero.innerHTML = `
    <article class="featured-article" data-article-id="${article.id}" tabindex="0" role="button">

      <div class="featured-image">
        ${imageHTML(article)}
      </div>

      <div class="featured-content">

        <span class="category-tag">
          ${escapeHTML(categoryName(article.category))}
        </span>

        <h2>${escapeHTML(article.title)}</h2>

        <p>${escapeHTML(article.description)}</p>

        <span class="read-more">READ THE FULL STORY →</span>

        <p class="article-meta">
          ${escapeHTML(article.author)} | ${escapeHTML(article.date)}
        </p>

      </div>

    </article>
  `;
}


// ------------------------------------------
// 6. NEWS CARDS
// ------------------------------------------

function displayCards(articleList) {
  cards.innerHTML = articleList.map(article => `
    <article class="card" data-article-id="${article.id}" tabindex="0" role="button">

      <div class="article-image">
        ${imageHTML(article)}
      </div>

      <div class="card-content">

        <span class="category-tag">
          ${escapeHTML(categoryName(article.category))}
        </span>

        <h3>${escapeHTML(article.title)}</h3>

        <p>${escapeHTML(article.description)}</p>

        <span class="read-more">READ MORE →</span>

        <p class="article-meta">
          ${escapeHTML(article.author)} | ${escapeHTML(article.date)}
        </p>

      </div>

    </article>
  `).join("");
}


// ------------------------------------------
// 7. TRENDING STORIES
// ------------------------------------------

function displayTrending() {
  if (!trending) return;

  trending.innerHTML = articles.slice(0, 8).map((article, index) => `
    <div class="trending-item" data-article-id="${article.id}" tabindex="0" role="button">

      <span class="trending-number">${String(index + 1).padStart(2, "0")}</span>

      <h4>${escapeHTML(article.title)}</h4>

    </div>
  `).join("");
}


// ------------------------------------------
// 8. CATEGORY FILTER + SEARCH
// ------------------------------------------

function getFilteredArticles() {
  return articles.filter(article => {

    const matchesCategory =
      currentCategory === "general" ||
      article.category === currentCategory;

    const searchableText = `
      ${article.title}
      ${article.description}
      ${article.category}
      ${article.author}
      ${article.content}
    `.toLowerCase();

    const matchesSearch =
      searchableText.includes(currentSearch.toLowerCase());

    return matchesCategory && matchesSearch;
  });
}

function renderNews() {
  const results = getFilteredArticles();

  if (sectionHeading) {
    sectionHeading.textContent =
      currentSearch
        ? "Search Results"
        : currentCategory === "general"
          ? "Top Stories"
          : categoryName(currentCategory);
  }

  if (message) {
    message.textContent = `${results.length} stories found`;
  }

  if (results.length === 0) {
    hero.innerHTML = "";

    cards.innerHTML = `
      <p class="no-results">
        No stories found. Try another keyword or category.
      </p>
    `;

    return;
  }

  // First result becomes the featured story
  displayFeatured(results[0]);

  // All remaining stories appear below
  displayCards(results.slice(1));
}


// ------------------------------------------
// 9. CATEGORY NAVIGATION
// ------------------------------------------

function setupCategoryNavigation() {
  if (!menu) return;

  menu.addEventListener("click", event => {

    const link = event.target.closest("a[data-category]");

    if (!link) return;

    event.preventDefault();

    currentCategory = link.dataset.category;
    currentSearch = "";

    if (searchInput) searchInput.value = "";

    menu.querySelectorAll("a").forEach(item => {
      item.classList.toggle("active", item === link);
    });

    menu.classList.remove("open");

    renderNews();
  });
}


// ------------------------------------------
// 10. SEARCH
// ------------------------------------------

function searchNews() {
  if (!searchInput) return;

  currentSearch = searchInput.value.trim();
  currentCategory = "general";

  if (menu) {
    menu.querySelectorAll("a").forEach(link => {
      link.classList.toggle(
        "active",
        link.dataset.category === "general"
      );
    });
  }

  renderNews();
}

function setupSearch() {
  if (searchBtn) {
    searchBtn.addEventListener("click", searchNews);
  }

  if (searchInput) {
    searchInput.addEventListener("keydown", event => {
      if (event.key === "Enter") searchNews();
    });
  }
}


// ------------------------------------------
// 11. CLICKABLE ARTICLES
// ------------------------------------------

function setupArticleClicks() {

  document.addEventListener("click", event => {

    const article = event.target.closest("[data-article-id]");

    if (!article) return;

    openArticle(article.dataset.articleId);
  });

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
      closeArticle();
      return;
    }

    if (
      (event.key === "Enter" || event.key === " ") &&
      event.target.matches("[data-article-id]")
    ) {
      event.preventDefault();

      openArticle(event.target.dataset.articleId);
    }
  });
}


// ------------------------------------------
// 12. MOBILE NAVIGATION
// ------------------------------------------

function setupMobileMenu() {
  if (!menuBtn || !menu) return;

  menuBtn.addEventListener("click", () => {
    menu.classList.toggle("open");
  });
}


// ------------------------------------------
// 13. NEWSLETTER
// ------------------------------------------

function setupNewsletter() {

  const form = document.getElementById("newsletter-form");
  const email = document.getElementById("email");
  const emailMessage = document.getElementById("email-message");

  if (!form || !email || !emailMessage) return;

  form.addEventListener("submit", event => {

    event.preventDefault();

    if (!email.checkValidity()) {
      emailMessage.textContent = "Please enter a valid email address.";
      return;
    }

    emailMessage.textContent =
      "Thank you for subscribing! This is a demonstration form.";

    form.reset();
  });
}


// ------------------------------------------
// 14. DATE
// ------------------------------------------

function displayDate() {
  const dateElement = document.getElementById("date");

  if (!dateElement) return;

  dateElement.textContent = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}


// ------------------------------------------
// 15. INITIALIZE WEBSITE
// ------------------------------------------

function initializeWebsite() {

  displayDate();

  createModal();

  displayTrending();

  setupCategoryNavigation();

  setupSearch();

  setupArticleClicks();

  setupMobileMenu();

  setupNewsletter();

  renderNews();

  console.log("The Daily Chronicle loaded successfully!");
}

document.addEventListener("DOMContentLoaded", initializeWebsite);
