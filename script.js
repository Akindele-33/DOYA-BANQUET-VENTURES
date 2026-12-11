
/* =========================================
   DOYA BANQUET VENTURES
   COMPLETE MAIN JAVASCRIPT
========================================= */


/* =========================================
   1. CONFIGURATION
========================================= */

const whatsappNumber = "2348034971362";
const companyName = "DOYA Banquet Ventures";
const REVIEW_STORAGE_KEY = "doya_banquet_demo_reviews";


/* =========================================
   2. ELEMENTS
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const header =
    document.getElementById("siteHeader") ||
    document.querySelector(".header");


/* =========================================
   3. MOBILE NAVIGATION
========================================= */

function openMenu() {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.add("active");

    menuToggle.innerHTML = '<i class="fas fa-times"></i>';
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation");

    document.body.classList.add("menu-open");
}

function closeMenu() {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("active");

    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");

    document.body.classList.remove("menu-open");
}

if (menuToggle && navLinks) {

    menuToggle.setAttribute("aria-controls", "navLinks");
    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.addEventListener("click", function (event) {
        event.preventDefault();

        const isOpen = navLinks.classList.contains("active");

        isOpen ? closeMenu() : openMenu();
    });

    // Close after clicking a navigation link.

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    // Close when clicking outside the menu.

    document.addEventListener("click", function (event) {

        const clickedInsideMenu = navLinks.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (
            navLinks.classList.contains("active") &&
            !clickedInsideMenu &&
            !clickedToggle
        ) {
            closeMenu();
        }
    });

    // Close with Escape.

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    // Close when returning to desktop layout.

    window.addEventListener("resize", function () {
        if (window.innerWidth > 900) {
            closeMenu();
        }
    });

} else {
    console.warn("DOYA navigation elements were not found.");
}


/* =========================================
   4. SCROLL REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll("[data-reveal]");

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function showAllRevealElements() {
    revealElements.forEach(element => {
        element.classList.add("is-visible");
    });
}

if (
    reduceMotion ||
    !("IntersectionObserver" in window)
) {

    showAllRevealElements();

} else {

    // Add staggered delays to grouped elements.

    const staggerGroups = [
        ".services-grid",
        ".product-grid",
        ".about-features",
        ".why-content",
        ".gallery-grid"
    ];

    staggerGroups.forEach(selector => {

        const group = document.querySelector(selector);

        if (!group) return;

        group.querySelectorAll("[data-reveal]").forEach((child, index) => {

            child.style.setProperty(
                "--reveal-delay",
                `${index * 100}ms`
            );

        });
    });

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);
            });
        },
        {
            threshold: 0.06,
            rootMargin: "0px 0px -30px 0px"
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}


/* =========================================
   5. ACTIVE NAVIGATION
========================================= */

const pageSections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const currentSection = entry.target.id;

                navigationLinks.forEach(link => {

                    const linkTarget = link.getAttribute("href");

                    link.classList.toggle(
                        "active",
                        linkTarget === `#${currentSection}`
                    );
                });
            });
        },
        {
            rootMargin: "-35% 0px -55% 0px",
            threshold: 0
        }
    );

    pageSections.forEach(section => {
        sectionObserver.observe(section);
    });
}


/* =========================================
   6. HEADER SCROLL EFFECT
========================================= */

let scrollScheduled = false;

function updateHeader() {

    if (!header) return;

    header.classList.toggle(
        "scrolled",
        window.scrollY > 50
    );

    scrollScheduled = false;
}

window.addEventListener("scroll", function () {

    if (scrollScheduled) return;

    window.requestAnimationFrame(updateHeader);

    scrollScheduled = true;

}, { passive: true });

updateHeader();


/* =========================================
   7. WHATSAPP LINK BUILDER
========================================= */

function createWhatsAppURL(message) {

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

}


/* =========================================
   8. GENERAL WHATSAPP BUTTONS
========================================= */

const generalWhatsAppMessage =
    `Hello ${companyName}, I would like to make an enquiry about your products and services.`;

const generalWhatsAppURL =
    createWhatsAppURL(generalWhatsAppMessage);

const whatsappButtons = [
    document.getElementById("whatsappCTA"),
    document.getElementById("floatingWhatsApp")
];

whatsappButtons.forEach(button => {

    if (!button) return;

    button.href = generalWhatsAppURL;
    button.target = "_blank";
    button.rel = "noopener noreferrer";

});


/* =========================================
   9. ORDER FORM
========================================= */

const orderForm = document.getElementById("orderForm");
const orderFeedback = document.getElementById("orderFeedback");

