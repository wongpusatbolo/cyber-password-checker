document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const passwordInput = document.getElementById('password-input');
    const togglePasswordBtn = document.getElementById('toggle-password');
    const scoreText = document.getElementById('score-text');
    const categoryBadge = document.getElementById('category-badge');
    const progressBar = document.getElementById('progress-bar');
    const charCount = document.getElementById('char-count');
    const crackTimeText = document.getElementById('crack-time-text');
    const recommendationList = document.getElementById('recommendation-list');

    // Requirements icons
    const reqLength = document.getElementById('req-length');
    const reqUpper = document.getElementById('req-upper');
    const reqLower = document.getElementById('req-lower');
    const reqNumber = document.getElementById('req-number');
    const reqSymbol = document.getElementById('req-symbol');
    const reqCommon = document.getElementById('req-common');

    // Generator
    const genLength = document.getElementById('gen-length');
    const genLengthVal = document.getElementById('gen-length-val');
    const genUpper = document.getElementById('gen-upper');
    const genLower = document.getElementById('gen-lower');
    const genNumber = document.getElementById('gen-number');
    const genSymbol = document.getElementById('gen-symbol');
    const btnGenerate = document.getElementById('btn-generate');
    const generatedPassword = document.getElementById('generated-password');
    const btnCopy = document.getElementById('btn-copy');
    const copyMsg = document.getElementById('copy-msg');

    // Dashboard & History
    const historyList = document.getElementById('history-list');
    const statTotal = document.getElementById('stat-total');
    const statWeak = document.getElementById('stat-weak');
    const statStrong = document.getElementById('stat-strong');
    const statAvg = document.getElementById('stat-avg');
    const btnExportJson = document.getElementById('btn-export-json');
    const btnExportTxt = document.getElementById('btn-export-txt');

    let passwordHistory = JSON.parse(localStorage.getItem('cyber_pwd_history')) || [];

    // Colors matched with CSS variables
    const colors = {
        'Very Weak': 'var(--very-weak)',
        'Weak': 'var(--weak)',
        'Medium': 'var(--medium)',
        'Strong': 'var(--strong)',
        'Very Strong': 'var(--very-strong)'
    };

    // Initialize UI
    updateDashboard();

    // Toggle show/hide password
    togglePasswordBtn.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        togglePasswordBtn.innerHTML = type === 'password' ? '<i class="fa-solid fa-eye"></i>' : '<i class="fa-solid fa-eye-slash"></i>';
    });

    // Real-time checking logic
    let typingTimer;
    passwordInput.addEventListener('input', (e) => {
        const pwd = e.target.value;
        charCount.innerText = pwd.length;
        
        clearTimeout(typingTimer);
        
        if (pwd.length === 0) {
            resetChecker();
            return;
        }

        const result = analyzePassword(pwd);
        updateUI(result);

        // Save to history automatically after user stops typing for 1s
        typingTimer = setTimeout(() => {
            saveToHistory(result, pwd);
        }, 1000);
    });

    function resetChecker() {
        scoreText.innerText = '0%';
        categoryBadge.innerText = 'None';
        categoryBadge.style.backgroundColor = 'var(--text-muted)';
        categoryBadge.style.color = '#000';
        progressBar.style.width = '0%';
        progressBar.style.backgroundColor = 'transparent';
        crackTimeText.innerText = 'Instantly';
        crackTimeText.style.color = 'var(--text-muted)';
        recommendationList.innerHTML = '<li><i class="fa-solid fa-info-circle"></i> Masukkan password untuk melihat rekomendasi.</li>';

        [reqLength, reqUpper, reqLower, reqNumber, reqSymbol].forEach(li => {
            li.style.borderLeftColor = 'transparent';
            li.querySelector('i').className = 'fa-solid fa-times text-danger';
        });
        
        // Reset common/pattern check
        reqCommon.innerHTML = '<i class="fa-solid fa-check text-success"></i> Lolos uji kamus & pola (zxcvbn)';
        reqCommon.style.borderLeftColor = 'transparent';
    }

    function analyzePassword(pwd) {
        // Gunakan ZXCVBN untuk perhitungan entropy & algoritma yang tidak mengada-ada
        const zxResult = zxcvbn(pwd);
        const scoreVal = zxResult.score; // 0 sampai 4
        const log10 = zxResult.guesses_log10;

        let percentage = 0;
        let category = '';

        // Mapping zxcvbn score ke percentage secara halus & presisi
        if (scoreVal === 0) {
            category = 'Very Weak';
            percentage = Math.min(20, Math.round((log10 / 3) * 20));
        } else if (scoreVal === 1) {
            category = 'Weak';
            percentage = Math.min(40, 20 + Math.round(((log10 - 3) / 3) * 20));
        } else if (scoreVal === 2) {
            category = 'Medium';
            percentage = Math.min(60, 40 + Math.round(((log10 - 6) / 2) * 20));
        } else if (scoreVal === 3) {
            category = 'Strong';
            percentage = Math.min(80, 60 + Math.round(((log10 - 8) / 2) * 20));
        } else if (scoreVal === 4) {
            category = 'Very Strong';
            percentage = Math.min(100, 80 + Math.round(((log10 - 10) / 4) * 20));
        }
        
        // Komposisi karakter untuk UI Checkmarks
        let hasUpper = /[A-Z]/.test(pwd);
        let hasLower = /[a-z]/.test(pwd);
        let hasNumber = /[0-9]/.test(pwd);
        let hasSymbol = /[^A-Za-z0-9]/.test(pwd);
        let isCommonOrPattern = zxResult.feedback.warning ? true : false; 

        // Ekstrak & Terjemahkan Rekomendasi zxcvbn
        let recommendations = [];
        if (zxResult.feedback.warning) recommendations.push(zxResult.feedback.warning);
        if (zxResult.feedback.suggestions) recommendations = recommendations.concat(zxResult.feedback.suggestions);

        // Terjemahkan output algoritma ke bahasa Indonesia
        const translatedRecs = recommendations.map(rec => {
            return rec
                .replace("Use a few words, avoid common phrases", "Gunakan beberapa kata acak, hindari frasa umum.")
                .replace("No need for symbols, digits, or uppercase letters", "Tidak perlu simbol/angka jika menggunakan passphrase (kalimat acak) yang panjang.")
                .replace("Add another word or two. Uncommon words are better.", "Tambahkan satu atau dua kata lain. Kata yang tidak umum lebih baik.")
                .replace("Straight rows of keys are easy to guess", "Pola urutan tombol keyboard sangat mudah ditebak.")
                .replace("Short keyboard patterns are easy to guess", "Pola keyboard pendek mudah ditebak.")
                .replace("Use a longer keyboard pattern with more turns", "Gunakan pola keyboard yang lebih panjang dan tidak beraturan.")
                .replace("Repeats like \"aaa\" are easy to guess", "Karakter berulang seperti 'aaa' sangat mudah ditebak hacker.")
                .replace("Repeats like \"abcabcabc\" are only slightly harder to guess than \"abc\"", "Pola berulang seperti 'abcabc' hampir sama mudahnya ditebak dengan 'abc'.")
                .replace("Avoid repeated words and characters", "Hindari kata atau karakter yang diulang-ulang.")
                .replace("Sequences like abc or 6543 are easy to guess", "Urutan karakter seperti 'abc' atau '6543' sangat rentan.")
                .replace("Avoid sequences", "Hindari urutan angka/huruf.")
                .replace("Recent years are easy to guess", "Tahun-tahun terakhir mudah ditebak.")
                .replace("Avoid recent years", "Hindari penggunaan angka tahun.")
                .replace("Avoid years that are associated with you", "Hindari tahun yang berkaitan dengan tanggal lahir/pribadi Anda.")
                .replace("Dates are often easy to guess", "Tanggal sangat mudah ditebak.")
                .replace("Avoid dates and years that are associated with you", "Hindari penggunaan tanggal atau tahun.")
                .replace("This is a top-10 common password", "PERINGATAN: Ini adalah password yang sangat pasaran (Top 10 Global).")
                .replace("This is a top-100 common password", "PERINGATAN: Ini adalah password yang pasaran (Top 100 Global).")
                .replace("This is a very common password", "PERINGATAN: Ini adalah password yang umum digunakan orang.")
                .replace("This is similar to a commonly used password", "Ini sangat mirip dengan password yang umum dipakai.")
                .replace("A word by itself is easy to guess", "Satu kata saja (dari kamus) sangat mudah ditebak brute-force.")
                .replace("Names and surnames by themselves are easy to guess", "Nama asli sangat mudah ditebak.")
                .replace("Common names and surnames are easy to guess", "Nama yang umum mudah ditebak.");
        });

        // Basic fallback suggestions jika score belum maksimal
        if (translatedRecs.length === 0 && scoreVal < 4) {
            if (pwd.length < 12) translatedRecs.push("Tambahkan lebih banyak karakter (disarankan minimum 12-16 untuk keamanan tingkat tinggi).");
        }

        // Estimasi waktu crack dari zxcvbn (Offline slow hashing 1e4/sec - typical bcrypt)
        let crackTime = zxResult.crack_times_display.offline_slow_hashing_1e4_per_second;
        
        crackTime = crackTime
            .replace("centuries", "Abad")
            .replace("century", "Abad")
            .replace("years", "Tahun")
            .replace("year", "Tahun")
            .replace("months", "Bulan")
            .replace("month", "Bulan")
            .replace("days", "Hari")
            .replace("day", "Hari")
            .replace("hours", "Jam")
            .replace("hour", "Jam")
            .replace("minutes", "Menit")
            .replace("minute", "Menit")
            .replace("seconds", "Detik")
            .replace("second", "Detik")
            .replace("instantly", "Seketika (Sangat Rentan)");

        return {
            score: percentage,
            category,
            recommendations: translatedRecs,
            crackTime: crackTime,
            hasUpper,
            hasLower,
            hasNumber,
            hasSymbol,
            isCommonOrPattern, 
            length: pwd.length
        };
    }

    function setIconState(liElement, isValid) {
        const icon = liElement.querySelector('i');
        if (isValid) {
            icon.className = 'fa-solid fa-check text-success';
            liElement.style.borderLeftColor = 'var(--success)';
        } else {
            icon.className = 'fa-solid fa-times text-danger';
            liElement.style.borderLeftColor = 'var(--danger)';
        }
    }

    function updateUI(result) {
        // Score & Badge
        scoreText.innerText = `${result.score}%`;
        categoryBadge.innerText = result.category;
        categoryBadge.style.backgroundColor = colors[result.category];
        categoryBadge.style.color = result.category === 'Medium' || result.category === 'Weak' ? '#000' : '#fff';
        
        progressBar.style.width = `${result.score}%`;
        progressBar.style.backgroundColor = colors[result.category];

        // Requirements Checklist
        setIconState(reqLength, result.length >= 8);
        setIconState(reqUpper, result.hasUpper);
        setIconState(reqLower, result.hasLower);
        setIconState(reqNumber, result.hasNumber);
        setIconState(reqSymbol, result.hasSymbol);

        // Pattern / Dictionary check
        if (result.isCommonOrPattern) {
            reqCommon.innerHTML = '<i class="fa-solid fa-times text-danger"></i> Terdeteksi pola/kamus umum (Rentan!)';
            reqCommon.style.borderLeftColor = 'var(--danger)';
        } else {
            reqCommon.innerHTML = '<i class="fa-solid fa-check text-success"></i> Lolos uji kamus & pola (zxcvbn)';
            reqCommon.style.borderLeftColor = 'var(--success)';
        }

        // Recommendations
        if (result.recommendations.length === 0) {
            recommendationList.innerHTML = '<li class="text-success"><i class="fa-solid fa-shield-check"></i> Algoritma zxcvbn menyatakan password Anda sudah kebal terhadap serangan brute-force & dictionary!</li>';
        } else {
            recommendationList.innerHTML = result.recommendations.map(rec => `<li><i class="fa-solid fa-exclamation-triangle"></i> ${rec}</li>`).join('');
        }

        // Crack Time
        crackTimeText.innerText = result.crackTime;
        crackTimeText.style.color = colors[result.category] || 'var(--text-main)';
    }

    // History and Dashboard operations
    function saveToHistory(result, pwd) {
        if (pwd.length < 3) return;
        
        // Prevent duplicate consecutive entries
        if (passwordHistory.length > 0 && passwordHistory[0].score === result.score && passwordHistory[0].category === result.category) {
            return; 
        }

        const time = new Date().toLocaleTimeString();
        const entry = {
            time,
            score: result.score,
            category: result.category
        };
        
        passwordHistory.unshift(entry);
        if (passwordHistory.length > 10) {
            passwordHistory.pop();
        }
        
        localStorage.setItem('cyber_pwd_history', JSON.stringify(passwordHistory));
        updateDashboard();
    }

    function updateDashboard() {
        if (passwordHistory.length === 0) {
            historyList.innerHTML = '<li class="history-item text-muted">Belum ada riwayat.</li>';
        } else {
            historyList.innerHTML = passwordHistory.map(item => `
                <li class="history-item">
                    <span class="history-time"><i class="fa-regular fa-clock"></i> ${item.time}</span>
                    <span style="color: ${colors[item.category]}; font-weight: 600; display:flex; align-items:center; gap: 0.5rem;">
                        ${item.score}% 
                        <span class="badge" style="background-color: ${colors[item.category]}; color: ${item.category === 'Medium' || item.category === 'Weak' ? '#000' : '#fff'}; font-size: 0.7rem; padding: 0.2rem 0.5rem;">${item.category}</span>
                    </span>
                </li>
            `).join('');
        }

        let total = passwordHistory.length;
        let weakCount = 0;
        let strongCount = 0;
        let totalScore = 0;

        passwordHistory.forEach(item => {
            if (item.score <= 40) weakCount++;
            if (item.score >= 61) strongCount++;
            totalScore += item.score;
        });

        statTotal.innerText = total;
        statWeak.innerText = weakCount;
        statStrong.innerText = strongCount;
        statAvg.innerText = total > 0 ? Math.round(totalScore / total) : 0;
    }

    // Password Generator
    genLength.addEventListener('input', (e) => {
        genLengthVal.innerText = e.target.value;
    });

    btnGenerate.addEventListener('click', () => {
        const length = parseInt(genLength.value);
        const includeUpper = genUpper.checked;
        const includeLower = genLower.checked;
        const includeNumber = genNumber.checked;
        const includeSymbol = genSymbol.checked;

        let charset = "";
        let requiredChars = [];

        if (includeUpper) {
            charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
            requiredChars.push("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
        }
        if (includeLower) {
            charset += "abcdefghijklmnopqrstuvwxyz";
            requiredChars.push("abcdefghijklmnopqrstuvwxyz");
        }
        if (includeNumber) {
            charset += "0123456789";
            requiredChars.push("0123456789");
        }
        if (includeSymbol) {
            charset += "!@#$%^&*()_+~`|}{[]:;?><,./-=";
            requiredChars.push("!@#$%^&*()_+~`|}{[]:;?><,./-=");
        }

        if (charset === "") {
            alert("Pilih minimal satu kriteria untuk generate password!");
            return;
        }

        let pwd = "";
        requiredChars.forEach(set => {
            pwd += set.charAt(Math.floor(Math.random() * set.length));
        });

        for (let i = pwd.length; i < length; i++) {
            pwd += charset.charAt(Math.floor(Math.random() * charset.length));
        }

        pwd = pwd.split('').sort(() => 0.5 - Math.random()).join('');
        generatedPassword.value = pwd;
        
        passwordInput.value = pwd;
        passwordInput.dispatchEvent(new Event('input'));
    });

    btnCopy.addEventListener('click', () => {
        if (generatedPassword.value) {
            navigator.clipboard.writeText(generatedPassword.value).then(() => {
                copyMsg.classList.remove('hidden');
                setTimeout(() => copyMsg.classList.add('hidden'), 2500);
            });
        }
    });

    // Exports
    btnExportJson.addEventListener('click', () => {
        if(passwordHistory.length === 0) return alert("Belum ada riwayat untuk di-export.");
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(passwordHistory, null, 2));
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", "cyber_password_report.json");
        document.body.appendChild(downloadAnchorNode);
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
    });

    btnExportTxt.addEventListener('click', () => {
        if(passwordHistory.length === 0) return alert("Belum ada riwayat untuk di-export.");
        let txt = "======================================\n";
        txt += " CYBER PASSWORD STRENGTH CHECKER REPORT\n";
        txt += "======================================\n\n";
        
        let weak = 0, strong = 0, avg = 0, total = passwordHistory.length;
        
        passwordHistory.forEach((item, index) => {
            txt += `${index + 1}. Time: ${item.time} | Score: ${item.score}% | Category: ${item.category}\n`;
            if (item.score <= 40) weak++;
            if (item.score >= 61) strong++;
            avg += item.score;
        });
        
        avg = Math.round(avg / total);

        txt += "\n======================================\n";
        txt += " SUMMARY\n";
        txt += "======================================\n";
        txt += `Total Checks   : ${total}\n`;
        txt += `Weak Passwords : ${weak}\n`;
        txt += `Strong Passwords: ${strong}\n`;
        txt += `Average Score  : ${avg}%\n`;
        
        const dataStr = "data:text/plain;charset=utf-8," + encodeURIComponent(txt);
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", "cyber_password_report.txt");
        document.body.appendChild(downloadAnchorNode);
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
    });
});
