
/* =====================================
   VALOR FAMILY DIRECTORY
===================================== */

const founders = [
    {
        name: "Zynix Creed Valor",
        role: "GODFATHERS/FOUNDERS",
        image: "image/dad.jpg",
        watermark: "ZV"
    },
    {
        name: "Akari Valor",
        role: "GODFATHERS/FOUNDERS",
        image: "image/mom.jpg",
        watermark: "AV"
    }
];

const sons = [
    {
        name: "Supremo Vy Valor",
        role: "SONS",
        image: "image/supre.jpg",
        watermark: "SV"
    },
    {
        name: "Vauron Vy Valor",
        role: "SONS",
        image: "image/vau.jpg",
        watermark: "VV"
    },
    {
        name: "Gustavoo Vy Valor",
        role: "SONS",
        image: "image/gus.png",
        watermark: "GV"
    }
];

const inlaws = [
    {
        name: "Ellie Vy Valor",
        role: "IN-LAWS",
        image: "image/keo.jpg",
        watermark: "EV"
    }
];

/* OGs — ONE EDITABLE SLOT */

const ogs = [
    {
        name: "Luken",
        role: "ORIGINAL MEMBERS",
        image: "image/luken.jpg",
        watermark: "L"
    }
];

/* GRANDSONS / GRANDDAUGHTERS — SEVEN EDITABLE SLOTS */

const grandchildren = [
    {
        name: "Clara Valor",
        role: "GRANDSON / GRANDDAUGHTER",
        image: "image/clara.jpg",
        watermark: "CV"
    },
    {
        name: "Lara Valor",
        role: "GRANDSON / GRANDDAUGHTER",
        image: "image/lara.jpg",
        watermark: "LV"
    },
    {
        name: "Xara Valor",
        role: "GRANDSON / GRANDDAUGHTER",
        image: "image/xara.jpg",
        watermark: "XV"
    },
    {
        name: "Zai Wak Valor",
        role: "GRANDSON / GRANDDAUGHTER",
        image: "image/zai.jpg",
        watermark: "ZV"
    },
    {
        name: "Baji Valor",
        role: "GRANDSON / GRANDDAUGHTER",
        image: "image/baji.jpg",
        watermark: "BV"
    },
    {
        name: "Lee Valor",
        role: "GRANDSON / GRANDDAUGHTER",
        image: "image/lee.jpg",
        watermark: "LV"
    },
    {
        name: "Nigel Valor",
        role: "GRANDSON / GRANDDAUGHTER",
        image: "image/nigel.jpg",
        watermark: "NV"
    }
];

/* =====================================
   RENDER FAMILY MEMBERS
===================================== */

function renderMembers(members, containerId) {
    const container = document.getElementById(containerId);

    if (!container) return;

    container.innerHTML = "";

    members.forEach((member, index) => {
        const card = document.createElement("article");
        card.className = "member";
        card.style.animationDelay = `${index * 120}ms`;

        const avatar = document.createElement("div");
        avatar.className = "member-avatar";

        if (member.image) {
            const image = document.createElement("img");
            image.src = member.image;
            image.alt = member.name;
            image.loading = "lazy";

            image.onerror = function () {
                avatar.classList.add("image-fallback");
                avatar.innerHTML = "";
                avatar.textContent = member.name.charAt(0).toUpperCase();
            };

            avatar.appendChild(image);
        } else {
            avatar.classList.add("member-placeholder");

            const placeholderMark = document.createElement("span");
            placeholderMark.className = "member-placeholder-mark";
            placeholderMark.textContent = member.watermark || "V";

            avatar.appendChild(placeholderMark);
        }

        const watermark = document.createElement("span");
        watermark.className = "member-watermark";
        watermark.textContent = member.watermark || "V";

        const info = document.createElement("div");
        info.className = "member-info";

        const role = document.createElement("p");
        role.className = "member-role";
        role.textContent = member.role;

        const name = document.createElement("h3");
        name.className = "member-name";
        name.textContent = member.name;

        info.appendChild(role);
        info.appendChild(name);

        card.appendChild(avatar);
        card.appendChild(watermark);
        card.appendChild(info);

        container.appendChild(card);
    });
}

renderMembers(founders, "founderGrid");
renderMembers(sons, "sonsGrid");
renderMembers(inlaws, "inlawGrid");
renderMembers(ogs, "ogsGrid");
renderMembers(grandchildren, "grandchildrenGrid");

/* =====================================
   CURRENT YEAR
===================================== */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

/* =====================================
   FOUR-SONG MUSIC PLAYER
===================================== */

