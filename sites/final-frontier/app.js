// --- Starfield Canvas Logic ---
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

let stars = [];
const numStars = 200;
const gap = 1; // The gap between pentomino blocks

function setupCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function createStars() {
    stars = [];
    for (let i = 0; i < numStars; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.floor(Math.random() * 3) + 1, // Star size from 1 to 3
        });
    }
}

function drawStar(star) {
    const { x, y, size } = star;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';

    // Center square
    ctx.fillRect(x - size / 2, y - size / 2, size, size);

    // Top square
    ctx.fillRect(x - size / 2, y - size / 2 - size - gap, size, size);
    // Bottom square
    ctx.fillRect(x - size / 2, y - size / 2 + size + gap, size, size);
    // Left square
    ctx.fillRect(x - size / 2 - size - gap, y - size / 2, size, size);
    // Right square
    ctx.fillRect(x - size / 2 + size + gap, y - size / 2, size, size);
}

function draw() {
    // Clear the canvas for redrawing
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw all the stars
    for (const star of stars) {
        drawStar(star);
    }
}

// --- Navigation Animation Logic ---
function setupNavAnimation() {
    const links = document.querySelectorAll('.primary-navigation a');

    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            // Remove the class to reset the animation
            link.classList.remove('animate');
            
            // This is a trick to force a DOM reflow, which is necessary to restart the animation
            void link.offsetWidth; 
            
            // Add the class back to trigger the animation
            link.classList.add('animate');
        });
    });
}


// --- Execution ---
window.addEventListener('DOMContentLoaded', () => {
    setupCanvas();
    createStars();
    draw();
    setupNavAnimation();

    // Recalculate on window resize
    window.addEventListener('resize', () => {
        setupCanvas();
        createStars();
        draw();
    });
});