const questionsDB = {
    frontend: [
        { q: "HTML qisqartmasi nimani anglatadi?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyperlink Text Management", "Home Tool Markup Language"], answer: 0 },
        { q: "Eng katta sarlavha tegi qaysi?", options: ["<h6>", "<h1>", "<head>", "<header>"], answer: 1 },
        { q: "CSS nima uchun ishlatiladi?", options: ["Ma'lumotlar bazasi uchun", "Sahifani bezash va dizayn uchun", "Server logikasi uchun", "Fayl yuklash uchun"], answer: 1 },
        { q: "HTMLda rasm qo'shish uchun qaysi teg ishlatiladi?", options: ["<picture>", "<image>", "<img>", "<src>"], answer: 2 },
        { q: "CSSda matn rangini o'zgartirish xususiyati qaysi?", options: ["text-color", "font-color", "color", "bg-color"], answer: 2 },
        { q: "JavaScriptda o'zgarmas (konstanta) e'lon qilish kalit so'zi qaysi?", options: ["var", "let", "const", "static"], answer: 2 },
        { q: "Qaysi CSS xususiyati elementlarni Flexbox qiladi?", options: ["display: block", "display: flex", "position: flex", "float: flex"], answer: 1 },
        { q: "HTMLda havola (link) yaratish tegi qaysi?", options: ["<link>", "<a>", "<href>", "<url>"], answer: 1 },
        { q: "JavaScriptda konsolga xabar chiqarish buyrug'i qaysi?", options: ["print()", "console.log()", "echo()", "alert.log()"], answer: 1 },
        { q: "CSSda ichki bo'shliqni qaysi xususiyat beradi?", options: ["margin", "padding", "border", "spacing"], answer: 1 },
        { q: "Qaysi HTML tegi tartiblangan (raqamli) ro'yxat yaratadi?", options: ["<ul>", "<li>", "<ol>", "<dl>"], answer: 2 },
        { q: "DOM qisqartmasi nimani anglatadi?", options: ["Data Object Model", "Document Object Model", "Digital Output Mode", "Display Object Manager"], answer: 1 },
        { q: "CSSda ID selektori qaysi belgi bilan yoziladi?", options: [".", "#", "*", "@"], answer: 1 },
        { q: "JavaScriptda massiv (array) qaysi qavslar ichida yoziladi?", options: ["{}", "()", "[]", "<>"], answer: 2 },
        { q: "Qaysi teg HTML sahifaning ko'rinmaydigan metama'lumotlarini saqlaydi?", options: ["<body>", "<head>", "<footer>", "<main>"], answer: 1 },
        { q: "CSSda tashqi bo'shliqni qaysi xususiyat beradi?", options: ["padding", "margin", "gap", "outline"], answer: 1 },
        { q: "Qaysi JS operatori qiymat va tur bo'yicha tenglikni tekshiradi?", options: ["==", "=", "===", "!="], answer: 2 },
        { q: "HTML5 da video qo'shish tegi qaysi?", options: ["<media>", "<movie>", "<video>", "<play>"], answer: 2 },
        { q: "CSSda class selektori qaysi belgi bilan boshlanadi?", options: ["#", ".", "&", "$"], answer: 1 },
        { q: "JavaScriptda JSON matnni obyektga o'girish metodi qaysi?", options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.toObj()"], answer: 1 },
        { q: "Responsive dizayn uchun CSSda nima ishlatiladi?", options: ["@media queries", "@import", "@keyframes", "@font-face"], answer: 0 },
        { q: "HTMLda jadval qatorini yaratish tegi qaysi?", options: ["<td>", "<th>", "<tr>", "<table>"], answer: 2 },
        { q: "Flexboxda elementlarni asosiy o'q bo'yicha tekislash xususiyati qaysi?", options: ["align-items", "justify-content", "flex-wrap", "place-items"], answer: 1 },
        { q: "JavaScriptda tugma bosilganda ishlaydigan hodisa qaysi?", options: ["onhover", "onchange", "onclick", "onload"], answer: 2 },
        { q: "CSSda shrift o'lchamini qaysi xususiyat belgilaydi?", options: ["text-size", "font-style", "font-size", "size"], answer: 2 },
        { q: "HTMLda foydalanuvchidan matn kiritish maydoni qaysi?", options: ["<input type='text'>", "<textfield>", "<box>", "<input type='button'>"], answer: 0 },
        { q: "CSSda elementni yashirish (joyini ham yo'qotish) usuli qaysi?", options: ["visibility: hidden", "display: none", "opacity: 0", "hide: true"], answer: 1 },
        { q: "Qaysi JS metodi massiv oxiriga yangi element qo'shadi?", options: ["pop()", "shift()", "push()", "unshift()"], answer: 2 },
        { q: "CSS Grid da ustunlar sonini belgilovchi xususiyat qaysi?", options: ["grid-template-rows", "grid-template-columns", "grid-column", "display: flex"], answer: 1 },
        { q: "Gitda o'zgarishlarni masofaviy serverga yuborish buyrug'i qaysi?", options: ["git pull", "git clone", "git push", "git commit"], answer: 2 }
    ],
    backend: [
        { q: "REST API da ma'lumot olish uchun qaysi HTTP metodi ishlatiladi?", options: ["POST", "GET", "DELETE", "PUT"], answer: 1 },
        { q: "SQL nima uchun ishlatiladi?", options: ["Frontend bezash uchun", "Ma'lumotlar bazasi bilan ishlash uchun", "Rasm tahrirlash uchun", "Video montaj uchun"], answer: 1 },
        { q: "HTTP status kodi 404 nimani anglatadi?", options: ["Muvaffaqiyatli", "Server xatosi", "Sahifa topilmadi", "Ruxsat yo'q"], answer: 2 },
        { q: "Node.js qaysi dasturlash tili asosida ishlaydi?", options: ["Python", "Java", "JavaScript", "PHP"], answer: 2 },
        { q: "SQLda jadvaldan barcha ma'lumotlarni olish buyrug'i qaysi?", options: ["GET * FROM users", "SELECT * FROM users", "FETCH ALL users", "READ * FROM users"], answer: 1 },
        { q: "HTTP status kodi 200 nimani bildiradi?", options: ["OK (Muvaffaqiyatli)", "Not Found", "Unauthorized", "Internal Server Error"], answer: 0 },
        { q: "Qaysi ma'lumotlar bazasi NoSQL turiga kiradi?", options: ["PostgreSQL", "MySQL", "MongoDB", "SQLite"], answer: 2 },
        { q: "REST API da yangi ma'lumot yaratish uchun qaysi metod ishlatiladi?", options: ["GET", "POST", "DELETE", "PATCH"], answer: 1 },
        { q: "Python tilida mashhur backend freymvorki qaysi?", options: ["React", "Django", "Angular", "Vue"], answer: 1 },
        { q: "Parollarni ma'lumotlar bazasida qanday saqlash xavfsiz?", options: ["Ochiq matn ko'rinishida", "Xeshlangan (Hash) holda", "PDF faylda", "Word hujjatda"], answer: 1 },
        { q: "HTTP status kodi 500 nimani anglatadi?", options: ["Muvaffaqiyatli", "Ichki server xatosi", "Topilmadi", "Yo'naltirish"], answer: 1 },
        { q: "SQLda ma'lumot qo'shish buyrug'i qaysi?", options: ["ADD INTO", "INSERT INTO", "CREATE DATA", "PUT INTO"], answer: 1 },
        { q: "JWT qisqartmasi nimani anglatadi?", options: ["Java Web Tool", "JSON Web Token", "JavaScript Web Type", "Just Web Transfer"], answer: 1 },
        { q: "Ma'lumotni o'chirish uchun qaysi HTTP metodi ishlatiladi?", options: ["REMOVE", "DROP", "DELETE", "CLEAR"], answer: 2 },
        { q: "SQLda ma'lumotni yangilash buyrug'i qaysi?", options: ["CHANGE", "MODIFY", "UPDATE", "EDIT"], answer: 2 },
        { q: "Backendda Express.js qaysi platforma uchun ishlatiladi?", options: ["Python", "Node.js", "PHP", "Java"], answer: 1 },
        { q: "HTTPS dagi 'S' harfi nimani anglatadi?", options: ["Speed", "Server", "Secure (Xavfsiz)", "System"], answer: 2 },
        { q: "SQLda ma'lumotni o'chirish buyrug'i qaysi?", options: ["DELETE FROM", "REMOVE FROM", "ERASE", "KILL"], answer: 0 },
        { q: "API qisqartmasi nimani anglatadi?", options: ["Application Programming Interface", "Auto Program Integration", "Advanced Protocol Internet", "App Process Index"], answer: 0 },
        { q: "Docker nima uchun ishlatiladi?", options: ["Rasm chizish uchun", "Ilovalarni konteynerlarda ishlatish uchun", "Matn terish uchun", "Antivirus sifatida"], answer: 1 },
        { q: "SQLda ikkita jadvalni birlashtirish uchun nima ishlatiladi?", options: ["CONNECT", "JOIN", "MERGE", "LINK"], answer: 1 },
        { q: "Ruxsat berilmagan so'rov uchun qaysi HTTP status kodi qaytadi?", options: ["200", "301", "401", "502"], answer: 2 },
        { q: "Backendda .env fayli odatda nimani saqlaydi?", options: ["Rasmlarni", "Maxfiy kalitlar va muhit o'zgaruvchilarini", "HTML kodlarni", "CSS stillarini"], answer: 1 },
        { q: "Qaysi biri Relyatsion (SQL) ma'lumotlar bazasi?", options: ["Redis", "MongoDB", "PostgreSQL", "Firebase"], answer: 2 },
        { q: "JSON formatida ma'lumotlar qanday ko'rinishda bo'ladi?", options: ["Kalit-qiymat (key-value)", "Faqat raqamlar", "Faqat jadvallar", "Rasmlar"], answer: 0 },
        { q: "SQLda natijalarni saralash uchun qaysi operator ishlatiladi?", options: ["SORT BY", "ORDER BY", "GROUP BY", "FILTER BY"], answer: 1 },
        { q: "Kesh (Cache) tizimi sifatida qaysi texnologiya keng tarqalgan?", options: ["Redis", "HTML", "CSS", "Figma"], answer: 0 },
        { q: "REST API da ma'lumotni to'liq yangilash uchun qaysi metod ishlatiladi?", options: ["GET", "PUT", "DELETE", "HEAD"], answer: 1 },
        { q: "NPM nima?", options: ["Node Package Manager", "New Programming Mode", "Network Protocol Map", "Node Process Monitor"], answer: 0 },
        { q: "SQL Injection nima?", options: ["Dizayn xatosi", "Ma'lumotlar bazasiga qilinadigan kiberhujum", "Tezlashtirish usuli", "Zaxira nusxa olish"], answer: 1 }
    ],
    literacy: [
        { q: "Matnni nusxalash (Copy) uchun qaysi tugmalar bosiladi?", options: ["Ctrl + V", "Ctrl + C", "Ctrl + X", "Ctrl + Z"], answer: 1 },
        { q: "Nusxalangan matnni qo'yish (Paste) tugmasi qaysi?", options: ["Ctrl + C", "Ctrl + P", "Ctrl + V", "Ctrl + A"], answer: 2 },
        { q: "Oxirgi amalni bekor qilish (Undo) tugmasi qaysi?", options: ["Ctrl + Z", "Ctrl + Y", "Ctrl + S", "Ctrl + F"], answer: 0 },
        { q: "Kompyuterning 'miyasi' deb nimaga aytiladi?", options: ["Monitor", "Protsessor (CPU)", "Klaviatura", "Sichqoncha"], answer: 1 },
        { q: "Microsoft Word qanday dastur?", options: ["Jadval muharriri", "Matn muharriri", "Grafik muharrir", "Brauzer"], answer: 1 },
        { q: "Microsoft Excel qaysi turdagi fayllar bilan ishlaydi?", options: ["Matnli hujjatlar", "Elektron jadvallar", "Taqdimotlar", "Videolar"], answer: 1 },
        { q: "Taqdimot (slayd) tayyorlash dasturi qaysi?", options: ["Word", "Excel", "PowerPoint", "Paint"], answer: 2 },
        { q: "Hujjatni saqlash (Save) uchun tezkor tugma qaysi?", options: ["Ctrl + S", "Ctrl + D", "Ctrl + N", "Ctrl + O"], answer: 0 },
        { q: "Barcha matnni belgilash (Select All) tugmasi qaysi?", options: ["Ctrl + B", "Ctrl + A", "Ctrl + E", "Ctrl + L"], answer: 1 },
        { q: "RAM (Tezkor xotira) nimani bajaradi?", options: ["Fayllarni doimiy saqlaydi", "Dasturlar ishlashi uchun vaqtinchalik xotira beradi", "Ovoz chiqaradi", "Internetga ulaydi"], answer: 1 },
        { q: "Qaysi qurilma ma'lumotni qog'ozga chop etadi?", options: ["Skaner", "Printer", "Kalonka", "Veb-kamera"], answer: 1 },
        { q: "Brauzer nima?", options: ["Antivirus", "Internet sahifalarini ko'rish dasturi", "Matn terish dasturi", "O'yin"], answer: 1 },
        { q: "PDF fayl formati asosan nima uchun qulay?", options: ["Video montaj uchun", "Hujjatni o'zgarmas ko'rinishda ulashish uchun", "Musiqa tinglash uchun", "Jadval hisoblash uchun"], answer: 1 },
        { q: "Excelda formula qaysi belgi bilan boshlanadi?", options: ["+", "=", "-", "#"], answer: 1 },
        { q: "USB fleshka qanday qurilma?", options: ["Kiritish qurilmasi", "Axborot tashuvchi (xotira) qurilma", "Chiqarish qurilmasi", "Tarmoq qurilmasi"], answer: 1 },
        { q: "Kuchli parol qanday bo'lishi kerak?", options: ["Faqat 123456", "Ismingiz", "Katta-kichik harf, raqam va belgilar aralashmasi", "Tug'ilgan yilingiz"], answer: 2 },
        { q: "Hujjatni chop etish (Print) oynasini ochish tugmasi qaysi?", options: ["Ctrl + P", "Ctrl + F", "Ctrl + H", "Ctrl + W"], answer: 0 },
        { q: "Windowsda oynalarni almashtirish tugmasi qaysi?", options: ["Alt + Tab", "Ctrl + Tab", "Shift + Enter", "Win + E"], answer: 0 },
        { q: "Antivirus dasturi nima uchun kerak?", options: ["Kompyuterni viruslardan himoya qilish uchun", "Internetni o'chirish uchun", "Rasm chizish uchun", "Ekran yorug'ligini oshirish uchun"], answer: 0 },
        { q: "Qaysi kengaytma rasm fayliga tegishli?", options: [".docx", ".xlsx", ".jpg", ".mp3"], answer: 2 },
        { q: "Matnni qirqib olish (Cut) tugmasi qaysi?", options: ["Ctrl + C", "Ctrl + X", "Ctrl + V", "Ctrl + Z"], answer: 1 },
        { q: "Excelda ustunlar nima bilan belgilanadi?", options: ["Raqamlar bilan (1, 2, 3)", "Harflar bilan (A, B, C)", "Belgilar bilan", "Ranglar bilan"], answer: 1 },
        { q: "Faylni qidirish (Find) uchun qaysi tugma bosiladi?", options: ["Ctrl + F", "Ctrl + Q", "Ctrl + R", "Ctrl + T"], answer: 0 },
        { q: "Qaysi biri qidiruv tizimi (Search Engine)?", options: ["Google", "Word", "Telegram", "Paint"], answer: 0 },
        { q: "Windowsda 'Savat' (Recycle Bin) nima vazifani bajaradi?", options: ["O'chirilgan fayllarni vaqtincha saqlaydi", "O'yinlarni saqlaydi", "Internet tezligini oshiradi", "Dastur o'rnatadi"], answer: 0 },
        { q: "SSD va HDD nimaning turlari?", options: ["Protsessor", "Doimiy xotira disklari", "Video karta", "Monitor"], answer: 1 },
        { q: "Klaviatura orqali skrinshot olish tugmasi qaysi?", options: ["Print Screen (PrtSc)", "Caps Lock", "Tab", "Shift"], answer: 0 },
        { q: "Katta harflar bilan yozish rejimini yoquvchi tugma qaysi?", options: ["Num Lock", "Caps Lock", "Scroll Lock", "Esc"], answer: 1 },
        { q: "Elektron pochta (Email) manzilida albatta qaysi belgi bo'ladi?", options: ["#", "$", "@", "%"], answer: 2 },
        { q: "Excelda yig'indini hisoblash funksiyasi qaysi?", options: ["=AVG()", "=SUM()", "=MIN()", "=COUNT()"], answer: 1 }
    ]
};

