const display = document.getElementById("Timer");
const c_time = new Date("2027-03-15T00:00:01").getTime();

function updateClock() {
    const diff = c_time - Date.now()

    if (diff <= 0){
        display.textContent = "The event has Started!";
    } else {
        display.textContent = `${diff}`;
    }

    const seconds = Math.floor((diff / 1000) % 60);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const hours = Math.floor((diff / 1000 / 60 / 60) % 24);
    const days = Math.floor(diff / 1000 / 60 / 60 / 24);

    display.innerHTML = 
    `
        <div class="d-flex flex-row justify-content-center align-items-center gap-4 ">
            <div>
                <p class="fs-1 timeclass">${days}</p>
                <p class="fs-5">Days</p>
            </div>
            <div>
                <p class="fs-1 timeclass">${hours}</p>
                <p class="fs-5">Hours</p>
            </div>
            <div>
                <p class="fs-1 timeclass">${minutes}</p>
                <p class="fs-5">Minutes</p>
            </div>
            <div>
                <p class="fs-1 timeclass">${seconds}</p>
                <p class="fs-5">Seconds</p>
            </div>
        </div>
    `;
}

updateClock();
setInterval(updateClock, 1000);