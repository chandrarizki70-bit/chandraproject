/**
 * 🚀 JAVASCRIPT OFFICIAL WEBSITE - KANTOR POS COMAL
 * Berfungsi untuk: Smooth Scrolling Navigasi & Formulir Kontak.
 */

/* ============================================================
   1. SMOOTH SCROLLING UNTUK NAVIGASI
   ============================================================ */

function setupSmoothScroll() {
    const navLinks = document.querySelectorAll('header nav a');

    if (!navLinks.length) return; // Jika tidak ada link, hentikan fungsi

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href').substring(1);

            // Cegah link jika targetId kosong atau hanya "#"
            if (!targetId) return;

            const targetElement = document.getElementById(targetId);
            if (!targetElement) return;

            e.preventDefault(); // Mencegah perilaku default

            // Smooth scroll
            targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    });
}

setupSmoothScroll();


/* ============================================================
   2. FORMULIR KONTAK (SIMULASI PENGIRIMAN)
   ============================================================ */

const form = document.getElementById("contactForm");
const statusMsg = document.getElementById("statusMessage");

// Jalankan hanya jika elemen formulir tersedia
if (form && statusMsg) {

    form.addEventListener("submit", function (e) {
        e.preventDefault(); // Stop pengiriman default form

        // ⚠️ Catatan:
        // Bagian ini hanya simulasi. Untuk backend nyata,
        // harus menggunakan AJAX / PHP.

        // Tampilkan pesan berhasil
        statusMsg.textContent = "Pesan berhasil dikirim! Kami akan segera menghubungi Anda.";
        statusMsg.classList.remove("hidden");
        statusMsg.classList.add("success-message");

        // Reset input form
        form.reset();

        // Sembunyikan pesan setelah 5 detik
        setTimeout(() => {
            statusMsg.classList.add("hidden");
        }, 5000);
    });

}
