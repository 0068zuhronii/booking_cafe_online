const MAX_MEJA = 10; // maksimal meja tersedia
let bookings = [];

// Login Customer / Admin
function login(){
    const role = document.getElementById("role").value;

    document.getElementById("customer").classList.add("hidden");
    document.getElementById("admin").classList.add("hidden");

    if(role === "customer"){
        document.getElementById("customer").classList.remove("hidden");
        tampilCustomer();
    } else {
        document.getElementById("admin").classList.remove("hidden");
        tampilAdmin();
    }
}

// Buat booking baru
function buatBooking(){
    const name = document.getElementById("username").value.trim();
    const tgl = tanggal.value;
    const j = jam.value;
    const o = orang.value;

    // Validasi semua field wajib diisi
    if(!name || !tgl || !j || !o){
        alert("Semua field booking harus diisi terlebih dahulu 😅");
        return;
    }

    // Validasi jumlah orang maksimal 8
    if(o > 8){
        alert("Jumlah orang maksimal 8 orang 😅");
        return;
    }

    // Validasi tanggal tidak boleh lewat
    const today = new Date();
    const inputDate = new Date(tgl);
    inputDate.setHours(0,0,0,0);
    today.setHours(0,0,0,0);
    if(inputDate < today){
        alert("Tanggal sudah lewat, pilih tanggal yang valid 😅");
        return;
    }

    // Validasi jam tidak boleh lewat 22:00
    const [hour, minute] = j.split(":").map(Number);
    if(hour > 22 || (hour === 22 && minute > 0)){
        alert("Cafe tutup jam 22:00, pilih jam sebelum jam 22:00 😅");
        return;
    }

    // Cek batas maksimal meja
    if(bookings.length >= MAX_MEJA){
        alert("Maaf, semua meja sudah penuh 😭");
        return;
    }

    // Tambah booking baru
    const data = {
        nama: name,
        tanggal: tgl,
        jam: j,
        orang: o,
        status: "Menunggu"
    };
    bookings.push(data);
    tampilCustomer();
    tampilAdmin();
    alert("Booking berhasil ☕");
}

// Tampilkan booking Customer
function tampilCustomer(){
    const list = document.getElementById("customerList");
    list.innerHTML = "";

    if(bookings.length === 0){
        list.innerHTML = "<li>Belum ada booking ☕</li>";
        return;
    }

    bookings.forEach((b,i) => {
        list.innerHTML += `
        <li>
        <b>${b.nama}</b><br>
        Meja #${i+1}<br>
        📅 ${b.tanggal}<br>
        ⏰ ${b.jam}<br>
        👥 ${b.orang} orang<br>
        <b>${b.status}</b>
        </li>`;
    });

    autoScroll("customerList");
}

// Tampilkan booking Admin
function tampilAdmin(){
    const list = document.getElementById("adminList");
    list.innerHTML = "";

    if(bookings.length === 0){
        list.innerHTML = "<li>Belum ada booking 😴</li>";
        return;
    }

    bookings.forEach((b,i) => {
        list.innerHTML += `
        <li>
        <b>${b.nama}</b><br>
        Meja #${i+1}<br>
        📅 ${b.tanggal}<br>
        ⏰ ${b.jam}<br>
        👥 ${b.orang} orang<br>
        <b>${b.status}</b><br>
        ${b.status === "Menunggu" ? `<button onclick="konfirmasi(${i})">Konfirmasi</button>` : "✅ Dikonfirmasi"}
        </li>`;
    });

    autoScroll("adminList");
}

// Konfirmasi booking Admin
function konfirmasi(i){
    bookings[i].status = "Dikonfirmasi";
    tampilAdmin();
    tampilCustomer();
}

// Auto-scroll ke bawah
function autoScroll(id){
    const list = document.getElementById(id);
    list.parentElement.scrollTop = list.parentElement.scrollHeight;
}

// Background love animasi
function love(){
    const bg = document.getElementById("loveBg");
    const span = document.createElement("span");
    span.className = "love";
    span.innerHTML = "❤";
    span.style.left = Math.random() * 100 + "vw";
    span.style.fontSize = (12 + Math.random() * 20) + "px";
    span.style.animationDuration = (6 + Math.random() * 6) + "s";
    bg.appendChild(span);
    setTimeout(() => span.remove(), 12000);
}
setInterval(love, 500);
