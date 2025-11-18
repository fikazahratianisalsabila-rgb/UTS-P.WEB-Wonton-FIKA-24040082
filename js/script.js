// === FUNGSI UNTUK FEATHER ICONS ===
feather.replace();

// === VARIABEL GLOBAL ===
const keranjangJumlah = document.querySelector('.keranjang-jumlah');
const keranjangTotal = document.querySelector('.keranjang-total');
const shoppingCart = document.querySelector('.shopping-cart');
const cartButton = document.querySelector('#shopping-cart-button');

// Ambil keranjang dari localStorage jika ada
let keranjang = JSON.parse(localStorage.getItem('keranjang')) || [];

// === FUNGSI RENDER KERANJANG ===
function renderKeranjang() {
  shoppingCart.innerHTML = '';
  let total = 0;

  if (keranjang.length === 0) {
    shoppingCart.innerHTML = '<p class="empty-cart">Keranjang masih kosong 🍜</p>';
  } else {
    keranjang.forEach((item) => {
      total += item.harga;

      const cartItem = document.createElement('div');
      cartItem.classList.add('cart-item');

      cartItem.innerHTML = `
        <img src="${item.gambar}" alt="${item.nama}" />
        <div class="item-detail">
          <h3>${item.nama}</h3>
          <p>Level Pedas: ${item.level}</p>
          <div class="item-price">Rp ${item.harga.toLocaleString('id-ID')}</div>
        </div>
        <i data-feather="trash-2" class="remove-item"></i>
      `;

      // === HAPUS ITEM DARI KERANJANG ===
      cartItem.querySelector('.remove-item').addEventListener('click', () => {
        keranjang = keranjang.filter((i) => i.id !== item.id);
        updateLocalStorage();
        renderKeranjang();
      });

      shoppingCart.appendChild(cartItem);
    });

    // === TOMBOL HAPUS SEMUA PESANAN ===
    const btnHapusSemua = document.createElement('button');
    btnHapusSemua.textContent = '🗑️ Hapus Semua Pesanan';
    btnHapusSemua.classList.add('btn-hapus-semua');
    btnHapusSemua.addEventListener('click', () => {
      if (confirm('Apakah kamu yakin ingin menghapus semua pesanan?')) {
        keranjang = [];
        updateLocalStorage();
        renderKeranjang();
      }
    });
    shoppingCart.appendChild(btnHapusSemua);

    // === TOMBOL PESAN SEKARANG ===
    const btnPesanSekarang = document.createElement('button');
    btnPesanSekarang.classList.add('btn-pesan-sekarang');
    btnPesanSekarang.innerHTML = '<i data-feather="send"></i> Pesan Sekarang';
    shoppingCart.appendChild(btnPesanSekarang);

    // Event klik tombol pesan
    btnPesanSekarang.addEventListener('click', () => {
      let pesan = 'Halo! Saya ingin memesan:\n\n';
      keranjang.forEach((item) => {
        pesan += `- ${item.nama} (Level ${item.level}) - Rp ${item.harga.toLocaleString('id-ID')}\n`;
      });
      pesan += `\nTotal: Rp ${total.toLocaleString('id-ID')}`;
      pesan += '\n\nTerima kasih 🙏';

      const nomorWA = '082329414484'; 
      const waURL = `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`;
      window.open(waURL, '_blank');
    });
  }

  // Update total dan jumlah item
  keranjangJumlah.textContent = keranjang.length;
  keranjangTotal.textContent = total.toLocaleString('id-ID');

  feather.replace();
}

// === FUNGSI UPDATE LOCALSTORAGE ===
function updateLocalStorage() {
  localStorage.setItem('keranjang', JSON.stringify(keranjang));
}

// === TAMBAH ITEM KE KERANJANG ===
const btnAddItems = document.querySelectorAll('.btn-add');

btnAddItems.forEach((btn) => {
  btn.addEventListener('click', () => {
    const menuCard = btn.closest('.menu-card');
    const nama = menuCard.querySelector('.menu-card-title').textContent;
    const hargaText = menuCard.querySelector('.menu-card-price').textContent;
    const harga = parseInt(hargaText.replace(/[^\d]/g, '')) || 0;
    const levelSelect = menuCard.querySelector('.level-select');
    const levelValue = levelSelect.value;
    const gambar = menuCard.querySelector('img').src;

    // === KONVERSI LEVEL KE TEKS ===
    let level;
    switch (levelValue) {
      case "0":
        level = "Tidak Pedas";
        break;
      case "1":
        level = "Level 1";
        break;
      case "2":
        level = "Level 2";
        break;
      case "3":
        level = "Level 3";
        break;
      default:
        level = "Normal";
    }

    const item = { id: Date.now(), nama, harga, level, gambar };

    keranjang.push(item);
    updateLocalStorage();
    renderKeranjang();

    // otomatis tampilkan keranjang saat tambah item
    shoppingCart.classList.add('active');
  });
});


// === TOMBOL UNTUK TAMPIL/SEMBUNYIKAN KERANJANG ===
cartButton.addEventListener('click', () => {
  shoppingCart.classList.toggle('active');
});

// === RENDER ULANG KERANJANG SAAT HALAMAN DIMUAT ===
window.addEventListener('load', () => {
  renderKeranjang();
});

// === FEATHER ICON ===
feather.replace();

// === FUNGSI SEARCH ===
const searchButton = document.querySelector('#search-button');
const searchForm = document.querySelector('#search-form');
const searchBox = document.querySelector('#search-box');
const closeSearch = document.querySelector('#close-search');
const menuCards = document.querySelectorAll('.menu-card');

// Saat klik ikon search di navbar
searchButton.addEventListener('click', (e) => {
  e.preventDefault();
  searchForm.classList.toggle('active');
  searchBox.focus();
});

// Saat klik tombol X di search
closeSearch.addEventListener('click', (e) => {
  e.preventDefault();
  searchForm.classList.remove('active');
  searchBox.value = '';
  filterMenu('');
});

// Fungsi untuk filter menu berdasarkan keyword
function filterMenu(keyword) {
  const searchValue = keyword.toLowerCase().trim();
  menuCards.forEach((card) => {
    const title = card.querySelector('.menu-card-title').textContent.toLowerCase();
    card.style.display = title.includes(searchValue) ? 'block' : 'none';
  });
}

// Jalankan filter saat mengetik
searchBox.addEventListener('input', () => {
  filterMenu(searchBox.value);
});
