// ===================================================
// 動きを付けるためのJavaScript
// （// から右は「コメント」。メモ書きなので、動きには関係ない）
// ===================================================


// ===== 【動き：ヘッダーの固定】スクロールしたらヘッダーに影を付ける =====

const header = document.querySelector('.header'); // ページの中から class="header" の部品をさがして、header という名前の入れ物に入れる

window.addEventListener('scroll', function () {   // 画面がスクロールされるたびに、{ } の中を動かす
  if (window.scrollY > 0) {                       // もし、ページが一番上から少しでも下にスクロールされていたら
    header.classList.add('is-scrolled');          // ヘッダーに is-scrolled という class を付ける（CSSで影が付く）
  } else {                                        // そうでなければ（一番上にいるときは）
    header.classList.remove('is-scrolled');       // ヘッダーから is-scrolled を外す（影が消える）
  }
});


// ===== 【動き：ふわっと表示】画面に入った部品を、ふわっと表示する =====

const fadeItems = document.querySelectorAll('.fadein'); // class="fadein" が付いた部品を、ぜんぶさがして入れる

const observer = new IntersectionObserver(function (entries) { // IntersectionObserver は「部品が画面に入ったか」を見はってくれる係
  entries.forEach(function (entry) {              // 見はっている部品を、1つずつ順番に調べる
    if (entry.isIntersecting) {                   // もし、その部品が画面に入っていたら
      entry.target.classList.add('is-show');      // その部品に is-show という class を足す（CSSで表示される）
      observer.unobserve(entry.target);           // 1回表示したら、もう見はるのをやめる（何回もふわっとしないように）
    }
  });
}, {
  threshold: 0.1                                  // 部品の10%が画面に入ったら「入った」とする
});

fadeItems.forEach(function (item) {               // fadein の部品を1つずつ
  observer.observe(item);                         // 見はり係に「この部品を見はって」とたのむ
});


// ===== 【動き：スマホのメニュー】三本線のボタンで、メニューを開け閉めする =====

const hamburger = document.querySelector('.hamburger'); // 三本線のボタンをさがして、hamburger という入れ物に入れる
const navLinks = document.querySelectorAll('.nav a');   // メニューの中のリンクを、ぜんぶさがして入れる
// header は、上の「ヘッダーの固定」で、もう入れ物に入れてあるので、そのまま使う

hamburger.addEventListener('click', function () {      // 三本線のボタンが押されたら、{ } の中を動かす
  header.classList.toggle('is-open');                  // ヘッダーに is-open を「付いていなければ付ける・付いていれば外す」（CSSでメニューが開く／閉じる）

  const isOpen = header.classList.contains('is-open'); // 今 is-open が付いているか調べる。付いていれば true（はい）、なければ false（いいえ）が入る
  hamburger.setAttribute('aria-expanded', isOpen);     // ボタンの aria-expanded を、開いていれば "true"、閉じていれば "false" に書きかえる
  hamburger.setAttribute('aria-label', isOpen ? 'メニューを閉じる' : 'メニューを開く'); // 開いているときは「閉じる」、閉じているときは「開く」と読み上げられるようにする（? の左が true のとき、: の右が false のとき）
});

navLinks.forEach(function (link) {                     // メニューの中のリンクを、1つずつ
  link.addEventListener('click', function () {         // そのリンクが押されたら
    header.classList.remove('is-open');                // ヘッダーから is-open を外す（メニューが閉じる。移動しながら閉じるので、じゃまにならない）
    hamburger.setAttribute('aria-expanded', 'false');  // 「閉じています」という印にもどす
    hamburger.setAttribute('aria-label', 'メニューを開く'); // 読み上げも「開く」にもどす
  });
});


// ===== 【動き：トップへ戻るボタン】少しスクロールしたら、右下にボタンを出す =====

const pagetop = document.querySelector('.pagetop'); // 右下のボタンをさがして、pagetop という入れ物に入れる

window.addEventListener('scroll', function () {     // 画面がスクロールされるたびに、{ } の中を動かす
  if (window.scrollY > 600) {                       // もし、一番上から600pxより下までスクロールしていたら（メインビジュアルを通りすぎたあたり）
    pagetop.classList.add('is-visible');            // is-visible を付ける（CSSでボタンが見える）
  } else {                                          // そうでなければ
    pagetop.classList.remove('is-visible');         // is-visible を外す（ボタンが消える）
  }
});
