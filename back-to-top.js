(function () {
    "use strict";

    var tombol = document.createElement("button");

    tombol.id = "back-to-top";
    tombol.type = "button";
    tombol.innerHTML = "&#8593;";
    tombol.setAttribute("aria-label", "Kembali ke atas");

    tombol.style.cssText = `
        position: fixed;
        right: 20px;
        bottom: 22px;
        z-index: 999999;
        width: 50px;
        height: 50px;
        display: none;
        align-items: center;
        justify-content: center;
        color: #e0c48c;
        font-size: 28px;
        border: 1px solid #c7a66a;
        border-radius: 50%;
        background: #21170f;
        box-shadow: 0 3px 12px rgba(0,0,0,0.5);
        cursor: pointer;
    `;

    document.body.appendChild(tombol);

    function periksaScroll() {
        tombol.style.display =
            window.scrollY > 100 ? "flex" : "none";
    }

    window.addEventListener("scroll", periksaScroll);

    tombol.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    periksaScroll();

})();
