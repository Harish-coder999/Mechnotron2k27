class mech_navbar extends HTMLElement{
    connectedCallback() {
        this. innerHTML = `
        <div class="navbar d-flex flex-row justify-content-start gap-5">
            <img src="https://ik.imagekit.io/uz3athiv4/Mechnotron%202k27/Common%20Pictures/logo?updatedAt=1797335938715" style="height: 50px; padding : 1px; border-radius:25px; Margin-left:10px; background-color: white;" alt="Logo">
            <p>Home</p>
            <p>Event</p>
            <p>Team</p>
            <p>Mechnotron</p>
            <p>Contact</p>
        </div>`;
    }}
customElements.define('mech-navbar', mech_navbar);