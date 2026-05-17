const perintah = [
    { nama: "ls", kategori: "File", deskripsi: "Menampilkan daftar file di direktori", contoh: "ls -la" },
    { nama: "cd", kategori: "File", deskripsi: "Berpindah direktori", contoh: "cd /home/user" },
    { nama: "mkdir", kategori: "File", deskripsi: "Membuat direktori baru", contoh: "mkdir folder-baru" },
    { nama: "rm", kategori: "File", deskripsi: "Menghapus file atau direktori", contoh: "rm -rf folder" },
    { nama: "cp", kategori: "File", deskripsi: "Menyalin file atau direktori", contoh: "cp file.txt /home/" },
    { nama: "mv", kategori: "File", deskripsi: "Memindahkan atau rename file", contoh: "mv lama.txt baru.txt" },
    { nama: "ping", kategori: "Jaringan", deskripsi: "Mengecek koneksi ke alamat tertentu", contoh: "ping google.com" },
    { nama: "ip", kategori: "Jaringan", deskripsi: "Menampilkan informasi jaringan", contoh: "ip link show" },
    { nama: "curl", kategori: "Jaringan", deskripsi: "Mengambil data dari URL", contoh: "curl https://example.com" },
    { nama: "uname", kategori: "Sistem", deskripsi: "Menampilkan informasi kernel", contoh: "uname -r" },
    { nama: "sudo", kategori: "Sistem", deskripsi: "Menjalankan perintah sebagai superuser", contoh: "sudo apt update" },
    { nama: "reboot", kategori: "Sistem", deskripsi: "Merestart sistem", contoh: "sudo reboot" },
    { nama: "dmesg", kategori: "Sistem", deskripsi: "Menampilkan log kernel", contoh: "sudo dmesg | tail -20" },
    { nama: "chmod", kategori: "Hak Akses", deskripsi: "Mengubah hak akses file", contoh: "chmod 755 file.sh" },
    { nama: "chown", kategori: "Hak Akses", deskripsi: "Mengubah pemilik file", contoh: "chown user:user file.txt" },
]

let kategoriAktif = "Semua"

function renderKartu(data) {
    const container = document.getElementById("card-container")
    container.innerHTML = ""

    data.forEach(item => {
        container.innerHTML += `
            <div class="card">
                <h3>${item.nama}</h3>
                <span class="badge">${item.kategori}</span>
                <p>${item.deskripsi}</p>
                <code>$ ${item.contoh}</code>
            </div>
        `
    })
}

function filter(kategori) {
    kategoriAktif = kategori

    document.querySelectorAll(".filter-btn button").forEach(btn => {
        btn.classList.remove("aktif")
        if (btn.textContent === kategori) btn.classList.add("aktif")
    })

    const keyword = document.getElementById("search").value.toLowerCase()
    tampilkan(keyword, kategori)
}

function tampilkan(keyword, kategori) {
    const hasil = perintah.filter(item => {
        const cocokKategori = kategori === "Semua" || item.kategori === kategori
        const cocokKeyword = item.nama.toLowerCase().includes(keyword) || 
                             item.deskripsi.toLowerCase().includes(keyword)
        return cocokKategori && cocokKeyword
    })
    renderKartu(hasil)
}

document.getElementById("search").addEventListener("input", function() {
    tampilkan(this.value.toLowerCase(), kategoriAktif)
})

document.querySelectorAll(".filter-btn button").forEach(btn => {
    btn.addEventListener("click", function() {
        filter(this.textContent)
    })
})

filter("Semua")