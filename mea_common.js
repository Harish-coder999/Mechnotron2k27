class mech_navbar extends HTMLElement{
    connectedCallback() {
        this. innerHTML = `
        <div class="navbar d-flex flex-row justify-content-start gap-5">
            <img src="https://cdn.simpleicons.org/instagram" style="height: 5vh;" alt="Instagram">
            <p>Home</p>
            <p>Event</p>
            <p>Team</p>
            <p>Mechnotron</p>
            <p>Contact</p>
        </div>`;
    }}
customElements.define('mech-navbar', mech_navbar);