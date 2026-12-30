/* =========================================================
   2027 OFFICIAL NAKATH CONFIGURATION (UTC+05:30 / SLST)
   ========================================================= */
const NAKATH_CONFIG = {
    year: 2027,
    // Official Dawn of the New Year: April 14, 2027 at 15:29:00 (UTC+05:30)
    newYearTarget: new Date("2027-04-14T15:29:00+05:30").getTime(),
    newYearNote: "2027 අප්‍රේල් 14 බදාදා ප.ව. 03.29 (ශ්‍රී ලංකා වේලාව / UTC+05:30)",
    // Official Punya Kalaya: April 14, 2027 from 09:05 to 21:53 (UTC+05:30)
    punyaKalaya: {
        enabled: true,
        start: new Date("2027-04-14T09:05:00+05:30").getTime(),
        end: new Date("2027-04-14T21:53:00+05:30").getTime()
    }
};

/*
   Official 2027 Sri Lanka Nakath Schedule.
   Each item renders a card in the Nakath section and powers the countdown,
   active-card glow, compass direction, and Google Calendar reminders.
*/
const NAKATH_ITEMS = [
    {
        id: "card-0",
        icon: "fa-solid fa-moon",
        title: "නව සඳ බැලීම",
        countdownLabel: null,
        confirmed: true,
        details: [
            { icon: "fa-regular fa-calendar-days", label: "චන්ද්‍ර වර්ෂය", value: "2027 අප්‍රේල් 09 සිකුරාදා" },
            { icon: "fa-regular fa-calendar-days", label: "සූර්ය වර්ෂය", value: "2027 මැයි 07 සිකුරාදා" }
        ],
        isoStart: null,
        isoEnd: null,
        direction: null,
        deg: null
    },
    {
        id: "card-1",
        icon: "fa-solid fa-droplet",
        title: "පරණ අවුරුද්ද සඳහා ස්නානය",
        countdownLabel: null,
        confirmed: true,
        details: [
            { icon: "fa-regular fa-calendar-days", label: null, value: "2027 අප්‍රේල් 12 සඳුදා" },
            { icon: "fa-solid fa-leaf", label: "විස්තරය", value: "දිවුල්පත් යුෂ මිශ්‍ර නානු ගා ස්නානය" }
        ],
        isoStart: null,
        isoEnd: null,
        direction: null,
        deg: null
    },
    {
        id: "card-2",
        icon: "fa-solid fa-hands-praying",
        title: "පුණ්‍ය කාලය",
        countdownLabel: null, // Tracked by the top Punya Kalaya status banner
        confirmed: true,
        details: [
            { icon: "fa-regular fa-calendar-days", label: null, value: "2027 අප්‍රේල් 14 බදාදා" },
            { icon: "fa-regular fa-clock", label: "වෙලාව", value: "පෙ.ව. 09.05 සිට ප.ව. 09.53 දක්වා", highlight: true }
        ],
        isoStart: "2027-04-14T09:05:00+05:30",
        isoEnd: "2027-04-14T21:53:00+05:30",
        reminderTitle: "පුණ්‍ය කාලය",
        direction: null,
        deg: null
    },
    {
        id: "card-3",
        icon: "fa-solid fa-sun",
        title: "අලුත් අවුරුදු උදාව",
        countdownLabel: "2027 අලුත් අවුරුදු උදාවට",
        confirmed: true,
        details: [
            { icon: "fa-regular fa-calendar-days", label: null, value: "2027 අප්‍රේල් 14 බදාදා" },
            { icon: "fa-regular fa-clock", label: "වෙලාව", value: "ප.ව. 03.29 ට", highlight: true }
        ],
        isoStart: "2027-04-14T15:29:00+05:30",
        isoEnd: null,
        reminderTitle: "අලුත් අවුරුදු උදාව",
        direction: null,
        deg: null
    },
    {
        id: "card-4",
        icon: "fa-solid fa-utensils",
        title: "ආහාර පිසීම",
        countdownLabel: "ආහාර පිසීමේ නැකතට",
        confirmed: true,
        details: [
            { icon: "fa-regular fa-calendar-days", label: null, value: "2027 අප්‍රේල් 14 බදාදා" },
            { icon: "fa-regular fa-clock", label: "වෙලාව", value: "ප.ව. 06.18 ට", highlight: true },
            { icon: "fa-solid fa-shirt", label: "වර්ණය", value: "කොළ (Green)" },
            { icon: "fa-regular fa-compass", label: "දිශාව", value: "උතුර (North)" },
            { icon: "fa-solid fa-bowl-rice", label: "විස්තරය", value: "මුං මිශ්‍ර කිරිබතක් හා කැවිලි පිළියෙළ කිරීම" }
        ],
        isoStart: "2027-04-14T18:18:00+05:30",
        isoEnd: null,
        reminderTitle: "ආහාර පිසීම",
        direction: "උතුර (North)",
        deg: 0
    },
    {
        id: "card-5",
        icon: "fa-solid fa-handshake",
        title: "වැඩ ඇල්ලීම, ගනුදෙනු කිරීම හා ආහාර අනුභවය",
        countdownLabel: "වැඩ ඇල්ලීමේ නැකතට",
        confirmed: true,
        details: [
            { icon: "fa-regular fa-calendar-days", label: null, value: "2027 අප්‍රේල් 14 බදාදා" },
            { icon: "fa-regular fa-clock", label: "වෙලාව", value: "ප.ව. 08.18 ට", highlight: true },
            { icon: "fa-solid fa-shirt", label: "වර්ණය", value: "කොළ (Green)" },
            { icon: "fa-regular fa-compass", label: "දිශාව", value: "උතුර (North)" }
        ],
        isoStart: "2027-04-14T20:18:00+05:30",
        isoEnd: null,
        reminderTitle: "වැඩ ඇල්ලීම, ගනුදෙනු කිරීම හා ආහාර අනුභවය",
        direction: "උතුර (North)",
        deg: 0
    },
    {
        id: "card-6",
        icon: "fa-solid fa-spa",
        title: "හිසතෙල් ගෑම",
        countdownLabel: "හිසතෙල් ගෑමේ නැකතට",
        confirmed: true,
        details: [
            { icon: "fa-regular fa-calendar-days", label: null, value: "2027 අප්‍රේල් 17 සෙනසුරාදා" },
            { icon: "fa-regular fa-clock", label: "වෙලාව", value: "පෙ.ව. 07.04 ට", highlight: true },
            { icon: "fa-solid fa-shirt", label: "වර්ණය", value: "නිල් (Blue)" },
            { icon: "fa-regular fa-compass", label: "දිශාව", value: "උතුර (North)" },
            { icon: "fa-solid fa-leaf", label: "විස්තරය", value: "හිසට නුග පත් ද පයට කරඳ පත් ද තබා නුග පත් යුෂ මිශ්‍ර නානු හා තෙල් ගා ස්නානය" }
        ],
        isoStart: "2027-04-17T07:04:00+05:30",
        isoEnd: null,
        reminderTitle: "හිසතෙල් ගෑම",
        direction: "උතුර (North)",
        deg: 0
    },
    {
        id: "card-7",
        icon: "fa-solid fa-briefcase",
        title: "රැකීරක්ෂා සඳහා පිටත්ව යෑම",
        countdownLabel: "රැකීරක්ෂා පිටත්ව යෑමට",
        confirmed: true,
        details: [
            { icon: "fa-regular fa-calendar-days", label: null, value: "2027 අප්‍රේල් 21 බදාදා" },
            { icon: "fa-regular fa-clock", label: "වෙලාව", value: "පෙ.ව. 06.15 ට", highlight: true },
            { icon: "fa-solid fa-shirt", label: "වර්ණය", value: "කොළ (Green)" },
            { icon: "fa-regular fa-compass", label: "දිශාව", value: "දකුණ (South)" },
            { icon: "fa-solid fa-bowl-rice", label: "විස්තරය", value: "මුංඇට මිශ්‍ර කිරිබතක් අනුභව කර පිටත්ව යෑම" }
        ],
        isoStart: "2027-04-21T06:15:00+05:30",
        isoEnd: null,
        reminderTitle: "රැකීරක්ෂා සඳහා පිටත්ව යෑම",
        direction: "දකුණ (South)",
        deg: 180
    },
    {
        id: "card-8",
        icon: "fa-solid fa-seedling",
        title: "පැළ සිටුවීම",
        countdownLabel: "පැළ සිටුවීමේ නැකතට",
        confirmed: true,
        details: [
            { icon: "fa-regular fa-calendar-days", label: null, value: "2027 අප්‍රේල් 22 බ්‍රහස්පතින්දා" },
            { icon: "fa-regular fa-clock", label: "වෙලාව", value: "පෙ.ව. 11.38 ට", highlight: true },
            { icon: "fa-solid fa-shirt", label: "වර්ණය", value: "කහ / රන්වන් (Yellow / Gold)" },
            { icon: "fa-regular fa-compass", label: "දිශාව", value: "උතුර (North)" }
        ],
        isoStart: "2027-04-22T11:38:00+05:30",
        isoEnd: null,
        reminderTitle: "පැළ සිටුවීම",
        direction: "උතුර (North)",
        deg: 0
    }
];

