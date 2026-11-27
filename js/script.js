$(window).scroll(function() {
    var a=$('html,body').scrollTop();
    console.log(a);
    });
    
    $('#to-top').hide();
        //スクロールが100に達したらボタン表示
        $(window).scroll(function () {
            if ($(this).scrollTop() > 100) {
                $('#to-top').fadeIn();
            } else {
                $('#to-top').fadeOut();
            }
        });
    
    
    
    $(function() {
      $('#to-top').on('click', function () {
        $('html,body').animate({ scrollTop: 0 });
        });
    
        $('#btn').on('click',function(){
                      $('#menu-box').slideToggle(500);
                      $('#btn>span').toggleClass('add');
                  });
    
               //スムーススクロール
// #で始まるアンカーをクリックした場合に処理
$('a[href^="#"]').not('a.notscroll').on('click',function() {
  
    // 移動先を取得
    var href= $(this).attr("href");
    var target = $(href == "#" || href == "" ? 'html' : href);
    // 移動先を数値で取得
    var position = target.offset().top - 200;
    // スムーススクロール
    $('body,html').animate({scrollTop:position});
    });   
    
    });

    /* $(function() {
        $('.more-btn').on('click', function() {
          if( $(this).children().is('.open') ) {
            $(this).html('<p class="close">Close ▲</p>').addClass('close-btn');
            $(this).parent().removeClass('slide-up').addClass('slide-down');
          } else {
            $(this).html('<p class="open">See More ▼</p>').removeClass('close-btn');
            $(this).parent().removeClass('slide-down').addClass('slide-up');
          }
        });
      }); */

      $(function(){
        $('.slider').slick({
          autoplay:true,
          autoplaySpeed:2000,
          speed:5000,
          dots:false,
          arrows:false,
          fade:true
      });
      });
      
/*       $(function () {
        const height = $("header").height();
        $(".main").css("margin-top", height);
      }); */
    