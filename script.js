const serviceContainer = document.getElementById("serviceContainer");

function getStatusBadge(status) {

    switch (status) {

        case "available":
            return `<span class="badge available">🟢 Available</span>`;

        case "coming":
            return `<span class="badge coming">🟡 Coming Soon</span>`;

        case "temporary":
            return `<span class="badge temporary">🔴 Temporarily Unavailable</span>`;

        default:
            return "";
    }

}

serviceData.forEach(category => {

    const section = document.createElement("section");
    section.className = "accordion";

    section.innerHTML = `

        <button class="accordion-header">

            <span>${category.category} (${category.services.length})</span>

            <span class="arrow">▶</span>

        </button>

        <div class="accordion-content">

            <table>

                <thead>

                    <tr>

                        <th>Service</th>

                        <th>Status</th>

                    </tr>

                </thead>

                <tbody>

                ${category.services.map(service => `

                    <tr>

                        <td>${service.name}</td>

                        <td>${getStatusBadge(service.status)}</td>

                    </tr>

                `).join("")}

                </tbody>

            </table>

        </div>

    `;

    serviceContainer.appendChild(section);

});

const accordions = document.querySelectorAll(".accordion-header");

accordions.forEach(item => {

    item.addEventListener("click", () => {

        const content = item.nextElementSibling;
        const arrow = item.querySelector(".arrow");

        const opened = content.classList.contains("show");

        document.querySelectorAll(".accordion-content").forEach(box => {
            box.classList.remove("show");
        });

        document.querySelectorAll(".arrow").forEach(a => {
            a.textContent = "▶";
        });

        if (!opened) {

            content.classList.add("show");
            arrow.textContent = "▼";

        }

    });

});