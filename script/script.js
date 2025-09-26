const posts = [
    {
        title: "Exploring React Basics",
        image: "images/react.jpg",
        description: "Learn the fundamentals of React step by step.",
        date: "2025-09-10",
        category: "Tech",
    },
    {
        title: "My DEPI Intern",
        image: "images/eui.jpg",
        description: "Here are the things i liked in this training",
        date: "2025-09-15",
        category: "Travel",
    },
    {
        title: "Delicious Homemade Pasta",
        image: "images/pasta.jpg",
        description: "A guide to making pasta from scratch.",
        date: "2025-09-20",
        category: "Food",
    },
    {
        title: "My Favourite Programming Language",
        image: "images/cpp.jpg",
        description: "why do i like cpp so much!!",
        date: "2024-11-22",
        category: "Tech",
    },
];

const postContainer = document.getElementById("postContainer");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");

let selectedCategory = "All";

function renderPosts() {
    postContainer.innerHTML = "";
    const searchTerm = searchInput.value.toLowerCase();

    const filtered = posts.filter(post => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
    postContainer.innerHTML = `<p>No posts found.</p>`;
    return;
    }

    filtered.slice(0, 6).forEach(post => {
    const card = document.createElement("div");
    card.classList.add("post-card");
    card.innerHTML = `
        <img src="${post.image}" alt="${post.title}">
        <h2 class="post-title">${post.title}</h2>
        <p class="post-desc">${post.description}</p>
        <span class="post-date">${post.date}</span>
    `;
    postContainer.appendChild(card);
    });
}

searchInput.addEventListener("input", renderPosts);

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    selectedCategory = button.dataset.category;
    renderPosts();
    });
});

renderPosts();
