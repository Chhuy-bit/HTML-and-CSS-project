const BtnToggle = document.getElementById('btnToggle');
const navMobile = document.getElementById('nav-mobile');

BtnToggle.onclick = function () {
    navMobile.classList.toggle('active');
};
