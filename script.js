// Bangla Names Array
const bnNames = [
    "আল ফাতিহা", "আল বাকারাহ", "আলে ইমরান", "আন নিসা", "আল মায়েদাহ", "আল আনআম", "আল আরাফ", "আল আনফাল", "আত তাওবাহ", "ইউনুস",
    "হুদ", "ইউসুফ", "আর রা’দ", "ইব্রাহিম", "আল হিজর", "আন নাহল", "বনী ইসরাঈল", "আল কাহফ", "মারইয়াম", "ত্বায়া-হা",
    "আল আম্বিয়া", "আল হজ্ব", "আল মু’মিনুন", "আন নূর", "আল ফুরকান", "আশ শুআরা", "আন নামল", "আল কাসাস", "আল আনকাবুত", "আর রুম",
    "লোকমান", "আস সেজদাহ", "আল আহযাব", "সাবা", "ফাতির", "ইয়াসিন", "আস সাফফাত", "সাদ", "আয যুমার", "আল মুমিন",
    "হা-মীম সিজদাহ", "আশ-শুরা", "যুখরুফ", "আদ-দুখাত", "আল-জাসিয়া", "আল-আহক্বাফ", "মুহাম্মদ", "আল-ফাতহ", "আল-হুজুরাত", "ক্বাফ",
    "আয-যারিয়াত", "আত-তূর", "আন-নাজম", "আল-ক্বামার", "আর-রাহমান", "আল-ওয়াকিয়াহ", "আল-হাদীদ", "আল-মুজাদালাহ", "আল-হাশর", "আল-মুমতাহিনাহ",
    "আস-সাফ", "আল-জুমুআহ", "আল-মুনাফিকুন", "আত-তাগাবুন", "আত-ত্বালাক", "আত-তাহরীম", "আল-মুলক", "আল-কলম", "আল-হাক্কাহ", "আল-মাআরিজ",
    "নূহ", "আল-জ্বিন", "আল-মুজ্জাম্মিল", "আল-মুদ্দাসসির", "আল-কিয়ামাহ", "আল-ইনসান", "আল-মুরসালাত", "আন-নাবা", "আন-নাসিয়াত", "আবাসা",
    "আত-তাকভীর্ষ", "আল-ইনফিতার", "আল-মুতাফ্ফিফীন", "আল-ইনশিকাক", "আল-বুরুজ", "আত-তারিক", "আল-আ’লা", "আল-গাশিয়াহ", "আল-ফজর", "আল-বালাদ",
    "আশ-শামস", "আল-লাইল", "আদ-দোহা", "আল-ইনশিরাহ", "আত-ত্বীন", "আল-আলাক", "আল-ক্বদর", "আল-বাইয়্যিনাহ", "আল-যিলযাল", "আল-আদিয়াত",
    "আল-কারিআহ", "আত-তাকাসুর", "আল-আসর", "আল-হুমাযাহ", "আল-ফীল", "কুরাইশ", "আল-মাউন", "আল-কাউসার", "আল-কাফিরুন", "আন-নাসর",
    "আল-লাহাব", "আল-ইখলাস", "আল-ফালাক", "আন-নাস"
];

// DOM Elements
const listSection = document.getElementById("surahListView");
const favoritesSection = document.getElementById("favoritesSection");
const favGrid = document.getElementById("favGrid");
const readerSection = document.getElementById("surahReaderView");
const surahGrid = document.getElementById("surahGrid");
const ayahArea = document.getElementById("ayahArea");
const readerTitle = document.getElementById("readerTitle");
const readerSubtitle = document.getElementById("readerSubtitle");
const backBtn = document.getElementById("backBtn");
const searchInput = document.getElementById("searchInput");
const playBtn = document.getElementById("playBtn");
const audioPlayer = document.getElementById("quranAudio");

let allSurahs = [];

// --- FIX: Clean invalid data from storage ---
let favorites = JSON.parse(localStorage.getItem('quranFavorites')) || [];
// Filter out null or undefined to prevent "all red" bug
favorites = favorites.filter(id => id);

let currentSurahNum = 0;
let currentAyahIndex = 0;
let totalAyahsInSurah = 0;
let isPlaying = false;
let ayahDivs = [];

// 1. Load Data
fetch("quran.json")
    .then(res => res.json())
    .then(data => {
        allSurahs = data.surahs || data || [];
        renderAll(allSurahs);
    })
    .catch(err => {
        console.error(err);
        surahGrid.innerHTML = `<div style="text-align:center; color:#e74c3c;">ডাটা লোড হয়নি! (Live Server ব্যবহার করুন)</div>`;
    });

function renderAll(list) {
    renderList(list, surahGrid);
    renderFavorites();
}

