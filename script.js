// ===================== Slider =====================
const slides = document.querySelectorAll(".slide");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
let currentIndex = 0;
const totalSlides = slides.length;

// Fonksiyon: Slaytı göster
function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    if (i === index) {
      slide.classList.add("active");
    }
  });
}

// Fonksiyon: Sonraki slayt
function nextSlide() {
  currentIndex = (currentIndex + 1) % totalSlides;
  showSlide(currentIndex);
}

// Fonksiyon: Önceki slayt
function prevSlide() {
  currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
  showSlide(currentIndex);
}

// Kontrol butonlarına tıklama
next.addEventListener("click", nextSlide);
prev.addEventListener("click", prevSlide);

// Otomatik geçiş (5 saniye)
setInterval(nextSlide, 5000);
