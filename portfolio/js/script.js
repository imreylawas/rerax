// Smooth reveal animation on scroll
const observerOptions = {
    threshold: 0.1
};
 
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);
 
document.querySelectorAll('.project-card, .skill-category').forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.6s ease-out";
    observer.observe(el);
});
 
// Hire Me button interaction
document.getElementById("hireBtn").addEventListener("click", () => {
    window.location.href = "mailto:imreylawas@gmail.com?subject=Inquiry from Portfolio";
});
 

 

// SCROLL TO TOP BUTTON
document.addEventListener("DOMContentLoaded", function () {

const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        scrollBtn.style.display = "block";
    } else {
        scrollBtn.style.display = "none";
    }
});

scrollBtn.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

});