let started = false;

function surpriz() {
    // Sürprizi göster
    document.getElementById("surprise").style.display = "block";

    // Müzik (ilk tıklamada başlar)
    if (!started) {
        const music = document.getElementById("music");
        music.volume = 0.7;
        music.play().catch(() => {});
        started = true;
    }

    // Efektler
    efektYagmur("💖");
    efektYagmur("🌸");
    efektYagmur("✨");
    efektYagmur("🎉");
}

function efektYagmur(icon) {
    for (let i = 0; i < 20; i++) {
        const el = document.createElement("div");
        el.className = "star";
        el.innerText = icon;

        el.style.left = Math.random() * 100 + "vw";
        el.style.top = "-30px";
        el.style.fontSize = Math.random() * 15 + 20 + "px";

        document.body.appendChild(el);

        setTimeout(() => {
            el.remove();
        }, 4000);
    }
}

/* 📱 TELEFON SALLAMA DESTEĞİ */
let lastX, lastY, lastZ;

if (window.DeviceMotionEvent) {
    window.addEventListener("devicemotion", function (e) {
        const acc = e.accelerationIncludingGravity;
        if (!acc) return;

        if (lastX !== undefined) {
            const diff =
                Math.abs(acc.x - lastX) +
                Math.abs(acc.y - lastY) +
                Math.abs(acc.z - lastZ);

            if (diff > 25) {
                surpriz();
            }
        }

        lastX = acc.x;
        lastY = acc.y;
        lastZ = acc.z;
    });
}
