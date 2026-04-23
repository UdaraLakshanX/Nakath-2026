window.addEventListener('load', () => {
            setTimeout(() => {
                const preloader = document.getElementById('preloader');
                preloader.style.opacity = '0';
                preloader.style.visibility = 'hidden';
            }, 1000);
        });

        function shareSite() {
            let userName = document.getElementById("userNameInput").value.trim();
            let shareUrl = window.location.href.split('?')[0]; 
            
            let shareText = userName ? 
                `🌸 *2026 සුබ අලුත් අවුරුද්දක් වේවා!* 🌸\n\n✨ *UdaraX* සහ *${userName}* වෙතින් ඔබටත් ඔබගේ පවුලේ සැමටත්,\nසාමය, සතුට, නිරෝගීකම පිරි සෞභාග්‍යමත් නව වසරකට උණුසුම් සුබ පැතුම්! 🎊\n\n⏳ සියලුම අවුරුදු නැකැත් චාරිත්‍ර සහ වෙලාවන් නිවැරදිව එකම තැනකින් බලන්න:\n👉 ${shareUrl}` : 
                `🌸 *2026 සුබ අලුත් අවුරුද්දක් වේවා!* 🌸\n\n✨ *UdaraX* වෙතින් ඔබටත් ඔබගේ පවුලේ සැමටත්,\nසාමය, සතුට, නිරෝගීකම පිරි සෞභාග්‍යමත් නව වසරකට උණුසුම් සුබ පැතුම්! 🎊\n\n⏳ සියලුම අවුරුදු නැකැත් චාරිත්‍ර සහ වෙලාවන් නිවැරදිව එකම තැනකින් බලන්න:\n👉 ${shareUrl}`;

            if (navigator.share) {
                navigator.share({ title: '2026 අවුරුදු නැකැත් - UdaraX', text: shareText }).catch(console.error);
            } else {
                window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`);
            }
        }

        function addReminder(title, year, month, day, h, m) {
            let start = new Date(Date.UTC(year, month-1, day, h - 5, m - 30));
            let end = new Date(start.getTime() + 30*60000); 
            let formatStr = (d) => d.toISOString().replace(/-|:|\.\d+/g, '');
            let url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title + " (නැකත)")}&dates=${formatStr(start)}/${formatStr(end)}&details=${encodeURIComponent("UdaraX වෙතින් අලුත් අවුරුදු නැකත් සිහිකැඳවීම.")}`;
            window.open(url, '_blank');
        }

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
            const size = Math.random() * 20 + 25; 
            sweet.style.width = size + 'px';
            sweet.style.height = 'auto';
            sweet.style.left = Math.random() * 100 + 'vw';
            sweet.style.animationDuration = (Math.random() * 4 + 4) + 's';
            document.body.appendChild(sweet);
            setTimeout(() => sweet.remove(), 8000);
        }
        setInterval(createFallingSweet, 1500);

        const particlesContainer = document.getElementById('particles');
        for(let i = 0; i < 35; i++) {
            let particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + 'vw';
            particle.style.animationDelay = Math.random() * 10 + 's';
            particle.style.animationDuration = (Math.random() * 5 + 8) + 's';
            particlesContainer.appendChild(particle);
        }

        const cards = document.querySelectorAll('.nakath-card');
        cards.forEach((card, index) => {
            card.style.animationDelay = `${0.6 + (index * 0.2)}s`;
            card.classList.add('show');
        });

        const bgMusic = document.getElementById("bgMusic");
        const musicBtn = document.getElementById("musicBtn");
        let isPlaying = localStorage.getItem("avuruduMusic") === "true";

        window.addEventListener('click', () => {
            if(localStorage.getItem("avuruduMusic") === "true" && bgMusic.paused) {
                bgMusic.play(); musicBtn.classList.add("playing"); musicBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
            }
        }, {once:true});

        function toggleMusic() {
            if (isPlaying) {
                bgMusic.pause(); musicBtn.classList.remove("playing"); musicBtn.innerHTML = '<i class="fa-solid fa-music"></i>';
                localStorage.setItem("avuruduMusic", "false");
            } else {
                bgMusic.play().catch(() => alert("මියුසික් ප්ලේ වෙන්න raban.mp3 ෆයිල් එක තියෙන්න ඕනේ බෝසා!"));
                musicBtn.classList.add("playing"); musicBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
                localStorage.setItem("avuruduMusic", "true");
            }
            isPlaying = !isPlaying;
        }

        // New Year Dawn Time: April 14, 2026, 08:09:00 AM
        const newYearTime = new Date(2026, 3, 14, 8, 9, 0).getTime();

        const nakathTimes = [
            { id: "card-1", name: "අලුත් අවුරුදු උදාවට", time: newYearTime, dir: "නැගෙනහිර", deg: 90 },
            { id: "card-2", name: "ආහාර පිසීමේ නැකතට", time: new Date(2026, 3, 14, 8, 35, 0).getTime(), dir: "නැගෙනහිර", deg: 90 },
            { id: "card-3", name: "වැඩ ඇල්ලීමේ නැකතට", time: new Date(2026, 3, 14, 9, 42, 0).getTime(), dir: "නැගෙනහිර", deg: 90 },
            { id: "card-4", name: "හිසතෙල් ගෑමේ නැකතට", time: new Date(2026, 3, 15, 7, 16, 0).getTime(), dir: "දකුණ", deg: 180 },
            { id: "card-5", name: "රැකී රක්ෂා පිටත්ව යෑමට", time: new Date(2026, 3, 17, 6, 28, 0).getTime(), dir: "උතුර", deg: 0 }
        ];

        const punyaStart = new Date(2026, 3, 14, 1, 45, 0).getTime();
        const punyaEnd = new Date(2026, 3, 14, 14, 33, 0).getTime();
        let hasFiredConfetti = false;

        function updateTimer() {
            const now = new Date().getTime();
            
            // --- DYNAMIC GREETING LOGIC ---
            const greetingEl = document.getElementById("dynamic-greeting");
            if (now < newYearTime) {
                greetingEl.innerHTML = '<b>UdaraX</b> වෙතින් ඔබට සුබ පරණ අවුරුද්දක් වේවා! <i class="fa-solid fa-hands-praying"></i>';
            } else {
                greetingEl.innerHTML = '<b>UdaraX</b> වෙතින් ඔබට සෞභාග්‍යය පිරි සුබ අලුත් අවුරුද්දක් වේවා! <i class="fa-solid fa-hands-praying"></i>';
            }
            
            // Punya Kalaya
            const statusBar = document.getElementById("punya-status");
            if (now >= punyaStart && now <= punyaEnd) statusBar.style.display = "block";
            else statusBar.style.display = "none";

            let nextNakatha = nakathTimes.find(nakath => nakath.time > now);

            document.querySelectorAll('.nakath-card').forEach(card => card.classList.remove('active-glow'));

            if (nextNakatha) {
                document.getElementById(nextNakatha.id).classList.add('active-glow');

                document.getElementById("next-nakatha-title").innerText = nextNakatha.name + " තව...";
                let distance = nextNakatha.time - now;

                document.getElementById("days").innerText = String(Math.floor(distance / (1000 * 60 * 60 * 24))).padStart(2, '0');
                document.getElementById("hours").innerText = String(Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0');
                document.getElementById("minutes").innerText = String(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0');
                document.getElementById("seconds").innerText = String(Math.floor((distance % (1000 * 60)) / 1000)).padStart(2, '0');

                document.getElementById("compass-container").style.display = "flex";
                document.getElementById("direction-name").innerText = nextNakatha.dir;
                document.getElementById("compass-ui").style.transform = `rotate(${nextNakatha.deg}deg)`;

                if (distance <= 1000 && distance > 0 && !hasFiredConfetti) {
                    fireConfetti();
                    hasFiredConfetti = true; 
                    setTimeout(() => { hasFiredConfetti = false; }, 5000);
                }
            } else {
                document.getElementById("next-nakatha-title").innerText = "සියලුම නැකැත් අවසන්. සුබ අලුත් අවුරුද්දක් වේවා!";
                document.querySelector(".timer").style.display = "none";
                document.getElementById("compass-container").style.display = "none";
            }
        }
        setInterval(updateTimer, 1000);
        updateTimer();

        function fireConfetti() {
            var duration = 3 * 1000; var end = Date.now() + duration;
            (function frame() {
                confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#FFD700', '#600000', '#FFA500'] });
                confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#FFD700', '#600000', '#FFA500'] });
                if (Date.now() < end) requestAnimationFrame(frame);
            }());
        }