// 2. Render List
function renderList(list, container) {
    container.innerHTML = "";
    if(list.length === 0) {
        container.innerHTML = `<div style="text-align:center; color:#888; grid-column: 1/-1; padding: 20px;">কোনো সূরা পাওয়া যায়নি</div>`;
        return;
    }
    list.forEach((s, i) => {
        container.appendChild(createSurahCard(s, i));
    });
}

// 3. Render Favorites
function renderFavorites() {
    favGrid.innerHTML = "";
    // FIX: Match by ID strictly
    const favSurahs = allSurahs.filter(s => favorites.includes(s.id));

    if (favSurahs.length > 0) {
        favoritesSection.classList.remove("hidden");
        favSurahs.forEach((s, index) => {
            const div = createSurahCard(s, index);
            favGrid.appendChild(div);
        });
    } else {
        favoritesSection.classList.add("hidden");
    }
}

// 4. Create Card (The core logic fix is here)
function createSurahCard(s, index = 0) {
    // --- FIX: Use s.id directly ---
    const surahId = s.id; 
    const idx = surahId - 1;
    let detailsInfo = "";
    
    // Check type existance
    let typeBangla = "অজানা";
    if (s.type === "meccan") typeBangla = "মাক্কী";
    else if (s.type === "medinan") typeBangla = "মাদানী";

    const verseCount = s.total_verses || (s.verses ? s.verses.length : 0);
    
    if (verseCount) {
        detailsInfo = `<div style="font-size:0.8rem; color:#666; margin-top:10px;">${typeBangla} • আয়াত: ${verseCount}</div>`;
    }

    // --- FAVORITE CHECK ---
    const isFav = favorites.includes(surahId);
    
    // Icon Logic: If Fav -> Red Filled Heart, Else -> Grey Empty Heart
    const heartIcon = isFav ? "❤" : "♡";
    const heartClass = isFav ? "active" : "";
    const heartColor = isFav ? "#ff4757" : "#444"; 

    const div = document.createElement("div");
    div.className = "surah-card anim-card";
    div.style.animationDelay = `${Math.min(index * 0.05, 1)}s`;

    // Ensure English name exists
    const enName = s.englishName || s.transliteration || "";

    div.innerHTML = `
        <button class="fav-btn-card ${heartClass}" style="color:${heartColor}" onclick="toggleFavorite(event, ${surahId})">${heartIcon}</button>
        <span class="surah-num">${String(surahId).padStart(2, '0')}</span>
        <div class="surah-name-bn">${bnNames[idx] || s.name}</div>
        <div class="surah-info-sub">${enName}</div>
        ${detailsInfo} 
    `;
    
    div.onclick = (e) => {
        if(!e.target.classList.contains('fav-btn-card')) {
            openSurah(s, bnNames[idx], surahId);
        }
    };
    return div;
}

// 5. Toggle Favorite
window.toggleFavorite = function(e, id) {
    e.stopPropagation();
    const btn = e.currentTarget;
    const surahId = parseInt(id); // Ensure number type

    if (favorites.includes(surahId)) {
        // --- UNFAVORITE ---
        btn.innerHTML = "💔"; 
        btn.classList.add('fav-break-anim');
        btn.classList.remove('active');

        favorites = favorites.filter(favId => favId !== surahId);
        localStorage.setItem('quranFavorites', JSON.stringify(favorites));

        setTimeout(() => {
            btn.innerHTML = "♡"; // Empty Heart
            btn.classList.remove('fav-break-anim');
            btn.style.color = "#444"; 
            renderFavorites();
        }, 600);
    } else {
        // --- FAVORITE ---
        btn.innerHTML = "❤"; // Filled Heart
        btn.classList.add('fav-anim');
        setTimeout(() => btn.classList.remove('fav-anim'), 400);

        favorites.push(surahId);
        btn.classList.add('active');
        btn.style.color = "#ff4757"; 
        
        localStorage.setItem('quranFavorites', JSON.stringify(favorites));
        renderFavorites();
    }
}

