/*************************************************
 * SMOOTH SCROLL
 *************************************************/
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


/*************************************************
 * HEADER SHADOW
 *************************************************/
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    header.style.boxShadow = window.scrollY > 100
        ? '0 4px 20px rgba(0,0,0,0.15)'
        : '0 2px 10px rgba(0,0,0,0.1)';
});


/*************************************************
 * ANIMATION ON SCROLL
 *************************************************/
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll(
        '.konsol-card, .game-card, .layanan-card, .testimoni-card'
    );

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});


/*************************************************
 * COPYRIGHT YEAR AUTO UPDATE
 *************************************************/
document.addEventListener('DOMContentLoaded', function() {
    const yearElement = document.querySelector('.copyright p');
    if (yearElement) {
        yearElement.textContent = yearElement.textContent.replace(
            '2023',
            new Date().getFullYear()
        );
    }
});


/*************************************************
 * PAGE FADE-IN LOADING
 *************************************************/
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease';
    
    setTimeout(function() {
        document.body.style.opacity = '1';
    }, 100);
});


/*************************************************
 * GAME FILTER (PS4 / PS5 / NS / SEMUA)
 *************************************************/
const gameButtons = document.querySelectorAll('.game-btn');
const gameCards = document.querySelectorAll('.game-card');

gameButtons.forEach(button => {
    button.addEventListener('click', () => {

        const selected = button.getAttribute('data-game');

        gameButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        gameCards.forEach(card => {
            const consoleType = card.getAttribute('data-game');
            card.style.display = (selected === "all" || selected === consoleType)
                ? "block"
                : "none";
        });
    });
});


/*************************************************
 * FILTER BOOKING (SEMUA / HARI INI / BESOK)
 *************************************************/
document.addEventListener("DOMContentLoaded", function () {

    const bookingFilterButtons = document.querySelectorAll('#booking-filters .filter-booking');

    function applyBookingFilter(filter) {
        const rows = document.querySelectorAll('#booking-table-body tr');
        
        const today = new Date().toISOString().split('T')[0];
        const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

        rows.forEach(row => {
            const rowDate = row.getAttribute("data-date");
            let show = false;

            if (filter === "all") show = true;
            else if (filter === "today" && rowDate === today) show = true;
            else if (filter === "tomorrow" && rowDate === tomorrow) show = true;

            row.style.display = show ? "table-row" : "none";
        });
    }

    bookingFilterButtons.forEach(btn => {
        btn.addEventListener("click", () => {

            bookingFilterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            applyBookingFilter(btn.dataset.date);
        });
    });
});



/*************************************************
 * FILTER MENU — MAKANAN / MINUMAN / SEMUA
 *************************************************/
const menuFilterButtons = document.querySelectorAll(".menu-filter");
const menuCards = document.querySelectorAll(".menu-card");

menuFilterButtons.forEach(btn => {
    btn.addEventListener("click", () => {

        const type = btn.dataset.type;

        menuFilterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        menuCards.forEach(card => {
            const cardType = card.dataset.type;
            card.style.display = (type === "all" || type === cardType)
                ? "flex"
                : "none";
        });
    });
});



/*************************************************
 * MODAL BOOKING
 *************************************************/
function openModal(konsol) {
    document.getElementById("bookingModal").style.display = "block";
    document.getElementById("modalKonsolName").innerText = konsol;
    document.getElementById("konsolPilihan").value = konsol;

    hitungTotal();
}

function closeModal() {
    document.getElementById("bookingModal").style.display = "none";
}

window.onclick = function(e) {
    const modal = document.getElementById("bookingModal");
    if (e.target === modal) modal.style.display = "none";
};


/*************************************************
 * HARGA PER KONSOL
 *************************************************/
const hargaPerJam = {
    "PS4": 10000,
    "PS5": 20000,
    "Nintendo Switch": 35000
};


/*************************************************
 * HITUNG TOTAL HARGA
 *************************************************/
function hitungTotal() {
    let konsol = document.getElementById("konsolPilihan").value;
    let durasi = parseInt(document.getElementById("durasi").value);

    let harga = hargaPerJam[konsol] || 0;
    let total = harga * durasi;

    document.getElementById("totalCostDisplay").innerText =
        "Rp " + total.toLocaleString();
}

document.getElementById("durasi").addEventListener("input", hitungTotal);



/*************************************************
 * KIRIM BOOKING KE WHATSAPP
 *************************************************/
document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let nama = document.getElementById("nama").value;
    let wa = document.getElementById("whatsapp").value;
    let tanggal = document.getElementById("tanggal").value;
    let jam = document.getElementById("jam").value;
    let durasi = document.getElementById("durasi").value;
    let konsol = document.getElementById("konsolPilihan").value;

    let total = hargaPerJam[konsol] * durasi;
    let totalFormat = "Rp " + total.toLocaleString();

    let admin = "6281234567890"; // EDIT NOMOR DI SINI

    let pesan = 
`Halo, saya ingin melakukan booking:
Nama: ${nama}
Nomor WA: ${wa}
Tanggal: ${tanggal}
Jam Mulai: ${jam}
Durasi: ${durasi} Jam
Konsol: ${konsol}
Total Harga: ${totalFormat}`;

    let url = "https://wa.me/" + admin + "?text=" + encodeURIComponent(pesan);

    window.open(url, "_blank");

    closeModal();
});