const playlist = [
    {
        title: "Fendi 2",
        src: "music/Fendi 2.mp3"
    },
    {
        title: "Chinay",
        src: "music/La Mave - Chinay (Visualizer).mp3"
    },
    {
        title: "Elohim",
        src: "music/Lynx - Elohim.mp3"
    },
    {
        title: "Need ya",
        src: "music/Realest Cram - Need Ya feat. YB Neet (Official Lyric Video).mp3"
    }
];

/* Shuffle order on every fresh page load */

function shufflePlaylist() {
    for (let i = playlist.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));

        [playlist[i], playlist[randomIndex]] =
            [playlist[randomIndex], playlist[i]];
    }
}

shufflePlaylist();

const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");
const musicStatus = document.getElementById("musicStatus");
const musicTitle = document.getElementById("musicTitle");
const volumeControl = document.getElementById("volumeControl");
const prevTrack = document.getElementById("prevTrack");
const nextTrack = document.getElementById("nextTrack");

let currentTrack = 0;

function loadTrack(index) {
    if (!bgMusic || !playlist.length) return;

    currentTrack = (index + playlist.length) % playlist.length;

    bgMusic.src = playlist[currentTrack].src;
    bgMusic.load();

    if (musicTitle) {
        musicTitle.textContent = playlist[currentTrack].title;
    }
}

function updatePlayerState(isPlaying) {
    if (musicIcon) {
        musicIcon.textContent = isPlaying ? "Ⅱ" : "▶";
    }

    if (musicStatus) {
        musicStatus.textContent = isPlaying
            ? "NOW PLAYING"
            : "MUSIC PAUSED";
    }

    if (musicToggle) {
        musicToggle.classList.toggle("playing", isPlaying);

        musicToggle.setAttribute(
            "aria-label",
            isPlaying ? "Pause music" : "Play music"
        );
    }
}

async function playMusic() {
    if (!bgMusic) return;

    try {
        await bgMusic.play();
        updatePlayerState(true);
    } catch (error) {
        updatePlayerState(false);

        if (musicStatus) {
            musicStatus.textContent = "PRESS PLAY TO START";
        }

        console.info(
            "Autoplay may be blocked by the browser. Visitor can press Play."
        );
    }
}

function pauseMusic() {
    if (!bgMusic) return;

    bgMusic.pause();
    updatePlayerState(false);
}

function nextMusic() {
    if (!bgMusic) return;

    loadTrack(currentTrack + 1);
    playMusic();
}

function previousMusic() {
    if (!bgMusic) return;

    loadTrack(currentTrack - 1);
    playMusic();
}

if (musicToggle && bgMusic) {
    musicToggle.addEventListener("click", () => {
        if (bgMusic.paused) {
            playMusic();
        } else {
            pauseMusic();
        }
    });
}

if (nextTrack) {
    nextTrack.addEventListener("click", nextMusic);
}

if (prevTrack) {
    prevTrack.addEventListener("click", previousMusic);
}

if (bgMusic && volumeControl) {
    bgMusic.volume = Number(volumeControl.value) / 100;

    volumeControl.addEventListener("input", () => {
        bgMusic.volume = Number(volumeControl.value) / 100;
    });
}

if (bgMusic) {
    bgMusic.addEventListener("ended", nextMusic);

    bgMusic.addEventListener("play", () => {
        updatePlayerState(true);
    });

    bgMusic.addEventListener("pause", () => {
        updatePlayerState(false);
    });

    bgMusic.addEventListener("error", () => {
        if (musicStatus) {
            musicStatus.textContent = "TRACK NOT FOUND";
        }
    });

    loadTrack(0);
}

/* =====================================
   VALOR AUTOPLAY
===================================== */

// Attempt autoplay when the website loads.
// Browsers may block autoplay with sound.
window.addEventListener("load", () => {
    if (bgMusic) {
        playMusic();
    }
});

// If autoplay is blocked, start music on the
// visitor's first interaction outside the music player.

function startMusicOnFirstInteraction(event) {
    if (event.target?.closest?.(".music-player")) {
        return;
    }

    document.removeEventListener(
        "pointerdown",
        startMusicOnFirstInteraction
    );

    document.removeEventListener(
        "keydown",
        startMusicOnFirstInteraction
    );

    if (bgMusic && bgMusic.paused) {
        playMusic();
    }
}

document.addEventListener(
    "pointerdown",
    startMusicOnFirstInteraction
);

document.addEventListener(
    "keydown",
    startMusicOnFirstInteraction
);

/* =====================================
   VALOR CUSTOM RIGHT-CLICK MESSAGE
===================================== */

