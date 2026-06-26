// Variabel & Tipe Data
let nama = "Felix";   // gunakan 'nama' agar konsisten dengan console.log
let usia = 19;
const kota = "Ungaran";

console.log(nama, usia, kota);

// Operator
console.log(5 + 3);
console.log(5 === "5"); // hasilnya false karena tipe berbeda

// Kondisi
document.getElementById("btn-cek").addEventListener("click", function () {
    let nilai = Number(document.getElementById("input-nilai").value);
    // document.getElementById fungsinya mengambil element HTML berdasarkan ID
    let hasil;

    if (nilai >= 80) {
        hasil = "Nilai A";
    } else if (nilai >= 70) {
        hasil = "Nilai B";
    } else {
        hasil = "Tidak Lulus";
    }

    document.getElementById("hasil-kondisi").innerHTML = hasil;
});

// Perulangan
document.getElementById("btn-loop").addEventListener("click", function () {
    let teks = "";

    for (let i = 1; i <= 5; i++) {
        teks += "Angka " + i + "<br>";
    }

    document.getElementById("hasil-loop").innerHTML = teks;
});

// Fungsi dan Output
function sapa(nama) { // hapus tanda ; setelah parameter
    return "Halo, " + nama + "!"; // return: Mengembalikan nilai dari fungsi
}

document.getElementById("btn-alert").addEventListener("click", function () {
    alert("Ini adalah Alert");
});

document.getElementById("btn-tulis").addEventListener("click", function () {
    document.getElementById("hasil-output").innerHTML = sapa("Felix");
});

// DOM & Event
document.getElementById("btn-sapa").addEventListener("click", function () {
    let nama = document.getElementById("input-nama").value;
    document.getElementById("hasil-dom").innerHTML = "Halo, " + nama + "!";
});

// LocalStorage
localStorage.setItem("pengguna", "Felix");

// gunakan 'localStorage' dengan huruf besar S, dan key harus sama persis
console.log("localStorage:", localStorage.getItem("pengguna"));
