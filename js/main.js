// Initialize the page
document.addEventListener("DOMContentLoaded", () => {
  const newsContainer = document.getElementById("news-container");

  // Fetch news from JSON file
  fetch("news.json")
    .then((response) => response.json())
    .then((data) => {
      displayNews(data.news);
    })
    .catch((error) => {
      console.error("Error loading news:", error);
      displayFallbackNews();
    });

  function displayNews(news) {
    if (newsContainer) {
      news.forEach((item) => {
        const newsItem = createNewsItem(item);
        newsContainer.appendChild(newsItem);
      });
    }
  }

  function createNewsItem(item) {
    const article = document.createElement("article");
    article.className = "news-card";
    article.innerHTML = `
      <img src="${item.image}" alt="fighting">
      <div>
        <h3>${item.title}</h3>
        <p class="news-date">${item.date}</p>
        <p class="news-content">${item.content}</p>
        <a href="${item.link}" class="read-more">Read More</a>
      </div>
  `;
    return article;
  }

  function displayFallbackNews() {
    const fallbackNews = [
      {
        title: "Champion Retains Title in Epic Battle",
        date: "March 15, 2025",
        image:
          "./images/mma-fighters-professional-ring-fighting-championship (1).jpg",
        content:
          "In an incredible display of skill and determination, the champion successfully defended their title in last night's main event.",
        link: "#",
      },
      {
        title: "New Weight Class Announced",
        date: "March 10, 2025",
        image:
          "./images/mma-fighters-professional-ring-fighting-championship (2).jpg",
        content:
          "UFC announces the introduction of a new weight class, expanding opportunities for fighters worldwide.",
        link: "#",
      },
      {
        title: "Rising Star Signs with UFC",
        date: "March 5, 2025",
        image:
          "./images/mma-fighters-professional-ring-fighting-championship (3).jpg",
        content:
          "Exciting prospect makes their way to the UFC after dominating the regional circuit.",
        link: "#",
      },
    ];

    displayNews(fallbackNews);
  }
});
