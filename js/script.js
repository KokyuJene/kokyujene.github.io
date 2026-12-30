// DOM読み込み後に実行
document.addEventListener("DOMContentLoaded", () => {
  // 年の表示
  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // カウント取得
  const countElement = document.getElementById('count');
  if (countElement) {
    fetch('https://script.google.com/macros/s/AKfycbydDLtlQTxlvrm2t9eH0jqs01awiKKPn23kOknQ44eF095C2rm1ZjABGZG-2obDKW1T/exec')
      .then(res => res.json())
      .then(data => {
        countElement.innerText = data.count + '';
      })
      .catch(err => {
        countElement.innerText = '取得失敗';
        console.error(err);
      });
  }

  // 隠し画像のスポーン機能
  function spawnHiddenImage() {
    const img = document.createElement('img');
    img.src = 'https://kokyujene.super-hiko14.com/images/hidden.webp';
    img.className = 'hidden-image';
    img.alt = '';
    img.style.position = 'fixed';
    img.style.zIndex = '9999';
    img.style.cursor = 'pointer';
    img.style.transition = 'all 1s ease';

    // 画面サイズに応じて大きさを調整
    if (window.innerWidth > 1024) { 
      img.style.width = '25px';
      img.style.height = '25px';
    } else {
      img.style.width = '10px';
      img.style.height = '10px';
    }

    // ランダムな左右配置と高さ
    const side = Math.random() < 0.5 ? 'left' : 'right';
    const y = Math.random() * (window.innerHeight - parseInt(img.style.height) - 40) + 20;

    img.style.top = `${y}px`;
    if (side === 'left') {
      img.style.left = '10px';
      img.style.right = '';
    } else {
      img.style.right = '10px';
      img.style.left = '';
    }

    document.body.appendChild(img);

    // クリック時の処理
    img.addEventListener('click', () => {
      const sound = new Audio('https://kokyujene.super-hiko14.com/sounds/success.ogg');
      sound.play().catch(err => console.log('音声再生エラー:', err));

      // アニメーション
      img.style.transform = 'scale(3) rotate(720deg)';
      img.style.opacity = '0';

      // 削除して10秒後に再出現
      setTimeout(() => {
        img.remove();
        setTimeout(spawnHiddenImage, 10000);
      }, 1000);
    });
  }

  // 最初の1回生成
  spawnHiddenImage();

  // テーマ切り替え
  const themeIcons = document.querySelectorAll('.theme-toggle-icon');
  if (themeIcons.length) {
    function applyTheme(isDark) {
      document.documentElement.classList.toggle('dark', isDark);
      themeIcons.forEach(icon => {
        icon.src = isDark 
          ? 'https://kokyujene.super-hiko14.com/images/sun.webp' 
          : 'https://kokyujene.super-hiko14.com/images/moon.webp';
      });
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    }

    applyTheme(localStorage.getItem('theme') === 'dark');

    // クリックで切り替え
    themeIcons.forEach(icon => {
      icon.setAttribute('role', 'button');
      icon.setAttribute('tabindex', '0');
      icon.addEventListener('click', () => {
        applyTheme(!document.documentElement.classList.contains('dark'));
      });
      icon.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          icon.click();
        }
      });
    });
  }

  // 今いるページ
  document.querySelectorAll('.list a, .mobile-menu a, .body-header a').forEach(a => {
    const path = new URL(a.href).pathname;
    if (path === '/' ? location.pathname === '/' : location.pathname.startsWith(path)) {
      a.classList.add('now');
      a.setAttribute('aria-current', 'page');
    }
  });

  // モバイルメニュー
  const menuIcon = document.querySelector(".menu-icon");
  const closeIcon = document.querySelector(".close-icon");
  const mobileMenu = document.getElementById("mobileMenu");

  if (menuIcon && closeIcon && mobileMenu) {
    function openMenu() {
      mobileMenu.classList.add("active");
      document.body.classList.add("menu-open");
      menuIcon.classList.add("hidden");
      closeIcon.classList.add("show");
      menuIcon.setAttribute("aria-hidden", "true");
      closeIcon.setAttribute("aria-hidden", "false");
      mobileMenu.setAttribute("aria-hidden", "false");
    }

    function closeMenu() {
      mobileMenu.classList.remove("active");
      document.body.classList.remove("menu-open");
      menuIcon.classList.remove("hidden");
      closeIcon.classList.remove("show");
      menuIcon.setAttribute("aria-hidden", "false");
      closeIcon.setAttribute("aria-hidden", "true");
      mobileMenu.setAttribute("aria-hidden", "true");
    }

    menuIcon.addEventListener("click", openMenu);
    closeIcon.addEventListener("click", closeMenu);

    mobileMenu.addEventListener("click", (e) => {
      if (e.target === mobileMenu) closeMenu();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileMenu.classList.contains("active")) {
        closeMenu();
      }
    });
  }

  // 画像の拡大
  const imgOverlay = document.getElementById("imgOverlay");
  const newsImgs = [...document.querySelectorAll(".news-img")];
  if (imgOverlay && newsImgs.length) {
    const overlayImg = document.getElementById("overlayImg");
    const nav = document.createElement("div");
    nav.className = "overlay-nav";
    nav.innerHTML = '<button type="button" aria-label="前の画像">«</button><span></span><button type="button" aria-label="次の画像">»</button>';
    let now = 0;

    function showImg(n) {
      now = (n + newsImgs.length) % newsImgs.length;
      overlayImg.src = newsImgs[now].src;
      nav.querySelector("span").textContent = `${now + 1} / ${newsImgs.length}`;
    }

    if (newsImgs.length > 1) imgOverlay.appendChild(nav);
    nav.firstChild.addEventListener("click", () => showImg(now - 1));
    nav.lastChild.addEventListener("click", () => showImg(now + 1));

    newsImgs.forEach((img, i) => {
      img.setAttribute("role", "button");
      img.setAttribute("tabindex", "0");
      img.addEventListener("click", () => {
        imgOverlay.classList.remove("big-img");
        showImg(i);
      });
      img.addEventListener("keydown", (e) => {
        if (e.key === "Enter") img.click();
      });
    });

    overlayImg.addEventListener("click", () => {
      imgOverlay.classList.toggle("big-img");
    });

    document.getElementById("closeOverlay").addEventListener("click", () => {
      imgOverlay.classList.remove("big-img");
    });

    document.addEventListener("keydown", (e) => {
      if (!imgOverlay.style.display || imgOverlay.style.display === "none") return;
      if (e.key === "ArrowLeft") showImg(now - 1);
      if (e.key === "ArrowRight") showImg(now + 1);
      if (e.key === "Escape") {
        imgOverlay.classList.remove("big-img");
        imgOverlay.style.display = "none";
      }
    });
  }

  // 記事の日付と前後の記事
  const newsNav = document.querySelector(".news-nav");
  if (newsNav) {
    fetch("/news/news.json")
      .then(res => res.json())
      .then(data => {
        const i = data.findIndex(item => location.pathname.includes(item.link));
        if (i === -1) return;

        const info = document.querySelector(".news-info");
        if (info) info.innerHTML = `<span>${data[i].date}</span><span class="${data[i].category}">» ${data[i].category} «</span>`;

        const link = (item, name, text) => item
          ? `<a href="${item.link}/" class="${name}"><span>${text}</span>${wrapWords(item.title.replace(" | NEWS", ""))}</a>`
          : "";
        newsNav.innerHTML = link(data[i - 1], "prev", "« 前の記事") + link(data[i + 1], "next", "次の記事 »");
      })
      .catch(err => console.error("ニュース取得エラー:", err));
  }

  // ヘッダーの表示/非表示
  const target = document.getElementById('targetElement');
  const header = document.getElementById('mainHeader');

  if (target && header) {
    const headerOptions = {
      rootMargin: '0px',
      threshold: 0
    };

    const headerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          header.classList.add('hidden');
          header.classList.remove('visible');
        } else {
          header.classList.remove('hidden');
          header.classList.add('visible');
        }
      });
    };

    const headerObserver = new IntersectionObserver(headerCallback, headerOptions);
    headerObserver.observe(target);
  }

  if (header) {
    const shrinkHeader = () => header.classList.toggle('small', window.scrollY > 80);
    window.addEventListener('scroll', shrinkHeader, { passive: true });
    shrinkHeader();
  }

  // フェードインアニメーション
  const fadeInObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      } else {
        entry.target.classList.remove('show');
      }
    });
  });

  document.querySelectorAll('.fade-in').forEach(el => fadeInObserver.observe(el));
});