// 6. Open Reader
function openSurah(surah, bnName, number) {
    listSection.classList.add("hidden");
    readerSection.classList.remove("hidden");
    readerSection.classList.add("slide-in");
    window.scrollTo(0, 0);

    readerTitle.innerHTML = `${bnName}`;
    
    let typeBangla = "অজানা";
    if (surah.type === "meccan") typeBangla = "মাক্কী";
    else if (surah.type === "medinan") typeBangla = "মাদানী";

    const verseCount = surah.total_verses || (surah.verses ? surah.verses.length : 0);
    
    if (verseCount) {
        readerSubtitle.innerText = ` ক্রম: ${number} • ${typeBangla} • মোট আয়াত: ${verseCount}`;
        readerSubtitle.style.display = "inline-block";
    } else {
        readerSubtitle.style.display = "none";
    }
    
    stopAudio();
    currentSurahNum = number;
    currentAyahIndex = 0;
    ayahArea.innerHTML = "";
    ayahDivs = [];

    if (number !== 9) {
        const bismillahDiv = document.createElement("div");
        bismillahDiv.className = "bismillah-box";
        bismillahDiv.innerHTML = `<div class="bismillah-text">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>`;
        ayahArea.appendChild(bismillahDiv);
    }

    const ayahs = surah.ayahs || surah.verses || [];
    totalAyahsInSurah = ayahs.length;

    ayahs.forEach((a, i) => {
        const div = document.createElement("div");
        div.className = "ayah-card";
        div.id = `ayah-${i}`;
        div.style.animation = `slideUpFade 0.5s ease forwards ${Math.min(i * 0.05, 1)}s`;
        div.style.opacity = "0"; 

        div.innerHTML = `
            <div class="arabic">
                ${a.text || a.arabic} 
                <span class="ayah-end-symbol">۝ ${a.id || i + 1}</span>
            </div>
            <div class="bangla">${a.translation || a.bn || ""}</div>
        `;
        
        div.onclick = () => {
            currentAyahIndex = i;
            playAyahAudio();
        };

        ayahArea.appendChild(div);
        ayahDivs.push(div);
    });
}

// 7. Back Button
backBtn.onclick = () => {
    stopAudio();
    readerSection.classList.remove("slide-in");
    readerSection.classList.add("slide-out");

    setTimeout(() => {
        readerSection.classList.add("hidden");
        readerSection.classList.remove("slide-out");
        
        listSection.classList.remove("hidden");
        // Update Icons in Main List
        const searchTerm = searchInput.value.toLowerCase();
        if(searchTerm) {
             searchInput.dispatchEvent(new Event('input'));
        } else {
            renderList(allSurahs, surahGrid);
        }
        renderFavorites();
    }, 500);
};

// 8. Audio Functions
function playAyahAudio() {
    if (currentAyahIndex >= totalAyahsInSurah) {
        stopAudio();
        return;
    }
    const sNumStr = String(currentSurahNum).padStart(3, '0');
    const aNumStr = String(currentAyahIndex + 1).padStart(3, '0');
    const audioUrl = `https://everyayah.com/data/Alafasy_128kbps/${sNumStr}${aNumStr}.mp3`;
    audioPlayer.src = audioUrl;
    audioPlayer.play();
    updatePlayerUI(true);
    highlightAyah(currentAyahIndex);
}

function highlightAyah(index) {
    ayahDivs.forEach(div => div.classList.remove('active-ayah'));
    if (ayahDivs[index]) {
        const activeDiv = ayahDivs[index];
        activeDiv.classList.add('active-ayah');
        activeDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

audioPlayer.addEventListener('ended', () => {
    currentAyahIndex++;
    if (currentAyahIndex < totalAyahsInSurah) {
        playAyahAudio();
    } else {
        stopAudio();
    }
});

playBtn.addEventListener('click', () => {
    if (isPlaying) {
        audioPlayer.pause();
        updatePlayerUI(false);
        isPlaying = false;
    } else {
        if(audioPlayer.src && audioPlayer.currentTime > 0 && !audioPlayer.ended) {
            audioPlayer.play();
        } else {
            playAyahAudio();
        }
        updatePlayerUI(true);
        isPlaying = true;
    }
});

function stopAudio() {
    audioPlayer.pause();
    audioPlayer.currentTime = 0;
    ayahDivs.forEach(div => div.classList.remove('active-ayah'));
    updatePlayerUI(false);
    isPlaying = false;
    currentAyahIndex = 0;
}

function updatePlayerUI(playing) {
    if (playing) {
        playBtn.innerHTML = `<span class="play-icon">⏸</span> পজ করুন`;
        playBtn.classList.add("playing");
        isPlaying = true;
    } else {
        playBtn.innerHTML = `<span class="play-icon">▶</span> তিলাওয়াত শুনুন`;
        playBtn.classList.remove("playing");
        isPlaying = false;
    }
}

// 9. Search
searchInput.oninput = (e) => {
    const val = e.target.value.toLowerCase();
    const filtered = allSurahs.filter(s => {
        const sid = s.id || s.number;
        return (bnNames[sid-1] || "").includes(val) || 
               (s.englishName || "").toLowerCase().includes(val) || 
               (sid + "").includes(val);
    });
    renderList(filtered, surahGrid);
};