const trackNames = {
    frontend: "Frontend Dasturlash",
    backend: "Backend Dasturlash",
    literacy: "Kompyuter Savodxonligi"
};

let currentTrack = "";
let studentName = "";
let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let selectedOption = null;
let timerInterval = null;
let timeLeft = 1800; // 30 daqiqa (soniyalarda)

// Modalni ochish
function openNameModal(track) {
    currentTrack = track;
    document.getElementById("name-modal").classList.remove("hidden");
    document.getElementById("student-name").focus();
}

function closeNameModal() {
    document.getElementById("name-modal").classList.add("hidden");
}

// Testni boshlash
function startQuiz() {
    const input = document.getElementById("student-name").value.trim();
    if (input.length < 3) {
        alert("Iltimos, ism va familiyangizni to'liq kiriting!");
        return;
    }
    studentName = input;
    closeNameModal();

    currentQuestions = questionsDB[currentTrack];
    currentIndex = 0;
    score = 0;
    timeLeft = 1800;

    document.getElementById("home-section").classList.add("hidden");
    document.getElementById("result-section").classList.add("hidden");
    document.getElementById("quiz-section").classList.remove("hidden");
    document.getElementById("quiz-category-badge").textContent = trackNames[currentTrack];

    loadQuestion();
    startTimer();
}

