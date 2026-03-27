// Database langkah-langkah. Kamu bisa menambahkannya sebanyak yang kamu mau.

let totalskor = 0; // Variabel untuk menyimpan total skor (jika kamu ingin menambahkan sistem skor)


const alurCerita = {
    // Alur Awal
    'start': {
        header: 'Memulai Petualangan...',
        q: 'Siap untuk kejutan kecil?',
        btn1: ['Siap!', 'step1_1'],
        btn2: ['Rahasia apa?', 'step1_1'],
        info: 'Let’s Go!'
    },

    // Langkah 1, Pilihan 1
    'step1_1': {
        header: 'Pilihan Pertama',
        q: 'Kevin lebih suka makanan manis atau gurih?',
        btn1: ['Manis', 'step1_2', 0],
        btn2: ['Gurih', 'step1_2', 10],
        info: 'Mmm...'
    },
    // Langkah 1, Pilihan 2
    'step1_2': {
        header: 'Pilihan Kedua',
        q: 'Bunga kesukaan Kevin?',
        btn1: ['Daisy', 'step1_3', 10],
        btn2: ['Dandelion', 'step1_3', 0],
        info: 'Bunga-bunga!'
    },

    'step1_3': {
        header: 'Pilihan Ketiga',
        q: 'Film favorit Kevin apa hayoo?',
        btn1: ['Star Wars', 'step1_4', 10],
        btn2: ['Pirates of The Carribean', 'step1_4', 0],
        info: 'Liburan!'
    },

    'step1_4': {
        header: 'Pilihan Keempat',
        q: 'Menurutmu, Kevin suka berpihak kemana?',
        btn1: ['Protagonis', 'step1_5', 0],
        btn2: ['Antagonis', 'step1_5', 10],
        info: 'Film-film!'
    },

    'step1_5': {
        header: 'Pilihan Kelima',
        q: 'kapan terakhir kali kevin marah?',
        btn1: ['Entah😤', 'step1_6', 0],
        btn2: ['Tidak tahu😤', 'step1_6', 0],
        info: 'Hmm...'
    },

    'step1_6': {
        header: 'Pilihan Keenam',
        q: 'Why does Kevin always seek for attention?',
        btn1: ['He is lonely', 'step1_7', 0],
        btn2: ['He is loving', 'step1_7', 10],
        info: 'Hmm...'
    },

    'step1_7': {
        header: 'Pilihan Ketujuh',
        q: 'What is Kevin’s favorite color?',
        btn1: ['Orange', 'step1_8', 10],
        btn2: ['Blue', 'step1_8', 0],
        info: 'Warna!'
    },

    'step1_8': {
        header: 'Pilihan Kedelapan',
        q: 'lagu favorit Kevin?',
        btn1: ['Iris Goo Goo Doll', 'step1_9', 10],
        btn2: ['Call Me Maybe', 'step1_9', 0],
        info: 'Lagu!'
    },

    'step1_9': {
        header: 'Pilihan Kesembilan',
        q: 'Apa yang membuat Kevin sedih?',
        btn1: ['Kesepian', 'step1_10', 10],
        btn2: ['Kena PHP', 'step1_10', 0],
        info: 'Awww...'
    },

    'step1_10': {
        header: 'Pilihan Kesepuluh',
        q: 'Nama yang digunakan Kevin di Valorant?',
        btn1: ['Horus', 'step1_essay_1', 10],
        btn2: ['AzNiNe', 'step1_essay_1', 0],
        info: 'Game!'
    },

    'step1_essay_1': {
        type: 'essay', // Penanda bahwa ini esai
        header: 'Pertanyaan Khusus',
        q: 'Mengapa Kevin menyukai karakter Anakin dalam film Star Wars? berikan pendapatmu berdasarkan yang telah kamu dengar dari cerita Kevin.',
        next: 'step2_1', // Tujuan setelah klik kirim
        info: 'Tuliskan perasaanmu...'
    },
    // Langkah Menjelang Akhir
    'step2_1': {
        header: 'Hampir Sampai!',
        q: 'Penasaran sama hasilnya nggaaa?:',
        btn1: ['pasti bagus lahhh', 'final', 0],
        btn2: ['takuuutttt', 'final', 0],
        info: 'Deng-deg-an...'
    },
};

let timer; // Variabel untuk menyimpan interval
const durasiDefault = 10; // Detik per pertanyaan

function mulaiTimer(tujuanOtomatis) {
    let waktuSisa = durasiDefault;
    const infoDisplay = document.getElementById('info-text');
    
    // Reset timer lama jika ada
    clearInterval(timer);
    
    infoDisplay.innerText = waktuSisa;

    timer = setInterval(() => {
        waktuSisa--;
        infoDisplay.innerText = waktuSisa;

        if (waktuSisa <= 0) {
            clearInterval(timer);
            // Jika waktu habis, anggap jawaban salah (poin 0) 
            // dan lanjut ke step berikutnya otomatis
            berjalanKe(tujuanOtomatis, 0); 
        }
    }, 1000);
}

