
// 先定義並預設降旗
let flag_pname = false;
let flag_price = true;
let flag_category = false;
let flag_remark = false;

$(function () {

    // HTML特殊字元處理，避免使用者輸入內容被當成HTML執行
    function escapeHTML(value) {
        return $("<div>").text(value).html();
    }

    // 重設表單
    function resetForm() {
        $("#pname").val("");
        $("#price").val("50");
        $("#num").val("50");
        $("#num-text").text("50");
        $("#category").val("");
        $("#remark").val("");

        $("#pname, #price, #category, #remark")
            .removeClass("is-valid is-invalid");

        flag_pname = false;
        flag_price = true;
        flag_category = false;
        flag_remark = false;

        $("#showmsg").addClass("d-none").empty();
    }


    // 產品名稱
    $("#pname").on("change", function () {
        if ($(this).val().length > 1 && $(this).val().length < 7) {
            $(this).removeClass("is-invalid");
            $(this).addClass("is-valid");
            flag_pname = true;
        } else {
            $(this).removeClass("is-valid");
            $(this).addClass("is-invalid");
            flag_pname = false;
        }
    });


    // 價格
    $("#price").on("change", function () {
        if ($(this).val() > 0 && $(this).val() < 101) {
            $(this).removeClass("is-invalid");
            $(this).addClass("is-valid");
            flag_price = true;
        } else {
            $(this).removeClass("is-valid");
            $(this).addClass("is-invalid");
            flag_price = false;
        }
    });


    // 數量
    $("#num").on("input", function () {
        console.log($(this).val());
        $("#num-text").text($(this).val());
    });


    // 類別
    $("#category").on("change", function () {
        console.log($(this).val());
        $(this).addClass("is-valid");
        flag_category = true;
    });


    // 備註
    $("#remark").on("change", function () {
        if ($(this).val().length > 1 && $(this).val().length < 11) {
            $(this).removeClass("is-invalid");
            $(this).addClass("is-valid");
            flag_remark = true;
        } else {
            $(this).removeClass("is-valid");
            $(this).addClass("is-invalid");
            flag_remark = false;
        }
    });


    // 重設按鈕 #reset-btn
    $("#reset-btn").on("click", function () {
        resetForm();

        Swal.fire({
            title: "表單已重設",
            text: "所有欄位已恢復預設值。",
            icon: "info"
        });
    });


    // 按鈕監聽 #ok-btn
    $("#ok-btn").on("click", function () {

        if (flag_pname && flag_price && flag_category && flag_remark) {

            const pname = $("#pname").val();
            const price = $("#price").val();
            const num = $("#num").val();
            const category = $("#category").val();
            const remark = $("#remark").val();

            let strHTML = `
                <div class="confirmation-header">
                    <i class="fa-solid fa-clipboard-check"></i>
                    <div>
                        <h2>產品建檔確認</h2>
                        <p>請確認以下資料是否正確，確認後將送出建檔。</p>
                    </div>
                </div>

                <div class="confirmation-content">

                    <div class="confirmation-row">
                        <div class="confirmation-label">產品名稱</div>
                        <div class="confirmation-value">${escapeHTML(pname)}</div>
                    </div>

                    <div class="confirmation-row">
                        <div class="confirmation-label">產品價格</div>
                        <div class="confirmation-value">NT$ ${escapeHTML(price)}</div>
                    </div>

                    <div class="confirmation-row">
                        <div class="confirmation-label">產品數量</div>
                        <div class="confirmation-value">${escapeHTML(num)} 個</div>
                    </div>

                    <div class="confirmation-row">
                        <div class="confirmation-label">產品分類</div>
                        <div class="confirmation-value">${escapeHTML(category)}</div>
                    </div>

                    <div class="confirmation-row">
                        <div class="confirmation-label">產品備註</div>
                        <div class="confirmation-value">${escapeHTML(remark)}</div>
                    </div>

                </div>

                <div class="confirmation-actions">

                    <button class="btn btn-light" id="confirm-cancel-btn">
                        <i class="fa-solid fa-arrow-left me-2"></i>
                        返回修改
                    </button>

                    <button class="btn btn-success" id="send-btn">
                        <i class="fa-solid fa-check me-2"></i>
                        確認送出
                    </button>

                </div>
            `;

            $("#showmsg").html(strHTML);
            $("#showmsg").removeClass("d-none");

            // 將確認區域帶入畫面
            $("html, body").animate({
                scrollTop: $("#showmsg").offset().top - 30
            }, 400);

        } else {

            Swal.fire({
                title: "欄位錯誤!",
                text: "請確認所有必填欄位是否符合規定。",
                icon: "error",
                confirmButtonColor: "#243b55"
            });

        }
    });


    // 確認畫面取消 #confirm-cancel-btn
    $("#showmsg").on("click", "#confirm-cancel-btn", function () {
        $("#showmsg").addClass("d-none").empty();

        $("html, body").animate({
            scrollTop: $("#product-form").offset().top - 20
        }, 400);
    });


    // 確認送出 #send-btn
    $("#showmsg").on("click", "#send-btn", function () {

        // 蒐集欄位資料
        const pname = $("#pname").val();
        const price = $("#price").val();
        const num = $("#num").val();
        const category = $("#category").val();
        const remark = $("#remark").val();

        // 轉成JSON物件
        const dataJSON = {
            "name": pname,
            "category": category,
            "price": price,
            "num": num,
            "remark": remark
        };

        console.log(dataJSON);
        console.log(JSON.stringify(dataJSON));

        // 防止重複送出
        const $sendBtn = $("#send-btn");
        $sendBtn.prop("disabled", true);
        $sendBtn.html('<i class="fa-solid fa-spinner fa-spin me-2"></i>資料送出中');

        // 傳送資料至後端API，執行新增動作
        $.ajax({
            type: "POST",
            url: "http://localhost:3000/product",
            dataType: "json",
            data: JSON.stringify(dataJSON),
            contentType: "application/json",

            success: function (data) {

                console.log(data);

                Swal.fire({
                    title: "新增成功!",
                    text: "產品資料已成功建立。",
                    icon: "success",
                    confirmButtonColor: "#243b55"
                });

                // 清除重設欄位與驗證樣式
                resetForm();

            },

            error: function () {

                Swal.fire({
                    title: "新增失敗",
                    text: "無法連接至後端API，請確認 JSON Server 是否正常啟動。",
                    icon: "error",
                    confirmButtonColor: "#243b55"
                });

                // 失敗時恢復按鈕，允許重新送出
                $sendBtn.prop("disabled", false);
                $sendBtn.html('<i class="fa-solid fa-check me-2"></i>確認送出');

            }
        });

    });

});