/* =========================================================
   PRELOADER
   ========================================================= */
window.addEventListener('load', () => {
    setTimeout(() => {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
        }
    }, 800);
});

/* =========================================================
   RENDER NAKATH CARDS FROM CONFIG
   ========================================================= */
function renderNakathCards() {
    const grid = document.getElementById('nakath-grid');
    if (!grid) return;

    grid.innerHTML = '';

    NAKATH_ITEMS.forEach((item, index) => {
        const card = document.createElement('article');
        card.className = 'nakath-card';
        card.id = item.id;
        card.style.animationDelay = `${0.15 + (index * 0.1)}s`;

        const statusBadge = item.confirmed
            ? ''
            : '<span class="placeholder-badge">වෙලාව යාවත්කාලීන කිරීමට</span>';

        const detailsHtml = item.details.map(detail => {
            const labelHtml = detail.label ? `${detail.label}: ` : '';
            const valueHtml = detail.highlight
                ? `<span class="highlight-time${item.confirmed ? '' : ' is-placeholder'}">${detail.value}</span>`
                : `<span>${detail.value}</span>`;
            return `<p><i class="${detail.icon}"></i> ${labelHtml}${valueHtml}</p>`;
        }).join('');

        let reminderHtml = '';
        if (item.reminderTitle) {
            if (item.confirmed && item.isoStart) {
                const endArg = item.isoEnd ? `'${item.isoEnd}'` : 'null';
                reminderHtml = `
                    <div class="card-actions">
                        <a href="#" class="cal-btn" onclick="addReminder('${item.reminderTitle}', '${item.isoStart}', ${endArg}); return false;">
                            <i class="fa-regular fa-calendar-plus"></i> Reminder දාන්න
                        </a>
                    </div>`;
            } else {
                reminderHtml = `
                    <div class="card-actions">
                        <span class="cal-btn disabled" aria-disabled="true">
                            <i class="fa-regular fa-clock"></i> වෙලාව ප්‍රකාශයට පත් වූ පසු
                        </span>
                    </div>`;
            }
        }

        card.innerHTML = `
            ${statusBadge}
            <div class="icon-box"><i class="${item.icon}"></i></div>
            <h3>${item.title}</h3>
            <div class="details">${detailsHtml}</div>
            ${reminderHtml}
        `;

        grid.appendChild(card);
        card.classList.add('show');
    });
}

