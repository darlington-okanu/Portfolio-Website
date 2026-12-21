// Wait for the DOM content to be fully loaded
document.addEventListener('DOMContentLoaded', function() {

    // Smooth Scroll for Navigation Links
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            // Prevent default anchor link behavior
            event.preventDefault();

            // Get the target element's ID (e.g., 'index.html' for home link)
            const targetId = link.getAttribute('href').replace('#', '');
            if (targetId) {
                // Scroll to the section with a smooth animation
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop,
                        behavior: 'smooth',
                    });
                }
            } else {
                // If it's not a section link, just navigate normally
                window.location.href = link.getAttribute('href');
            }
        });
    });

    // Add click effect to Presentation Link
    const presentationLink = document.querySelector('.button');
    if (presentationLink) {
        presentationLink.addEventListener('click', function(event) {
            // Add a CSS class to simulate a button click effect
            presentationLink.classList.add('clicked');
            setTimeout(() => {
                presentationLink.classList.remove('clicked');
            }, 200); // Remove 'clicked' class after 200ms for animation effect
        });
    }

    // Add click event to each review to show a special message
    const reviews = document.querySelectorAll('.reviews .review');
    reviews.forEach(review => {
        review.addEventListener('click', function() {
            const reviewerName = review.querySelector('strong').textContent;
            alert(`You clicked on a review by: ${reviewerName}`);
        });
    });

});
