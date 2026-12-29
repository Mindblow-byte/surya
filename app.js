/* ================= DATA (তোমার ভিডিও ও নোটস) ================= */
const videoData = {
    'JAVA': {
        'UNIT 1': [
            ['Class 1 — Intro to Java', 'java/class1.mp4', '1h 12m']
        ],
        'UNIT 2': [
            ['Class 2 — OOP Concepts', 'java/module2.mp4', '1h 05m']
        ],
        'Java Program Practice 1': [
            ['Class 2 — OOP Concepts', 'java/class3.mp4', '1h 05m']
        ],
        'Unit 3,4,6 Part 1': [
            ['Class 3,4,6 Part 1', 'java/class4.mp4', '1h 05m']
        ],
        'Unit 3,4,6_Polymorphism, Interfaces, Abstract class_Part 2': [
            ['Class 3,4,6_Polymorphism, Interfaces, Abstract class_Part 2', 'java/class5.mp4', '1h 05m']
        ],
        'Unit 3,4,6_part3_Constructor': [
            ['Class 3,4,6_part3_Constructor', 'java/class6.mp4', '1h 05m']
        ],
        'Unit 5_array in java': [
            ['Class 5_array in java', 'java/class7.mp4', '1h 05m']
        ],
        'Unit 5_String in java': [
            ['Class 5_String in java', 'java/class8.mp4', '1h 05m']
        ],
        'Unit 7_exception handling': [
            ['Class 7_exception handling', 'java/class9.mp4', '1h 05m']
        ],
        'Unit 8_File handling in java': [
            ['Class 8_File handling in java', 'java/class10.mp4', '1h 05m']
        ],
        'Unit 9_Multithreading': [
            ['Class 9_Multithreading', 'java/class11.mp4', '1h 05m']
        ]
    },
    'PHP': {
        'UNIT 1': [
            ['Class 1 Introduction', 'php/class1.mp4', '1h 10m']
        ],
        'Part 1_PHP Basic and Function': [
            ['Class 2 — Arrays & Loops', 'php/class2.mp4', '1h 15m']
        ],
        'Part 2_PHP arrays and strings': [
            ['Class 3 — PHP Arrays and Strings', 'php/class3.mp4', '1h 15m']
        ],
        'UNIT 3 _Form handling and user input': [
            ['Class 4 — Form handling and user input', 'php/class4.mp4', '1h 15m']
        ],
        'UNIT 4_PHP & MY SQL Integration': [
            ['Class 5 — PHP & MY SQL Integration', 'php/class5.mp4', '1h 15m']
        ],
        'UNIT 5_Part1_Session management and security in PHP': [
            ['Class 6 — Session management and security', 'php/class6.mp4', '1h 15m']
        ],
        'Unit 5_Part2_User Authentication and Error & File Handling': [
            ['Class 7 — User Authentication and Error & File Handling', 'php/class7.mp4', '1h 15m']
        ],
        'Unit 6_': [
            ['Class 8 — Unit 6', 'php/class8.mp4', '1h 15m']
        ]
    },
    
    'finance': {
        
        'Chapter 1_Numerical Part 1': [
            ['Chapter 1_Numerical Part 1', 'finance/chp1_p1.mp4', '1h 05m']
        ],
        'Chapter 1_Numerical Part 2': [
            ['Chapter 1_Numerical Part 2', 'finance/chp1_p2.mp4', '1h 05m']
        ],
        'Chapter 1_Numerical Part 3': [
            ['Chapter 1_Numerical Part 3', 'finance/chp1_p3.mp4', '1h 05m']
        ],
        
        'Chapter 1 FULL_অঙ্ক বাংলায় বোঝানো আছে এই PDF -এ': [
            ['Finance chp1 full অঙ্ক বাংলায় বোঝানো আছে এই PDF -এ', 'finance/M1_math.pdf']
        ],
        'Chapter 2_Numerical Part 1': [
            ['Chapter 2_Numerical Part 1', 'finance/chp2_p1.mp4', '1h 05m']
        ],
         'Chapter 2_Numerical Part 2': [
            ['Chapter 2_Numerical Part 2', 'finance/chp2_p2.mp4', '1h 05m']
        ],
         'Chapter 2_Numerical Part 3': [
            ['Chapter 2_Numerical Part 3', 'finance/chp2_p3.mp4', '1h 05m']
        ],
         'Chapter 3 - Numerical Full': [
            ['Chapter 3 - Numerical Full', 'finance/chp3_full.mp4', '1h 05m']
        ],
        'Chapter 3 অঙ্ক বাংলায় বোঝানো আছে এই PDF -এ': [
            ['Finance chp3 অঙ্ক বাংলায় বোঝানো আছে এই PDF -এ', 'finance/M3_math.pdf']
        ],
           'Chapter 4 - Numerical Full': [
            ['Chapter 4 - Numerical Full', 'finance/chp4_full.mp4', '1h 05m']
        ],
        'Chapter 4 অঙ্ক বাংলায় বোঝানো আছে এই PDF -এ': [
            ['Finance chp4 অঙ্ক বাংলায় বোঝানো আছে এই PDF -এ', 'finance/M4_math.pdf']
        ],
           'Chapter 5&6- Numerical Full': [
            ['Chapter 5&6- Numerical Full', 'finance/full.mp4', '1h 05m']
        ],
    },
       // 'Class 2 - Chapter 1': [
           // ['Class 2 - Chapter 1', 'finance/.mp4', '1h 05m']
       // ],
       // 'Class 3 - Chapter 1': [
           // ['Class 3 - Chapter 1', 'finance/.mp4', '1h 05m']
        //],
       // 'Class 4 - Chapter 1_Numerical Part 1': [
          //  ['Class 4 - Chapter 1_Numerical Part 1', 'finance/.mp4', '1h 05m']
      // ],
       // 'Class 5 - Chapter 1_Numerical Part 2': [
           // ['Class 5 - Chapter 1_Numerical Part 2', 'finance/.mp4', '1h 05m']
      //  ],
       //'Class 6 - Chapter 1_Numerical Part 3': [
          //  ['Class 6 - Chapter 1_Numerical Part 3', 'finance/.mp4', '1h 05m']
       // ],
       // 'Class 7 - Chapter 2': [
       //     ['Class 7 - Chapter 2', 'finance/.mp4', '1h 05m']
      //  ],
       // 'Class 8 - Chapter 2': [
      //      ['Class 8 - Chapter 2', 'finance/.mp4', '1h 05m']
       // ],
       // 'Class 9 - Chapter 2_Numerical Part 1': [
      //      ['Class 9 - Chapter 2_Numerical Part 1', 'finance/.mp4', '1h 05m']
      //  ]
    
    'Entrepreneurship': {
        'Chapter 1 - Class 1': [
            ['Chapter 1 - Class 1', 'entrepreneurship/module1.mp4', '1h 05m']
        ],
        'Chapter 1 - Class 2': [
            ['Chapter 1 - Class 2', 'entrepreneurship/class2.mp4', '1h 05m']
        ],
        'Chapter 1 - Class 3': [
            ['Chapter 1 - Class 3', 'entrepreneurship/class3.mp4', '1h 05m']
        ],
        'Chapter 1 - Class 4': [
            ['Chapter 1 - Class 4', 'entrepreneurship/class4.mp4', '1h 05m']
        ],
        'Chapter 2 - Class 5': [
            ['Chapter 2 - Class 5', 'entrepreneurship/class5.mp4', '1h 05m']
        ],
        'Chapter 2 - Class 6': [
            ['Chapter 2 - Class 6', 'entrepreneurship/class6.mp4', '1h 05m']
        ],
        'Chapter 3 - Class 7': [
            ['Chapter 3 - Class 7', 'entrepreneurship/class7.mp4', '1h 05m']
        ],
        'Chapter 3 - Class 8': [
            ['Chapter 3 - Class 8', 'entrepreneurship/class8.mp4', '1h 05m']
        ],
        'Chapter 4 - Class 9': [
            ['Chapter 4 - Class 9', 'entrepreneurship/class9.mp4', '1h 05m']
        ]
    }
};

