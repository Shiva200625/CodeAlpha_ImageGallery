
// ========================================
// 1. IMAGE DATA
// ========================================

const images = [
    {
        title: "Mountain Paradise",
        category: "nature",
        url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
    },
    {
        title: "Forest Beauty",
        category: "nature",
        url: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900",
    },
    {
        title: "Modern Architecture",
        category: "architecture",
        url: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=900",
    },
    {
        title: "City Buildings",
        category: "architecture",
        url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=900",
    },
    {
        title: "Beautiful Beach",
        category: "travel",
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900",
    },
    {
        title: "Travel Destination",
        category: "travel",
        url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900",
    },
    {
        title: "Wild Deer",
        category: "animals",
        url: "https://images.unsplash.com/photo-1484406566174-9da000fda645?w=900",
    },
    {
        title: "Beautiful Bird",
        category: "animals",
        url: "https://images.unsplash.com/photo-1444464666168-49d633b86797?w=900",
    },
    {
        title: "Green Mountains",
        category: "nature",
        url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900",
    },
    {
        title: "City Architecture",
        category: "architecture",
        url: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=900",
    },
    {
        title: "Ocean View",
        category: "travel",
        url: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=900",
    },
    {
        title: "Wildlife Photography",
        category: "animals",
        url: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=900",
    }
];


// ========================================
// 2. SELECT HTML ELEMENTS
// ========================================

const galleryGrid = document.getElementById("galleryGrid");

const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const imageCaption = document.getElementById("imageCaption");

const closeBtn = document.getElementById("closeBtn");

const nextBtn = document.getElementById("nextBtn");

const prevBtn = document.getElementById("prevBtn");


// ========================================
// 3. DISPLAY IMAGES
// ========================================

let currentImages = images;
let currentIndex = 0;

function displayImages(imageArray) {

    galleryGrid.innerHTML = "";

    imageArray.forEach((image, index) => {

        const galleryItem = document.createElement("div");

        galleryItem.classList.add("gallery-item");

        galleryItem.innerHTML = `
            <img src="${image.url}" alt="${image.title}" loading="lazy">

            <div class="image-info">
                <h3>${image.title}</h3>
                <p>${image.category}</p>
            </div>
        `;

        galleryItem.addEventListener("click", () => {
            openLightbox(index);
        });

        galleryGrid.appendChild(galleryItem);

    });

}


// ========================================
// 4. CATEGORY FILTER
// ========================================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.category;

        if (category === "all") {

            currentImages = images;

        } else {

            currentImages = images.filter(image => {
                return image.category === category;
            });

        }

        displayImages(currentImages);

    });

});


// ========================================
// 5. OPEN LIGHTBOX
// ========================================

function openLightbox(index) {

    currentIndex = index;

    updateLightbox();

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";

}


// ========================================
// 6. UPDATE LIGHTBOX
// ========================================

function updateLightbox() {

    const image = currentImages[currentIndex];

    lightboxImage.src = image.url;

    lightboxImage.alt = image.title;

    imageCaption.textContent =
        `${image.title} | ${image.category.toUpperCase()}`;

}


// ========================================
// 7. NEXT IMAGE
// ========================================

nextBtn.addEventListener("click", () => {

    currentIndex++;

    if (currentIndex >= currentImages.length) {
        currentIndex = 0;
    }

    updateLightbox();

});


// ========================================
// 8. PREVIOUS IMAGE
// ========================================

prevBtn.addEventListener("click", () => {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = currentImages.length - 1;
    }

    updateLightbox();

});


// ========================================
// 9. CLOSE LIGHTBOX
// ========================================

function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "auto";

}

closeBtn.addEventListener("click", closeLightbox);


// Close when clicking outside the image
lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});


// ========================================
// 10. KEYBOARD NAVIGATION
// ========================================

document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("active")) {
        return;
    }

    if (event.key === "ArrowRight") {
        nextBtn.click();
    }

    if (event.key === "ArrowLeft") {
        prevBtn.click();
    }

    if (event.key === "Escape") {
        closeLightbox();
    }

});


// ========================================
// 11. INITIALIZE GALLERY
// ========================================

displayImages(images);