if (orderForm) {

    orderForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!orderForm.reportValidity()) return;

        const customerName =
            document.getElementById("customerName")?.value.trim() || "";

        const customerPhone =
            document.getElementById("customerPhone")?.value.trim() || "";

        const orderProduct =
            document.getElementById("orderProduct")?.value || "";

        const orderQuantity =
            document.getElementById("orderQuantity")?.value || "";

        const preferredColour =
            document.getElementById("preferredColour")?.value.trim() ||
            "Not specified";

        const deliveryLocation =
            document.getElementById("deliveryLocation")?.value.trim() || "";

        const orderTimeline =
            document.getElementById("orderTimeline")?.value ||
            "Not specified";

        const orderNotes =
            document.getElementById("orderNotes")?.value.trim() ||
            "No additional details";


        const orderMessage = `
NEW ORDER ENQUIRY
${companyName}

CUSTOMER DETAILS
Name: ${customerName}
Phone: ${customerPhone}

ORDER DETAILS
Product / Service: ${orderProduct}
Quantity: ${orderQuantity}
Preferred Colour: ${preferredColour}
Delivery Location: ${deliveryLocation}
Preferred Timeline: ${orderTimeline}

ADDITIONAL DETAILS
${orderNotes}

Please contact me to discuss availability, pricing and delivery.

Thank you.
        `.trim();


        const orderWhatsAppURL =
            createWhatsAppURL(orderMessage);


        if (orderFeedback) {
            orderFeedback.textContent =
                "Opening WhatsApp with your order details...";
        }


        // Open WhatsApp directly after form submission.

        const whatsappWindow = window.open(
            orderWhatsAppURL,
            "_blank"
        );


        // Fallback if the browser blocks the new window.

        let fallbackLink = document.getElementById(
            "orderWhatsAppFallback"
        );

        if (!whatsappWindow) {

            if (orderFeedback) {
                orderFeedback.textContent =
                    "WhatsApp could not open automatically. Please use the link below.";
            }

            if (!fallbackLink) {

                fallbackLink = document.createElement("a");

                fallbackLink.id = "orderWhatsAppFallback";
                fallbackLink.className = "text-link";
                fallbackLink.textContent = "Continue to WhatsApp";

                fallbackLink.style.display = "inline-block";
                fallbackLink.style.marginTop = "12px";

                orderForm.appendChild(fallbackLink);
            }

            fallbackLink.href = orderWhatsAppURL;
            fallbackLink.target = "_blank";
            fallbackLink.rel = "noopener noreferrer";

        } else {

            if (fallbackLink) {
                fallbackLink.remove();
            }

        }

    });
}


/* =========================================
   10. CUSTOMER REVIEWS
========================================= */

// DEMO STORAGE ONLY:
//
// Reviews are saved in the visitor's browser.
// They are NOT shared automatically with other visitors.
//
// A shared database is required before using this
// as a public customer-review system.


const reviewForm = document.getElementById("reviewForm");
const reviewsList = document.getElementById("reviewsList");

const averageRatingElement =
    document.getElementById("averageRating");

const averageStarsElement =
    document.getElementById("averageStars");

const reviewCountElement =
    document.getElementById("reviewCount");

const reviewFeedback =
    document.getElementById("reviewFeedback");

const ratingPicker =
    document.getElementById("ratingPicker");

const reviewRatingInput =
    document.getElementById("reviewRating");

let selectedRating = 0;


/* =========================================
   GET SAVED REVIEWS
========================================= */

function getSavedReviews() {

    try {

        const savedReviews = localStorage.getItem(
            REVIEW_STORAGE_KEY
        );

        const reviews = savedReviews
            ? JSON.parse(savedReviews)
            : [];

        return Array.isArray(reviews) ? reviews : [];

    } catch (error) {

        console.warn("Could not load saved reviews:", error);

        return [];
    }
}


/* =========================================
   SAVE REVIEWS
========================================= */

function saveReviews(reviews) {

    try {

        localStorage.setItem(
            REVIEW_STORAGE_KEY,
            JSON.stringify(reviews)
        );

        return true;

    } catch (error) {

        console.warn("Could not save reviews:", error);

        return false;
    }
}


/* =========================================
   STAR RATING DISPLAY
========================================= */

function updateRatingDisplay(rating) {

    if (!ratingPicker) return;

    const stars = ratingPicker.querySelectorAll(".rating-star");

    stars.forEach(star => {

        const starRating = Number(star.dataset.rating);

        star.classList.toggle(
            "selected",
            starRating <= rating
        );

        star.setAttribute(
            "aria-pressed",
            String(starRating === rating)
        );
    });
}


/* =========================================
   STAR RATING SELECTION
========================================= */

if (ratingPicker && reviewRatingInput) {

    ratingPicker.querySelectorAll(".rating-star").forEach(star => {

        star.setAttribute("aria-pressed", "false");

        star.addEventListener("click", function () {

            selectedRating = Number(this.dataset.rating);

            if (
                !Number.isInteger(selectedRating) ||
                selectedRating < 1 ||
                selectedRating > 5
            ) {
                selectedRating = 0;
                return;
            }

            reviewRatingInput.value = selectedRating;

            updateRatingDisplay(selectedRating);

            if (reviewFeedback) {
                reviewFeedback.textContent = "";
            }
        });
    });
}


/* =========================================
   DISPLAY REVIEWS
========================================= */

