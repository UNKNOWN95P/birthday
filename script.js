document.addEventListener("DOMContentLoaded", () => {
    // PAGES
    const loginPage = document.getElementById("loginPage");
    const galleryContainer = document.getElementById("galleryContainer");
    const envelopeContainer = document.getElementById("envelopeContainer");

    // LOGIN
    const secretCodeInput = document.getElementById("secretCode");
    const submitBtn = document.getElementById("submitBtn");
    const errorMessage = document.getElementById("errorMessage");
    const loginCard = loginPage.querySelector(".login-container");

    // GALLERY
    const galleryLoader = document.getElementById("galleryLoader");
    const backBtn = document.getElementById("backBtn");
    const galleryImages = document.querySelectorAll(".photos-grid img");

    // ENVELOPE / LETTER
    const envelope = document.getElementById("envelope");
    const letter = document.getElementById("letter");
    const letterContent = document.getElementById("letterContent");
    const backEnvelopeBtn = document.getElementById("backEnvelopeBtn");

    // LIGHTBOX
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxClose = document.getElementById("lightboxClose");

    // EMOJI RAIN
    const emojiContainer = document.getElementById("emoji-rain-container");
    const emojis = ["😍", "🥰", "😘", "💗", "💖", "💕", "💗", "💋"];
    let emojiIntervalId = null;

    // CODES
    const GALLERY_CODE = "143";
    const ENVELOPE_CODE = "1522";

    /* ---------- UTILS ---------- */

    function showPage(page) {
        loginPage.classList.add("hidden");
        galleryContainer.classList.add("hidden");
        envelopeContainer.classList.add("hidden");

        if (page === "login") loginPage.classList.remove("hidden");
        if (page === "gallery") galleryContainer.classList.remove("hidden");
        if (page === "envelope") envelopeContainer.classList.remove("hidden");
    }

    function startEmojiRain() {
        emojiContainer.style.display = "block";

        function createEmoji() {
            const emoji = document.createElement("div");
            emoji.classList.add("emoji");
            emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            const startPosition = Math.random() * 100;
            const animationDuration = 5 + Math.random() * 5;
            emoji.style.left = startPosition + "vw";
            emoji.style.animationDuration = animationDuration + "s";
            emojiContainer.appendChild(emoji);
            setTimeout(() => emoji.remove(), animationDuration * 1000);
        }

        if (emojiIntervalId === null) {
            emojiIntervalId = setInterval(createEmoji, 300);
        }
    }

    function stopEmojiRain() {
        if (emojiIntervalId !== null) {
            clearInterval(emojiIntervalId);
            emojiIntervalId = null;
        }
        emojiContainer.innerHTML = "";
        emojiContainer.style.display = "none";
    }

    /* ---------- LOGIN LOGIC ---------- */

    submitBtn.addEventListener("click", () => {
        const enteredCode = secretCodeInput.value.trim();

        // gallery code
        if (enteredCode === GALLERY_CODE) {
            clearError();
            showPage("gallery");
            initGalleryLoader();
            return;
        }

        // envelope code
        if (enteredCode === ENVELOPE_CODE) {
            clearError();
            showPage("envelope");
            resetEnvelope();
            envelope.classList.add("show");
            return;
        }

        // wrong code
        showError("Incorrect code, please try again.");
    });

    secretCodeInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") submitBtn.click();
    });

    function showError(msg) {
        errorMessage.textContent = msg;
        errorMessage.style.opacity = "1";

        loginCard.classList.remove("shake");
        void loginCard.offsetWidth;
        loginCard.classList.add("shake");

        secretCodeInput.classList.add("input-error-glow");

        setTimeout(() => {
            errorMessage.style.opacity = "0";
            secretCodeInput.classList.remove("input-error-glow");
        }, 2000);
    }

    function clearError() {
        errorMessage.textContent = "";
        errorMessage.style.opacity = "0";
        loginCard.classList.remove("shake");
        secretCodeInput.classList.remove("input-error-glow");
    }

    /* ---------- GALLERY LOGIC ---------- */

    function initGalleryLoader() {
        if (!galleryImages.length) {
            if (galleryLoader) galleryLoader.style.display = "none";
            return;
        }

        let loaded = 0;

        function onImgDone() {
            loaded++;
            if (loaded >= galleryImages.length && galleryLoader) {
                galleryLoader.style.display = "none";
            }
        }

        if (galleryLoader) galleryLoader.style.display = "flex";

        galleryImages.forEach((img) => {
            if (img.complete) {
                onImgDone();
            } else {
                img.addEventListener("load", onImgDone);
                img.addEventListener("error", onImgDone);
            }
        });
    }

    // click photo → full screen + hearts
    galleryImages.forEach((img) => {
        img.addEventListener("click", (e) => {
            lightboxImage.src = img.src;
            lightbox.style.display = "flex";
            spawnHearts(e.clientX, e.clientY);
        });
    });

    backBtn.addEventListener("click", () => {
        showPage("login");
        secretCodeInput.value = "";
        clearError();
        lightbox.style.display = "none";
        lightboxImage.src = "";
    });

    /* ---------- LIGHTBOX ---------- */

    lightboxClose.addEventListener("click", () => {
        lightbox.style.display = "none";
        lightboxImage.src = "";
    });

    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) {
            lightbox.style.display = "none";
            lightboxImage.src = "";
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && lightbox.style.display === "flex") {
            lightbox.style.display = "none";
            lightboxImage.src = "";
        }
    });

    function spawnHearts(x, y) {
        for (let i = 0; i < 5; i++) {
            const heart = document.createElement("div");
            heart.classList.add("floating-heart");
            heart.textContent = "💖";
            const offsetX = (Math.random() - 0.5) * 60;
            const offsetY = (Math.random() - 0.5) * 20;
            heart.style.left = x + offsetX + "px";
            heart.style.top = y + offsetY + "px";
            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 1500);
        }
    }

    /* ---------- ENVELOPE / LETTER LOGIC ---------- */

    function resetEnvelope() {
        stopEmojiRain();
        envelope.className = "envelope";
        letter.className = "letter";
        letterContent.classList.remove("visible");
        letter.scrollTop = 0;
    }

    envelope.addEventListener("click", () => {
        // play envelope open animation
        envelope.classList.add("opening");

        // after a short delay, bring in the letter
        setTimeout(() => {
            letter.classList.add("revealed", "slide-in");

            setTimeout(() => {
                letterContent.classList.add("visible");
            }, 700);

            setTimeout(() => {
                startEmojiRain();
            }, 2000);
        }, 500);
    });

    backEnvelopeBtn.addEventListener("click", () => {
        stopEmojiRain();
        showPage("login");
        secretCodeInput.value = "";
        clearError();
        resetEnvelope();
    });

    /* ---------- INIT ---------- */

    showPage("login");
});