// Savolni yuklash
function loadQuestion() {
    selectedOption = null;
    document.getElementById("next-btn").disabled = true;

    const q = currentQuestions[currentIndex];
    document.getElementById("quiz-progress-text").textContent = `Savol ${currentIndex + 1} / ${currentQuestions.length}`;
    document.getElementById("progress-fill").style.width = `${((currentIndex + 1) / currentQuestions.length) * 100}%`;
    document.getElementById("question-text").textContent = q.q;

    const optionsContainer = document.getElementById("options-container");
    optionsContainer.innerHTML = "";

    q.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.textContent = opt;
        btn.onclick = () => selectOption(idx, btn);
        optionsContainer.appendChild(btn);
    });

    if (currentIndex === currentQuestions.length - 1) {
        document.getElementById("next-btn").textContent = "Testni yakunlash";
    } else {
        document.getElementById("next-btn").textContent = "Keyingi savol";
    }
}

function selectOption(idx, btn) {
    document.querySelectorAll(".option-btn").forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");
    selectedOption = idx;
    document.getElementById("next-btn").disabled = false;
}

function nextQuestion() {
    if (selectedOption === currentQuestions[currentIndex].answer) {
        score++;
    }
    currentIndex++;
    if (currentIndex < currentQuestions.length) {
        loadQuestion();
    } else {
        finishQuiz();
    }
}

