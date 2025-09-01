function pad(number) {
    return String(number).padStart(2, '0');
}

function updateCounter(startTime) {
    const now = new Date().getTime();
    const elapsed = now - startTime;

    const hours = Math.floor((elapsed % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((elapsed % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((elapsed % (1000 * 60)) / 1000);

    document.getElementById('counter').innerHTML =
        pad(hours) + ':' +
        pad(minutes) + ':' +
        pad(seconds);
}

document.addEventListener('DOMContentLoaded', () => {
    const startTime = new Date().getTime();
    setInterval(() => updateCounter(startTime), 1000);
});