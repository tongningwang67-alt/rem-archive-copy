// JavaScript Document // 檔案說明註解

var DREAM_RECORDS = [ // 定義夢核檔案資料陣列（供首頁切換與內頁渲染使用）
    { // 檔案 01：夢核
        id: "01", // 檔案編號（對應網址 ?id=01）
        tab: "夢核", // 右側分頁籤顯示文字
        code: "OBJECT · 01", // 檔案代號標籤
        title: "...夢核", // 檔案標題
        image: "images/tv.gif", // 對應圖片路徑
        summary: "Dreamcore。", // 簡稱／摘要
        condition: "夢境為中心。畫面像是記憶被打散後重新拼湊", // 特徵描述
        steps: [] // 內頁筆記步驟陣列（目前為空）
    }, // 結束檔案 01
    { // 檔案 02：空核
        id: "02", // 檔案編號
        tab: "空核", // 分頁籤文字
        code: "OBJECT · 02", // 檔案代號
        title: "...空核", // 檔案標題
        image: "images/air.jpg", // 對應圖片路徑
        summary: "Liminal Space。", // 簡稱／摘要
        condition: "空核聚焦在過渡空間，例如走廊、樓梯、商場、停車場。這些地方本來就不是讓人久留的，當它們變得空無一人時，孤獨感會被放大。", // 特徵描述
        steps: [] // 內頁筆記步驟陣列
    }, // 結束檔案 02
    { // 檔案 03：怪核
        id: "03", // 檔案編號
        tab: "怪核", // 分頁籤文字
        code: "OBJECT · 03", // 檔案代號
        title: "...怪核", // 檔案標題
        image: "images/m.gif", // 對應圖片路徑
        summary: "Weirdcore。", // 簡稱／摘要
        condition: "怪核刻意讓人感到不舒服。畫面可能不合理，文字沒有邏輯，角色表情怪異，讓人隱約感覺「這裡不太對勁」。", // 特徵描述
        steps: [] // 內頁筆記步驟陣列
    }, // 結束檔案 03
    { // 檔案 04：童年核
        id: "04", // 檔案編號
        tab: "童年核", // 分頁籤文字
        code: "OBJECT · 04", // 檔案代號
        title: "...童年核", // 檔案標題
        image: "images/pl.jpg", // 對應圖片路徑
        summary: "Kidcore。", // 簡稱／摘要
        condition: "童年核使用大量明亮色彩與童年元素，像玩具、卡通、學校或遊戲空間。表面看起來很快樂，但有時會混著一點長大後才懂的情緒。", // 特徵描述
        steps: [] // 內頁筆記步驟陣列
    } // 結束檔案 04
]; // 結束 DREAM_RECORDS

if ("scrollRestoration" in history) { // 檢查瀏覽器是否支援歷史捲動位置還原控制
    history.scrollRestoration = "manual"; // 設為手動，避免重新整理或返回時自動跳回舊捲動位置
} // 結束 scrollRestoration 判斷

