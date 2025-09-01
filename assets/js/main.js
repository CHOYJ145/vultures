function updateCountdown() {
    const targetDate = new Date('2024-08-23T20:00:00+09:00');
    const now = new Date();
    const difference = targetDate - now;

    if (difference <= 0) {
        document.getElementById('countdown').innerHTML = "00:00:00:00";
        return;
    }

    const totalHours = Math.floor(difference / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);
    const milliseconds = Math.floor((difference % 1000) / 10);

    document.getElementById('countdown').innerHTML =
        String(totalHours).padStart(2, '0') + ':' +
        String(minutes).padStart(2, '0') + ':' +
        String(seconds).padStart(2, '0') + ':' +
        String(milliseconds).padStart(2, '0');
}

setInterval(updateCountdown, 10);
updateCountdown();

function setVideoSource(selector, videoSrc) {
    let videoElement = $(selector)[0];
    videoElement.pause();
    videoElement.src = videoSrc;
    videoElement.preload = 'auto';

    videoElement.onloadeddata = function () {
        videoElement.play().catch(error => {
            console.log("비디오 재생 오류:", error);
        });
    };

    videoElement.load();
}

// 페이지 가시성 변화에 따른 오디오 재생/일시 정지 처리
document.addEventListener('visibilitychange', function() {
    var audio = document.getElementById('bgm');
    if (document.hidden) {
        if (audio) {
            audio.pause();
        }
    } else {
        if (audio) {
            audio.play();
        }
    }
});

$(document).ready(function () {
    let swiper = new Swiper('.video-cover', {
        loop: false,
        on: {
            slideChange: function () {
                $('.swiper-slide').each(function () {
                    if ($(this).hasClass('chg')) {
                        let pName = $(this).data('p');
                        let newSrc = `assets/file/${pName}-w.mp4`;
                        setTimeout(function () {
                            setVideoSource(`#video-${pName}`, newSrc);
                            $('.swiper-slide').removeClass('chg');
                        }, 300);
                    }
                });
            }
        }
    });

    $('video').each(function () {
        this.onpause = function () {
            this.play().catch(error => {
                console.log("비디오 재생 오류:", error);
            });
        };
    });

    $('.btn--merch').on('click', function () {
        $('.sec--f').addClass('open');
        document.getElementById('bgm').play();
    });

    $('.btn--qr').hover(
        function () {
            $('.sec--f').addClass('qr-open');
        },
        function () {
            $('.sec--f').removeClass('qr-open');
        }
    );

    $('.btn--back').on('click', function () {
        if (!$(this).hasClass('step')) {
            $('.sec--f').removeClass('open');
            $('.m-btn').removeClass('on');

            $('.video-pre').hide();
            $('.video-item').removeClass('on');
            $('.video-item').removeClass('off');

            document.getElementById('bgm').pause();
        } else {
            $(this).removeClass('step');
            $('.video-cover').hide();
        }
    });

    $('.m-btn .b').on('click', function () {
        let whiteSrc = $(this).parents('.m-btn').data('white');

        setVideoSource('.video-wrap video', whiteSrc);

        $('.m-btn').removeClass('on');
        $(this).parents('.m-btn').addClass('on');
    });

    let isMouseInside = false;
    $('.m-btn-inner .b').on('mouseenter', function () {
        if ($(this).siblings().hasClass('act')) {

        } else {
            let videoSrc = $(this).parents('.m-btn').data('video');
            let currentSrc = $('.video-wrap video source').attr('src');

            if (currentSrc !== videoSrc) {
                setVideoSource('.video-wrap video', videoSrc);
            }

            if ($(this).parents('.m-btn').hasClass('over') && $(this).parents('.m-btn').hasClass('on')) {

            } else {
                $('.m-list').addClass('chk');
                $('.m-btn').removeClass('over');
                $(this).parents('.m-btn').addClass('over');
                $('.m-btn').removeClass('on');
                $('.color-wrap i:last-child').removeClass('on');
                $('.color-wrap i:first-child').addClass('on');
                $('.color-wrap').removeClass('act');
            }
            isMouseInside = true;
        }

    });

    $('.m-btn-inner .b').on('mouseleave', function () {
        if ($(this).parents('.m-btn').hasClass('over') && $(this).parents('.m-btn').hasClass('on')) {

        } else {
            if (!isMouseInside) return;
            // let videoElement = $('.video-wrap video')[0];
            // videoElement.pause();

            $('.m-list').removeClass('chk');
            $('.m-btn').removeClass('over');
            $('.color-wrap i:last-child').removeClass('on');
            $('.color-wrap i:first-child').addClass('on');
            isMouseInside = false;
        }
    });

    $('.m-list').on('mouseleave', function () {
        $('.m-btn').removeClass('on');
        $('.m-btn-inner').not(this).find('.color-wrap i:last-child').removeClass('on');
        $('.m-btn-inner').not(this).find('.color-wrap i:first-child').addClass('on');

        setVideoSource('.video-wrap video', '');
        $('.m-list').removeClass('chk');
        $('.color-wrap').removeClass('act');
    });

    $('.color-wrap i').on('click', function () {
        let color = $(this).text().toLowerCase();
        let thisVw = $(this).parents('.m-btn').data('white');
        let thisVb = $(this).parents('.m-btn').data('black');

        if (color == 'w') {
            setVideoSource('.video-wrap video', thisVw);
        } else if (color == 'b') {
            setVideoSource('.video-wrap video', thisVb);
        }

        $(this).addClass('on').siblings().removeClass('on');

        $(this).parent('.color-wrap').addClass('act');
    });

    $('.video-item').on('click', function () {
        let viIndex = $(this).index();
        let viPre = $(this).data('pre');
        let videoPre = $('#video-pre-item')[0];

        if ($(this).hasClass('on')) {
            $('.video-pre').hide();
            videoPre.pause();

            $('.video-item').removeClass('on');
            $('.video-item').removeClass('off');

            swiper.slideTo(viIndex);
            $('.video-cover').show();

            $('.btn--back').addClass('step');
        } else {
            $('.video-pre').show();
            videoPre.src = viPre;
            videoPre.play();

            $('.video-item').not($(this)).addClass('off');
            $('.video-item').not($(this)).removeClass('on');
            $(this).removeClass('off');
            $(this).addClass('on');
        }
    });

    $('.color-btn i').on('click', function () {
        let color = $(this).text().toLowerCase();
        let pName = $('.swiper-slide-active').data('p');

        if (color == 'b') {
            $('.swiper-slide-active').addClass('chg');
        } else {
            $('.swiper-slide-active').removeClass('chg');
        }

        if (pName) {
            let newSrc = `assets/file/${pName}-${color}.mp4`;
            setVideoSource(`#video-${pName}`, newSrc);
            $(this).addClass('on').siblings().removeClass('on');
        } else {
            console.log("Error: pName is undefined.");
        }
    });

    swiper.init();
});

document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') {
        $('video').each(function () {
            if (this.paused) {
                this.play().catch(error => {
                    console.log("비디오 재생 오류:", error);
                });
            }
        });
    }
});