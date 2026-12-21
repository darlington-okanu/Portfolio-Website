// Wait for the DOM content to be fully loaded
document.addEventListener('DOMContentLoaded', function() {

    // Smooth Scroll for Navigation Links
    const navLinks = document.querySelectorAll('a.button'); // Select all the navigation buttons
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            // Prevent default anchor link behavior
            event.preventDefault();

            // If the link is internal (e.g., index.html or portfolio.html), smooth scroll to the top
            if (link.getAttribute('href') === 'index.html' || link.getAttribute('href') === 'portfolio.html') {
                window.location.href = link.getAttribute('href'); // Navigate to the new page
            }
        });
    });

    // Highlight an interest when clicked
    const interests = document.querySelectorAll('.interest-list li');
    interests.forEach(interest => {
        interest.addEventListener('click', function() {
            // Remove the highlight from all interests
            interests.forEach(i => i.classList.remove('highlighted'));

            // Add a highlight class to the clicked interest
            interest.classList.add('highlighted');
        });
    });

    // Button click effect (for Home and Portfolio buttons)
    navLinks.forEach(button => {
        button.addEventListener('click', function() {
            // Add 'clicked' class for a click effect
            button.classList.add('clicked');

            // Remove 'clicked' class after 200ms (for animation to reset)
            setTimeout(() => {
                button.classList.remove('clicked');
            }, 200);
        });
    });

});