const notesData = {
    'JAVA': {
        'MAKAUT MODULE SET1': [
            ['Java', 'java/M1.pdf']
        ],
        'MAKAUT MODULE SET2': [
            ['Java', 'java/M2.pdf']
        ],
        'JAVA impt questions by online tution': [
            ['Java', 'java/M3.pdf']
        ],
        'JAVA MAKAUT QN&ANS [ jegulo print hard copy tae neii]': [
            ['Java', 'java/M4.pdf']
        ],
         'JAVA ALL QUESTIONS AND ANS [ jetar print hard copy ache seta]': [
            ['Java', 'java/Java_NOTES.pdf']
        ],
    
    },

    'PHP': {
        'MAKAUT MODULE SET1': [
            ['PHP', 'php/M1.pdf']
        ],
        'MAKAUT MODULE SET2': [
            ['PHP', 'php/M2.pdf']
        ],
        'PHP impt questions by online tution': [
            ['PHP', 'php/M3.pdf']
        ],
        'PHP MAKAUT QN&ANS [ jegulo print hard copy tae neii]': [
            ['PHP', 'php/M4.pdf']
        ],
         'PHP ALL QUESTIONS AND ANS [ jetar print hard copy ache seta]': [
            ['PHP', 'php/PHPNOTES.pdf']
        ],
    
    },

    'finance': {
        'Chapter 1 FULL NOTES': [
            ['Finance Notes', 'finance/M1.pdf']
        ],
        'Chapter 2 FULL NOTES': [
            ['Finance Notes', 'finance/M2.pdf']
        ],
        'Chapter 3 FULL NOTES': [
            ['Finance Notes', 'finance/M3.pdf']
        ],
        'Chapter 4 FULL NOTES': [
            ['Finance Notes', 'finance/M4.pdf']
        ],
        'Chapter 5 FULL NOTES': [
            ['Finance Notes', 'finance/M5.pdf']
        ],
        'Chapter 6 FULL NOTES': [
            ['Finance Notes', 'finance/M6.pdf']
        ],
        'Chapter 7 FULL NOTES': [
            ['Finance Notes', 'finance/M7.pdf']
        ],
    },

    'Entrepreneurship': {
        'Chapter 1 FULL NOTES': [
            ['Entrepreneurship Notes', 'entrepreneurship/M1.pdf']
        ],
        'Chapter 2 FULL NOTES': [
            ['Entrepreneurship Notes', 'entrepreneurship/M2.pdf']
        ],
        'Chapter 3 FULL NOTES': [
            ['Entrepreneurship Notes', 'entrepreneurship/M3.pdf']
        ],
        'Chapter 4 FULL NOTES': [
            ['Entrepreneurship Notes', 'entrepreneurship/M4.pdf']
        ],
        'Chapter 5 FULL NOTES': [
            ['Entrepreneurship Notes', 'entrepreneurship/M5.pdf']
        ]
    },
};
/* ================= LOGIN LOGIC ================= */
const VALID_ID = "student1";
const VALID_PASS = "admin123";

