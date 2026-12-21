// Wait for the DOM to be fully loaded
document.addEventListener("DOMContentLoaded", function () {

    // 1. Change Profile Image on Hover
    const profileImage = document.querySelector("img");

    // Set the original and hover image sources
    const originalImage = "PPP.jpeg"; // Original profile image
    const hoverImage = "PPP_hover.jpeg"; // Hovered profile image (replace with actual image path)

    // When the mouse enters the image area, change the image
    profileImage.addEventListener("mouseover", function () {
        profileImage.src = hoverImage;
    });

    // When the mouse leaves the image area, revert to the original image
    profileImage.addEventListener("mouseout", function () {
        profileImage.src = originalImage;
    });

    // 2. Alert when user clicks on the "Portfolio" or "Technical Interests" links
    const portfolioLink = document.querySelector("a[href='Portfolio.html']");
    const technicalInterestLink = document.querySelector("a[href='Technical Interest.html']");

    portfolioLink.addEventListener("click", function (event) {
        event.preventDefault(); // Prevent default navigation
        alert("You are navigating to the Portfolio page!");
        // After the alert, navigate to the Portfolio page
        window.location.href = portfolioLink.getAttribute("href");
    });

    technicalInterestLink.addEventListener("click", function (event) {
        event.preventDefault(); // Prevent default navigation
        alert("You are navigating to the Technical Interests page!");
        // After the alert, navigate to the Technical Interests page
        window.location.href = technicalInterestLink.getAttribute("href");
    });

    // 3. Dynamically display the current year in the footer
    const footer = document.querySelector("footer p");
    const currentYear = new Date().getFullYear();
    footer.innerHTML = `Designed by <a href="#">Onyekachi Okanu Darlington</a> | &copy; ${currentYear}`;
});