// Taymer
function startTimer() {
    clearInterval(timerInterval);
    updateTimerDisplay();
    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            finishQuiz();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    document.getElementById("quiz-timer").textContent =
        `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// Testni yakunlash va Sertifikat chiqarish
function finishQuiz() {
    clearInterval(timerInterval);
    document.getElementById("quiz-section").classList.add("hidden");
    document.getElementById("result-section").classList.remove("hidden");

    const total = currentQuestions.length;
    const percent = Math.round((score / total) * 100);

    document.getElementById("result-summary").textContent =
        `Siz ${total} ta savoldan ${score} tasiga to'g'ri javob berdingiz (${percent}%)`;

    // Sertifikat ma'lumotlarini to'ldirish
    const today = new Date();
    const formattedDate = `${String(today.getDate()).padStart(2, '0')}.${String(today.getMonth() + 1).padStart(2, '0')}.${today.getFullYear()}`;
    const randomId = `ID: ITP-${today.getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    document.getElementById("cert-id").textContent = randomId;
    document.getElementById("cert-student-name").textContent = studentName;
    document.getElementById("cert-track-name").textContent = trackNames[currentTrack];
    document.getElementById("cert-score").textContent = `${score} / ${total} (${percent}%)`;
    document.getElementById("cert-date").textContent = formattedDate;
}

function printCertificate() {
    window.print();
}

function goHome() {
    clearInterval(timerInterval);
    document.getElementById("home-section").classList.remove("hidden");
    document.getElementById("quiz-section").classList.add("hidden");
    document.getElementById("result-section").classList.add("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
}