const loginForm = document.getElementById('loginForm');
if (loginForm) {
    // পেজ লোড হলে চেক করবে লগইন করা আছে কি না
    if (localStorage.getItem('isLoggedIn') === 'true') {
        showMainSection();
    }

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const id = document.getElementById('userId').value.trim();
        const pass = document.getElementById('password').value.trim();
        const errorBox = document.getElementById('loginError');

        if (id === VALID_ID && pass === VALID_PASS) {
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userName', 'Student123');
            errorBox.style.display = 'none';
            showMainSection();
        } else {
            errorBox.innerText = "Invalid User ID or Password";
            errorBox.style.display = 'block';
        }
    });
}

function showMainSection() {
    const loginSection = document.getElementById('loginSection');
    const mainSection = document.getElementById('mainSection');
    
    if (loginSection) loginSection.style.display = 'none';
    if (mainSection) mainSection.style.display = 'block';
    
    const userNameDisplay = document.getElementById('userNameDisplay');
    if (userNameDisplay) {
        userNameDisplay.innerText = '👤 ' + localStorage.getItem('userName');
    }
    
    // ভিডিও কার্ড লোড করবে
    if (typeof initVideos === 'function') initVideos();
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userName');
    window.location.href = 'index.html';
}

/* ================= VIDEO RENDER LOGIC ================= */
function initVideos() {
    const grid = document.getElementById('subjectsGrid');
    if (!grid) return; 

    grid.innerHTML = '';
    for (let subj in videoData) {
        let count = 0;
        for (let m in videoData[subj]) count += videoData[subj][m].length;
        
        grid.innerHTML += `
            <button class="card subject-card" onclick="loadModules('${subj}')">
                <span class="card-icon">📘</span>
                <h3>${subj}</h3>
                <p class="card-meta">${Object.keys(videoData[subj]).length} modules • ${count} classes</p>
            </button>
        `;
    }
}

function loadModules(subj) {
    const modPanel = document.getElementById('modulePanel');
    const vidPanel = document.getElementById('videoPanel');
    if (vidPanel) vidPanel.classList.add('hidden');
    
    if (modPanel) {
        modPanel.classList.remove('hidden');
        let html = `<h2 class="panel-title">📘 ${subj} — Modules</h2><div class="grid">`;
        for (let mod in videoData[subj]) {
            html += `
                <button class="card module-card" onclick="loadVideos('${subj}', '${mod}')">
                    <h4>${mod}</h4>
                    <p class="card-meta">${videoData[subj][mod].length} classes</p>
                </button>`;
        }
        html += `</div>`;
        modPanel.innerHTML = html;
        modPanel.scrollIntoView({behavior:'smooth'});
    }
}

