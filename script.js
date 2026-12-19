const navButtons = document.querySelectorAll(".nav button");
const content = document.querySelector(".content");
const sections = document.querySelectorAll(".content > section");

navButtons.forEach(button => {

    button.addEventListener("click", () => {

        const page = button.dataset.page;

        navButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        if (page === "inicio") {
            content.classList.remove("single-view");
            content.classList.add("home-view");
            return;
        }

        content.classList.remove("home-view");
        content.classList.add("single-view");

        sections.forEach(section => {
            section.classList.toggle(
                "active",
                section.dataset.section === page
            );
        });

    });

});