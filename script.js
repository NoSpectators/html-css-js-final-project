document.addEventListener("DOMContentLoaded", function () {

    // Function 1: handle navbar scrolling
    function setupNavbarScrolling() {
        const buttons = {
            aboutBtn: "about",
            skillsBtn: "skills",
            projectsBtn: "projects",
            recommendationsBtn: "recommendations"
        };

        for (let btnId in buttons) {
            const btn = document.getElementById(btnId);
            const targetId = buttons[btnId];
            if (btn) {
                btn.addEventListener("click", function () {
                    const target = document.getElementById(targetId);
                    if (target) {
                        target.scrollIntoView({ behavior: "smooth" });
                    }
                });
            }
        }
    }

    // Function 2: handle adding a new recommendation
    function setupAddRecommendation() {
        const addBtn = document.getElementById("addRecommendationBtn");
        const container = document.querySelector(".recommendations-container");

        if (!addBtn || !container) return;

        addBtn.addEventListener("click", function () {
            const text = prompt("Enter the recommendation text:");
            if (!text) return;

            const author = prompt("Enter the author's name:");
            if (!author) return;

            const newCard = document.createElement("div");
            newCard.classList.add("recommendation-card");

            const p = document.createElement("p");
            p.textContent = `"${text}"`;

            const h4 = document.createElement("h4");
            h4.textContent = `- ${author}`;

            newCard.appendChild(p);
            newCard.appendChild(h4);

            container.appendChild(newCard);
            newCard.scrollIntoView({ behavior: "smooth" });
            alert(`Recommendation by "${author} added successfully!`);
        });
    }

    // Call both functions
    setupNavbarScrolling();
    setupAddRecommendation();

});