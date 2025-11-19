function toggleMenu() {
  document.getElementById("sidebar").classList.toggle("show");
}

function goToProfile() {
  alert("Masuk ke halaman profil...");
}

const jsonUrl = 'https://raw.githubusercontent.com/kyyou-ze/Data/refs/heads/main/Data.json';

fetch(jsonUrl)
  .then(res => {
    if (!res.ok) throw new Error('Network response not OK');
    return res.json();
  })
  .then(data => {
    // === SLIDER ===
    const slider = document.getElementById('slider');
    // Ambil maksimal 7 item pertama
    data.slice(0, 7).forEach(item => {
      const slide = `
        <div class="swiper-slide" onclick="location.href='desk.html?id=${item.id}'">
          <img src="${item.img}" alt="${item.title}" class="thumbs" />
          <div class="info-slide">
            <div class="tags"><span class="tagss">${item.genre1 || ''} ${item.genre2 || ''}</span></div>
            <div class="titles">${item.title}</div>
            <div class="metas"></div>
          </div>
        </div>
      `;
      slider.insertAdjacentHTML('beforeend', slide);
    });

    // === LATEST LIST ===
    const latestList = document.getElementById('latest-list');
    // Ambil 5 item terakhir, lalu balik urutan → terbaru di atas
    const latestItems = data.slice(-5).reverse();
    latestItems.forEach(item => {
      const div = document.createElement('div');
      div.className = 'popular-item';
      div.innerHTML = `
        <div onclick="location.href='desk.html?id=${item.id}'">
          <img src="${item.img}" alt="${item.title}">
          <div class="popular-info">
            <div class="title">${item.title}</div>
          </div>
        </div>
      `;
      latestList.appendChild(div);
    });

    // === SWIPER INIT ===
    const swiper = new Swiper('.mySwiper', {
      slidesPerView: 'auto',
      spaceBetween: 20,
      loop: true,
      speed: 1000,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      effect: 'slide',
    });
  })
  .catch(err => console.error('Error fetching JSON:', err));
