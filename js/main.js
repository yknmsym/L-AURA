$(function () {
  /*=================================================
  ハンバーガーメニュー
  ===================================================*/
  $(".header-icons").on("click", function () {
    // headerにopenクラスがあるか判定する
    if ($("header").hasClass("open")) {
      // headerにopenクラスが存在する場合、openクラスを削除する
      $("header").removeClass("open");
    } else {
      // headerにopenクラスが存在しない場合、openクラスを加える
      $("header").addClass("open");
    }
  });

    $(".main-nav").on("click", function () {
    // headerにopenクラスがあるか判定する
      $("header").removeClass("open");
  });

});
