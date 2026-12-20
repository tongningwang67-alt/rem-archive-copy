// JavaScript Document

var DREAM_RECORDS = [
    {
        id: "01",
        tab: "夢核",
        code: "OBJECT · 01",
        title: "...夢核",
        image: "images/tv.gif",
        summary: "Dreamcore。",
        condition: "夢境為中心。畫面像是記憶被打散後重新拼湊",
        steps: []
    },
    {
        id: "02",
        tab: "空核",
        code: "OBJECT · 02",
        title: "...空核",
        image: "images/air.jpg",
        summary: "Liminal Space。",
        condition: "空核聚焦在過渡空間，例如走廊、樓梯、商場、停車場。這些地方本來就不是讓人久留的，當它們變得空無一人時，孤獨感會被放大。",
        steps: []
    },
    {
        id: "03",
        tab: "怪核",
        code: "OBJECT · 03",
        title: "...怪核",
        image: "images/m.gif",
        summary: "Weirdcore。",
        condition: "怪核刻意讓人感到不舒服。畫面可能不合理，文字沒有邏輯，角色表情怪異，讓人隱約感覺「這裡不太對勁」。",
        steps: []
    },
    {
        id: "04",
        tab: "童年核",
        code: "OBJECT · 04",
        title: "...童年核",
        image: "images/pl.jpg",
        summary: "Kidcore。",
        condition: "童年核使用大量明亮色彩與童年元素，像玩具、卡通、學校或遊戲空間。表面看起來很快樂，但有時會混著一點長大後才懂的情緒。",
        steps: []
    }
];

if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}

$(document).ready(function () {
    // 漢堡選單開合（交由 CSS .is-open 搭配 RWD 規則）
    $(".menu").on("click", function () {
        $("nav").toggleClass("is-open").stop(true, true).slideToggle(200);
    });

    $(window).on("resize", function () {
        if (window.innerWidth >= 768) {
            $("nav").removeClass("is-open").removeAttr("style");
        }
    });

    // Swiper 輪播初始化
    if ($(".mySwiper").length > 0 && typeof Swiper !== "undefined") {
        new Swiper(".mySwiper", {
            speed: 1800,
            spaceBetween: 0,
            centeredSlides: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false
            },
            pagination: {
                el: ".swiper-pagination",
                clickable: true
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev"
            }
        });
    }

    // 首頁：入會條件勾選計算
    $("#check-rank-btn").on("click", function () {
        var total = $(".criteria-box").length;
        var count = $(".criteria-box:checked").length;
        var rankTitle = "";
        var rankText = "";

        if (count === 0) {
            rankTitle = "尚未開啟觀測頻率（0 / " + total + "）";
            rankText = "目前還很清醒，可以先從留意奇怪光影跟恍神時刻開始。";
        } else if (count <= 2) {
            rankTitle = "見習觀測者 · Novice Observer（" + count + " / " + total + "）";
            rankText = "已經開始對怪怪的日常有感了，繼續練習。";
        } else {
            rankTitle = "閾限共鳴者 · Liminal Resonator（" + count + " / " + total + "）";
            rankText = "不錯喔，歡迎報名加入夢核研究小組";
        }

        $("#rank-result")
            .empty()
            .append($("<strong>").text(rankTitle))
            .append("<br>")
            .append(document.createTextNode(rankText))
            .fadeIn(250);
    });

    // 首頁：渲染右側頁籤與左側內容區
    if ($("#record-article").length > 0 && $("#record-aside").length > 0) {
        var articleHtml = "";
        var asideHtml = "";

        $.each(DREAM_RECORDS, function (i, item) {
            articleHtml += `
                <div class="content">
                    <div class="a_left">
                        <img src="${item.image}" alt="${item.title}">
                    </div>
                    <div class="a_right">
                        <span class="record-code">${item.code}</span>
                        <h2>${item.title}</h2>
                        <p>${item.summary}</p>
                        <p>${item.condition}</p>
                        <a href="signup.html?id=${item.id}" class="detail-link">Sign up →</a>
                    </div>
                </div>
            `;
            asideHtml += `<div class="list">${item.tab}</div>`;
        });

        $("#record-article").html(articleHtml);
        $("#record-aside").html(asideHtml);

        $(".list").eq(0).addClass("ch_bg");
        $(".content").hide().eq(0).show();
    }

    // 點擊右側頁籤切換對應內容（先淡出目前顯示的再淡入目標）
    $(document).on("click", ".list", function () {
        var _index = $(this).index();
        var $current = $(".content:visible");
        var $target = $(".content").eq(_index);

        $(this).addClass("ch_bg").siblings().removeClass("ch_bg");

        if ($current.is($target)) return;
        if ($current.length > 0) {
            $current.stop(true, true).fadeOut(180, function () {
                $target.stop(true, true).fadeIn(260);
            });
        } else {
            $target.stop(true, true).fadeIn(260);
        }
    });

    // 內頁：依網址 ?id= 顯示對應檔案與步驟
    if ($("#detail-content").length > 0) {
        var params = new URLSearchParams(window.location.search);
        var targetId = params.get("id") || "01";

        var found = DREAM_RECORDS.find(function (item) {
            return item.id === targetId;
        }) || DREAM_RECORDS[0];

        var navHtml = "";
        $.each(DREAM_RECORDS, function (i, item) {
            var activeClass = item.id === found.id ? "detail-tab-btn active" : "detail-tab-btn";
            navHtml += `<a href="detail.html?id=${item.id}" class="${activeClass}">${item.code} · ${item.tab}</a>`;
        });
        $("#detail-nav").html(navHtml);

        var stepsHtml = "";
        $.each(found.steps || [], function (idx, stepText) {
            stepsHtml += `
                <div class="step-card">
                    <strong>NOTE 0${idx + 1}</strong>
                    <div>${stepText}</div>
                </div>
            `;
        });

        $("#detail-content").html(`
            <span class="record-code">${found.code}</span>
            <h1 style="text-align:left; margin:8px 0 18px;">${found.title}</h1>
            <div class="detail-hero">
                <img src="${found.image}" alt="${found.title}">
                <div>
                    <p style="margin:0 0 12px; color:var(--ink-soft);">${found.summary}</p>
                    <div class="detail-meta">${found.condition}</div>
                </div>
            </div>
            <div class="steps-list">${stepsHtml}</div>
        `);
    }

    // 內頁：觀測者登記互動
    $("#submit-pledge").on("click", function () {
        var codeName = $.trim($("#observer-name").val()) || "DRIFTER-00";
        var zone = $("#observer-zone").val();
        var serial = "REM-" + Math.floor(1000 + Math.random() * 9000);

        $("#pass-result")
            .empty()
            .append($("<strong>").text("觀測編號已生成：" + serial))
            .append("<br>")
            .append(document.createTextNode("觀測代號：" + codeName + " ｜ " + zone))
            .fadeIn(250);
    });
});

window.addEventListener("pageshow", function (event) {
    if (event.persisted && !window.location.hash) {
        window.scrollTo(0, 0);
    }
});