/* =========================================================
   SHARE & REMINDERS
   ========================================================= */
function shareSite() {
    const userName = document.getElementById("userNameInput").value.trim();
    const shareUrl = window.location.href.split('?')[0];
    const year = NAKATH_CONFIG.year;

    const shareText = userName
        ? `🌸 *${year} සුබ අලුත් අවුරුද්දක් වේවා!* 🌸\n\n✨ *UdaraX* සහ *${userName}* වෙතින් ඔබටත් ඔබගේ පවුලේ සැමටත්,\nසාමය, සතුට, නිරෝගීකම පිරි සෞභාග්‍යමත් නව වසරකට උණුසුම් සුබ පැතුම්! 🎊\n\n⏳ සියලුම අවුරුදු නැකැත් චාරිත්‍ර සහ වෙලාවන් නිවැරදිව එකම තැනකින් බලන්න:\n👉 ${shareUrl}`
        : `🌸 *${year} සුබ අලුත් අවුරුද්දක් වේවා!* 🌸\n\n✨ *UdaraX* වෙතින් ඔබටත් ඔබගේ පවුලේ සැමටත්,\nසාමය, සතුට, නිරෝගීකම පිරි සෞභාග්‍යමත් නව වසරකට උණුසුම් සුබ පැතුම්! 🎊\n\n⏳ සියලුම අවුරුදු නැකැත් චාරිත්‍ර සහ වෙලාවන් නිවැරදිව එකම තැනකින් බලන්න:\n👉 ${shareUrl}`;

    if (navigator.share) {
        navigator.share({ title: `${year} අවුරුදු නැකැත් - UdaraX`, text: shareText }).catch(console.error);
    } else {
        window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`);
    }
}

function addReminder(title, isoStart, isoEnd) {
    const start = new Date(isoStart);
    const end = isoEnd ? new Date(isoEnd) : new Date(start.getTime() + 30 * 60000);
    const formatStr = (d) => d.toISOString().replace(/-|:|\.\d+/g, '');
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title + " (නැකත)")}&dates=${formatStr(start)}/${formatStr(end)}&details=${encodeURIComponent("UdaraX වෙතින් " + NAKATH_CONFIG.year + " අලුත් අවුරුදු නැකත් සිහිකැඳවීම.")}`;
    window.open(url, '_blank');
}

/* =========================================================
   FESTIVE VISUAL EFFECTS
   ========================================================= */
const sweetSVGs = [
    "data:image/svg+xml;utf8," + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <linearGradient id="kokisGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#F59E0B" />
          <stop offset="100%" stop-color="#B45309" />
        </linearGradient>
        <filter id="shadow"><feDropShadow dx="1" dy="2" stdDeviation="2" flood-opacity="0.5"/></filter>
      </defs>
      <g filter="url(#shadow)">
        <circle cx="50" cy="50" r="35" fill="none" stroke="url(#kokisGrad)" stroke-width="12"/>
        <circle cx="50" cy="50" r="10" fill="none" stroke="url(#kokisGrad)" stroke-width="10"/>
        <g stroke="url(#kokisGrad)" stroke-width="10" stroke-linecap="round">
          <line x1="50" y1="15" x2="50" y2="40"/>
          <line x1="50" y1="60" x2="50" y2="85"/>
          <line x1="15" y1="50" x2="40" y2="50"/>
          <line x1="60" y1="50" x2="85" y2="50"/>
          <line x1="25.2" y1="25.2" x2="42.9" y2="42.9"/>
          <line x1="74.7" y1="74.7" x2="57.1" y2="57.1"/>
          <line x1="25.2" y1="74.7" x2="42.9" y2="57.1"/>
          <line x1="74.7" y1="25.2" x2="57.1" y2="42.9"/>
        </g>
      </g>
    </svg>`),

    "data:image/svg+xml;utf8," + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <radialGradient id="kavumBase" cx="50%" cy="60%" r="50%">
          <stop offset="0%" stop-color="#D97706" />
          <stop offset="70%" stop-color="#92400E" />
          <stop offset="100%" stop-color="#78350F" />
        </radialGradient>
        <radialGradient id="kavumKnot" cx="50%" cy="30%" r="40%">
          <stop offset="0%" stop-color="#F59E0B" />
          <stop offset="80%" stop-color="#B45309" />
          <stop offset="100%" stop-color="#78350F" />
        </radialGradient>
        <filter id="shadow2"><feDropShadow dx="2" dy="3" stdDeviation="2" flood-opacity="0.6"/></filter>
      </defs>
      <g filter="url(#shadow2)">
          <path d="M 15,65 C 15,95 85,95 85,65 C 85,45 65,40 50,40 C 35,40 15,45 15,65 Z" fill="url(#kavumBase)" />
          <path d="M 38,45 C 38,15 62,15 62,45 C 62,52 38,52 38,45 Z" fill="url(#kavumKnot)" />
          <circle cx="35" cy="70" r="3" fill="#78350F" opacity="0.6"/>
          <circle cx="65" cy="65" r="2" fill="#78350F" opacity="0.5"/>
          <circle cx="50" cy="80" r="2.5" fill="#78350F" opacity="0.4"/>
          <circle cx="48" cy="28" r="1.5" fill="#78350F" opacity="0.7"/>
      </g>
    </svg>`),

    "data:image/svg+xml;utf8," + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs><filter id="shadow3"><feDropShadow dx="0" dy="4" stdDeviation="3" flood-opacity="0.4"/></filter></defs>
      <g filter="url(#shadow3)">
          <polygon points="50,20 85,45 50,70 15,45" fill="#FFFFFF" stroke="#F3F4F6" stroke-width="2"/>
          <polygon points="15,45 50,70 50,90 15,65" fill="#E5E7EB"/>
          <polygon points="50,70 85,45 85,65 50,90" fill="#D1D5DB"/>
          <path d="M 40,35 L 45,35 M 60,45 L 65,45 M 50,55 L 53,58 M 30,45 L 35,47" stroke="#D1D5DB" stroke-width="2" stroke-linecap="round"/>
      </g>
    </svg>`)
];

function createFallingSweet() {
    const sweet = document.createElement('img');
    sweet.src = sweetSVGs[Math.floor(Math.random() * sweetSVGs.length)];
    sweet.classList.add('sweet');
    sweet.alt = '';
    sweet.setAttribute('aria-hidden', 'true');
    const size = Math.random() * 18 + 22;
    sweet.style.width = size + 'px';
    sweet.style.height = 'auto';
    sweet.style.left = Math.random() * 94 + 'vw';
    sweet.style.animationDuration = (Math.random() * 4 + 4) + 's';
    document.body.appendChild(sweet);
    setTimeout(() => sweet.remove(), 8500);
}
setInterval(createFallingSweet, 1800);

const particlesContainer = document.getElementById('particles');
if (particlesContainer) {
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.animationDuration = (Math.random() * 5 + 8) + 's';
        particlesContainer.appendChild(particle);
    }
}

/* =========================================================
   BACKGROUND MUSIC
   ========================================================= */
const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
let isPlaying = false;

window.addEventListener('click', () => {
    if (localStorage.getItem("avuruduMusic") === "true" && bgMusic && bgMusic.paused) {
        bgMusic.play().then(() => {
            isPlaying = true;
            musicBtn.classList.add("playing");
            musicBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        }).catch(() => {});
    }
}, { once: true });

function toggleMusic() {
    if (!bgMusic || !musicBtn) return;

    if (isPlaying) {
        bgMusic.pause();
        musicBtn.classList.remove("playing");
        musicBtn.innerHTML = '<i class="fa-solid fa-music"></i>';
        localStorage.setItem("avuruduMusic", "false");
        isPlaying = false;
    } else {
        bgMusic.play()
            .then(() => {
                musicBtn.classList.add("playing");
                musicBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
                localStorage.setItem("avuruduMusic", "true");
                isPlaying = true;
            })
            .catch(() => {
                alert("මියුසික් ප්ලේ වෙන්න raban.mp3 ෆයිල් එක තියෙන්න ඕනේ!");
            });
    }
}

/* =========================================================
   COUNTDOWN TIMER & PUNYA KALAYA
   ========================================================= */
let hasFiredConfetti = false;

function getCountdownTarget(now) {
    const confirmedUpcoming = NAKATH_ITEMS
        .filter(item => item.confirmed && item.isoStart && item.countdownLabel)
        .map(item => ({
            id: item.id,
            title: item.countdownLabel + " තව...",
            time: new Date(item.isoStart).getTime(),
            dir: item.direction,
            deg: item.deg,
            isDawn: item.id === "card-3"
        }))
        .filter(entry => entry.time > now)
        .sort((a, b) => a.time - b.time);

    if (confirmedUpcoming.length > 0) {
        return confirmedUpcoming[0];
    }

    if (NAKATH_CONFIG.newYearTarget > now) {
        return {
            id: "card-3",
            title: `${NAKATH_CONFIG.year} අලුත් අවුරුදු උදාවට තව...`,
            time: NAKATH_CONFIG.newYearTarget,
            dir: null,
            deg: null,
            isDawn: true
        };
    }

    return null;
}

function updateTimer() {
    const now = new Date().getTime();

    // Dynamic Greeting
    const greetingEl = document.getElementById("dynamic-greeting");
    if (greetingEl) {
        if (now < NAKATH_CONFIG.newYearTarget) {
            greetingEl.innerHTML = '<b>UdaraX</b> වෙතින් ඔබට සුබ පරණ අවුරුද්දක් වේවා! <i class="fa-solid fa-hands-praying"></i>';
        } else {
            greetingEl.innerHTML = '<b>UdaraX</b> වෙතින් ඔබට සෞභාග්‍යය පිරි සුබ අලුත් අවුරුද්දක් වේවා! <i class="fa-solid fa-hands-praying"></i>';
        }
    }

    // Punya Kalaya Status Bar
    const statusBar = document.getElementById("punya-status");
    if (statusBar) {
        const { enabled, start, end } = NAKATH_CONFIG.punyaKalaya;
        statusBar.style.display = (enabled && now >= start && now <= end) ? "block" : "none";
    }

    const nextTarget = getCountdownTarget(now);
    const titleEl = document.getElementById("next-nakatha-title");
    const timerEl = document.getElementById("timer");
    const noteEl = document.getElementById("countdown-note");
    const compassEl = document.getElementById("compass-container");

    document.querySelectorAll('.nakath-card').forEach(card => card.classList.remove('active-glow'));

    if (nextTarget) {
        const activeCard = document.getElementById(nextTarget.id);
        if (activeCard) activeCard.classList.add('active-glow');

        if (titleEl) titleEl.innerText = nextTarget.title;
        if (timerEl) timerEl.style.display = "flex";

        if (noteEl) {
            noteEl.style.display = nextTarget.isDawn ? "block" : "none";
            noteEl.innerText = NAKATH_CONFIG.newYearNote;
        }

        const distance = nextTarget.time - now;
        document.getElementById("days").innerText = String(Math.floor(distance / (1000 * 60 * 60 * 24))).padStart(2, '0');
        document.getElementById("hours").innerText = String(Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0');
        document.getElementById("minutes").innerText = String(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0');
        document.getElementById("seconds").innerText = String(Math.floor((distance % (1000 * 60)) / 1000)).padStart(2, '0');

        if (compassEl) {
            if (nextTarget.dir && nextTarget.deg !== null) {
                compassEl.style.display = "flex";
                document.getElementById("direction-name").innerText = nextTarget.dir;
                document.getElementById("compass-ui").style.transform = `rotate(${nextTarget.deg}deg)`;
            } else {
                compassEl.style.display = "none";
            }
        }

        if (distance <= 1000 && distance > 0 && !hasFiredConfetti) {
            fireConfetti();
            hasFiredConfetti = true;
            setTimeout(() => { hasFiredConfetti = false; }, 5000);
        }
    } else {
        if (titleEl) titleEl.innerText = `සියලුම නැකැත් අවසන්. ${NAKATH_CONFIG.year} සුබ අලුත් අවුරුද්දක් වේවා!`;
        if (timerEl) timerEl.style.display = "none";
        if (noteEl) noteEl.style.display = "none";
        if (compassEl) compassEl.style.display = "none";
    }
}

function fireConfetti() {
    if (typeof confetti !== 'function') return;
    const duration = 3 * 1000;
    const end = Date.now() + duration;
    (function frame() {
        confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#FFD700', '#600000', '#FFA500'] });
        confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#FFD700', '#600000', '#FFA500'] });
        if (Date.now() < end) requestAnimationFrame(frame);
    }());
}

renderNakathCards();
updateTimer();
setInterval(updateTimer, 1000);
