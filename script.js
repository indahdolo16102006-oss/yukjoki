const layanan = document.getElementById("layanan");
const jumlah = document.getElementById("jumlah");
const total = document.getElementById("total");
const nama = document.getElementById("nama");
const deadline = document.getElementById("deadline");

function hitung(){
let harga = 0;

if(layanan.value=="ketik") harga=4000;
if(layanan.value=="ppt") harga=2000;
if(layanan.value=="dokumen") harga=5000;

total.innerText = "Rp" + (harga * jumlah.value);
}

layanan.addEventListener("change",hitung);
jumlah.addEventListener("input",hitung);

function kirimWA(){

const file = document.getElementById("fileTugas").files[0];

if(nama.value=="" || jumlah.value=="" || layanan.value==""){
alert("Lengkapi data dulu ya 💖");
return;
}

let namaFile = file ? file.name : "Belum dilampirkan";

let pesan =
`Halo kak, saya mau order jasa:

Nama: ${nama.value}
Layanan: ${layanan.options[layanan.selectedIndex].text}
Jumlah: ${jumlah.value}
Deadline: ${deadline.value}
Total: ${total.innerText}

File: ${namaFile}
Saya akan kirim file setelah ini ya kak 📎
Terima kasih 💖`;

let nomor = "6285396980977"; // 🔴 GANTI DENGAN NOMOR WA KAMU

window.open("https://wa.me/"+6285396980977+"?text="+encodeURIComponent(pesan));
}