$(document).ready(function () { // 等待 DOM 載入完成後執行初始化
    // 漢堡選單開合（交由 CSS .is-open 搭配 RWD 規則） // 選單互動說明
    $(".menu").on("click", function () { // 點擊手機版漢堡選單按鈕
        $("nav").toggleClass("is-open").stop(true, true).slideToggle(200); // 切換開啟狀態並以 200ms 滑動收合/展開
    }); // 結束 .menu 點擊事件

    $(window).on("resize", function () { // 監聽視窗尺寸變化
        if (window.innerWidth >= 768) { // 當寬度回到桌機／平板斷點以上
            $("nav").removeClass("is-open").removeAttr("style"); // 清除手機版展開狀態與內聯 slideToggle 樣式
        } // 結束寬度判斷
    }); // 結束 resize 事件

    // Swiper 輪播初始化 // 輪播設定說明
    if ($(".mySwiper").length > 0 && typeof Swiper !== "undefined") { // 確認頁面有 .mySwiper 且 Swiper 套件已載入
        new Swiper(".mySwiper", { // 建立 Swiper 實例
            speed: 1800, // 切換動畫持續時間（毫秒）
            spaceBetween: 0, // 投影片間距
            centeredSlides: true, // 啟用主投影片置中
            autoplay: { // 自動播放設定
                delay: 5000, // 每張停留 5 秒
                disableOnInteraction: false // 使用者操作後仍維持自動播放
            }, // 結束 autoplay
            pagination: { // 分頁指示點設定
                el: ".swiper-pagination", // 指示點容器選擇器
                clickable: true // 允許點擊指示點跳轉
            }, // 結束 pagination
            navigation: { // 上下頁箭頭設定
                nextEl: ".swiper-button-next", // 下一張按鈕
                prevEl: ".swiper-button-prev" // 上一張按鈕
            } // 結束 navigation
        }); // 結束 new Swiper
    } // 結束 Swiper 判斷

    // 首頁：入會條件勾選計算 // 觀測層級判定邏輯
    $("#check-rank-btn").on("click", function () { // 點擊「檢視觀測層級」按鈕
        var total = $(".criteria-box").length; // 計算入會條件勾選框總數
        var count = $(".criteria-box:checked").length; // 計算目前被勾選的數量
        var rankTitle = ""; // 儲存層級標題
        var rankText = ""; // 儲存層級說明

        if (count === 0) { // 完全未勾選
            rankTitle = "尚未開啟觀測頻率（0 / " + total + "）"; // 設定未開啟標題
            rankText = "目前還很清醒，可以先從留意奇怪光影跟恍神時刻開始。"; // 設定引導文字
        } else if (count <= 2) { // 勾選 1～2 項
            rankTitle = "見習觀測者 · Novice Observer（" + count + " / " + total + "）"; // 設定見習層級標題
            rankText = "已經開始對怪怪的日常有感了，繼續練習。"; // 設定鼓勵文字
        } else { // 勾選 3 項以上
            rankTitle = "閾限共鳴者 · Liminal Resonator（" + count + " / " + total + "）"; // 設定共鳴者標題
            rankText = "不錯喔，歡迎報名加入夢核研究小組"; // 設定邀請文字
        } // 結束層級判斷

        $("#rank-result") // 取得結果顯示區塊
            .empty() // 清空先前的結果內容
            .append($("<strong>").text(rankTitle)) // 安全插入粗體層級標題
            .append("<br>") // 插入換行
            .append(document.createTextNode(rankText)) // 以純文字節點插入說明避免 XSS
            .fadeIn(250); // 以 250ms 淡入顯示
    }); // 結束 #check-rank-btn 點擊事件

    // 首頁：渲染右側頁籤與左側內容區 // 檔案庫動態渲染區塊
    if ($("#record-article").length > 0 && $("#record-aside").length > 0) { // 確認首頁檔案容器存在
        var articleHtml = ""; // 累積左側內容 HTML
        var asideHtml = ""; // 累積右側頁籤 HTML

        $.each(DREAM_RECORDS, function (i, item) { // 走訪每一筆夢核檔案資料
            articleHtml += ` // 拼接單筆檔案的圖文卡片 HTML
                <div class="content"> // 內容列容器
                    <div class="a_left"> // 左側圖片區
                        <img src="${item.image}" alt="${item.title}"> // 檔案圖片
                    </div> // 結束 .a_left
                    <div class="a_right"> // 右側資訊區
                        <span class="record-code">${item.code}</span> // 檔案代號
                        <h2>${item.title}</h2> // 檔案標題
                        <p>${item.summary}</p> // 簡稱摘要
                        <p>${item.condition}</p> // 特徵說明
                        <a href="signup.html?id=${item.id}" class="detail-link">Sign up →</a> // 帶入 id 的報名連結
                    </div> // 結束 .a_right
                </div> // 結束 .content
            `; // 結束模板字串
            asideHtml += `<div class="list">${item.tab}</div>`; // 拼接對應的右側分頁籤
        }); // 結束 $.each

        $("#record-article").html(articleHtml); // 將所有檔案卡片注入左側容器
        $("#record-aside").html(asideHtml); // 將所有分頁籤注入右側容器

        $(".list").eq(0).addClass("ch_bg"); // 預設讓第一個頁籤呈現選中狀態
        $(".content").hide().eq(0).show(); // 先隱藏全部內容，再只顯示第一筆
    } // 結束檔案庫渲染判斷

    // 點擊右側頁籤切換對應內容（先淡出目前顯示的再淡入目標） // 分頁切換互動
    $(document).on("click", ".list", function () { // 使用事件委派監聽 .list 點擊
        var _index = $(this).index(); // 取得被點擊頁籤的索引值
        var $current = $(".content:visible"); // 找到目前正在顯示的內容區塊
        var $target = $(".content").eq(_index); // 取得對應索引的目標內容區塊

        $(this).addClass("ch_bg").siblings().removeClass("ch_bg"); // 更新頁籤選中樣式

        if ($current.is($target)) return; // 若點擊的是目前已顯示的頁籤則不重複切換
        if ($current.length > 0) { // 若有正在顯示的區塊
            $current.stop(true, true).fadeOut(180, function () { // 先停止排隊動畫並淡出
                $target.stop(true, true).fadeIn(260); // 淡出完成後再淡入目標區塊
            }); // 結束 fadeOut 回呼
        } else { // 若目前沒有顯示中的區塊
            $target.stop(true, true).fadeIn(260); // 直接淡入目標區塊
        } // 結束切換判斷
    }); // 結束 .list 點擊事件

    // 內頁：依網址 ?id= 顯示對應檔案與步驟 // detail.html 動態內容邏輯
    if ($("#detail-content").length > 0) { // 確認目前在詳情頁
        var params = new URLSearchParams(window.location.search); // 解析網址查詢參數
        var targetId = params.get("id") || "01"; // 取得 id 參數，預設為 "01"

        var found = DREAM_RECORDS.find(function (item) { // 搜尋符合 id 的檔案
            return item.id === targetId; // 比對編號
        }) || DREAM_RECORDS[0]; // 找不到時退回第一筆

        var navHtml = ""; // 累積內頁切換按鈕 HTML
        $.each(DREAM_RECORDS, function (i, item) { // 建立各檔案快速切換連結
            var activeClass = item.id === found.id ? "detail-tab-btn active" : "detail-tab-btn"; // 標記目前檔案為 active
            navHtml += `<a href="detail.html?id=${item.id}" class="${activeClass}">${item.code} · ${item.tab}</a>`; // 拼接連結
        }); // 結束 $.each
        $("#detail-nav").html(navHtml); // 注入內頁導覽列

        var stepsHtml = ""; // 累積步驟卡片 HTML
        $.each(found.steps || [], function (idx, stepText) { // 走訪步驟陣列（若無則為空）
            stepsHtml += ` // 拼接單一步驟卡片
                <div class="step-card"> // 卡片容器
                    <strong>NOTE 0${idx + 1}</strong> // 步驟編號
                    <div>${stepText}</div> // 步驟內容
                </div> // 結束 .step-card
            `; // 結束模板字串
        }); // 結束 $.each

        $("#detail-content").html(` // 注入完整詳情頁內容
            <span class="record-code">${found.code}</span> // 檔案代號
            <h1 style="text-align:left; margin:8px 0 18px;">${found.title}</h1> // 檔案標題
            <div class="detail-hero"> // 主圖與說明區塊
                <img src="${found.image}" alt="${found.title}"> // 檔案圖片
                <div> // 右側文字容器
                    <p style="margin:0 0 12px; color:var(--ink-soft);">${found.summary}</p> // 摘要
                    <div class="detail-meta">${found.condition}</div> // 詳細特徵框
                </div> // 結束文字容器
            </div> // 結束 .detail-hero
            <div class="steps-list">${stepsHtml}</div> // 步驟卡片網格
        `); // 結束 #detail-content 注入
    } // 結束詳情頁判斷

    // 內頁：觀測者登記互動 // 登記表單按鈕事件
    $("#submit-pledge").on("click", function () { // 點擊登記送出按鈕
        var codeName = $.trim($("#observer-name").val()) || "DRIFTER-00"; // 讀取並修剪代號，空白則用預設值
        var zone = $("#observer-zone").val(); // 讀取所選觀測區域
        var serial = "REM-" + Math.floor(1000 + Math.random() * 9000); // 產生 4 位數隨機觀測編號

        $("#pass-result") // 取得登記結果容器
            .empty() // 清空舊結果
            .append($("<strong>").text("觀測編號已生成：" + serial)) // 插入編號標題
            .append("<br>") // 換行
            .append(document.createTextNode("觀測代號：" + codeName + " ｜ " + zone)) // 插入代號與區域純文字
            .fadeIn(250); // 淡入顯示結果
    }); // 結束 #submit-pledge 點擊事件
}); // 結束 $(document).ready

window.addEventListener("pageshow", function (event) { // 監聽頁面顯示事件（含 bfcache 返回）
    if (event.persisted && !window.location.hash) { // 若從快取還原且網址無錨點
        window.scrollTo(0, 0); // 將捲軸重設回頂部
    } // 結束條件判斷
}); // 結束 pageshow 監聽