function berjalanKe(step, point = 0) {
    totalskor += Number(point);
    clearInterval(timer); // Selalu hentikan timer lama setiap kali pindah step

    const mainContent = document.querySelector('.card');
    const infoArea = document.querySelector('.info-area');
    const infoDisplay = document.getElementById('info-text');

    if (step === 'final') {
        bukaKejutanFinal();
        return;
    }

    const data = alurCerita[step];
    if (!data) return;

    mainContent.classList.add('fade-out');
    infoArea.classList.add('fade-out');

    setTimeout(() => {
        document.getElementById('main-header').querySelector('h2').innerText = data.header;
        document.getElementById('pertanyaan').innerText = data.q;

        const btnContainer = document.getElementById('answer-container');
        const essayContainer = document.getElementById('essay-container');

        if (data.type === 'essay') {
            btnContainer.style.display = 'none';
            essayContainer.style.display = 'flex';
            essayContainer.querySelector('button').setAttribute('onclick', `kirimEsai('${data.next}')`);
            
            // --- MODIFIKASI DI SINI ---
            infoArea.style.visibility = 'hidden'; // Sembunyikan area timer saat esai
            // Jangan panggil mulaiTimer() di sini
        } else {
            btnContainer.style.display = 'grid';
            essayContainer.style.display = 'none';
            infoArea.style.visibility = 'visible'; // Tampilkan kembali timer untuk pilihan ganda

            document.getElementById('btn1').innerText = data.btn1[0];
            document.getElementById('btn1').setAttribute('onclick', `berjalanKe('${data.btn1[1]}', ${data.btn1[2] || 0})`);
            
            document.getElementById('btn2').innerText = data.btn2[0];
            document.getElementById('btn2').setAttribute('onclick', `berjalanKe('${data.btn2[1]}', ${data.btn2[2] || 0})`);
            
            // Mulai timer hanya untuk pilihan ganda
            mulaiTimer(data.btn1[1]); 
        }

        mainContent.classList.remove('fade-out');
        infoArea.classList.remove('fade-out');
    }, 500);
}

function kirimEsai(nextStep) {
    const inputVal = document.getElementById('essay-input').value;
    if (inputVal.trim() === "") {
        alert("Isi dulu ya jawabannya!");
        return;
    }
    
    document.getElementById('essay-input').value = ""; // Reset input
    berjalanKe(nextStep, 0); 
}

function bukaKejutanFinal() {
    const card = document.querySelector('.card');
    const infoArea = document.querySelector('.info-area');
    const wrapper = document.querySelector('.wrapper');
    const headerTitle = document.getElementById('main-header').querySelector('h2');
    const footer = document.querySelector('footer');

    // 1. Sembunyikan elemen lama
    if (card) card.style.display = 'none';
    if (infoArea) infoArea.style.display = 'none';
    
    headerTitle.innerText = 'Hasil Akhir Kejutan';

    // 2. Tentukan konten
    let pesanJudul, pesanTeks, levelClass;
    if (totalskor <= 40) {
        levelClass = "score-low";
        pesanJudul = "Skor Rendah";
        pesanTeks = "Sayang udaa lupaa😔🥺";
    } else if (totalskor <= 60) {
        levelClass = "score-mid";
        pesanJudul = "Skor Sedang";
        pesanTeks = "Sayangku masih ingat ☺️";
    } else {
        levelClass = "score-high";
        pesanJudul = "Skor Tinggi";
        pesanTeks = "Love youuu sayang🥹🫰🏻";
    }

    // 3. Buat container hasil
    const surpriseContent = document.createElement('div');
    surpriseContent.className = 'final-container'; 
    
    surpriseContent.innerHTML = `
        <h1 class="result-title">${pesanJudul}</h1>
        <div class="score-display ${levelClass}">${totalskor}</div>
        <p class="result-text">${pesanTeks}</p>
        <button onclick="location.reload()" style="padding: 10px 30px; border-radius: 20px; cursor: pointer; background: var(--accent-color); color: var(--text-color); border: none; margin-top: 20px;">
            Main Lagi!
        </button>
    `;
    
    // 4. Masukkan ke wrapper
    // Jika footer ada di dalam wrapper, gunakan insertBefore. 
    // Jika ragu, gunakan appendChild (akan ditaruh di paling bawah wrapper)
    if (wrapper && footer && footer.parentNode === wrapper) {
        wrapper.insertBefore(surpriseContent, footer);
    } else if (wrapper) {
        wrapper.appendChild(surpriseContent);
    }
}