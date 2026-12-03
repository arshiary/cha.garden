// Data Bunga dengan Ilustrasi SVG Vektor Botanikal
const flowersData = [
    {
        id: "rose",
        name: "Mawar Merah Klasik",
        category: "romantis",
        meaning: "Cinta Sejati & Gairah",
        priceSatuan: 15000,
        priceBuket: 150000,
        desc: "Simbol universal cinta mendalam, kekaguman, dan romantisme sejati.",
        svgArt: `<svg viewBox="0 0 100 100" width="100" height="100">
            <circle cx="50" cy="50" r="35" fill="#C95676"/>
            <path d="M30 40 Q50 20 70 40 Q80 60 50 80 Q20 60 30 40 Z" fill="#E86F91"/>
            <circle cx="50" cy="50" r="15" fill="#A83856"/>
        </svg>`
    },
    {
        id: "tulip",
        name: "Tulip Belanda",
        category: "romantis",
        meaning: "Cinta Sempurna & Kebahagiaan",
        priceSatuan: 18000,
        priceBuket: 175000,
        desc: "Mewakili keanggunan musim semi dan kesungguhan perasaan hati.",
        svgArt: `<svg viewBox="0 0 100 100" width="100" height="100">
            <path d="M30 80 Q30 30 50 20 Q70 30 70 80 Q50 90 30 80 Z" fill="#E882A3"/>
            <path d="M35 50 Q50 30 65 50" fill="none" stroke="#C95676" stroke-width="3"/>
        </svg>`
    },
    {
        id: "sunflower",
        name: "Bunga Matahari",
        category: "persahabatan",
        meaning: "Kesetiaan & Keceriaan",
        priceSatuan: 20000,
        priceBuket: 190000,
        desc: "Membawa energi positif, kehangatan, dan semangat yang tak pernah padam.",
        svgArt: `<svg viewBox="0 0 100 100" width="100" height="100">
            <circle cx="50" cy="50" r="38" fill="#FDF1D6"/>
            <path d="M50 10 L50 90 M10 50 L90 50 M22 22 L78 78 M22 78 L78 22" stroke="#E5AC2F" stroke-width="6" stroke-linecap="round"/>
            <circle cx="50" cy="50" r="18" fill="#8C5815"/>
        </svg>`
    },
    {
        id: "peony",
        name: "Peony",
        category: "romantis",
        meaning: "Kemakmuran & Romantisme",
        priceSatuan: 25000,
        priceBuket: 220000,
        desc: "Kelopak berlapis lembut yang melambangkan keanggunan dan keberuntungan.",
        svgArt: `<svg viewBox="0 0 100 100" width="100" height="100">
            <circle cx="50" cy="50" r="40" fill="#FBE0E6"/>
            <circle cx="50" cy="50" r="28" fill="#E882A3"/>
            <circle cx="50" cy="50" r="14" fill="#C95676"/>
        </svg>`
    },
    {
        id: "edelweis",
        name: "Edelweis",
        category: "apresiasi",
        meaning: "Cinta Abadi & Ketulusan",
        priceSatuan: 30000,
        priceBuket: 250000,
        desc: "Bunga legendaris tahan lama yang melambangkan keabadian dan perjuangan.",
        svgArt: `<svg viewBox="0 0 100 100" width="100" height="100">
            <path d="M50 10 L55 40 L85 45 L58 60 L65 90 L50 70 L35 90 L42 60 L15 45 L45 40 Z" fill="#E3ECD9" stroke="#2D4A3E" stroke-width="2"/>
            <circle cx="50" cy="50" r="12" fill="#FDF1D6" stroke="#2D4A3E" stroke-width="2"/>
        </svg>`
    },
    {
        id: "callalily",
        name: "Calla Lily",
        category: "apresiasi",
        meaning: "Kemurnian & Keanggunan Agung",
        priceSatuan: 22000,
        priceBuket: 200000,
        desc: "Bentuk siluet yang sangat elegan untuk menyampaikan rasa hormat dan kekaguman.",
        svgArt: `<svg viewBox="0 0 100 100" width="100" height="100">
            <path d="M30 80 Q40 40 70 20 Q50 60 50 90 Z" fill="#FFFDF9" stroke="#2D4A3E" stroke-width="2"/>
            <circle cx="62" cy="35" r="4" fill="#E5AC2F"/>
        </svg>`
    },
    {
        id: "lily",
        name: "Lily Biasa",
        category: "apresiasi",
        meaning: "Pengabdian & Kebajikan",
        priceSatuan: 20000,
        priceBuket: 180000,
        desc: "Keharuman manis dengan kelopak anggun yang memancarkan ketulusan.",
        svgArt: `<svg viewBox="0 0 100 100" width="100" height="100">
            <path d="M50 15 Q65 40 50 85 Q35 40 50 15 Z" fill="#FBE0E6" stroke="#C95676" stroke-width="2"/>
            <path d="M15 50 Q40 65 85 50 Q40 35 15 50 Z" fill="#FBE0E6" stroke="#C95676" stroke-width="2"/>
            <circle cx="50" cy="50" r="8" fill="#FDF1D6"/>
        </svg>`
    },
    {
        id: "daisy",
        name: "Daisy",
        category: "persahabatan",
        meaning: "Kematangan Lugunya Hati",
        priceSatuan: 12000,
        priceBuket: 130000,
        desc: "Keceriaan sederhana yang membawa senyuman tulus di setiap pagi.",
        svgArt: `<svg viewBox="0 0 100 100" width="100" height="100">
            <circle cx="50" cy="50" r="36" fill="#FFFFFF" stroke="#E3ECD9" stroke-width="3"/>
            <path d="M50 10 L50 90 M10 50 L90 50" stroke="#FFFFFF" stroke-width="8"/>
            <circle cx="50" cy="50" r="14" fill="#E5AC2F"/>
        </svg>`
    },
    {
        id: "lavender",
        name: "Lavender",
        category: "persahabatan",
        meaning: "Ketenangan & Keanggunan",
        priceSatuan: 15000,
        priceBuket: 140000,
        desc: "Aroma menenangkan jiwa dengan warna ungu pastel yang mempesona.",
        svgArt: `<svg viewBox="0 0 100 100" width="100" height="100">
            <circle cx="50" cy="25" r="8" fill="#A485B8"/>
            <circle cx="45" cy="40" r="9" fill="#A485B8"/>
            <circle cx="55" cy="40" r="9" fill="#A485B8"/>
            <circle cx="50" cy="55" r="10" fill="#A485B8"/>
            <line x1="50" y1="60" x2="50" y2="90" stroke="#4A7C59" stroke-width="4"/>
        </svg>`
    }
];

