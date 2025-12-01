alert("Selamat datang di website saya!");
console.log("Website profil telah dimuat!");
// buka popup
document.querySelectorAll('.open-popup').forEach(btn => {
    btn.onclick = () => {
        const target = btn.getAttribute('data-popup');
        document.getElementById(target).style.display = 'flex';
    };
});

// tutup popup
document.querySelectorAll('.close-popup').forEach(btn => {
    btn.onclick = () => {
        btn.closest('.popup-overlay').style.display = 'none';
    };
});

// klik area luar popup untuk menutup
window.onclick = (e) => {
    if (e.target.classList.contains('popup-overlay')) {
        e.target.style.display = 'none';
    }
};