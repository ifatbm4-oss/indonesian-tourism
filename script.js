// Data transaksi bawaan (bisa langsung diproses atau diubah lewat form)
const DATA_TRANSAKSI_DEFAULT = {
  nama: 'Ifat Mardyah',
  email: 'ifatbm4@gmail.com',
  namaWisata: 'Pulau Ular',
  hargaWisata: 750000, // Rp 750.000 / orang
  jumlahOrang: 2,
  namaHotel: 'The Laguna Resort & Spa',
  hargaHotel: 2400000, // Rp 2.400.000 / malam
  jumlahMalam: 2,
  metodeBayar: 'Transfer Bank (Virtual Account)'
};

// Fungsi memformat angka menjadi mata uang Rupiah
function formatRupiah(angka) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(angka);
}

// Mengisi nilai awal form saat halaman dimuat
function isiFormOtomatis() {
  const inputNama = document.getElementById('namaWisatawan');
  const inputEmail = document.getElementById('emailWisatawan');
  const selectWisata = document.getElementById('pilihWisata');
  const inputOrang = document.getElementById('jumlahOrang');
  const selectHotel = document.getElementById('pilihHotel');
  const inputMalam = document.getElementById('jumlahMalam');
  const selectBayar = document.getElementById('metodeBayar');

  if (inputNama) inputNama.value = DATA_TRANSAKSI_DEFAULT.nama;
  if (inputEmail) inputEmail.value = DATA_TRANSAKSI_DEFAULT.email;
  if (inputOrang) inputOrang.value = DATA_TRANSAKSI_DEFAULT.jumlahOrang;
  if (inputMalam) inputMalam.value = DATA_TRANSAKSI_DEFAULT.jumlahMalam;
  if (selectBayar) selectBayar.value = DATA_TRANSAKSI_DEFAULT.metodeBayar;

  if (selectWisata) {
    const sudahAda = Array.from(selectWisata.options).some(
      (opt) => opt.dataset.nama === DATA_TRANSAKSI_DEFAULT.namaWisata
    );

    if (!sudahAda) {
      const opsiWisata = document.createElement('option');
      opsiWisata.value = String(DATA_TRANSAKSI_DEFAULT.hargaWisata);
      opsiWisata.dataset.nama = DATA_TRANSAKSI_DEFAULT.namaWisata;
      opsiWisata.textContent = `${DATA_TRANSAKSI_DEFAULT.namaWisata} - ${formatRupiah(DATA_TRANSAKSI_DEFAULT.hargaWisata)} / orang`;
      selectWisata.appendChild(opsiWisata);
    }

    for (let i = 0; i < selectWisata.options.length; i++) {
      if (selectWisata.options[i].dataset.nama === DATA_TRANSAKSI_DEFAULT.namaWisata) {
        selectWisata.selectedIndex = i;
        break;
      }
    }
  }

  if (selectHotel) {
    for (let i = 0; i < selectHotel.options.length; i++) {
      if (selectHotel.options[i].dataset.nama === DATA_TRANSAKSI_DEFAULT.namaHotel) {
        selectHotel.selectedIndex = i;
        break;
      }
    }
  }
}

// Fungsi utama untuk memproses data transaksi wisatawan
function prosesTransaksi(event) {
  event.preventDefault();

  const nama = document.getElementById('namaWisatawan').value.trim() || DATA_TRANSAKSI_DEFAULT.nama;
  const email = document.getElementById('emailWisatawan').value.trim() || DATA_TRANSAKSI_DEFAULT.email;

  const selectWisata = document.getElementById('pilihWisata');
  const hargaWisata = Number(selectWisata.value) || 0;
  const namaWisata =
    selectWisata.options[selectWisata.selectedIndex]?.dataset.nama || DATA_TRANSAKSI_DEFAULT.namaWisata;
  const jumlahOrang = Math.max(1, Number(document.getElementById('jumlahOrang').value) || 1);

  const selectHotel = document.getElementById('pilihHotel');
  const hargaHotel = Number(selectHotel.value) || 0;
  const namaHotel =
    selectHotel.options[selectHotel.selectedIndex]?.dataset.nama || DATA_TRANSAKSI_DEFAULT.namaHotel;
  const jumlahMalam = Math.max(0, Number(document.getElementById('jumlahMalam').value) || 0);

  const metodeBayar = document.getElementById('metodeBayar').value || DATA_TRANSAKSI_DEFAULT.metodeBayar;
  const wadahHasil = document.getElementById('hasilTransaksi');

  // Validasi minimal memilih wisata atau hotel
  if (hargaWisata === 0 && hargaHotel === 0) {
    alert('Silakan pilih minimal satu destinasi wisata atau hotel terlebih dahulu.');
    return;
  }

  // Perhitungan biaya
  const subtotalWisata = hargaWisata * jumlahOrang;
  const subtotalHotel = hargaHotel * jumlahMalam;
  const pajakLayanan = 0.1 * (subtotalWisata + subtotalHotel); // Pajak & layanan 10%
  const totalBayar = subtotalWisata + subtotalHotel + pajakLayanan;

  // Membuat kode booking unik sederhana
  const kodeBooking = 'IDN-' + Math.floor(100000 + Math.random() * 900000);

  // Menampilkan ringkasan transaksi ke halaman
  wadahHasil.innerHTML = `
    <h3>Ringkasan &amp; Bukti Transaksi</h3>
    <div class="receipt-item"><span>Kode Booking</span><strong>${kodeBooking}</strong></div>
    <div class="receipt-item"><span>Nama Wisatawan</span><span>${nama}</span></div>
    <div class="receipt-item"><span>Email</span><span>${email}</span></div>
    <div class="receipt-item"><span>Destinasi (${jumlahOrang} org)</span><span>${namaWisata}</span></div>
    <div class="receipt-item"><span>Subtotal Wisata</span><span>${formatRupiah(subtotalWisata)}</span></div>
    <div class="receipt-item"><span>Hotel (${jumlahMalam} malam)</span><span>${namaHotel}</span></div>
    <div class="receipt-item"><span>Subtotal Hotel</span><span>${formatRupiah(subtotalHotel)}</span></div>
    <div class="receipt-item"><span>Pajak &amp; Layanan (10%)</span><span>${formatRupiah(pajakLayanan)}</span></div>
    <div class="receipt-item"><span>Metode Pembayaran</span><span>${metodeBayar}</span></div>
    <div class="receipt-total"><span>Total Pembayaran</span><span>${formatRupiah(totalBayar)}</span></div>
    <div class="status-success">Transaksi berhasil diproses! E-ticket telah dikirim ke ${email}.</div>
  `;
}

// Jalankan pengisian form otomatis saat halaman siap dan hubungkan ke event submit
window.addEventListener('DOMContentLoaded', isiFormOtomatis);
document.getElementById('formTransaksi').addEventListener('submit', prosesTransaksi);