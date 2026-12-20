const filtersElement = document.getElementById("filters");
const gridElement = document.getElementById("teamGrid");
const emptyState = document.getElementById("emptyState");

let members = [];
let activeFilter = "All";

// Load JSON Data
async function loadTeamData() {
    try {
        const response = await fetch("datafiles/team.json");

        if (!response.ok) {
            throw new Error("Unable to load team.json");
        }

        members = await response.json();

        renderFilters();
        renderMembers();

    } catch (error) {
        console.error("Error loading team data:", error);
        gridElement.textContent =
            "Error:" + error.message;
    }
}

// Generate Initials
function getInitials(name) {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(word => word.charAt(0))
        .join("")
        .toUpperCase();
}

// Generate Filter Buttons
function renderFilters() {

    filtersElement.innerHTML = "";

    const roles = [
        "All",
        ...new Set(members.map(member => member.role))
    ];

    roles.forEach(role => {

        const button = document.createElement("button");

        button.className =
            `filter-btn ${activeFilter === role ? "selected" : ""}`;

        button.textContent = role;

        button.addEventListener("click", () => {

            activeFilter = role;

            renderFilters();
            renderMembers();

        });

        filtersElement.appendChild(button);

    });
}

// Display Team Members
function renderMembers() {

    gridElement.innerHTML = "";

    const colors = [
        "#e99a42",
        "#159bd4",
        "#16a6bb",
        "#7862c8",
        "#cf6c9e",
        "#4c9b75",
        "#d28a38",
        "#3489a5",
        "#bd7840",
        "#9a70bd"
    ];

    const filteredMembers = activeFilter === "All"
        ? members
        : members.filter(
            member => member.role === activeFilter
        );

    filteredMembers.forEach(member => {

        // 1. Create card FIRST
        const card = document.createElement("div");
        card.className = "member-card";

        // 2. Assign individual colour
        const color = colors[members.indexOf(member) % colors.length];

        card.style.setProperty("--accent", color);

        // 3. Create avatar
        const avatar = document.createElement("div");
        avatar.className = "avatar";

        if (member.photo) {

            const img = document.createElement("img");

            img.src = member.photo;
            img.alt = member.name;

            img.onerror = () => {
                avatar.innerHTML = "";
                avatar.textContent = getInitials(member.name);
            };

            avatar.appendChild(img);

        } else {

            avatar.textContent = getInitials(member.name);

        }

        // 4. Create name
        const name = document.createElement("h2");
        name.className = "member-name";
        name.textContent = member.name;

        // 5. Create role
        const role = document.createElement("span");
        role.className = "member-role";
        role.textContent = member.role;

        // 6. Add elements to card
        card.appendChild(avatar);
        card.appendChild(name);
        card.appendChild(role);

        // 7. Add card to website
        gridElement.appendChild(card);

    });

    emptyState.hidden = filteredMembers.length > 0;
}

// Start Application
loadTeamData();