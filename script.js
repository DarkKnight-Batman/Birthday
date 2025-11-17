document.addEventListener('DOMContentLoaded', () => {
    const confettiContainer = document.querySelector('.confetti-container');
    const colors = ['#f00', '#0f0', '#00f', '#ff0', '#0ff', '#f0f', '#fff', '#ffa500']; // Rainbow/Party colors
    const numConfetti = 80;

    // Function to create and animate a single confetti piece
    function createConfetti() {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');

        // Randomize initial position, size, and color
        confetti.style.left = `${Math.random() * 100}%`;
        confetti.style.width = `${Math.random() * 6 + 4}px`; // 4px to 10px
        confetti.style.height = confetti.style.width;
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Randomize animation duration and delay
        const duration = Math.random() * 3 + 2; // 2s to 5s
        const delay = Math.random() * 5; // 0s to 5s

        confetti.style.animation = `fall ${duration}s ease-in-out ${delay}s infinite`;
        
        confettiContainer.appendChild(confetti);

        // Remove element after a long time to prevent DOM overload
        setTimeout(() => {
            confetti.remove();
        }, (duration + delay) * 1000 + 500); 
    }

    // Generate the initial batch of confetti
    for (let i = 0; i < numConfetti; i++) {
        createConfetti();
    }
    
    // Continuously generate new confetti to keep the party going
    setInterval(createConfetti, 500); // Add a new piece every 500ms
});