// 題名の改行
function wrapWords(text) {
  if (!window.Intl || !Intl.Segmenter) return text;
  const words = [];
  for (const { segment } of new Intl.Segmenter('ja', { granularity: 'word' }).segment(text)) {
    const last = words.length - 1;
    if (last >= 0 && (/^[ぁ-んー!?！？。、,.･・」』】)”"™~～〟\u00a0]+$/.test(segment) || /[「『【(“〝\u00a0]$/.test(words[last]))) words[last] += segment;
    else words.push(segment);
  }
  return words.join('<wbr>').replace(/™/g, '&#8288;™');
}

document.querySelectorAll('main h1, main h2, .my-box > button').forEach(el => {
  const texts = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (texts.nextNode()) if (texts.currentNode.data.trim()) nodes.push(texts.currentNode);
  nodes.forEach(node => {
    const box = document.createElement('template');
    box.innerHTML = wrapWords(node.data.replace(/&/g, '&amp;').replace(/</g, '&lt;'));
    node.replaceWith(box.content);
  });
});

// 戻るボタン機能(グローバルスコープに配置)
function goBack() {
  if (
    document.referrer.includes("kokyujene.super-hiko14.com") ||
    document.referrer.includes("kokyujene.github.io")
  ) {
    history.back();
  } else if (location.pathname.startsWith("/members/")) {
    window.location.href = "https://kokyujene.super-hiko14.com/members/";
  } else {
    window.location.href = "https://kokyujene.super-hiko14.com/";
  }
}