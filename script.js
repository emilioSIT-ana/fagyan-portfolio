const activityCards = document.querySelectorAll(".activity-card");

activityCards.forEach((card) => {

    card.addEventListener("click", () => {

        const detailsId = card.getAttribute("aria-controls");

        const details = document.getElementById(detailsId);

        const isOpen =
            card.getAttribute("aria-expanded") === "true";

        details.hidden = isOpen;

        card.setAttribute("aria-expanded", !isOpen);

        card.querySelector(".plus").textContent =
            isOpen ? "+" : "−";

    });

});


document.getElementById("year").textContent =
    new Date().getFullYear();