function displayReviews() {

    if (!reviewsList) return;

    const reviews = getSavedReviews();

    reviewsList.innerHTML = "";

    const validReviews = reviews.filter(review => {

        return (
            review &&
            typeof review.name === "string" &&
            typeof review.comment === "string" &&
            Number.isInteger(Number(review.rating)) &&
            Number(review.rating) >= 1 &&
            Number(review.rating) <= 5
        );

    });


    if (validReviews.length === 0) {

        reviewsList.innerHTML =
            '<p class="no-reviews">Be the first to share your experience.</p>';

    } else {

        validReviews.slice().reverse().forEach(review => {

            const safeRating = Number(review.rating);

            const reviewCard = document.createElement("article");
            reviewCard.className = "review-card";

            const top = document.createElement("div");
            top.className = "review-card-top";

            const name = document.createElement("h4");
            name.textContent = review.name;

            const rating = document.createElement("span");
            rating.className = "review-card-rating";

            rating.textContent =
                "★".repeat(safeRating) +
                "☆".repeat(5 - safeRating);

            const comment = document.createElement("p");
            comment.textContent = review.comment;

            top.appendChild(name);
            top.appendChild(rating);

            reviewCard.appendChild(top);
            reviewCard.appendChild(comment);

            reviewsList.appendChild(reviewCard);
        });
    }


    // Calculate average rating.

    const totalReviews = validReviews.length;

    const totalRating = validReviews.reduce(
        (sum, review) => sum + Number(review.rating),
        0
    );

    const average = totalReviews
        ? totalRating / totalReviews
        : 0;


    if (averageRatingElement) {
        averageRatingElement.textContent = average.toFixed(1);
    }

    if (averageStarsElement) {

        const roundedAverage = Math.round(average);

        averageStarsElement.textContent =
            "★".repeat(roundedAverage) +
            "☆".repeat(5 - roundedAverage);
    }

    if (reviewCountElement) {
        reviewCountElement.textContent = totalReviews;
    }
}


/* =========================================
   SUBMIT REVIEW
========================================= */

if (reviewForm) {

    reviewForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!reviewForm.reportValidity()) return;


        const name =
            document.getElementById("reviewName")?.value.trim() || "";

        const comment =
            document.getElementById("reviewComment")?.value.trim() || "";


        if (!selectedRating) {

            if (reviewFeedback) {
                reviewFeedback.textContent =
                    "Please select a star rating before submitting.";
            }

            return;
        }


        if (!name || !comment) return;


        const reviews = getSavedReviews();

        const newReview = {
            name,
            rating: selectedRating,
            comment,
            date: new Date().toISOString()
        };

        reviews.push(newReview);


        if (!saveReviews(reviews)) {

            if (reviewFeedback) {
                reviewFeedback.textContent =
                    "Your review could not be saved in this browser.";
            }

            return;
        }


        displayReviews();

        reviewForm.reset();

        selectedRating = 0;

        if (reviewRatingInput) {
            reviewRatingInput.value = "";
        }

        updateRatingDisplay(0);


        if (reviewFeedback) {
            reviewFeedback.textContent =
                "Thank you! Your review has been saved in this browser.";
        }

    });
}


/* =========================================
   11. LOAD REVIEWS ON PAGE LOAD
========================================= */

displayReviews();


/* =========================================
   12. AUTOMATIC FOOTER YEAR
========================================= */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =========================================
   13. LOGO FALLBACK
========================================= */

document.querySelectorAll(".brand-logo").forEach(logo => {

    function showLogoFallback() {

        const logoContainer = logo.closest(".logo-symbol");

        if (!logoContainer) return;

        logoContainer.classList.add("logo-no-image");

        if (!logoContainer.querySelector(".logo-fallback")) {

            const fallback = document.createElement("span");

            fallback.className = "logo-fallback";
            fallback.textContent = "DOYA";

            logoContainer.appendChild(fallback);
        }
    }

    logo.addEventListener("error", showLogoFallback);

    // Handle images that failed before this script ran.

    if (logo.complete && logo.naturalWidth === 0) {
        showLogoFallback();
    }

});


/* =========================================
   14. IMAGE LOADING CHECK
========================================= */

document.querySelectorAll("img").forEach(image => {

    image.addEventListener("error", function () {

        console.warn(
            "DOYA image could not be loaded:",
            this.getAttribute("src")
        );

    });

    if (image.complete && image.naturalWidth === 0) {

        console.warn(
            "DOYA image could not be loaded:",
            image.getAttribute("src")
        );

    }

});


/* =========================================
   15. COMPANY VIDEO
========================================= */

const companyVideo = document.querySelector(
    ".company-video-frame video"
);

const videoPlaceholderNote = document.querySelector(
    ".video-placeholder-note"
);

if (companyVideo && videoPlaceholderNote) {

    companyVideo.addEventListener("loadeddata", function () {
        videoPlaceholderNote.style.display = "none";
    });

    companyVideo.addEventListener("error", function () {

        videoPlaceholderNote.style.display = "block";

        videoPlaceholderNote.textContent =
            "Company video is currently unavailable.";

    });

    // Check if the video has already loaded.

    if (companyVideo.readyState >= 2) {
        videoPlaceholderNote.style.display = "none";
    }

}


/* =========================================
   END OF DOYA JAVASCRIPT
========================================= */