function loadVideos(subj, mod) {
    const vidPanel = document.getElementById('videoPanel');
    if (vidPanel) {
        vidPanel.classList.remove('hidden');
        let html = `<h2 class="panel-title">🎬 ${mod}</h2><div class="grid">`;
        videoData[subj][mod].forEach(v => {
            const url = `videos/${v[1]}`;

            if (v[1].toLowerCase().endsWith('.pdf')) {
                // PDF হলে View / Download বাটন দেখাবে
                html += `
                <div class="card pdf-card">
                    <span class="pdf-icon">📕</span>
                    <h4>${v[0]}</h4>
                    <div class="pdf-actions">
                        <a href="${url}" target="_blank" class="btn-neon small">👁 View</a>
                        <a href="${url}" download class="btn-outline small">⬇ Download</a>
                    </div>
                </div>`;
            } else {
                // ভিডিও হলে প্লেয়ার দেখাবে
                html += `
                <div class="card video-card">
                    <video controls preload="metadata">
                        <source src="${url}" type="video/mp4">
                    </video>
                    <div class="video-info">
                        <h4>${v[0]}</h4>
                        <span class="badge">⏱ ${v[2]}</span>
                    </div>
                </div>`;
            }
        });
        html += `</div>`;
        vidPanel.innerHTML = html;
        vidPanel.scrollIntoView({behavior:'smooth'});
    }
}

/* ================= NOTES RENDER LOGIC ================= */
function initNotes() {
    const grid = document.getElementById('notesSubjectsGrid');
    if(!grid) return; 

    grid.innerHTML = '';
    for (let subj in notesData) {
        let count = 0;
        for (let m in notesData[subj]) count += notesData[subj][m].length;
        
        grid.innerHTML += `
            <button class="card subject-card" onclick="loadNoteModules('${subj}')">
                <span class="card-icon">📚</span>
                <h3>${subj}</h3>
                <p class="card-meta">${count} PDFs</p>
            </button>
        `;
    }
}

function loadNoteModules(subj) {
    const modPanel = document.getElementById('modulePanel');
    const pdfPanel = document.getElementById('pdfPanel');
    if (pdfPanel) pdfPanel.classList.add('hidden');
    
    if (modPanel) {
        modPanel.classList.remove('hidden');
        let html = `<h2 class="panel-title">📚 ${subj} — Modules</h2><div class="grid">`;
        for (let mod in notesData[subj]) {
            html += `
                <button class="card module-card" onclick="loadPDFs('${subj}', '${mod}')">
                    <h4>${mod}</h4>
                    <p class="card-meta">${notesData[subj][mod].length} PDFs</p>
                </button>`;
        }
        html += `</div>`;
        modPanel.innerHTML = html;
        modPanel.scrollIntoView({behavior:'smooth'});
    }
}

function loadPDFs(subj, mod) {
    const pdfPanel = document.getElementById('pdfPanel');
    if (pdfPanel) {
        pdfPanel.classList.remove('hidden');
        let html = `<h2 class="panel-title">📄 ${mod}</h2><div class="grid">`;
        notesData[subj][mod].forEach(f => {
            // এখানে uploads/notes এর বদলে শুধু notes দেওয়া হলো
            const url = `notes/${f[1]}`;
            html += `
                <div class="card pdf-card">
                    <span class="pdf-icon">📕</span>
                    <h4>${f[0]}</h4>
                    <div class="pdf-actions">
                        <a href="${url}" target="_blank" class="btn-neon small">👁 View</a>
                        <a href="${url}" download class="btn-outline small">⬇ Download</a>
                    </div>
                </div>`;
        });
        html += `</div>`;
        pdfPanel.innerHTML = html;
        pdfPanel.scrollIntoView({behavior:'smooth'});
    }
}

/* ================= PAGE LOAD LOGIC ================= */
document.addEventListener('DOMContentLoaded', function() {
    // index.html এর জন্য
    if (document.getElementById('subjectsGrid')) {
        if (localStorage.getItem('isLoggedIn') === 'true') {
            showMainSection();
        }
    }

    // notes.html এর জন্য
    if (document.getElementById('notesSubjectsGrid')) {
        if (localStorage.getItem('isLoggedIn') === 'true') {
            const userNameDisplay = document.getElementById('userNameDisplay');
            if (userNameDisplay) userNameDisplay.innerText = '👤 ' + localStorage.getItem('userName');
            initNotes();
        } else {
            window.location.href = 'index.html';
        }
    }
});