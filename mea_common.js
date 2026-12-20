class mech_navbar extends HTMLElement{
    connectedCallback() {
        this. innerHTML = `
        <div class="navbar d-flex flex-row justify-content-start gap-5">
            <img src="https://ik.imagekit.io/uz3athiv4/Mechnotron%202k27/Common%20Pictures/logo?updatedAt=1797335938715" style="height: 50px; padding : 1px; border-radius:25px; Margin-left:10px; background-color: white;" alt="Logo">
            <a href="home.html">Home</a>
            <a href="#">Event</a>
            <a href="team.html">Team</a>
            <a href="#">Mechnotron</a>
            <a href="#">Contact</a>
            </div>`;
    }}
customElements.define('mech-navbar', mech_navbar);

class loader extends HTMLElement{
    connectedCallback() {
        this.innerHTML = `
        <div class="loader">
            <div class="loader-spinner"></div>
            <p>Loading...</p>
        </div>`;
    }}
customElements.define('mech-loader', loader);