/*
 * [AI_CONTENT_GUIDE] — QUY TRÌNH BẮT BUỘC KHI NẠP DỮ LIỆU CHO AI (v2.0)
 * ĐỌC KĨ TOÀN BỘ HƯỚNG DẪN NÀY TRƯỚC KHI SỬA FILE lop<N>.js!
 *
 * 1) KIẾN TRÚC FILE & QUY TẮC CHÈN AN TOÀN:
 *    - Mỗi khối lớp là 1 file riêng: lop1.js ... lop12.js (dữ liệu nằm trong `window.STUDY_DATA[<N>]`).
 *    - Dùng Python đọc JSON sau `window.STUDY_DATA[<N>] = ` (KHÔNG sửa thủ công bằng tay trên file lớn).
 *    - TUYỆT ĐỐI KHÔNG xoá, cắt gọt hay ghi đè các môn học / bài học đã có sẵn nếu người dùng không yêu cầu.
 *
 * 2) PHÂN BIỆT RÕ 2 MẢNG TÁCH BIỆT TRONG MỖI MÔN (`lessons` vs `matrices`) — RẤT DỄ NHẦM!:
 *    [A] `lessons`: CHỈ chứa CÁC BÀI HỌC TỔNG QUÁT RIÊNG LẺ theo SGK.
 *        - BẮT BUỘC tách MỖI BÀI thành 1 phần tử riêng trong mảng (`bai1`, `bai2`, `bai3`, ...).
 *        - CẤM gộp nhiều bài ("Đề cương Bài 1–6", "Ôn tập Chương 1–3") thành 1 phần tử duy nhất trong `lessons`
 *          (nếu gộp sẽ làm nút "← Bài trước / Bài tiếp →" bị khoá và không ôn theo từng bài được!).
 *        - Cấu trúc chuẩn 1 bài học:
 *          {
 *            "id": "baiX",
 *            "title": "Bài X: Tên bài học đầy đủ theo SGK",
 *            "summaryHtml": "<div>...</div>",
 *            "levels": {
 *              "hieu": { "mc": [12 câu], "tf": [4 câu x 4 ý], "short": [4 câu nếu hasCalculation: true, ngược lại []] },
 *              "nho":  { "mc": [24 câu], "tf": [8 câu x 4 ý], "short": [8 câu nếu hasCalculation: true, ngược lại []] }
 *            }
 *          }
 *        - KHÔNG tạo mức "vandung" trong file data — app tự gộp Hiểu + Nhớ và trộn ngẫu nhiên!
 *
 *    [B] `matrices`: CHỈ chứa ĐỀ CƯƠNG ÔN TẬP / MA TRẬN ĐỀ THI (Giữa kì 1, Cuối kì 1, Giữa kì 2, Cuối kì 2).
 *        - Khi người dùng gửi file **Đề cương** hoặc **Ma trận** (vd: "Đề cương ôn tập HKI", "Ma trận CKI"),
 *          BẮT BUỘC chèn vào mảng `matrices`, KHÔNG ĐƯỢC nhét nhầm vào `lessons` (nếu nhét nhầm, mục
 *          "Ôn Ma trận" màu vàng trong app sẽ báo trống!).
 *        - Cấu trúc chuẩn 1 ma trận / đề cương:
 *          {
 *            "id": "gk1" | "ck1" | "gk2" | "ck2",
 *            "period": "Giữa kì 1" | "Cuối kì 1" | "Giữa kì 2" | "Cuối kì 2",
 *            "title": "Ma trận / Đề cương Cuối kì 1 (2026–2027)",
 *            "summaryHtml": "<div>Bảng ma trận, tỉ lệ NB/TH/VD, công thức hoặc dàn ý tự luận trọng tâm</div>",
 *            "levels": {
 *              "hieu": { "mc": [...], "tf": [...], "short": [...] }, // Nếu có Ma trận: chia đúng số câu NB/TH/VD
 *              "nho":  { "mc": [...], "tf": [...], "short": [...] }  // Nếu có Đề cương: chép đủ câu gốc + thêm câu nâng cao
 *            }
 *          }
 *
 * 3) CHUẨN NỘI DUNG `summaryHtml` (PHẦN "ĐỌC NỘI DUNG"):
 *    - Môn Lịch sử, Địa lí: trình bày rõ mục `<h3>`, gạch đầu dòng `<ul>`, in đậm mốc thời gian/số liệu/từ khoá.
 *    - Môn GDCD / Kinh tế – Pháp luật (KTPL): KHÔNG ĐƯỢC TÓM TẮT CẮT GỌT SƠ SÀI! Phải ghi đầy đủ khái niệm,
 *      đặc điểm, biểu hiện, nguyên nhân, hậu quả, trách nhiệm công dân bám sát từng ý SGK, kèm **khung màu tím**
 *      mô phỏng bảng "Em cần nhớ" cuối mỗi bài:
 *      `<div class="bg-purple-50 border-2 border-purple-300 rounded-xl p-4 my-4 shadow-sm">...</div>`
 *
 * 4) CHUẨN ĐỘ KHÓ & CHỐNG ĐOÁN MÒ CÂU HỎI (BẮT BUỘC CHO MỌI MÔN):
 *    - [TRẮC NGHIỆM `mc`]:
 *      + CẤM viết đáp án đúng dài, giải thích chi tiết hơn hẳn 3 đáp án nhiễu (lỗi lộ đáp án theo độ dài!).
 *      + Bốn phương án A/B/C/D phải có độ dài, cấu trúc ngữ pháp và mức độ chi tiết tương đương nhau
 *        (tỉ lệ độ dài câu đúng / trung bình 3 câu nhiễu ≈ 0,85–1,15×; KHÔNG câu nào vượt quá 1,25×).
 *      + Phân bố đều để câu đúng đôi khi là câu dài nhất (~20–25%), đôi khi nằm giữa (~50–60%),
 *        đôi khi là câu ngắn nhất (~20–25%). CẤM để câu đúng luôn dài nhất hoặc luôn ngắn nhất!
 *      + Nâng độ khó: dùng tình huống thực tế gây phân vân (với KTPL/GDCD có câu liên hệ đạo đức và bối cảnh 2026).
 *    - [ĐÚNG/SAI `tf`]:
 *      + Mỗi câu gồm `context` (tình huống/tư liệu) + đúng 4 nhận định `statements` (`text`, `answer`: true/false, `explanation`).
 *      + BẮT BUỘC đảo mẫu đáp án khó đoán (troll) — KHÔNG lặp lại mãi Đ-Đ-S-Đ!
 *        Xen kẽ đa dạng: Đ-Đ-Đ-Đ (4 Đúng), S-S-S-S (4 Sai), S-Đ-Đ-S, Đ-S-S-Đ, S-S-Đ-Đ, Đ-Đ-S-S, Đ-S-Đ-S, S-Đ-Đ-Đ, Đ-Đ-Đ-S.
 *    - [TRẢ LỜI NGẮN `short` — CHỈ dùng khi môn có `"hasCalculation": true`]:
 *      + Môn không tính toán (Sử, GDCD, KTPL, Văn, Anh...) để `"short": []`.
 *      + Môn tính toán (Địa, Toán, Lí, Hoá...) bắt buộc ra bài toán nhiều bước (2–3 bước) sát đề thi trên lớp:
 *        cán cân XNK & tổng kim ngạch, mật độ dân số, GDP/người (quy đổi đơn vị), tỉ trọng (%) so với thế giới,
 *        tỉ lệ/quy mô dân số thành thị – nông thôn, tốc độ tăng trưởng & mức tăng GDP, cơ cấu ngành.
 *        Luôn ghi rõ quy tắc làm tròn và dùng dấu phẩy thập phân (vd: 12,5).
 *
 * 5) CHECKLIST TỰ KIỂM TRA BẮT BUỘC TRƯỚC KHI TRẢ FILE CHO NGƯỜI DÙNG:
 *    - [ ] Đã tách riêng từng bài học (`bai1`, `bai2`, ...) trong `lessons` chưa? (KHÔNG gộp nhiều bài thành 1!)
 *    - [ ] Nếu là đề cương/ma trận, đã đưa vào `matrices` (KHÔNG phải `lessons`) chưa?
 *    - [ ] Đủ số câu chuẩn mỗi bài (`hieu`: 12 mc + 4 tf; `nho`: 24 mc + 8 tf) và đúng schema chưa?
 *    - [ ] Đã đo bằng Python đảm bảo không có câu `mc` nào bị lộ đáp án theo độ dài (ratio >= 1,25× = 0)?
 *    - [ ] Các câu `tf` có đa dạng mẫu đáp án troll (không lặp mãi 1 mẫu) chưa?
 *    - [ ] Đã chạy `node -c lop<N>.js` kiểm tra không lỗi cú pháp JavaScript chưa?
 *    - [ ] Đã cập nhật đúng file `lop<N>.js` và báo người dùng chỉ cần upload đè file đó lên GitHub Pages chưa?
 */
window.STUDY_DATA = window.STUDY_DATA || {};
window.STUDY_DATA[9] = {
  "id": 9,
  "name": "Lớp 9",
  "subjects": [
    {
      "id": "toan",
      "name": "Toán",
      "hasCalculation": true,
      "lessons": []
    },
    {
      "id": "van",
      "name": "Ngữ văn",
      "hasCalculation": false,
      "lessons": []
    },
    {
      "id": "anh",
      "name": "Tiếng Anh",
      "hasCalculation": false,
      "lessons": []
    },
    {
      "id": "khtn",
      "name": "Khoa học tự nhiên",
      "hasCalculation": true,
      "lessons": []
    },
    {
      "id": "lsdl",
      "name": "Lịch sử & Địa lí",
      "hasCalculation": false,
      "lessons": []
    }
  ]
};