// State Studio Custom Buket
let userBouquet = {};
flowersData.forEach(f => userBouquet[f.id] = 0);

// Inisialisasi Tampilan Katalog
function renderCatalog(filter = 'all') {
    const grid = document.getElementById('flowerGrid');
    grid.innerHTML = '';

    const filtered = filter === 'all' ? flowersData : flowersData.filter(f => f.category === filter);

    filtered.forEach(flower => {
        const card = document.createElement('div');
        card.className = 'flower-card';
        card.innerHTML = `
            <div class="flower-img-box">${flower.svgArt}</div>
            <div class="flower-info">
                <h4>${flower.name}</h4>
                <span class="meaning-tag">✨ ${flower.meaning}</span>
                <p class="flower-desc">${flower.desc}</p>
                <div class="flower-price">Rp ${flower.priceSatuan.toLocaleString('id-ID')} / tangkai</div>
                <button class="btn-primary" onclick="addFlowerToStudio('${flower.id}')">+ Pilih Bunga Ini</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Inisialisasi Kontrol Studio Custom Buket
function renderStudioSelector() {
    const selector = document.getElementById('bouquetSelector');
    selector.innerHTML = '';

    flowersData.forEach(flower => {
        const item = document.createElement('div');
        item.className = 'selector-item';
        item.innerHTML = `
            <span>${flower.name}</span>
            <div class="qty-controls">
                <button class="qty-btn" onclick="updateQty('${flower.id}', -1)">-</button>
                <span id="qty-${flower.id}">${userBouquet[flower.id]}</span>
                <button class="qty-btn" onclick="updateQty('${flower.id}', 1)">+</button>
            </div>
        `;
        selector.appendChild(item);
    });
    updateStudioPreview();
}

function updateQty(flowerId, change) {
    const currentTotal = Object.values(userBouquet).reduce((a, b) => a + b, 0);
    if (change > 0 && currentTotal >= 12) {
        alert("Maksimal 12 tangkai untuk satu rangkaian buket custom!");
        return;
    }
    
    if (userBouquet[flowerId] + change >= 0) {
        userBouquet[flowerId] += change;
        document.getElementById(`qty-${flowerId}`).innerText = userBouquet[flowerId];
        updateStudioPreview();
    }
}

function addFlowerToStudio(flowerId) {
    updateQty(flowerId, 1);
    document.getElementById('studio').scrollIntoView({ behavior: 'smooth' });
}

function updateStudioPreview() {
    const stemsGroup = document.getElementById('svgStems');
    const headsGroup = document.getElementById('svgFlowerHeads');
    stemsGroup.innerHTML = '';
    headsGroup.innerHTML = '';

    let totalPrice = 0;
    let totalStems = 0;
    let summaryTextArray = [];

    const purchaseType = document.querySelector('input[name="purchaseType"]:checked').value;
    const wrapping = document.querySelector('input[name="wrapping"]:checked').value;

    let index = 0;
    flowersData.forEach(flower => {
        const qty = userBouquet[flower.id];
        if (qty > 0) {
            totalStems += qty;
            if (purchaseType === 'satuan') {
                totalPrice += qty * flower.priceSatuan;
            } else {
                totalPrice += flower.priceBuket; // Estimasi paket buket
            }
            summaryTextArray.push(`${qty}x ${flower.name}`);

            // Render visual SVG sederhana di live preview
            for (let i = 0; i < qty; i++) {
                const offsetX = (index * 12) - 40 + (i * 6);
                const offsetY = 120 + (i * 4);
                stemsGroup.innerHTML += `<line x1="150" y1="280" x2="${150 + offsetX}" y2="${100 + offsetY}" />`;
                headsGroup.innerHTML += `<g transform="translate(${140 + offsetX}, ${90 + offsetY}) scale(0.35)">${flower.svgArt}</g>`;
            }
            index++;
        }
    });

    // Sesuaikan warna pembungkus di SVG berdasarkan pilihan
    const wrapBack = document.getElementById('svgWrappingBack');
    const wrapFront = document.getElementById('svgWrappingFront');
    if (wrapping.includes('Sage')) {
        wrapBack.setAttribute('fill', '#C5D6C5');
        wrapFront.setAttribute('fill', '#E3ECD9');
    } else if (wrapping.includes('Buttercream')) {
        wrapBack.setAttribute('fill', '#FDF1D6');
        wrapFront.setAttribute('fill', '#FFF9E6');
    } else {
        wrapBack.setAttribute('fill', '#FBE0E6');
        wrapFront.setAttribute('fill', '#F5C6D0');
    }

    document.getElementById('studioPrice').innerText = `Rp ${totalPrice.toLocaleString('id-ID')} (${totalStems} Tangkai)`;

    // Update teks formulir otomatis
    const summaryBox = document.getElementById('orderSummaryText');
    if (totalStems > 0) {
        summaryBox.value = `Pilihan: ${summaryTextArray.join(', ')} | Tipe: ${purchaseType === 'satuan' ? 'Satuan' : 'Buket Utuh'} | Pembungkus: ${wrapping} | Total: Rp ${totalPrice.toLocaleString('id-ID')}`;
    } else {
        summaryBox.value = '';
    }
}

// Event Listeners untuk Filter Katalog
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        renderCatalog(e.target.dataset.filter);
    });
});

// Event Listeners Studio Perubahan Opsi
document.querySelectorAll('input[name="wrapping"], input[name="purchaseType"]').forEach(input => {
    input.addEventListener('change', updateStudioPreview);
});

document.getElementById('sendToOrderBtn').addEventListener('click', () => {
    document.getElementById('pesan').scrollIntoView({ behavior: 'smooth' });
});

// Submit Form ke WhatsApp
document.getElementById('orderForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const pemesan = document.getElementById('pemesan').value;
    const kontak = document.getElementById('kontak').value;
    const summary = document.getElementById('orderSummaryText').value;
    const ucapan = document.getElementById('kartuUcapan').value;

    if (!summary) {
        alert("Silakan pilih bunga terlebih dahulu di katalog atau studio buket!");
        return;
    }

    const message = `Halo Cha's Garden, saya ingin memesan buket bunga.%0A%0A*Nama:* ${pemesan}%0A*Kontak:* ${kontak}%0A*${summary}%0A*Pesan Kartu:* "${ucapan}"%0A%0AMohon konfirmasinya, terima kasih!`;
    window.open(`https://wa.me/6281234567890?text=${message}`, '_blank');
});

// Jalankan saat halaman dimuat
window.onload = () => {
    renderCatalog('all');
    renderStudioSelector();
};