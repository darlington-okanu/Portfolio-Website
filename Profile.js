document.addEventListener("DOMContentLoaded", function () {

    // 1. Change Profile Image on Hover
    const profileImage = document.querySelector("img");

    const originalImage = "PPP.jpeg"; // Original profile image
    const hoverImage = "PPP_hover.jpeg"; // Hovered profile image

    profileImage.addEventListener("mouseover", function () {
        profileImage.src = hoverImage;
    });

    profileImage.addEventListener("mouseout", function () {
        profileImage.src = originalImage;
    });

    // 2. Alert on Link Click (without preventing default navigation)
    const portfolioLink = document.querySelector("a[href='Portfolio.html']");
    const technicalInterestLink = document.querySelector("a[href='Technical Interest.html']");

    portfolioLink.addEventListener("click", function () {
        alert("You are navigating to the Portfolio page!");
    });

    technicalInterestLink.addEventListener("click", function () {
        alert("You are navigating to the Technical Interests page!");
    });

    // 3. Dynamic Footer Year
    const footer = document.querySelector("footer p");
    const currentYear = new Date().getFullYear();
    footer.innerHTML = `Designed by <a href="#">Onyekachi Okanu Darlington</a> | &copy; ${currentYear}`;
});
