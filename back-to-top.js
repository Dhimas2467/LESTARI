(function () {
    "use strict";

    var tombol = document.createElement("button");

    tombol.id = "back-to-top";
    tombol.type = "button";
    tombol.innerHTML = "&#8593;";
    tombol.setAttribute("aria-label", "Kembali ke atas");
    tombol.title = "Kembali ke atas";

    var style = document.createElement("style");

    style.textContent = `
        #back-to-top {
            position: fixed;
            right: 22px;
            bottom: 24px;
            z-index: 99999;
            width: 50px;
            height: 50px;
            display: none;
            align-items: center;
            justify-content: center;
            color: #e0c48c;
            font-family: Georgia, serif;
            font-size: 27px;
            line-height: 1;
            border: 1px solid #c7a66a;
            border-radius: 50%;
            background: rgba(25, 18, 12, 0.95);
            box-shadow: 0 3px 12px rgba(0, 0, 0, 0.4);
            cursor: pointer;
            transition: background 0.3s, color 0.3s;
        }

        #back-to-top:hover {
            color: #21170f;
            background: #e0c48c;
        }

        #back-to-top.tampil {
            display: flex;
        }

        @media (max-width: 620px) {
            #back-to-top {
                right: 15px;
                bottom: 18px;
                width: 46px;
                height: 46px;
                font-size: 25px;
            }
        }
    `;

    document.head.appendChild(style);
    document.body.appendChild(tombol);

    function perbaruiTombol() {
        var halamanArtikel =
            document.getElementById("halaman-artikel");

        var beranda =
            document.getElementById("beranda");

        var diHalamanArtikel = halamanArtikel !== null;

        var diBeranda =
            beranda !== null &&
            beranda.classList.contains("aktif");

        var bolehTampil = diHalamanArtikel || diBeranda;

        tombol.classList.toggle(
            "tampil",
            bolehTampil && window.scrollY > 250
        );
    }

    tombol.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    window.addEventListener(
        "scroll",
        perbaruiTombol,
        { passive: true }
    );

    window.addEventListener(
        "hashchange",
        perbaruiTombol
    );

    perbaruiTombol();

})();
