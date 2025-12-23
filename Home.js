document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("show");
});
document.addEventListener("DOMContentLoaded", () => {

    const banner = document.querySelector(".banner");
    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");

    const images = [
        "pic/__ukinami_yuzuha_and_alice_thymefield_zenless_zone_zero__sample-00fe4e71585343e2c003f135da95c447.jpg",
        "pic/595898569_122158173332841474_2902012245115783009_n.jpg",
        "pic/500736970_10162943786859244_2120173394031136171_n.jpg",
        "pic/meme-la-gi-18.jpg",
        "pic/Screenshot-2025-12-13-020720.png",
        "pic/__ukinami_yuzuha_and_alice_thymefield_zenless_zone_zero__sample-00fe4e71585343e2c003f135da95c447.jpg",
        "pic/meme-het-cuu-yody-vn-11.webp",
        "pic/206prj.jpg"
    ];

    let index = 0;
    let interval;

    function showBanner() {
        banner.style.backgroundImage = `url("${images[index]}")`;
    }

    function nextBanner() {
        index = (index + 1) % images.length;
        showBanner();
        resetAuto();
    }

    function prevBanner() {
        index = (index - 1 + images.length) % images.length;
        showBanner();
        resetAuto();
    }

    function startAuto() {
        interval = setInterval(nextBanner, 4000);
    }

    function resetAuto() {
        clearInterval(interval);
        startAuto();
    }

    nextBtn.onclick = nextBanner;
    prevBtn.onclick = prevBanner;

    showBanner();
    startAuto();
});