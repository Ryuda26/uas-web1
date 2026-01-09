function validasiTransaksi() {
    let nama = document.getElementById("nama").value.trim();
    let jumlah = document.getElementById("jumlah").value.trim();
    let kategori = document.getElementById("kategori").value;

    if (nama === "" || jumlah === "" || kategori === "") {
        alert("Semua data transaksi wajib diisi!");
        return false;
    }

    alert("Transaksi berhasil disimpan.");
    return true;
}
