/* Enhanced header background reveal on scroll */
const headerBg = () => {
    const header = document.querySelector(".js-header");
    let lastScrollY = 0;

    window.addEventListener("scroll", function(){
        if(this.scrollY > 50){
            header.classList.add("bg-reveal");
        } else {
            header.classList.remove("bg-reveal");
        }
        lastScrollY = this.scrollY;
    }, { passive: true });
}
headerBg();

/* Enhanced mobile nav toggle with accessibility */
const navToggler = document.querySelector(".js-nav-toggler");
const nav = document.querySelector(".js-nav");

if(navToggler && nav) {
    navToggler.addEventListener("click", function(){
        nav.classList.toggle("active");
        navToggler.classList.toggle("active");
        
        // Update aria-expanded for accessibility
        const isActive = nav.classList.contains("active");
        navToggler.setAttribute("aria-expanded", isActive);
    });

    // Close mobile nav when link is clicked
    const navLinks = nav.querySelectorAll("a");
    navLinks.forEach(link => {
        link.addEventListener("click", function(){
            nav.classList.remove("active");
            navToggler.classList.remove("active");
            navToggler.setAttribute("aria-expanded", "false");
        });
    });

    // Close nav when clicking outside
    document.addEventListener("click", function(event){
        if(!event.target.closest(".header") && nav.classList.contains("active")){
            nav.classList.remove("active");
            navToggler.classList.remove("active");
            navToggler.setAttribute("aria-expanded", "false");
        }
    });

    // Close nav on window resize (desktop view)
    window.addEventListener("resize", function(){
        if(window.innerWidth > 768 && nav.classList.contains("active")){
            nav.classList.remove("active");
            navToggler.classList.remove("active");
            navToggler.setAttribute("aria-expanded", "false");
        }
    });
}

/* ===== Reviews functionality with localStorage ===== */
const REVIEWS_STORAGE_KEY = 'scrubhub_reviews_v1';

// Load and display reviews on page load
function loadReviews() {
    const reviewsList = document.getElementById('reviewsList');
    if (!reviewsList) return;
    
    let reviews = JSON.parse(localStorage.getItem(REVIEWS_STORAGE_KEY)) || [];
    
    // Sample reviews if none exist
    if (reviews.length === 0) {
        reviews = [
            { name: 'Sarah Johnson', rating: 5, text: 'Amazing service! The team was professional and thorough. My home has never looked better!' },
            { name: 'Michael Chen', rating: 5, text: 'Excellent work. They arrived on time and completed everything perfectly. Highly recommend!' },
            { name: 'Emma Davis', rating: 4, text: 'Great service at a reasonable price. Very attentive to detail. Will book again!' }
        ];
        localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    }
    
    reviewsList.innerHTML = '';
    reviews.forEach((review) => {
        const stars = '⭐'.repeat(review.rating);
        const reviewItem = document.createElement('div');
        reviewItem.className = 'review-item';
        reviewItem.innerHTML = `
            <div class="review-header">
                <h4>${review.name}</h4>
                <span class="review-rating">${stars}</span>
            </div>
            <p class="review-text">${review.text}</p>
        `;
        reviewsList.appendChild(reviewItem);
    });
}

// Handle review form submission
const reviewForm = document.getElementById('reviewForm');
if (reviewForm) {
    reviewForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('reviewName').value.trim();
        const rating = parseInt(document.getElementById('reviewRating').value);
        const text = document.getElementById('reviewText').value.trim();
        
        if (name && rating && text) {
            let reviews = JSON.parse(localStorage.getItem(REVIEWS_STORAGE_KEY)) || [];
            reviews.unshift({ name, rating, text });
            localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
            
            // Reset form
            reviewForm.reset();
            
            // Reload reviews display
            loadReviews();
            
            // Show success message
            alert('Thank you for your review!');
        }
    });
}

/* ===== Contact form email handling ===== */
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;
        
        const mailtoLink = `mailto:scrubhub292@gmail.com?subject=Contact from ${encodeURIComponent(name)}&body=From: ${encodeURIComponent(email)}%0A%0A${encodeURIComponent(message)}`;
        window.location.href = mailtoLink;
        
        // Reset form
        this.reset();
    });
}

/* ===== Update footer year ===== */
window.addEventListener('load', function() {
    const currentYear = new Date().getFullYear();
    const footerParagraph = document.querySelector('footer p');
    if (footerParagraph) {
        footerParagraph.textContent = `© ${currentYear} Scrub Hub. All rights reserved.`;
    }
});

/* ===== Load reviews on DOM ready ===== */
document.addEventListener('DOMContentLoaded', loadReviews);