(() => {
    const popup = document.createElement("div");

    popup.id = "valorContextMenu";
    popup.className = "valor-context-menu";
    popup.setAttribute("role", "status");
    popup.setAttribute("aria-live", "polite");

    popup.innerHTML = `
        <span class="context-menu-mark">V</span>
        <span class="context-menu-message">
            THE EYE SEES WHAT YOU PLAN.
        </span>
    `;

    document.body.appendChild(popup);

    let hideTimer;

    document.addEventListener("contextmenu", (event) => {
        event.preventDefault();

        const margin = 12;

        popup.classList.add("show");

        const popupWidth = popup.offsetWidth;
        const popupHeight = popup.offsetHeight;

        let x = event.clientX;
        let y = event.clientY;

        x = Math.max(
            margin,
            Math.min(x, window.innerWidth - popupWidth - margin)
        );

        y = Math.max(
            margin,
            Math.min(y, window.innerHeight - popupHeight - margin)
        );

        popup.style.left = `${x}px`;
        popup.style.top = `${y}px`;

        clearTimeout(hideTimer);

        hideTimer = setTimeout(() => {
            popup.classList.remove("show");
        }, 2200);
    });

    document.addEventListener("click", () => {
        popup.classList.remove("show");
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            popup.classList.remove("show");
        }
    });

    window.addEventListener(
        "scroll",
        () => {
            popup.classList.remove("show");
        },
        { passive: true }
    );
})();

/* =====================================
   VALOR — DARK WINTER ATMOSPHERE
===================================== */

(() => {
    const canvas = document.getElementById("winterCanvas");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width = 0;
    let height = 0;
    let flakes = [];
    let frame = null;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const mouse = {
        x: -1000,
        y: -1000
    };

    function createFlakes() {
        const count = window.innerWidth < 600 ? 45 : 100;

        flakes = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 2.4 + 0.5,
            speed: Math.random() * 0.8 + 0.3,
            drift: Math.random() * 0.5 - 0.25,
            opacity: Math.random() * 0.55 + 0.2,
            phase: Math.random() * Math.PI * 2,
            gold: Math.random() > 0.93
        }));
    }

    function resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        createFlakes();
    }

    function drawFlake(flake, time) {
        const sway = Math.sin(
            time * 0.0005 + flake.phase
        );

        flake.x += flake.drift + sway * 0.25;
        flake.y += flake.speed;

        const dx = flake.x - mouse.x;
        const dy = flake.y - mouse.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 85 && distance > 0) {
            flake.x += (dx / distance) * 0.4;
        }

        if (flake.y > height + 10) {
            flake.y = -10;
            flake.x = Math.random() * width;
        }

        if (flake.x > width + 10) {
            flake.x = -10;
        }

        if (flake.x < -10) {
            flake.x = width + 10;
        }

        ctx.beginPath();

        ctx.arc(
            flake.x,
            flake.y,
            flake.size,
            0,
            Math.PI * 2
        );

        if (flake.gold) {
            ctx.fillStyle = `rgba(197,164,106,${flake.opacity})`;
            ctx.shadowColor = "rgba(197,164,106,.6)";
            ctx.shadowBlur = 8;
        } else {
            ctx.fillStyle = `rgba(220,229,239,${flake.opacity})`;
            ctx.shadowColor = "rgba(220,229,239,.45)";
            ctx.shadowBlur = 5;
        }

        ctx.fill();
        ctx.shadowBlur = 0;
    }

    function animate(time) {
        ctx.clearRect(0, 0, width, height);

        flakes.forEach(flake => {
            drawFlake(flake, time);
        });

        frame = requestAnimationFrame(animate);
    }

    function startAnimation() {
        if (
            reducedMotion.matches ||
            document.hidden ||
            frame !== null
        ) {
            return;
        }

        frame = requestAnimationFrame(animate);
    }

    function stopAnimation() {
        if (frame !== null) {
            cancelAnimationFrame(frame);
            frame = null;
        }
    }

    window.addEventListener("resize", resizeCanvas);

    window.addEventListener("mousemove", event => {
        mouse.x = event.clientX;
        mouse.y = event.clientY;
    }, { passive: true });

    window.addEventListener("mouseout", event => {
        if (!event.relatedTarget) {
            mouse.x = -1000;
            mouse.y = -1000;
        }
    });

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            stopAnimation();
        } else {
            startAnimation();
        }
    });

    reducedMotion.addEventListener("change", () => {
        if (reducedMotion.matches) {
            stopAnimation();
            ctx.clearRect(0, 0, width, height);
        } else {
            startAnimation();
        }
    });

    resizeCanvas();
    startAnimation();
})();
