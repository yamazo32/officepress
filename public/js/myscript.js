
// トップページへの矢印がフェードイン
//
jQuery(function() {
    var pagetop = jQuery('.pagetop');
    jQuery(window).scroll(function () {
        if (jQuery(window).scrollTop() > 500) {
            pagetop.fadeIn();
        } else {
            pagetop.fadeOut();
        }
    });
    var gotop = jQuery('.go-top');
    gotop.click(function () {
        jQuery('body, html').animate({ scrollTop: 0 }, 500);
        return false;
    });
});

// ページ内リンクへのスルスルスクロール
// bootstrap4のnavtabsが使えなくなる。
//
// jQuery(function() {
//     jQuery('a[href^="#"]').click(function() {
//         var speed = 500;
//         var href = jQuery(this).attr("href");
//         var target = jQuery(href == "#" || href == "" ? 'html' : href);
//         var position = target.offset().top;
//         jQuery("html, body").animate({scrollTop:position}, speed, "swing");
//         return false;
//     });
// });

// // sticky-state-master
// //
// // position: stickyがブラウザで使えるかチェックするための関数
// function detectSticky() {
//   const div = document.createElement('div');
//   div.style.position = 'sticky';
//   // position: stickyがブラウザで使えればtrue、使えなければfalseを返す
//   return div.style.position.indexOf('sticky') !== -1;
// }

// // .stickyが指定されている要素に対してposition: stickyを適用させる関数
// function callStickyState() {
//   // position: stickyを適用させたい要素を引数に指定し、
//   // StickyStateをnewしてインスタンスを返す
//   return new StickyState(document.querySelectorAll('.sticky'));
// }

// // もしブラウザでposition: stickyが使えなければ、
// // callStickyState関数を呼び出す
// if (!detectSticky()) {
//   callStickyState();
// }
jQuery(function() {
  new StickyState(document.querySelectorAll('.sticky'));
});
