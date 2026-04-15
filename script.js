let truckPos = 10;
let points = 450;
let eta = 12;

function initApp() {
    // 1. Simulate Truck Movement
    setInterval(() => {
        const marker = document.getElementById('truckMarker');
        const etaText = document.getElementById('etaTime');
        
        if (truckPos < 85) {
            truckPos += 2;
            eta = Math.max(1, eta - 0.2);
            marker.style.left = truckPos + "%";
            etaText.innerText = Math.round(eta);
        } else {
            truckPos = 10; // Reset loop for demo
            eta = 12;
        }
    }, 2000);

    // 2. Initial Notification
    setTimeout(() => {
        document.getElementById('notifBadge').style.display = 'block';
    }, 4000);
}

function requestPickup() {
    const btn = document.getElementById('pickupBtn');
    const binFill = document.getElementById('binFill');
    const binText = document.getElementById('binText');
    const userPoints = document.getElementById('userPoints');

    // UI Feedback
    btn.innerText = "Processing...";
    btn.disabled = true;
    btn.style.opacity = "0.7";

    setTimeout(() => {
        // Update Logic
        binFill.style.width = "5%";
        binText.innerHTML = "Your Bin is <strong>Empty</strong>";
        btn.innerText = "Request Sent";
        
        // Reward Points
        points += 50;
        userPoints.innerText = points;
        
        alert("Success! Pickup request received. You earned 50 Eco-Points! 🌱");
    }, 2500);
}

window.onload = initApp;