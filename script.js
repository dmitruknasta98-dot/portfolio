const projectCards = document.querySelectorAll(".project");

// ОТКРЫТИЕ УВЕЛИЧЕННОГО ИЗОБРАЖЕНИЯ

projectCards.forEach(card => {
    card.addEventListener("click", (event) => {
        event.preventDefault();

        const image = card.querySelector(".project-image img");

        if (!image) return;

        const viewer = document.createElement("div");
        viewer.classList.add("image-viewer");

        viewer.innerHTML = `
            <span class="close-viewer">&times;</span>
            <img src="${image.src}" alt="${image.alt}">
        `;

        document.body.appendChild(viewer);

        viewer.addEventListener("click", (event) => {
            if (
                event.target === viewer ||
                event.target.classList.contains("close-viewer")
            ) {
                viewer.remove();
            }
        });
    });
});


// АНИМАЦИЯ ПОЯВЛЕНИЯ КАРТОЧЕК

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show-project");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

projectCards.forEach(card => {
    card.classList.add("hidden-project");
    observer.observe(card);
});
