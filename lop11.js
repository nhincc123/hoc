/*
 * [AI_CONTENT_GUIDE] — HƯỚNG DẪN NẠP DỮ LIỆU CHO AI
 * - Mỗi khối lớp nằm ở một file riêng: lop1.js ... lop12.js
 * - Khi người dùng yêu cầu thêm bài học/câu hỏi cho lớp nào, dùng Python đọc nhanh cấu trúc và chèn vào đúng file lop<N>.js đó (KHÔNG đọc thủ công toàn bộ file).
 * - Cấu trúc mỗi môn học có 2 mảng tách biệt:
 *   1) `lessons`: Kho bài học tổng quát đầy đủ kiến thức SGK (KHÔNG xóa hay cắt gọt khi thêm ma trận).
 *      {
 *        id: "baiX",
 *        title: "Bài X: Tên bài học",
 *        summaryHtml: "<p>Tóm tắt chắt lọc SGK cho nút Đọc nội dung</p>",
 *        levels: {
 *          hieu: {
 *            mc: [ { id, question, options: [A,B,C,D], correct: 0..3, explanation } ], // Chuẩn: 12 câu
 *            tf: [ { id, context, statements: [{ text, answer: true/false, explanation } x4] } ], // Chuẩn: 4 câu
 *            short: [ { id, question, answer: "...", explanation } ] // Chuẩn: 4 câu (CHỈ dùng khi hasCalculation: true)
 *          },
 *          nho: {
 *            mc: [ ... ],   // Chuẩn: 24 câu (gấp đôi mức Hiểu, xoáy sâu chi tiết)
 *            tf: [ ... ],   // Chuẩn: 8 câu
 *            short: [ ... ] // Chuẩn: 8 câu (nếu hasCalculation: true)
 *          }
 *          // KHÔNG tạo mức "vandung" trong file data — app tự động gộp Hiểu + Nhớ và trộn ngẫu nhiên!
 *        }
 *      }
 *   2) `matrices` (tùy chọn): Ôn trọng tâm theo Ma trận đề thi (Giữa kì 1, Cuối kì 1, Giữa kì 2, Cuối kì 2).
 *      {
 *        id: "gk1" | "ck1" | "gk2" | "ck2",
 *        period: "Cuối kì 1",
 *        title: "Ma trận Cuối kì 1 (2025–2026)",
 *        summaryHtml: "<p>Tóm tắt đúng trọng tâm & tỉ lệ kiến thức cần học theo ma trận</p>",
 *        levels: { hieu: { mc, tf, short }, nho: { mc, tf, short } } // Sinh câu hỏi bám sát ma trận
 *      }
 */
window.STUDY_DATA = window.STUDY_DATA || {};
window.STUDY_DATA[11] = {
  "id": 11,
  "name": "Lớp 11",
  "subjects": [
    {
      "id": "toan",
      "name": "Toán",
      "hasCalculation": true,
      "lessons": [
        {
          "id": "toan11_demo",
          "title": "Bài mẫu: Dãy số & Cấp số cộng (Demo Trả lời ngắn)",
          "summaryHtml": "<p>Cấp số cộng có số hạng tổng quát: <b>u<sub>n</sub> = u<sub>1</sub> + (n − 1)d</b>, với <i>d</i> là công sai.</p>",
          "levels": {
            "hieu": {
              "mc": [
                {
                  "id": "t11_h_mc1",
                  "question": "Cho cấp số cộng có u₁ = 3 và công sai d = 4. Số hạng thứ hai u₂ bằng bao nhiêu?",
                  "options": [
                    "7",
                    "12",
                    "1",
                    "-1"
                  ],
                  "correct": 0,
                  "explanation": "u₂ = u₁ + d = 3 + 4 = 7."
                }
              ],
              "tf": [],
              "short": [
                {
                  "id": "t11_h_s1",
                  "question": "Cho cấp số cộng có u₁ = 2 và công sai d = 5. Tính số hạng thứ 5 (u₅).",
                  "answer": "22",
                  "explanation": "u₅ = u₁ + 4d = 2 + 4 × 5 = 22."
                }
              ]
            },
            "nho": {
              "mc": [],
              "tf": [],
              "short": []
            }
          }
        }
      ],
      "matrices": []
    },
    {
      "id": "van",
      "name": "Ngữ văn",
      "hasCalculation": false,
      "lessons": [],
      "matrices": []
    },
    {
      "id": "anh",
      "name": "Tiếng Anh",
      "hasCalculation": false,
      "lessons": [],
      "matrices": []
    },
    {
      "id": "hoa",
      "name": "Hóa học",
      "hasCalculation": true,
      "lessons": [],
      "matrices": []
    },
    {
      "id": "su",
      "name": "Lịch sử",
      "hasCalculation": false,
      "lessons": [
        {
          "id": "bai1",
          "title": "Bài 1: Một số vấn đề chung về cách mạng tư sản",
          "summaryHtml": "\n        <h3 class=\"font-bold text-slate-900\">1. Tiền đề của cách mạng tư sản</h3>\n        <ul class=\"list-disc pl-5 space-y-1\">\n          <li><b>Kinh tế:</b> Kinh tế tư bản chủ nghĩa phát triển nhưng bị nhà nước phong kiến hoặc chính quốc kìm hãm.</li>\n          <li><b>Chính trị:</b> Chế độ quân chủ chuyên chế độc đoán (Anh, Pháp) hoặc chính sách cai trị hà khắc của chính quốc (Bắc Mỹ) gây bất mãn sâu sắc.</li>\n          <li><b>Xã hội:</b> Giai cấp tư sản và đồng minh (quý tộc mới ở Anh, chủ nô ở Bắc Mỹ) giàu về kinh tế nhưng không có quyền lực chính trị tương xứng.</li>\n          <li><b>Tư tưởng:</b> Mượn ngọn cờ tôn giáo cải cách (Tin Lành ở Hà Lan, Thanh giáo ở Anh) hoặc Triết học Ánh sáng ở Pháp (Mông-te-xki-ơ, Vôn-te, Rút-xô).</li>\n        </ul>\n        <h3 class=\"font-bold text-slate-900 mt-3\">2. Mục tiêu, nhiệm vụ, lãnh đạo và động lực</h3>\n        <ul class=\"list-disc pl-5 space-y-1\">\n          <li><b>Mục tiêu &amp; Nhiệm vụ:</b> Xóa bỏ rào cản phong kiến/thực dân, mở đường cho CNTB phát triển; gồm 2 nhiệm vụ dân tộc (giành độc lập, thống nhất thị trường) và dân chủ (xóa bỏ đặc quyền phong kiến, ban bố quyền tự do).</li>\n          <li><b>Lãnh đạo:</b> Giai cấp tư sản và đồng minh (quý tộc mới, chủ nô).</li>\n          <li><b>Động lực:</b> Quần chúng nhân dân (nông dân, thợ thủ công, công nhân, nô lệ...) — lực lượng quyết định thắng lợi.</li>\n        </ul>\n        <h3 class=\"font-bold text-slate-900 mt-3\">3. Kết quả và ý nghĩa</h3>\n        <p>Lật đổ chế độ phong kiến/thực dân, thiết lập nhà nước tư sản (quân chủ lập hiến ở Anh, cộng hòa ở Mỹ và Pháp). Cách mạng tư sản Pháp (cuối TK XVIII) được đánh giá là triệt để nhất.</p>\n    ",
          "levels": {
            "hieu": {
              "mc": [
                {
                  "id": "su11_b1_h_mc1",
                  "question": "Tiền đề kinh tế dẫn đến sự bùng nổ các cuộc cách mạng tư sản thời cận đại là gì?",
                  "options": [
                    "Kinh tế tư bản chủ nghĩa phát triển nhưng bị chế độ phong kiến hoặc thực dân kìm hãm",
                    "Nền kinh tế nông nghiệp phong kiến phát triển vượt bậc",
                    "Thương mại quốc tế hoàn toàn bị đình trệ ở châu Âu",
                    "Chế độ công hữu tư liệu sản xuất được xác lập rộng rãi"
                  ],
                  "correct": 0,
                  "explanation": "Kinh tế TBCN lớn mạnh trong lòng chế độ cũ và đòi hỏi xóa bỏ các rào cản phong kiến/thuộc địa."
                },
                {
                  "id": "su11_b1_h_mc2",
                  "question": "Ở Anh thế kỉ XVII, đồng minh lãnh đạo cách mạng cùng với giai cấp tư sản là tầng lớp nào?",
                  "options": [
                    "Quý tộc mới",
                    "Chủ nô",
                    "Nông dân",
                    "Tăng lữ"
                  ],
                  "correct": 0,
                  "explanation": "Quý tộc mới ở Anh kinh doanh theo hướng tư bản nên có chung lợi ích với giai cấp tư sản."
                },
                {
                  "id": "su11_b1_h_mc3",
                  "question": "Trong Chiến tranh giành độc lập của 13 thuộc địa Anh ở Bắc Mỹ, lực lượng lãnh đạo là ai?",
                  "options": [
                    "Giai cấp tư sản và chủ nô",
                    "Quý tộc phong kiến và tăng lữ",
                    "Giai cấp công nhân",
                    "Nông dân và nô lệ da đen"
                  ],
                  "correct": 0,
                  "explanation": "Tư sản và chủ nô miền Nam Bắc Mỹ giữ vai trò lãnh đạo cuộc đấu tranh thoát khỏi thực dân Anh."
                },
                {
                  "id": "su11_b1_h_mc4",
                  "question": "Nền tảng hệ tư tưởng của Cách mạng tư sản Pháp cuối thế kỉ XVIII là trào lưu nào?",
                  "options": [
                    "Triết học Ánh sáng",
                    "Tôn giáo cải cách Thanh giáo",
                    "Chủ nghĩa xã hội không tưởng",
                    "Học thuyết Nho giáo"
                  ],
                  "correct": 0,
                  "explanation": "Triết học Ánh sáng với Mông-te-xki-ơ, Vôn-te, Rút-xô đã dọn đường về tư tưởng cho Cách mạng Pháp."
                },
                {
                  "id": "su11_b1_h_mc5",
                  "question": "Lực lượng nào giữ vai trò là động lực quyết định thắng lợi của các cuộc cách mạng tư sản?",
                  "options": [
                    "Quần chúng nhân dân",
                    "Giai cấp địa chủ phong kiến",
                    "Tầng lớp tăng lữ",
                    "Quân đội đánh thuê nước ngoài"
                  ],
                  "correct": 0,
                  "explanation": "Quần chúng nhân dân (nông dân, thợ thủ công, công nhân...) trực tiếp chiến đấu và quyết định thắng lợi."
                },
                {
                  "id": "su11_b1_h_mc6",
                  "question": "Nhiệm vụ dân tộc của cách mạng tư sản nhằm giải quyết mục tiêu nào sau đây?",
                  "options": [
                    "Giành độc lập dân tộc và thống nhất thị trường dân tộc",
                    "Xóa bỏ hoàn toàn giai cấp tư sản",
                    "Duy trì quyền lực tuyệt đối của nhà vua",
                    "Chia đều ruộng đất cho quý tộc"
                  ],
                  "correct": 0,
                  "explanation": "Nhiệm vụ dân tộc hướng tới giải phóng dân tộc khỏi ách ngoại bang và thống nhất quốc gia, thị trường."
                },
                {
                  "id": "su11_b1_h_mc7",
                  "question": "Nhiệm vụ dân chủ của các cuộc cách mạng tư sản thể hiện ở nội dung nào?",
                  "options": [
                    "Xóa bỏ đặc quyền phong kiến, ban bố các quyền tự do, dân chủ",
                    "Mở rộng hệ thống thuộc địa sang châu Á",
                    "Củng cố chế độ đẳng cấp trong xã hội",
                    "Tăng thuế đối với tầng lớp thương nhân"
                  ],
                  "correct": 0,
                  "explanation": "Nhiệm vụ dân chủ là xóa bỏ chế độ phong kiến chuyên chế, xác lập quyền tự do, bình đẳng trước pháp luật."
                },
                {
                  "id": "su11_b1_h_mc8",
                  "question": "Sau Cách mạng tư sản Anh thế kỉ XVII, thể chế chính trị nào được thiết lập ở Anh?",
                  "options": [
                    "Quân chủ lập hiến",
                    "Cộng hòa tổng thống",
                    "Quân chủ chuyên chế",
                    "Cộng hòa Xô viết"
                  ],
                  "correct": 0,
                  "explanation": "Anh thiết lập chế độ quân chủ lập hiến, vua vẫn tồn tại nhưng quyền lực thực tế thuộc về Quốc hội."
                },
                {
                  "id": "su11_b1_h_mc9",
                  "question": "Vì sao Cách mạng tư sản Pháp (1789–1794) được xem là cuộc cách mạng tư sản triệt để nhất?",
                  "options": [
                    "Lật đổ hoàn toàn chế độ phong kiến, giải quyết ruộng đất cho nông dân và lập nền cộng hòa",
                    "Diễn ra trong thời gian ngắn nhất châu Âu",
                    "Không có sự tham gia của quần chúng nhân dân",
                    "Giữ nguyên đặc quyền của tăng lữ và quý tộc"
                  ],
                  "correct": 0,
                  "explanation": "Cách mạng Pháp giải quyết triệt để vấn đề ruộng đất, xóa bỏ tận gốc phong kiến và bảo vệ thành quả bằng nền cộng hòa."
                },
                {
                  "id": "su11_b1_h_mc10",
                  "question": "Ở Nê-đéc-lan và Anh, khi chưa có hệ tư tưởng riêng, giai cấp tư sản đã mượn ngọn cờ nào để tập hợp quần chúng?",
                  "options": [
                    "Tôn giáo cải cách (Tin Lành, Thanh giáo)",
                    "Triết học Ánh sáng",
                    "Chủ nghĩa Mác",
                    "Chủ nghĩa dân tộc cực đoan"
                  ],
                  "correct": 0,
                  "explanation": "Các cuộc cách mạng tư sản sớm ở Hà Lan và Anh thường sử dụng ngọn cờ tôn giáo cải cách."
                },
                {
                  "id": "su11_b1_h_mc11",
                  "question": "Chiến tranh giành độc lập của 13 thuộc địa Anh ở Bắc Mỹ mang tính chất kép là gì?",
                  "options": [
                    "Vừa là chiến tranh giải phóng dân tộc, vừa là cách mạng tư sản",
                    "Vừa là nội chiến phong kiến, vừa là cách mạng vô sản",
                    "Vừa là cách mạng công nghiệp, vừa là cách mạng ruộng đất",
                    "Vừa là chiến tranh tôn giáo, vừa là cải cách hành chính"
                  ],
                  "correct": 0,
                  "explanation": "Cuộc chiến vừa giải phóng Bắc Mỹ khỏi thực dân Anh, vừa mở đường cho CNTB phát triển."
                },
                {
                  "id": "su11_b1_h_mc12",
                  "question": "Đại diện tiêu biểu của trào lưu Triết học Ánh sáng ở Pháp thế kỉ XVIII là những ai?",
                  "options": [
                    "Mông-te-xki-ơ, Vôn-te, Rút-xô",
                    "Crôm-oen, Ô-li-vơ, Sác-lơ",
                    "Oa-sinh-tơn, Phran-klin, Giép-phéc-xơn",
                    "Các Mác, Ăng-ghen, Lê-nin"
                  ],
                  "correct": 0,
                  "explanation": "Mông-te-xki-ơ, Vôn-te và Rút-xô là ba nhà tư tưởng lớn của Triết học Ánh sáng Pháp."
                }
              ],
              "tf": [
                {
                  "id": "su11_b1_h_tf1",
                  "context": "Tư liệu: Trong các cuộc cách mạng tư sản, giai cấp tư sản và đồng minh giữ vai trò lãnh đạo, còn quần chúng nhân dân là động lực của cách mạng.",
                  "statements": [
                    {
                      "text": "Mọi cuộc cách mạng tư sản đều do giai cấp công nhân lãnh đạo.",
                      "answer": false,
                      "explanation": "Giai cấp tư sản hoặc đồng minh (quý tộc mới, chủ nô) là lực lượng lãnh đạo."
                    },
                    {
                      "text": "Quần chúng nhân dân là lực lượng trực tiếp chiến đấu và quyết định thắng lợi.",
                      "answer": true,
                      "explanation": "Nhân dân là động lực chính đưa cách mạng đi đến thành công."
                    },
                    {
                      "text": "Ở Anh thế kỉ XVII, quý tộc mới liên minh với tư sản để chống lại vua chuyên chế.",
                      "answer": true,
                      "explanation": "Quý tộc mới kinh doanh theo lối tư bản nên đứng về phía tư sản."
                    },
                    {
                      "text": "Sau cách mạng tư sản, quyền lợi kinh tế của nhân dân lao động được giải quyết triệt để hoàn toàn.",
                      "answer": false,
                      "explanation": "Cách mạng tư sản chủ yếu phục vụ lợi ích giai cấp tư sản, nhân dân vẫn bị bóc lột."
                    }
                  ]
                },
                {
                  "id": "su11_b1_h_tf2",
                  "context": "Tư liệu: Cách mạng tư sản Anh, Chiến tranh giành độc lập Bắc Mỹ và Cách mạng tư sản Pháp là ba cuộc cách mạng tiêu biểu thời cận đại.",
                  "statements": [
                    {
                      "text": "Cách mạng tư sản Anh diễn ra dưới hình thức nội chiến và lập chế độ quân chủ lập hiến.",
                      "answer": true,
                      "explanation": "Vua vẫn tồn tại nhưng quyền lực bị giới hạn bởi Hiến pháp và Quốc hội."
                    },
                    {
                      "text": "Chiến tranh giành độc lập Bắc Mỹ diễn ra nhằm lật đổ chế độ phong kiến bản địa.",
                      "answer": false,
                      "explanation": "Bắc Mỹ đấu tranh chống ách thống trị thực dân của chính quốc Anh."
                    },
                    {
                      "text": "Cách mạng tư sản Pháp cuối thế kỉ XVIII được đánh giá là cuộc cách mạng tư sản triệt để nhất.",
                      "answer": true,
                      "explanation": "Đã xóa bỏ chế độ phong kiến và giải quyết ruộng đất cho nông dân."
                    },
                    {
                      "text": "Cả ba cuộc cách mạng đều mở đường cho chủ nghĩa tư bản phát triển.",
                      "answer": true,
                      "explanation": "Đây là kết quả chung quan trọng nhất của cách mạng tư sản."
                    }
                  ]
                },
                {
                  "id": "su11_b1_h_tf3",
                  "context": "Tư liệu: Tiền đề của cách mạng tư sản bao gồm kinh tế, chính trị, xã hội và tư tưởng.",
                  "statements": [
                    {
                      "text": "Kinh tế tư bản chủ nghĩa phát triển gặp rào cản của nhà nước phong kiến là tiền đề kinh tế.",
                      "answer": true,
                      "explanation": "Mâu thuẫn giữa lực lượng sản xuất mới và quan hệ sản xuất cũ thúc đẩy cách mạng."
                    },
                    {
                      "text": "Ở Pháp trước năm 1789, giai cấp tư sản nắm toàn bộ quyền lực chính trị trong triều đình.",
                      "answer": false,
                      "explanation": "Tư sản giàu về kinh tế nhưng thuộc Đẳng cấp thứ ba, không có quyền chính trị."
                    },
                    {
                      "text": "Triết học Ánh sáng ở Pháp đã phê phán chế độ quân chủ chuyên chế và giáo hội bảo thủ.",
                      "answer": true,
                      "explanation": "Tư tưởng Ánh sáng thức tỉnh quần chúng đứng lên làm cách mạng."
                    },
                    {
                      "text": "Cách mạng tư sản chỉ nổ ra khi chế độ phong kiến tự nguyện cải cách.",
                      "answer": false,
                      "explanation": "Cách mạng bùng nổ do mâu thuẫn gay gắt không thể điều hòa."
                    }
                  ]
                },
                {
                  "id": "su11_b1_h_tf4",
                  "context": "Tư liệu: Nhiệm vụ của cách mạng tư sản gồm nhiệm vụ dân tộc và nhiệm vụ dân chủ.",
                  "statements": [
                    {
                      "text": "Xóa bỏ tình trạng cát cứ phong kiến, thống nhất thị trường là nhiệm vụ dân tộc.",
                      "answer": true,
                      "explanation": "Tạo không gian kinh tế thống nhất cho chủ nghĩa tư bản phát triển."
                    },
                    {
                      "text": "Đánh đuổi thực dân Anh ở Bắc Mỹ thể hiện rõ nhiệm vụ dân tộc.",
                      "answer": true,
                      "explanation": "Giành độc lập cho 13 thuộc địa là mục tiêu hàng đầu."
                    },
                    {
                      "text": "Ban bố quyền tự do cá nhân và quyền bình đẳng trước pháp luật thuộc nhiệm vụ dân chủ.",
                      "answer": true,
                      "explanation": "Đó là nội dung cốt lõi của nhiệm vụ dân chủ tư sản."
                    },
                    {
                      "text": "Cách mạng tư sản Anh đã hoàn thành triệt để cả hai nhiệm vụ dân tộc và dân chủ ngay từ đầu.",
                      "answer": false,
                      "explanation": "Cách mạng Anh còn nhiều hạn chế, chưa giải quyết triệt để ruộng đất cho nông dân."
                    }
                  ]
                }
              ],
              "short": []
            },
            "nho": {
              "mc": [
                {
                  "id": "su11_b1_n_mc1",
                  "question": "Điểm khác biệt cơ bản về hình thức diễn ra của Cách mạng tư sản Anh so với Chiến tranh giành độc lập Bắc Mỹ là gì?",
                  "options": [
                    "Cách mạng Anh diễn ra dưới hình thức nội chiến, còn Bắc Mỹ là chiến tranh giải phóng dân tộc",
                    "Cách mạng Anh do công nhân lãnh đạo, Bắc Mỹ do nông dân lãnh đạo",
                    "Cách mạng Anh lập nền cộng hòa, Bắc Mỹ lập quân chủ lập hiến",
                    "Cách mạng Anh diễn ra vào thế kỉ XVIII, Bắc Mỹ vào thế kỉ XVII"
                  ],
                  "correct": 0,
                  "explanation": "Ở Anh là nội chiến giữa Quốc hội và nhà vua; ở Bắc Mỹ là chiến tranh thoát khỏi ách thực dân Anh."
                },
                {
                  "id": "su11_b1_n_mc2",
                  "question": "Trước Cách mạng năm 1789, xã hội Pháp được chia thành ba đẳng cấp, trong đó giai cấp tư sản thuộc đẳng cấp nào?",
                  "options": [
                    "Đẳng cấp thứ ba",
                    "Đẳng cấp thứ nhất",
                    "Đẳng cấp thứ hai",
                    "Đẳng cấp quý tộc mới"
                  ],
                  "correct": 0,
                  "explanation": "Đẳng cấp 1 (Tăng lữ) và 2 (Quý tộc) có đặc quyền; Đẳng cấp 3 gồm tư sản, nông dân, bình dân phải đóng mọi thứ thuế."
                },
                {
                  "id": "su11_b1_n_mc3",
                  "question": "Sự kiện nào ở Bắc Mỹ năm 1776 đã chính thức tuyên bố sự ra đời của Hợp chúng quốc Hoa Kỳ?",
                  "options": [
                    "Tuyên ngôn Độc lập (4/7/1776)",
                    "Hòa ước Véc-xai (1783)",
                    "Tuyên ngôn Nhân quyền và Dân quyền",
                    "Đại hội lục địa lần thứ nhất"
                  ],
                  "correct": 0,
                  "explanation": "Ngày 4/7/1776, Tuyên ngôn Độc lập do T. Giép-phéc-xơn soạn thảo được thông qua."
                },
                {
                  "id": "su11_b1_n_mc4",
                  "question": "Trong Tuyên ngôn Nhân quyền và Dân quyền của Pháp (1789), tư tưởng nổi bật nhất là gì?",
                  "options": [
                    "Mọi người sinh ra đều có quyền tự do và bình đẳng",
                    "Quyền lực tối cao thuộc về nhà vua",
                    "Duy trì chế độ nông nô ở nông thôn",
                    "Cấm tự do kinh doanh công thương nghiệp"
                  ],
                  "correct": 0,
                  "explanation": "Tuyên ngôn khẳng định các quyền tự nhiên thiêng liêng của con người: tự do, bình đẳng, quyền sở hữu."
                },
                {
                  "id": "su11_b1_n_mc5",
                  "question": "Vua Sác-lơ I bị xử tử vào năm 1649 là sự kiện đỉnh cao trong cuộc cách mạng nào?",
                  "options": [
                    "Cách mạng tư sản Anh",
                    "Cách mạng tư sản Pháp",
                    "Cách mạng Nê-đéc-lan",
                    "Cách mạng Tân Hợi"
                  ],
                  "correct": 0,
                  "explanation": "Năm 1649, quân đội Quốc hội do Crôm-oen chỉ huy thắng thế và xử tử vua Sác-lơ I."
                },
                {
                  "id": "su11_b1_n_mc6",
                  "question": "Chế độ chính trị được thiết lập sau khi Chiến tranh giành độc lập của 13 thuộc địa Bắc Mỹ thắng lợi là gì?",
                  "options": [
                    "Cộng hòa liên bang",
                    "Quân chủ lập hiến",
                    "Quân chủ chuyên chế",
                    "Cộng hòa đại nghị"
                  ],
                  "correct": 0,
                  "explanation": "Hiến pháp Mỹ năm 1787 xác lập thể chế Cộng hòa liên bang với tam quyền phân lập."
                },
                {
                  "id": "su11_b1_n_mc7",
                  "question": "Học thuyết tam quyền phân lập (lập pháp, hành pháp, tư pháp) trong Triết học Ánh sáng Pháp là tư tưởng của ai?",
                  "options": [
                    "Mông-te-xki-ơ",
                    "Vôn-te",
                    "Rút-xô",
                    "Rô-be-spie"
                  ],
                  "correct": 0,
                  "explanation": "Mông-te-xki-ơ đề xuất phân chia quyền lực nhà nước để tránh độc tài."
                },
                {
                  "id": "su11_b1_n_mc8",
                  "question": "Tác phẩm 'Khế ước xã hội' đề cao chủ quyền nhân dân là của nhà tư tưởng Ánh sáng nào?",
                  "options": [
                    "Rút-xô",
                    "Vôn-te",
                    "Mông-te-xki-ơ",
                    "Đi-đơ-rô"
                  ],
                  "correct": 0,
                  "explanation": "Giăng Giắc Rút-xô nhấn mạnh nhà nước phải dựa trên khế ước chung của nhân dân."
                },
                {
                  "id": "su11_b1_n_mc9",
                  "question": "Hạn chế lớn nhất của Chiến tranh giành độc lập ở Bắc Mỹ cuối thế kỉ XVIII là gì?",
                  "options": [
                    "Chế độ nô lệ da đen vẫn tiếp tục tồn tại",
                    "Chưa giành được độc lập khỏi nước Anh",
                    "Chưa ban hành được Hiến pháp",
                    "Chế độ phong kiến bản địa vẫn nắm quyền"
                  ],
                  "correct": 0,
                  "explanation": "Hiến pháp 1787 chưa xóa bỏ chế độ nô lệ và quyền lợi của người da đỏ, phụ nữ chưa được bảo đảm."
                },
                {
                  "id": "su11_b1_n_mc10",
                  "question": "Sự kiện ngày 14/7/1789 ở Pháp gắn liền với hành động nào của quần chúng nhân dân?",
                  "options": [
                    "Tấn công chiếm pháo đài – nhà tù Ba-xti",
                    "Xử tử vua Lu-i XVI",
                    "Thông qua Hiến pháp năm 1791",
                    "Đánh bại liên quân Áo – Phổ"
                  ],
                  "correct": 0,
                  "explanation": "Quần chúng Pa-ri tấn công ngục Ba-xti ngày 14/7/1789, mở đầu Cách mạng tư sản Pháp."
                },
                {
                  "id": "su11_b1_n_mc11",
                  "question": "Giai đoạn đỉnh cao nhất của Cách mạng tư sản Pháp gắn liền với nền chuyên chính của phái nào?",
                  "options": [
                    "Phái Gia-cô-banh",
                    "Phái Lập hiến",
                    "Phái Gi-rông-đanh",
                    "Phái Bảo hoàng"
                  ],
                  "correct": 0,
                  "explanation": "Phái Gia-cô-banh (đứng đầu là Rô-be-spie) đã giải quyết ruộng đất cho nông dân và đánh bại ngoại xâm."
                },
                {
                  "id": "su11_b1_n_mc12",
                  "question": "Vì sao quý tộc mới ở Anh lại liên minh với giai cấp tư sản chống lại chế độ phong kiến?",
                  "options": [
                    "Vì họ kinh doanh nông nghiệp theo phương thức tư bản chủ nghĩa và bị vua chuyên chế cản trở",
                    "Vì họ muốn bảo vệ đặc quyền của Giáo hội Anh",
                    "Vì họ mất hết đất đai vào tay nông dân",
                    "Vì họ muốn khôi phục chế độ công xã nguyên thủy"
                  ],
                  "correct": 0,
                  "explanation": "Quý tộc mới rào đất nuôi cừu, thuê nhân công theo lối tư bản nên có lợi ích gắn liền với tư sản."
                },
                {
                  "id": "su11_b1_n_mc13",
                  "question": "Đặc điểm chung về nguyên nhân bùng nổ của cách mạng tư sản Anh, Mỹ và Pháp là gì?",
                  "options": [
                    "Mâu thuẫn giữa lực lượng sản xuất tư bản chủ nghĩa với quan hệ sản xuất phong kiến/thực dân lỗi thời",
                    "Sự suy yếu trầm trọng của kinh tế tư bản chủ nghĩa",
                    "Cuộc khủng hoảng thừa của chủ nghĩa đế quốc",
                    "Sự bùng nổ của phong trào công nhân quốc tế"
                  ],
                  "correct": 0,
                  "explanation": "Quy luật chung là quan hệ sản xuất cũ trói buộc lực lượng sản xuất mới đang lên."
                },
                {
                  "id": "su11_b1_n_mc14",
                  "question": "Ở Anh thế kỉ XVII, sự kiện 'Cách mạng Vinh quang' (1688) có kết quả gì?",
                  "options": [
                    "Xác lập vững chắc chế độ quân chủ lập hiến ở Anh",
                    "Xóa bỏ hoàn toàn ngôi vua ở Anh",
                    "Đưa Anh trở thành thuộc địa của Pháp",
                    "Mở đầu cuộc nội chiến mới kéo dài"
                  ],
                  "correct": 0,
                  "explanation": "Năm 1688, Quốc hội đảo chính đưa Uy-li-am Ô-ranh lên ngôi, ban hành Dự luật Quyền lực (1689)."
                },
                {
                  "id": "su11_b1_n_mc15",
                  "question": "Trong Cách mạng tư sản Pháp, lực lượng nào là chỗ dựa chủ yếu đưa phái Gia-cô-banh lên nắm quyền?",
                  "options": [
                    "Quần chúng nhân dân Pa-ri và nông dân",
                    "Tăng lữ cấp cao",
                    "Đại tư sản tài chính",
                    "Quý tộc di cư"
                  ],
                  "correct": 0,
                  "explanation": "Sự ủng hộ mạnh mẽ của quần chúng nhân dân đã đẩy cách mạng Pháp tiến lên đỉnh cao."
                },
                {
                  "id": "su11_b1_n_mc16",
                  "question": "Cuộc cách mạng tư sản đầu tiên trên thế giới (thế kỉ XVI) diễn ra ở đâu?",
                  "options": [
                    "Nê-đéc-lan (Hà Lan)",
                    "Anh",
                    "Pháp",
                    "Bắc Mỹ"
                  ],
                  "correct": 0,
                  "explanation": "Cách mạng Nê-đéc-lan (1566–1609) chống lại ách thống trị của Tây Ban Nha là cách mạng tư sản đầu tiên."
                },
                {
                  "id": "su11_b1_n_mc17",
                  "question": "Trong các cuộc cách mạng tư sản, quyền tư hữu tài sản được nhìn nhận như thế nào?",
                  "options": [
                    "Được coi là quyền thiêng liêng và bất khả xâm phạm",
                    "Bị xóa bỏ hoàn toàn để chia đều",
                    "Chỉ dành riêng cho tăng lữ",
                    "Thuộc về sở hữu tuyệt đối của nhà vua"
                  ],
                  "correct": 0,
                  "explanation": "Tuyên ngôn 1789 của Pháp khẳng định quyền sở hữu là quyền tự nhiên bất khả xâm phạm."
                },
                {
                  "id": "su11_b1_n_mc18",
                  "question": "Đạo luật nào của chính quyền Anh đã châm ngòi trực tiếp cho 'Sự kiện chè Bô-xtơn' (1773) ở Bắc Mỹ?",
                  "options": [
                    "Độc quyền buôn chè của Công ty Đông Ấn Anh",
                    "Đạo luật giải phóng nô lệ",
                    "Đạo luật cấm khai hoang miền Tây",
                    "Đạo luật thuế ruộng đất ở Pháp"
                  ],
                  "correct": 0,
                  "explanation": "Nhân dân Bô-xtơn ném các thùng chè xuống biển để phản đối chính sách độc quyền thuế của Anh."
                },
                {
                  "id": "su11_b1_n_mc19",
                  "question": "Ý nghĩa lịch sử chung lớn nhất của các cuộc cách mạng tư sản thời cận đại đối với thế giới là gì?",
                  "options": [
                    "Mở đường cho chủ nghĩa tư bản phát triển, xác lập nền dân chủ tư sản thay thế phong kiến",
                    "Xóa bỏ hoàn toàn sự bóc lột giai cấp trên thế giới",
                    "Thiết lập hệ thống xã hội chủ nghĩa toàn cầu",
                    "Chấm dứt mọi cuộc chiến tranh giữa các nước châu Âu"
                  ],
                  "correct": 0,
                  "explanation": "Cách mạng tư sản đánh dấu bước chuyển từ xã hội phong kiến sang xã hội tư bản tiến bộ hơn."
                },
                {
                  "id": "su11_b1_n_mc20",
                  "question": "Ở Anh, việc ban hành 'Dự luật Quyền lực' (1689) khẳng định quyền tối cao thuộc về cơ quan nào?",
                  "options": [
                    "Quốc hội",
                    "Nhà vua",
                    "Tòa án tối cao",
                    "Giáo hội Anh"
                  ],
                  "correct": 0,
                  "explanation": "Dự luật Quyền lực hạn chế quyền vua, đặt Quốc hội ở vị trí trung tâm lập pháp."
                },
                {
                  "id": "su11_b1_n_mc21",
                  "question": "Điểm tương đồng giữa Hiến pháp Mỹ (1787) và Tuyên ngôn Nhân quyền Pháp (1789) là gì?",
                  "options": [
                    "Đề cao tư tưởng tự do, bình đẳng và chủ quyền nhân dân của Triết học Ánh sáng",
                    "Đều duy trì ngôi vua theo chế độ quân chủ lập hiến",
                    "Đều xóa bỏ ngay lập tức chế độ nô lệ ở mọi thuộc địa",
                    "Đều xây dựng nhà nước chuyên chính vô sản"
                  ],
                  "correct": 0,
                  "explanation": "Cả hai văn kiện đều chịu ảnh hưởng sâu sắc của tư tưởng dân chủ tư sản thế kỉ XVIII."
                },
                {
                  "id": "su11_b1_n_mc22",
                  "question": "Vì sao nói Cách mạng tư sản Anh (1642–1688) là cuộc cách mạng 'chưa triệt để'?",
                  "options": [
                    "Vẫn duy trì ngôi vua và không giải quyết vấn đề ruộng đất cho nông dân",
                    "Không lật đổ được chế độ phong kiến chuyên chế",
                    "Bị quân đội nước ngoài can thiệp làm thất bại hoàn toàn",
                    "Không có sự tham gia của giai cấp tư sản"
                  ],
                  "correct": 0,
                  "explanation": "Sau cách mạng, liên minh tư sản – quý tộc mới thỏa hiệp giữ lại ngôi vua và bỏ qua quyền lợi ruộng đất của nông dân."
                },
                {
                  "id": "su11_b1_n_mc23",
                  "question": "Chính sách 'rào đất cướp ruộng' ở Anh trước cách mạng tư sản dẫn đến hệ quả xã hội nào?",
                  "options": [
                    "Nông dân mất đất trở thành lực lượng làm thuê, tạo nguồn nhân công cho CNTB",
                    "Quý tộc phong kiến bị xóa bỏ hoàn toàn",
                    "Nước Anh trở thành nước nông nghiệp thuần túy",
                    "Tất cả nông dân đều trở thành địa chủ giàu có"
                  ],
                  "correct": 0,
                  "explanation": "Quá trình rào đất nuôi cừu tạo ra đội ngũ lao động tự do làm thuê cho các công trường thủ công."
                },
                {
                  "id": "su11_b1_n_mc24",
                  "question": "Mâu thuẫn cơ bản bao trùm ở nước Pháp trước năm 1789 là gì?",
                  "options": [
                    "Mâu thuẫn giữa Đẳng cấp thứ ba với hai đẳng cấp trên và chế độ phong kiến chuyên chế",
                    "Mâu thuẫn giữa Pháp với thực dân Anh ở Bắc Mỹ",
                    "Mâu thuẫn giữa công nhân và tư sản công nghiệp",
                    "Mâu thuẫn giữa quý tộc mới và chủ nô"
                  ],
                  "correct": 0,
                  "explanation": "Đẳng cấp thứ ba chiếm 98% dân số nhưng không có quyền chính trị và phải gánh mọi thứ thuế."
                }
              ],
              "tf": [
                {
                  "id": "su11_b1_n_tf1",
                  "context": "Tư liệu: Theo Mông-te-xki-ơ, để bảo đảm tự do chính trị, quyền lực nhà nước phải được phân chia thành lập pháp, hành pháp và tư pháp độc lập nhau.",
                  "statements": [
                    {
                      "text": "Tư tưởng trên thuộc trào lưu Triết học Ánh sáng ở Pháp thế kỉ XVIII.",
                      "answer": true,
                      "explanation": "Mông-te-xki-ơ là đại diện lớn của Triết học Ánh sáng Pháp."
                    },
                    {
                      "text": "Học thuyết tam quyền phân lập nhằm tập trung toàn bộ quyền lực vào tay nhà vua.",
                      "answer": false,
                      "explanation": "Ngược lại, học thuyết này chống lại sự chuyên chế độc tài."
                    },
                    {
                      "text": "Hiến pháp Mỹ năm 1787 đã vận dụng nguyên tắc phân chia quyền lực này.",
                      "answer": true,
                      "explanation": "Nhà nước liên bang Mỹ tổ chức theo mô hình tam quyền phân lập."
                    },
                    {
                      "text": "Tư tưởng Ánh sáng chỉ có ảnh hưởng trong phạm vi nước Pháp.",
                      "answer": false,
                      "explanation": "Nó lan rộng sang Bắc Mỹ và nhiều nước châu Âu khác."
                    }
                  ]
                },
                {
                  "id": "su11_b1_n_tf2",
                  "context": "Tư liệu: Ở Anh, sau khi vua Sác-lơ I bị xử tử (1649), nền cộng hòa được thành lập nhưng sau đó quay lại chế độ quân chủ lập hiến (1688).",
                  "statements": [
                    {
                      "text": "Quá trình Cách mạng tư sản Anh diễn ra phức tạp với nhiều bước thăng trầm.",
                      "answer": true,
                      "explanation": "Cách mạng trải qua nội chiến, cộng hòa, độc tài Crôm-oen rồi quân chủ lập hiến."
                    },
                    {
                      "text": "Quý tộc mới ở Anh luôn đứng về phía nhà vua để bảo vệ chế độ phong kiến cũ.",
                      "answer": false,
                      "explanation": "Quý tộc mới liên minh với tư sản chống lại vua chuyên chế."
                    },
                    {
                      "text": "Thể chế quân chủ lập hiến ở Anh đặt Quốc hội dưới sự kiểm soát tuyệt đối của nhà vua.",
                      "answer": false,
                      "explanation": "Quyền lực thực tế thuộc về Quốc hội, vua 'trị vì nhưng không cai trị'."
                    },
                    {
                      "text": "Cách mạng Anh mở đường cho cuộc Cách mạng công nghiệp bùng nổ vào thế kỉ XVIII.",
                      "answer": true,
                      "explanation": "Thắng lợi của CNTB ở Anh tạo tiền đề cho Cách mạng công nghiệp."
                    }
                  ]
                },
                {
                  "id": "su11_b1_n_tf3",
                  "context": "Tư liệu: Năm 1789, Quốc hội Lập hiến Pháp thông qua Tuyên ngôn Nhân quyền và Dân quyền với khẩu hiệu nổi tiếng 'Tự do – Bình đẳng – Bác ái'.",
                  "statements": [
                    {
                      "text": "Tuyên ngôn khẳng định quyền tư hữu tài sản là quyền bất khả xâm phạm.",
                      "answer": true,
                      "explanation": "Đây là nguyên tắc cốt lõi bảo vệ tài sản của giai cấp tư sản."
                    },
                    {
                      "text": "Nông dân Pháp được chia lại ruộng đất triệt để nhất dưới thời phái Gia-cô-banh.",
                      "answer": true,
                      "explanation": "Chính quyền Gia-cô-banh xóa bỏ mọi nghĩa vụ phong kiến không đền bù cho nông dân."
                    },
                    {
                      "text": "Tuyên ngôn đã xóa bỏ hoàn toàn mọi bất bình đẳng giàu nghèo trong xã hội tư bản.",
                      "answer": false,
                      "explanation": "Bình đẳng trước pháp luật vẫn đi kèm sự chênh lệch giàu nghèo về kinh tế."
                    },
                    {
                      "text": "Cách mạng Pháp chỉ tác động đến châu Âu, không ảnh hưởng tới các thuộc địa.",
                      "answer": false,
                      "explanation": "Nó cổ vũ mạnh mẽ phong trào đấu tranh ở Mỹ Latinh và nhiều nơi khác."
                    }
                  ]
                },
                {
                  "id": "su11_b1_n_tf4",
                  "context": "Tư liệu: Cuộc Chiến tranh giành độc lập của 13 thuộc địa Anh ở Bắc Mỹ (1775–1783) kết thúc bằng Hòa ước Véc-xai công nhận nền độc lập của Hoa Kỳ.",
                  "statements": [
                    {
                      "text": "Thực dân Anh từng tìm cách kìm hãm sự phát triển công thương nghiệp ở 13 thuộc địa.",
                      "answer": true,
                      "explanation": "Chính quốc coi thuộc địa là nơi cung cấp nguyên liệu và tiêu thụ hàng hóa."
                    },
                    {
                      "text": "Gióc-giơ Oa-sinh-tơn là tổng chỉ huy quân đội thuộc địa và vị tổng thống đầu tiên của Mỹ.",
                      "answer": true,
                      "explanation": "Ông lãnh đạo nghĩa quân giành thắng lợi và được bầu làm Tổng thống đầu tiên."
                    },
                    {
                      "text": "Chiến tranh giành độc lập Bắc Mỹ đã xóa bỏ hoàn toàn chế độ nô lệ trên toàn nước Mỹ.",
                      "answer": false,
                      "explanation": "Chế độ nô lệ ở miền Nam Mỹ vẫn tồn tại đến Nội chiến 1861–1865."
                    },
                    {
                      "text": "Thắng lợi này đánh dấu sự mở rộng của chủ nghĩa tư bản ra ngoài phạm vi châu Âu.",
                      "answer": true,
                      "explanation": "Hoa Kỳ trở thành quốc gia tư sản độc lập đầu tiên ở châu Mỹ."
                    }
                  ]
                },
                {
                  "id": "su11_b1_n_tf5",
                  "context": "Tư liệu: So sánh tính chất và mức độ triệt để giữa các cuộc cách mạng tư sản thời cận đại.",
                  "statements": [
                    {
                      "text": "Cách mạng Hà Lan thế kỉ XVI là cuộc cách mạng tư sản đầu tiên trên thế giới.",
                      "answer": true,
                      "explanation": "Nê-đéc-lan mở đầu thời kì cách mạng tư sản."
                    },
                    {
                      "text": "Cách mạng tư sản Pháp được coi là 'đại cách mạng' vì lật đổ tận gốc phong kiến.",
                      "answer": true,
                      "explanation": "Pháp xóa bỏ hoàn toàn chế độ quân chủ chuyên chế và giải quyết vấn đề ruộng đất."
                    },
                    {
                      "text": "Ở các cuộc cách mạng tư sản, giai cấp tư sản luôn giữ độc quyền lãnh đạo một mình không cần đồng minh.",
                      "answer": false,
                      "explanation": "Tư sản thường liên minh với quý tộc mới (Anh) hoặc chủ nô (Mỹ)."
                    },
                    {
                      "text": "Quần chúng nhân dân là lực lượng hưởng lợi ích chính trị lớn nhất sau khi cách mạng kết thúc.",
                      "answer": false,
                      "explanation": "Giai cấp tư sản nắm chính quyền và hưởng thành quả chủ yếu."
                    }
                  ]
                },
                {
                  "id": "su11_b1_n_tf6",
                  "context": "Tư liệu: Trước cách mạng, ở Anh có phong trào Thanh giáo, còn ở Pháp có Triết học Ánh sáng.",
                  "statements": [
                    {
                      "text": "Thanh giáo là một nhánh tôn giáo cải cách đòi thanh lọc các tàn dư Công giáo bảo thủ.",
                      "answer": true,
                      "explanation": "Tư sản và quý tộc mới Anh dùng Thanh giáo làm ngọn cờ tập hợp lực lượng."
                    },
                    {
                      "text": "Vôn-te và Rút-xô đều là những nhà lãnh đạo quân sự trực tiếp chỉ huy quân đội Pháp năm 1789.",
                      "answer": false,
                      "explanation": "Họ là các nhà tư tưởng sống trước khi cách mạng bùng nổ."
                    },
                    {
                      "text": "Cả hai trào lưu tư tưởng đều góp phần thức tỉnh và tập hợp lực lượng chống chế độ cũ.",
                      "answer": true,
                      "explanation": "Tiền đề tư tưởng đóng vai trò mở đường cho cách mạng."
                    },
                    {
                      "text": "Ở Bắc Mỹ, tư tưởng dân chủ tư sản không hề xuất hiện trước năm 1775.",
                      "answer": false,
                      "explanation": "Tư tưởng tự do, quyền tự nhiên đã lan tỏa mạnh mẽ vào Bắc Mỹ."
                    }
                  ]
                },
                {
                  "id": "su11_b1_n_tf7",
                  "context": "Tư liệu: Cách mạng tư sản thực chất là cuộc cách mạng xã hội thay thế chế độ phong kiến bằng chế độ tư bản chủ nghĩa.",
                  "statements": [
                    {
                      "text": "Sự phát triển của công trường thủ công và thương mại là cơ sở kinh tế của cách mạng tư sản.",
                      "answer": true,
                      "explanation": "Kinh tế TBCN phát triển đòi hỏi thị trường tự do và chính quyền phù hợp."
                    },
                    {
                      "text": "Cách mạng tư sản chỉ diễn ra dưới hình thức đấu tranh vũ trang, không bao giờ có cải cách.",
                      "answer": false,
                      "explanation": "Một số nước xác lập CNTB qua thống nhất đất nước hoặc cải cách (Đức, Ý, Nhật)."
                    },
                    {
                      "text": "Sau cách mạng tư sản, lực lượng sản xuất được giải phóng mạnh mẽ.",
                      "answer": true,
                      "explanation": "Tạo điều kiện cho khoa học kĩ thuật và công nghiệp bùng nổ."
                    },
                    {
                      "text": "Cách mạng tư sản không mang lại bất kỳ quyền tự do dân chủ nào cho người dân.",
                      "answer": false,
                      "explanation": "Người dân từ thân phận thần dân trở thành công dân có các quyền cơ bản trên luật pháp."
                    }
                  ]
                },
                {
                  "id": "su11_b1_n_tf8",
                  "context": "Tư liệu: 'Tất cả mọi người đều sinh ra có quyền bình đẳng. Tạo hóa cho họ những quyền không ai có thể xâm phạm được...' (Tuyên ngôn Độc lập Mỹ 1776).",
                  "statements": [
                    {
                      "text": "Đoạn trích khẳng định quyền con người tự nhiên và bình đẳng.",
                      "answer": true,
                      "explanation": "Đây là tinh thần tiến bộ nổi bật của Tuyên ngôn Độc lập Mỹ."
                    },
                    {
                      "text": "Văn kiện này do Chủ tịch Hồ Chí Minh trích dẫn mở đầu Tuyên ngôn Độc lập năm 1945.",
                      "answer": true,
                      "explanation": "Chủ tịch Hồ Chí Minh đã trích dẫn câu bất hủ này."
                    },
                    {
                      "text": "Tuyên ngôn Độc lập Mỹ ra đời sau Cách mạng tư sản Pháp.",
                      "answer": false,
                      "explanation": "Tuyên ngôn Mỹ ra đời năm 1776, trước Cách mạng Pháp (1789)."
                    },
                    {
                      "text": "Tuyên ngôn đã trực tiếp trao quyền bầu cử cho nô lệ da đen ở miền Nam Mỹ.",
                      "answer": false,
                      "explanation": "Nô lệ da đen chưa được giải phóng và chưa có quyền bầu cử vào năm 1776."
                    }
                  ]
                }
              ],
              "short": []
            }
          }
        },
        {
          "id": "bai2",
          "title": "Bài 2: Sự xác lập và phát triển của chủ nghĩa tư bản",
          "summaryHtml": "\n        <h3 class=\"font-bold text-slate-900\">1. Sự xác lập chủ nghĩa tư bản ở châu Âu và Bắc Mỹ</h3>\n        <p>Sau Cách mạng Anh, Pháp và Chiến tranh giành độc lập Bắc Mỹ, cuộc <b>Cách mạng công nghiệp</b> (từ thập kỉ 60 thế kỉ XVIII ở Anh) lan rộng, khẳng định sự thắng lợi của CNTB. Đến thập kỉ 60–70 thế kỉ XIX (thống nhất Đức, Ý; Nội chiến Mỹ...), CNTB được xác lập vững chắc ở châu Âu và Bắc Mỹ.</p>\n        <h3 class=\"font-bold text-slate-900 mt-3\">2. Sự phát triển của chủ nghĩa tư bản</h3>\n        <ul class=\"list-disc pl-5 space-y-1\">\n          <li><b>Mở rộng toàn cầu:</b> Phong trào giành độc lập ở Mỹ Latinh (nửa đầu TK XIX); <b>Duy tân Minh Trị</b> (1868) đưa Nhật Bản thành nước TBCN; <b>Cách mạng Tân Hợi</b> (1911) ở Trung Quốc lật đổ Mãn Thanh.</li>\n          <li><b>Chủ nghĩa đế quốc &amp; xâm lược thuộc địa:</b> Cuối TK XIX – đầu TK XX, các nước tư bản đẩy mạnh xâm chiếm thuộc địa ở Á, Phi, Mỹ Latinh; Anh có hệ thống thuộc địa rộng lớn nhất (<i>\"đế quốc mà Mặt Trời không bao giờ lặn\"</i>).</li>\n          <li><b>Từ tự do cạnh tranh sang độc quyền:</b> Hình thành các tổ chức độc quyền lớn như <b>cácten, xanhđica</b> (Đức, Pháp) và <b>tơrớt</b> (Mỹ) chi phối kinh tế.</li>\n        </ul>\n        <h3 class=\"font-bold text-slate-900 mt-3\">3. Chủ nghĩa tư bản hiện đại</h3>\n        <p>Từ sau Chiến tranh thế giới thứ hai, CNTB hiện đại kết hợp sức mạnh độc quyền với nhà nước, có sức sản xuất phát triển cao dựa trên khoa học – công nghệ, điều chỉnh quan hệ xã hội nhưng vẫn tồn tại mâu thuẫn cơ bản (phân hóa giàu nghèo, khủng hoảng kinh tế – tài chính).</p>\n    ",
          "levels": {
            "hieu": {
              "mc": [
                {
                  "id": "su11_b2_h_mc1",
                  "question": "Cuộc cách mạng nào bắt đầu ở Anh từ thập kỉ 60 thế kỉ XVIII đã khẳng định sự thắng lợi hoàn toàn của chủ nghĩa tư bản trước phong kiến?",
                  "options": [
                    "Cách mạng công nghiệp",
                    "Cách mạng xanh",
                    "Cách mạng vô sản",
                    "Cách mạng văn hóa"
                  ],
                  "correct": 0,
                  "explanation": "Cách mạng công nghiệp tạo ra năng suất vượt trội, chuyển từ lao động thủ công sang máy móc."
                },
                {
                  "id": "su11_b2_h_mc2",
                  "question": "Sự kiện nào ở châu Á bắt đầu từ năm 1868 đã đưa Nhật Bản từ một nước phong kiến trở thành nước tư bản chủ nghĩa?",
                  "options": [
                    "Cuộc Duy tân Minh Trị",
                    "Cách mạng Tân Hợi",
                    "Phong trào Ngũ Tứ",
                    "Cải cách Rama V"
                  ],
                  "correct": 0,
                  "explanation": "Duy tân Minh Trị (1868) giúp Nhật Bản hiện đại hóa toàn diện và giữ vững độc lập."
                },
                {
                  "id": "su11_b2_h_mc3",
                  "question": "Cuộc Cách mạng Tân Hợi năm 1911 ở Trung Quốc đã đạt được kết quả quan trọng nào?",
                  "options": [
                    "Lật đổ triều đại Mãn Thanh, chấm dứt chế độ quân chủ chuyên chế tồn tại lâu đời",
                    "Đưa Trung Quốc đi theo con đường xã hội chủ nghĩa",
                    "Đánh đuổi hoàn toàn mọi thế lực đế quốc ra khỏi Trung Quốc",
                    "Thiết lập chế độ quân chủ chuyên chế mới"
                  ],
                  "correct": 0,
                  "explanation": "Cách mạng Tân Hợi (1911) do Tôn Trung Sơn lãnh đạo đã mở đường cho CNTB phát triển ở Trung Quốc."
                },
                {
                  "id": "su11_b2_h_mc4",
                  "question": "Vào cuối thế kỉ XIX – đầu thế kỉ XX, chủ nghĩa tư bản chuyển từ giai đoạn tự do cạnh tranh sang giai đoạn nào?",
                  "options": [
                    "Độc quyền (chủ nghĩa đế quốc)",
                    "Kinh tế bao cấp",
                    "Thương nghiệp sơ khai",
                    "Phong kiến phân quyền"
                  ],
                  "correct": 0,
                  "explanation": "Quá trình tích tụ và tập trung tư bản dẫn tới hình thành các tổ chức độc quyền."
                },
                {
                  "id": "su11_b2_h_mc5",
                  "question": "Hình thức tổ chức độc quyền tiêu biểu xuất hiện ở Đức và Pháp cuối thế kỉ XIX – đầu thế kỉ XX là gì?",
                  "options": [
                    "Cácten và xanhđica",
                    "Tơrớt",
                    "Công ty Đông Ấn",
                    "Công xã"
                  ],
                  "correct": 0,
                  "explanation": "Cácten, xanhđica phổ biến ở Đức và Pháp; còn tơrớt phổ biến ở Mỹ."
                },
                {
                  "id": "su11_b2_h_mc6",
                  "question": "Tổ chức độc quyền điển hình ra đời và phát triển mạnh ở nước Mỹ cuối thế kỉ XIX – đầu thế kỉ XX là gì?",
                  "options": [
                    "Tơrớt",
                    "Cácten",
                    "Xanhđica",
                    "Phường hội"
                  ],
                  "correct": 0,
                  "explanation": "Ở Mỹ hình thành các tập đoàn độc quyền khổng lồ gọi là tơrớt (Trust)."
                },
                {
                  "id": "su11_b2_h_mc7",
                  "question": "Đầu thế kỉ XX, quốc gia đế quốc nào có hệ thống thuộc địa rộng lớn nhất thế giới, được mệnh danh là 'đế quốc mà Mặt Trời không bao giờ lặn'?",
                  "options": [
                    "Anh",
                    "Pháp",
                    "Đức",
                    "Mỹ"
                  ],
                  "correct": 0,
                  "explanation": "Thuộc địa của Anh chiếm tới 1/4 diện tích và 1/4 dân số thế giới năm 1914."
                },
                {
                  "id": "su11_b2_h_mc8",
                  "question": "Chủ nghĩa đế quốc ra đời gắn liền trực tiếp với quá trình nào của các nước tư bản?",
                  "options": [
                    "Xâm lược, mở rộng thuộc địa để tìm thị trường, nguyên liệu và xuất khẩu tư bản",
                    "Giải phóng hoàn toàn các dân tộc thuộc địa",
                    "Thu hẹp sản xuất công nghiệp trong nước",
                    "Hợp tác bình đẳng với các nước châu Á, châu Phi"
                  ],
                  "correct": 0,
                  "explanation": "Nhu cầu nguyên liệu, nhân công và thị trường thúc đẩy các nước tư bản đi xâm lược thuộc địa."
                },
                {
                  "id": "su11_b2_h_mc9",
                  "question": "Sự kiện nào đánh dấu sự mở rộng của chủ nghĩa tư bản ra ngoài phạm vi châu Âu từ cuối thế kỉ XVIII?",
                  "options": [
                    "Chiến tranh giành độc lập của 13 thuộc địa Anh ở Bắc Mỹ",
                    "Cách mạng tư sản Anh",
                    "Thống nhất nước Đức",
                    "Cách mạng Tân Hợi"
                  ],
                  "correct": 0,
                  "explanation": "Sự ra đời của Hợp chúng quốc Hoa Kỳ đưa CNTB vượt ra ngoài châu Âu."
                },
                {
                  "id": "su11_b2_h_mc10",
                  "question": "Đặc điểm nổi bật của chủ nghĩa tư bản hiện đại (từ sau Chiến tranh thế giới thứ hai đến nay) là gì?",
                  "options": [
                    "Kết hợp sức mạnh kinh tế của độc quyền tư nhân với sức mạnh chính trị của nhà nước",
                    "Quay trở lại hình thức lao động thủ công truyền thống",
                    "Xóa bỏ hoàn toàn vai trò điều tiết của nhà nước",
                    "Chấm dứt mọi cuộc khủng hoảng kinh tế chu kì"
                  ],
                  "correct": 0,
                  "explanation": "CNTB hiện đại là chủ nghĩa tư bản độc quyền nhà nước với trình độ khoa học – công nghệ cao."
                },
                {
                  "id": "su11_b2_h_mc11",
                  "question": "Thách thức lớn mà chủ nghĩa tư bản hiện đại vẫn đang phải đối mặt là gì?",
                  "options": [
                    "Bất bình đẳng xã hội, phân hóa giàu nghèo và khủng hoảng kinh tế – tài chính",
                    "Thiếu hoàn toàn lực lượng lao động có trình độ",
                    "Không có khả năng ứng dụng công nghệ thông tin",
                    "Sự quay trở lại của chế độ phong kiến châu Âu"
                  ],
                  "correct": 0,
                  "explanation": "Dù có khả năng tự điều chỉnh, CNTB hiện đại vẫn tồn tại những mâu thuẫn nội tại sâu sắc."
                },
                {
                  "id": "su11_b2_h_mc12",
                  "question": "Nửa đầu thế kỉ XIX, phong trào đấu tranh giành độc lập ở khu vực Mỹ Latinh đã lật đổ ách thống trị của thực dân nào?",
                  "options": [
                    "Tây Ban Nha và Bồ Đào Nha",
                    "Anh và Đức",
                    "Hà Lan và Nhật Bản",
                    "Nga và Áo"
                  ],
                  "correct": 0,
                  "explanation": "Các thuộc địa ở Mỹ Latinh thoát khỏi Tây Ban Nha và Bồ Đào Nha, lập nên các quốc gia tư sản mới."
                }
              ],
              "tf": [
                {
                  "id": "su11_b2_h_tf1",
                  "context": "Tư liệu: Cuối thế kỉ XIX – đầu thế kỉ XX, quá trình tích tụ và tập trung tư bản diễn ra mạnh mẽ dẫn đến sự hình thành các tổ chức độc quyền.",
                  "statements": [
                    {
                      "text": "Sự ra đời của các tổ chức độc quyền đánh dấu CNTB chuyển sang giai đoạn độc quyền.",
                      "answer": true,
                      "explanation": "Đây là bước chuyển mang tính bước ngoặt của CNTB."
                    },
                    {
                      "text": "Tơrớt là hình thức tổ chức độc quyền phổ biến ở Đức và Pháp.",
                      "answer": false,
                      "explanation": "Cácten, xanhđica phổ biến ở Đức và Pháp; tơrớt phổ biến ở Mỹ."
                    },
                    {
                      "text": "Các tổ chức độc quyền đã chi phối nền kinh tế và tác động mạnh tới chính trị các nước đế quốc.",
                      "answer": true,
                      "explanation": "Tư bản tài chính nắm quyền lực lớn trong nền kinh tế và nhà nước."
                    },
                    {
                      "text": "Trong giai đoạn độc quyền, các nước tư bản ngừng việc xâm lược thuộc địa.",
                      "answer": false,
                      "explanation": "Ngược lại, cuộc đua tranh giành thuộc địa diễn ra gay gắt hơn."
                    }
                  ]
                },
                {
                  "id": "su11_b2_h_tf2",
                  "context": "Tư liệu: Đến năm 1914, thuộc địa của đế quốc Anh chiếm khoảng 33 triệu km² với 400 triệu người, gấp 12 lần thuộc địa của Đức và 3 lần của Pháp.",
                  "statements": [
                    {
                      "text": "Anh là đế quốc có hệ thống thuộc địa rộng lớn nhất thế giới đầu thế kỉ XX.",
                      "answer": true,
                      "explanation": "Anh chiếm 1/4 diện tích và dân số thế giới."
                    },
                    {
                      "text": "Đức có diện tích thuộc địa lớn hơn Pháp và Anh.",
                      "answer": false,
                      "explanation": "Đức là nước đế quốc trẻ nên có ít thuộc địa hơn hẳn Anh và Pháp."
                    },
                    {
                      "text": "Mâu thuẫn về chia lại thuộc địa giữa các nước đế quốc là nguyên nhân dẫn tới Chiến tranh thế giới thứ nhất.",
                      "answer": true,
                      "explanation": "Sự phát triển không đều giữa các đế quốc làm bùng nổ chiến tranh."
                    },
                    {
                      "text": "Hệ thống thuộc địa của Anh chỉ tập trung ở châu Âu.",
                      "answer": false,
                      "explanation": "Thuộc địa của Anh trải rộng khắp châu Á, châu Phi, châu Mỹ và châu Đại Dương."
                    }
                  ]
                },
                {
                  "id": "su11_b2_h_tf3",
                  "context": "Tư liệu: Ở châu Á, cuộc Duy tân Minh Trị (1868) ở Nhật Bản và Cách mạng Tân Hợi (1911) ở Trung Quốc đánh dấu sự mở rộng của CNTB.",
                  "statements": [
                    {
                      "text": "Duy tân Minh Trị đã đưa Nhật Bản trở thành nước tư bản chủ nghĩa đầu tiên ở châu Á.",
                      "answer": true,
                      "explanation": "Nhật Bản thoát khỏi nguy cơ trở thành thuộc địa nhờ cải cách toàn diện."
                    },
                    {
                      "text": "Cách mạng Tân Hợi năm 1911 do giai cấp vô sản Trung Quốc lãnh đạo.",
                      "answer": false,
                      "explanation": "Cách mạng Tân Hợi do giai cấp tư sản (Tôn Trung Sơn, Đồng minh hội) lãnh đạo."
                    },
                    {
                      "text": "Cách mạng Tân Hợi đã lật đổ triều đại Mãn Thanh, lập nên nước Trung Hoa Dân quốc.",
                      "answer": true,
                      "explanation": "Chế độ quân chủ chuyên chế hàng nghìn năm ở Trung Quốc chấm dứt."
                    },
                    {
                      "text": "Sau năm 1868, Nhật Bản vẫn giữ nguyên chế độ phong kiến lạc hậu đóng cửa.",
                      "answer": false,
                      "explanation": "Nhật Bản mở cửa, học tập khoa học kĩ thuật và thể chế phương Tây."
                    }
                  ]
                },
                {
                  "id": "su11_b2_h_tf4",
                  "context": "Tư liệu: Chủ nghĩa tư bản hiện đại phát triển dựa trên thành tựu của cuộc Cách mạng công nghiệp lần thứ ba và thứ tư.",
                  "statements": [
                    {
                      "text": "CNTB hiện đại có sức sản xuất phát triển rất cao và khả năng tự điều chỉnh.",
                      "answer": true,
                      "explanation": "Nhờ ứng dụng công nghệ cao và điều tiết vĩ mô của nhà nước."
                    },
                    {
                      "text": "Trong CNTB hiện đại, tỉ trọng ngành dịch vụ và kinh tế tri thức tăng nhanh.",
                      "answer": true,
                      "explanation": "Chuyển dịch mạnh từ công nghiệp truyền thống sang công nghệ cao, dịch vụ."
                    },
                    {
                      "text": "CNTB hiện đại đã xóa bỏ hoàn toàn tình trạng thất nghiệp và khủng hoảng kinh tế.",
                      "answer": false,
                      "explanation": "Khủng hoảng chu kì (như 2008) và thất nghiệp vẫn tiếp diễn."
                    },
                    {
                      "text": "Khoảng cách giàu nghèo trong lòng các nước tư bản phát triển hiện nay hoàn toàn biến mất.",
                      "answer": false,
                      "explanation": "Phân hóa giàu nghèo vẫn là thách thức lớn."
                    }
                  ]
                }
              ],
              "short": []
            },
            "nho": {
              "mc": [
                {
                  "id": "su11_b2_n_mc1",
                  "question": "Nhân tố nào thúc đẩy các nước tư bản phương Tây đẩy mạnh xâm lược thuộc địa vào cuối thế kỉ XIX?",
                  "options": [
                    "Nhu cầu bức thiết về nguyên liệu, nhân công giá rẻ, thị trường tiêu thụ và nơi đầu tư tư bản",
                    "Mong muốn truyền bá văn hóa miễn phí cho các nước chậm phát triển",
                    "Thiếu hụt đất đai trồng trọt cho nông dân châu Âu",
                    "Sự sụp đổ của hệ thống tổ chức độc quyền"
                  ],
                  "correct": 0,
                  "explanation": "Kinh tế độc quyền phát triển đòi hỏi mở rộng nguồn nguyên liệu và xuất khẩu tư bản ra nước ngoài."
                },
                {
                  "id": "su11_b2_n_mc2",
                  "question": "Sự kiện nào vào tháng 1/1871 đánh dấu việc hoàn thành thống nhất nước Đức theo con đường tư bản chủ nghĩa?",
                  "options": [
                    "Lễ tuyên bố thành lập Đế quốc Đức tại Cung điện Véc-xai",
                    "Cách mạng tháng Ba ở Béc-lin",
                    "Nội chiến giữa các bang miền Bắc và miền Nam",
                    "Kí kết Hòa ước Béc-lin"
                  ],
                  "correct": 0,
                  "explanation": "Phổ đánh bại Pháp và tuyên bố thành lập Đế quốc Đức tại Véc-xai tháng 1/1871."
                },
                {
                  "id": "su11_b2_n_mc3",
                  "question": "Trong thập kỉ 60 của thế kỉ XIX, cuộc chiến tranh nào ở Mỹ đã tạo điều kiện cho chủ nghĩa tư bản phát triển mạnh mẽ trên toàn lãnh thổ?",
                  "options": [
                    "Nội chiến Mỹ (1861–1865)",
                    "Chiến tranh giành độc lập (1775–1783)",
                    "Chiến tranh Mỹ – Tây Ban Nha (1898)",
                    "Chiến tranh thế giới thứ nhất"
                  ],
                  "correct": 0,
                  "explanation": "Thắng lợi của miền Bắc tư sản trước miền Nam chủ nô đã xóa bỏ chế độ nô lệ và thống nhất thị trường Mỹ."
                },
                {
                  "id": "su11_b2_n_mc4",
                  "question": "Tư bản tài chính trong giai đoạn chủ nghĩa đế quốc hình thành từ sự dung hợp giữa hai bộ phận nào?",
                  "options": [
                    "Tư bản công nghiệp độc quyền và tư bản ngân hàng độc quyền",
                    "Tư bản thương nghiệp và địa chủ phong kiến",
                    "Tư bản nông nghiệp và thợ thủ công",
                    "Tư bản nhà nước và công xã nông thôn"
                  ],
                  "correct": 0,
                  "explanation": "Theo V.I. Lê-nin, tư bản ngân hàng kết hợp với tư bản công nghiệp tạo nên tư bản tài chính."
                },
                {
                  "id": "su11_b2_n_mc5",
                  "question": "Vào đầu thế kỉ XX, hai nước đế quốc nào có nền công nghiệp vươn lên vượt Anh và Pháp?",
                  "options": [
                    "Mỹ và Đức",
                    "Ý và Nhật Bản",
                    "Nga và Tây Ban Nha",
                    "Bồ Đào Nha và Hà Lan"
                  ],
                  "correct": 0,
                  "explanation": "Mỹ và Đức ứng dụng kĩ thuật mới nhanh hơn nên công nghiệp phát triển vượt bậc, làm thay đổi tương quan lực lượng."
                },
                {
                  "id": "su11_b2_n_mc6",
                  "question": "Vì sao nước Anh cuối thế kỉ XIX lại được gọi là 'chủ nghĩa đế quốc thực dân'?",
                  "options": [
                    "Vì sự giàu mạnh và tồn tại của đế quốc Anh phụ thuộc phần lớn vào hệ thống thuộc địa khổng lồ",
                    "Vì Anh không phát triển công nghiệp mà chỉ làm nông nghiệp",
                    "Vì Anh không có bất kỳ thuộc địa nào ở châu Á",
                    "Vì Anh là thuộc địa cũ của Tây Ban Nha"
                  ],
                  "correct": 0,
                  "explanation": "Anh thu lợi nhuận khổng lồ từ việc khai thác, bóc lột thuộc địa trên toàn cầu."
                },
                {
                  "id": "su11_b2_n_mc7",
                  "question": "Vì sao nước Pháp cuối thế kỉ XIX được gọi là 'chủ nghĩa đế quốc cho vay lãi'?",
                  "options": [
                    "Vì phần lớn tư bản của Pháp được đem đi cho các nước khác vay lấy lãi cao",
                    "Vì Pháp chỉ cho nông dân trong nước vay tiền",
                    "Vì Pháp không có hệ thống thuộc địa ở châu Phi và châu Á",
                    "Vì Pháp cấm hoàn toàn hoạt động ngân hàng"
                  ],
                  "correct": 0,
                  "explanation": "Tư bản Pháp tập trung vào xuất khẩu tư bản dưới hình thức cho vay lấy lãi."
                },
                {
                  "id": "su11_b2_n_mc8",
                  "question": "Tổ chức chính trị nào đã lãnh đạo Cách mạng Tân Hợi (1911) ở Trung Quốc?",
                  "options": [
                    "Trung Quốc Đồng minh hội",
                    "Đảng Cộng sản Trung Quốc",
                    "Nghĩa Hòa đoàn",
                    "Thái bình Thiên quốc"
                  ],
                  "correct": 0,
                  "explanation": "Tôn Trung Sơn thành lập Trung Quốc Đồng minh hội (1905) để lãnh đạo cách mạng."
                },
                {
                  "id": "su11_b2_n_mc9",
                  "question": "Hạn chế lớn nhất của Cách mạng Tân Hợi (1911) ở Trung Quốc là gì?",
                  "options": [
                    "Không xóa bỏ tận gốc chế độ phong kiến và không đụng chạm tới các nước đế quốc",
                    "Không lật đổ được triều đại Mãn Thanh",
                    "Không thành lập được chính phủ lâm thời",
                    "Chỉ diễn ra trong phạm vi thành phố Bắc Kinh"
                  ],
                  "correct": 0,
                  "explanation": "Cách mạng thỏa hiệp với Viên Thế Khải, không giải quyết ruộng đất cho nông dân và không chống đế quốc."
                },
                {
                  "id": "su11_b2_n_mc10",
                  "question": "Điểm giống nhau giữa Duy tân Minh Trị (Nhật Bản) và thống nhất nước Đức (1871) là gì?",
                  "options": [
                    "Đều mở đường cho chủ nghĩa tư bản phát triển mạnh mẽ và nhanh chóng tiến lên đế quốc chủ nghĩa",
                    "Đều do giai cấp vô sản lãnh đạo giành chính quyền",
                    "Đều dẫn tới việc đánh mất độc lập dân tộc",
                    "Đều xóa bỏ hoàn toàn vai trò của hoàng đế"
                  ],
                  "correct": 0,
                  "explanation": "Cả Đức và Nhật đều phát triển nhanh chóng sau đó và chạy đua xâm lược thuộc địa."
                },
                {
                  "id": "su11_b2_n_mc11",
                  "question": "Học thuyết 'Tam dân' của Tôn Trung Sơn gồm ba nội dung nào?",
                  "options": [
                    "Dân tộc độc lập, dân quyền tự do, dân sinh hạnh phúc",
                    "Dân giàu, nước mạnh, xã hội công bằng",
                    "Tự do, bình đẳng, bác ái",
                    "Độc lập, tự chủ, tự cường"
                  ],
                  "correct": 0,
                  "explanation": "Tam dân là Dân tộc, Dân quyền, Dân sinh — cương lĩnh của Trung Quốc Đồng minh hội."
                },
                {
                  "id": "su11_b2_n_mc12",
                  "question": "Tác động tích cực của Cách mạng công nghiệp cuối thế kỉ XVIII – đầu thế kỉ XIX đối với chủ nghĩa tư bản là gì?",
                  "options": [
                    "Thúc đẩy quá trình đô thị hóa, tăng năng suất lao động và khẳng định ưu thế của CNTB",
                    "Xóa bỏ hoàn toàn giai cấp công nhân",
                    "Làm cho kinh tế nông nghiệp phong kiến thống trị trở lại",
                    "Giảm nhu cầu giao thương giữa các quốc gia"
                  ],
                  "correct": 0,
                  "explanation": "Cách mạng công nghiệp tạo cơ sở vật chất – kĩ thuật vững chắc cho CNTB."
                },
                {
                  "id": "su11_b2_n_mc13",
                  "question": "Hai giai cấp cơ bản mới hình thành và đối lập nhau trong xã hội tư bản thời kì Cách mạng công nghiệp là gì?",
                  "options": [
                    "Tư sản và vô sản (công nhân)",
                    "Địa chủ và nông dân",
                    "Chủ nô và nô lệ",
                    "Quý tộc và tăng lữ"
                  ],
                  "correct": 0,
                  "explanation": "Sự phát triển đại công nghiệp làm giai cấp vô sản lớn mạnh, mâu thuẫn trực tiếp với giai cấp tư sản."
                },
                {
                  "id": "su11_b2_n_mc14",
                  "question": "Trong quá trình xâm lược thuộc địa cuối thế kỉ XIX, khu vực nào bị các nước đế quốc phân chia gần như hoàn toàn chỉ trong vài thập kỉ?",
                  "options": [
                    "Châu Phi",
                    "Bắc Mỹ",
                    "Tây Âu",
                    "Đông Âu"
                  ],
                  "correct": 0,
                  "explanation": "Đến đầu thế kỉ XX, hầu như toàn bộ châu Phi đã bị chia cắt thành thuộc địa của Anh, Pháp, Đức, Bỉ, Ý..."
                },
                {
                  "id": "su11_b2_n_mc15",
                  "question": "Biểu hiện nào chứng tỏ chủ nghĩa tư bản hiện đại có khả năng tự điều chỉnh để tồn tại và phát triển?",
                  "options": [
                    "Ban hành các chính sách an sinh xã hội, bảo hiểm và điều tiết kinh tế của nhà nước",
                    "Xóa bỏ hoàn toàn sở hữu tư nhân về tư liệu sản xuất",
                    "Từ bỏ ứng dụng khoa học công nghệ mới",
                    "Chuyển toàn bộ nền kinh tế về tự cung tự cấp"
                  ],
                  "correct": 0,
                  "explanation": "Nhà nước tư sản hiện đại điều chỉnh phúc lợi và phân phối để xoa dịu mâu thuẫn xã hội."
                },
                {
                  "id": "su11_b2_n_mc16",
                  "question": "Trong nền kinh tế của CNTB hiện đại, nguồn lực nào ngày càng giữ vai trò quyết định tăng trưởng?",
                  "options": [
                    "Tri thức, khoa học – công nghệ cao và đổi mới sáng tạo",
                    "Sức lao động thủ công giản đơn",
                    "Khai thác tài nguyên thô không qua chế biến",
                    "Thuế khóa phong kiến"
                  ],
                  "correct": 0,
                  "explanation": "Kinh tế tri thức và công nghệ số là động lực trung tâm của CNTB hiện đại."
                },
                {
                  "id": "su11_b2_n_mc17",
                  "question": "Vì sao giữa các tổ chức độc quyền và các nước đế quốc lại thường xảy ra xung đột gay gắt đầu thế kỉ XX?",
                  "options": [
                    "Do sự phát triển không đều về kinh tế làm nảy sinh yêu cầu chia lại thuộc địa và thị trường",
                    "Do tất cả các nước đế quốc đều thiếu tài nguyên than đá",
                    "Do các nước đế quốc đều muốn giải phóng thuộc địa cho nhau",
                    "Do sự sụp đổ của thị trường chứng khoán năm 1991"
                  ],
                  "correct": 0,
                  "explanation": "Đức và Mỹ vươn lên nhưng ít thuộc địa hơn Anh, Pháp nên đòi chia lại thế giới."
                },
                {
                  "id": "su11_b2_n_mc18",
                  "question": "Công cuộc cải cách ở Ý trong thập kỉ 60–70 thế kỉ XIX diễn ra dưới hình thức nào để xác lập CNTB?",
                  "options": [
                    "Đấu tranh thống nhất đất nước",
                    "Cách mạng vô sản",
                    "Chiến tranh giành độc lập từ Mỹ",
                    "Cải cách của nhà vua chuyên chế"
                  ],
                  "correct": 0,
                  "explanation": "Ý hoàn thành thống nhất đất nước năm 1870, tạo thị trường dân tộc thống nhất cho CNTB."
                },
                {
                  "id": "su11_b2_n_mc19",
                  "question": "Một trong những thủ đoạn bóc lột phổ biến của chủ nghĩa đế quốc đối với các nước thuộc địa là gì?",
                  "options": [
                    "Vơ vét tài nguyên, bóc lột nhân công rẻ mạt và biến thuộc địa thành thị trường tiêu thụ độc quyền",
                    "Đầu tư xây dựng nền công nghiệp nặng hiện đại ngang bằng chính quốc",
                    "Trao quyền tự quyết hoàn toàn về kinh tế cho người dân bản xứ",
                    "Miễn toàn bộ thuế khóa cho nông dân thuộc địa"
                  ],
                  "correct": 0,
                  "explanation": "Chính quốc kìm hãm công nghiệp bản xứ để giữ thuộc địa ở thế phụ thuộc."
                },
                {
                  "id": "su11_b2_n_mc20",
                  "question": "Quốc gia nào ở Đông Nam Á đã tiến hành cải cách tương đồng với Duy tân Minh Trị để giữ được độc lập trước thực dân phương Tây?",
                  "options": [
                    "Xiêm (Thái Lan)",
                    "Miến Điện",
                    "Phi-líp-pin",
                    "In-đô-nê-xi-a"
                  ],
                  "correct": 0,
                  "explanation": "Vua Ra-ma IV và Ra-ma V ở Xiêm đã cải cách theo hướng hiện đại hóa và ngoại giao khôn khéo."
                },
                {
                  "id": "su11_b2_n_mc21",
                  "question": "Khái niệm 'xuất khẩu tư bản' trong giai đoạn chủ nghĩa đế quốc có nghĩa là gì?",
                  "options": [
                    "Đem vốn đầu tư hoặc cho vay ra nước ngoài (nhất là thuộc địa) để thu lợi nhuận cao",
                    "Chỉ xuất khẩu hàng hóa nông sản sang nước khác",
                    "Bán toàn bộ nhà máy trong nước cho nước ngoài",
                    "Ngừng mọi hoạt động đầu tư quốc tế"
                  ],
                  "correct": 0,
                  "explanation": "Xuất khẩu tư bản (đầu tư trực tiếp xây đồn điền, hầm mỏ, đường sắt hoặc cho vay) là đặc trưng của đế quốc chủ nghĩa."
                },
                {
                  "id": "su11_b2_n_mc22",
                  "question": "Cuộc khủng hoảng tài chính – kinh tế thế giới năm 2008 khởi phát từ quốc gia nào và cho thấy điều gì về CNTB hiện đại?",
                  "options": [
                    "Từ Mỹ, cho thấy CNTB hiện đại vẫn chưa thể khắc phục triệt để khủng hoảng chu kì",
                    "Từ Liên Xô, dẫn tới sự sụp đổ của hệ thống XHCN",
                    "Từ Nhật Bản, kết thúc cuộc Duy tân Minh Trị",
                    "Từ Trung Quốc, chấm dứt cải cách mở cửa"
                  ],
                  "correct": 0,
                  "explanation": "Khủng hoảng tài chính 2008 từ thị trường nhà ở Mỹ lan ra toàn cầu, bộc lộ tính mong manh của tài chính tư bản."
                },
                {
                  "id": "su11_b2_n_mc23",
                  "question": "Thành tựu nào của Cách mạng công nghiệp đã tạo bước nhảy vọt cho giao thông vận tải thế kỉ XIX?",
                  "options": [
                    "Đầu máy xe lửa chạy bằng hơi nước và tàu thủy hơi nước",
                    "Máy bay phản lực và vệ tinh nhân tạo",
                    "Mạng Internet toàn cầu",
                    "Năng lượng hạt nhân"
                  ],
                  "correct": 0,
                  "explanation": "Đầu máy xe lửa của Xti-phen-xơn và tàu thủy của Phơn-tơn giúp kết nối thị trường nhanh chóng."
                },
                {
                  "id": "su11_b2_n_mc24",
                  "question": "Phong trào 'Chiếm lấy phố Wall' ở Mỹ (2011) phản ánh mâu thuẫn nào trong lòng chủ nghĩa tư bản hiện đại?",
                  "options": [
                    "Sự bất bình đẳng giàu nghèo sâu sắc giữa nhóm 1% siêu giàu và 99% dân số còn lại",
                    "Mâu thuẫn giữa nông dân và lãnh chúa phong kiến",
                    "Cuộc đấu tranh đòi thành lập chế độ quân chủ",
                    "Sự phản đối cách mạng công nghiệp lần thứ nhất"
                  ],
                  "correct": 0,
                  "explanation": "Phong trào phản đối sự thao túng của giới tài chính và chênh lệch thu nhập ngày càng lớn."
                }
              ],
              "tf": [
                {
                  "id": "su11_b2_n_tf1",
                  "context": "Tư liệu: Trong giai đoạn tự do cạnh tranh, nhà nước ít can thiệp vào kinh tế; đến giai đoạn hiện đại, nhà nước can thiệp điều tiết sâu vào nền kinh tế.",
                  "statements": [
                    {
                      "text": "Sự can thiệp của nhà nước là đặc trưng quan trọng phân biệt CNTB hiện đại với CNTB tự do cạnh tranh.",
                      "answer": true,
                      "explanation": "Nhà nước dùng thuế, lãi suất, đầu tư công để ổn định vĩ mô."
                    },
                    {
                      "text": "Ở giai đoạn tự do cạnh tranh đã hình thành các tập đoàn tơrớt, cácten thống trị toàn cầu.",
                      "answer": false,
                      "explanation": "Các tổ chức độc quyền hình thành vào cuối TK XIX – đầu TK XX."
                    },
                    {
                      "text": "CNTB hiện đại vẫn duy trì chế độ sở hữu tư nhân về tư liệu sản xuất là chủ yếu.",
                      "answer": true,
                      "explanation": "Bản chất cốt lõi của CNTB không thay đổi."
                    },
                    {
                      "text": "Nhờ điều tiết của nhà nước, CNTB hiện đại không bao giờ xảy ra lạm phát hay suy thoái.",
                      "answer": false,
                      "explanation": "Suy thoái và lạm phát vẫn lặp lại theo chu kì."
                    }
                  ]
                },
                {
                  "id": "su11_b2_n_tf2",
                  "context": "Tư liệu: Cuối thế kỉ XIX, Đức được mệnh danh là 'chủ nghĩa đế quốc quân phiệt hiếu chiến', còn Mỹ là 'xứ sở của các ông vua công nghiệp'.",
                  "statements": [
                    {
                      "text": "Đức chú trọng phát triển công nghiệp nặng và quân sự, ráo riết đòi chia lại thuộc địa.",
                      "answer": true,
                      "explanation": "Đức có tiềm lực quân sự mạnh nhưng ít thuộc địa."
                    },
                    {
                      "text": "Nước Mỹ phát triển công nghiệp bùng nổ nhờ nguồn tài nguyên giàu có và thị trường thống nhất sau Nội chiến.",
                      "answer": true,
                      "explanation": "Mỹ vươn lên đứng đầu thế giới về sản lượng công nghiệp cuối TK XIX."
                    },
                    {
                      "text": "Đặc điểm đế quốc của Đức và Mỹ hoàn toàn giống nhau ở chỗ đều không có tổ chức độc quyền.",
                      "answer": false,
                      "explanation": "Cả hai đều có các tổ chức độc quyền rất lớn."
                    },
                    {
                      "text": "Cả Đức và Mỹ đều không tham gia vào quá trình bành trướng ảnh hưởng ra bên ngoài.",
                      "answer": false,
                      "explanation": "Đức tranh giành thuộc địa ở châu Phi/Thái Bình Dương; Mỹ bành trướng sang Mỹ Latinh và châu Á."
                    }
                  ]
                },
                {
                  "id": "su11_b2_n_tf3",
                  "context": "Tư liệu: Sau năm 1868, Chính phủ Minh Trị ở Nhật Bản bãi bỏ chế độ phong kiến, thực hiện khẩu hiệu 'Phú quốc cường binh'.",
                  "statements": [
                    {
                      "text": "Nhật Bản đã học tập mô hình công nghiệp và giáo dục của các nước phương Tây.",
                      "answer": true,
                      "explanation": "Nhật Bản cử nhiều đoàn ra nước ngoài học hỏi và mời chuyên gia."
                    },
                    {
                      "text": "Cuộc Duy tân Minh Trị giúp Nhật Bản giữ được độc lập và trở thành nước tư bản duy nhất ở châu Á thời điểm đó.",
                      "answer": true,
                      "explanation": "Đây là trường hợp tiêu biểu chuyển hóa thành công từ phong kiến sang tư bản."
                    },
                    {
                      "text": "Sau Duy tân Minh Trị, Nhật Bản theo đuổi chính sách hòa bình vĩnh viễn, không xâm lược nước nào.",
                      "answer": false,
                      "explanation": "Nhật Bản nhanh chóng chuyển sang đế quốc chủ nghĩa, xâm lược Triều Tiên, Trung Quốc."
                    },
                    {
                      "text": "Cải cách Minh Trị chỉ tập trung vào lĩnh vực quân sự, bỏ qua kinh tế và giáo dục.",
                      "answer": false,
                      "explanation": "Cải cách tiến hành toàn diện cả kinh tế, hành chính, giáo dục, quân sự."
                    }
                  ]
                },
                {
                  "id": "su11_b2_n_tf4",
                  "context": "Tư liệu: Chủ nghĩa đế quốc là hệ quả trực tiếp của quá trình xâm lược thuộc địa nhằm tìm kiếm thị trường và lợi nhuận.",
                  "statements": [
                    {
                      "text": "Thuộc địa là nguồn cung cấp nguyên liệu rẻ và nhân công dồi dào cho chính quốc.",
                      "answer": true,
                      "explanation": "Đây là vai trò kinh tế cốt lõi của thuộc địa."
                    },
                    {
                      "text": "Các nước đế quốc phân chia thuộc địa rất đồng đều nhau nên không có mâu thuẫn.",
                      "answer": false,
                      "explanation": "Sự phân chia không đều gây ra mâu thuẫn gay gắt dẫn tới Chiến tranh thế giới."
                    },
                    {
                      "text": "Việt Nam cũng trở thành đối tượng xâm lược của thực dân Pháp trong làn sóng bành trướng này.",
                      "answer": true,
                      "explanation": "Pháp nổ súng xâm lược Việt Nam năm 1858 và hoàn thành bình định cuối TK XIX."
                    },
                    {
                      "text": "Quá trình xâm lược thuộc địa đã thúc đẩy phong trào giải phóng dân tộc ở Á, Phi, Mỹ Latinh.",
                      "answer": true,
                      "explanation": "Áp bức thuộc địa tất yếu dẫn tới đấu tranh giải phóng dân tộc."
                    }
                  ]
                },
                {
                  "id": "su11_b2_n_tf5",
                  "context": "Tư liệu: Các công ty đa quốc gia (MNCs) giữ vai trò chi phối chuỗi cung ứng toàn cầu trong chủ nghĩa tư bản hiện đại.",
                  "statements": [
                    {
                      "text": "Công ty đa quốc gia mở rộng đầu tư sản xuất và tiêu thụ vượt qua biên giới một quốc gia.",
                      "answer": true,
                      "explanation": "Đây là biểu hiện rõ nét của toàn cầu hóa tư bản."
                    },
                    {
                      "text": "Xu hướng toàn cầu hóa giúp các nước tư bản tận dụng lợi thế về nhân công và thị trường thế giới.",
                      "answer": true,
                      "explanation": "Tối ưu hóa lợi nhuận trên quy mô toàn cầu."
                    },
                    {
                      "text": "Công ty đa quốc gia chỉ hoạt động trong lĩnh vực nông nghiệp truyền thống.",
                      "answer": false,
                      "explanation": "Họ hoạt động mạnh nhất ở công nghệ, tài chính, năng lượng, dịch vụ."
                    },
                    {
                      "text": "Sự phát triển của các tập đoàn lớn không gây ra bất kỳ tác động tiêu cực nào tới môi trường.",
                      "answer": false,
                      "explanation": "Khai thác tài nguyên và khí thải công nghiệp gây thách thức môi trường toàn cầu."
                    }
                  ]
                },
                {
                  "id": "su11_b2_n_tf6",
                  "context": "Tư liệu: Nửa đầu thế kỉ XIX, phong trào đấu tranh giành độc lập ở Mỹ Latinh bùng nổ mạnh mẽ.",
                  "statements": [
                    {
                      "text": "Các nước Mỹ Latinh đã thoát khỏi ách thống trị của thực dân Tây Ban Nha và Bồ Đào Nha.",
                      "answer": true,
                      "explanation": "Hàng loạt nước cộng hòa tư sản mới ra đời như Mê-hi-cô, Bra-xin, Ác-hen-ti-na..."
                    },
                    {
                      "text": "Mỹ Latinh sau khi giành độc lập đã trở thành cường quốc công nghiệp vượt trội so với Hoa Kỳ.",
                      "answer": false,
                      "explanation": "Kinh tế Mỹ Latinh sau độc lập còn phụ thuộc nhiều vào tư bản Anh, Mỹ."
                    },
                    {
                      "text": "Cách mạng Tư sản Pháp và Chiến tranh giành độc lập Bắc Mỹ đã cổ vũ phong trào Mỹ Latinh.",
                      "answer": true,
                      "explanation": "Tư tưởng tự do lan tỏa mạnh mẽ tới khu vực này."
                    },
                    {
                      "text": "Phong trào ở Mỹ Latinh không liên quan gì đến sự mở rộng của chủ nghĩa tư bản.",
                      "answer": false,
                      "explanation": "Nó đưa tới sự ra đời các quốc gia theo con đường tư bản ở Mỹ Latinh."
                    }
                  ]
                },
                {
                  "id": "su11_b2_n_tf7",
                  "context": "Tư liệu: Từ giữa thế kỉ XIX, Cách mạng công nghiệp lan rộng từ Anh sang Pháp, Đức, Mỹ.",
                  "statements": [
                    {
                      "text": "Nước Anh từng được mệnh danh là 'công xưởng của thế giới' vào giữa thế kỉ XIX.",
                      "answer": true,
                      "explanation": "Nhờ đi đầu trong Cách mạng công nghiệp."
                    },
                    {
                      "text": "Máy hơi nước của Giêm Oát là phát minh quan trọng nhất thúc đẩy sản xuất công nghiệp.",
                      "answer": true,
                      "explanation": "Giúp nhà máy không còn phụ thuộc vào sức nước gần sông."
                    },
                    {
                      "text": "Cách mạng công nghiệp làm giảm số lượng công nhân trong các nhà máy.",
                      "answer": false,
                      "explanation": "Ngược lại, đội ngũ công nhân công nghiệp tăng lên rất nhanh."
                    },
                    {
                      "text": "Nhờ Cách mạng công nghiệp, các nước phương Tây có ưu thế vượt trội về vũ khí và kĩ thuật khi đi xâm lược.",
                      "answer": true,
                      "explanation": "Tàu sắt, súng trường bắn nhanh tạo ưu thế quân sự lớn."
                    }
                  ]
                },
                {
                  "id": "su11_b2_n_tf8",
                  "context": "Tư liệu: Nhận xét tổng quát về lịch sử chủ nghĩa tư bản từ thế kỉ XVI đến nay.",
                  "statements": [
                    {
                      "text": "Chủ nghĩa tư bản trải qua các giai đoạn: xác lập, tự do cạnh tranh, độc quyền và hiện đại.",
                      "answer": true,
                      "explanation": "Đây là tiến trình phát triển chính của CNTB."
                    },
                    {
                      "text": "Bản chất bóc lột giá trị thặng dư của chủ nghĩa tư bản đã hoàn toàn chấm dứt ở thế kỉ XXI.",
                      "answer": false,
                      "explanation": "Dù hình thức tinh vi hơn, bản chất quan hệ tư bản – lao động làm thuê vẫn tồn tại."
                    },
                    {
                      "text": "Sự phát triển của CNTB đã tạo ra khối lượng của cải vật chất khổng lồ cho nhân loại.",
                      "answer": true,
                      "explanation": "Sức sản xuất phát triển vượt xa mọi thời đại trước."
                    },
                    {
                      "text": "Các nước đang phát triển không thể học hỏi bất cứ kinh nghiệm quản lý hay công nghệ nào từ các nước tư bản.",
                      "answer": false,
                      "explanation": "Thành tựu khoa học, công nghệ và quản trị là tài sản chung của nhân loại cần tiếp thu có chọn lọc."
                    }
                  ]
                }
              ],
              "short": []
            }
          }
        },
        {
          "id": "bai3",
          "title": "Bài 3: Sự hình thành Liên bang Cộng hòa xã hội chủ nghĩa Xô viết",
          "summaryHtml": "\n        <h3 class=\"font-bold text-slate-900\">1. Quá trình hình thành Liên bang CHXHCN Xô viết (Liên Xô)</h3>\n        <ul class=\"list-disc pl-5 space-y-1\">\n          <li><b>Năm 1917:</b> Cách mạng tháng Mười Nga thắng lợi, lập Nhà nước Xô viết (ban hành Sắc lệnh Hòa bình và Sắc lệnh Ruộng đất).</li>\n          <li><b>1918–1920:</b> Các nước cộng hòa Xô viết liên minh quân sự đánh bại thù trong giặc ngoài (14 nước đế quốc can thiệp và quân Bạch vệ).</li>\n          <li><b>12/1922:</b> Đại hội Xô viết toàn Nga thông qua Tuyên ngôn và Hiệp ước thành lập <b>Liên bang Cộng hòa xã hội chủ nghĩa Xô viết (Liên Xô)</b> gồm 4 nước cộng hòa đầu tiên (Nga, U-crai-na, Bê-lô-rút-xi-a, Ngoại Cáp-ca-dơ).</li>\n          <li><b>1/1924:</b> Hiến pháp đầu tiên của Liên Xô được thông qua, hoàn thành quá trình thành lập nhà nước XHCN đầu tiên trên thế giới.</li>\n        </ul>\n        <h3 class=\"font-bold text-slate-900 mt-3\">2. Ý nghĩa sự ra đời của Liên Xô</h3>\n        <ul class=\"list-disc pl-5 space-y-1\">\n          <li><b>Trong nước:</b> Tạo sức mạnh tổng hợp để xây dựng CNXH và bảo vệ đất nước; giải quyết đúng đắn vấn đề dân tộc trên cơ sở <b>tự nguyện, bình đẳng và giúp đỡ lẫn nhau</b>.</li>\n          <li><b>Quốc tế:</b> Chứng minh tính khoa học, đúng đắn của học thuyết Mác – Lênin; cổ vũ mạnh mẽ phong trào giải phóng dân tộc ở thuộc địa và tạo tiền đề cho sự ra đời của hệ thống XHCN sau này.</li>\n        </ul>\n    ",
          "levels": {
            "hieu": {
              "mc": [
                {
                  "id": "su11_b3_h_mc1",
                  "question": "Sự kiện lịch sử nào năm 1917 đã đưa đến sự ra đời của Nhà nước Xô viết đầu tiên trên thế giới?",
                  "options": [
                    "Cách mạng tháng Mười Nga",
                    "Cách mạng tháng Hai Nga",
                    "Cách mạng tư sản Pháp",
                    "Chiến tranh thế giới thứ nhất kết thúc"
                  ],
                  "correct": 0,
                  "explanation": "Thắng lợi của Cách mạng tháng Mười Nga (1917) do Lê-nin và Đảng Bôn-sê-vích lãnh đạo lập ra chính quyền Xô viết."
                },
                {
                  "id": "su11_b3_h_mc2",
                  "question": "Liên bang Cộng hòa xã hội chủ nghĩa Xô viết (Liên Xô) được thành lập vào thời gian nào?",
                  "options": [
                    "Tháng 12/1922",
                    "Tháng 10/1917",
                    "Tháng 1/1924",
                    "Tháng 5/1945"
                  ],
                  "correct": 0,
                  "explanation": "Ngày 30/12/1922, Đại hội lần thứ nhất các Xô viết toàn Liên bang tuyên bố thành lập Liên Xô."
                },
                {
                  "id": "su11_b3_h_mc3",
                  "question": "Liên bang CHXHCN Xô viết được thành lập dựa trên nguyên tắc cốt lõi nào dưới sự chỉ đạo của V.I. Lê-nin?",
                  "options": [
                    "Sự tự nguyện, bình đẳng và giúp đỡ lẫn nhau giữa các nước cộng hòa",
                    "Sự sáp nhập bắt buộc bằng vũ lực từ nước Nga",
                    "Sự đồng nhất hoàn toàn về ngôn ngữ và tôn giáo",
                    "Liên minh quân sự tạm thời theo thời hạn 5 năm"
                  ],
                  "correct": 0,
                  "explanation": "Lê-nin kiên quyết bảo vệ nguyên tắc tự nguyện, bình đẳng và quyền tự quyết của các dân tộc."
                },
                {
                  "id": "su11_b3_h_mc4",
                  "question": "Bốn nước cộng hòa đầu tiên gia nhập Liên bang CHXHCN Xô viết năm 1922 gồm những nước nào?",
                  "options": [
                    "Nga, U-crai-na, Bê-lô-rút-xi-a và Ngoại Cáp-ca-dơ",
                    "Nga, Ba Lan, Hung-ga-ri và Tiệp Khắc",
                    "Nga, Trung Quốc, Mông Cổ và Lào",
                    "Nga, Phần Lan, Ca-dắc-xtan và U-dơ-bê-ki-xtan"
                  ],
                  "correct": 0,
                  "explanation": "Tháng 12/1922 có 4 nước đầu tiên ký Hiệp ước thành lập Liên Xô."
                },
                {
                  "id": "su11_b3_h_mc5",
                  "question": "Sự kiện nào vào tháng 1/1924 đã hoàn thành quá trình thành lập Nhà nước Liên bang Xô viết?",
                  "options": [
                    "Bản Hiến pháp đầu tiên của Liên Xô được thông qua",
                    "Ban hành Chính sách Kinh tế mới (NEP)",
                    "Kết thúc Chiến tranh thế giới thứ nhất",
                    "Hoàn thành kế hoạch 5 năm lần thứ nhất"
                  ],
                  "correct": 0,
                  "explanation": "Hiến pháp tháng 1/1924 hoàn thiện cơ cấu tổ chức nhà nước liên bang."
                },
                {
                  "id": "su11_b3_h_mc6",
                  "question": "Ngay sau khi thành lập chính quyền Xô viết (10/1917), Đại hội Xô viết toàn Nga đã thông qua hai sắc lệnh nổi tiếng nào?",
                  "options": [
                    "Sắc lệnh Hòa bình và Sắc lệnh Ruộng đất",
                    "Sắc lệnh Công nghiệp hóa và Điện khí hóa",
                    "Sắc lệnh Giải phóng nô lệ và Thuế thân",
                    "Sắc lệnh Thành lập Quốc tế Cộng sản"
                  ],
                  "correct": 0,
                  "explanation": "Hai sắc lệnh đáp ứng ngay khát vọng hòa bình và ruộng đất của công – nông Nga."
                },
                {
                  "id": "su11_b3_h_mc7",
                  "question": "Ý nghĩa quan trọng nhất của sự ra đời Liên Xô đối với nhân dân các nước cộng hòa Xô viết là gì?",
                  "options": [
                    "Tạo nên sức mạnh tổng hợp để xây dựng đất nước và bảo vệ Tổ quốc trước ngoại xâm",
                    "Biến nước Nga trở thành đế quốc thực dân lớn nhất châu Âu",
                    "Thúc đẩy quá trình phân hóa giàu nghèo giữa các dân tộc",
                    "Xóa bỏ hoàn toàn mọi bản sắc văn hóa dân tộc"
                  ],
                  "correct": 0,
                  "explanation": "Sự liên kết tạo sức mạnh kinh tế – quốc phòng chung vững chắc."
                },
                {
                  "id": "su11_b3_h_mc8",
                  "question": "Đối với phong trào cách mạng thế giới, sự ra đời và thành tựu của Liên Xô có ý nghĩa như thế nào?",
                  "options": [
                    "Cổ vũ mạnh mẽ phong trào giải phóng dân tộc ở các nước thuộc địa Á, Phi, Mỹ Latinh",
                    "Làm suy yếu phong trào đấu tranh của giai cấp công nhân",
                    "Ngăn cản sự ra đời của các đảng cộng sản trên thế giới",
                    "Giúp chủ nghĩa thực dân củng cố hệ thống thuộc địa"
                  ],
                  "correct": 0,
                  "explanation": "Liên Xô trở thành ngọn hải đăng cổ vũ các dân tộc bị áp bức vùng lên."
                },
                {
                  "id": "su11_b3_h_mc9",
                  "question": "Trong những năm 1918–1920, nhân dân các nước cộng hòa Xô viết đã liên minh với nhau để làm gì?",
                  "options": [
                    "Chống lại sự can thiệp của 14 nước đế quốc và quân phản cách mạng Bạch vệ",
                    "Tiến hành xâm lược các nước Tây Âu",
                    "Thực hiện cuộc Cách mạng công nghiệp lần thứ hai",
                    "Giải quyết cuộc khủng hoảng kinh tế thế giới 1929–1933"
                  ],
                  "correct": 0,
                  "explanation": "Liên minh quân sự – kinh tế đã bảo vệ thành công thành quả Cách mạng tháng Mười."
                },
                {
                  "id": "su11_b3_h_mc10",
                  "question": "Động lực kinh tế – xã hội cấp thiết đòi hỏi các nước cộng hòa Xô viết phải hợp nhất thành một liên bang năm 1922 là gì?",
                  "options": [
                    "Yêu cầu hợp tác, giúp đỡ nhau khôi phục kinh tế sau chiến tranh và xây dựng chủ nghĩa xã hội",
                    "Yêu cầu mở rộng thuộc địa sang châu Phi",
                    "Sự sụp đổ của hệ thống xã hội chủ nghĩa ở Đông Âu",
                    "Sức ép từ khối quân sự NATO"
                  ],
                  "correct": 0,
                  "explanation": "Sau chiến tranh, các nước Xô viết cần thống nhất nguồn lực để khôi phục kinh tế và chống bao vây cô lập."
                },
                {
                  "id": "su11_b3_h_mc11",
                  "question": "Về mặt lí luận, sự ra đời của Liên bang CHXHCN Xô viết đã chứng minh điều gì?",
                  "options": [
                    "Tính khoa học và đúng đắn của học thuyết Mác – Lênin về cách mạng vô sản",
                    "Sự thất bại hoàn toàn của chủ nghĩa xã hội khoa học",
                    "Chủ nghĩa tư bản là mô hình duy nhất có thể tồn tại",
                    "Vai trò lãnh đạo tuyệt đối của giai cấp tư sản"
                  ],
                  "correct": 0,
                  "explanation": "Biến chủ nghĩa xã hội từ học thuyết lí luận thành hiện thực sinh động."
                },
                {
                  "id": "su11_b3_h_mc12",
                  "question": "Ai là người trực tiếp lãnh đạo Cách mạng tháng Mười Nga và đề ra nguyên tắc thành lập Liên Xô?",
                  "options": [
                    "V.I. Lê-nin",
                    "I. Xta-lin",
                    "M. Goóc-ba-chốp",
                    "Các Mác"
                  ],
                  "correct": 0,
                  "explanation": "V.I. Lê-nin là lãnh tụ vĩ đại của Cách mạng tháng Mười và người sáng lập Liên Xô."
                }
              ],
              "tf": [
                {
                  "id": "su11_b3_h_tf1",
                  "context": "Tư liệu: 'Sự thành lập Liên Xô dưới sự chỉ đạo của Lê-nin đã mở ra con đường giải quyết đúng đắn vấn đề dân tộc trên đất nước Xô viết trên cơ sở bình đẳng và giúp đỡ lẫn nhau'.",
                  "statements": [
                    {
                      "text": "Liên Xô được thành lập dựa trên sự tự nguyện của các nước cộng hòa Xô viết.",
                      "answer": true,
                      "explanation": "Nguyên tắc tự nguyện và bình đẳng là nền tảng của Liên Xô."
                    },
                    {
                      "text": "Nước Nga Xô viết áp đặt quyền thống trị tuyệt đối, tước bỏ quyền tự quyết của các dân tộc khác.",
                      "answer": false,
                      "explanation": "Lê-nin kiên quyết chống lại tư tưởng sô-vanh nước lớn."
                    },
                    {
                      "text": "Bốn nước cộng hòa đầu tiên gia nhập Liên Xô vào tháng 12/1922.",
                      "answer": true,
                      "explanation": "Gồm Nga, U-crai-na, Bê-lô-rút-xi-a và Ngoại Cáp-ca-dơ."
                    },
                    {
                      "text": "Bản Hiến pháp đầu tiên của Liên Xô được thông qua ngay trong năm 1917.",
                      "answer": false,
                      "explanation": "Hiến pháp đầu tiên của Liên Xô thông qua vào tháng 1/1924."
                    }
                  ]
                },
                {
                  "id": "su11_b3_h_tf2",
                  "context": "Tư liệu: Cách mạng tháng Mười Nga năm 1917 đã lật đổ Chính phủ tư sản lâm thời, thiết lập chính quyền Xô viết công – nông – binh.",
                  "statements": [
                    {
                      "text": "Cách mạng tháng Mười Nga là cuộc cách mạng xã hội chủ nghĩa đầu tiên thắng lợi trên thế giới.",
                      "answer": true,
                      "explanation": "Mở ra thời đại mới trong lịch sử nhân loại."
                    },
                    {
                      "text": "Chính quyền Xô viết đã ban hành Sắc lệnh Ruộng đất nhằm tịch thu ruộng đất của địa chủ chia cho nông dân.",
                      "answer": true,
                      "explanation": "Thủ tiêu tàn tích phong kiến và đáp ứng nguyện vọng nông dân."
                    },
                    {
                      "text": "Sau Cách mạng tháng Mười, nước Nga ngay lập tức có hòa bình lâu dài không bị nước nào tấn công.",
                      "answer": false,
                      "explanation": "Ngay sau đó, 14 nước đế quốc và Bạch vệ đã tấn công nước Nga Xô viết."
                    },
                    {
                      "text": "Cách mạng tháng Mười Nga không có bất kỳ ảnh hưởng nào tới cách mạng Việt Nam.",
                      "answer": false,
                      "explanation": "Nguyễn Ái Quốc đã tìm thấy con đường cứu nước qua ánh sáng Cách mạng tháng Mười."
                    }
                  ]
                },
                {
                  "id": "su11_b3_h_tf3",
                  "context": "Tư liệu: Trong giai đoạn 1918–1920, các nước cộng hòa Xô viết đã sát cánh bên nhau đánh bại thù trong, giặc ngoài.",
                  "statements": [
                    {
                      "text": "Sự liên minh chiến đấu 1918–1920 là tiền đề quan trọng dẫn tới việc thành lập Liên Xô năm 1922.",
                      "answer": true,
                      "explanation": "Tình đoàn kết trong chiến đấu tạo cơ sở thống nhất thành liên bang."
                    },
                    {
                      "text": "Trong giai đoạn này, chính quyền Xô viết thực hiện Chính sách Cộng sản thời chiến.",
                      "answer": true,
                      "explanation": "Nhằm tập trung toàn bộ lương thực, sức người cho tiền tuyến."
                    },
                    {
                      "text": "Quân đội Xô viết hoàn toàn thất bại trước sự can thiệp của 14 nước đế quốc.",
                      "answer": false,
                      "explanation": "Hồng quân đã đánh tan thù trong giặc ngoài vào cuối năm 1920."
                    },
                    {
                      "text": "Liên Xô được thành lập ngay sau Chiến tranh thế giới thứ hai kết thúc.",
                      "answer": false,
                      "explanation": "Liên Xô thành lập năm 1922, trước Chiến tranh thế giới thứ hai."
                    }
                  ]
                },
                {
                  "id": "su11_b3_h_tf4",
                  "context": "Tư liệu: Ý nghĩa quốc tế của sự ra đời Liên bang Cộng hòa xã hội chủ nghĩa Xô viết.",
                  "statements": [
                    {
                      "text": "Sự ra đời của Liên Xô đánh dấu chủ nghĩa xã hội đã trở thành một hệ thống thế giới.",
                      "answer": false,
                      "explanation": "Sau CTTG II (từ 1945 trở đi) CNXH mới trở thành hệ thống thế giới."
                    },
                    {
                      "text": "Liên Xô là chỗ dựa tinh thần và vật chất cho phong trào giải phóng dân tộc ở thuộc địa.",
                      "answer": true,
                      "explanation": "Cổ vũ mạnh mẽ nhân dân Á, Phi, Mỹ Latinh."
                    },
                    {
                      "text": "Sự tồn tại của Liên Xô đã làm thay đổi cục diện chính trị thế giới, phá vỡ thế độc tôn của CNTB.",
                      "answer": true,
                      "explanation": "Thế giới xuất hiện hệ thống đối trọng với CNTB."
                    },
                    {
                      "text": "Tạo tiền đề quan trọng cho sự hình thành hệ thống xã hội chủ nghĩa sau Chiến tranh thế giới thứ hai.",
                      "answer": true,
                      "explanation": "Nhờ uy tín và sức mạnh của Liên Xô trong thắng lợi chống phát xít."
                    }
                  ]
                }
              ],
              "short": []
            },
            "nho": {
              "mc": [
                {
                  "id": "su11_b3_n_mc1",
                  "question": "Trước khi Cách mạng tháng Mười Nga bùng nổ, cục diện 'hai chính quyền song song tồn tại' ở Nga (sau Cách mạng tháng Hai 1917) gồm những lực lượng nào?",
                  "options": [
                    "Chính phủ tư sản lâm thời và các Xô viết đại biểu công – nông – binh",
                    "Chính quyền Nga hoàng và Chính phủ Đức",
                    "Quân đội Bạch vệ và Quốc tế Cộng sản",
                    "Quốc hội Đu-ma và Hội đồng Liên bang"
                  ],
                  "correct": 0,
                  "explanation": "Cách mạng tháng Hai lật đổ Nga hoàng, tạo ra hai chính quyền đại diện cho hai giai cấp đối lập."
                },
                {
                  "id": "su11_b3_n_mc2",
                  "question": "Văn kiện nào được V.I. Lê-nin trình bày vào tháng 4/1917 đã vạch ra đường lối chuyển từ cách mạng dân chủ tư sản sang cách mạng xã hội chủ nghĩa?",
                  "options": [
                    "Luận cương tháng Tư",
                    "Tuyên ngôn Đảng Cộng sản",
                    "Sắc lệnh Hòa bình",
                    "Chính sách Kinh tế mới"
                  ],
                  "correct": 0,
                  "explanation": "Luận cương tháng Tư xác định mục tiêu hòa bình chuyển chính quyền về tay Xô viết."
                },
                {
                  "id": "su11_b3_n_mc3",
                  "question": "Cuộc khởi nghĩa vũ trang tháng 10/1917 ở thủ đô Pê-tơ-rô-grát đã đánh chiếm cứ điểm cuối cùng nào của Chính phủ tư sản lâm thời?",
                  "options": [
                    "Cung điện Mùa Đông",
                    "Điện Crem-li",
                    "Pháo đài Ba-xti",
                    "Tòa nhà Quốc hội Đức"
                  ],
                  "correct": 0,
                  "explanation": "Đêm 25/10/1917 (lịch Nga), quân khởi nghĩa đánh chiếm Cung điện Mùa Đông, bắt giữ các bộ trưởng lâm thời."
                },
                {
                  "id": "su11_b3_n_mc4",
                  "question": "Vì sao từ năm 1921, nước Nga Xô viết chuyển từ 'Chính sách Cộng sản thời chiến' sang 'Chính sách Kinh tế mới' (NEP)?",
                  "options": [
                    "Vì Chính sách Cộng sản thời chiến không còn phù hợp trong thời bình, gây bất mãn cho nông dân",
                    "Vì chiến tranh với Đức vừa mới bắt đầu",
                    "Vì muốn quay lại chế độ Nga hoàng",
                    "Vì nước Nga bị mất toàn bộ vùng Viễn Đông"
                  ],
                  "correct": 0,
                  "explanation": "NEP cho phép tự do buôn bán, thu thuế lương thực, giúp kinh tế Nga phục hồi nhanh chóng."
                },
                {
                  "id": "su11_b3_n_mc5",
                  "question": "Vùng Ngoại Cáp-ca-dơ gia nhập Liên Xô năm 1922 gồm những nước cộng hòa nào?",
                  "options": [
                    "A-déc-bai-gian, Ác-mê-ni-a và Gru-di-a",
                    "U-crai-na, Bê-lô-rút-xi-a và Môn-đô-va",
                    "Ca-dắc-xtan, U-dơ-bê-ki-xtan và Tuốc-mê-ni-xtan",
                    "Lát-vi-a, Lít-va và E-xtô-ni-a"
                  ],
                  "correct": 0,
                  "explanation": "Ba nước vùng Ngoại Cáp-ca-dơ liên kết thành Liên bang Ngoại Cáp-ca-dơ trước khi cùng Nga, U-crai-na, Bê-lô-rút-xi-a lập Liên Xô."
                },
                {
                  "id": "su11_b3_n_mc6",
                  "question": "Trước khi qua đời, V.I. Lê-nin đã bác bỏ phương án nào của một số lãnh đạo về việc sáp nhập các nước cộng hòa vào Nga như các tỉnh tự trị?",
                  "options": [
                    "Phương án 'tự trị hóa' (coi các nước khác chỉ là vùng tự trị nằm trong nước Nga)",
                    "Phương án thành lập liên bang bình đẳng",
                    "Phương án cho phép các nước tự do gia nhập hoặc rút khỏi liên bang",
                    "Phương án ban hành Hiến pháp liên bang"
                  ],
                  "correct": 0,
                  "explanation": "Lê-nin phê phán gay gắt phương án 'tự trị hóa' vì nó vi phạm quyền bình đẳng dân tộc."
                },
                {
                  "id": "su11_b3_n_mc7",
                  "question": "Đến năm 1940, số lượng các nước cộng hòa thành viên trong Liên bang Xô viết đã tăng lên bao nhiêu nước?",
                  "options": [
                    "15 nước cộng hòa",
                    "4 nước cộng hòa",
                    "8 nước cộng hòa",
                    "25 nước cộng hòa"
                  ],
                  "correct": 0,
                  "explanation": "Từ 4 nước ban đầu (1922), Liên Xô phát triển thành liên bang gồm 15 nước cộng hòa."
                },
                {
                  "id": "su11_b3_n_mc8",
                  "question": "Hiến pháp đầu tiên của Liên Xô (1/1924) quy định rõ quyền hạn đặc biệt nào dành cho mỗi nước cộng hòa thành viên?",
                  "options": [
                    "Quyền được tự do gia nhập và tự do tách khỏi Liên bang",
                    "Quyền tự ý tuyên chiến với nước ngoài",
                    "Quyền bãi bỏ chế độ Xô viết bất cứ lúc nào",
                    "Quyền độc quyền phát hành tiền tệ riêng"
                  ],
                  "correct": 0,
                  "explanation": "Điều khoản này khẳng định tính tự nguyện triệt để của Liên bang Xô viết."
                },
                {
                  "id": "su11_b3_n_mc9",
                  "question": "Sắc lệnh Hòa bình do Chính quyền Xô viết ban hành (26/10/1917 theo lịch Nga) kêu gọi điều gì?",
                  "options": [
                    "Chính phủ các nước tham chiến chấm dứt Chiến tranh thế giới thứ nhất, ký hòa ước không sáp nhập và bồi thường",
                    "Nước Nga tiếp tục chiến đấu đến cùng bên phe Hiệp ước",
                    "Phát động chiến tranh thế giới mới",
                    "Chia lại lãnh thổ châu Âu"
                  ],
                  "correct": 0,
                  "explanation": "Sắc lệnh Hòa bình thể hiện bản chất nhân đạo và yêu chuộng hòa bình của nhà nước mới."
                },
                {
                  "id": "su11_b3_n_mc10",
                  "question": "Ngày 26/10/1917 (lịch Nga), Chính quyền Xô viết ban hành Sắc lệnh Ruộng đất nhằm mục tiêu gì?",
                  "options": [
                    "Thủ tiêu tàn tích phong kiến, chia ruộng đất địa chủ cho nông dân cày cấy",
                    "Tịch thu ruộng đất của nông dân giao cho địa chủ",
                    "Bán toàn bộ đất đai cho tư bản nước ngoài",
                    "Chỉ trồng cây công nghiệp xuất khẩu"
                  ],
                  "correct": 0,
                  "explanation": "Sắc lệnh Ruộng đất xóa bỏ sở hữu ruộng đất của địa chủ, thu hút nông dân ủng hộ chính quyền mới."
                },
                {
                  "id": "su11_b3_n_mc11",
                  "question": "Nhờ sự ra đời và hợp lực của Liên Xô, thành tựu kinh tế vĩ đại nhất mà nhân dân Xô viết đạt được trước năm 1941 là gì?",
                  "options": [
                    "Từ một nước nông nghiệp lạc hậu trở thành cường quốc công nghiệp đứng đầu châu Âu và thứ hai thế giới",
                    "Vượt qua Mỹ trở thành nước giàu nhất thế giới năm 1930",
                    "Hoàn thành cách mạng công nghệ thông tin toàn cầu",
                    "Xóa bỏ hoàn toàn mọi ngành công nghiệp nặng"
                  ],
                  "correct": 0,
                  "explanation": "Qua hai kế hoạch 5 năm (1928–1937), Liên Xô công nghiệp hóa thần tốc."
                },
                {
                  "id": "su11_b3_n_mc12",
                  "question": "Vì sao nói 'Tháng 12/1922, sự thành lập Liên Xô mang tính tất yếu lịch sử'?",
                  "options": [
                    "Vì yêu cầu phát triển kinh tế, củng cố quốc phòng chung và giải quyết hài hòa vấn đề dân tộc",
                    "Vì nước Nga muốn mở rộng thuộc địa ở châu Á",
                    "Vì các nước tư bản Tây Âu yêu cầu nước Nga lập liên bang",
                    "Vì nội chiến vừa mới bắt đầu bùng nổ năm 1922"
                  ],
                  "correct": 0,
                  "explanation": "Đứng trước sự bao vây của đế quốc và nhu cầu khôi phục đất nước, liên kết là con đường sống còn."
                },
                {
                  "id": "su11_b3_n_mc13",
                  "question": "Quốc tế Cộng sản (Quốc tế thứ ba) do Lê-nin sáng lập năm 1919 đóng vai trò gì?",
                  "options": [
                    "Thúc đẩy sự ra đời của các đảng cộng sản và phong trào cách mạng vô sản trên toàn thế giới",
                    "Liên minh quân sự chống lại nước Nga Xô viết",
                    "Tổ chức thương mại của các nước tư bản châu Âu",
                    "Cơ quan quản lý kinh tế của Hội Quốc liên"
                  ],
                  "correct": 0,
                  "explanation": "Quốc tế Cộng sản góp phần truyền bá chủ nghĩa Mác – Lênin tới nhiều nước thuộc địa, trong đó có Việt Nam."
                },
                {
                  "id": "su11_b3_n_mc14",
                  "question": "Trong công cuộc công nghiệp hóa XHCN (1928–1937), Liên Xô đặt trọng tâm ưu tiên vào ngành nào?",
                  "options": [
                    "Công nghiệp nặng (chế tạo máy, năng lượng, luyện kim)",
                    "Du lịch và dịch vụ tài chính",
                    "Công nghiệp nhẹ và thủ công mỹ nghệ",
                    "Sản xuất hàng xa xỉ xuất khẩu"
                  ],
                  "correct": 0,
                  "explanation": "Ưu tiên công nghiệp nặng giúp Liên Xô nhanh chóng tự chủ kinh tế và xây dựng nền quốc phòng hùng mạnh."
                },
                {
                  "id": "su11_b3_n_mc15",
                  "question": "Thắng lợi nào của Hồng quân Liên Xô trong Chiến tranh thế giới thứ hai đã minh chứng rõ nét sức mạnh tổng hợp của nhà nước Liên bang Xô viết?",
                  "options": [
                    "Đánh bại chủ nghĩa phát xít Đức, giải phóng đất nước và nhiều nước Đông Âu",
                    "Đánh bại quân đội Anh trong nội chiến 1918",
                    "Thống nhất bán đảo Triều Tiên năm 1945",
                    "Chiến thắng trong Chiến tranh Lạnh năm 1991"
                  ],
                  "correct": 0,
                  "explanation": "Sức mạnh đoàn kết của 15 nước cộng hòa giúp Liên Xô giữ vai trò quyết định tiêu diệt phát xít Đức."
                },
                {
                  "id": "su11_b3_n_mc16",
                  "question": "Điểm khác biệt lớn nhất về bản chất của Nhà nước Liên Xô (1922) so với các nhà nước tư sản đương thời là gì?",
                  "options": [
                    "Quyền lực thuộc về nhân dân lao động, xóa bỏ chế độ người bóc lột người và thực hiện bình đẳng dân tộc",
                    "Duy trì quyền lực tối cao của hoàng đế",
                    "Bảo vệ tuyệt đối lợi ích của các tập đoàn độc quyền tư nhân",
                    "Không có Hiến pháp và hệ thống pháp luật"
                  ],
                  "correct": 0,
                  "explanation": "Nhà nước Xô viết là nhà nước của dân, do dân và vì nhân dân lao động."
                },
                {
                  "id": "su11_b3_n_mc17",
                  "question": "Trong giai đoạn đầu (1917–1922), chính sách đối ngoại nổi bật của Nhà nước Xô viết là gì?",
                  "options": [
                    "Hòa bình, hữu nghị với các dân tộc và ủng hộ phong trào giải phóng dân tộc",
                    "Chạy đua vũ trang hạt nhân với Mỹ",
                    "Mở rộng chiến tranh xâm chiếm thuộc địa ở châu Phi",
                    "Đóng cửa hoàn toàn không giao lưu với nước nào"
                  ],
                  "correct": 0,
                  "explanation": "Nhà nước Xô viết công bố các hiệp ước bí mật của Nga hoàng và ủng hộ quyền tự quyết của các dân tộc."
                },
                {
                  "id": "su11_b3_n_mc18",
                  "question": "Biện pháp 'thuế lương thực' trong Chính sách Kinh tế mới (NEP) thay thế cho chế độ nào trước đó?",
                  "options": [
                    "Chế độ trưng thu lương thực thừa",
                    "Chế độ sở hữu ruộng đất địa chủ",
                    "Chế độ hợp tác xã kiểu mới",
                    "Chế độ bao cấp toàn diện năm 1980"
                  ],
                  "correct": 0,
                  "explanation": "Nông dân chỉ nộp một mức thuế cố định và được tự do bán phần lương thực dư thừa."
                },
                {
                  "id": "su11_b3_n_mc19",
                  "question": "Sự kiện Cách mạng tháng Mười Nga (1917) có tác động trực tiếp như thế nào đến lịch sử Việt Nam?",
                  "options": [
                    "Mở đường cho Nguyễn Ái Quốc tiếp thu chủ nghĩa Mác – Lênin, tìm thấy con đường cứu nước đúng đắn",
                    "Giúp Việt Nam giành độc lập ngay trong năm 1918",
                    "Làm thực dân Pháp rút khỏi Đông Dương năm 1920",
                    "Thúc đẩy triều đình nhà Nguyễn tiến hành cải cách Minh Trị"
                  ],
                  "correct": 0,
                  "explanation": "Năm 1920, Nguyễn Ái Quốc đọc Sơ thảo Luận cương của Lê-nin và xác định đi theo con đường cách mạng vô sản."
                },
                {
                  "id": "su11_b3_n_mc20",
                  "question": "Cơ quan quyền lực nhà nước cao nhất của Liên bang CHXHCN Xô viết theo Hiến pháp 1924 là gì?",
                  "options": [
                    "Đại hội Xô viết Liên bang (giữa hai kỳ đại hội là Ban Chấp hành Trung ương Liên bang)",
                    "Quốc hội Đu-ma của Nga hoàng",
                    "Thượng viện và Hạ viện",
                    "Hội đồng Bảo an"
                  ],
                  "correct": 0,
                  "explanation": "Hệ thống Xô viết các cấp là nền tảng quyền lực của Nhà nước Liên Xô."
                },
                {
                  "id": "su11_b3_n_mc21",
                  "question": "Vì sao nói Liên bang CHXHCN Xô viết là 'mô hình nhà nước kiểu mới'?",
                  "options": [
                    "Lần đầu tiên các dân tộc bình đẳng tự nguyện liên kết trong một nhà nước XHCN của nhân dân lao động",
                    "Vì mô hình này do các tập đoàn tài chính Mỹ thiết kế",
                    "Vì vẫn giữ lại ngôi vua của triều đại Rô-ma-nốp",
                    "Vì đây là nhà nước liên bang đầu tiên theo thể chế tư bản"
                  ],
                  "correct": 0,
                  "explanation": "Mô hình này giải quyết bài toán dân tộc và giai cấp theo hướng hoàn toàn mới."
                },
                {
                  "id": "su11_b3_n_mc22",
                  "question": "Để đẩy lùi nạn mù chữ và nâng cao dân trí sau Cách mạng tháng Mười, Nhà nước Liên Xô đã làm gì?",
                  "options": [
                    "Thực hiện giáo dục miễn phí, xóa nạn mù chữ toàn dân và phát triển văn hóa mới",
                    "Chỉ cho phép con em quý tộc cũ đi học",
                    "Đóng cửa các trường đại học trong 20 năm",
                    "Áp dụng học phí rất cao ở bậc tiểu học"
                  ],
                  "correct": 0,
                  "explanation": "Đến cuối thập kỉ 30, Liên Xô cơ bản hoàn thành xóa mù chữ và phổ cập giáo dục."
                },
                {
                  "id": "su11_b3_n_mc23",
                  "question": "Trong quá trình thành lập Liên Xô (1922), nước cộng hòa nào giữ vai trò hạt nhân trung tâm kết nối?",
                  "options": [
                    "Nước Cộng hòa XHCN Xô viết Liên bang Nga (RSFSR)",
                    "Ba Lan",
                    "Phần Lan",
                    "Mông Cổ"
                  ],
                  "correct": 0,
                  "explanation": "Nước Nga Xô viết có diện tích, dân số và tiềm lực lớn nhất làm trụ cột đoàn kết."
                },
                {
                  "id": "su11_b3_n_mc24",
                  "question": "Mốc thời gian 7/11/1917 (theo dương lịch) tương ứng với ngày nào theo lịch Nga cũ (25/10/1917)?",
                  "options": [
                    "Ngày thắng lợi của Cách mạng tháng Mười Nga",
                    "Ngày thành lập Liên Xô",
                    "Ngày ban hành Hiến pháp đầu tiên của Liên Xô",
                    "Ngày kết thúc Chiến tranh thế giới thứ nhất"
                  ],
                  "correct": 0,
                  "explanation": "Lịch Nga cũ chậm hơn dương lịch 13 ngày nên 25/10 là 7/11 dương lịch."
                }
              ],
              "tf": [
                {
                  "id": "su11_b3_n_tf1",
                  "context": "Tư liệu: Trong quá trình chuẩn bị thành lập Liên Xô (1922), V.I. Lê-nin kiên quyết đấu tranh chống lại kế hoạch 'tự trị hóa' để bảo vệ nguyên tắc bình đẳng.",
                  "statements": [
                    {
                      "text": "Theo kế hoạch 'tự trị hóa', các nước cộng hòa khác chỉ là vùng tự trị nằm trong nước Nga.",
                      "answer": true,
                      "explanation": "Điều này dễ dẫn tới tâm lý bất bình đẳng dân tộc."
                    },
                    {
                      "text": "Lê-nin đề xuất lập một Liên bang mới trong đó Nga và các nước cộng hòa có địa vị pháp lý ngang nhau.",
                      "answer": true,
                      "explanation": "Các nước gia nhập tự nguyện với tư cách thành viên bình đẳng."
                    },
                    {
                      "text": "Quan điểm của Lê-nin đã bị bác bỏ hoàn toàn tại Đại hội Xô viết tháng 12/1922.",
                      "answer": false,
                      "explanation": "Quan điểm đúng đắn của Lê-nin được thông qua làm nền tảng lập Liên Xô."
                    },
                    {
                      "text": "Việc giải quyết đúng đắn vấn đề dân tộc giúp củng cố khối đoàn kết lâu dài trong Liên bang.",
                      "answer": true,
                      "explanation": "Tạo nên sự gắn bó giữa hàng trăm dân tộc trên đất nước Xô viết."
                    }
                  ]
                },
                {
                  "id": "su11_b3_n_tf2",
                  "context": "Tư liệu: Sau Cách mạng tháng Mười 1917, nhân dân Nga phải trải qua cuộc chiến tranh bảo vệ chính quyền kéo dài từ 1918 đến 1920.",
                  "statements": [
                    {
                      "text": "14 nước đế quốc đã câu kết với lực lượng Bạch vệ tấn công nước Nga Xô viết.",
                      "answer": true,
                      "explanation": "Các nước đế quốc muốn bóp nghẹt nhà nước XHCN đầu tiên từ trong trứng nước."
                    },
                    {
                      "text": "Chính sách Kinh tế mới (NEP) được ban hành ngay năm 1918 để đánh bại quân Bạch vệ.",
                      "answer": false,
                      "explanation": "Năm 1918–1920 thực hiện Cộng sản thời chiến; NEP ban hành năm 1921."
                    },
                    {
                      "text": "Chiến thắng năm 1920 giữ vững chính quyền Xô viết trên phần lớn lãnh thổ đế quốc Nga cũ.",
                      "answer": true,
                      "explanation": "Tạo điều kiện hòa bình để bước vào khôi phục kinh tế."
                    },
                    {
                      "text": "Sự hợp tác quân sự giữa các nước cộng hòa Xô viết trong nội chiến đã đặt nền móng cho Liên bang 1922.",
                      "answer": true,
                      "explanation": "Liên minh quân sự phát triển thành liên minh nhà nước toàn diện."
                    }
                  ]
                },
                {
                  "id": "su11_b3_n_tf3",
                  "context": "Tư liệu: Hiến pháp đầu tiên của Liên Xô (1/1924) xác lập cơ cấu nhà nước liên bang gồm 4 nước cộng hòa đầu tiên và mở rộng lên 15 nước vào năm 1940.",
                  "statements": [
                    {
                      "text": "Bốn nước cộng hòa đầu tiên là Nga, U-crai-na, Bê-lô-rút-xi-a và Ngoại Cáp-ca-dơ.",
                      "answer": true,
                      "explanation": "Đây là 4 thành viên sáng lập năm 1922."
                    },
                    {
                      "text": "Hiến pháp 1924 cấm tuyệt đối việc các nước cộng hòa mới gia nhập Liên bang.",
                      "answer": false,
                      "explanation": "Liên Xô mở rộng dần lên 15 nước cộng hòa."
                    },
                    {
                      "text": "Hiến pháp 1924 đánh dấu hoàn thành quá trình thành lập Nhà nước Liên bang CHXHCN Xô viết.",
                      "answer": true,
                      "explanation": "Hoàn thiện về mặt pháp lý và tổ chức bộ máy nhà nước."
                    },
                    {
                      "text": "Sự thành lập Liên Xô chỉ có ý nghĩa trong phạm vi nội bộ nước Nga.",
                      "answer": false,
                      "explanation": "Sự kiện này có tầm ảnh hưởng to lớn trên toàn thế giới."
                    }
                  ]
                },
                {
                  "id": "su11_b3_n_tf4",
                  "context": "Tư liệu: Nhờ sức mạnh của Liên bang Xô viết, công cuộc xây dựng CNXH từ 1921 đến 1941 đạt nhiều thành tựu vượt bậc.",
                  "statements": [
                    {
                      "text": "Chính sách Kinh tế mới (NEP) cho phép phát triển kinh tế nhiều thành phần có sự quản lý của nhà nước.",
                      "answer": true,
                      "explanation": "NEP thu hút tư bản tư nhân và khuyến khích nông dân sản xuất."
                    },
                    {
                      "text": "Đến năm 1937, sản lượng công nghiệp của Liên Xô vươn lên đứng đầu thế giới, vượt cả Mỹ.",
                      "answer": false,
                      "explanation": "Liên Xô đứng đầu châu Âu và đứng thứ hai thế giới (sau Mỹ)."
                    },
                    {
                      "text": "Các kế hoạch 5 năm giúp Liên Xô xây dựng cơ sở vật chất – kĩ thuật cho CNXH.",
                      "answer": true,
                      "explanation": "Đặc biệt thành công trong công nghiệp hóa."
                    },
                    {
                      "text": "Thành tựu kinh tế – quốc phòng này là yếu tố quyết định giúp Liên Xô đứng vững trước phát xít Đức năm 1941.",
                      "answer": true,
                      "explanation": "Liên Xô đủ tiềm lực chế tạo vũ khí hiện đại đánh bại phát xít."
                    }
                  ]
                },
                {
                  "id": "su11_b3_n_tf5",
                  "context": "Tư liệu: Đánh giá tác động của Cách mạng tháng Mười Nga (1917) và sự ra đời của Liên Xô (1922).",
                  "statements": [
                    {
                      "text": "Làm thay đổi căn bản vận mệnh của hàng triệu người lao động trên đất nước Xô viết.",
                      "answer": true,
                      "explanation": "Người lao động từ bị áp bức trở thành người làm chủ đất nước."
                    },
                    {
                      "text": "Cổ vũ mạnh mẽ phong trào công nhân ở các nước tư bản phát triển.",
                      "answer": true,
                      "explanation": "Thúc đẩy phong trào đòi quyền lợi dân sinh, dân chủ."
                    },
                    {
                      "text": "Trực tiếp làm sụp đổ ngay lập tức toàn bộ hệ thống thuộc địa ở châu Á và châu Phi năm 1922.",
                      "answer": false,
                      "explanation": "Hệ thống thuộc địa sụp đổ mạnh mẽ sau Chiến tranh thế giới thứ hai."
                    },
                    {
                      "text": "Là tiền đề lịch sử dẫn tới sự hình thành hệ thống XHCN thế giới sau năm 1945.",
                      "answer": true,
                      "explanation": "Mô hình nhà nước XHCN đầu tiên đã mở đường cho các nước khác."
                    }
                  ]
                },
                {
                  "id": "su11_b3_n_tf6",
                  "context": "Tư liệu: Sắc lệnh Hòa bình và Sắc lệnh Ruộng đất là hai văn kiện đầu tiên của chính quyền Xô viết.",
                  "statements": [
                    {
                      "text": "Hai sắc lệnh được thông qua ngay sau khi khởi nghĩa ở Pê-tơ-rô-grát thành công.",
                      "answer": true,
                      "explanation": "Đáp ứng kịp thời hai vấn đề bức xúc nhất của nhân dân Nga."
                    },
                    {
                      "text": "Sắc lệnh Ruộng đất giao toàn bộ ruộng đất địa chủ cho giai cấp tư sản kinh doanh.",
                      "answer": false,
                      "explanation": "Ruộng đất được giao cho nông dân sử dụng."
                    },
                    {
                      "text": "Nước Nga Xô viết chủ trương rút khỏi cuộc Chiến tranh thế giới thứ nhất.",
                      "answer": true,
                      "explanation": "Ký Hòa ước Brét-Li-tốp năm 1918 để bảo vệ chính quyền non trẻ."
                    },
                    {
                      "text": "Hai sắc lệnh thể hiện tính chất nhân dân sâu sắc của Cách mạng tháng Mười.",
                      "answer": true,
                      "explanation": "Phục vụ trực tiếp lợi ích của đa số công – nông."
                    }
                  ]
                },
                {
                  "id": "su11_b3_n_tf7",
                  "context": "Tư liệu: Về mối quan hệ giữa Cách mạng tháng Hai và Cách mạng tháng Mười năm 1917 ở Nga.",
                  "statements": [
                    {
                      "text": "Cách mạng tháng Hai năm 1917 đã lật đổ chế độ quân chủ chuyên chế Nga hoàng.",
                      "answer": true,
                      "explanation": "Là cuộc cách mạng dân chủ tư sản kiểu mới."
                    },
                    {
                      "text": "Cách mạng tháng Mười năm 1917 lật đổ Chính phủ tư sản lâm thời.",
                      "answer": true,
                      "explanation": "Chuyển cách mạng sang giai đoạn xã hội chủ nghĩa."
                    },
                    {
                      "text": "Cả hai cuộc cách mạng năm 1917 ở Nga đều thiết lập chế độ quân chủ lập hiến.",
                      "answer": false,
                      "explanation": "Cách mạng tháng Hai lập chính quyền song song; Cách mạng tháng Mười lập nhà nước Xô viết."
                    },
                    {
                      "text": "Sự lãnh đạo tài tình của Lê-nin và Đảng Bôn-sê-vích là nhân tố quyết định thắng lợi.",
                      "answer": true,
                      "explanation": "Lê-nin chớp đúng thời cơ khởi nghĩa thắng lợi."
                    }
                  ]
                },
                {
                  "id": "su11_b3_n_tf8",
                  "context": "Tư liệu: Bài học kinh nghiệm từ sự hình thành Liên bang CHXHCN Xô viết.",
                  "statements": [
                    {
                      "text": "Giải quyết vấn đề dân tộc phải dựa trên sự bình đẳng, tôn trọng lẫn nhau.",
                      "answer": true,
                      "explanation": "Đây là nguyên tắc sống còn của một quốc gia đa dân tộc."
                    },
                    {
                      "text": "Phát huy sức mạnh đoàn kết nội lực là chìa khóa vượt qua bao vây, cô lập từ bên ngoài.",
                      "answer": true,
                      "explanation": "Các nước Xô viết đã vượt qua khó khăn nhờ hợp lực."
                    },
                    {
                      "text": "Muốn phát triển kinh tế chỉ cần duy trì mãi cơ chế trưng thu thời chiến.",
                      "answer": false,
                      "explanation": "Bài học từ NEP cho thấy phải linh hoạt chuyển đổi chính sách phù hợp thực tiễn."
                    },
                    {
                      "text": "Sự ra đời của Liên Xô khẳng định vai trò quyết định của nhân dân lao động trong lịch sử.",
                      "answer": true,
                      "explanation": "Nhân dân là chủ thể sáng tạo và bảo vệ nhà nước mới."
                    }
                  ]
                }
              ],
              "short": []
            }
          }
        },
        {
          "id": "bai4",
          "title": "Bài 4: Sự phát triển của chủ nghĩa xã hội từ sau Chiến tranh thế giới thứ hai đến nay",
          "summaryHtml": "\n        <h3 class=\"font-bold text-slate-900\">1. Sự phát triển của CNXH sau Chiến tranh thế giới thứ hai</h3>\n        <ul class=\"list-disc pl-5 space-y-1\">\n          <li><b>Ở Đông Âu:</b> Nhờ thắng lợi của Hồng quân Liên Xô, các nước Đông Âu (Ba Lan, Ru-ma-ni, Hung-ga-ri, Tiệp Khắc, An-ba-ni, Bun-ga-ri, CHDC Đức) lập nhà nước dân chủ nhân dân (1945–1949) rồi công nghiệp hóa, điện khí hóa (1949 – giữa thập kỉ 70).</li>\n          <li><b>Ở châu Á:</b> Trung Quốc (10/1949), miền Bắc Việt Nam (1954) và cả nước Việt Nam (1975–1976), Lào (12/1975) đi lên CNXH.</li>\n          <li><b>Ở Mỹ Latinh:</b> Cách mạng Cu-ba thắng lợi (1959), từ 1961 xây dựng CNXH.</li>\n        </ul>\n        <h3 class=\"font-bold text-slate-900 mt-3\">2. Nguyên nhân sụp đổ mô hình CNXH ở Đông Âu (1989) và Liên Xô (1991)</h3>\n        <ul class=\"list-disc pl-5 space-y-1\">\n          <li><b>Chủ quan:</b> Đường lối lãnh đạo mang tính chủ quan, duy ý chí; không bắt kịp cách mạng khoa học – công nghệ; sai lầm nghiêm trọng khi cải cách, cải tổ.</li>\n          <li><b>Khách quan:</b> Hoạt động chống phá của các thế lực thù địch trong và ngoài nước.</li>\n        </ul>\n        <h3 class=\"font-bold text-slate-900 mt-3\">3. CNXH từ năm 1991 đến nay &amp; Cải cách mở cửa Trung Quốc</h3>\n        <p><b>Trung Quốc, Việt Nam, Lào, Cu-ba</b> tiếp tục kiên định và đổi mới. Từ 12/1978, Trung Quốc cải cách mở cửa, chuyển sang kinh tế thị trường XHCN, GDP vươn lên thứ 2 thế giới (từ 2010), thu hồi Hồng Kông (1997), Ma Cao (1999), phóng tàu Thần Châu vào vũ trụ và xây dựng hệ thống Bắc Đẩu.</p>\n    ",
          "levels": {
            "hieu": {
              "mc": [
                {
                  "id": "su11_b4_h_mc1",
                  "question": "Nhân tố khách quan thuận lợi giúp nhân dân các nước Đông Âu thành lập nhà nước dân chủ nhân dân (1945–1949) là gì?",
                  "options": [
                    "Thắng lợi của Hồng quân Liên Xô trong việc tiêu diệt chủ nghĩa phát xít ở châu Âu",
                    "Sự giúp đỡ tài chính từ kế hoạch Mác-san của Mỹ",
                    "Chiến thắng của Cách mạng Tân Hợi ở Trung Quốc",
                    "Sự tan rã của khối quân sự NATO"
                  ],
                  "correct": 0,
                  "explanation": "Hồng quân Liên Xô truy kích phát xít Đức đã tạo điều kiện thuận lợi cho nhân dân Đông Âu giành chính quyền."
                },
                {
                  "id": "su11_b4_h_mc2",
                  "question": "Trong giai đoạn 1945–1949, các nước dân chủ nhân dân Đông Âu đã thực hiện nhiệm vụ trọng tâm nào?",
                  "options": [
                    "Cải cách ruộng đất, quốc hữu hóa các xí nghiệp tư bản và ban bố quyền tự do dân chủ",
                    "Thực hiện kế hoạch điện khí hóa toàn quốc lần thứ hai",
                    "Gia nhập Liên minh châu Âu (EU)",
                    "Tư nhân hóa toàn bộ các nhà máy công nghiệp nặng"
                  ],
                  "correct": 0,
                  "explanation": "Đây là các nhiệm vụ của cuộc cách mạng dân chủ nhân dân ở Đông Âu."
                },
                {
                  "id": "su11_b4_h_mc3",
                  "question": "Sự kiện nào vào tháng 10/1949 đã đánh dấu bước mở rộng to lớn của chủ nghĩa xã hội sang khu vực châu Á?",
                  "options": [
                    "Nước Cộng hòa Nhân dân Trung Hoa thành lập",
                    "Nước Cộng hòa Dân chủ Nhân dân Lào thành lập",
                    "Miền Bắc Việt Nam hoàn toàn giải phóng",
                    "Cách mạng Cu-ba giành thắng lợi"
                  ],
                  "correct": 0,
                  "explanation": "Ngày 1/10/1949, nước CHND Trung Hoa ra đời và lựa chọn con đường XHCN."
                },
                {
                  "id": "su11_b4_h_mc4",
                  "question": "Quốc gia nào ở khu vực Mỹ Latinh đã đi theo con đường xây dựng chủ nghĩa xã hội từ năm 1961?",
                  "options": [
                    "Cu-ba",
                    "Bra-xin",
                    "Mê-hi-cô",
                    "Ác-hen-ti-na"
                  ],
                  "correct": 0,
                  "explanation": "Sau thắng lợi của cách mạng năm 1959, Cu-ba bước vào thời kì xây dựng CNXH từ năm 1961."
                },
                {
                  "id": "su11_b4_h_mc5",
                  "question": "Từ năm 1991 đến nay, những quốc gia nào tiếp tục duy trì và đẩy mạnh công cuộc xây dựng chủ nghĩa xã hội?",
                  "options": [
                    "Trung Quốc, Việt Nam, Lào, Cu-ba",
                    "Trung Quốc, Nga, Việt Nam, Lào",
                    "Hàn Quốc, Triều Tiên, Việt Nam, Cu-ba",
                    "Ba Lan, Hung-ga-ri, Lào, Cu-ba"
                  ],
                  "correct": 0,
                  "explanation": "Bốn quốc gia tiêu biểu kiên định con đường XHCN và tiến hành cải cách, đổi mới là Trung Quốc, Việt Nam, Lào, Cu-ba."
                },
                {
                  "id": "su11_b4_h_mc6",
                  "question": "Nguyên nhân khách quan dẫn đến sự sụp đổ của mô hình chủ nghĩa xã hội ở Đông Âu và Liên Xô là gì?",
                  "options": [
                    "Hoạt động chống phá của các thế lực thù địch trong và ngoài nước",
                    "Đường lối lãnh đạo mang tính chủ quan, duy ý chí",
                    "Không bắt kịp sự phát triển của cách mạng khoa học – công nghệ",
                    "Phạm sai lầm nghiêm trọng trong quá trình cải cách, cải tổ"
                  ],
                  "correct": 0,
                  "explanation": "Chống phá từ các thế lực thù địch là nguyên nhân khách quan; ba phương án còn lại là nguyên nhân chủ quan."
                },
                {
                  "id": "su11_b4_h_mc7",
                  "question": "Công cuộc cải cách mở cửa của Trung Quốc được khởi xướng từ thời gian nào?",
                  "options": [
                    "Tháng 12/1978",
                    "Tháng 10/1949",
                    "Tháng 12/1986",
                    "Tháng 12/1991"
                  ],
                  "correct": 0,
                  "explanation": "Hội nghị Trung ương 3 khóa XI (12/1978) của Đảng Cộng sản Trung Quốc đề ra đường lối cải cách mở cửa."
                },
                {
                  "id": "su11_b4_h_mc8",
                  "question": "Trong công cuộc cải cách mở cửa, quy mô GDP của Trung Quốc đã vươn lên vị trí thứ mấy thế giới từ năm 2010?",
                  "options": [
                    "Thứ hai thế giới (sau Mỹ)",
                    "Thứ nhất thế giới",
                    "Thứ tư thế giới",
                    "Thứ tám thế giới"
                  ],
                  "correct": 0,
                  "explanation": "Từ vị trí thứ 8 (thập kỉ 80), GDP Trung Quốc vươn lên thứ 2 thế giới vào năm 2010."
                },
                {
                  "id": "su11_b4_h_mc9",
                  "question": "Hai vùng lãnh thổ kinh tế lớn nào đã được Trung Quốc thu hồi chủ quyền vào các năm 1997 và 1999?",
                  "options": [
                    "Hồng Kông (1997) và Ma Cao (1999)",
                    "Đài Loan và Hồng Kông",
                    "Ma Cao và Tây Tạng",
                    "Hồng Kông và Thượng Hải"
                  ],
                  "correct": 0,
                  "explanation": "Trung Quốc thu hồi Hồng Kông từ Anh (1997) và Ma Cao từ Bồ Đào Nha (1999)."
                },
                {
                  "id": "su11_b4_h_mc10",
                  "question": "Nước Cộng hòa Dân chủ Nhân dân Lào chính thức thành lập và đi lên xây dựng chủ nghĩa xã hội vào thời gian nào?",
                  "options": [
                    "Tháng 12/1975",
                    "Tháng 8/1945",
                    "Tháng 7/1954",
                    "Tháng 4/1976"
                  ],
                  "correct": 0,
                  "explanation": "Tháng 12/1975, Lào hoàn thành cách mạng giải phóng dân tộc và thành lập nước CHDCND Lào."
                },
                {
                  "id": "su11_b4_h_mc11",
                  "question": "Thành tựu khoa học – công nghệ nổi bật của Trung Quốc trong thời kì cải cách mở cửa là gì?",
                  "options": [
                    "Phóng tàu Thần Châu vào không gian và xây dựng hệ thống định vị Bắc Đẩu",
                    "Chế tạo máy hơi nước đầu tiên trên thế giới",
                    "Phóng vệ tinh nhân tạo đầu tiên Xput-nhích năm 1957",
                    "Đưa người đầu tiên đặt chân lên Mặt Trăng năm 1969"
                  ],
                  "correct": 0,
                  "explanation": "Năm 2003, Trung Quốc phóng thành công tàu Thần Châu 5 có người lái và phát triển hệ thống Bắc Đẩu."
                },
                {
                  "id": "su11_b4_h_mc12",
                  "question": "Vì sao từ thập kỉ 80 thế kỉ XX, các nước Đông Âu và Liên Xô lại rơi vào khủng hoảng trầm trọng?",
                  "options": [
                    "Do chậm trễ trong sửa đổi mô hình kinh tế kế hoạch hóa tập trung và không bắt kịp cách mạng KH–CN",
                    "Do thực hiện nền kinh tế thị trường quá sớm",
                    "Do bị thiếu hụt hoàn toàn tài nguyên dầu mỏ",
                    "Do không có hệ thống giáo dục đại học"
                  ],
                  "correct": 0,
                  "explanation": "Cơ chế tập trung quan liêu bao cấp kéo dài làm triệt tiêu động lực phát triển."
                }
              ],
              "tf": [
                {
                  "id": "su11_b4_h_tf1",
                  "context": "Tư liệu: Từ sau Chiến tranh thế giới thứ hai, chủ nghĩa xã hội đã vượt ra khỏi phạm vi một nước, trở thành một hệ thống thế giới trải dài từ châu Âu sang châu Á và Mỹ Latinh.",
                  "statements": [
                    {
                      "text": "Sự ra đời của các nước dân chủ nhân dân Đông Âu là bước mở đầu hình thành hệ thống XHCN.",
                      "answer": true,
                      "explanation": "Từ 1945–1949, hàng loạt nước Đông Âu đi theo con đường XHCN."
                    },
                    {
                      "text": "Trung Quốc, Việt Nam, Lào đều là những nước châu Á lựa chọn con đường XHCN.",
                      "answer": true,
                      "explanation": "Các nước này lần lượt đi lên CNXH từ 1949 đến 1976."
                    },
                    {
                      "text": "Ở khu vực Mỹ Latinh, chỉ có duy nhất Cu-ba thực hiện công cuộc xây dựng CNXH từ năm 1961.",
                      "answer": true,
                      "explanation": "Cu-ba là lá cờ đầu của CNXH ở Tây bán cầu."
                    },
                    {
                      "text": "Hệ thống XHCN chỉ tồn tại ở châu Âu, không hề có ảnh hưởng ở châu Á.",
                      "answer": false,
                      "explanation": "Châu Á có các nước XHCN đông dân và giữ vai trò rất quan trọng."
                    }
                  ]
                },
                {
                  "id": "su11_b4_h_tf2",
                  "context": "Tư liệu: Cuối thập kỉ 80 – đầu thập kỉ 90 thế kỉ XX, chế độ xã hội chủ nghĩa ở các nước Đông Âu (1989) và Liên Xô (1991) đã sụp đổ.",
                  "statements": [
                    {
                      "text": "Nguyên nhân sâu xa dẫn tới sự sụp đổ là những khuyết tật của mô hình XHCN cũ không được khắc phục kịp thời.",
                      "answer": true,
                      "explanation": "Mô hình tập trung quan liêu bao cấp kéo dài gây trì trệ."
                    },
                    {
                      "text": "Đường lối cải tổ của ban lãnh đạo Liên Xô hoàn toàn đúng đắn nhưng bị thất bại chỉ vì thiên tai.",
                      "answer": false,
                      "explanation": "Công cuộc cải tổ ở Liên Xô phạm nhiều sai lầm nghiêm trọng về chính trị và kinh tế."
                    },
                    {
                      "text": "Sự chống phá của các thế lực thù địch là một trong những nguyên nhân khách quan tác động tới sự sụp đổ.",
                      "answer": true,
                      "explanation": "Kết hợp với khủng hoảng nội tại dẫn tới sụp đổ nhanh chóng."
                    },
                    {
                      "text": "Sự sụp đổ của Liên Xô đồng nghĩa với sự chấm dứt hoàn toàn của chủ nghĩa xã hội trên toàn cầu.",
                      "answer": false,
                      "explanation": "Trung Quốc, Việt Nam, Lào, Cu-ba vẫn kiên định và đạt nhiều thành tựu mới."
                    }
                  ]
                },
                {
                  "id": "su11_b4_h_tf3",
                  "context": "Tư liệu: Từ tháng 12/1978, Trung Quốc thực hiện công cuộc cải cách – mở cửa, chuyển sang nền kinh tế thị trường xã hội chủ nghĩa.",
                  "statements": [
                    {
                      "text": "Người khởi xướng đường lối cải cách mở cửa ở Trung Quốc là Đặng Tiểu Bình.",
                      "answer": true,
                      "explanation": "Đặng Tiểu Bình là tổng công trình sư của công cuộc cải cách Trung Quốc."
                    },
                    {
                      "text": "Mục tiêu của cải cách mở cửa là từ bỏ hoàn toàn chủ nghĩa xã hội để đi theo tư bản chủ nghĩa.",
                      "answer": false,
                      "explanation": "Trung Quốc xây dựng chủ nghĩa xã hội đặc sắc Trung Quốc."
                    },
                    {
                      "text": "Trung Quốc đạt tốc độ tăng trưởng kinh tế cao, trở thành nền kinh tế lớn thứ hai thế giới từ năm 2010.",
                      "answer": true,
                      "explanation": "Vượt qua Nhật Bản vào năm 2010."
                    },
                    {
                      "text": "Trung Quốc cũng đạt nhiều thành tựu nổi bật về hàng không vũ trụ và đường sắt cao tốc.",
                      "answer": true,
                      "explanation": "Khẳng định vị thế cường quốc khoa học – công nghệ."
                    }
                  ]
                },
                {
                  "id": "su11_b4_h_tf4",
                  "context": "Tư liệu: Từ năm 1991 đến nay, Việt Nam, Lào, Trung Quốc và Cu-ba vẫn kiên định con đường đi lên chủ nghĩa xã hội.",
                  "statements": [
                    {
                      "text": "Công cuộc Đổi mới ở Việt Nam (từ 1986) giúp đất nước thoát khỏi khủng hoảng và hội nhập sâu rộng.",
                      "answer": true,
                      "explanation": "Việt Nam là minh chứng rõ nét cho sức sống của CNXH."
                    },
                    {
                      "text": "Cu-ba không gặp bất kỳ khó khăn hay cấm vận nào trong quá trình xây dựng CNXH.",
                      "answer": false,
                      "explanation": "Cu-ba chịu lệnh cấm vận kinh tế kéo dài của Mỹ suốt nhiều thập kỉ."
                    },
                    {
                      "text": "Thành tựu của các nước XHCN hiện nay cho thấy cần phải đổi mới mô hình phù hợp với thực tiễn mỗi quốc gia.",
                      "answer": true,
                      "explanation": "Không rập khuôn máy móc một mô hình cố định."
                    },
                    {
                      "text": "Cả bốn quốc gia trên đều đóng cửa hoàn toàn, không giao thương với các nước tư bản.",
                      "answer": false,
                      "explanation": "Các nước đều thực hiện chính sách mở cửa, đa phương hóa quan hệ kinh tế."
                    }
                  ]
                }
              ],
              "short": []
            },
            "nho": {
              "mc": [
                {
                  "id": "su11_b4_n_mc1",
                  "question": "Quốc gia Đông Âu nào sau Chiến tranh thế giới thứ hai đã tồn tại với tên gọi Cộng hòa Dân chủ Đức?",
                  "options": [
                    "Phần lãnh thổ phía Đông nước Đức",
                    "Toàn bộ nước Đức thống nhất",
                    "Nước Áo",
                    "Nước Tiệp Khắc"
                  ],
                  "correct": 0,
                  "explanation": "Tháng 10/1949, Cộng hòa Dân chủ Đức thành lập ở Đông Đức và đi lên CNXH."
                },
                {
                  "id": "su11_b4_n_mc2",
                  "question": "Quá trình xây dựng chủ nghĩa xã hội ở Đông Âu (1949 – giữa những năm 70) tập trung vào nhiệm vụ chính nào?",
                  "options": [
                    "Thực hiện công nghiệp hóa, điện khí hóa toàn quốc và phát triển nông nghiệp",
                    "Xây dựng nền kinh tế thị trường tự do hoàn toàn",
                    "Phát triển riêng ngành du lịch biển",
                    "Giải thể toàn bộ các hợp tác xã"
                  ],
                  "correct": 0,
                  "explanation": "Nhờ sự giúp đỡ của Liên Xô và nỗ lực của nhân dân, các nước Đông Âu trở thành các nước công – nông nghiệp phát triển."
                },
                {
                  "id": "su11_b4_n_mc3",
                  "question": "Sự kiện nào đánh dấu cả nước Việt Nam thống nhất cùng tiến lên xây dựng chủ nghĩa xã hội?",
                  "options": [
                    "Thắng lợi cuộc kháng chiến chống Mỹ (4/1975) và thống nhất đất nước về mặt nhà nước (1976)",
                    "Chiến thắng Điện Biên Phủ (1954)",
                    "Cách mạng tháng Tám (1945)",
                    "Đại hội Đảng lần thứ VI (1986)"
                  ],
                  "correct": 0,
                  "explanation": "Từ năm 1954 miền Bắc đi lên CNXH; sau năm 1975–1976 cả nước cùng đi lên CNXH."
                },
                {
                  "id": "su11_b4_n_mc4",
                  "question": "Lãnh tụ vĩ đại đã lãnh đạo Cách mạng Cu-ba giành thắng lợi năm 1959 và xây dựng CNXH là ai?",
                  "options": [
                    "Phi-đen Ca-xtơ-rô",
                    "Sê Ghê-va-ra",
                    "Hô-xê Mác-ti",
                    "U-gô Cha-vét"
                  ],
                  "correct": 0,
                  "explanation": "Phi-đen Ca-xtơ-rô lãnh đạo nhân dân Cu-ba lật đổ chế độ độc tài Ba-ti-xta ngày 1/1/1959."
                },
                {
                  "id": "su11_b4_n_mc5",
                  "question": "Vào tháng 9/1948, quốc gia nào ở Đông Bắc Á chính thức thành lập và đi lên xây dựng chủ nghĩa xã hội?",
                  "options": [
                    "Cộng hòa Dân chủ Nhân dân Triều Tiên",
                    "Hàn Quốc",
                    "Mông Cổ",
                    "Nhật Bản"
                  ],
                  "correct": 0,
                  "explanation": "Tháng 9/1948, CHDCND Triều Tiên thành lập ở miền Bắc bán đảo Triều Tiên."
                },
                {
                  "id": "su11_b4_n_mc6",
                  "question": "Quốc gia nào ở châu Á đã định hướng phát triển theo con đường xã hội chủ nghĩa từ năm 1940?",
                  "options": [
                    "Mông Cổ",
                    "Thái Lan",
                    "In-đô-nê-xi-a",
                    "Ấn Độ"
                  ],
                  "correct": 0,
                  "explanation": "Mông Cổ hoàn thành cách mạng dân tộc dân chủ năm 1924 và định hướng XHCN từ năm 1940."
                },
                {
                  "id": "su11_b4_n_mc7",
                  "question": "Tổ chức hợp tác kinh tế nào được Liên Xô và các nước Đông Âu thành lập năm 1949 để giúp đỡ lẫn nhau?",
                  "options": [
                    "Hội đồng Tương trợ Kinh tế (SEV)",
                    "Tổ chức Hiệp ước Vác-sa-va",
                    "Liên minh châu Âu (EU)",
                    "Hiệp hội ASEAN"
                  ],
                  "correct": 0,
                  "explanation": "SEV (1949) thúc đẩy phân công lao động và hợp tác kinh tế giữa các nước XHCN."
                },
                {
                  "id": "su11_b4_n_mc8",
                  "question": "Tổ chức liên minh chính trị – quân sự phòng thủ của Liên Xô và các nước Đông Âu thành lập năm 1955 là gì?",
                  "options": [
                    "Tổ chức Hiệp ước Vác-sa-va",
                    "Khối quân sự NATO",
                    "Khối SEATO",
                    "Hội đồng SEV"
                  ],
                  "correct": 0,
                  "explanation": "Tổ chức Hiệp ước Vác-sa-va thành lập năm 1955 nhằm đối trọng với NATO."
                },
                {
                  "id": "su11_b4_n_mc9",
                  "question": "Sai lầm nghiêm trọng về chính trị trong công cuộc cải tổ ở Liên Xô (1985–1991) là gì?",
                  "options": [
                    "Thực hiện đa nguyên chính trị, đa đảng đối lập, làm suy yếu vai trò lãnh đạo của Đảng Cộng sản",
                    "Quá chú trọng phát triển công nghiệp nặng",
                    "Mở rộng quan hệ hợp tác với Việt Nam và Cu-ba",
                    "Ban hành Chính sách Kinh tế mới (NEP)"
                  ],
                  "correct": 0,
                  "explanation": "Từ bỏ nguyên tắc tập trung dân chủ và thực hiện đa nguyên chính trị khiến nhà nước Liên Xô mất kiểm soát."
                },
                {
                  "id": "su11_b4_n_mc10",
                  "question": "Sự kiện ngày 25/12/1991 gắn liền với biến cố lịch sử nào?",
                  "options": [
                    "Tổng thống M. Goóc-ba-chốp từ chức, lá cờ Liên Xô trên điện Crem-li bị hạ xuống, Liên Xô tan rã",
                    "Bức tường Béc-lin sụp đổ",
                    "Trung Quốc thu hồi Hồng Kông",
                    "Việt Nam bắt đầu công cuộc Đổi mới"
                  ],
                  "correct": 0,
                  "explanation": "Tháng 12/1991 đánh dấu sự chấm dứt tồn tại của Liên bang Xô viết sau 69 năm."
                },
                {
                  "id": "su11_b4_n_mc11",
                  "question": "Tác động lớn nhất về mặt quan hệ quốc tế khi mô hình CNXH ở Đông Âu và Liên Xô sụp đổ là gì?",
                  "options": [
                    "Trật tự hai cực I-an-ta sụp đổ, Chiến tranh Lạnh chấm dứt",
                    "Chiến tranh thế giới thứ ba bùng nổ ngay lập tức",
                    "Chủ nghĩa tư bản sụp đổ theo trên toàn thế giới",
                    "Hội đồng Bảo an Liên hợp quốc giải thể"
                  ],
                  "correct": 0,
                  "explanation": "Sự tan rã của Liên Xô khép lại Trật tự hai cực I-an-ta."
                },
                {
                  "id": "su11_b4_n_mc12",
                  "question": "Trong công cuộc cải cách mở cửa, Trung Quốc lấy lĩnh vực nào làm trọng tâm hàng đầu?",
                  "options": [
                    "Phát triển kinh tế",
                    "Mở rộng lãnh thổ bằng quân sự",
                    "Chạy đua vũ trang",
                    "Đóng cửa bảo vệ văn hóa"
                  ],
                  "correct": 0,
                  "explanation": "Trung Quốc xác định lấy phát triển kinh tế làm trung tâm, thực hiện cải cách và mở cửa."
                },
                {
                  "id": "su11_b4_n_mc13",
                  "question": "Đặc khu kinh tế đầu tiên và thành công rực rỡ nhất của Trung Quốc khi mở cửa (từ 1980) là thành phố nào?",
                  "options": [
                    "Thâm Quyến",
                    "Bắc Kinh",
                    "Trùng Khánh",
                    "Cáp Nhĩ Tân"
                  ],
                  "correct": 0,
                  "explanation": "Thâm Quyến từ một làng chài nhỏ đã vươn lên thành trung tâm công nghệ và tài chính hàng đầu."
                },
                {
                  "id": "su11_b4_n_mc14",
                  "question": "Từ năm 1980 đến năm 2017, tốc độ tăng trưởng GDP bình quân hàng năm của Trung Quốc đạt khoảng bao nhiêu?",
                  "options": [
                    "Khoảng 9,5%/năm (cao hơn nhiều mức trung bình thế giới 2,9%)",
                    "Khoảng 1,5%/năm",
                    "Khoảng 3,0%/năm",
                    "Khoảng 25%/năm"
                  ],
                  "correct": 0,
                  "explanation": "Trung Quốc duy trì tốc độ tăng trưởng thần kỳ trong gần 4 thập kỉ liên tiếp."
                },
                {
                  "id": "su11_b4_n_mc15",
                  "question": "Năm 2003, con tàu vũ trụ nào đánh dấu Trung Quốc trở thành quốc gia thứ 3 trên thế giới đưa người vào không gian?",
                  "options": [
                    "Thần Châu 5",
                    "Phương Đông 1",
                    "A-pô-lô 11",
                    "Trường Chinh 1"
                  ],
                  "correct": 0,
                  "explanation": "Phi hành gia Dương Lợi Vĩ bay vào vũ trụ trên tàu Thần Châu 5 năm 2003."
                },
                {
                  "id": "su11_b4_n_mc16",
                  "question": "Mô hình kinh tế mà Trung Quốc xây dựng từ sau công cuộc cải cách mở cửa là gì?",
                  "options": [
                    "Nền kinh tế thị trường xã hội chủ nghĩa",
                    "Nền kinh tế kế hoạch hóa tập trung bao cấp",
                    "Nền kinh tế tự cung tự cấp",
                    "Nền kinh tế tư bản chủ nghĩa tự do tuyệt đối"
                  ],
                  "correct": 0,
                  "explanation": "Kết hợp cơ chế thị trường linh hoạt với sự định hướng, quản lý của nhà nước XHCN."
                },
                {
                  "id": "su11_b4_n_mc17",
                  "question": "Công cuộc Đổi mới của Việt Nam bắt đầu từ Đại hội Đảng lần thứ VI vào năm nào?",
                  "options": [
                    "Năm 1986",
                    "Năm 1978",
                    "Năm 1991",
                    "Năm 1975"
                  ],
                  "correct": 0,
                  "explanation": "Tháng 12/1986, Việt Nam khởi xướng công cuộc Đổi mới toàn diện đất nước."
                },
                {
                  "id": "su11_b4_n_mc18",
                  "question": "Công cuộc đổi mới ở Lào (từ năm 1986) được biết đến với tên gọi chủ trương nào?",
                  "options": [
                    "Đường lối Đổi mới toàn diện hướng tới kinh tế thị trường định hướng XHCN",
                    "Chính sách Cộng sản thời chiến",
                    "Đại nhảy vọt",
                    "Cách mạng văn hóa"
                  ],
                  "correct": 0,
                  "explanation": "Từ 1986, Lào cũng thực hiện đường lối đổi mới và đạt nhiều tiến bộ về kinh tế – xã hội."
                },
                {
                  "id": "su11_b4_n_mc19",
                  "question": "Thách thức lớn nhất mà Cu-ba phải đối mặt kể từ khi xây dựng CNXH (1961) đến nay là gì?",
                  "options": [
                    "Chính sách bao vây, cấm vận kinh tế kéo dài của Hoa Kỳ",
                    "Thiếu nguồn nhân lực có học vấn",
                    "Chiến tranh biên giới với Trung Quốc",
                    "Không có đường bờ biển để giao thương"
                  ],
                  "correct": 0,
                  "explanation": "Dù bị Mỹ cấm vận khắc nghiệt, Cu-ba vẫn đạt thành tựu xuất sắc về y tế và giáo dục miễn phí."
                },
                {
                  "id": "su11_b4_n_mc20",
                  "question": "Bài học cốt lõi rút ra cho Việt Nam từ sự sụp đổ của mô hình CNXH ở Liên Xô và Đông Âu là gì?",
                  "options": [
                    "Kiên định mục tiêu XHCN nhưng phải đổi mới phù hợp thực tiễn, giữ vững vai trò lãnh đạo của Đảng và gắn bó với nhân dân",
                    "Sao chép nguyên xi mô hình kinh tế bao cấp của Liên Xô cũ",
                    "Thực hiện đa nguyên đa đảng để thu hút viện trợ phương Tây",
                    "Đóng cửa nền kinh tế, hạn chế giao lưu khoa học quốc tế"
                  ],
                  "correct": 0,
                  "explanation": "Bài học về giữ vững định hướng chính trị đi đôi với đổi mới kinh tế và xây dựng Đảng trong sạch."
                },
                {
                  "id": "su11_b4_n_mc21",
                  "question": "Ý nghĩa quan trọng nhất của công cuộc cải cách mở cửa đối với đất nước Trung Quốc là gì?",
                  "options": [
                    "Giúp Trung Quốc thoát khỏi khủng hoảng, phát triển vượt bậc và nâng cao vị thế quốc tế",
                    "Biến Trung Quốc thành thuộc địa kiểu mới của phương Tây",
                    "Chấm dứt hoàn toàn sự lãnh đạo của Đảng Cộng sản Trung Quốc",
                    "Làm quy mô kinh tế Trung Quốc thu hẹp lại"
                  ],
                  "correct": 0,
                  "explanation": "Từ một nước nghèo và bất ổn (1966–1976), Trung Quốc vươn lên thành cường quốc hàng đầu."
                },
                {
                  "id": "su11_b4_n_mc22",
                  "question": "Nền tảng giúp Liên Xô và các nước XHCN tạo ra đối trọng với CNTB trong suốt nửa sau thế kỉ XX là gì?",
                  "options": [
                    "Sự lớn mạnh về kinh tế, khoa học – kĩ thuật và sức mạnh quân sự của hệ thống XHCN",
                    "Sự thống nhất hoàn toàn về ngôn ngữ giữa Đông Âu và châu Á",
                    "Việc các nước XHCN nắm giữ toàn bộ thuộc địa cũ ở châu Phi",
                    "Sự ủng hộ tài chính từ các tập đoàn tư bản Mỹ"
                  ],
                  "correct": 0,
                  "explanation": "Hệ thống XHCN từng chiếm khoảng 1/3 dân số và sản lượng công nghiệp lớn trên thế giới."
                },
                {
                  "id": "su11_b4_n_mc23",
                  "question": "Vì sao từ giữa những năm 70 của thế kỉ XX, tốc độ tăng trưởng kinh tế của Liên Xô và Đông Âu bắt đầu chững lại?",
                  "options": [
                    "Do cuộc khủng hoảng dầu mỏ và sự chậm đổi mới cơ chế quản lý kinh tế quan liêu bao cấp",
                    "Do chiến tranh thế giới thứ hai vừa mới bùng nổ",
                    "Do Liên Xô cắt đứt quan hệ với Đông Âu",
                    "Do người dân đồng loạt rời bỏ các thành phố"
                  ],
                  "correct": 0,
                  "explanation": "Cơ chế cũ không thích ứng được với cuộc cách mạng khoa học – kĩ thuật hiện đại."
                },
                {
                  "id": "su11_b4_n_mc24",
                  "question": "Điểm tương đồng trong đường lối phát triển hiện nay của Trung Quốc và Việt Nam là gì?",
                  "options": [
                    "Đều phát triển kinh tế thị trường dưới sự quản lý của nhà nước định hướng xã hội chủ nghĩa",
                    "Đều duy trì cơ chế bao cấp tem phiếu",
                    "Đều từ bỏ mục tiêu xây dựng chủ nghĩa xã hội",
                    "Đều thực hiện cải cách từ lĩnh vực chính trị đa đảng trước"
                  ],
                  "correct": 0,
                  "explanation": "Cả hai nước đều kết hợp sức mạnh thị trường với vai trò định hướng của nhà nước XHCN."
                }
              ],
              "tf": [
                {
                  "id": "su11_b4_n_tf1",
                  "context": "Tư liệu: Giai đoạn 1945–1949, các nước Đông Âu hoàn thành cách mạng dân chủ nhân dân, tạo nền tảng bước vào xây dựng chủ nghĩa xã hội.",
                  "statements": [
                    {
                      "text": "Sự giúp đỡ của Hồng quân Liên Xô là điều kiện khách quan quan trọng cho thắng lợi ở Đông Âu.",
                      "answer": true,
                      "explanation": "Liên Xô giải phóng Đông Âu khỏi ách phát xít Đức."
                    },
                    {
                      "text": "Quốc hữu hóa các xí nghiệp tư bản và cải cách ruộng đất là nhiệm vụ dân chủ nhân dân.",
                      "answer": true,
                      "explanation": "Xóa bỏ cơ sở kinh tế của địa chủ và tư sản thân phát xít."
                    },
                    {
                      "text": "Các nước Đông Âu hoàn toàn tự phát triển công nghiệp mà không có sự hợp tác với Liên Xô.",
                      "answer": false,
                      "explanation": "Liên Xô và Hội đồng SEV hỗ trợ lớn về vốn và kĩ thuật."
                    },
                    {
                      "text": "Tất cả các nước Tây Âu cũng đều đi theo con đường XHCN vào năm 1949.",
                      "answer": false,
                      "explanation": "Tây Âu đi theo con đường tư bản chủ nghĩa và liên minh với Mỹ."
                    }
                  ]
                },
                {
                  "id": "su11_b4_n_tf2",
                  "context": "Tư liệu: Nguyên nhân dẫn tới sự sụp đổ của mô hình chủ nghĩa xã hội ở Liên Xô và Đông Âu (1989–1991).",
                  "statements": [
                    {
                      "text": "Đường lối lãnh đạo mang tính chủ quan, duy ý chí là nguyên nhân chủ quan bên trong.",
                      "answer": true,
                      "explanation": "Kéo dài cơ chế bao cấp và thiếu dân chủ làm mất lòng tin của nhân dân."
                    },
                    {
                      "text": "Sự chậm trễ trong ứng dụng thành tựu khoa học – công nghệ khiến kinh tế rơi vào trì trệ.",
                      "answer": true,
                      "explanation": "Liên Xô tụt hậu ở các ngành công nghệ dân dụng và tin học."
                    },
                    {
                      "text": "Hoạt động chống phá của các thế lực thù địch bên ngoài là nguyên nhân duy nhất gây ra sụp đổ.",
                      "answer": false,
                      "explanation": "Nguyên nhân chủ quan bên trong giữ vai trò quyết định nhất."
                    },
                    {
                      "text": "Công cuộc cải tổ ở Liên Xô mắc sai lầm nghiêm trọng khi phủ nhận sạch trơn quá khứ và làm mất vai trò lãnh đạo của Đảng.",
                      "answer": true,
                      "explanation": "Khiến khủng hoảng chính trị bùng phát không thể cứu vãn."
                    }
                  ]
                },
                {
                  "id": "su11_b4_n_tf3",
                  "context": "Tư liệu: Thành tựu công cuộc cải cách – mở cửa của Trung Quốc từ năm 1978 đến nay.",
                  "statements": [
                    {
                      "text": "Tổng sản phẩm trong nước (GDP) của Trung Quốc tăng trưởng vượt bậc, đứng thứ hai thế giới từ 2010.",
                      "answer": true,
                      "explanation": "Đời sống nhân dân cải thiện rõ rệt, hàng trăm triệu người thoát nghèo."
                    },
                    {
                      "text": "Trung Quốc xây dựng các đặc khu kinh tế như Thâm Quyến để thu hút vốn và công nghệ nước ngoài.",
                      "answer": true,
                      "explanation": "Chính sách mở cửa tạo đột phá lớn."
                    },
                    {
                      "text": "Thu hồi chủ quyền Hồng Kông (1997) và Ma Cao (1999) theo phương châm 'Một nước, hai chế độ'.",
                      "answer": true,
                      "explanation": "Khẳng định chủ quyền và giữ ổn định phát triển hai trung tâm kinh tế lớn."
                    },
                    {
                      "text": "Trong thời kì cải cách, Trung Quốc bỏ qua việc phát triển giáo dục và khoa học – công nghệ.",
                      "answer": false,
                      "explanation": "Trung Quốc đầu tư cực mạnh vào khoa học, vũ trụ và giáo dục."
                    }
                  ]
                },
                {
                  "id": "su11_b4_n_tf4",
                  "context": "Tư liệu: Sự mở rộng chủ nghĩa xã hội ở châu Á và Mỹ Latinh sau năm 1945.",
                  "statements": [
                    {
                      "text": "Cách mạng Trung Quốc thành công (1949) đã nối liền hệ thống XHCN từ châu Âu sang châu Á.",
                      "answer": true,
                      "explanation": "Tăng cường mạnh mẽ lực lượng cho phe XHCN."
                    },
                    {
                      "text": "Sau năm 1975, cả Việt Nam và Lào đều bước vào thời kì xây dựng chủ nghĩa xã hội.",
                      "answer": true,
                      "explanation": "Đưa bán đảo Đông Dương trở thành điểm sáng của phong trào giải phóng dân tộc."
                    },
                    {
                      "text": "Cách mạng Cu-ba (1959) thắng lợi dưới sự lãnh đạo của Phi-đen Ca-xtơ-rô.",
                      "answer": true,
                      "explanation": "Mở đầu thời kì phát triển mới ở Cu-ba."
                    },
                    {
                      "text": "Cu-ba nằm ở khu vực Đông Âu và gia nhập Hội đồng SEV ngay từ năm 1949.",
                      "answer": false,
                      "explanation": "Cu-ba nằm ở vùng biển Ca-ri-bê thuộc khu vực Mỹ Latinh."
                    }
                  ]
                },
                {
                  "id": "su11_b4_n_tf5",
                  "context": "Tư liệu: Liên hệ giữa công cuộc cải cách của Trung Quốc (1978) và công cuộc Đổi mới ở Việt Nam (1986).",
                  "statements": [
                    {
                      "text": "Cả hai nước đều chuyển đổi từ cơ chế kế hoạch hóa tập trung sang kinh tế thị trường có sự quản lý của nhà nước.",
                      "answer": true,
                      "explanation": "Đây là điểm tương đồng lớn nhất về cải cách kinh tế."
                    },
                    {
                      "text": "Cả hai nước đều kiên định mục tiêu độc lập dân tộc gắn liền với chủ nghĩa xã hội.",
                      "answer": true,
                      "explanation": "Đổi mới không có nghĩa là thay đổi mục tiêu XHCN."
                    },
                    {
                      "text": "Việt Nam thực hiện Đổi mới trước Trung Quốc 8 năm.",
                      "answer": false,
                      "explanation": "Trung Quốc cải cách năm 1978; Việt Nam Đổi mới năm 1986."
                    },
                    {
                      "text": "Kinh nghiệm cải cách hành chính và phát triển kinh tế số của Trung Quốc là bài học tham khảo giá trị cho Việt Nam.",
                      "answer": true,
                      "explanation": "Giúp nâng cao hiệu lực quản lý nhà nước và hội nhập."
                    }
                  ]
                },
                {
                  "id": "su11_b4_n_tf6",
                  "context": "Tư liệu: Tình hình Cu-ba trong công cuộc xây dựng chủ nghĩa xã hội từ 1991 đến nay.",
                  "statements": [
                    {
                      "text": "Sau khi Liên Xô tan rã, Cu-ba mất đi nguồn viện trợ và bạn hàng kinh tế lớn nhất.",
                      "answer": true,
                      "explanation": "Cu-ba rơi vào 'thời kì đặc biệt' đầy khó khăn đầu thập kỉ 90."
                    },
                    {
                      "text": "Mặc dù gặp nhiều khó khăn, Cu-ba vẫn bảo đảm hệ thống y tế và giáo dục miễn phí chất lượng cao.",
                      "answer": true,
                      "explanation": "Là điểm sáng nổi bật của Cu-ba được quốc tế ghi nhận."
                    },
                    {
                      "text": "Cu-ba hiện nay đã từ bỏ hoàn toàn con đường xã hội chủ nghĩa.",
                      "answer": false,
                      "explanation": "Cu-ba vẫn kiên định con đường XHCN và từng bước cập nhật mô hình kinh tế."
                    },
                    {
                      "text": "Việt Nam và Cu-ba luôn duy trì mối quan hệ đoàn kết, hữu nghị truyền thống đặc biệt.",
                      "answer": true,
                      "explanation": "Hai nước luôn hỗ trợ lẫn nhau trong nhiều lĩnh vực."
                    }
                  ]
                },
                {
                  "id": "su11_b4_n_tf7",
                  "context": "Tư liệu: Bức tường Béc-lin sụp đổ năm 1989 và sự tan rã của các chính quyền Đông Âu.",
                  "statements": [
                    {
                      "text": "Năm 1989 được coi là năm biến động lớn dẫn tới sự sụp đổ của chế độ XHCN ở hầu hết các nước Đông Âu.",
                      "answer": true,
                      "explanation": "Chính quyền ở Ba Lan, Hung-ga-ri, CHDC Đức... lần lượt thay đổi thể chế."
                    },
                    {
                      "text": "Năm 1990, nước Đức thống nhất sau khi Cộng hòa Dân chủ Đức sáp nhập vào Cộng hòa Liên bang Đức.",
                      "answer": true,
                      "explanation": "Chấm dứt sự chia cắt nước Đức suốt hơn 4 thập kỉ."
                    },
                    {
                      "text": "Sự kiện năm 1989 ở Đông Âu không ảnh hưởng gì tới tình hình nội bộ của Liên Xô.",
                      "answer": false,
                      "explanation": "Nó làm gia tăng khủng hoảng và xu hướng ly khai trong lòng Liên Xô."
                    },
                    {
                      "text": "Sau năm 1991, tổ chức Hiệp ước Vác-sa-va và Hội đồng SEV đều chấm dứt hoạt động.",
                      "answer": true,
                      "explanation": "Cả hai tổ chức giải thể vào năm 1991."
                    }
                  ]
                },
                {
                  "id": "su11_b4_n_tf8",
                  "context": "Tư liệu: Giá trị thực tiễn của những thành tựu chủ nghĩa xã hội từ 1991 đến nay.",
                  "statements": [
                    {
                      "text": "Chứng minh chủ nghĩa xã hội vẫn có sức sống mạnh mẽ khi biết tự đổi mới và sáng tạo.",
                      "answer": true,
                      "explanation": "Không bị đóng khung trong mô hình cũ."
                    },
                    {
                      "text": "Các nước XHCN hiện nay đều đóng góp tích cực vào hòa bình, hợp tác và phát triển toàn cầu.",
                      "answer": true,
                      "explanation": "Tham gia sâu rộng vào các tổ chức quốc tế và thương mại toàn cầu."
                    },
                    {
                      "text": "Mọi quốc gia XHCN hiện nay đều áp dụng một công thức phát triển giống hệt nhau.",
                      "answer": false,
                      "explanation": "Mỗi nước vận dụng sáng tạo phù hợp điều kiện lịch sử, văn hóa riêng."
                    },
                    {
                      "text": "Sự phát triển của Trung Quốc và Việt Nam khẳng định vai trò quan trọng của ổn định chính trị đối với tăng trưởng kinh tế.",
                      "answer": true,
                      "explanation": "Ổn định chính trị – xã hội là nền tảng thu hút đầu tư và phát triển."
                    }
                  ]
                }
              ],
              "short": []
            }
          }
        },
        {
          "id": "bai5",
          "title": "Bài 5: Quá trình xâm lược và cai trị của chủ nghĩa thực dân ở Đông Nam Á",
          "summaryHtml": "\n        <h3 class=\"font-bold text-slate-900\">1. Quá trình xâm lược và cai trị của thực dân phương Tây</h3>\n        <ul class=\"list-disc pl-5 space-y-1\">\n          <li><b>Quá trình xâm lược (từ đầu TK XVI đến đầu TK XX):</b> Thực dân phương Tây (Bồ Đào Nha, Tây Ban Nha, Hà Lan, Anh, Pháp, Mỹ) xâm nhập từ buôn bán, truyền giáo đến dùng vũ lực. Đến đầu TK XX, hầu hết Đông Nam Á trở thành thuộc địa (trừ Xiêm): Anh chiếm Mã Lai, Miến Điện, Xin-ga-po; Pháp chiếm Đông Dương; Hà Lan chiếm In-đô-nê-xi-a; Tây Ban Nha rồi Mỹ chiếm Phi-líp-pin.</li>\n          <li><b>Chính sách cai trị:</b>\n            <br/>– <i>Chính trị:</i> Áp đặt bộ máy cai trị trực tiếp hoặc gián tiếp, thực hiện chính sách <b>\"chia để trị\"</b>.\n            <br/>– <i>Kinh tế:</i> Vơ vét tài nguyên, cướp đoạt ruộng đất, biến thuộc địa thành nơi cung cấp nguyên liệu và thị trường tiêu thụ hàng hóa.\n            <br/>– <i>Văn hóa – xã hội:</i> Thực hiện chính sách \"ngu dân\", nô dịch văn hóa, làm xói mòn giá trị truyền thống.</li>\n        </ul>\n        <h3 class=\"font-bold text-slate-900 mt-3\">2. Công cuộc cải cách ở Vương quốc Xiêm (Thái Lan)</h3>\n        <ul class=\"list-disc pl-5 space-y-1\">\n          <li><b>Bối cảnh:</b> Giữa TK XIX đứng trước nguy cơ bị Anh – Pháp xâm lược.</li>\n          <li><b>Nội dung cải cách (Ra-ma IV từ 1851 và đặc biệt Ra-ma V từ 1868):</b> Mở cửa buôn bán; giảm/miễn thuế nông nghiệp, quản lí ruộng đất hiện đại; cải cách hành chính theo mô hình phương Tây (1892); ban hành chương trình giáo dục đầu tiên (1898); ngoại giao mềm dẻo (cắt một số vùng ảnh hưởng ở Lào, Campuchia, Mã Lai cho Pháp và Anh đầu TK XX).</li>\n          <li><b>Ý nghĩa:</b> Đưa Xiêm thành quốc gia duy nhất ở Đông Nam Á giữ được độc lập, trở thành \"vùng đệm\" giữa thuộc địa Anh và Pháp.</li>\n        </ul>\n    ",
          "levels": {
            "hieu": {
              "mc": [
                {
                  "id": "su11_b5_h_mc1",
                  "question": "Từ đầu thế kỉ XVI, các nước thực dân phương Tây bắt đầu xâm nhập vào Đông Nam Á thông qua những hoạt động đầu tiên nào?",
                  "options": [
                    "Buôn bán và truyền giáo",
                    "Đầu tư xây dựng đường sắt cao tốc",
                    "Thành lập khối quân sự khu vực",
                    "Viện trợ phát triển giáo dục miễn phí"
                  ],
                  "correct": 0,
                  "explanation": "Ban đầu thương nhân và giáo sĩ phương Tây đến tìm kiếm hương liệu, giao thương và truyền đạo."
                },
                {
                  "id": "su11_b5_h_mc2",
                  "question": "Đến đầu thế kỉ XX, quốc gia duy nhất ở Đông Nam Á giữ được nền độc lập trước làn sóng xâm lược của thực dân phương Tây là nước nào?",
                  "options": [
                    "Vương quốc Xiêm (Thái Lan)",
                    "Miến Điện",
                    "Việt Nam",
                    "In-đô-nê-xi-a"
                  ],
                  "correct": 0,
                  "explanation": "Nhờ cải cách toàn diện và ngoại giao khôn khéo, Xiêm tránh được số phận thuộc địa."
                },
                {
                  "id": "su11_b5_h_mc3",
                  "question": "Thực dân Pháp đã hoàn thành quá trình xâm lược và đặt ách cai trị lên ba nước nào ở Đông Nam Á?",
                  "options": [
                    "Việt Nam, Lào và Campuchia (Đông Dương)",
                    "Miến Điện, Mã Lai và Xin-ga-po",
                    "In-đô-nê-xi-a và Đông Ti-mo",
                    "Phi-líp-pin và Thái Lan"
                  ],
                  "correct": 0,
                  "explanation": "Pháp lập Liên bang Đông Dương gồm Việt Nam, Lào và Campuchia."
                },
                {
                  "id": "su11_b5_h_mc4",
                  "question": "Chính sách cai trị phổ biến về mặt chính trị mà thực dân phương Tây áp dụng ở Đông Nam Á là gì?",
                  "options": [
                    "Chính sách 'chia để trị'",
                    "Trao quyền tự chủ hoàn toàn cho người bản xứ",
                    "Thực hiện phổ thông đầu phiếu bình đẳng",
                    "Xóa bỏ mọi sự phân biệt sắc tộc, vùng miền"
                  ],
                  "correct": 0,
                  "explanation": "'Chia để trị' gây chia rẽ giữa các vùng miền, dân tộc, tôn giáo để dễ bề cai trị."
                },
                {
                  "id": "su11_b5_h_mc5",
                  "question": "Mục đích cốt lõi trong chính sách kinh tế của thực dân phương Tây tại các thuộc địa Đông Nam Á là gì?",
                  "options": [
                    "Biến thuộc địa thành nơi cung cấp nguyên liệu và thị trường tiêu thụ hàng hóa cho chính quốc",
                    "Phát triển đồng bộ công nghiệp nặng cho các nước Đông Nam Á",
                    "Nâng cao mức sống người dân bản xứ ngang bằng chính quốc",
                    "Xóa bỏ hoàn toàn thuế khóa cho nông dân"
                  ],
                  "correct": 0,
                  "explanation": "Thực dân tập trung vơ vét tài nguyên, lập đồn điền cao su, cà phê, khai thác mỏ."
                },
                {
                  "id": "su11_b5_h_mc6",
                  "question": "Quần đảo In-đô-nê-xi-a rộng lớn ở Đông Nam Á hải đảo chủ yếu rơi vào tay thực dân nào?",
                  "options": [
                    "Hà Lan",
                    "Tây Ban Nha",
                    "Pháp",
                    "Mỹ"
                  ],
                  "correct": 0,
                  "explanation": "Thực dân Hà Lan đặt ách thống trị lâu dài trên phần lớn quần đảo In-đô-nê-xi-a."
                },
                {
                  "id": "su11_b5_h_mc7",
                  "question": "Sau cuộc chiến tranh với Tây Ban Nha năm 1898, thực dân nào đã thay thế Tây Ban Nha cai trị Phi-líp-pin?",
                  "options": [
                    "Mỹ",
                    "Anh",
                    "Hà Lan",
                    "Pháp"
                  ],
                  "correct": 0,
                  "explanation": "Phi-líp-pin chuyển từ thuộc địa của Tây Ban Nha sang thuộc địa của Mỹ cuối thế kỉ XIX."
                },
                {
                  "id": "su11_b5_h_mc8",
                  "question": "Công cuộc cải cách quan trọng đưa Xiêm thoát khỏi nguy cơ trở thành thuộc địa được đẩy mạnh nhất dưới triều đại vị vua nào?",
                  "options": [
                    "Vua Ra-ma V (Chu-la-long-kon, từ năm 1868)",
                    "Vua Ra-ma I",
                    "Vua Minh Mạng",
                    "Vua Nô-rô-đôm"
                  ],
                  "correct": 0,
                  "explanation": "Tiếp nối vua Ra-ma IV (1851), vua Ra-ma V (từ 1868) tiến hành cải cách sâu rộng trên mọi lĩnh vực."
                },
                {
                  "id": "su11_b5_h_mc9",
                  "question": "Về mặt đối ngoại đầu thế kỉ XX, chính phủ Xiêm đã làm gì để bảo vệ nền độc lập quốc gia?",
                  "options": [
                    "Kí hiệp ước nhượng một số vùng lãnh thổ ảnh hưởng ở Lào, Campuchia, Mã Lai cho Pháp và Anh",
                    "Liên minh quân sự với Nhật Bản tấn công Anh và Pháp",
                    "Đóng cửa biên giới tuyệt đối với tất cả các nước",
                    "Cầu viện quân sự từ triều đình Mãn Thanh"
                  ],
                  "correct": 0,
                  "explanation": "Xiêm chấp nhận cắt nhượng một số vùng đệm để giữ vững chủ quyền cốt lõi của đất nước."
                },
                {
                  "id": "su11_b5_h_mc10",
                  "question": "Vương quốc Xiêm giữ được độc lập nhưng thực chất mang vị thế địa – chính trị nào giữa thuộc địa của Anh và Pháp?",
                  "options": [
                    "Trở thành 'vùng đệm' giữa khu vực thuộc địa của Anh (Miến Điện, Mã Lai) và Pháp (Đông Dương)",
                    "Trở thành thuộc địa hoàn toàn của Anh",
                    "Trở thành cường quốc thống trị toàn bộ Đông Nam Á",
                    "Gia nhập Liên bang Đông Dương"
                  ],
                  "correct": 0,
                  "explanation": "Cả Anh và Pháp đều chấp nhận để Xiêm tồn tại độc lập làm vùng đệm tránh xung đột trực tiếp."
                },
                {
                  "id": "su11_b5_h_mc11",
                  "question": "Tác động tiêu cực về văn hóa – xã hội của ách cai trị thực dân ở Đông Nam Á là gì?",
                  "options": [
                    "Kìm hãm dân trí bằng chính sách 'ngu dân', làm xói mòn giá trị truyền thống dân tộc",
                    "Phổ cập giáo dục đại học miễn phí cho 100% người dân",
                    "Xóa bỏ hoàn toàn các tệ nạn xã hội",
                    "Bảo tồn nguyên vẹn mọi di sản văn hóa bản địa"
                  ],
                  "correct": 0,
                  "explanation": "Thực dân áp đặt văn hóa ngoại lai, duy trì tình trạng mù chữ và khuyến khích tệ nạn (rượu cồn, thuốc phiện)."
                },
                {
                  "id": "su11_b5_h_mc12",
                  "question": "Ở Đông Nam Á lục địa, thực dân Anh đã chiếm đóng những quốc gia/vùng lãnh thổ nào?",
                  "options": [
                    "Miến Điện (Mi-an-ma), Mã Lai và Xin-ga-po",
                    "Việt Nam, Lào và Campuchia",
                    "Phi-líp-pin và Đông Ti-mo",
                    "In-đô-nê-xi-a và Bru-nây"
                  ],
                  "correct": 0,
                  "explanation": "Anh kiểm soát con đường biển chiến lược qua eo biển Ma-lắc-ca và vùng Miến Điện."
                }
              ],
              "tf": [
                {
                  "id": "su11_b5_h_tf1",
                  "context": "Tư liệu: Quá trình xâm lược của thực dân phương Tây ở Đông Nam Á diễn ra sớm hơn ở Đông Nam Á hải đảo so với Đông Nam Á lục địa.",
                  "statements": [
                    {
                      "text": "Bồ Đào Nha và Tây Ban Nha là những nước đầu tiên xâm nhập Đông Nam Á từ thế kỉ XVI.",
                      "answer": true,
                      "explanation": "Bồ Đào Nha đánh chiếm Ma-lắc-ca năm 1511."
                    },
                    {
                      "text": "Đến đầu thế kỉ XX, toàn bộ 100% các nước Đông Nam Á đều mất độc lập thành thuộc địa.",
                      "answer": false,
                      "explanation": "Vương quốc Xiêm vẫn giữ được nền độc lập."
                    },
                    {
                      "text": "Hoạt động truyền giáo và buôn bán thường đi trước làm bàn đạp cho xâm lược vũ trang.",
                      "answer": true,
                      "explanation": "Đây là thủ đoạn quen thuộc của chủ nghĩa thực dân."
                    },
                    {
                      "text": "Đông Nam Á thu hút thực dân vì có vị trí chiến lược, giàu tài nguyên và hương liệu.",
                      "answer": true,
                      "explanation": "Nằm trên tuyến hàng hải huyết mạch Ấn Độ Dương – Thái Bình Dương."
                    }
                  ]
                },
                {
                  "id": "su11_b5_h_tf2",
                  "context": "Tư liệu: Chính sách cai trị của thực dân phương Tây tại các thuộc địa Đông Nam Á trên các mặt chính trị, kinh tế và văn hóa.",
                  "statements": [
                    {
                      "text": "Về chính trị, thực dân thực hiện chính sách 'chia để trị' gây mâu thuẫn giữa các dân tộc, tôn giáo.",
                      "answer": true,
                      "explanation": "Nhằm ngăn cản khối đoàn kết đấu tranh của nhân dân bản xứ."
                    },
                    {
                      "text": "Về kinh tế, các nước Đông Nam Á trở thành những nền công nghiệp độc lập phát triển mạnh.",
                      "answer": false,
                      "explanation": "Kinh tế thuộc địa què quặt, lạc hậu và lệ thuộc hoàn toàn vào chính quốc."
                    },
                    {
                      "text": "Chính quyền thực dân cướp đoạt ruộng đất của nông dân để lập các đồn điền cây công nghiệp.",
                      "answer": true,
                      "explanation": "Dẫn tới tình trạng nông dân bần cùng hóa, mất đất."
                    },
                    {
                      "text": "Chính sách 'ngu dân' nhằm hạn chế sự tiếp thu tư tưởng tiến bộ của nhân dân thuộc địa.",
                      "answer": true,
                      "explanation": "Chỉ mở số ít trường học đủ đào tạo tay sai phục vụ bộ máy cai trị."
                    }
                  ]
                },
                {
                  "id": "su11_b5_h_tf3",
                  "context": "Tư liệu: Công cuộc cải cách của vua Ra-ma IV (từ 1851) và vua Ra-ma V (từ 1868) ở Vương quốc Xiêm.",
                  "statements": [
                    {
                      "text": "Cải cách ở Xiêm diễn ra trong bối cảnh bị thực dân Anh và Pháp đe dọa xâm lược từ hai phía.",
                      "answer": true,
                      "explanation": "Áp lực ngoại xâm buộc Xiêm phải tự cường."
                    },
                    {
                      "text": "Năm 1892, vua Ra-ma V tiến hành cải cách hành chính theo mô hình hiện đại của phương Tây.",
                      "answer": true,
                      "explanation": "Tổ chức lại các bộ, xóa bỏ cơ cấu quan lại phong kiến lỗi thời."
                    },
                    {
                      "text": "Xiêm đóng cửa tuyệt đối, từ chối mọi hoạt động giao thương với nước ngoài.",
                      "answer": false,
                      "explanation": "Xiêm chủ trương mở cửa buôn bán và ký hiệp ước thương mại với các nước phương Tây."
                    },
                    {
                      "text": "Công cuộc cải cách giúp Xiêm giữ được độc lập và phát triển theo hướng tư bản chủ nghĩa.",
                      "answer": true,
                      "explanation": "Là minh chứng thành công hiếm hoi ở Đông Nam Á."
                    }
                  ]
                },
                {
                  "id": "su11_b5_h_tf4",
                  "context": "Tư liệu: Đánh giá sự khác biệt trong cách ứng phó với thực dân phương Tây giữa Xiêm và các nước láng giềng (như triều Nguyễn ở Việt Nam).",
                  "statements": [
                    {
                      "text": "Triều đình Xiêm chủ động mở cửa, cải cách toàn diện về kinh tế, hành chính và giáo dục.",
                      "answer": true,
                      "explanation": "Thích ứng nhanh với sự thay đổi của thế giới."
                    },
                    {
                      "text": "Triều đình nhà Nguyễn ở Việt Nam nửa cuối thế kỉ XIX bảo thủ, 'bế quan tỏa cảng', bỏ lỡ cơ hội cải cách.",
                      "answer": true,
                      "explanation": "Dẫn tới suy yếu nội lực trước cuộc xâm lược của Pháp."
                    },
                    {
                      "text": "Nhờ ngoại giao mềm dẻo, Xiêm tránh được chiến tranh tàn phá nhưng vẫn phải chịu lệ thuộc phần nào về kinh tế.",
                      "answer": true,
                      "explanation": "Xiêm vẫn phải nhượng bộ một số quyền lợi kinh tế và vùng ảnh hưởng."
                    },
                    {
                      "text": "Cải cách của Xiêm không để lại bất kỳ bài học nào cho các nước Đông Nam Á khác.",
                      "answer": false,
                      "explanation": "Khẳng định vai trò sống còn của cải cách, hiện đại hóa đất nước."
                    }
                  ]
                }
              ],
              "short": []
            },
            "nho": {
              "mc": [
                {
                  "id": "su11_b5_n_mc1",
                  "question": "Sự kiện nào vào năm 1511 đánh dấu bước chân xâm lược quân sự đầu tiên của thực dân phương Tây tại Đông Nam Á?",
                  "options": [
                    "Bồ Đào Nha đánh chiếm thương cảng Ma-lắc-ca",
                    "Tây Ban Nha chiếm Ma-ni-la",
                    "Pháp nổ súng tấn công Đà Nẵng",
                    "Anh chiếm Xin-ga-po"
                  ],
                  "correct": 0,
                  "explanation": "Năm 1511, Bồ Đào Nha chiếm Ma-lắc-ca để kiểm soát tuyến thương mại gia vị."
                },
                {
                  "id": "su11_b5_n_mc2",
                  "question": "Quốc gia phương Tây nào đã lập Công ty Đông Ấn (VOC) vào đầu thế kỉ XVII để độc chiếm thương mại và thống trị In-đô-nê-xi-a?",
                  "options": [
                    "Hà Lan",
                    "Anh",
                    "Pháp",
                    "Bồ Đào Nha"
                  ],
                  "correct": 0,
                  "explanation": "Công ty Đông Ấn Hà Lan (VOC) là công cụ xâm lược và bóc lột chủ yếu ở In-đô-nê-xi-a."
                },
                {
                  "id": "su11_b5_n_mc3",
                  "question": "Vì sao thực dân phương Tây xâm lược Đông Nam Á hải đảo trước Đông Nam Á lục địa?",
                  "options": [
                    "Vì khu vực hải đảo giàu hương liệu quý và dễ tiếp cận bằng đường biển từ sớm",
                    "Vì Đông Nam Á lục địa không có tài nguyên thiên nhiên",
                    "Vì các nước hải đảo tự nguyện xin gia nhập phương Tây",
                    "Vì Đông Nam Á lục địa lúc đó chưa có con người sinh sống"
                  ],
                  "correct": 0,
                  "explanation": "Gia vị (hồ tiêu, đinh hương, nhục đậu khấu) ở quần đảo Gia-va, Ma-lu-cu thu hút thương nhân châu Âu từ TK XVI."
                },
                {
                  "id": "su11_b5_n_mc4",
                  "question": "Quốc gia nhỏ bé ở đảo Ti-mo trở thành thuộc địa lâu dài của Bồ Đào Nha cho tới tận cuối thế kỉ XX là vùng nào?",
                  "options": [
                    "Đông Ti-mo",
                    "Bru-nây",
                    "Xin-ga-po",
                    "Lu-dông"
                  ],
                  "correct": 0,
                  "explanation": "Đông Ti-mo chịu ách cai trị của Bồ Đào Nha suốt nhiều thế kỉ."
                },
                {
                  "id": "su11_b5_n_mc5",
                  "question": "Vào năm 1874, Chính phủ Xiêm đã áp dụng biện pháp nông nghiệp nào để khuyến khích sản xuất?",
                  "options": [
                    "Miễn trừ và giảm thuế nông nghiệp, tạo điều kiện khai khẩn đất mới",
                    "Tịch thu toàn bộ ruộng đất của nông dân",
                    "Cấm xuất khẩu gạo ra nước ngoài",
                    "Áp dụng chế độ lao dịch bắt buộc suốt đời"
                  ],
                  "correct": 0,
                  "explanation": "Biện pháp này giúp sản lượng lúa gạo Xiêm tăng mạnh và phát triển thương mại."
                },
                {
                  "id": "su11_b5_n_mc6",
                  "question": "Năm 1898 đánh dấu sự kiện giáo dục quan trọng nào trong công cuộc cải cách ở Xiêm?",
                  "options": [
                    "Vua Ra-ma V công bố Chương trình giáo dục đầu tiên ở Xiêm",
                    "Đóng cửa tất cả các trường học phương Tây",
                    "Bãi bỏ chữ viết Thái Lan",
                    "Cấm thanh niên Xiêm đi du học châu Âu"
                  ],
                  "correct": 0,
                  "explanation": "Giáo dục hiện đại giúp đào tạo đội ngũ quan chức mới phục vụ cải cách."
                },
                {
                  "id": "su11_b5_n_mc7",
                  "question": "Ở Việt Nam dưới ách cai trị của thực dân Pháp, chính sách 'chia để trị' thể hiện rõ nhất qua hành động nào?",
                  "options": [
                    "Chia Việt Nam thành ba kì (Bắc Kì, Trung Kì, Nam Kì) với ba chế độ cai trị khác nhau",
                    "Thống nhất toàn bộ hệ thống pháp luật trên cả nước",
                    "Cho phép ba miền tự do lập chính phủ riêng độc lập",
                    "Xóa bỏ ranh giới hành chính giữa Việt Nam, Lào và Campuchia"
                  ],
                  "correct": 0,
                  "explanation": "Nam Kì là đất thuộc địa, Bắc Kì nửa bảo hộ, Trung Kì bảo hộ để chia rẽ ý chí thống nhất dân tộc."
                },
                {
                  "id": "su11_b5_n_mc8",
                  "question": "Trong chính sách kinh tế thuộc địa ở In-đô-nê-xi-a, thực dân Hà Lan từng áp đặt chế độ 'Chế độ trồng trọt' (1830) buộc nông dân làm gì?",
                  "options": [
                    "Phải dành một phần đất và thời gian trồng các loại cây xuất khẩu (cà phê, mía, chàm) nộp cho chính quyền",
                    "Được tự do bán nông sản với giá cao trên thị trường quốc tế",
                    "Chỉ trồng lúa nước phục vụ nhu cầu ăn uống trong nước",
                    "Chuyển sang làm công nhân trong các nhà máy đóng tàu"
                  ],
                  "correct": 0,
                  "explanation": "Chế độ này vắt kiệt sức lao động của nông dân Gia-va, gây ra nạn đói nghiêm trọng."
                },
                {
                  "id": "su11_b5_n_mc9",
                  "question": "Thành phố Xin-ga-po trở thành thương cảng chiến lược của thực dân Anh ở Đông Nam Á từ năm nào?",
                  "options": [
                    "Năm 1819 (do Stamford Raffles thiết lập)",
                    "Năm 1511",
                    "Năm 1858",
                    "Năm 1898"
                  ],
                  "correct": 0,
                  "explanation": "Anh nắm giữ Xin-ga-po (1819) và biến nơi đây thành trung tâm trung chuyển hàng hóa hàng đầu."
                },
                {
                  "id": "su11_b5_n_mc10",
                  "question": "Cụm từ 'chính sách ngu dân' của thực dân phương Tây tại thuộc địa có nghĩa là gì?",
                  "options": [
                    "Hạn chế mở trường học, kìm hãm trình độ dân trí và đầu độc bằng rượu cồn, thuốc phiện để dễ cai trị",
                    "Bắt buộc mọi người dân phải học lên trình độ đại học",
                    "Xóa bỏ toàn bộ các lễ hội truyền thống tốt đẹp để thay bằng trường học",
                    "Phát miễn phí sách báo tiến bộ cho công nhân"
                  ],
                  "correct": 0,
                  "explanation": "Kìm hãm dân trí khiến nhân dân khó tiếp cận tư tưởng cách mạng và dễ bị nô dịch."
                },
                {
                  "id": "su11_b5_n_mc11",
                  "question": "Tỉnh/vùng đất nào của Việt Nam bị thực dân Pháp sáp nhập vào Liên bang Đông Dương cùng với Lào và Campuchia năm 1887?",
                  "options": [
                    "Toàn bộ Việt Nam (Bắc Kì, Trung Kì, Nam Kì)",
                    "Chỉ riêng tỉnh Nam Kì",
                    "Chỉ có Lào và Campuchia",
                    "Chỉ riêng đảo Phú Quốc"
                  ],
                  "correct": 0,
                  "explanation": "Liên bang Đông Dương thành lập năm 1887 gồm Việt Nam và Campuchia, đến 1893 thêm Lào."
                },
                {
                  "id": "su11_b5_n_mc12",
                  "question": "Vì sao cả thực dân Anh và thực dân Pháp đều đồng ý giữ Xiêm làm 'vùng đệm' thay vì chia nhau thôn tính hoàn toàn?",
                  "options": [
                    "Để tránh xảy ra đụng độ quân sự trực tiếp giữa hai đế quốc tại biên giới Đông Nam Á",
                    "Vì Xiêm có quân đội mạnh hơn cả Anh và Pháp cộng lại",
                    "Vì đất đai của Xiêm hoàn toàn là sa mạc không có giá trị",
                    "Vì Hội Quốc liên cấm Anh và Pháp xâm lược"
                  ],
                  "correct": 0,
                  "explanation": "Tuyên bố chung Anh – Pháp năm 1896 đảm bảo vùng trung tâm Xiêm là vùng đệm hòa bình giữa hai thế lực."
                },
                {
                  "id": "su11_b5_n_mc13",
                  "question": "Một trong những cải cách xã hội nhân văn nổi bật của vua Ra-ma V ở Xiêm là gì?",
                  "options": [
                    "Từng bước xóa bỏ chế độ nô lệ và lao dịch phong kiến",
                    "Khôi phục lại chế độ chiếm hữu nô lệ cổ đại",
                    "Chia lại đẳng cấp khắc nghiệt hơn trước",
                    "Cấm phụ nữ tham gia hoạt động xã hội"
                  ],
                  "correct": 0,
                  "explanation": "Xóa bỏ chế độ nô lệ giúp giải phóng sức lao động và hiện đại hóa xã hội Xiêm."
                },
                {
                  "id": "su11_b5_n_mc14",
                  "question": "Hệ quả kinh tế lâu dài mà chủ nghĩa thực dân để lại cho các nước Đông Nam Á khi giành lại độc lập là gì?",
                  "options": [
                    "Nền kinh tế nông nghiệp lạc hậu, mất cân đối và phụ thuộc vào tư bản nước ngoài",
                    "Hệ thống công nghiệp nặng đứng đầu thế giới",
                    "Cơ cấu kinh tế tự chủ hoàn toàn, không bị chia cắt",
                    "Tỉ lệ người biết chữ đạt 100% dân số"
                  ],
                  "correct": 0,
                  "explanation": "Các nước Đông Nam Á phải bắt đầu tái thiết từ xuất phát điểm kinh tế thấp và què quặt."
                },
                {
                  "id": "su11_b5_n_mc15",
                  "question": "Trong các cuộc xâm lược vào Đông Nam Á lục địa, thực dân Anh mất hơn 60 năm (1824–1885) qua 3 cuộc chiến tranh mới chiếm được quốc gia nào?",
                  "options": [
                    "Miến Điện (Mi-an-ma)",
                    "Mã Lai",
                    "Việt Nam",
                    "Lào"
                  ],
                  "correct": 0,
                  "explanation": "Nhân dân Miến Điện kháng cự rất quyết liệt buộc Anh trải qua 3 cuộc chiến tranh kéo dài."
                },
                {
                  "id": "su11_b5_n_mc16",
                  "question": "Chữ Quốc ngữ (hoặc ngôn ngữ chính quốc như tiếng Anh, Pháp, Tây Ban Nha) được người phương Tây truyền bá vào Đông Nam Á ban đầu nhằm mục đích gì?",
                  "options": [
                    "Phục vụ hoạt động truyền giáo và đào tạo bộ máy cai trị thuộc địa",
                    "Giúp nhân dân thuộc địa sớm đánh đuổi thực dân",
                    "Thúc đẩy xuất bản báo chí cách mạng",
                    "Xóa bỏ hoàn toàn tiếng nói bản địa ngay lập tức"
                  ],
                  "correct": 0,
                  "explanation": "Tuy ban đầu phục vụ mục đích cai trị, sau này chữ viết mới cũng được trí thức yêu nước tận dụng."
                },
                {
                  "id": "su11_b5_n_mc17",
                  "question": "Quốc gia nào ở Đông Nam Á trở thành thuộc địa bảo hộ của Anh từ cuối thế kỉ XIX (năm 1888)?",
                  "options": [
                    "Bru-nây",
                    "Phi-líp-pin",
                    "Campuchia",
                    "In-đô-nê-xi-a"
                  ],
                  "correct": 0,
                  "explanation": "Bru-nây nằm dưới sự bảo hộ của thực dân Anh cho đến khi giành độc lập năm 1984."
                },
                {
                  "id": "su11_b5_n_mc18",
                  "question": "Biệt danh 'nhà cải cách vĩ đại' trong lịch sử Thái Lan gắn liền với vị vua nào?",
                  "options": [
                    "Vua Ra-ma V (Chu-la-long-kon)",
                    "Vua Ra-ma I",
                    "Vua Tắc-xỉn",
                    "Vua Ra-ma IX"
                  ],
                  "correct": 0,
                  "explanation": "Vua Ra-ma V trị vì từ 1868 đến 1910, đặt nền móng cho nước Thái Lan hiện đại."
                },
                {
                  "id": "su11_b5_n_mc19",
                  "question": "Sự xuất hiện của các đồn điền, hầm mỏ, đường sắt thời thuộc địa ở Đông Nam Á đã làm nảy sinh giai cấp xã hội mới nào?",
                  "options": [
                    "Giai cấp công nhân",
                    "Giai cấp quý tộc phong kiến",
                    "Tăng lữ",
                    "Địa chủ cổ đại"
                  ],
                  "correct": 0,
                  "explanation": "Cùng với tư sản dân tộc và tiểu tư sản trí thức, giai cấp công nhân ra đời và sớm trở thành lực lượng tiên phong."
                },
                {
                  "id": "su11_b5_n_mc20",
                  "question": "Điểm tương đồng giữa cuộc cải cách ở Xiêm (nửa sau TK XIX) và Duy tân Minh Trị ở Nhật Bản (1868) là gì?",
                  "options": [
                    "Đều chủ động mở cửa, cải cách toàn diện theo mô hình phương Tây để giữ vững độc lập dân tộc",
                    "Đều phát triển thành đế quốc phát xít xâm lược châu Á",
                    "Đều thất bại khiến đất nước trở thành thuộc địa",
                    "Đều do giai cấp công nhân lãnh đạo"
                  ],
                  "correct": 0,
                  "explanation": "Cả hai đều là hình mẫu ứng phó linh hoạt trước áp lực thực dân phương Tây."
                },
                {
                  "id": "su11_b5_n_mc21",
                  "question": "Tại sao thực dân Pháp lại chú trọng đầu tư xây dựng hệ thống đường sắt và cảng biển tại Đông Dương?",
                  "options": [
                    "Để phục vụ việc vận chuyển tài nguyên vơ vét được ra cảng và cơ động quân đội đàn áp khởi nghĩa",
                    "Để phát triển ngành du lịch cho nông dân Đông Dương",
                    "Để kết nối miễn phí với nền kinh tế Trung Quốc",
                    "Vì Pháp muốn biến Việt Nam thành trung tâm chế tạo ô tô"
                  ],
                  "correct": 0,
                  "explanation": "Hạ tầng giao thông thời thuộc địa chủ yếu phục vụ mục đích khai thác kinh tế và kiểm soát quân sự."
                },
                {
                  "id": "su11_b5_n_mc22",
                  "question": "Nông dân tại nhiều nước Đông Nam Á bị mất đất thời thuộc địa đã phải chịu hệ quả xã hội nào?",
                  "options": [
                    "Bị bần cùng hóa, phải làm tá điền nộp tô cao hoặc đi làm phu đồn điền, phu mỏ",
                    "Trở thành chủ ngân hàng tại chính quốc",
                    "Được chia lại đất công miễn phí",
                    "Được hưởng bảo hiểm thất nghiệp đầy đủ"
                  ],
                  "correct": 0,
                  "explanation": "Sự bần cùng hóa nông dân là nguồn cơn trực tiếp của các phong trào đấu tranh."
                },
                {
                  "id": "su11_b5_n_mc23",
                  "question": "Ở Phi-líp-pin, tên gọi của quốc gia này xuất phát từ tên của ai?",
                  "options": [
                    "Vua Phi-líp II của Tây Ban Nha",
                    "Tổng thống Mỹ Oa-sinh-tơn",
                    "Vua Ra-ma V của Xiêm",
                    "Nhà thám hiểm Cô-lôm-bô"
                  ],
                  "correct": 0,
                  "explanation": "Nhà thám hiểm Tây Ban Nha đặt tên quần đảo theo tên thái tử (sau là vua) Phi-líp II."
                },
                {
                  "id": "su11_b5_n_mc24",
                  "question": "Ý nghĩa lớn nhất của công cuộc cải cách ở Xiêm đối với lịch sử khu vực Đông Nam Á thế kỉ XIX – đầu thế kỉ XX là gì?",
                  "options": [
                    "Chứng minh con đường cải cách hiện đại hóa có thể giúp một quốc gia châu Á bảo vệ được độc lập",
                    "Chứng minh chỉ có đóng cửa tuyệt đối mới giữ được chủ quyền",
                    "Làm cho toàn bộ Đông Nam Á thoát khỏi thực dân ngay cuối TK XIX",
                    "Xóa bỏ hoàn toàn ảnh hưởng của Anh và Pháp tại châu Á"
                  ],
                  "correct": 0,
                  "explanation": "Cải cách đúng đắn và kịp thời là phương thức hiệu quả ứng phó với làn sóng thực dân."
                }
              ],
              "tf": [
                {
                  "id": "su11_b5_n_tf1",
                  "context": "Tư liệu: Trong quá trình xâm lược Đông Nam Á, các nước thực dân phương Tây có sự cạnh tranh gay gắt nhưng cũng thỏa hiệp phân chia khu vực ảnh hưởng.",
                  "statements": [
                    {
                      "text": "Anh và Hà Lan từng kí Hiệp ước phân chia phạm vi ảnh hưởng ở vùng eo biển Ma-lắc-ca (1824).",
                      "answer": true,
                      "explanation": "Anh kiểm soát bán đảo Mã Lai – Xin-ga-po; Hà Lan kiểm soát In-đô-nê-xi-a."
                    },
                    {
                      "text": "Tây Ban Nha giữ quyền cai trị Phi-líp-pin cho đến tận năm 1945.",
                      "answer": false,
                      "explanation": "Năm 1898, Mỹ đánh bại Tây Ban Nha và chiếm Phi-líp-pin."
                    },
                    {
                      "text": "Pháp hoàn thành việc thiết lập ách thống trị ở Việt Nam, Lào và Campuchia vào cuối thế kỉ XIX.",
                      "answer": true,
                      "explanation": "Việt Nam (1884), Campuchia (1863/1884), Lào (1893)."
                    },
                    {
                      "text": "Vào đầu thế kỉ XX, chỉ còn duy nhất Xiêm giữ được nền độc lập về mặt hình thức và chủ quyền cốt lõi.",
                      "answer": true,
                      "explanation": "Các nước còn lại đều trở thành thuộc địa hoặc nửa thuộc địa."
                    }
                  ]
                },
                {
                  "id": "su11_b5_n_tf2",
                  "context": "Tư liệu: Chính sách cai trị kinh tế của thực dân phương Tây biến các nước Đông Nam Á thành nơi sản xuất hàng hóa xuất khẩu phục vụ chính quốc.",
                  "statements": [
                    {
                      "text": "Các đồn điền cao su, cà phê, hồ tiêu và hầm mỏ được mở rộng ồ ạt.",
                      "answer": true,
                      "explanation": "Phục vụ nguyên liệu cho công nghiệp chính quốc."
                    },
                    {
                      "text": "Một số nước Đông Nam Á (như Việt Nam, Miến Điện, Thái Lan) xuất khẩu gạo rất nhiều nhưng người dân vẫn đói nghèo.",
                      "answer": true,
                      "explanation": "Lợi nhuận rơi vào tay thực dân và địa chủ, nông dân bị bóc lột nặng nề."
                    },
                    {
                      "text": "Thực dân luôn ưu tiên xây dựng ngành công nghiệp chế tạo máy móc hiện đại ở thuộc địa.",
                      "answer": false,
                      "explanation": "Chính quốc kìm hãm công nghiệp nặng ở thuộc địa để tránh cạnh tranh."
                    },
                    {
                      "text": "Chế độ thuế khóa nặng nề (thuế thân, thuế ruộng, thuế muối...) đè nặng lên vai người dân.",
                      "answer": true,
                      "explanation": "Là nguồn thu lớn của ngân sách thuộc địa."
                    }
                  ]
                },
                {
                  "id": "su11_b5_n_tf3",
                  "context": "Tư liệu: Đầu thế kỉ XX, Chính phủ Xiêm tiến hành cải cách toàn diện dưới thời vua Ra-ma V và thi hành chính sách ngoại giao linh hoạt.",
                  "statements": [
                    {
                      "text": "Năm 1874, Xiêm miễn giảm thuế nông nghiệp để khuyến khích khai khẩn đất hoang.",
                      "answer": true,
                      "explanation": "Thúc đẩy sản xuất nông nghiệp và xuất khẩu."
                    },
                    {
                      "text": "Về ngoại giao, Xiêm chủ động dựa vào mâu thuẫn giữa Anh và Pháp để giữ thế cân bằng.",
                      "answer": true,
                      "explanation": "Chính sách ngoại giao mềm dẻo rất khôn khéo."
                    },
                    {
                      "text": "Xiêm không chấp nhận ký bất kỳ hiệp ước nào với các nước phương Tây.",
                      "answer": false,
                      "explanation": "Xiêm đã ký nhiều hiệp ước thương mại và phân định biên giới với Anh, Pháp."
                    },
                    {
                      "text": "Cải cách hành chính năm 1892 ở Xiêm mô phỏng theo tổ chức nhà nước hiện đại phương Tây.",
                      "answer": true,
                      "explanation": "Giúp bộ máy nhà nước vận hành hiệu quả hơn."
                    }
                  ]
                },
                {
                  "id": "su11_b5_n_tf4",
                  "context": "Tư liệu: Hậu quả của chính sách 'chia để trị' mà chủ nghĩa thực dân để lại cho các nước Đông Nam Á.",
                  "statements": [
                    {
                      "text": "Gây ra sự chia rẽ sâu sắc giữa các cộng đồng dân cư, sắc tộc và tôn giáo.",
                      "answer": true,
                      "explanation": "Ví dụ giữa người Miến và các dân tộc thiểu số ở Mi-an-ma, hay giữa các vùng ở Đông Dương."
                    },
                    {
                      "text": "Tạo ra những vấn đề tranh chấp biên giới và xung đột sắc tộc kéo dài ngay cả sau khi giành độc lập.",
                      "answer": true,
                      "explanation": "Nhiều nước phải mất hàng thập kỉ giải quyết hậu quả này."
                    },
                    {
                      "text": "Chính sách 'chia để trị' giúp tăng cường sự đoàn kết thống nhất quốc gia ở thuộc địa.",
                      "answer": false,
                      "explanation": "Mục tiêu của nó hoàn toàn ngược lại: chia rẽ để dễ cai trị."
                    },
                    {
                      "text": "Chính sách nô dịch văn hóa làm mai một nhiều giá trị văn hóa truyền thống bản địa.",
                      "answer": true,
                      "explanation": "Áp đặt lối sống thực dân lên tầng lớp trên."
                    }
                  ]
                },
                {
                  "id": "su11_b5_n_tf5",
                  "context": "Tư liệu: Về sự chuyển biến cơ cấu xã hội ở Đông Nam Á dưới tác động của chính sách khai thác thuộc địa.",
                  "statements": [
                    {
                      "text": "Giai cấp công nhân ra đời gắn liền với các hầm mỏ, đồn điền, nhà máy của tư bản thực dân.",
                      "answer": true,
                      "explanation": "Là lực lượng xã hội mới có tinh thần cách mạng triệt để."
                    },
                    {
                      "text": "Tầng lớp tiểu tư sản trí thức thành thị tiếp thu các luồng tư tưởng mới từ bên ngoài.",
                      "answer": true,
                      "explanation": "Đóng vai trò quan trọng truyền bá tư tưởng yêu nước dân chủ."
                    },
                    {
                      "text": "Giai cấp địa chủ phong kiến bản địa bị xóa bỏ hoàn toàn 100% ở tất cả các thuộc địa.",
                      "answer": false,
                      "explanation": "Thực dân thường duy trì và câu kết với một bộ phận địa chủ phong kiến làm chỗ dựa."
                    },
                    {
                      "text": "Mâu thuẫn dân tộc giữa nhân dân các nước Đông Nam Á với thực dân xâm lược ngày càng gay gắt.",
                      "answer": true,
                      "explanation": "Thúc đẩy các phong trào giải phóng dân tộc bùng nổ."
                    }
                  ]
                },
                {
                  "id": "su11_b5_n_tf6",
                  "context": "Tư liệu: So sánh chính sách cải cách của vua Ra-ma V (Xiêm) với các đề nghị cải cách ở Việt Nam nửa cuối thế kỉ XIX (như Nguyễn Trường Tộ).",
                  "statements": [
                    {
                      "text": "Ở Xiêm, nhà vua trực tiếp đứng đầu ủng hộ và triển khai quyết liệt công cuộc cải cách.",
                      "answer": true,
                      "explanation": "Sự đồng lòng từ người đứng đầu tạo sức mạnh thực thi."
                    },
                    {
                      "text": "Ở Việt Nam, các bản điều trần cải cách của Nguyễn Trường Tộ được triều đình Tự Đức thực hiện triệt để.",
                      "answer": false,
                      "explanation": "Triều đình nhà Nguyễn bảo thủ đã khước từ hầu hết các đề nghị cải cách."
                    },
                    {
                      "text": "Cả hai trường hợp đều cho thấy yêu cầu cấp thiết phải đổi mới đất nước trước nguy cơ ngoại xâm.",
                      "answer": true,
                      "explanation": "Cơ hội lịch sử chỉ dành cho bên biết nắm bắt."
                    },
                    {
                      "text": "Kết quả trái ngược giữa Xiêm và Việt Nam cuối thế kỉ XIX bắt nguồn phần lớn từ thái độ ứng xử trước cải cách.",
                      "answer": true,
                      "explanation": "Xiêm giữ được độc lập, Việt Nam rơi vào tay thực dân Pháp."
                    }
                  ]
                },
                {
                  "id": "su11_b5_n_tf7",
                  "context": "Tư liệu: Vai trò của vị trí địa lí đối với lịch sử Đông Nam Á thời cận đại.",
                  "statements": [
                    {
                      "text": "Đông Nam Á nằm trên tuyến đường biển nối liền Ấn Độ Dương và Thái Bình Dương.",
                      "answer": true,
                      "explanation": "Là ngã tư hàng hải cực kỳ quan trọng."
                    },
                    {
                      "text": "Tài nguyên phong phú như cao su, thiếc, dầu mỏ, lúa gạo thu hút mạnh mẽ các nước đế quốc.",
                      "answer": true,
                      "explanation": "Đáp ứng nhu cầu công nghiệp hóa ở phương Tây."
                    },
                    {
                      "text": "Do cách xa châu Âu nên Đông Nam Á không bao giờ bị các nước đế quốc chú ý.",
                      "answer": false,
                      "explanation": "Ngược lại, Đông Nam Á là mục tiêu tranh giành hàng đầu từ TK XVI."
                    },
                    {
                      "text": "Hệ thống thuộc địa của Mỹ ở Đông Nam Á rộng lớn hơn cả Anh và Pháp cộng lại.",
                      "answer": false,
                      "explanation": "Mỹ chỉ chiếm Phi-líp-pin; Anh, Pháp và Hà Lan chiếm phần lớn khu vực."
                    }
                  ]
                },
                {
                  "id": "su11_b5_n_tf8",
                  "context": "Tư liệu: Đánh giá toàn diện tác động của chủ nghĩa thực dân phương Tây ở Đông Nam Á.",
                  "statements": [
                    {
                      "text": "Sự xâm nhập của thực dân mang tính chất cướp bóc, áp bức và kìm hãm sự phát triển tự chủ của khu vực.",
                      "answer": true,
                      "explanation": "Đây là bản chất chủ yếu của chủ nghĩa thực dân."
                    },
                    {
                      "text": "Một số cơ sở hạ tầng (đường sắt, cảng biển, đô thị) được xây dựng chủ yếu để phục vụ khai thác thuộc địa.",
                      "answer": true,
                      "explanation": "Không nhằm mục đích phát triển kinh tế độc lập cho dân bản xứ."
                    },
                    {
                      "text": "Thực dân phương Tây đã tự nguyện trao trả độc lập ngay khi người dân yêu cầu vào đầu thế kỉ XX.",
                      "answer": false,
                      "explanation": "Nhân dân Đông Nam Á phải đấu tranh gian khổ suốt nhiều thập kỉ mới giành được độc lập."
                    },
                    {
                      "text": "Ách cai trị thực dân đã vô tình làm nảy sinh những giai cấp và xu hướng tư tưởng mới thúc đẩy cách mạng giải phóng.",
                      "answer": true,
                      "explanation": "Công nhân, trí thức mới trở thành lực lượng nòng cốt giành độc lập."
                    }
                  ]
                }
              ],
              "short": []
            }
          }
        },
        {
          "id": "bai6",
          "title": "Bài 6: Hành trình đi đến độc lập dân tộc ở Đông Nam Á",
          "summaryHtml": "\n        <h3 class=\"font-bold text-slate-900\">1. Phong trào đấu tranh chống thực dân xâm lược</h3>\n        <ul class=\"list-disc pl-5 space-y-1\">\n          <li><b>Đông Nam Á hải đảo:</b> Bùng nổ từ sớm: In-đô-nê-xi-a chống Hà Lan (nổi bật là khởi nghĩa Đi-pô-nê-gô-rô 1825–1830); Phi-líp-pin chống Tây Ban Nha từ 1521 (khởi nghĩa Đa-ga-hô kéo dài nhất 1744–1829).</li>\n          <li><b>Đông Nam Á lục địa:</b> Miến Điện kháng chiến khiến Anh mất hơn 60 năm (1824–1885) qua 3 cuộc chiến tranh; Việt Nam làm thất bại kế hoạch \"đánh nhanh thắng nhanh\" của Pháp (1858) và kháng chiến suốt 26 năm (1858–1884); Campuchia (Pu-côm-bô, Si-vô-tha) và Lào cũng nổi dậy mạnh mẽ.</li>\n        </ul>\n        <h3 class=\"font-bold text-slate-900 mt-3\">2. Các giai đoạn đấu tranh giành độc lập dân tộc</h3>\n        <ul class=\"list-disc pl-5 space-y-1\">\n          <li><b>Cuối TK XIX – 1920:</b> Chuyển từ đấu tranh chống xâm lược (ý thức hệ phong kiến) sang giành độc lập dân tộc (xu hướng tư sản).</li>\n          <li><b>1920 – 1945:</b> Giai cấp vô sản bước lên vũ đài chính trị; Đảng Cộng sản ra đời ở In-đô-nê-xi-a (1920), Việt Nam (1930)... mở ra xu hướng vô sản. Năm 1945, chớp thời cơ Nhật đầu hàng, In-đô-nê-xi-a, Việt Nam, Lào tuyên bố độc lập.</li>\n          <li><b>1945 – 1975:</b> Cao trào 1945–1954 và hoàn thành giành độc lập 1954–1975 (chống thực dân quay lại và đế quốc Mỹ).</li>\n        </ul>\n        <h3 class=\"font-bold text-slate-900 mt-3\">3. Thời kì tái thiết và phát triển</h3>\n        <p>Từ thập kỉ 50, nhiều nước (In-đô-nê-xi-a, Ma-lai-xi-a, Phi-líp-pin, Xin-ga-po) đẩy mạnh công nghiệp hóa; thành lập <b>ASEAN</b> (8/8/1967) và mở rộng thành 10 nước thành viên (Việt Nam gia nhập 28/7/1995), đưa Đông Nam Á thành khu vực tăng trưởng năng động.</p>\n    ",
          "levels": {
            "hieu": {
              "mc": [
                {
                  "id": "su11_b6_h_mc1",
                  "question": "Ở Đông Nam Á hải đảo, cuộc khởi nghĩa của hoàng tử Đi-pô-nê-gô-rô (1825–1830) diễn ra nhằm chống lại thực dân nào?",
                  "options": [
                    "Thực dân Hà Lan ở In-đô-nê-xi-a",
                    "Thực dân Tây Ban Nha ở Phi-líp-pin",
                    "Thực dân Pháp ở Việt Nam",
                    "Thực dân Anh ở Miến Điện"
                  ],
                  "correct": 0,
                  "explanation": "Đi-pô-nê-gô-rô là anh hùng dân tộc In-đô-nê-xi-a lãnh đạo nhân dân Gia-va chống Hà Lan."
                },
                {
                  "id": "su11_b6_h_mc2",
                  "question": "Cuộc đấu tranh chống thực dân xâm lược ở Miến Điện đã gây cho thực dân Anh khó khăn như thế nào?",
                  "options": [
                    "Anh phải trải qua 3 cuộc chiến tranh kéo dài hơn 60 năm (1824–1885) mới chiếm được Miến Điện",
                    "Anh dễ dàng chiếm Miến Điện chỉ trong 1 tuần",
                    "Anh bị Miến Điện đánh đuổi hoàn toàn không chiếm được",
                    "Anh phải nhượng lại Miến Điện cho Pháp"
                  ],
                  "correct": 0,
                  "explanation": "Phong trào chiến tranh du kích ở Miến Điện tiếp tục kéo dài hơn 10 năm sau khi Anh hoàn thành xâm lược."
                },
                {
                  "id": "su11_b6_h_mc3",
                  "question": "Trong giai đoạn 1920–1945, nét mới nổi bật nhất trong phong trào giải phóng dân tộc ở Đông Nam Á là gì?",
                  "options": [
                    "Giai cấp vô sản bước lên vũ đài chính trị và các Đảng Cộng sản lần lượt ra đời",
                    "Phong trào chỉ còn diễn ra dưới ngọn cờ phong kiến",
                    "Các nước Đông Nam Á hoàn toàn ngừng đấu tranh",
                    "Thực dân phương Tây tự động rút quân về nước"
                  ],
                  "correct": 0,
                  "explanation": "Đảng Cộng sản In-đô-nê-xi-a (1920), Đảng Cộng sản Việt Nam (1930) ra đời mở ra khuynh hướng vô sản."
                },
                {
                  "id": "su11_b6_h_mc4",
                  "question": "Chớp thời cơ Nhật Bản đầu hàng Đồng minh vào tháng 8/1945, ba quốc gia Đông Nam Á nào đã sớm tuyên bố độc lập?",
                  "options": [
                    "In-đô-nê-xi-a, Việt Nam và Lào",
                    "Thái Lan, Xin-ga-po và Bru-nây",
                    "Mi-an-ma, Ma-lai-xi-a và Phi-líp-pin",
                    "Campuchia, Đông Ti-mo và Bru-nây"
                  ],
                  "correct": 0,
                  "explanation": "In-đô-nê-xi-a (17/8/1945), Việt Nam (2/9/1945) và Lào (12/10/1945) tuyên bố độc lập."
                },
                {
                  "id": "su11_b6_h_mc5",
                  "question": "Giai đoạn 1945–1975 trong hành trình đi đến độc lập của Đông Nam Á mang ý nghĩa lịch sử gì?",
                  "options": [
                    "Các nước Đông Nam Á lần lượt hoàn thành cuộc đấu tranh giành độc lập dân tộc",
                    "Các nước Đông Nam Á bắt đầu bị thực dân phương Tây xâm lược",
                    "Hệ thống thuộc địa của Tây Ban Nha mới được thiết lập",
                    "Toàn bộ khu vực sáp nhập vào Liên bang Đông Dương"
                  ],
                  "correct": 0,
                  "explanation": "Từ 1945–1954 và 1954–1975, các nước lần lượt đánh bại âm mưu tái chiếm thuộc địa."
                },
                {
                  "id": "su11_b6_h_mc6",
                  "question": "Quá trình tái thiết kinh tế ở các nước In-đô-nê-xi-a, Ma-lai-xi-a, Phi-líp-pin, Xin-ga-po từ những năm 50 thế kỉ XX được tiến hành qua chiến lược nào?",
                  "options": [
                    "Chiến lược công nghiệp hóa (thay thế nhập khẩu rồi hướng về xuất khẩu)",
                    "Chiến lược đóng cửa tự cung tự cấp",
                    "Chiến lược quay lại nông nghiệp phong kiến",
                    "Chiến lược kinh tế bao cấp toàn phần"
                  ],
                  "correct": 0,
                  "explanation": "Các nước ASEAN-5 đẩy mạnh công nghiệp hóa từ sớm và đạt tốc độ tăng trưởng cao."
                },
                {
                  "id": "su11_b6_h_mc7",
                  "question": "Hiệp hội các quốc gia Đông Nam Á (ASEAN) được thành lập vào ngày tháng năm nào với 5 nước sáng lập đầu tiên?",
                  "options": [
                    "Ngày 8/8/1967",
                    "Ngày 28/7/1995",
                    "Ngày 2/9/1945",
                    "Ngày 30/4/1975"
                  ],
                  "correct": 0,
                  "explanation": "Ngày 8/8/1967 tại Băng Cốc (Thái Lan), 5 nước In-đô-nê-xi-a, Ma-lai-xi-a, Phi-líp-pin, Xin-ga-po và Thái Lan lập ASEAN."
                },
                {
                  "id": "su11_b6_h_mc8",
                  "question": "Việt Nam chính thức trở thành thành viên thứ 7 của Hiệp hội các quốc gia Đông Nam Á (ASEAN) vào ngày nào?",
                  "options": [
                    "Ngày 28/7/1995",
                    "Ngày 8/8/1967",
                    "Ngày 7/1/1984",
                    "Ngày 23/7/1997"
                  ],
                  "correct": 0,
                  "explanation": "Việt Nam gia nhập ASEAN ngày 28/7/1995, mở đường cho quá trình mở rộng ASEAN-10."
                },
                {
                  "id": "su11_b6_h_mc9",
                  "question": "Vì sao các phong trào chống thực dân xâm lược ở Đông Nam Á cuối thế kỉ XIX đều lần lượt thất bại?",
                  "options": [
                    "Mang tính tự phát, lẻ tẻ, thiếu đường lối đúng đắn và sự liên kết toàn khu vực",
                    "Nhân dân Đông Nam Á không muốn chiến đấu",
                    "Các nước Đông Nam Á có vũ khí hiện đại hơn phương Tây nhưng không dùng",
                    "Do sự phản đối của Liên hợp quốc"
                  ],
                  "correct": 0,
                  "explanation": "Dù anh dũng nhưng các phong trào theo ngọn cờ phong kiến còn rời rạc và chênh lệch lực lượng."
                },
                {
                  "id": "su11_b6_h_mc10",
                  "question": "Ở Phi-líp-pin, cuộc khởi nghĩa kéo dài nhất chống thực dân Tây Ban Nha (1744–1829) là cuộc khởi nghĩa nào?",
                  "options": [
                    "Khởi nghĩa của Đa-ga-hô ở Bô-hô",
                    "Khởi nghĩa Đi-pô-nê-gô-rô",
                    "Khởi nghĩa Pu-côm-bô",
                    "Khởi nghĩa Cần Vương"
                  ],
                  "correct": 0,
                  "explanation": "Khởi nghĩa Đa-ga-hô kéo dài suốt 85 năm ở đảo Bô-hô."
                },
                {
                  "id": "su11_b6_h_mc11",
                  "question": "Tại Việt Nam, cuộc kháng chiến chống thực dân Pháp từ 1858 đến 1884 có kết quả bước đầu nào đáng chú ý?",
                  "options": [
                    "Làm thất bại kế hoạch 'đánh nhanh, thắng nhanh' của Pháp, buộc Pháp mất 26 năm mới bình định được",
                    "Đuổi sạch quân Pháp về nước ngay năm 1859",
                    "Giữ vững hoàn toàn độc lập cho cả nước đến năm 1945",
                    "Không có bất kỳ trận đánh nào diễn ra ở Nam Kì"
                  ],
                  "correct": 0,
                  "explanation": "Nhân dân ta chiến đấu kiên cường suốt 26 năm làm tiêu hao lớn lực lượng Pháp."
                },
                {
                  "id": "su11_b6_h_mc12",
                  "question": "Nguyên tắc hoạt động cơ bản của tổ chức ASEAN là gì?",
                  "options": [
                    "Tôn trọng chủ quyền, không can thiệp vào công việc nội bộ của nhau và giải quyết tranh chấp bằng biện pháp hòa bình",
                    "Thành lập một quân đội chung can thiệp vào nội bộ mọi nước",
                    "Áp đặt một thể chế chính trị duy nhất cho các thành viên",
                    "Chỉ hợp tác về quân sự, không hợp tác kinh tế"
                  ],
                  "correct": 0,
                  "explanation": "ASEAN hợp tác trên tinh thần đồng thuận, tôn trọng độc lập và hòa bình."
                }
              ],
              "tf": [
                {
                  "id": "su11_b6_h_tf1",
                  "context": "Tư liệu: Cuộc đấu tranh giành độc lập dân tộc ở Đông Nam Á trải qua ba giai đoạn chính: cuối TK XIX–1920, 1920–1945 và 1945–1975.",
                  "statements": [
                    {
                      "text": "Giai đoạn cuối TK XIX–1920 đánh dấu sự chuyển tiếp từ đấu tranh tự vệ sang giành độc lập theo xu hướng mới.",
                      "answer": true,
                      "explanation": "Xu hướng tư sản dần thay thế ý thức hệ phong kiến."
                    },
                    {
                      "text": "Giai đoạn 1920–1945 xuất hiện khuynh hướng vô sản với sự ra đời của các Đảng Cộng sản.",
                      "answer": true,
                      "explanation": "Đảng Cộng sản In-đô-nê-xi-a (1920), Việt Nam (1930)... ra đời."
                    },
                    {
                      "text": "Năm 1945, không có quốc gia Đông Nam Á nào tuyên bố giành được độc lập.",
                      "answer": false,
                      "explanation": "In-đô-nê-xi-a, Việt Nam và Lào đều tuyên bố độc lập năm 1945."
                    },
                    {
                      "text": "Đến năm 1975, thắng lợi ở Việt Nam, Lào và Campuchia góp phần hoàn thành cuộc đấu tranh giải phóng dân tộc.",
                      "answer": true,
                      "explanation": "Mở ra kỷ nguyên độc lập và hợp tác khu vực."
                    }
                  ]
                },
                {
                  "id": "su11_b6_h_tf2",
                  "context": "Tư liệu: Phong trào đấu tranh chống thực dân xâm lược ở Đông Nam Á hải đảo (In-đô-nê-xi-a, Phi-líp-pin).",
                  "statements": [
                    {
                      "text": "Phong trào chống thực dân ở hải đảo bùng nổ sớm ngay từ thế kỉ XVI.",
                      "answer": true,
                      "explanation": "Phi-líp-pin chống Tây Ban Nha từ 1521; In-đô-nê-xi-a chống Hà Lan từ TK XVI–XIX."
                    },
                    {
                      "text": "Cuộc khởi nghĩa của hoàng tử Đi-pô-nê-gô-rô đã giành thắng lợi hoàn toàn, đuổi hết quân Hà Lan năm 1830.",
                      "answer": false,
                      "explanation": "Khởi nghĩa thất bại nhưng gây tổn thất lớn cho Hà Lan và cổ vũ tinh thần dân tộc."
                    },
                    {
                      "text": "Các cuộc đấu tranh ở Phi-líp-pin kéo dài hơn 3 thế kỉ chống lại sự cai trị của Tây Ban Nha.",
                      "answer": true,
                      "explanation": "Tiêu biểu là khởi nghĩa Đa-ga-hô (1744–1829)."
                    },
                    {
                      "text": "Phong trào chống xâm lược thời kì này đã thể hiện ý chí bất khuất của nhân dân bản địa.",
                      "answer": true,
                      "explanation": "Đặt nền móng tinh thần cho các thế hệ sau."
                    }
                  ]
                },
                {
                  "id": "su11_b6_h_tf3",
                  "context": "Tư liệu: Ảnh hưởng tiêu cực của chế độ thực dân đối với các nước Đông Nam Á khi bước vào thời kì tái thiết.",
                  "statements": [
                    {
                      "text": "Phần lớn các nước bước vào tái thiết với xuất phát điểm là nền kinh tế nông nghiệp lạc hậu.",
                      "answer": true,
                      "explanation": "Hậu quả của nhiều thập kỉ bị vơ vét và kìm hãm."
                    },
                    {
                      "text": "Một số nước được gọi là 'vựa lúa' của thế giới nhưng người dân vẫn từng rơi vào tình trạng thiếu đói.",
                      "answer": true,
                      "explanation": "Do chính sách thu mua, xuất khẩu và thuế khóa của thực dân."
                    },
                    {
                      "text": "Chính sách 'chia để trị' của thực dân không để lại bất cứ xung đột sắc tộc hay tôn giáo nào.",
                      "answer": false,
                      "explanation": "Để lại nhiều mâu thuẫn phức tạp giữa các cộng đồng dân cư."
                    },
                    {
                      "text": "Nhờ vượt qua hậu quả thực dân bằng chính sách linh hoạt, nhiều nước Đông Nam Á đã đạt tăng trưởng cao.",
                      "answer": true,
                      "explanation": "Như Xin-ga-po, Ma-lai-xi-a, Thái Lan, Việt Nam..."
                    }
                  ]
                },
                {
                  "id": "su11_b6_h_tf4",
                  "context": "Tư liệu: Quá trình hình thành và phát triển của Hiệp hội các quốc gia Đông Nam Á (ASEAN).",
                  "statements": [
                    {
                      "text": "ASEAN được thành lập năm 1967 với 5 quốc gia sáng lập ban đầu.",
                      "answer": true,
                      "explanation": "In-đô-nê-xi-a, Ma-lai-xi-a, Phi-líp-pin, Xin-ga-po, Thái Lan."
                    },
                    {
                      "text": "Việt Nam là quốc gia gia nhập ASEAN đầu tiên trong số 3 nước Đông Dương.",
                      "answer": true,
                      "explanation": "Việt Nam gia nhập năm 1995; Lào năm 1997; Campuchia năm 1999."
                    },
                    {
                      "text": "Mục tiêu của ASEAN là phát triển kinh tế, văn hóa và duy trì hòa bình, ổn định khu vực.",
                      "answer": true,
                      "explanation": "Đưa Đông Nam Á từ đối đầu sang đối thoại và hợp tác."
                    },
                    {
                      "text": "ASEAN hiện nay là một liên minh quân sự khép kín chống lại các nước ngoài khu vực.",
                      "answer": false,
                      "explanation": "ASEAN là tổ chức hợp tác khu vực toàn diện, mở rộng đối thoại quốc tế."
                    }
                  ]
                }
              ],
              "short": []
            },
            "nho": {
              "mc": [
                {
                  "id": "su11_b6_n_mc1",
                  "question": "Nhân vật lịch sử nào ở Phi-líp-pin đã lãnh đạo nhân dân đảo Mác-tan đánh bại và tiêu diệt nhà thám hiểm Ma-gien-lăng năm 1521?",
                  "options": [
                    "Tù trưởng La-pu La-pu",
                    "Đa-ga-hô",
                    "Hô-xê Ri-dan",
                    "A-gi-nan-đô"
                  ],
                  "correct": 0,
                  "explanation": "Trận Mác-tan (1521) là biểu tượng kháng chiến chống xâm lược đầu tiên của nhân dân Phi-líp-pin."
                },
                {
                  "id": "su11_b6_n_mc2",
                  "question": "Nhà trí thức yêu nước nổi tiếng ở Phi-líp-pin cuối thế kỉ XIX, tác giả tiểu thuyết 'Đừng động vào tôi' thức tỉnh lòng yêu nước là ai?",
                  "options": [
                    "Hô-xê Ri-dan",
                    "Đi-pô-nê-gô-rô",
                    "Xu-các-nô",
                    "A-ung San"
                  ],
                  "correct": 0,
                  "explanation": "Hô-xê Ri-dan đấu tranh theo khuynh hướng cải cách ôn hòa và bị Tây Ban Nha xử tử năm 1896."
                },
                {
                  "id": "su11_b6_n_mc3",
                  "question": "Cuộc khởi nghĩa nào ở Campuchia (1866–1867) thể hiện tinh thần đoàn kết chiến đấu giữa nhân dân Campuchia và Việt Nam chống thực dân Pháp?",
                  "options": [
                    "Khởi nghĩa của Pu-côm-bô",
                    "Khởi nghĩa của A-cha Xoa",
                    "Khởi nghĩa của Hoàng thân Si-vô-tha",
                    "Khởi nghĩa của Pha Ca Đuốc"
                  ],
                  "correct": 0,
                  "explanation": "Nghĩa quân Pu-côm-bô phối hợp chặt chẽ với nghĩa quân Trương Quyền ở vùng biên giới Việt Nam – Campuchia."
                },
                {
                  "id": "su11_b6_n_mc4",
                  "question": "Tại Việt Nam, cuộc khởi nghĩa vũ trang tiêu biểu cuối thế kỉ XIX (1885–1896) diễn ra theo lời kêu gọi của vua Hàm Nghi là phong trào nào?",
                  "options": [
                    "Phong trào Cần Vương",
                    "Phong trào Đông Du",
                    "Khởi nghĩa Yên Thế",
                    "Phong trào Duy Tân"
                  ],
                  "correct": 0,
                  "explanation": "Chiếu Cần Vương (1885) quy tụ nhiều cuộc khởi nghĩa lớn như Ba Đình, Bãi Sậy, Hương Khê."
                },
                {
                  "id": "su11_b6_n_mc5",
                  "question": "Đảng chính trị theo khuynh hướng tư sản tiêu biểu thành lập năm 1927 ở In-đô-nê-xi-a do Xu-các-nô lãnh đạo là gì?",
                  "options": [
                    "Đảng Dân tộc In-đô-nê-xi-a (PNI)",
                    "Đảng Cộng sản In-đô-nê-xi-a",
                    "Hội Liên hiệp Hồi giáo",
                    "Việt Nam Quốc dân Đảng"
                  ],
                  "correct": 0,
                  "explanation": "Đảng Dân tộc In-đô-nê-xi-a đấu tranh mạnh mẽ đòi độc lập cho dân tộc In-đô-nê-xi-a."
                },
                {
                  "id": "su11_b6_n_mc6",
                  "question": "Quốc gia Đông Nam Á nào có Đảng Cộng sản thành lập sớm nhất khu vực vào năm 1920?",
                  "options": [
                    "In-đô-nê-xi-a",
                    "Việt Nam",
                    "Ma-lai-xi-a",
                    "Thái Lan"
                  ],
                  "correct": 0,
                  "explanation": "Đảng Cộng sản In-đô-nê-xi-a (PKI) ra đời tháng 5/1920."
                },
                {
                  "id": "su11_b6_n_mc7",
                  "question": "Trong Chiến tranh thế giới thứ hai (1940–1945), hầu hết các nước Đông Nam Á bị thế lực phát xít nào chiếm đóng?",
                  "options": [
                    "Phát xít Nhật Bản",
                    "Phát xít Đức",
                    "Phát xít Ý",
                    "Thực dân Bồ Đào Nha"
                  ],
                  "correct": 0,
                  "explanation": "Quân phiệt Nhật tràn vào Đông Nam Á với chiêu bài 'Đại Đông Á' nhưng thực chất là vơ vét, bóc lột tàn bạo."
                },
                {
                  "id": "su11_b6_n_mc8",
                  "question": "Sự kiện Nhật Bản đầu hàng Đồng minh không điều kiện vào giữa tháng 8/1945 đã tạo ra điều kiện gì cho Đông Nam Á?",
                  "options": [
                    "Tạo thời cơ lịch sử thuận lợi để nhân dân nhiều nước vùng lên giành chính quyền, tuyên bố độc lập",
                    "Làm cho thực dân Pháp quay lại nắm quyền ngay lập tức không gặp kháng cự",
                    "Đưa toàn bộ Đông Nam Á trở thành thuộc địa của Mỹ",
                    "Chấm dứt hoàn toàn sự tồn tại của tổ chức ASEAN"
                  ],
                  "correct": 0,
                  "explanation": "Khoảng trống quyền lực khi Nhật đầu hàng là thời cơ ngàn năm có một."
                },
                {
                  "id": "su11_b6_n_mc9",
                  "question": "Vào tháng 7/1946, quốc gia nào ở Đông Nam Á được Mỹ trao trả độc lập theo lộ trình trước đó?",
                  "options": [
                    "Phi-líp-pin",
                    "Mi-an-ma",
                    "Ma-lai-xi-a",
                    "Xin-ga-po"
                  ],
                  "correct": 0,
                  "explanation": "Ngày 4/7/1946, Cộng hòa Phi-líp-pin chính thức tuyên bố độc lập."
                },
                {
                  "id": "su11_b6_n_mc10",
                  "question": "Tháng 1/1948, quốc gia nào giành được độc lập từ thực dân Anh thông qua đấu tranh chính trị kết hợp vũ trang do A-ung San khởi xướng?",
                  "options": [
                    "Miến Điện (Mi-an-ma)",
                    "Bru-nây",
                    "In-đô-nê-xi-a",
                    "Việt Nam"
                  ],
                  "correct": 0,
                  "explanation": "Miến Điện tuyên bố độc lập ngày 4/1/1948."
                },
                {
                  "id": "su11_b6_n_mc11",
                  "question": "Chiến thắng lịch sử nào của quân dân Việt Nam năm 1954 đã giáng đòn quyết định đánh bại hoàn toàn thực dân Pháp ở Đông Dương?",
                  "options": [
                    "Chiến thắng Điện Biên Phủ (7/5/1954)",
                    "Chiến thắng Việt Bắc (1947)",
                    "Chiến dịch Hồ Chí Minh (1975)",
                    "Trận Bạch Đằng (1288)"
                  ],
                  "correct": 0,
                  "explanation": "Chiến thắng Điện Biên Phủ buộc Pháp ký Hiệp định Giơ-ne-vơ 1954, cổ vũ mạnh mẽ phong trào giải phóng thuộc địa toàn cầu."
                },
                {
                  "id": "su11_b6_n_mc12",
                  "question": "Quốc gia nào tách khỏi Liên bang Ma-lai-xi-a để trở thành nước cộng hòa độc lập vào năm 1965?",
                  "options": [
                    "Xin-ga-po",
                    "Bru-nây",
                    "Đông Ti-mo",
                    "Phi-líp-pin"
                  ],
                  "correct": 0,
                  "explanation": "Ngày 9/8/1965, Xin-ga-po chính thức tách ra và trở thành quốc gia độc lập."
                },
                {
                  "id": "su11_b6_n_mc13",
                  "question": "Quốc gia nào giành độc lập muộn nhất trong số các nước Đông Nam Á hiện nay (chính thức năm 2002)?",
                  "options": [
                    "Đông Ti-mo (Ti-mo Le-xte)",
                    "Bru-nây",
                    "Lào",
                    "Campuchia"
                  ],
                  "correct": 0,
                  "explanation": "Đông Ti-mo chính thức trở thành quốc gia độc lập vào ngày 20/5/2002."
                },
                {
                  "id": "su11_b6_n_mc14",
                  "question": "Bru-nây chính thức tuyên bố độc lập thoát khỏi sự bảo hộ của thực dân Anh vào năm nào?",
                  "options": [
                    "Năm 1984",
                    "Năm 1967",
                    "Năm 1995",
                    "Năm 1975"
                  ],
                  "correct": 0,
                  "explanation": "Bru-nây độc lập ngày 1/1/1984 và gia nhập ASEAN ngay ngày 7/1/1984."
                },
                {
                  "id": "su11_b6_n_mc15",
                  "question": "Ba nước Campuchia, Lào và Mi-an-ma gia nhập ASEAN vào những năm nào?",
                  "options": [
                    "Lào và Mi-an-ma (1997), Campuchia (1999)",
                    "Cả 3 nước cùng gia nhập năm 1967",
                    "Cả 3 nước cùng gia nhập năm 1995",
                    "Campuchia (1995), Lào (1999), Mi-an-ma (2002)"
                  ],
                  "correct": 0,
                  "explanation": "Sự kiện Campuchia gia nhập năm 1999 đã hoàn thiện ngôi nhà chung ASEAN-10."
                },
                {
                  "id": "su11_b6_n_mc16",
                  "question": "Từ thập kỉ 60–70 thế kỉ XX, quốc gia Đông Nam Á nào được mệnh danh là một trong 'bốn con rồng kinh tế châu Á' nhờ chiến lược hướng về xuất khẩu?",
                  "options": [
                    "Xin-ga-po",
                    "Mi-an-ma",
                    "Lào",
                    "Campuchia"
                  ],
                  "correct": 0,
                  "explanation": "Xin-ga-po phát triển thần tốc về tài chính, cảng biển và công nghệ cao."
                },
                {
                  "id": "su11_b6_n_mc17",
                  "question": "Trong chiến lược công nghiệp hóa giai đoạn đầu (thập kỉ 50–60), các nước ASEAN-5 tập trung vào hướng nào?",
                  "options": [
                    "Công nghiệp hóa thay thế nhập khẩu (sản xuất hàng tiêu dùng nội địa)",
                    "Công nghiệp hóa hướng về xuất khẩu công nghệ vũ trụ",
                    "Chỉ tập trung xuất khẩu nguyên liệu thô",
                    "Quốc hữu hóa toàn bộ công ty nước ngoài"
                  ],
                  "correct": 0,
                  "explanation": "Sau khi giải quyết nhu cầu thiết yếu trong nước, các nước chuyển sang hướng về xuất khẩu."
                },
                {
                  "id": "su11_b6_n_mc18",
                  "question": "Tại sao năm 1945 chỉ có In-đô-nê-xi-a, Việt Nam và Lào kịp thời giành độc lập, còn nhiều nước khác chưa làm được?",
                  "options": [
                    "Vì sự chuẩn bị lực lượng bên trong và mức độ chớp thời cơ của các tổ chức lãnh đạo khác nhau",
                    "Vì các nước khác không bị Nhật Bản chiếm đóng",
                    "Vì chỉ có 3 nước này được Mỹ viện trợ vũ khí năm 1945",
                    "Vì ở các nước khác không có phong trào yêu nước"
                  ],
                  "correct": 0,
                  "explanation": "Vai trò của tổ chức lãnh đạo cách mạng (như Đảng Cộng sản Đông Dương ở Việt Nam) mang tính quyết định."
                },
                {
                  "id": "su11_b6_n_mc19",
                  "question": "Cuối năm 1998, quốc gia nào ở Đông Nam Á bắt đầu tiến hành cải cách kinh tế mở cửa để thoát khỏi tình trạng trì trệ?",
                  "options": [
                    "Mi-an-ma",
                    "Thái Lan",
                    "Ma-lai-xi-a",
                    "Xin-ga-po"
                  ],
                  "correct": 0,
                  "explanation": "Mi-an-ma cải cách kinh tế từ cuối năm 1998 sau khi gia nhập ASEAN."
                },
                {
                  "id": "su11_b6_n_mc20",
                  "question": "Sau khi giành độc lập năm 1945, nhân dân In-đô-nê-xi-a phải tiếp tục cuộc kháng chiến gian khổ chống lại sự quay trở lại của thực dân nào?",
                  "options": [
                    "Thực dân Hà Lan (đến năm 1949 Hà Lan mới công nhận độc lập)",
                    "Thực dân Pháp",
                    "Thực dân Tây Ban Nha",
                    "Thực dân Bồ Đào Nha"
                  ],
                  "correct": 0,
                  "explanation": "Tháng 11/1949, Hà Lan buộc phải ký hiệp định công nhận độc lập của In-đô-nê-xi-a."
                },
                {
                  "id": "su11_b6_n_mc21",
                  "question": "Yếu tố bên ngoài nào tác động mạnh mẽ làm xoay chuyển xu thế đối đầu sang đối thoại giữa Đông Dương và các nước ASEAN từ cuối thập kỉ 80 – đầu 90?",
                  "options": [
                    "Chiến tranh Lạnh kết thúc và 'vấn đề Campuchia' được giải quyết bằng Hiệp định Pa-ri (1991)",
                    "Sự bùng nổ của Chiến tranh thế giới thứ hai",
                    "Cuộc khủng hoảng tài chính năm 2008",
                    "Việc thành lập khối quân sự SEATO"
                  ],
                  "correct": 0,
                  "explanation": "Hòa bình lập lại giúp các nước Đông Nam Á xích lại gần nhau cùng phát triển."
                },
                {
                  "id": "su11_b6_n_mc22",
                  "question": "Khuynh hướng tư sản trong phong trào giải phóng dân tộc Đông Nam Á đầu thế kỉ XX có mục tiêu gì?",
                  "options": [
                    "Đấu tranh đòi tự do dân chủ, cải cách xã hội hoặc giành độc lập dân tộc lập nước cộng hòa tư sản",
                    "Khôi phục lại chế độ quân chủ chuyên chế phong kiến",
                    "Thiết lập nhà nước chuyên chính vô sản ngay lập tức",
                    "Ủng hộ thực dân tiếp tục cai trị lâu dài"
                  ],
                  "correct": 0,
                  "explanation": "Đại diện tiêu biểu như Phan Bội Châu, Phan Châu Trinh (Việt Nam), Xu-các-nô (In-đô-nê-xi-a)."
                },
                {
                  "id": "su11_b6_n_mc23",
                  "question": "Thành tựu lớn nhất của các nước Đông Nam Á trong thời kì tái thiết và phát triển nửa sau thế kỉ XX – đầu thế kỉ XXI là gì?",
                  "options": [
                    "Chuyển biến căn bản cơ cấu kinh tế – xã hội, đạt tốc độ tăng trưởng cao và nâng cao đời sống nhân dân",
                    "Xóa bỏ hoàn toàn mọi chênh lệch phát triển giữa các quốc gia",
                    "Trở thành khu vực có thu nhập bình quân đầu người cao nhất châu Âu",
                    "Không còn chịu ảnh hưởng của biến đổi khí hậu"
                  ],
                  "correct": 0,
                  "explanation": "Đông Nam Á hiện là một trong những khu vực kinh tế phát triển năng động nhất thế giới."
                },
                {
                  "id": "su11_b6_n_mc24",
                  "question": "Bài học lịch sử chung quý báu nhất từ hành trình đi đến độc lập của các nước Đông Nam Á là gì?",
                  "options": [
                    "Phát huy tinh thần đoàn kết dân tộc, có đường lối lãnh đạo đúng đắn và biết nắm bắt thời cơ",
                    "Chờ đợi các nước thực dân tự nguyện trao trả độc lập",
                    "Chỉ dựa vào sự giúp đỡ quân sự từ bên ngoài",
                    "Khước từ mọi xu hướng tư tưởng tiến bộ của nhân loại"
                  ],
                  "correct": 0,
                  "explanation": "Nội lực đoàn kết kết hợp với chớp thời cơ quốc tế là chìa khóa thắng lợi."
                }
              ],
              "tf": [
                {
                  "id": "su11_b6_n_tf1",
                  "context": "Tư liệu: Phong trào đấu tranh chống thực dân Pháp trên bán đảo Đông Dương nửa sau thế kỉ XIX.",
                  "statements": [
                    {
                      "text": "Tại Việt Nam, nhân dân đã làm thất bại kế hoạch 'đánh nhanh, thắng nhanh' của Pháp ngay từ năm 1858.",
                      "answer": true,
                      "explanation": "Quân dân Đà Nẵng cầm chân Pháp suốt 5 tháng."
                    },
                    {
                      "text": "Khởi nghĩa của Pu-côm-bô và Si-vô-tha là những cuộc đấu tranh tiêu biểu ở Campuchia.",
                      "answer": true,
                      "explanation": "Gây nhiều tổn thất cho bộ máy cai trị Pháp."
                    },
                    {
                      "text": "Thực dân Pháp không vấp phải bất kỳ sự kháng cự nào khi xâm lược Việt Nam, Lào và Campuchia.",
                      "answer": false,
                      "explanation": "Nhân dân ba nước Đông Dương kháng chiến bền bỉ suốt nhiều thập kỉ."
                    },
                    {
                      "text": "Các phong trào chống Pháp cuối thế kỉ XIX ở Đông Dương đều do Đảng Cộng sản lãnh đạo.",
                      "answer": false,
                      "explanation": "Thời điểm đó các Đảng Cộng sản chưa ra đời; phong trào theo ý thức hệ phong kiến."
                    }
                  ]
                },
                {
                  "id": "su11_b6_n_tf2",
                  "context": "Tư liệu: Giai đoạn 1920–1945 chứng kiến sự chuyển biến sâu sắc của phong trào giải phóng dân tộc ở Đông Nam Á.",
                  "statements": [
                    {
                      "text": "Hai khuynh hướng cứu nước chính song song tồn tại trong giai đoạn này là khuynh hướng tư sản và vô sản.",
                      "answer": true,
                      "explanation": "Tạo nên bức tranh đấu tranh phong phú và sôi nổi."
                    },
                    {
                      "text": "Các Đảng Cộng sản được thành lập ở In-đô-nê-xi-a (1920), Việt Nam (1930) đã mở ra khuynh hướng vô sản.",
                      "answer": true,
                      "explanation": "Đưa giai cấp công nhân lên vị trí tiên phong."
                    },
                    {
                      "text": "Trong Chiến tranh thế giới thứ hai, nhân dân Đông Nam Á chỉ đấu tranh chống thực dân châu Âu mà hợp tác hoàn toàn với phát xít Nhật.",
                      "answer": false,
                      "explanation": "Nhân dân Đông Nam Á vừa chống thực dân cũ, vừa chống phát xít Nhật."
                    },
                    {
                      "text": "Tháng 8/1945, Việt Nam, Lào và In-đô-nê-xi-a đã tận dụng thành công thời cơ Nhật đầu hàng để tuyên bố độc lập.",
                      "answer": true,
                      "explanation": "Mở đầu làn sóng độc lập ở Đông Nam Á."
                    }
                  ]
                },
                {
                  "id": "su11_b6_n_tf3",
                  "context": "Tư liệu: Trong giai đoạn 1945–1975, các nước thực dân cũ (Anh, Pháp, Hà Lan) và đế quốc Mỹ tìm cách áp đặt lại sự thống trị ở Đông Nam Á.",
                  "statements": [
                    {
                      "text": "Nhân dân In-đô-nê-xi-a phải đấu tranh chống lại sự quay trở lại của thực dân Hà Lan từ 1945 đến 1949.",
                      "answer": true,
                      "explanation": "Đến cuối 1949, Hà Lan buộc phải công nhận độc lập của In-đô-nê-xi-a."
                    },
                    {
                      "text": "Thắng lợi của nhân dân Việt Nam trong hai cuộc kháng chiến chống Pháp và chống Mỹ có tầm ảnh hưởng quốc tế to lớn.",
                      "answer": true,
                      "explanation": "Cổ vũ mạnh mẽ phong trào giải phóng dân tộc trên toàn thế giới."
                    },
                    {
                      "text": "Tất cả các nước Đông Nam Á đều phải tiến hành chiến tranh vũ trang kéo dài 30 năm mới giành được độc lập.",
                      "answer": false,
                      "explanation": "Một số nước như Phi-líp-pin, Ma-lai-xi-a, Xin-ga-po giành độc lập chủ yếu qua đàm phán chính trị."
                    },
                    {
                      "text": "Sau năm 1975, Đông Ti-mo là quốc gia giành độc lập sớm nhất vào năm 1976.",
                      "answer": false,
                      "explanation": "Đông Ti-mo chính thức trở thành quốc gia độc lập vào năm 2002."
                    }
                  ]
                },
                {
                  "id": "su11_b6_n_tf4",
                  "context": "Tư liệu: Thời kì tái thiết và phát triển kinh tế – xã hội ở Đông Nam Á sau khi giành độc lập.",
                  "statements": [
                    {
                      "text": "Các nước nhóm ASEAN-5 (In-đô-nê-xi-a, Ma-lai-xi-a, Phi-líp-pin, Xin-ga-po, Thái Lan) bắt đầu công nghiệp hóa từ sớm.",
                      "answer": true,
                      "explanation": "Từ thập kỉ 50–60 thế kỉ XX."
                    },
                    {
                      "text": "Việt Nam tiến hành công cuộc Đổi mới từ năm 1986 và gia nhập ASEAN năm 1995.",
                      "answer": true,
                      "explanation": "Góp phần thúc đẩy hội nhập toàn khu vực."
                    },
                    {
                      "text": "Sau khi gia nhập ASEAN năm 1999, Campuchia trở thành thành viên thứ 10 hoàn thiện ASEAN-10.",
                      "answer": true,
                      "explanation": "Tất cả 10 nước Đông Nam Á lúc bấy giờ cùng đứng chung tổ chức."
                    },
                    {
                      "text": "Sự hợp tác trong ASEAN không mang lại lợi ích kinh tế nào cho các nước thành viên.",
                      "answer": false,
                      "explanation": "ASEAN tạo thị trường chung rộng lớn, thu hút đầu tư và giữ vững hòa bình khu vực."
                    }
                  ]
                },
                {
                  "id": "su11_b6_n_tf5",
                  "context": "Tư liệu: Đấu tranh chống thực dân phương Tây ở Đông Nam Á hải đảo diễn ra từ rất sớm, tiêu biểu tại In-đô-nê-xi-a (chống Hà Lan) và Phi-líp-pin (chống Tây Ban Nha, sau đó chống Mỹ).",
                  "statements": [
                    {
                      "text": "a) Ở In-đô-nê-xi-a, cuộc khởi nghĩa do hoàng tử Đi-pô-nê-gô-rô lãnh đạo (1825–1830) trên đảo Gia-va là một trong những cuộc đấu tranh tiêu biểu chống thực dân Hà Lan.",
                      "answer": true,
                      "explanation": "Đúng. Khởi nghĩa Đi-pô-nê-gô-rô (1825–1830) đã gây cho thực dân Hà Lan nhiều tổn thất nặng nề."
                    },
                    {
                      "text": "b) Tại Phi-líp-pin, cuộc nổi dậy do Đa-ga-hô lãnh đạo (1744–1829) diễn ra trên đảo Bô-hôn kéo dài suốt 85 năm.",
                      "answer": true,
                      "explanation": "Đúng. Đây là cuộc khởi nghĩa nông dân kéo dài nhất chống ách thống trị Tây Ban Nha ở Phi-líp-pin."
                    },
                    {
                      "text": "c) Sau Cách mạng 1896–1898, Phi-líp-pin giành được độc lập hoàn toàn và không bị bất kì nước đế quốc nào khác xâm lược.",
                      "answer": false,
                      "explanation": "Sai. Năm 1898, Tây Ban Nha nhượng lại Phi-líp-pin cho Mỹ, nhân dân Phi-líp-pin tiếp tục kháng chiến chống Mỹ."
                    },
                    {
                      "text": "d) Thực dân Anh là nước duy nhất tiến hành xâm lược và cai trị toàn bộ quần đảo In-đô-nê-xi-a trong suốt thế kỉ XIX.",
                      "answer": false,
                      "explanation": "Sai. In-đô-nê-xi-a chủ yếu bị thực dân Hà Lan xâm lược và cai trị."
                    }
                  ]
                },
                {
                  "id": "su11_b6_n_tf6",
                  "context": "Tư liệu: Ở Đông Nam Á lục địa, nhân dân Miến Điện và Lào đã kiên cường đấu tranh chống lại sự xâm lược và ách thống trị của thực dân Anh và thực dân Pháp từ nửa sau thế kỉ XIX đến đầu thế kỉ XX.",
                  "statements": [
                    {
                      "text": "a) Cuộc kháng chiến chống thực dân Anh của nhân dân Miến Điện kéo dài hơn 60 năm qua 3 cuộc chiến tranh (1824–1885).",
                      "answer": true,
                      "explanation": "Đúng. Thực dân Anh phải trải qua 3 cuộc chiến tranh xâm lược (1824–1826, 1852, 1885) mới hoàn thành thôn tính Miến Điện."
                    },
                    {
                      "text": "b) Ở Lào, cuộc khởi nghĩa của Phò Ca-đuốc (1901–1903) và khởi nghĩa Ông Kẹo – Com-ma-đam (1901–1937) là những phong trào tiêu biểu chống thực dân Pháp.",
                      "answer": true,
                      "explanation": "Đúng. Đây là hai cuộc khởi nghĩa lớn, kéo dài ở Trung và Hạ Lào đầu thế kỉ XX."
                    },
                    {
                      "text": "c) Sau khi triều đình Miến Điện đầu hàng năm 1885, phong trào đấu tranh vũ trang của nhân dân Miến Điện chấm dứt hoàn toàn.",
                      "answer": false,
                      "explanation": "Sai. Sau 1885, các cuộc nổi dậy của nhân dân và tăng lữ Phật giáo vẫn tiếp tục diễn ra mạnh mẽ."
                    },
                    {
                      "text": "d) Cả Miến Điện và Lào đều là thuộc địa của thực dân Hà Lan trong thế kỉ XIX.",
                      "answer": false,
                      "explanation": "Sai. Miến Điện là thuộc địa của Anh, còn Lào nằm trong Liên bang Đông Dương thuộc Pháp."
                    }
                  ]
                },
                {
                  "id": "su11_b6_n_tf7",
                  "context": "Tư liệu: Đầu thế kỉ XX đến năm 1945, phong trào giải phóng dân tộc ở Đông Nam Á có bước chuyển biến mới với sự xuất hiện của các tổ chức chính trị hiện đại theo hai khuynh hướng: tư sản và vô sản.",
                  "statements": [
                    {
                      "text": "a) Đảng Cộng sản In-đô-nê-xi-a (1920) là đảng cộng sản ra đời sớm nhất ở khu vực Đông Nam Á.",
                      "answer": true,
                      "explanation": "Đúng. Đảng Cộng sản In-đô-nê-xi-a thành lập tháng 5/1920, sớm nhất khu vực."
                    },
                    {
                      "text": "b) Đảng Dân tộc In-đô-nê-xi-a (PNI) do Xu-các-nô sáng lập năm 1927 là một chính đảng theo khuynh hướng dân tộc tư sản.",
                      "answer": true,
                      "explanation": "Đúng. PNI tập hợp lực lượng theo khuynh hướng dân tộc tư sản đấu tranh đòi độc lập cho In-đô-nê-xi-a."
                    },
                    {
                      "text": "c) Đảng Cộng sản Việt Nam ra đời năm 1930 đã chấm dứt sự khủng hoảng về đường lối cứu nước ở Việt Nam.",
                      "answer": true,
                      "explanation": "Đúng. Sự ra đời của ĐCSVN (1930) mở ra bước ngoặt vĩ đại trong lịch sử cách mạng Việt Nam."
                    },
                    {
                      "text": "d) Trong giai đoạn 1920–1945, không có quốc gia Đông Nam Á nào chịu ảnh hưởng của Chiến tranh thế giới thứ hai và phát xít Nhật.",
                      "answer": false,
                      "explanation": "Sai. Từ 1940–1945, quân phiệt Nhật đã xâm chiếm hầu hết Đông Nam Á."
                    }
                  ]
                },
                {
                  "id": "su11_b6_n_tf8",
                  "context": "Tư liệu: Sau Chiến tranh thế giới thứ hai (1945), các nước Đông Nam Á lần lượt giành độc lập bằng nhiều con đường khác nhau rồi bước vào công cuộc tái thiết, công nghiệp hóa và hội nhập khu vực.",
                  "statements": [
                    {
                      "text": "a) In-đô-nê-xi-a và Việt Nam là những quốc gia đầu tiên ở Đông Nam Á tuyên bố độc lập vào tháng 8 và tháng 9 năm 1945.",
                      "answer": true,
                      "explanation": "Đúng. In-đô-nê-xi-a tuyên bố độc lập ngày 17/8/1945, Việt Nam ngày 2/9/1945."
                    },
                    {
                      "text": "b) Ma-lai-xi-a (1957), Xin-ga-po (1965) và Bru-nây (1984) giành được độc lập chủ yếu thông qua con đường đàm phán, trao trả hòa bình với thực dân Anh.",
                      "answer": true,
                      "explanation": "Đúng. Khác với cuộc kháng chiến vũ trang ở Đông Dương, các nước này giành độc lập qua thương lượng chính trị."
                    },
                    {
                      "text": "c) Trong giai đoạn tái thiết kinh tế, nhóm 5 nước sáng lập ASEAN ban đầu thực hiện chiến lược công nghiệp hóa thay thế nhập khẩu, sau đó chuyển sang hướng về xuất khẩu.",
                      "answer": true,
                      "explanation": "Đúng. Đây là bước chuyển chiến lược giúp Thái Lan, Ma-lai-xi-a, Xin-ga-po... tăng trưởng nhanh."
                    },
                    {
                      "text": "d) Đông Ti-mo trở thành quốc gia độc lập hoàn toàn vào năm 1967, cùng thời điểm thành lập tổ chức ASEAN.",
                      "answer": false,
                      "explanation": "Sai. Đông Ti-mo chính thức giành độc lập vào năm 2002 (20/5/2002)."
                    }
                  ]
                }
              ],
              "short": []
            }
          }
        },
        {
          "id": "bai7",
          "title": "Bài 7: Chiến tranh bảo vệ Tổ quốc trong lịch sử Việt Nam (trước năm 1945)",
          "summaryHtml": "\n            <h3 class=\"font-bold text-slate-900\">1. Vị trí địa chiến lược của Việt Nam</h3>\n            <p>Nằm trên trục giao thông quốc tế nối châu Á – châu Đại Dương, Thái Bình Dương – Ấn Độ Dương, liền kề Trung Quốc và án ngữ Biển Đông nên Việt Nam thường xuyên đối mặt với sự bành trướng của các nước lớn.</p>\n            <h3 class=\"font-bold text-slate-900 mt-3\">2. Các cuộc kháng chiến thắng lợi tiêu biểu</h3>\n            <ul class=\"list-disc pl-5 space-y-1\">\n              <li><b>Chống Nam Hán (938):</b> Ngô Quyền thắng trận Bạch Đằng bằng bãi cọc ngầm, mở ra thời đại độc lập tự chủ.</li>\n              <li><b>Chống Tống (981 &amp; 1075–1077):</b> Lê Hoàn (981); Lý Thường Kiệt chủ động <i>\"Tiên phát chế nhân\"</i> và lập phòng tuyến sông Như Nguyệt (1075–1077).</li>\n              <li><b>3 lần chống Mông – Nguyên (1258, 1285, 1287–1288):</b> Nhà Trần dùng kế <i>\"vườn không nhà trống\"</i>, thắng ở Đông Bộ Đầu, Chương Dương, Hàm Tử, Bạch Đằng.</li>\n              <li><b>Chống Xiêm (1785) &amp; Chống Thanh (1789):</b> Nguyễn Huệ / Quang Trung thắng trận Rạch Gầm – Xoài Mút (1785) và Ngọc Hồi – Đống Đa (1789).</li>\n            </ul>\n            <h3 class=\"font-bold text-slate-900 mt-3\">3. Các cuộc kháng chiến không thành công</h3>\n            <p>An Dương Vương chống Triệu Đà (179 TCN), nhà Hồ chống Minh (1406–1407) và nhà Nguyễn chống Pháp (1858–1884) thất bại chủ yếu do không đoàn kết được toàn dân và sai lầm trong đường lối chỉ huy (phòng ngự bị động hoặc chủ hòa).</p>\n        ",
          "levels": {
            "hieu": {
              "mc": [
                {
                  "id": "su11_b7_h_mc1",
                  "question": "Yếu tố nào khiến Việt Nam thường xuyên trở thành đối tượng nhòm ngó, xâm lược của các thế lực ngoại xâm?",
                  "options": [
                    "Có vị trí địa chiến lược quan trọng trên trục giao thông quốc tế ở Đông Nam Á",
                    "Có diện tích lãnh thổ lớn nhất khu vực Đông Nam Á",
                    "Không có biên giới tiếp giáp với các nước lớn",
                    "Phát triển công nghiệp sớm nhất châu Á"
                  ],
                  "correct": 0,
                  "explanation": "Việt Nam nằm ở ngã tư giao thương Á – Âu, Thái Bình Dương – Ấn Độ Dương, liền kề Trung Quốc và án ngữ Biển Đông."
                },
                {
                  "id": "su11_b7_h_mc2",
                  "question": "Chiến thắng nào năm 938 đã mở ra thời kì độc lập, tự chủ lâu dài cho dân tộc Việt Nam?",
                  "options": [
                    "Bạch Đằng chống Nam Hán",
                    "Như Nguyệt chống Tống",
                    "Đông Bộ Đầu chống Mông Cổ",
                    "Ngọc Hồi – Đống Đa chống Thanh"
                  ],
                  "correct": 0,
                  "explanation": "Ngô Quyền đánh tan quân Nam Hán trên sông Bạch Đằng năm 938."
                },
                {
                  "id": "su11_b7_h_mc3",
                  "question": "Trong kháng chiến chống Tống (1075–1077), Lý Thường Kiệt đã thực hiện chủ trương độc đáo nào?",
                  "options": [
                    "Chủ động tiến công sang đất Tống trước (\"Tiên phát chế nhân\")",
                    "Vườn không nhà trống",
                    "Cầu hòa với nhà Tống",
                    "Rút quân lên núi Chí Linh"
                  ],
                  "correct": 0,
                  "explanation": "Lý Thường Kiệt chủ động đánh phá căn cứ tập kết của địch trước khi rút về lập phòng tuyến Như Nguyệt."
                },
                {
                  "id": "su11_b7_h_mc4",
                  "question": "Kế sách nổi tiếng được nhà Trần sử dụng trong cả 3 lần kháng chiến chống Mông – Nguyên là gì?",
                  "options": [
                    "Vườn không nhà trống kết hợp phản công đúng thời cơ",
                    "Cố thủ trong thành đá",
                    "Đánh nhanh thắng nhanh ở biên giới",
                    "Nhờ viện trợ nước ngoài"
                  ],
                  "correct": 0,
                  "explanation": "Nhà Trần chủ động rút khỏi kinh thành, thực hiện \"vườn không nhà trống\" để làm suy yếu địch rồi phản công."
                },
                {
                  "id": "su11_b7_h_mc5",
                  "question": "Trận quyết chiến đánh tan 5 vạn quân Xiêm đầu năm 1785 diễn ra ở đâu?",
                  "options": [
                    "Rạch Gầm – Xoài Mút (Tiền Giang)",
                    "Ngọc Hồi – Đống Đa (Hà Nội)",
                    "Chi Lăng – Xương Giang",
                    "Đông Bộ Đầu"
                  ],
                  "correct": 0,
                  "explanation": "Tháng 1/1785, Nguyễn Huệ đánh tan quân Xiêm tại khúc sông Tiền đoạn Rạch Gầm – Xoài Mút."
                },
                {
                  "id": "su11_b7_h_mc6",
                  "question": "Nguyên nhân chủ quan quan trọng khiến nhà Hồ thất bại trước quân Minh (1406–1407) là gì?",
                  "options": [
                    "Không đoàn kết được toàn dân và thiên về phòng ngự bị động",
                    "Không có thành lũy kiên cố",
                    "Tiến công sang Trung Quốc bị thua",
                    "Thiếu vũ khí hoàn toàn"
                  ],
                  "correct": 0,
                  "explanation": "Triều Hồ không tập hợp được dân chúng (\"trăm vạn người trăm vạn lòng\") và tự giam mình trong thế phòng ngự bị động."
                },
                {
                  "id": "su11_b7_h_mc7",
                  "question": "Chiến thắng nào năm 981 của Lê Hoàn đã đánh tan quân xâm lược Tống, giữ vững nền độc lập của Đại Cồ Việt?",
                  "options": [
                    "Chiến thắng Bạch Đằng – Chi Lăng",
                    "Chiến thắng Như Nguyệt",
                    "Chiến thắng Rạch Gầm – Xoài Mút",
                    "Chiến thắng Ngọc Hồi – Đống Đa"
                  ],
                  "correct": 0,
                  "explanation": "Năm 981, Lê Hoàn chỉ huy quân dân Đại Cồ Việt đánh tan quân Tống trên sông Bạch Đằng và ở Chi Lăng."
                },
                {
                  "id": "su11_b7_h_mc8",
                  "question": "Cuộc kháng chiến chống quân xâm lược nào thắng lợi ở thế kỉ XVIII đã gắn liền với tên tuổi của Nguyễn Huệ (Quang Trung)?",
                  "options": [
                    "Chống quân Xiêm (1785) và chống quân Thanh (1789)",
                    "Chống quân Minh (1406–1407) và chống quân Tống (1075–1077)",
                    "Chống quân Nam Hán (938) và chống quân Mông – Nguyên (1288)",
                    "Chống quân Lương (545) và chống quân Thanh (1789)"
                  ],
                  "correct": 0,
                  "explanation": "Nguyễn Huệ chỉ huy quân Tây Sơn đánh tan quân Xiêm tại Rạch Gầm – Xoài Mút (1785) và quân Thanh tại Ngọc Hồi – Đống Đa (1789)."
                },
                {
                  "id": "su11_b7_h_mc9",
                  "question": "Vai trò quan trọng nhất của chiến tranh bảo vệ Tổ quốc trong lịch sử dân tộc Việt Nam là gì?",
                  "options": [
                    "Bảo vệ vững chắc độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ",
                    "Mở rộng lãnh thổ Đại Việt ra toàn bộ khu vực Đông Á",
                    "Giúp Việt Nam sớm trở thành cường quốc công nghiệp ở châu Á",
                    "Xóa bỏ hoàn toàn chế độ phong kiến từ thế kỉ X"
                  ],
                  "correct": 0,
                  "explanation": "Chiến tranh bảo vệ Tổ quốc quyết định sự tồn vong của quốc gia, bảo vệ độc lập, chủ quyền và bản sắc văn hóa dân tộc."
                },
                {
                  "id": "su11_b7_h_mc10",
                  "question": "Nguyên nhân chủ yếu dẫn đến thắng lợi của các cuộc kháng chiến chống ngoại xâm trong lịch sử Việt Nam là gì?",
                  "options": [
                    "Tinh thần yêu nước, khối đại đoàn kết toàn dân và đường lối lãnh đạo đúng đắn",
                    "Quân số và vũ khí của Việt Nam luôn áp đảo hoàn toàn quân xâm lược",
                    "Các nước láng giềng luôn gửi quân sang chi viện trực tiếp",
                    "Quân xâm lược tự rút lui vì không quen khí hậu nhiệt đới"
                  ],
                  "correct": 0,
                  "explanation": "Lòng yêu nước, đoàn kết toàn dân cùng nghệ thuật quân sự sáng tạo, lấy ít địch nhiều là nhân tố quyết định thắng lợi."
                },
                {
                  "id": "su11_b7_h_mc11",
                  "question": "Cuộc kháng chiến chống Triệu Đà của An Dương Vương (179 TCN) không thành công chủ yếu do nguyên nhân nào?",
                  "options": [
                    "Chủ quan, mất cảnh giác và nội bộ triều đình rạn nứt",
                    "Nước Âu Lạc không có thành lũy và vũ khí phòng thủ",
                    "Quân Triệu Đà có sự hỗ trợ của thực dân phương Tây",
                    "Nhân dân Âu Lạc không ủng hộ việc xây thành Cổ Loa"
                  ],
                  "correct": 0,
                  "explanation": "An Dương Vương chủ quan trước âm mưu của Triệu Đà, để mất sự đoàn kết trong triều đình nên thành Cổ Loa thất thủ."
                },
                {
                  "id": "su11_b7_h_mc12",
                  "question": "Bài học lịch sử lớn nhất từ các cuộc kháng chiến chống ngoại xâm đối với công cuộc bảo vệ Tổ quốc hiện nay là gì?",
                  "options": [
                    "Củng cố khối đại đoàn kết toàn dân tộc kết hợp xây dựng thế trận quốc phòng toàn dân",
                    "Chỉ tập trung phát triển lực lượng hải quân, bỏ qua lục quân",
                    "Đóng cửa hoàn toàn, không giao lưu với các nước bên ngoài",
                    "Chỉ dựa vào liên minh quân sự với một cường quốc duy nhất"
                  ],
                  "correct": 0,
                  "explanation": "Bài học xuyên suốt là xây dựng khối đại đoàn kết toàn dân, kết hợp sức mạnh dân tộc với sức mạnh thời đại."
                }
              ],
              "tf": [
                {
                  "id": "su11_b7_h_tf1",
                  "context": "Tư liệu: Chiến tranh bảo vệ Tổ quốc trong lịch sử Việt Nam là những cuộc chiến tranh chính nghĩa, bảo vệ độc lập và chủ quyền quốc gia trước sự xâm lược từ bên ngoài.",
                  "statements": [
                    {
                      "text": "Mọi cuộc kháng chiến bảo vệ Tổ quốc trước năm 1945 đều giành thắng lợi.",
                      "answer": false,
                      "explanation": "Một số cuộc kháng chiến không thành công như An Dương Vương chống Triệu, nhà Hồ chống Minh, nhà Nguyễn chống Pháp."
                    },
                    {
                      "text": "Sức mạnh khối đại đoàn kết toàn dân là nhân tố quyết định thắng lợi.",
                      "answer": true,
                      "explanation": "Khi nhân dân đồng lòng với triều đình, sức mạnh tổng hợp sẽ đánh bại kẻ thù lớn mạnh hơn."
                    },
                    {
                      "text": "Chiến thắng Bạch Đằng năm 938 diễn ra khi nước ta đã có độc lập hoàn toàn trước đó.",
                      "answer": false,
                      "explanation": "Trận Bạch Đằng năm 938 kết thúc thời kì Bắc thuộc, mở ra kỷ nguyên độc lập."
                    },
                    {
                      "text": "Nghệ thuật \"lấy ít địch nhiều\", \"tiên phát chế nhân\" là nét đặc sắc quân sự Việt Nam.",
                      "answer": true,
                      "explanation": "Các triều đại Lý, Trần, Tây Sơn đều vận dụng nghệ thuật quân sự sáng tạo."
                    }
                  ]
                },
                {
                  "id": "su11_b7_h_tf2",
                  "context": "Tư liệu: Từ thế kỉ X đến thế kỉ XVIII, dân tộc Việt Nam đã tiến hành nhiều cuộc kháng chiến thắng lợi vang dội, bảo vệ vững chắc nền độc lập dân tộc.",
                  "statements": [
                    {
                      "text": "a) Năm 938, Ngô Quyền sử dụng trận địa cọc ngầm trên sông Bạch Đằng đánh tan quân Nam Hán.",
                      "answer": true,
                      "explanation": "Đúng. Chiến thắng Bạch Đằng năm 938 chấm dứt hơn 1000 năm Bắc thuộc."
                    },
                    {
                      "text": "b) Trong kháng chiến chống Tống (1075–1077), Lý Thường Kiệt chỉ phòng thủ bị động tại kinh thành Thăng Long.",
                      "answer": false,
                      "explanation": "Sai. Ông chủ động 'Tiên phát chế nhân' đánh sang đất Tống rồi lập phòng tuyến sông Như Nguyệt."
                    },
                    {
                      "text": "c) Ba lần kháng chiến chống quân Mông – Nguyên (1258, 1285, 1287–1288) diễn ra dưới sự lãnh đạo của vương triều Trần.",
                      "answer": true,
                      "explanation": "Đúng. Triều Trần đã lãnh đạo quân dân đánh bại cả 3 lần xâm lược của Mông – Nguyên."
                    },
                    {
                      "text": "d) Chiến thắng Ngọc Hồi – Đống Đa (1789) đã quét sạch 29 vạn quân Thanh xâm lược khỏi bờ cõi.",
                      "answer": true,
                      "explanation": "Đúng. Vua Quang Trung đại phá quân Thanh vào mùa xuân Kỷ Dậu 1789."
                    }
                  ]
                },
                {
                  "id": "su11_b7_h_tf3",
                  "context": "Tư liệu: Bên cạnh những thắng lợi vẻ vang, lịch sử Việt Nam cũng ghi nhận một số cuộc kháng chiến không thành công như kháng chiến chống Triệu Đà (179 TCN), chống Minh (1406–1407) và chống Pháp (1858–1884).",
                  "statements": [
                    {
                      "text": "a) Cả ba cuộc kháng chiến trên đều thất bại chủ yếu do không quy tụ được sức mạnh đoàn kết toàn dân.",
                      "answer": true,
                      "explanation": "Đúng. Thiếu sự gắn kết triều đình – nhân dân là nguyên nhân cốt lõi."
                    },
                    {
                      "text": "b) Nhà Hồ thất bại trước quân Minh (1406–1407) một phần vì chưa thực hiện được cải cách hợp lòng dân và sa vào phòng ngự bị động.",
                      "answer": true,
                      "explanation": "Đúng. Hồ Quý Ly quá ỷ vào thành Đa Bang và phòng tuyến cố định."
                    },
                    {
                      "text": "c) Triều đình nhà Nguyễn (1858–1884) đã kiên quyết phát động toàn dân kháng chiến chống Pháp đến cùng.",
                      "answer": false,
                      "explanation": "Sai. Triều đình nhà Nguyễn thiếu quyết tâm, thiên về chủ hòa và lần lượt kí các hiệp ước đầu hàng."
                    },
                    {
                      "text": "d) Thất bại của các cuộc kháng chiến này không để lại bất kì bài học kinh nghiệm nào cho đời sau.",
                      "answer": false,
                      "explanation": "Sai. Đó là những bài học sâu sắc về đường lối lãnh đạo và xây dựng khối đại đoàn kết."
                    }
                  ]
                },
                {
                  "id": "su11_b7_h_tf4",
                  "context": "Tư liệu: Chiến tranh bảo vệ Tổ quốc có ý nghĩa đặc biệt quan trọng đối với sự phát triển của lịch sử và văn hóa dân tộc Việt Nam.",
                  "statements": [
                    {
                      "text": "a) Thắng lợi của các cuộc kháng chiến góp phần định hình và nâng cao lòng tự hào, ý thức tự cường dân tộc.",
                      "answer": true,
                      "explanation": "Đúng. Truyền thống yêu nước và bản sắc văn hóa Việt được hun đúc qua các cuộc kháng chiến."
                    },
                    {
                      "text": "b) Nhờ vị trí địa chiến lược thuận lợi ở Đông Nam Á, Việt Nam chưa từng bị các thế lực ngoại xâm nhòm ngó.",
                      "answer": false,
                      "explanation": "Sai. Chính vị trí địa chiến lược quan trọng khiến Việt Nam thường xuyên đối mặt với ngoại xâm."
                    },
                    {
                      "text": "c) Chiến tranh bảo vệ Tổ quốc tạo điều kiện giữ vững môi trường hòa bình để khôi phục và phát triển kinh tế – văn hóa.",
                      "answer": true,
                      "explanation": "Đúng. Độc lập được bảo vệ là tiền đề cho sự hưng thịnh của các triều đại Đại Việt."
                    },
                    {
                      "text": "d) Nghệ thuật quân sự Việt Nam trong các cuộc kháng chiến mang tính chính nghĩa và nhân văn.",
                      "answer": true,
                      "explanation": "Đúng. Chiến tranh tự vệ chính nghĩa luôn kết hợp đánh giặc với mở đường hiếu sinh khi địch đầu hàng."
                    }
                  ]
                }
              ],
              "short": []
            },
            "nho": {
              "mc": [
                {
                  "id": "su11_b7_n_mc1",
                  "question": "Trong cuộc kháng chiến chống quân Nguyên lần thứ 3 (1287–1288), thủy quân Ô Mã Nhi bị tiêu diệt tại trận quyết chiến nào?",
                  "options": [
                    "Sông Bạch Đằng (1288)",
                    "Chương Dương (1285)",
                    "Hàm Tử (1285)",
                    "Đông Bộ Đầu (1258)"
                  ],
                  "correct": 0,
                  "explanation": "Năm 1288, Trần Quốc Tuấn bố trí trận địa cọc trên sông Bạch Đằng tiêu diệt đoàn thuyền của Ô Mã Nhi."
                },
                {
                  "id": "su11_b7_n_mc2",
                  "question": "Điểm giống nhau giữa thất bại của nhà Hồ (1407) và nhà Nguyễn (cuối thế kỉ XIX) là gì?",
                  "options": [
                    "Không xây dựng và phát huy được sức mạnh khối đại đoàn kết toàn dân",
                    "Đều chủ động tấn công sang lãnh thổ đối phương trước",
                    "Đều thực hiện kế sách \"vườn không nhà trống\"",
                    "Nhân dân hoàn toàn đứng ngoài cuộc kháng chiến"
                  ],
                  "correct": 0,
                  "explanation": "Cả hai triều đại đều không gắn kết được với nhân dân thành mặt trận thống nhất và mắc sai lầm đường lối chỉ huy."
                },
                {
                  "id": "su11_b7_n_mc3",
                  "question": "Mốc thời gian nào ghi dấu chiến thắng Ngọc Hồi – Đống Đa giải phóng kinh thành Thăng Long?",
                  "options": [
                    "Sáng mồng 5 Tết Kỷ Dậu (1789)",
                    "Tháng 1/1785",
                    "Tháng 12/1427",
                    "Tháng 1/1258"
                  ],
                  "correct": 0,
                  "explanation": "Sáng mồng 5 Tết Kỷ Dậu (1789), quân Tây Sơn hạ đồn Ngọc Hồi – Đống Đa, đánh tan 29 vạn quân Thanh."
                },
                {
                  "id": "su11_b7_n_mc4",
                  "question": "Việt Nam nằm ở khu vực Đông Nam Á, tiếp giáp trực tiếp với yếu tố địa lí chiến lược nào ở phía Đông và Đông Nam?",
                  "options": [
                    "Án ngữ Biển Đông — tuyến đường hàng hải huyết mạch nối Thái Bình Dương và Ấn Độ Dương",
                    "Tiếp giáp trực tiếp với Đại Tây Dương",
                    "Nằm sâu trong nội địa, không có đường bờ biển",
                    "Án ngữ kênh đào Xuy-ê và Địa Trung Hải"
                  ],
                  "correct": 0,
                  "explanation": "Việt Nam án ngữ Biển Đông, nằm trên trục giao thông nối liền Thái Bình Dương – Ấn Độ Dương, châu Á – châu Đại Dương."
                },
                {
                  "id": "su11_b7_n_mc5",
                  "question": "Trong cuộc kháng chiến chống Tống năm 981, trận đánh quyết định nào của Lê Hoàn diễn ra ở vùng cửa biển Đông Bắc?",
                  "options": [
                    "Trận Bạch Đằng",
                    "Trận Như Nguyệt",
                    "Trận Chương Dương",
                    "Trận Tốt Động"
                  ],
                  "correct": 0,
                  "explanation": "Năm 981, Lê Hoàn cho đóng cọc ở sông Bạch Đằng để chặn và đánh tan thủy quân Tống."
                },
                {
                  "id": "su11_b7_n_mc6",
                  "question": "Chủ trương 'Tiên phát chế nhân' (tấn công trước để chế ngự địch) của Lý Thường Kiệt năm 1075 nhằm mục tiêu trực tiếp nào?",
                  "options": [
                    "Đánh vào các căn cứ tập kết quân lương của nhà Tống ở Ung Châu, Khâm Châu, Liêm Châu",
                    "Chiếm đóng toàn bộ kinh đô Biện Kinh của nhà Tống",
                    "Mở rộng biên giới Đại Việt lên phía bắc sông Dương Tử",
                    "Ép nhà Tống kí hòa ước nhượng đất Quảng Đông"
                  ],
                  "correct": 0,
                  "explanation": "Đánh phá 3 châu Ung, Khâm, Liêm giúp phá hủy kho tàng, làm chậm và suy yếu kế hoạch xâm lược của nhà Tống."
                },
                {
                  "id": "su11_b7_n_mc7",
                  "question": "Trong cuộc kháng chiến chống Tống (1077), bài thơ 'Nam quốc sơn hà' vang lên bên phòng tuyến nào?",
                  "options": [
                    "Phòng tuyến sông Như Nguyệt (sông Cầu)",
                    "Phòng tuyến sông Bạch Đằng",
                    "Phòng tuyến thành Đa Bang",
                    "Phòng tuyến Tam Điệp – Biện Sơn"
                  ],
                  "correct": 0,
                  "explanation": "Bài thơ 'Nam quốc sơn hà' được xem là bản Tuyên ngôn Độc lập đầu tiên, khích lệ quân dân trên phòng tuyến Như Nguyệt."
                },
                {
                  "id": "su11_b7_n_mc8",
                  "question": "Sau khi đánh bại quân Tống trên sông Như Nguyệt (1077), Lý Thường Kiệt đã chủ động thực hiện biện pháp gì để kết thúc chiến tranh?",
                  "options": [
                    "Cử sứ giả sang 'giảng hòa' để mở lối thoát danh dự cho quân Tống rút về nước",
                    "Tiếp tục truy kích tiêu diệt toàn bộ quân Tống đến tận kinh đô",
                    "Bắt toàn bộ tù binh Tống làm nô lệ suốt đời",
                    "Cắt nhượng châu Quảng Nguyên cho nhà Tống"
                  ],
                  "correct": 0,
                  "explanation": "Chủ động giảng hòa khi đã nắm chắc phần thắng thể hiện truyền thống nhân đạo, giữ hòa hiếu lâu dài."
                },
                {
                  "id": "su11_b7_n_mc9",
                  "question": "Trong cuộc kháng chiến chống quân Mông Cổ lần thứ nhất (1258), trận phản công quyết định của quân dân nhà Trần diễn ra ở đâu?",
                  "options": [
                    "Đông Bộ Đầu (bến sông Hồng, Hà Nội)",
                    "Vân Đồn (Quảng Ninh)",
                    "Tây Kết (Hưng Yên)",
                    "Hàm Tử (Hưng Yên)"
                  ],
                  "correct": 0,
                  "explanation": "Tháng 1/1258, quân Trần mở cuộc phản công lớn tại Đông Bộ Đầu, buộc quân Mông Cổ phải rút chạy khỏi Thăng Long."
                },
                {
                  "id": "su11_b7_n_mc10",
                  "question": "Chiến thắng nào trong cuộc kháng chiến chống quân Nguyên lần thứ hai (1285) gắn liền với tên tuổi của Trần Quang Khải?",
                  "options": [
                    "Chiến thắng Chương Dương",
                    "Chiến thắng Vân Đồn",
                    "Chiến thắng Chi Lăng",
                    "Chiến thắng Ngọc Hồi"
                  ],
                  "correct": 0,
                  "explanation": "Trần Quang Khải chỉ huy trận Chương Dương (1285), nổi tiếng với câu thơ 'Đoạt sáo Chương Dương độ'."
                },
                {
                  "id": "su11_b7_n_mc11",
                  "question": "Hội nghị nào đầu năm 1285 thể hiện rõ nhất tinh thần đoàn kết, quyết tâm đánh giặc của các bô lão đại diện cho nhân dân Đại Việt?",
                  "options": [
                    "Hội nghị Diên Hồng",
                    "Hội nghị Bình Than",
                    "Hội thề Lũng Nhai",
                    "Hội thề Đông Quan"
                  ],
                  "correct": 0,
                  "explanation": "Tại Hội nghị Diên Hồng (1285), các bô lão đồng thanh hô vang 'Đánh!', thể hiện ý chí sắt đá của toàn dân."
                },
                {
                  "id": "su11_b7_n_mc12",
                  "question": "Trận thủy chiến nào ở Vân Đồn (1288) do Trần Khánh Dư chỉ huy đã góp phần quyết định làm quân Nguyên lâm vào cảnh thiếu lương thực?",
                  "options": [
                    "Đánh tan đoàn thuyền lương của Trương Văn Hổ",
                    "Đánh chìm chiến thuyền của Thoát Hoan",
                    "Phá hủy kho vũ khí của Ô Mã Nhi ở Thăng Long",
                    "Chặn đánh kỵ binh Nguyên ở biên giới Lạng Sơn"
                  ],
                  "correct": 0,
                  "explanation": "Trần Khánh Dư đánh tan đoàn thuyền lương của Trương Văn Hổ tại Vân Đồn, đẩy quân Nguyên vào thế cùng quẫn."
                },
                {
                  "id": "su11_b7_n_mc13",
                  "question": "Câu nói 'Nếu bệ hạ muốn hàng, xin hãy chém đầu thần trước đã' là của ai trong kháng chiến chống Mông – Nguyên?",
                  "options": [
                    "Trần Hưng Đạo (Trần Quốc Tuấn)",
                    "Trần Thủ Độ",
                    "Trần Bình Trọng",
                    "Trần Quang Khải"
                  ],
                  "correct": 0,
                  "explanation": "Đây là câu trả lời nổi tiếng của Hưng Đạo Vương Trần Quốc Tuấn trước vua Trần Nhân Tông năm 1285."
                },
                {
                  "id": "su11_b7_n_mc14",
                  "question": "Trước khi tiến quân ra Bắc đại phá quân Thanh (cuối 1788 – đầu 1789), Nguyễn Huệ đã cho quân Tây Sơn lập phòng tuyến chặn địch ở đâu?",
                  "options": [
                    "Phòng tuyến Tam Điệp – Biện Sơn (Ninh Bình – Thanh Hóa)",
                    "Phòng tuyến sông Như Nguyệt (Bắc Ninh)",
                    "Phòng tuyến thành Đa Bang (Hà Nội)",
                    "Phòng tuyến sông Gianh (Quảng Bình)"
                  ],
                  "correct": 0,
                  "explanation": "Ngô Thì Nhậm đề xuất rút về lập phòng tuyến Tam Điệp – Biện Sơn để bảo toàn lực lượng chờ đại quân Nguyễn Huệ."
                },
                {
                  "id": "su11_b7_n_mc15",
                  "question": "Trong cuộc chiến chống quân Xiêm (1785), Nguyễn Huệ đã sử dụng chiến thuật gì tại khúc sông Tiền từ Rạch Gầm đến Xoài Mút?",
                  "options": [
                    "Nhử địch vào trận địa mai phục trên sông kết hợp hỏa lực hai bên bờ và cù lao",
                    "Đóng cọc gỗ lim dưới lòng sông chờ thủy triều rút",
                    "Cố thủ trong thành Gia Định chờ quân Xiêm tự rút",
                    "Dùng kỵ binh đánh vu hồi từ phía Campuchia"
                  ],
                  "correct": 0,
                  "explanation": "Quân Tây Sơn bố trí mai phục dọc hai bờ sông Tiền và cù lao Thới Sơn, khóa chặt hai đầu tiêu diệt quân Xiêm."
                },
                {
                  "id": "su11_b7_n_mc16",
                  "question": "Cuộc kháng chiến chống Minh của nhà Hồ (1406–1407) thất bại tại phòng tuyến trọng yếu nào bên bờ sông Hồng?",
                  "options": [
                    "Thành Đa Bang (Ba Vì, Hà Nội)",
                    "Thành Cổ Loa (Đông Anh, Hà Nội)",
                    "Thành Tây Đô (Vĩnh Lộc, Thanh Hóa)",
                    "Thành Gia Định (TP. Hồ Chí Minh)"
                  ],
                  "correct": 0,
                  "explanation": "Quân Minh tập trung đánh phá thành Đa Bang — mắt xích trọng yếu trong phòng tuyến sông Hồng của nhà Hồ."
                },
                {
                  "id": "su11_b7_n_mc17",
                  "question": "Câu nói 'Tôi không sợ đánh, chỉ sợ lòng dân không theo' của Hồ Nguyên Trừng phản ánh hạn chế nào của nhà Hồ trong cuộc kháng chiến chống Minh?",
                  "options": [
                    "Chưa quy tụ được sự ủng hộ và đoàn kết của đông đảo nhân dân",
                    "Thiếu vũ khí và thuyền chiến hiện đại",
                    "Không có thành lũy kiên cố để phòng thủ",
                    "Không biết sử dụng voi chiến trong chiến đấu"
                  ],
                  "correct": 0,
                  "explanation": "Nhà Hồ có súng thần cơ, thành cao nhưng mất lòng dân nên không phát huy được sức mạnh toàn dân."
                },
                {
                  "id": "su11_b7_n_mc18",
                  "question": "Thực dân Pháp nổ súng mở đầu cuộc chiến tranh xâm lược Việt Nam vào ngày 1/9/1858 tại địa điểm nào?",
                  "options": [
                    "Bán đảo Sơn Trà (Đà Nẵng)",
                    "Cửa biển Thuận An (Huế)",
                    "Thành Gia Định (Nam Kỳ)",
                    "Thành Hà Nội (Bắc Kỳ)"
                  ],
                  "correct": 0,
                  "explanation": "Liên quân Pháp – Tây Ban Nha nổ súng tấn công Đà Nẵng ngày 1/9/1858."
                },
                {
                  "id": "su11_b7_n_mc19",
                  "question": "Bản hiệp ước nào năm 1884 đã đánh dấu việc triều đình nhà Nguyễn chính thức đầu hàng, thừa nhận quyền bảo hộ của thực dân Pháp trên toàn cõi Việt Nam?",
                  "options": [
                    "Hiệp ước Pa-tơ-nốt (Patenôtre)",
                    "Hiệp ước Nhâm Tuất (1862)",
                    "Hiệp ước Giáp Tuất (1874)",
                    "Hiệp ước Hác-măng (1883)"
                  ],
                  "correct": 0,
                  "explanation": "Hiệp ước Pa-tơ-nốt (6/6/1884) đặt nền bảo hộ của Pháp trên toàn lãnh thổ Việt Nam."
                },
                {
                  "id": "su11_b7_n_mc20",
                  "question": "Điểm chung về nghệ thuật quân sự nổi bật trong kháng chiến chống Tống (1075–1077) và chống Mông – Nguyên (1258–1288) là gì?",
                  "options": [
                    "Kết hợp linh hoạt giữa phòng ngự chủ động, rút lui chiến lược và phản công quyết định",
                    "Chỉ sử dụng lối đánh trực diện trên chiến trường đồng bằng",
                    "Luôn chủ động đưa quân sang đánh chiếm kinh đô đối phương",
                    "Không sử dụng chiến thuật thủy chiến trên sông"
                  ],
                  "correct": 0,
                  "explanation": "Cả nhà Lý và nhà Trần đều biết chọn thời cơ, kết hợp đánh phá hậu cần với trận quyết chiến chiến lược."
                },
                {
                  "id": "su11_b7_n_mc21",
                  "question": "Tác phẩm nào của Trần Quốc Tuấn được viết để khích lệ tinh thần chiến đấu của tướng sĩ trước cuộc kháng chiến chống quân Nguyên lần thứ hai (1285)?",
                  "options": [
                    "Hịch tướng sĩ",
                    "Bình Ngô đại cáo",
                    "Nam quốc sơn hà",
                    "Chiếu dời đô"
                  ],
                  "correct": 0,
                  "explanation": "Hịch tướng sĩ là áng thiên cổ hùng văn khơi dậy lòng yêu nước và ý chí quyết chiến của quân sĩ nhà Trần."
                },
                {
                  "id": "su11_b7_n_mc22",
                  "question": "Yếu tố nào dưới đây KHÔNG phải là nguyên nhân thắng lợi của các cuộc kháng chiến chống ngoại xâm trong lịch sử Việt Nam?",
                  "options": [
                    "Sự vượt trội tuyệt đối về tiềm lực kinh tế và quân số so với kẻ thù",
                    "Tính chất chính nghĩa của cuộc chiến tranh bảo vệ Tổ quốc",
                    "Khối đại đoàn kết toàn dân tộc từ triều đình đến nhân dân",
                    "Nghệ thuật quân sự độc đáo, lấy ít địch nhiều, lấy yếu thắng mạnh"
                  ],
                  "correct": 0,
                  "explanation": "Trong hầu hết các cuộc kháng chiến, quân dân ta luôn ở thế 'lấy ít địch nhiều' chứ không vượt trội về quân số."
                },
                {
                  "id": "su11_b7_n_mc23",
                  "question": "Thất bại của An Dương Vương (179 TCN) và nhà Nguyễn (1884) để lại bài học cảnh tỉnh sâu sắc nhất về vấn đề gì?",
                  "options": [
                    "Luôn đề cao cảnh giác trước âm mưu của kẻ thù và giữ vững sự đoàn kết nội bộ, lòng dân",
                    "Tuyệt đối không được xây dựng thành lũy kiên cố",
                    "Không nên giao thương buôn bán với các nước láng giềng",
                    "Phải thay đổi kinh đô liên tục để tránh bị tấn công"
                  ],
                  "correct": 0,
                  "explanation": "Mất cảnh giác, chia rẽ nội bộ và xa rời nhân dân là nguyên nhân trực tiếp dẫn đến mất nước."
                },
                {
                  "id": "su11_b7_n_mc24",
                  "question": "Việc nhà nước ta hiện nay thực hiện chính sách quốc phòng toàn dân, bảo vệ chủ quyền biển đảo kế thừa trực tiếp bài học nào từ lịch sử chống ngoại xâm?",
                  "options": [
                    "Xây dựng lực lượng vũ trang gắn bó mật thiết với nhân dân và coi trọng vị trí địa chiến lược Biển Đông",
                    "Chỉ tập trung phòng thủ ở khu vực biên giới đất liền phía Bắc",
                    "Phó mặc việc bảo vệ chủ quyền cho các tổ chức quốc tế",
                    "Tái lập nguyên xi hệ thống cọc gỗ thời trung đại"
                  ],
                  "correct": 0,
                  "explanation": "Thế trận quốc phòng toàn dân và an ninh nhân dân trên cả đất liền lẫn Biển Đông là sự kế thừa sáng tạo truyền thống dân tộc."
                }
              ],
              "tf": [
                {
                  "id": "su11_b7_n_tf1",
                  "context": "Tư liệu: Lê Hoàn (981) và Trần Quốc Tuấn (1288) đều vận dụng kinh nghiệm trận Bạch Đằng năm 938 của Ngô Quyền.",
                  "statements": [
                    {
                      "text": "Cả ba trận Bạch Đằng đều lợi dụng quy luật thủy triều lên xuống.",
                      "answer": true,
                      "explanation": "Các danh tướng đều tận dụng địa hình sông nước và thủy triều."
                    },
                    {
                      "text": "Trận Bạch Đằng năm 1288 diễn ra trong kháng chiến chống quân Tống.",
                      "answer": false,
                      "explanation": "Năm 1288 là chống quân Nguyên lần thứ 3."
                    },
                    {
                      "text": "Lý Thường Kiệt cũng sử dụng bãi cọc Bạch Đằng để đánh tan quân Tống năm 1077.",
                      "answer": false,
                      "explanation": "Lý Thường Kiệt lập phòng tuyến trên sông Như Nguyệt (sông Cầu)."
                    },
                    {
                      "text": "Việc kế thừa bài học lịch sử giúp nghệ thuật quân sự Đại Việt ngày càng hoàn thiện.",
                      "answer": true,
                      "explanation": "Truyền thống đánh giặc giữ nước được đúc kết và phát huy qua nhiều thế hệ."
                    }
                  ]
                },
                {
                  "id": "su11_b7_n_tf2",
                  "context": "Tư liệu: Việt Nam nằm ở vị trí ngã tư đường giao thông quốc tế, là cầu nối giữa lục địa Á – Âu với châu Đại Dương, giữa Thái Bình Dương và Ấn Độ Dương.",
                  "statements": [
                    {
                      "text": "a) Vị trí địa chiến lược thuận lợi giúp Việt Nam sớm giao lưu kinh tế, văn hóa với thế giới bên ngoài.",
                      "answer": true,
                      "explanation": "Đúng. Việt Nam nằm trên tuyến giao thương hàng hải quốc tế nhộn nhịp từ rất sớm."
                    },
                    {
                      "text": "b) Chính vị trí địa chiến lược này khiến Việt Nam thường xuyên trở thành mục tiêu bành trướng của các đế chế lớn.",
                      "answer": true,
                      "explanation": "Đúng. Việt Nam là bàn đạp quan trọng để kiểm soát Đông Nam Á và Biển Đông."
                    },
                    {
                      "text": "c) Trong lịch sử trước năm 1945, Việt Nam chỉ phải đối phó với các cuộc xâm lược từ phương Tây.",
                      "answer": false,
                      "explanation": "Sai. Phần lớn các cuộc chiến tranh bảo vệ Tổ quốc trước 1858 là chống các triều đại phong kiến phương Bắc và Xiêm."
                    },
                    {
                      "text": "d) Biển Đông không đóng vai trò gì trong vị trí địa chiến lược của Việt Nam.",
                      "answer": false,
                      "explanation": "Sai. Biển Đông là mặt trận hàng hải chiến lược sống còn của Việt Nam."
                    }
                  ]
                },
                {
                  "id": "su11_b7_n_tf3",
                  "context": "Tư liệu: Cuộc kháng chiến chống Tống thời Lý (1075–1077) dưới sự chỉ huy của Thái úy Lý Thường Kiệt là một mẫu mực về nghệ thuật quân sự chủ động.",
                  "statements": [
                    {
                      "text": "a) Năm 1075, Lý Thường Kiệt thực hiện chủ trương 'Ngồi yên đợi giặc không bằng đem quân đánh trước để chặn mũi nhọn của giặc'.",
                      "answer": true,
                      "explanation": "Đúng. Đó là tư tưởng 'Tiên phát chế nhân' nổi tiếng của Lý Thường Kiệt."
                    },
                    {
                      "text": "b) Cuộc tập kích năm 1075 đã đánh vào thành Ung Châu, Khâm Châu và Liêm Châu của nhà Tống.",
                      "answer": true,
                      "explanation": "Đúng. Quân Lý phá hủy hệ thống kho tàng hậu cần của địch tại 3 châu này."
                    },
                    {
                      "text": "c) Phòng tuyến sông Như Nguyệt dài khoảng 100 km được đắp bằng đất, có đóng cọc tre dày đặc.",
                      "answer": true,
                      "explanation": "Đúng. Phòng tuyến Như Nguyệt đã chặn đứng hoàn toàn đại quân Quách Quỳ."
                    },
                    {
                      "text": "d) Kết thúc kháng chiến, nhà Lý đòi nhà Tống phải cắt nhượng toàn bộ vùng Lưỡng Quảng.",
                      "answer": false,
                      "explanation": "Sai. Nhà Lý chủ động giảng hòa để quân Tống rút về nước, giữ vững biên giới Đại Việt."
                    }
                  ]
                },
                {
                  "id": "su11_b7_n_tf4",
                  "context": "Tư liệu: Trong 30 năm (1258–1288), quân dân nhà Trần đã ba lần đánh bại đế quốc Mông – Nguyên hùng mạnh nhất thế giới lúc bấy giờ.",
                  "statements": [
                    {
                      "text": "a) Cả ba lần kháng chiến, nhà Trần đều chủ động rút khỏi kinh thành Thăng Long theo kế sách 'vườn không nhà trống'.",
                      "answer": true,
                      "explanation": "Đúng. Kế sách này làm quân Mông – Nguyên chiếm được thành trống nhưng cạn kiệt lương thực."
                    },
                    {
                      "text": "b) Hội nghị Bình Than (1282) và Hội nghị Diên Hồng (1285) thể hiện khối đoàn kết chặt chẽ từ vương hầu đến bô lão nhân dân.",
                      "answer": true,
                      "explanation": "Đúng. Toàn dân Đại Việt từ trên xuống dưới đều đồng lòng kháng chiến."
                    },
                    {
                      "text": "c) Chiến thắng Bạch Đằng năm 1288 do Trần Quốc Tuấn chỉ huy đã bắt sống tướng giặc Thoát Hoan.",
                      "answer": false,
                      "explanation": "Sai. Tại Bạch Đằng 1288, quân Trần bắt sống Ô Mã Nhi; còn Thoát Hoan phải chui vào ống đồng chạy trốn về nước."
                    },
                    {
                      "text": "d) Chiến thắng Vân Đồn của Trần Khánh Dư năm 1288 đã cắt đứt nguồn tiếp tế lương thực đường biển của quân Nguyên.",
                      "answer": true,
                      "explanation": "Đúng. Đoàn thuyền lương của Trương Văn Hổ bị tiêu diệt hoàn toàn tại Vân Đồn."
                    }
                  ]
                },
                {
                  "id": "su11_b7_n_tf5",
                  "context": "Tư liệu: Cuối thế kỉ XVIII, phong trào Tây Sơn dưới sự lãnh đạo của Nguyễn Huệ đã liên tiếp lập nên hai chiến công chống ngoại xâm hiển hách.",
                  "statements": [
                    {
                      "text": "a) Đầu năm 1785, Nguyễn Huệ đánh tan 5 vạn quân Xiêm tại trận Rạch Gầm – Xoài Mút trên sông Tiền.",
                      "answer": true,
                      "explanation": "Đúng. Đây là một trong những trận thủy chiến lớn nhất trong lịch sử Việt Nam."
                    },
                    {
                      "text": "b) Cuối năm 1788, 29 vạn quân Thanh do Tôn Sĩ Nghị chỉ huy tiến vào Thăng Long theo lời cầu cứu của Lê Chiêu Thống.",
                      "answer": true,
                      "explanation": "Đúng. Lê Chiêu Thống rước quân Thanh về giày xéo đất nước."
                    },
                    {
                      "text": "c) Cuộc hành quân thần tốc của vua Quang Trung ra Bắc diễn ra trong vòng một năm mới tới Thăng Long.",
                      "answer": false,
                      "explanation": "Sai. Cuộc hành quân và đại phá quân Thanh diễn ra thần tốc chỉ trong hơn 1 tháng (từ cuối tháng 11 âm lịch đến mùng 5 Tết Kỷ Dậu 1789)."
                    },
                    {
                      "text": "d) Chiến thắng Ngọc Hồi – Đống Đa (1789) đã bảo vệ vững chắc nền độc lập dân tộc trước âm mưu xâm lược của nhà Thanh.",
                      "answer": true,
                      "explanation": "Đúng. Nhà Thanh từ bỏ hoàn toàn mưu đồ xâm chiếm Đại Việt."
                    }
                  ]
                },
                {
                  "id": "su11_b7_n_tf6",
                  "context": "Tư liệu: Phân tích nguyên nhân không thành công của các cuộc kháng chiến chống Triệu Đà (179 TCN), chống Minh (1406–1407) và chống Pháp (1858–1884).",
                  "statements": [
                    {
                      "text": "a) Triều đình nhà Hồ không xây dựng được khối đoàn kết toàn dân vì các cải cách trước đó chưa giải quyết triệt để mâu thuẫn xã hội.",
                      "answer": true,
                      "explanation": "Đúng. Chính sách của nhà Hồ còn gây bất bình trong một bộ phận quý tộc Trần và nhân dân."
                    },
                    {
                      "text": "b) Trong kháng chiến chống Pháp (1858–1884), triều đình Huế luôn ủng hộ và phối hợp chặt chẽ với các cuộc khởi nghĩa của nhân dân như Trương Định, Nguyễn Trung Trực.",
                      "answer": false,
                      "explanation": "Sai. Triều đình Huế ra lệnh bãi binh, cắt đất cầu hòa và thậm chí ngăn cản phong trào kháng chiến của nhân dân."
                    },
                    {
                      "text": "c) An Dương Vương mất nước Âu Lạc một phần do tin vào kế hòa hoãn và gả con gái cho con trai Triệu Đà.",
                      "answer": true,
                      "explanation": "Đúng. Sự mất cảnh giác này khiến bí mật quân sự Cổ Loa bị lộ."
                    },
                    {
                      "text": "d) Điểm chung của cả ba cuộc kháng chiến thất bại này là sự chênh lệch quá lớn về địa hình bất lợi cho phòng thủ.",
                      "answer": false,
                      "explanation": "Sai. Nguyên nhân chủ yếu nằm ở đường lối lãnh đạo sai lầm và không phát huy được sức mạnh toàn dân."
                    }
                  ]
                },
                {
                  "id": "su11_b7_n_tf7",
                  "context": "Tư liệu: 'Xã tắc hai phen chồn ngựa đá / Non sông nghìn thuở vững âu vàng' (Trần Nhân Tông).",
                  "statements": [
                    {
                      "text": "a) Hai câu thơ trên ca ngợi thắng lợi của quân dân nhà Trần trong cuộc kháng chiến chống quân Nguyên.",
                      "answer": true,
                      "explanation": "Đúng. Vua Trần Nhân Tông sáng tác hai câu thơ này sau chiến thắng Bạch Đằng 1288."
                    },
                    {
                      "text": "b) Cụm từ 'hai phen chồn ngựa đá' gợi nhắc đến việc quân xâm lược Mông – Nguyên liên tiếp bị đánh bại.",
                      "answer": true,
                      "explanation": "Đúng. Chỉ sự thất bại thảm hại của giặc Nguyên trước sức mạnh Đại Việt."
                    },
                    {
                      "text": "c) Sau chiến thắng năm 1288, nhà Trần không cần phải lo đến việc khôi phục kinh tế đất nước.",
                      "answer": false,
                      "explanation": "Sai. Sau chiến tranh, nhà Trần chú trọng khôi phục sản xuất, khoan thư sức dân."
                    },
                    {
                      "text": "d) Chiến thắng của nhà Trần đã góp phần ngăn chặn làn sóng bành trướng của đế quốc Nguyên xuống Đông Nam Á.",
                      "answer": true,
                      "explanation": "Đúng. Đại Việt là lá chắn vững chắc bảo vệ khu vực trước vó ngựa Mông – Nguyên."
                    }
                  ]
                },
                {
                  "id": "su11_b7_n_tf8",
                  "context": "Tư liệu: Giá trị của các bài học lịch sử chống ngoại xâm trong sự nghiệp xây dựng và bảo vệ Tổ quốc Việt Nam hiện nay.",
                  "statements": [
                    {
                      "text": "a) Bài học củng cố khối đại đoàn kết toàn dân tộc là cơ sở để huy động sức mạnh tổng hợp bảo vệ Tổ quốc.",
                      "answer": true,
                      "explanation": "Đúng. Đoàn kết toàn dân luôn là nguồn sức mạnh vô địch."
                    },
                    {
                      "text": "b) Nghệ thuật 'lấy ít địch nhiều', kết hợp đấu tranh quân sự với ngoại giao vẫn còn nguyên giá trị trong đường lối quốc phòng hòa bình hiện nay.",
                      "answer": true,
                      "explanation": "Đúng. Việt Nam kết hợp sức mạnh quân sự tự vệ với ngoại giao cây tre mềm dẻo, kiên quyết."
                    },
                    {
                      "text": "c) Trong thời đại công nghệ cao hiện nay, tinh thần yêu nước của nhân dân không còn đóng vai trò quan trọng như trước.",
                      "answer": false,
                      "explanation": "Sai. Con người và lòng yêu nước vẫn là nhân tố quyết định bên cạnh vũ khí, trang bị hiện đại."
                    },
                    {
                      "text": "d) Việc giáo dục truyền thống chống ngoại xâm giúp thế hệ trẻ nâng cao trách nhiệm bảo vệ chủ quyền biển đảo và biên giới quốc gia.",
                      "answer": true,
                      "explanation": "Đúng. Nhận thức đúng lịch sử bồi đắp ý thức công dân và trách nhiệm bảo vệ Tổ quốc."
                    }
                  ]
                }
              ],
              "short": []
            }
          }
        },
        {
          "id": "bai8",
          "title": "Bài 8: Một số cuộc khởi nghĩa và chiến tranh giải phóng (TK III TCN – cuối TK XIX)",
          "summaryHtml": "\n            <h3 class=\"font-bold text-slate-900\">1. Khởi nghĩa thời Bắc thuộc</h3>\n            <ul class=\"list-disc pl-5 space-y-1\">\n              <li><b>Hai Bà Trưng (40–43):</b> Chống nhà Đông Hán, mở đầu cuộc đấu tranh giành độc lập lâu dài.</li>\n              <li><b>Bà Triệu (248):</b> Chống nhà Ngô ở Cửu Chân (Thanh Hóa).</li>\n              <li><b>Lý Bí (542–602):</b> Chống nhà Lương, lập nước <b>Vạn Xuân</b> (544), Triệu Quang Phục tiếp tục kháng chiến.</li>\n              <li><b>Mai Thúc Loan &amp; Phùng Hưng (TK VIII):</b> Chống nhà Đường, từng làm chủ thành Tống Bình.</li>\n            </ul>\n            <h3 class=\"font-bold text-slate-900 mt-3\">2. Khởi nghĩa Lam Sơn (1418–1427)</h3>\n            <p>Lê Lợi dựng cờ ở Thanh Hóa (1418), vượt giai đoạn khó khăn (3 lần rút lên núi Chí Linh), chuyển hướng vào Nghệ An (1424), thắng lớn ở <b>Tốt Động – Chúc Động</b> (1426) và <b>Chi Lăng – Xương Giang</b> (1427), chấm dứt 20 năm đô hộ của nhà Minh.</p>\n            <h3 class=\"font-bold text-slate-900 mt-3\">3. Phong trào Tây Sơn (1771–1789)</h3>\n            <p>Thực hiện nhiệm vụ kép: lật đổ chính quyền chúa Nguyễn (1777) và chúa Trịnh (1786) để bước đầu thống nhất đất nước, đồng thời đánh tan quân xâm lược Xiêm (1785) và Thanh (1789).</p>\n        ",
          "levels": {
            "hieu": {
              "mc": [
                {
                  "id": "su11_b8_h_mc1",
                  "question": "Khởi nghĩa nào mở đầu phong trào đấu tranh vũ trang giành độc lập thời kì Bắc thuộc?",
                  "options": [
                    "Khởi nghĩa Hai Bà Trưng (40–43)",
                    "Khởi nghĩa Bà Triệu (248)",
                    "Khởi nghĩa Lý Bí (542)",
                    "Khởi nghĩa Phùng Hưng (TK VIII)"
                  ],
                  "correct": 0,
                  "explanation": "Hai Bà Trưng nổi dậy năm 40 chống nhà Đông Hán, là cuộc khởi nghĩa lớn đầu tiên thời Bắc thuộc."
                },
                {
                  "id": "su11_b8_h_mc2",
                  "question": "Năm 544, sau khi đánh đuổi quân Lương, Lý Bí lên ngôi hoàng đế và đặt tên nước là gì?",
                  "options": [
                    "Vạn Xuân",
                    "Đại Cồ Việt",
                    "Đại Ngu",
                    "Âu Lạc"
                  ],
                  "correct": 0,
                  "explanation": "Lý Nam Đế đặt tên nước là Vạn Xuân với mong muốn đất nước trường tồn."
                },
                {
                  "id": "su11_b8_h_mc3",
                  "question": "Chiến thắng quyết định nào buộc quân Minh phải tham gia Hội thề Đông Quan (12/1427) rút quân về nước?",
                  "options": [
                    "Chi Lăng – Xương Giang",
                    "Bạch Đằng",
                    "Rạch Gầm – Xoài Mút",
                    "Đông Bộ Đầu"
                  ],
                  "correct": 0,
                  "explanation": "Tháng 10/1427, nghĩa quân Lam Sơn đập tan viện binh của Liễu Thăng ở Chi Lăng – Xương Giang."
                },
                {
                  "id": "su11_b8_h_mc4",
                  "question": "Cuộc khởi nghĩa nào năm 248 do Triệu Thị Trinh lãnh đạo đã làm rung chuyển chính quyền đô hộ nhà Ngô?",
                  "options": [
                    "Khởi nghĩa Bà Triệu",
                    "Khởi nghĩa Hai Bà Trưng",
                    "Khởi nghĩa Mai Thúc Loan",
                    "Khởi nghĩa Phùng Hưng"
                  ],
                  "correct": 0,
                  "explanation": "Năm 248, Bà Triệu (Triệu Thị Trinh) lãnh đạo nhân dân Cửu Chân nổi dậy chống nhà Ngô."
                },
                {
                  "id": "su11_b8_h_mc5",
                  "question": "Sau khi Lý Bí rút vào động Khuất Lão, ai là người tiếp tục chỉ huy cuộc kháng chiến chống quân Lương và giành thắng lợi với chiến thuật du kích ở đầm Dạ Trạch?",
                  "options": [
                    "Triệu Quang Phục",
                    "Phùng Hưng",
                    "Mai Thúc Loan",
                    "Khúc Thừa Dụ"
                  ],
                  "correct": 0,
                  "explanation": "Triệu Quang Phục (Triệu Việt Vương) lập căn cứ ở đầm Dạ Trạch (Hưng Yên), đánh bại quân Lương năm 550."
                },
                {
                  "id": "su11_b8_h_mc6",
                  "question": "Hai cuộc khởi nghĩa tiêu biểu chống lại ách thống trị của nhà Đường trong thế kỉ VIII là cuộc khởi nghĩa nào?",
                  "options": [
                    "Khởi nghĩa Mai Thúc Loan và khởi nghĩa Phùng Hưng",
                    "Khởi nghĩa Hai Bà Trưng và khởi nghĩa Bà Triệu",
                    "Khởi nghĩa Lý Bí và khởi nghĩa Lam Sơn",
                    "Khởi nghĩa Trần Ngỗi và khởi nghĩa Trần Quý Khoáng"
                  ],
                  "correct": 0,
                  "explanation": "Mai Thúc Loan (đầu TK VIII) và Phùng Hưng (cuối TK VIII) là hai cuộc khởi nghĩa lớn chống nhà Đường."
                },
                {
                  "id": "su11_b8_h_mc7",
                  "question": "Lãnh tụ tối cao của cuộc khởi nghĩa Lam Sơn (1418–1427) chống quân Minh là ai?",
                  "options": [
                    "Lê Lợi",
                    "Nguyễn Nhạc",
                    "Hồ Quý Ly",
                    "Trần Quốc Tuấn"
                  ],
                  "correct": 0,
                  "explanation": "Lê Lợi là người dựng cờ khởi nghĩa ở Lam Sơn (Thanh Hóa) năm 1418 và lãnh đạo đến thắng lợi hoàn toàn."
                },
                {
                  "id": "su11_b8_h_mc8",
                  "question": "Sự kiện nào năm 1416 thể hiện quyết tâm sắt đá của Lê Lợi và các hào kiệt trước khi phát động khởi nghĩa Lam Sơn?",
                  "options": [
                    "Hội thề Lũng Nhai",
                    "Hội nghị Diên Hồng",
                    "Hội thề Đông Quan",
                    "Hội nghị Bình Than"
                  ],
                  "correct": 0,
                  "explanation": "Năm 1416, Lê Lợi cùng 18 vị hào kiệt tổ chức Hội thề Lũng Nhai (Thanh Hóa) nguyện đồng lòng đánh giặc Minh."
                },
                {
                  "id": "su11_b8_h_mc9",
                  "question": "Ai là tác giả của bản 'Bình Ngô đại cáo' — áng thiên cổ hùng văn tổng kết thắng lợi của cuộc khởi nghĩa Lam Sơn?",
                  "options": [
                    "Nguyễn Trãi",
                    "Lê Lai",
                    "Nguyễn Chích",
                    "Ngô Thì Nhậm"
                  ],
                  "correct": 0,
                  "explanation": "Nguyễn Trãi thay lời Lê Lợi viết Bình Ngô đại cáo (1428), khẳng định nền độc lập vững chắc của Đại Việt."
                },
                {
                  "id": "su11_b8_h_mc10",
                  "question": "Phong trào Tây Sơn cuối thế kỉ XVIII bùng nổ ở vùng đất nào và do ai lãnh đạo?",
                  "options": [
                    "Ấp Tây Sơn (Bình Định) do ba anh em Nguyễn Nhạc, Nguyễn Huệ, Nguyễn Lữ lãnh đạo",
                    "Lam Sơn (Thanh Hóa) do Lê Lợi và Nguyễn Trãi lãnh đạo",
                    "Đường Lâm (Hà Nội) do Phùng Hưng lãnh đạo",
                    "Mê Linh (Hà Nội) do Hai Bà Trưng lãnh đạo"
                  ],
                  "correct": 0,
                  "explanation": "Năm 1771, ba anh em Nguyễn Nhạc, Nguyễn Huệ, Nguyễn Lữ dựng cờ khởi nghĩa ở Tây Sơn thượng đạo (nay thuộc Gia Lai/Bình Định)."
                },
                {
                  "id": "su11_b8_h_mc11",
                  "question": "Trong nước, phong trào Tây Sơn đã lần lượt lật đổ những chính quyền phong kiến nào để tạo cơ sở thống nhất đất nước?",
                  "options": [
                    "Chúa Nguyễn ở Đàng Trong, chúa Trịnh và vua Lê ở Đàng Ngoài",
                    "Triều Hồ và quân đô hộ nhà Minh",
                    "Chính quyền nhà Mạc và nhà Nguyễn",
                    "Chính quyền đô hộ nhà Hán và nhà Ngô"
                  ],
                  "correct": 0,
                  "explanation": "Tây Sơn đã xóa bỏ ranh giới sông Gianh chia cắt Đàng Trong – Đàng Ngoài qua việc lật đổ các tập đoàn Nguyễn, Trịnh, Lê."
                },
                {
                  "id": "su11_b8_h_mc12",
                  "question": "Bài học lịch sử chung rút ra từ các cuộc khởi nghĩa và chiến tranh giải phóng dân tộc (TK III TCN – cuối TK XIX) là gì?",
                  "options": [
                    "Bài học về xây dựng lực lượng, củng cố khối đại đoàn kết toàn dân và nghệ thuật quân sự sáng tạo",
                    "Chỉ cần dựa vào lực lượng quân đội chính quy, không cần sự tham gia của nông dân",
                    "Luôn chọn cách hòa hoãn dài lâu thay vì đấu tranh giành độc lập",
                    "Chỉ phát động khởi nghĩa ở vùng đồng bằng, tránh xa miền núi"
                  ],
                  "correct": 0,
                  "explanation": "Xây dựng lực lượng, đoàn kết toàn dân và nghệ thuật quân sự linh hoạt là 3 bài học lớn xuyên suốt lịch sử."
                }
              ],
              "tf": [
                {
                  "id": "su11_b8_h_tf1",
                  "context": "Tư liệu: Trong hơn 1000 năm Bắc thuộc, nhân dân Việt Nam liên tục vùng lên đấu tranh giành lại độc lập, mở đầu là khởi nghĩa Hai Bà Trưng (năm 40).",
                  "statements": [
                    {
                      "text": "a) Khởi nghĩa Hai Bà Trưng (40–43) đã đánh đuổi thái thú Tô Định và giành lại chính quyền tự chủ trong gần 3 năm.",
                      "answer": true,
                      "explanation": "Đúng. Hai Bà Trưng làm chủ Giao Chỉ, Cửu Chân, Nhật Nam và xưng vương tại Mê Linh."
                    },
                    {
                      "text": "b) Câu nói 'Tôi chỉ muốn cưỡi cơn gió mạnh, đạp luồng sóng dữ...' gắn liền với hình tượng Bà Triệu (248).",
                      "answer": true,
                      "explanation": "Đúng. Câu nói thể hiện chí khí hiên ngang của Triệu Thị Trinh."
                    },
                    {
                      "text": "c) Nhà nước Vạn Xuân do Lý Bí thành lập năm 544 đã tồn tại được gần 60 năm trước khi bị nhà Tùy xâm lược.",
                      "answer": true,
                      "explanation": "Đúng. Nước Vạn Xuân tồn tại từ 544 đến 602."
                    },
                    {
                      "text": "d) Cả hai cuộc khởi nghĩa của Mai Thúc Loan và Phùng Hưng đều chống lại ách đô hộ của nhà Minh.",
                      "answer": false,
                      "explanation": "Sai. Mai Thúc Loan và Phùng Hưng đều khởi nghĩa chống chính quyền đô hộ nhà Đường (TK VIII)."
                    }
                  ]
                },
                {
                  "id": "su11_b8_h_tf2",
                  "context": "Tư liệu: Khởi nghĩa Lam Sơn (1418–1427) là cuộc chiến tranh giải phóng dân tộc vĩ đại, kết thúc 20 năm đô hộ tàn bạo của nhà Minh.",
                  "statements": [
                    {
                      "text": "a) Trong giai đoạn đầu (1418–1423), nghĩa quân Lam Sơn gặp nhiều khó khăn, 3 lần phải rút lên núi Chí Linh.",
                      "answer": true,
                      "explanation": "Đúng. Giai đoạn đầu lực lượng còn mỏng, Lê Lai từng liều mình cứu chúa."
                    },
                    {
                      "text": "b) Kế hoạch tiến quân vào giải phóng Nghệ An (1424) do tướng Nguyễn Chích đề xuất đã tạo ra bước ngoặt cho cuộc khởi nghĩa.",
                      "answer": true,
                      "explanation": "Đúng. Nghệ An trở thành căn cứ địa vững chắc để mở rộng vùng giải phóng."
                    },
                    {
                      "text": "c) Chiến thắng Chi Lăng – Xương Giang (10/1427) đã tiêu diệt hoàn toàn viện binh do Liễu Thăng và Mộc Thạnh chỉ huy.",
                      "answer": true,
                      "explanation": "Đúng. Liễu Thăng bị chém ở Chi Lăng, buộc Vương Thông ở Đông Quan phải xin hàng."
                    },
                    {
                      "text": "d) Sau Hội thề Đông Quan (12/1427), quân Minh vẫn tiếp tục ở lại chiếm đóng Thăng Long thêm 10 năm.",
                      "answer": false,
                      "explanation": "Sai. Tháng 1/1428, toàn bộ quân Minh rút về nước, Đại Việt hoàn toàn giải phóng."
                    }
                  ]
                },
                {
                  "id": "su11_b8_h_tf3",
                  "context": "Tư liệu: Phong trào Tây Sơn (cuối thế kỉ XVIII) khởi phát từ một cuộc khởi nghĩa nông dân đã phát triển thành phong trào dân tộc rộng lớn.",
                  "statements": [
                    {
                      "text": "a) Phong trào Tây Sơn bùng nổ năm 1771 nhằm chống lại sự thống trị thối nát của chính quyền chúa Nguyễn ở Đàng Trong.",
                      "answer": true,
                      "explanation": "Đúng. Khẩu hiệu ban đầu là 'lấy của nhà giàu chia cho dân nghèo'."
                    },
                    {
                      "text": "b) Với việc đánh đổ chúa Nguyễn, chúa Trịnh và vua Lê, phong trào Tây Sơn đã bước đầu đặt cơ sở cho sự thống nhất đất nước.",
                      "answer": true,
                      "explanation": "Đúng. Ranh giới chia cắt Đàng Trong – Đàng Ngoài kéo dài hơn 200 năm bị xóa bỏ."
                    },
                    {
                      "text": "c) Phong trào Tây Sơn chỉ hoạt động ở Đàng Trong, chưa bao giờ tiến quân ra Đàng Ngoài.",
                      "answer": false,
                      "explanation": "Sai. Từ 1786–1789, Nguyễn Huệ nhiều lần tiến quân ra Bắc, lật đổ họ Trịnh và đại phá quân Thanh."
                    },
                    {
                      "text": "d) Chiến công đánh tan quân Xiêm (1785) và quân Thanh (1789) khẳng định vai trò bảo vệ độc lập dân tộc của phong trào Tây Sơn.",
                      "answer": true,
                      "explanation": "Đúng. Tây Sơn vừa giải quyết mâu thuẫn xã hội vừa bảo vệ vững chắc Tổ quốc."
                    }
                  ]
                },
                {
                  "id": "su11_b8_h_tf4",
                  "context": "Tư liệu: Các cuộc khởi nghĩa và chiến tranh giải phóng từ thế kỉ III TCN đến cuối thế kỉ XIX để lại nhiều bài học quý báu cho sự nghiệp dựng nước và giữ nước.",
                  "statements": [
                    {
                      "text": "a) Các cuộc khởi nghĩa thời Bắc thuộc dù bị đàn áp nhưng đã chứng tỏ sức sống mãnh liệt và ý thức độc lập bất khuất của người Việt.",
                      "answer": true,
                      "explanation": "Đúng. Nhân dân ta không bao giờ chịu khuất phục trước âm mưu đồng hóa."
                    },
                    {
                      "text": "b) Tư tưởng 'lấy đại nghĩa để thắng hung tàn, lấy chí nhân để thay cường bạo' là nét nhân văn đặc sắc của khởi nghĩa Lam Sơn.",
                      "answer": true,
                      "explanation": "Đúng. Điều này thể hiện rõ trong Binh Ngô đại cáo của Nguyễn Trãi."
                    },
                    {
                      "text": "c) Bài học về nghệ thuật quân sự như 'lấy nhỏ thắng lớn', đánh du kích không còn giá trị trong thời kì hiện đại.",
                      "answer": false,
                      "explanation": "Sai. Những bài học đó đã được vận dụng sáng tạo trong kháng chiến chống Pháp, chống Mỹ và đến tận ngày nay."
                    },
                    {
                      "text": "d) Xây dựng căn cứ địa vững chắc và chớp thời cơ chiến lược là yếu tố quan trọng giúp khởi nghĩa đi đến thắng lợi.",
                      "answer": true,
                      "explanation": "Đúng. Từ Dạ Trạch, Lam Sơn đến Tây Sơn đều chứng minh tầm quan trọng của căn cứ địa và thời cơ."
                    }
                  ]
                }
              ],
              "short": []
            },
            "nho": {
              "mc": [
                {
                  "id": "su11_b8_n_mc1",
                  "question": "Ý nghĩa \"kép\" nổi bật nhất của phong trào Tây Sơn (1771–1789) là gì?",
                  "options": [
                    "Vừa lật đổ các tập đoàn phong kiến chia cắt đất nước, vừa đánh tan ngoại xâm Xiêm và Thanh",
                    "Vừa lập nước Vạn Xuân, vừa đánh đuổi quân Lương",
                    "Vừa chấm dứt 20 năm đô hộ nhà Minh, vừa lập nhà Hậu Lê",
                    "Vừa dẹp loạn 12 sứ quân, vừa kháng chiến chống Tống"
                  ],
                  "correct": 0,
                  "explanation": "Tây Sơn giải quyết cả hai nhiệm vụ thống nhất đất nước và bảo vệ độc lập dân tộc."
                },
                {
                  "id": "su11_b8_n_mc2",
                  "question": "Sau khi giành thắng lợi năm 40, Hai Bà Trưng đã đóng đô ở đâu và thực hiện chính sách gì đối với nhân dân?",
                  "options": [
                    "Đóng đô ở Mê Linh và miễn thuế 2 năm cho nhân dân",
                    "Đóng đô ở Cổ Loa và tăng thuế gấp đôi để nuôi quân",
                    "Đóng đô ở Hoa Lư và chia ruộng đất cho quý tộc Hán",
                    "Đóng đô ở Thăng Long và mở khoa thi Nho học"
                  ],
                  "correct": 0,
                  "explanation": "Trưng Trắc xưng vương, đóng đô ở Mê Linh và xá thuế 2 năm liền cho dân."
                },
                {
                  "id": "su11_b8_n_mc3",
                  "question": "Viên tướng nhà Hán nào đã đem đại quân sang đàn áp cuộc khởi nghĩa Hai Bà Trưng vào năm 42–43?",
                  "options": [
                    "Mã Viện",
                    "Lục Dận",
                    "Cao Biền",
                    "Trương Phụ"
                  ],
                  "correct": 0,
                  "explanation": "Năm 42, nhà Đông Hán sai Mã Viện đem quân thủy bộ sang đàn áp, đến năm 43 Hai Bà Trưng hy sinh."
                },
                {
                  "id": "su11_b8_n_mc4",
                  "question": "Cuộc khởi nghĩa Bà Triệu (248) bùng nổ đầu tiên ở địa bàn nào thuộc quận Cửu Chân?",
                  "options": [
                    "Vùng núi Nưa (Triệu Sơn, Thanh Hóa)",
                    "Vùng đất Đường Lâm (Sơn Tây, Hà Nội)",
                    "Vùng Nam Đàn (Nghệ An)",
                    "Vùng Mê Linh (Hà Nội)"
                  ],
                  "correct": 0,
                  "explanation": "Triệu Thị Trinh cùng anh là Triệu Quốc Đạt dựng cờ khởi nghĩa ở vùng núi Nưa (Thanh Hóa)."
                },
                {
                  "id": "su11_b8_n_mc5",
                  "question": "Tên nước 'Vạn Xuân' do Lý Bí đặt năm 544 mang ý nghĩa lịch sử gì?",
                  "options": [
                    "Mong muốn đất nước mãi mãi thanh bình, độc lập đến muôn đời",
                    "Kỉ niệm mùa xuân đầu tiên trồng lúa nước ở đồng bằng sông Hồng",
                    "Tên quê hương của dòng họ Lý ở Thái Bình",
                    "Thể hiện sự thần phục đối với triều đại nhà Lương"
                  ],
                  "correct": 0,
                  "explanation": "Quốc hiệu Vạn Xuân thể hiện khát vọng trường tồn, độc lập tự chủ ngang hàng với phương Bắc."
                },
                {
                  "id": "su11_b8_n_mc6",
                  "question": "Trong cuộc khởi nghĩa chống nhà Đường đầu thế kỉ VIII, Mai Thúc Loan đã liên kết lực lượng từ đâu để đánh chiếm thành Tống Bình?",
                  "options": [
                    "Liên kết với nhân dân nhiều châu vùng Hoan Châu, Ái Châu và cả Chăm-pa, Chân Lạp",
                    "Nhận viện trợ vũ khí từ thực dân phương Tây",
                    "Chỉ dựa vào lực lượng gia binh trong họ tộc ở Nghệ An",
                    "Hợp tác với quân đội nhà Tùy từ phương Bắc"
                  ],
                  "correct": 0,
                  "explanation": "Mai Thúc Loan (Mai Hắc Đế) tập hợp đông đảo nhân dân và liên kết với Chăm-pa, Chân Lạp đánh đuổi quân Đường."
                },
                {
                  "id": "su11_b8_n_mc7",
                  "question": "Sau khi đánh chiếm thành Tống Bình và giành quyền tự chủ (khoảng năm 776–791), Phùng Hưng được nhân dân tôn kính gọi là gì?",
                  "options": [
                    "Bố Cái Đại Vương",
                    "Dạ Trạch Vương",
                    "Mai Hắc Đế",
                    "Bình Định Vương"
                  ],
                  "correct": 0,
                  "explanation": "Nhân dân nhớ ơn Phùng Hưng đã tôn ông làm Bố Cái Đại Vương (như cha mẹ của dân)."
                },
                {
                  "id": "su11_b8_n_mc8",
                  "question": "Chính sách cai trị thâm độc nào của nhà Minh (1407–1427) nhằm thủ tiêu nền văn hóa lâu đời của Đại Việt?",
                  "options": [
                    "Đục bia đá, đốt sách quý, bắt dân mặc trang phục và theo phong tục Trung Hoa",
                    "Xây dựng nhiều trường học chữ Quốc ngữ trên cả nước",
                    "Khuyến khích nhân dân giữ nguyên lễ hội và y phục truyền thống",
                    "Cấp đất miễn thuế cho các sĩ phu yêu nước"
                  ],
                  "correct": 0,
                  "explanation": "Nhà Minh thực hiện chính sách đồng hóa tàn bạo: tịch thu, đốt hủy sách vở, phá hủy di tích văn hóa Đại Việt."
                },
                {
                  "id": "su11_b8_n_mc9",
                  "question": "Trước khi khởi nghĩa Lam Sơn bùng nổ, hai cuộc khởi nghĩa tiêu biểu nào của quý tộc nhà Trần đã diễn ra từ 1407 đến 1414?",
                  "options": [
                    "Khởi nghĩa Trần Ngỗi (1407–1409) và khởi nghĩa Trần Quý Khoáng (1409–1414)",
                    "Khởi nghĩa Phan Bá Vành và khởi nghĩa Lê Duy Mật",
                    "Khởi nghĩa Hoàng Hoa Thám và khởi nghĩa Phan Đình Phùng",
                    "Khởi nghĩa Nông Văn Vân và khởi nghĩa Cao Bá Quát"
                  ],
                  "correct": 0,
                  "explanation": "Trần Ngỗi và Trần Quý Khoáng đã lãnh đạo phong trào kháng Minh đầu thế kỉ XV nhưng đều bị đàn áp."
                },
                {
                  "id": "su11_b8_n_mc10",
                  "question": "Trong giai đoạn khó khăn nhất của khởi nghĩa Lam Sơn (1418–1423), sự kiện 'tạm hòa hoãn với quân Minh' vào năm 1423 nhằm mục đích gì?",
                  "options": [
                    "Tranh thủ thời gian củng cố lực lượng, tích trữ lương thảo và tìm hướng tiến công mới",
                    "Chính thức đầu hàng, nhận chức quan của triều đình nhà Minh",
                    "Giải tán toàn bộ nghĩa quân về làm ruộng",
                    "Chờ quân Chiêm Thành sang đánh hộ quân Minh"
                  ],
                  "correct": 0,
                  "explanation": "Mùa hè 1423, Lê Lợi chủ động tạm hòa để đưa quân về căn cứ Lam Sơn củng cố lực lượng."
                },
                {
                  "id": "su11_b8_n_mc11",
                  "question": "Ai là người đề xuất kế hoạch chiến lược 'rời vùng rừng núi Thanh Hóa, tiến vào giải phóng Nghệ An' cho nghĩa quân Lam Sơn cuối năm 1424?",
                  "options": [
                    "Nguyễn Chích",
                    "Nguyễn Xí",
                    "Đinh Lễ",
                    "Phạm Văn Xảo"
                  ],
                  "correct": 0,
                  "explanation": "Nguyễn Chích hiến kế đánh chiếm Nghệ An — nơi hiểm yếu, đất rộng người đông — làm bàn đạp tiến ra Bắc."
                },
                {
                  "id": "su11_b8_n_mc12",
                  "question": "Tháng 11/1426, nghĩa quân Lam Sơn đã giáng cho 5 vạn quân Minh do Vương Thông chỉ huy thất bại nặng nề tại trận đánh nào?",
                  "options": [
                    "Trận Tốt Động – Chúc Động (Chương Mỹ, Hà Nội)",
                    "Trận Chi Lăng (Lạng Sơn)",
                    "Trận Rạch Gầm – Xoài Mút (Tiền Giang)",
                    "Trận Bạch Đằng (Quảng Ninh)"
                  ],
                  "correct": 0,
                  "explanation": "Chiến thắng Tốt Động – Chúc Động buộc quân Minh rút về cố thủ trong thành Đông Quan."
                },
                {
                  "id": "su11_b8_n_mc13",
                  "question": "Trong chiến dịch Chi Lăng – Xương Giang (10/1427), nghĩa quân Lam Sơn đã thực hiện nghệ thuật quân sự xuất sắc nào?",
                  "options": [
                    "'Vây thành diệt viện' — vừa vây chặt Đông Quan vừa tiêu diệt hai đạo viện binh từ Trung Quốc sang",
                    "Đánh thẳng vào thành Đông Quan bất chấp thương vong",
                    "Rút toàn bộ quân về Thanh Hóa cố thủ",
                    "Dùng thuyền chiến đánh úp ngoài Biển Đông"
                  ],
                  "correct": 0,
                  "explanation": "Lê Lợi và Nguyễn Trãi chỉ đạo vây hãm Đông Quan kết hợp phục kích tiêu diệt viện binh Liễu Thăng ở Chi Lăng – Xương Giang."
                },
                {
                  "id": "su11_b8_n_mc14",
                  "question": "Kết thúc khởi nghĩa Lam Sơn, sự kiện nào ngày 10/12/1427 đã chính thức chấm dứt chiến tranh, mở đường cho quân Minh rút về nước?",
                  "options": [
                    "Hội thề Đông Quan",
                    "Hội thề Lũng Nhai",
                    "Hội nghị Bình Than",
                    "Hội nghị Diên Hồng"
                  ],
                  "correct": 0,
                  "explanation": "Tại Hội thề Đông Quan, Vương Thông cam kết rút hết quân về nước, thể hiện chính sách nhân đạo 'cấp thuyền, cấp ngựa' của nghĩa quân."
                },
                {
                  "id": "su11_b8_n_mc15",
                  "question": "Điểm khác biệt nổi bật về tính chất của khởi nghĩa Lam Sơn (1418–1427) so với các cuộc khởi nghĩa đầu thế kỉ XV (Trần Ngỗi, Trần Quý Khoáng) là gì?",
                  "options": [
                    "Phát triển thành cuộc chiến tranh giải phóng dân tộc có tính chất nhân dân rộng rãi và giành thắng lợi hoàn toàn",
                    "Chỉ có sự tham gia của tầng lớp quý tộc nhà Trần",
                    "Có sự hỗ trợ quân sự trực tiếp của các nước Đông Nam Á",
                    "Không sử dụng hoạt động binh vận, ngoại giao"
                  ],
                  "correct": 0,
                  "explanation": "Khởi nghĩa Lam Sơn quy tụ mọi tầng lớp nhân dân, kết hợp quân sự – chính trị – ngoại giao 'tâm công' đi đến thắng lợi trọn vẹn."
                },
                {
                  "id": "su11_b8_n_mc16",
                  "question": "Bối cảnh xã hội nào ở Đàng Trong giữa thế kỉ XVIII đã châm ngòi cho sự bùng nổ của phong trào Tây Sơn (1771)?",
                  "options": [
                    "Chính quyền chúa Nguyễn suy yếu, Trương Phúc Loan chuyên quyền, thuế khóa nặng nề khiến nhân dân cực khổ",
                    "Chúa Nguyễn mở rộng cải cách ruộng đất cho nông dân",
                    "Quân Thanh tràn vào xâm chiếm vùng Phú Xuân và Gia Định",
                    "Kinh tế Đàng Trong phát triển thịnh vượng bậc nhất lịch sử"
                  ],
                  "correct": 0,
                  "explanation": "Sự mục nát của chính quyền họ Nguyễn và nạn tham nhũng khiến nông dân, thương nhân, các dân tộc thiểu số đồng loạt nổi dậy."
                },
                {
                  "id": "su11_b8_n_mc17",
                  "question": "Đến năm 1783, lực lượng Tây Sơn đã hoàn thành nhiệm vụ nào ở Đàng Trong?",
                  "options": [
                    "Lật đổ cơ bản chính quyền chúa Nguyễn (chỉ còn Nguyễn Ánh chạy trốn)",
                    "Tiến ra Thăng Long lật đổ vua Lê – chúa Trịnh",
                    "Đánh tan 29 vạn quân Thanh ở Ngọc Hồi – Đống Đa",
                    "Đánh bại quân Xiêm tại Rạch Gầm – Xoài Mút"
                  ],
                  "correct": 0,
                  "explanation": "Từ 1776 đến 1783, quân Tây Sơn liên tiếp tiến công Gia Định, đánh đổ chính quyền họ Nguyễn."
                },
                {
                  "id": "su11_b8_n_mc18",
                  "question": "Tháng 6/1786, khi tiến quân ra Bắc với khẩu hiệu 'Phù Lê diệt Trịnh', Nguyễn Huệ đã thực hiện được mục tiêu gì?",
                  "options": [
                    "Lật đổ chính quyền chúa Trịnh tồn tại hơn 200 năm ở Đàng Ngoài",
                    "Xây dựng kinh đô mới ở Phú Xuân",
                    "Kí hiệp ước hòa bình với nhà Thanh",
                    "Xóa bỏ hoàn toàn ngôi vua nhà Lê ngay lập tức"
                  ],
                  "correct": 0,
                  "explanation": "Nguyễn Huệ đánh chiếm Thăng Long, lật đổ họ Trịnh và tạm giao quyền bính cho vua Lê Hiển Tông."
                },
                {
                  "id": "su11_b8_n_mc19",
                  "question": "Năm 1788, sau khi vua Lê Chiêu Thống sang cầu cứu nhà Thanh, Nguyễn Huệ đã làm gì trước khi tiến quân ra Bắc?",
                  "options": [
                    "Lên ngôi Hoàng đế lấy niên hiệu Quang Trung tại Phú Xuân (12/1788)",
                    "Rút toàn bộ quân về cố thủ ở Quy Nhơn",
                    "Cử sứ giả sang xin hàng Tôn Sĩ Nghị",
                    "Nhường ngôi cho Nguyễn Nhạc để tập trung giữ Gia Định"
                  ],
                  "correct": 0,
                  "explanation": "Lên ngôi Hoàng đế Quang Trung giúp chính danh quy tụ lòng dân cả nước đứng lên diệt giặc Thanh."
                },
                {
                  "id": "su11_b8_n_mc20",
                  "question": "Phong trào đấu tranh chống thực dân Pháp cuối thế kỉ XIX (như phong trào Cần Vương, khởi nghĩa Yên Thế) thuộc giai đoạn nào?",
                  "options": [
                    "Chiến tranh giải phóng dân tộc chống thực dân Pháp xâm lược và đô hộ",
                    "Khởi nghĩa chống phong kiến phương Bắc thời Bắc thuộc",
                    "Nội chiến giữa các tập đoàn phong kiến Đàng Trong – Đàng Ngoài",
                    "Chiến tranh bảo vệ Tổ quốc thời kì nhà Trần"
                  ],
                  "correct": 0,
                  "explanation": "Cuối thế kỉ XIX, nhân dân Việt Nam vùng lên chống thực dân Pháp qua phong trào Cần Vương (1885–1896) và khởi nghĩa nông dân Yên Thế."
                },
                {
                  "id": "su11_b8_n_mc21",
                  "question": "Điểm giống nhau cốt lõi giữa khởi nghĩa Lam Sơn (1418–1427) và phong trào Tây Sơn (cuối thế kỉ XVIII) là gì?",
                  "options": [
                    "Đều xuất phát từ phong trào nhân dân địa phương, phát triển thành chiến tranh giải phóng dân tộc và lập nên vương triều mới",
                    "Đều do các võ quan cao cấp của triều đình cũ phát động",
                    "Đều chống lại cùng một kẻ thù là thực dân Pháp",
                    "Đều thất bại vì không có căn cứ địa vững chắc"
                  ],
                  "correct": 0,
                  "explanation": "Cả hai đều quy tụ sức mạnh toàn dân, đánh thắng ngoại xâm hùng mạnh và mở ra thời kì lịch sử mới."
                },
                {
                  "id": "su11_b8_n_mc22",
                  "question": "Tại sao nói các cuộc khởi nghĩa thời Bắc thuộc (Hai Bà Trưng, Bà Triệu, Lý Bí, Mai Thúc Loan, Phùng Hưng) tuy phần lớn thất bại nhưng có ý nghĩa vô cùng to lớn?",
                  "options": [
                    "Thể hiện ý chí quật cường, giữ gìn bản sắc văn hóa dân tộc và tạo tiền đề cho thắng lợi giành độc lập hoàn toàn thế kỉ X",
                    "Đã xóa bỏ hoàn toàn chế độ phong kiến ở Trung Quốc",
                    "Giúp Việt Nam gia nhập vào hệ thống thuộc địa phương Tây",
                    "Khiến các triều đại phương Bắc phải từ bỏ vĩnh viễn mộng xâm lăng ngay từ thế kỉ I"
                  ],
                  "correct": 0,
                  "explanation": "Đấu tranh liên tục giúp người Việt không bị đồng hóa, giữ vững tiếng nói, phong tục và khát vọng độc lập."
                },
                {
                  "id": "su11_b8_n_mc23",
                  "question": "Bài học về 'xây dựng lực lượng' trong các cuộc khởi nghĩa giải phóng dân tộc nhấn mạnh yếu tố nào quan trọng nhất?",
                  "options": [
                    "Tập hợp đông đảo quần chúng nhân dân làm nòng cốt, kết hợp xây dựng căn cứ địa và chuẩn bị hậu cần",
                    "Chỉ tuyển mộ binh lính từ một dòng họ duy nhất",
                    "Mua sắm toàn bộ vũ khí từ nước ngoài trước khi khởi nghĩa",
                    "Giữ bí mật tuyệt đối, không tuyên truyền cho nhân dân biết"
                  ],
                  "correct": 0,
                  "explanation": "Dân là gốc của lực lượng; khi được nhân dân che chở và tiếp sức, nghĩa quân mới vượt qua gian khó để chiến thắng."
                },
                {
                  "id": "su11_b8_n_mc24",
                  "question": "Trong bối cảnh hội nhập quốc tế hiện nay, bài học ngoại giao 'tâm công' và mở đường hiếu sinh từ khởi nghĩa Lam Sơn được vận dụng như thế nào?",
                  "options": [
                    "Kiên định độc lập chủ quyền nhưng luôn giữ thái độ hòa hiếu, tôn trọng luật pháp quốc tế và giải quyết tranh chấp bằng biện pháp hòa bình",
                    "Nhượng bộ mọi yêu sách của nước lớn để tránh xung đột",
                    "Cắt đứt quan hệ ngoại giao với tất cả các nước từng gây chiến trong quá khứ",
                    "Dùng biện pháp quân sự để giải quyết mọi bất đồng kinh tế"
                  ],
                  "correct": 0,
                  "explanation": "Truyền thống nhân nghĩa, yêu chuộng hòa bình là nền tảng cho chính sách đối ngoại độc lập, tự chủ, đa phương hóa của Việt Nam."
                }
              ],
              "tf": [
                {
                  "id": "su11_b8_n_tf1",
                  "context": "Tư liệu: Khởi nghĩa Hai Bà Trưng (40–43) và khởi nghĩa Bà Triệu (248) là những trang sử oanh liệt mở đầu cho phong trào đấu tranh giành độc lập thời Bắc thuộc.",
                  "statements": [
                    {
                      "text": "a) Năm 40, Hai Bà Trưng phất cờ khởi nghĩa tại Hát Môn (Hà Nội), được nhân dân khắp các quận Giao Chỉ, Cửu Chân, Nhật Nam hưởng ứng.",
                      "answer": true,
                      "explanation": "Đúng. Khởi nghĩa nhanh chóng lan rộng và đánh đổ chính quyền đô hộ nhà Hán."
                    },
                    {
                      "text": "b) Hai Bà Trưng xây dựng chính quyền độc lập tại Mê Linh nhưng không được các nữ tướng và nhân dân ủng hộ.",
                      "answer": false,
                      "explanation": "Sai. Rất nhiều nữ tướng như Lê Chân, Thánh Thiên và đông đảo nhân dân đã hết lòng phò tá Hai Bà Trưng."
                    },
                    {
                      "text": "c) Năm 248, khởi nghĩa Bà Triệu bùng nổ ở Cửu Chân (Thanh Hóa) chống lại ách thống trị của nhà Ngô.",
                      "answer": true,
                      "explanation": "Đúng. Quân Ngô phải điều Lục Dận sang mới đàn áp được cuộc khởi nghĩa."
                    },
                    {
                      "text": "d) Cả hai cuộc khởi nghĩa đều khẳng định vai trò to lớn của phụ nữ Việt Nam trong sự nghiệp cứu nước.",
                      "answer": true,
                      "explanation": "Đúng. Hai Bà Trưng và Bà Triệu là biểu tượng sáng ngời của truyền thống 'giặc đến nhà, đàn bà cũng đánh'."
                    }
                  ]
                },
                {
                  "id": "su11_b8_n_tf2",
                  "context": "Tư liệu: Thế kỉ VI–VIII, nhân dân ta tiếp tục vùng dậy qua khởi nghĩa Lý Bí (542–602), Mai Thúc Loan và Phùng Hưng.",
                  "statements": [
                    {
                      "text": "a) Năm 544, Lý Bí lên ngôi Hoàng đế (Lý Nam Đế), đặt quốc hiệu là Vạn Xuân, đóng đô ở vùng cửa sông Tô Lịch.",
                      "answer": true,
                      "explanation": "Đúng. Nhà nước Vạn Xuân ra đời đánh dấu bước trưởng thành vượt bậc của ý thức tự chủ."
                    },
                    {
                      "text": "b) Triệu Quang Phục sử dụng chiến thuật đánh du kích ban đêm tại đầm Dạ Trạch để đánh thắng quân Lương năm 550.",
                      "answer": true,
                      "explanation": "Đúng. Dạ Trạch là căn cứ đầm lầy hiểm trở giúp nghĩa quân bảo toàn và phát triển lực lượng."
                    },
                    {
                      "text": "c) Mai Thúc Loan khởi nghĩa chống nhà Đường, tự xưng là Mai Hắc Đế và xây dựng thành Vạn An (Nghệ An).",
                      "answer": true,
                      "explanation": "Đúng. Ông làm chủ Hoan Châu rồi tiến ra giải phóng thành Tống Bình."
                    },
                    {
                      "text": "d) Cuộc khởi nghĩa Phùng Hưng đã lật đổ hoàn toàn ách Bắc thuộc và mở ra triều đại nhà Ngô.",
                      "answer": false,
                      "explanation": "Sai. Phùng Hưng giành quyền tự chủ trong một thời gian rồi bị nhà Đường đàn áp (791)."
                    }
                  ]
                },
                {
                  "id": "su11_b8_n_tf3",
                  "context": "Tư liệu: Dưới ách đô hộ của nhà Minh (1407–1427), nước Đại Ngu bị đổi thành quận Giao Chỉ, nhân dân chịu cảnh thuế khóa nặng nề và chính sách đồng hóa khắc nghiệt.",
                  "statements": [
                    {
                      "text": "a) Nhà Minh bắt nhiều thợ thủ công giỏi và người tài của Đại Ngu đem về Trung Quốc phục dịch.",
                      "answer": true,
                      "explanation": "Đúng. Nhiều nhân tài như Hồ Nguyên Trừng, Nguyễn An bị bắt sang phương Bắc."
                    },
                    {
                      "text": "b) Khởi nghĩa Trần Ngỗi và Trần Quý Khoáng tuy không thành công nhưng đã làm tiêu hao lực lượng quân Minh và hun đúc tinh thần chống giặc.",
                      "answer": true,
                      "explanation": "Đúng. Đây là những cuộc đấu tranh tiền đề trước khi khởi nghĩa Lam Sơn bùng nổ."
                    },
                    {
                      "text": "c) Năm 1418, Lê Lợi dựng cờ khởi nghĩa ở vùng núi rừng Lam Sơn (Thanh Hóa) và xưng là Bình Định Vương.",
                      "answer": true,
                      "explanation": "Đúng. Ngày mùng 2 Tết Mậu Tuất (1418), Lê Lợi chính thức phát động khởi nghĩa."
                    },
                    {
                      "text": "d) Nghĩa quân Lam Sơn ngay từ năm 1418 đã giải phóng được toàn bộ đồng bằng Bắc Bộ.",
                      "answer": false,
                      "explanation": "Sai. Giai đoạn 1418–1423 nghĩa quân hoạt động rất gian khổ ở vùng núi Thanh Hóa."
                    }
                  ]
                },
                {
                  "id": "su11_b8_n_tf4",
                  "context": "Tư liệu: Giai đoạn 1424–1427 là bước phát triển nhảy vọt của khởi nghĩa Lam Sơn từ chiến tranh du kích địa phương thành chiến tranh giải phóng quy mô toàn quốc.",
                  "statements": [
                    {
                      "text": "a) Cuối năm 1424, thực hiện kế sách của Nguyễn Chích, nghĩa quân tiến vào giải phóng Nghệ An rồi mở rộng ra đến đèo Hải Vân.",
                      "answer": true,
                      "explanation": "Đúng. Toàn bộ vùng đất từ Thanh Hóa vào đến Thuận Hóa lần lượt được giải phóng."
                    },
                    {
                      "text": "b) Tháng 11/1426, chiến thắng Tốt Động – Chúc Động đã đẩy quân Minh vào thế phòng ngự bị động trong thành Đông Quan.",
                      "answer": true,
                      "explanation": "Đúng. Hơn 5 vạn quân Minh bị đánh tan, tướng Trần Hiệp tử trận."
                    },
                    {
                      "text": "c) Trong trận Chi Lăng (10/1427), nghĩa quân Lam Sơn đã giết chết chủ tướng Liễu Thăng của đạo viện binh nhà Minh.",
                      "answer": true,
                      "explanation": "Đúng. Liễu Thăng lọt vào ổ phục kích ở ải Chi Lăng và bị chém đầu."
                    },
                    {
                      "text": "d) Nguyễn Trãi chủ trương tiêu diệt sạch tù binh nhà Minh tại Đông Quan để trả thù cho nhân dân Đại Việt.",
                      "answer": false,
                      "explanation": "Sai. Lê Lợi và Nguyễn Trãi thực hiện chính sách nhân đạo, tổ chức Hội thề Đông Quan và cấp lương thực, thuyền ngựa cho quân Minh về nước."
                    }
                  ]
                },
                {
                  "id": "su11_b8_n_tf5",
                  "context": "Tư liệu: Phong trào Tây Sơn (1771–1789) có bước phát triển đặc biệt từ một cuộc khởi nghĩa nông dân trở thành cuộc chiến tranh giải phóng và bảo vệ Tổ quốc.",
                  "statements": [
                    {
                      "text": "a) Ba anh em Nguyễn Nhạc, Nguyễn Huệ, Nguyễn Lữ xây dựng căn cứ ban đầu ở vùng Tây Sơn thượng đạo rồi mở rộng xuống đồng bằng Quy Nhơn.",
                      "answer": true,
                      "explanation": "Đúng. Nghĩa quân nhận được sự ủng hộ của nông dân, đồng bào dân tộc thiểu số và thương nhân."
                    },
                    {
                      "text": "b) Năm 1777, nghĩa quân Tây Sơn tiến vào Gia Định, lật đổ phần lớn thế lực của chúa Nguyễn.",
                      "answer": true,
                      "explanation": "Đúng. Nguyễn Ánh phải chạy trốn ra các đảo và cầu viện quân Xiêm."
                    },
                    {
                      "text": "c) Năm 1785, quân Tây Sơn đánh tan 5 vạn quân Xiêm tại Rạch Gầm – Xoài Mút, bảo vệ chủ quyền vùng đất Nam Bộ.",
                      "answer": true,
                      "explanation": "Đúng. Chiến thắng này đập tan âm mưu can thiệp của phong kiến Xiêm."
                    },
                    {
                      "text": "d) Sau khi ra Bắc diệt Trịnh năm 1786, phong trào Tây Sơn không gặp phải bất kì cuộc xâm lược nào từ bên ngoài nữa.",
                      "answer": false,
                      "explanation": "Sai. Cuối năm 1788, nhà Thanh đưa 29 vạn quân sang xâm lược Đại Việt."
                    }
                  ]
                },
                {
                  "id": "su11_b8_n_tf6",
                  "context": "Tư liệu: Chiến công lật đổ chúa Nguyễn, chúa Trịnh, vua Lê và đánh tan quân xâm lược Xiêm – Thanh của phong trào Tây Sơn mang tầm vóc lịch sử to lớn.",
                  "statements": [
                    {
                      "text": "a) Phong trào Tây Sơn đã chấm dứt tình trạng phân liệt đất nước kéo dài hơn hai thế kỉ giữa Đàng Trong và Đàng Ngoài.",
                      "answer": true,
                      "explanation": "Đúng. Việc xóa bỏ chính quyền Nguyễn – Trịnh – Lê đặt nền tảng cho sự thống nhất quốc gia."
                    },
                    {
                      "text": "b) Vua Quang Trung là người có tài năng quân sự kiệt xuất với lối đánh thần tốc, táo bạo và quyết đoán.",
                      "answer": true,
                      "explanation": "Đúng. Chiến dịch Ngọc Hồi – Đống Đa (1789) là minh chứng tiêu biểu."
                    },
                    {
                      "text": "c) Phong trào Tây Sơn là cuộc khởi nghĩa nông dân duy nhất trong lịch sử Việt Nam lật đổ được các chính quyền phong kiến thống trị đương thời và đánh thắng ngoại xâm.",
                      "answer": true,
                      "explanation": "Đúng. Tây Sơn thực hiện xuất sắc cả nhiệm vụ giai cấp lẫn nhiệm vụ dân tộc."
                    },
                    {
                      "text": "d) Vương triều Tây Sơn sau khi thành lập đã duy trì ổn định suốt 300 năm.",
                      "answer": false,
                      "explanation": "Sai. Vương triều Tây Sơn tồn tại đến năm 1802 (sau khi Quang Trung mất đột ngột năm 1792)."
                    }
                  ]
                },
                {
                  "id": "su11_b8_n_tf7",
                  "context": "Tư liệu: Cuối thế kỉ XIX, sau khi triều đình nhà Nguyễn đầu hàng thực dân Pháp (1884), phong trào đấu tranh vũ trang của nhân dân vẫn tiếp tục bùng nổ mạnh mẽ.",
                  "statements": [
                    {
                      "text": "a) Phong trào Cần Vương (1885–1896) bùng nổ sau cuộc phản công tại kinh thành Huế của phe chủ chiến do Tôn Thất Thuyết đứng đầu.",
                      "answer": true,
                      "explanation": "Đúng. Chiếu Cần Vương kêu gọi văn thân, sĩ phu và nhân dân đứng lên giúp vua cứu nước."
                    },
                    {
                      "text": "b) Khởi nghĩa Hương Khê do Phan Đình Phùng lãnh đạo là cuộc khởi nghĩa tiêu biểu nhất, kéo dài nhất trong phong trào Cần Vương.",
                      "answer": true,
                      "explanation": "Đúng. Khởi nghĩa Hương Khê kéo dài 10 năm (1885–1896) trên địa bàn 4 tỉnh Bắc Trung Bộ."
                    },
                    {
                      "text": "c) Khởi nghĩa Yên Thế (1884–1913) do Hoàng Hoa Thám lãnh đạo là phong trào đấu tranh tự vệ của nông dân Bắc Giang.",
                      "answer": true,
                      "explanation": "Đúng. Đây là cuộc khởi nghĩa nông dân kéo dài gần 30 năm gây nhiều tổn thất cho Pháp."
                    },
                    {
                      "text": "d) Phong trào Cần Vương cuối thế kỉ XIX đã đánh đuổi hoàn toàn thực dân Pháp ra khỏi Việt Nam.",
                      "answer": false,
                      "explanation": "Sai. Do hạn chế về đường lối và tương quan lực lượng, các phong trào cuối thế kỉ XIX đều thất bại."
                    }
                  ]
                },
                {
                  "id": "su11_b8_n_tf8",
                  "context": "Tư liệu: Tổng kết những bài học lịch sử từ các cuộc khởi nghĩa và chiến tranh giải phóng dân tộc (TK III TCN – cuối TK XIX).",
                  "statements": [
                    {
                      "text": "a) Việc xây dựng khối đại đoàn kết toàn dân tộc luôn là yếu tố quyết định giúp phong trào vượt qua giai đoạn hiểm nghèo.",
                      "answer": true,
                      "explanation": "Đúng. Khi lòng dân quy tụ, lực lượng nghĩa quân sẽ lớn mạnh không ngừng."
                    },
                    {
                      "text": "b) Nghệ thuật quân sự đánh du kích, tiến công thần tốc và 'tâm công' là di sản quý giá của cha ông ta.",
                      "answer": true,
                      "explanation": "Đúng. Những kinh nghiệm này được đúc kết qua hàng nghìn năm đấu tranh giữ nước."
                    },
                    {
                      "text": "c) Các bài học lịch sử chỉ có giá trị nghiên cứu trong sách vở, không liên quan đến chính sách đối nội, đối ngoại hiện nay.",
                      "answer": false,
                      "explanation": "Sai. Đây là cơ sở thực tiễn để Đảng và Nhà nước hoạch định chiến lược bảo vệ Tổ quốc hiện nay."
                    },
                    {
                      "text": "d) Tinh thần yêu nước và khát vọng độc lập là sợi chỉ đỏ xuyên suốt mọi cuộc khởi nghĩa từ Hai Bà Trưng đến phong trào Tây Sơn và Cần Vương.",
                      "answer": true,
                      "explanation": "Đúng. Khát vọng tự chủ dân tộc là động lực tinh thần lớn nhất của người Việt."
                    }
                  ]
                }
              ],
              "short": []
            }
          }
        }
      ],
      "matrices": [
        {
          "id": "ck1",
          "period": "Cuối kì 1",
          "title": "Ma trận Cuối kì 1 • THPT Thống Nhất (Bài 6, 7, 8)",
          "summaryHtml": "\n<div class=\"space-y-4\">\n  <div class=\"p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-sm\">\n    <div class=\"font-bold text-amber-900 mb-1\">Cấu trúc đề theo Ma trận THPT Thống Nhất (45 phút)</div>\n    <ul class=\"list-disc pl-5 space-y-1 text-slate-700\">\n      <li><b>Bài 6 (15% điểm):</b> 2 câu TNKQ (Biết) + 1 câu Đúng/Sai (4 ý: Biết, Hiểu, Vận dụng).</li>\n      <li><b>Bài 7 (62,5% điểm — TRỌNG TÂM LỚN NHẤT):</b> 5 câu TNKQ (3 Biết, 2 Hiểu) + 2 câu Đúng/Sai + <b>1 câu Tự luận (3,0 điểm: Biết 1đ, Hiểu 1đ, Vận dụng 1đ)</b>.</li>\n      <li><b>Bài 8 (22,5% điểm):</b> 5 câu TNKQ (3 Biết, 2 Hiểu) + 1 câu Đúng/Sai.</li>\n    </ul>\n  </div>\n\n  <div>\n    <h3 class=\"font-bold text-slate-900\">1. Trọng tâm Bài 6 (15% điểm)</h3>\n    <ul class=\"list-disc pl-5 space-y-1\">\n      <li><b>Chống xâm lược:</b> Hải đảo (In-đô-nê-xi-a chống Hà Lan, Đi-pô-nê-gô-rô 1825–1830; Phi-líp-pin chống TBN &amp; Mỹ) và Lục địa (Miến Điện 3 lần chống Anh 1824–1885; Việt Nam, Campuchia, Lào chống Pháp).</li>\n      <li><b>3 giai đoạn giành độc lập:</b> Cuối TK XIX–1920 (từ phong kiến sang tư sản); 1920–1945 (xuất hiện ĐCS In-đô-nê-xi-a 1920, ĐCSVN 1930); 1945–1975 (In-đô-nê-xi-a, Việt Nam tuyên bố độc lập 1945; Đông Dương hoàn thành 1975; Đông Ti-mo 2002).</li>\n      <li><b>Ảnh hưởng thực dân &amp; liên hệ Việt Nam:</b> Kinh tế què quặt lệ thuộc, văn hóa bị nô dịch, xã hội phân hóa → liên hệ thực tế Việt Nam bị khai thác thuộc địa, mất độc lập trước 1945.</li>\n      <li><b>Tái thiết &amp; phát triển:</b> Chuyển từ công nghiệp hóa thay thế nhập khẩu sang hướng về xuất khẩu (ASEAN-5), mở rộng ASEAN (1967 → 10 nước).</li>\n    </ul>\n  </div>\n\n  <div>\n    <h3 class=\"font-bold text-slate-900\">2. Trọng tâm Bài 7 (62,5% điểm — Ôn kĩ để ăn trọn Tự luận 3,0đ)</h3>\n    <ul class=\"list-disc pl-5 space-y-1\">\n      <li><b>Vị trí địa chiến lược:</b> Ngã tư Á – Âu, Thái Bình Dương – Ấn Độ Dương, liền kề Trung Quốc, án ngữ Biển Đông → thường xuyên bị nhòm ngó, xâm lược.</li>\n      <li><b>Kháng chiến thắng lợi tiêu biểu:</b> Bạch Đằng (938 – Ngô Quyền); chống Tống (981 – Lê Hoàn; 1075–1077 – Lý Thường Kiệt: <i>\"Tiên phát chế nhân\"</i> &amp; Như Nguyệt); 3 lần chống Mông – Nguyên (1258, 1285, 1287–1288: <i>\"vườn không nhà trống\"</i>, Đông Bộ Đầu, Chương Dương, Hàm Tử, Vân Đồn, Bạch Đằng); Tây Sơn chống Xiêm (1785 – Rạch Gầm – Xoài Mút) &amp; Thanh (1789 – Ngọc Hồi – Đống Đa).</li>\n      <li><b>Kháng chiến không thành công:</b> An Dương Vương (179 TCN), nhà Hồ (1406–1407), nhà Nguyễn (1858–1884) — nguyên nhân chung: mất đoàn kết nội bộ, không quy tụ được lòng dân, sai lầm đường lối chỉ huy (chủ quan, phòng ngự bị động hoặc chủ hòa).</li>\n      <li><b>Khung ý Tự luận (3,0đ):</b> (1) <i>Biết:</i> Nêu vị trí địa chiến lược / nét chính cuộc kháng chiến; (2) <i>Hiểu:</i> Giải thích nguyên nhân thắng lợi (yêu nước, đại đoàn kết, nghệ thuật quân sự lấy ít địch nhiều) &amp; vai trò bảo vệ độc lập, bản sắc; (3) <i>Vận dụng:</i> Rút ra bài học cho xây dựng &amp; bảo vệ Tổ quốc hiện nay (củng cố đại đoàn kết, quốc phòng toàn dân, bảo vệ chủ quyền Biển Đông, trách nhiệm học sinh).</li>\n    </ul>\n  </div>\n\n  <div>\n    <h3 class=\"font-bold text-slate-900\">3. Trọng tâm Bài 8 (22,5% điểm)</h3>\n    <ul class=\"list-disc pl-5 space-y-1\">\n      <li><b>Thời Bắc thuộc:</b> Hai Bà Trưng (40–43), Bà Triệu (248), Lý Bí – Vạn Xuân (542–602, Triệu Quang Phục ở Dạ Trạch), Mai Thúc Loan &amp; Phùng Hưng (TK VIII) → giữ vững ý chí tự chủ, chống đồng hóa.</li>\n      <li><b>Khởi nghĩa Lam Sơn (1418–1427):</b> Lê Lợi – Nguyễn Trãi; 1418–1423 (Chí Linh), 1423–1424 (tạm hòa), 1424–1425 (giải phóng Nghệ An theo kế Nguyễn Chích), 1426–1427 (Tốt Động – Chúc Động, Chi Lăng – Xương Giang, Hội thề Đông Quan).</li>\n      <li><b>Phong trào Tây Sơn (cuối TK XVIII):</b> Nguyễn Nhạc, Nguyễn Huệ, Nguyễn Lữ (1771); lật đổ Nguyễn – Trịnh – Lê (cơ sở thống nhất đất nước) và đại phá Xiêm – Thanh.</li>\n      <li><b>Bài học:</b> Xây dựng lực lượng &amp; căn cứ địa, đại đoàn kết toàn dân, nghệ thuật quân sự linh hoạt.</li>\n    </ul>\n  </div>\n</div>\n",
          "levels": {
            "hieu": {
              "mc": [
                {
                  "id": "ck1_h_mc1",
                  "question": "[Bài 6 - Biết] Cuộc khởi nghĩa tiêu biểu nào của nhân dân In-đô-nê-xi-a (1825–1830) đã gây cho thực dân Hà Lan nhiều tổn thất nặng nề?",
                  "options": [
                    "Khởi nghĩa Đi-pô-nê-gô-rô",
                    "Khởi nghĩa Đa-ga-hô",
                    "Khởi nghĩa Phò Ca-đuốc",
                    "Khởi nghĩa Pu-côm-bô"
                  ],
                  "correct": 0,
                  "explanation": "Hoàng tử Đi-pô-nê-gô-rô lãnh đạo nhân dân đảo Gia-va (In-đô-nê-xi-a) chống thực dân Hà Lan từ 1825 đến 1830."
                },
                {
                  "id": "ck1_h_mc2",
                  "question": "[Bài 6 - Biết] Sự kiện nào đánh dấu bước ngoặt mới trong giai đoạn 1920–1945 của phong trào giải phóng dân tộc ở Đông Nam Á?",
                  "options": [
                    "Sự ra đời của các chính đảng vô sản như Đảng Cộng sản In-đô-nê-xi-a (1920) và Đảng Cộng sản Việt Nam (1930)",
                    "Tất cả các nước Đông Nam Á đều giành được độc lập vào năm 1925",
                    "Tổ chức ASEAN chính thức được thành lập tại Băng Cốc",
                    "Thực dân phương Tây tự nguyện trao trả độc lập cho toàn khu vực"
                  ],
                  "correct": 0,
                  "explanation": "Từ 1920, phong trào giải phóng dân tộc Đông Nam Á phát triển theo hai khuynh hướng tư sản và vô sản với sự ra đời của các ĐCS."
                },
                {
                  "id": "ck1_h_mc3",
                  "question": "[Bài 7 - Biết] Cuộc kháng chiến chống quân xâm lược Nam Hán (938) gắn liền với tên tuổi của vị anh hùng dân tộc nào?",
                  "options": [
                    "Ngô Quyền",
                    "Lê Hoàn",
                    "Lý Thường Kiệt",
                    "Trần Quốc Tuấn"
                  ],
                  "correct": 0,
                  "explanation": "Năm 938, Ngô Quyền đánh tan quân Nam Hán trên sông Bạch Đằng, mở ra thời kì độc lập tự chủ lâu dài."
                },
                {
                  "id": "ck1_h_mc4",
                  "question": "[Bài 7 - Biết] Trong kháng chiến chống Tống (1075–1077), Lý Thường Kiệt đã xây dựng phòng tuyến phòng thủ vững chắc ở đâu?",
                  "options": [
                    "Sông Như Nguyệt (sông Cầu)",
                    "Sông Bạch Đằng",
                    "Sông Tiền (Rạch Gầm – Xoài Mút)",
                    "Thành Cổ Loa"
                  ],
                  "correct": 0,
                  "explanation": "Phòng tuyến sông Như Nguyệt dài khoảng 100 km đã chặn đứng đại quân Tống tiến vào Thăng Long năm 1077."
                },
                {
                  "id": "ck1_h_mc5",
                  "question": "[Bài 7 - Biết] Cuộc kháng chiến nào dưới đây trong lịch sử Việt Nam trước năm 1945 KHÔNG thành công?",
                  "options": [
                    "Kháng chiến chống Minh của nhà Hồ (1406–1407)",
                    "Ba lần kháng chiến chống Mông – Nguyên thời Trần (1258–1288)",
                    "Kháng chiến chống quân Xiêm của Tây Sơn (1785)",
                    "Kháng chiến chống Tống thời Tiền Lê (981)"
                  ],
                  "correct": 0,
                  "explanation": "Nhà Hồ (1406–1407), An Dương Vương (179 TCN) và nhà Nguyễn (1858–1884) là các cuộc kháng chiến không thành công."
                },
                {
                  "id": "ck1_h_mc6",
                  "question": "[Bài 7 - Hiểu] Vì sao vị trí địa chiến lược của Việt Nam vừa tạo điều kiện thuận lợi phát triển vừa là thách thức an ninh lớn trong lịch sử?",
                  "options": [
                    "Nằm trên ngã tư giao thông quốc tế và án ngữ Biển Đông nên dễ giao thương nhưng cũng thường xuyên bị các nước lớn nhòm ngó xâm lược",
                    "Nằm biệt lập giữa đại dương nên không nước nào tiếp cận được",
                    "Có diện tích lớn nhất châu Á nên khó quản lý biên giới",
                    "Không có tài nguyên thiên nhiên nên ít được chú ý"
                  ],
                  "correct": 0,
                  "explanation": "Vị trí cầu nối Đông Nam Á – Biển Đông giúp giao lưu kinh tế, văn hóa nhưng khiến Việt Nam trở thành bàn đạp chiến lược mà ngoại xâm muốn chiếm."
                },
                {
                  "id": "ck1_h_mc7",
                  "question": "[Bài 7 - Hiểu] Nguyên nhân cốt lõi dẫn đến sự khác biệt về kết quả giữa kháng chiến thời Trần (thắng lợi) và thời Hồ (thất bại) là gì?",
                  "options": [
                    "Nhà Trần quy tụ được khối đại đoàn kết toàn dân và có chiến lược linh hoạt, còn nhà Hồ mất lòng dân và phòng ngự bị động",
                    "Quân Mông – Nguyên yếu hơn quân Minh rất nhiều về quân số",
                    "Nhà Hồ không có thành lũy và vũ khí phòng thủ",
                    "Nhà Trần có viện binh trực tiếp từ các nước láng giềng"
                  ],
                  "correct": 0,
                  "explanation": "Lòng dân và đường lối chỉ huy đúng đắn ('vườn không nhà trống' vs cố thủ thành Đa Bang) quyết định thành bại."
                },
                {
                  "id": "ck1_h_mc8",
                  "question": "[Bài 8 - Biết] Cuộc khởi nghĩa nào năm 40 đã mở đầu cho phong trào đấu tranh giành độc lập thời kì Bắc thuộc?",
                  "options": [
                    "Khởi nghĩa Hai Bà Trưng",
                    "Khởi nghĩa Bà Triệu",
                    "Khởi nghĩa Lý Bí",
                    "Khởi nghĩa Phùng Hưng"
                  ],
                  "correct": 0,
                  "explanation": "Năm 40, Hai Bà Trưng phất cờ khởi nghĩa tại Hát Môn, đánh đuổi quân Hán và giành độc lập gần 3 năm."
                },
                {
                  "id": "ck1_h_mc9",
                  "question": "[Bài 8 - Biết] Trong khởi nghĩa Lam Sơn (1418–1427), chiến thắng quyết định nào tháng 10/1427 đã buộc quân Minh ở thành Đông Quan phải xin hàng?",
                  "options": [
                    "Chiến thắng Chi Lăng – Xương Giang",
                    "Chiến thắng Đông Bộ Đầu",
                    "Chiến thắng Rạch Gầm – Xoài Mút",
                    "Chiến thắng Như Nguyệt"
                  ],
                  "correct": 0,
                  "explanation": "Chiến thắng Chi Lăng – Xương Giang tiêu diệt hai đạo viện binh nhà Minh, dẫn tới Hội thề Đông Quan (12/1427)."
                },
                {
                  "id": "ck1_h_mc10",
                  "question": "[Bài 8 - Biết] Ba anh em Nguyễn Nhạc, Nguyễn Huệ, Nguyễn Lữ dựng cờ khởi nghĩa Tây Sơn vào năm nào?",
                  "options": [
                    "Năm 1771",
                    "Năm 1785",
                    "Năm 1789",
                    "Năm 1418"
                  ],
                  "correct": 0,
                  "explanation": "Năm 1771, phong trào Tây Sơn bùng nổ tại ấp Tây Sơn (Bình Định) chống chính quyền chúa Nguyễn."
                },
                {
                  "id": "ck1_h_mc11",
                  "question": "[Bài 8 - Hiểu] Ý nghĩa lớn nhất của các cuộc khởi nghĩa thời Bắc thuộc (Hai Bà Trưng, Bà Triệu, Lý Bí, Mai Thúc Loan, Phùng Hưng) là gì?",
                  "options": [
                    "Khẳng định ý chí bất khuất, giữ gìn bản sắc dân tộc và tạo tiền đề tiến tới độc lập hoàn toàn thế kỉ X",
                    "Chấm dứt hoàn toàn chế độ phong kiến ở phương Bắc",
                    "Mở rộng lãnh thổ nước ta xuống tận Đông Nam Á hải đảo",
                    "Thiết lập chế độ cộng hòa đầu tiên ở châu Á"
                  ],
                  "correct": 0,
                  "explanation": "Dù phần lớn bị đàn áp, các cuộc khởi nghĩa đã đập tan âm mưu đồng hóa và hun đúc khát vọng tự chủ."
                },
                {
                  "id": "ck1_h_mc12",
                  "question": "[Bài 8 - Hiểu] Tại sao nói phong trào Tây Sơn cuối thế kỉ XVIII đã bước đầu đặt cơ sở cho việc thống nhất đất nước?",
                  "options": [
                    "Vì đã lần lượt lật đổ các tập đoàn phong kiến Nguyễn (Đàng Trong) và Trịnh – Lê (Đàng Ngoài), xóa bỏ ranh giới chia cắt kéo dài hơn 200 năm",
                    "Vì đã kí hiệp ước hòa bình chia đôi đất nước tại sông Gianh",
                    "Vì chỉ hoạt động ở khu vực Tây Nguyên và không tiến ra Bắc",
                    "Vì đã sáp nhập nhiều quốc gia láng giềng vào Đại Việt"
                  ],
                  "correct": 0,
                  "explanation": "Việc đánh đổ cả chúa Nguyễn lẫn chúa Trịnh, vua Lê đã xóa bỏ cục diện phân liệt Đàng Trong – Đàng Ngoài."
                }
              ],
              "tf": [
                {
                  "id": "ck1_h_tf1",
                  "context": "[Ma trận Bài 6 - 15%] Tư liệu: 'Chế độ thực dân phương Tây ở Đông Nam Á đã để lại những hậu quả nặng nề về kinh tế, chính trị, văn hóa – xã hội đối với các nước thuộc địa.'",
                  "statements": [
                    {
                      "text": "a) [Biết] Cuộc đấu tranh chống thực dân phương Tây ở Đông Nam Á diễn ra ngay từ thế kỉ XVI, tiêu biểu ở Phi-líp-pin chống Tây Ban Nha và In-đô-nê-xi-a chống Hà Lan.",
                      "answer": true,
                      "explanation": "Đúng. Nhân dân Phi-líp-pin chống TBN từ 1521; In-đô-nê-xi-a chống Hà Lan từ TK XVII–XIX."
                    },
                    {
                      "text": "b) [Hiểu] Chính sách khai thác thuộc địa của thực dân khiến kinh tế các nước Đông Nam Á phát triển cân đối, công nghiệp nặng hiện đại và hoàn toàn tự chủ.",
                      "answer": false,
                      "explanation": "Sai. Kinh tế thuộc địa bị kìm hãm, phát triển què quặt, lệ thuộc vào chính quốc."
                    },
                    {
                      "text": "c) [Vận dụng] Liên hệ Việt Nam trước 1945, chính sách 'chia để trị' (chia thành Bắc – Trung – Nam Kỳ) và độc quyền thuốc phiện, rượu, muối của Pháp là biểu hiện rõ nét của ách cai trị thực dân.",
                      "answer": true,
                      "explanation": "Đúng. Thực dân Pháp chia rẽ khối đoàn kết dân tộc và bóc lột nặng nề nhân dân Việt Nam."
                    },
                    {
                      "text": "d) [Vận dụng] Thế hệ trẻ ngày nay cần trân trọng thành quả độc lập và chủ động đóng góp vào công cuộc hội nhập, phát triển cộng đồng ASEAN hòa bình.",
                      "answer": true,
                      "explanation": "Đúng. Đây là yêu cầu về phẩm chất và vận dụng trong bảng đặc tả Bài 6."
                    }
                  ]
                },
                {
                  "id": "ck1_h_tf2",
                  "context": "[Ma trận Bài 7 - Câu 1] Tư liệu: Từ thế kỉ X đến thế kỉ XVIII, dân tộc Việt Nam đã tiến hành nhiều cuộc kháng chiến thắng lợi vang dội, tiêu biểu như chống Nam Hán, Tống, Mông – Nguyên, Xiêm và Thanh.",
                  "statements": [
                    {
                      "text": "a) [Biết] Trong kháng chiến chống Tống (1075–1077), Lý Thường Kiệt chủ động thực hiện kế sách 'Tiên phát chế nhân', đánh phá các căn cứ tập kết của địch ở Ung, Khâm, Liêm.",
                      "answer": true,
                      "explanation": "Đúng. Tấn công trước giúp phá hủy hậu cần và làm chậm bước tiến quân Tống."
                    },
                    {
                      "text": "b) [Hiểu] Kế sách 'vườn không nhà trống' của nhà Trần trong 3 lần chống Mông – Nguyên đã phát huy tác dụng khoét sâu điểm yếu thiếu lương thực khi đánh xa của giặc.",
                      "answer": true,
                      "explanation": "Đúng. Quân Mông – Nguyên chiếm Thăng Long nhưng rơi vào cảnh thiếu lương, mệt mỏi."
                    },
                    {
                      "text": "c) [Vận dụng] Thắng lợi của các cuộc kháng chiến cho thấy bài học lấy ít địch nhiều, kết hợp đấu tranh quân sự với ngoại giao giảng hòa khôn khéo vẫn còn nguyên giá trị hiện nay.",
                      "answer": true,
                      "explanation": "Đúng. Việt Nam hiện nay kết hợp quốc phòng tự vệ với ngoại giao hòa bình, giữ vững chủ quyền."
                    },
                    {
                      "text": "d) [Vận dụng] Vì ngày nay đất nước đã hòa bình nên học sinh không cần quan tâm đến truyền thống chống ngoại xâm và công tác đền ơn đáp nghĩa.",
                      "answer": false,
                      "explanation": "Sai. Học sinh cần trân trọng truyền thống, tham gia đền ơn đáp nghĩa và sẵn sàng góp sức bảo vệ Tổ quốc."
                    }
                  ]
                },
                {
                  "id": "ck1_h_tf3",
                  "context": "[Ma trận Bài 7 - Câu 2] Tư liệu: 'Tôi không sợ đánh, chỉ sợ lòng dân không theo' (lời Hồ Nguyên Trừng trước cuộc kháng chiến chống Minh của nhà Hồ năm 1406–1407).",
                  "statements": [
                    {
                      "text": "a) [Biết] Cuộc kháng chiến chống Triệu Đà (179 TCN), nhà Hồ (1406–1407) và nhà Nguyễn (1858–1884) đều là những cuộc kháng chiến không thành công.",
                      "answer": true,
                      "explanation": "Đúng. Đây là 3 cuộc kháng chiến thất bại tiêu biểu trong Bài 7."
                    },
                    {
                      "text": "b) [Hiểu] Nguyên nhân sâu xa dẫn đến thất bại của nhà Hồ và nhà Nguyễn là không xây dựng được khối đoàn kết toàn dân và sai lầm trong đường lối chỉ huy.",
                      "answer": true,
                      "explanation": "Đúng. Nhà Hồ bị động phòng ngự thành Đa Bang; nhà Nguyễn thiên về chủ hòa, bỏ lỡ thời cơ."
                    },
                    {
                      "text": "c) [Vận dụng] Bài học rút ra cho công cuộc bảo vệ Tổ quốc hiện nay là phải luôn lấy 'dân là gốc', củng cố khối đại đoàn kết toàn dân tộc.",
                      "answer": true,
                      "explanation": "Đúng. Sức mạnh lòng dân là nền tảng của thế trận quốc phòng toàn dân."
                    },
                    {
                      "text": "d) [Vận dụng] Chỉ cần đầu tư vũ khí tối tân nhất mà không cần sự đồng thuận của nhân dân là đủ bảo vệ vững chắc đất nước.",
                      "answer": false,
                      "explanation": "Sai. Nhà Hồ có súng thần cơ và thành Đa Bang kiên cố nhưng mất lòng dân vẫn thất bại."
                    }
                  ]
                },
                {
                  "id": "ck1_h_tf4",
                  "context": "[Ma trận Bài 8 - 22,5%] Tư liệu: Khởi nghĩa Lam Sơn (1418–1427) và phong trào Tây Sơn (cuối thế kỉ XVIII) là hai đỉnh cao của chiến tranh giải phóng dân tộc trong lịch sử trung đại Việt Nam.",
                  "statements": [
                    {
                      "text": "a) [Biết] Năm 1418, Lê Lợi dựng cờ khởi nghĩa ở Lam Sơn (Thanh Hóa), đến năm 1424 thực hiện kế sách của Nguyễn Chích tiến vào giải phóng Nghệ An.",
                      "answer": true,
                      "explanation": "Đúng. Giải phóng Nghệ An là bước ngoặt mở rộng vùng giải phóng ra toàn quốc."
                    },
                    {
                      "text": "b) [Hiểu] Khởi nghĩa Lam Sơn thắng lợi nhờ quy tụ được sức mạnh nhân dân rộng rãi, kết hợp quân sự với chiến lược 'tâm công' và Hội thề Đông Quan nhân đạo.",
                      "answer": true,
                      "explanation": "Đúng. Tính chất nhân dân và nghệ thuật 'mưu phạt tâm công' giúp kết thúc chiến tranh trọn vẹn."
                    },
                    {
                      "text": "c) [Vận dụng] Bài học về xây dựng căn cứ địa, chớp thời cơ chiến lược từ Lam Sơn và Tây Sơn có giá trị lớn trong công cuộc xây dựng và bảo vệ Tổ quốc hiện nay.",
                      "answer": true,
                      "explanation": "Đúng. Biết chuẩn bị lực lượng vững chắc và nắm bắt thời cơ là bài học xuyên suốt."
                    },
                    {
                      "text": "d) [Vận dụng] Trong bối cảnh hội nhập hiện nay, bài học về tinh thần tự lực tự cường từ lịch sử không còn phù hợp nữa.",
                      "answer": false,
                      "explanation": "Sai. Tự lực tự cường là nền tảng để giữ vững độc lập, tự chủ trong hội nhập quốc tế."
                    }
                  ]
                }
              ],
              "short": []
            },
            "nho": {
              "mc": [
                {
                  "id": "ck1_n_mc1",
                  "question": "[Bài 6] Ở Đông Nam Á lục địa, nhân dân Miến Điện đã kiên cường tiến hành 3 cuộc chiến tranh chống lại sự xâm lược của thực dân nào trong hơn 60 năm (1824–1885)?",
                  "options": [
                    "Thực dân Anh",
                    "Thực dân Pháp",
                    "Thực dân Hà Lan",
                    "Thực dân Tây Ban Nha"
                  ],
                  "correct": 0,
                  "explanation": "Thực dân Anh phải trải qua 3 cuộc chiến tranh (1824–1826, 1852, 1885) mới hoàn thành thôn tính Miến Điện."
                },
                {
                  "id": "ck1_n_mc2",
                  "question": "[Bài 6] Hai quốc gia nào ở Đông Nam Á đã tuyên bố độc lập sớm nhất ngay sau khi phát xít Nhật đầu hàng Đồng minh (tháng 8 và tháng 9/1945)?",
                  "options": [
                    "In-đô-nê-xi-a và Việt Nam",
                    "Thái Lan và Bru-nây",
                    "Xin-ga-po và Ma-lai-xi-a",
                    "Phi-líp-pin và Đông Ti-mo"
                  ],
                  "correct": 0,
                  "explanation": "In-đô-nê-xi-a tuyên bố độc lập ngày 17/8/1945, Việt Nam ngày 2/9/1945."
                },
                {
                  "id": "ck1_n_mc3",
                  "question": "[Bài 6] Vì sao công cuộc tái thiết kinh tế của nhóm 5 nước sáng lập ASEAN chuyển từ chiến lược 'thay thế nhập khẩu' sang 'hướng về xuất khẩu'?",
                  "options": [
                    "Để tận dụng vốn, kĩ thuật bên ngoài, mở rộng thị trường và thúc đẩy tăng trưởng nhanh",
                    "Vì thị trường trong nước đã dư thừa hoàn toàn hàng công nghiệp nặng",
                    "Vì bị các nước châu Âu cấm vận nhập khẩu nguyên liệu",
                    "Để đóng cửa nền kinh tế, không giao thương với thế giới"
                  ],
                  "correct": 0,
                  "explanation": "Chuyển sang công nghiệp hóa hướng về xuất khẩu giúp các nước ASEAN-5 thu hút FDI và bứt phá kinh tế."
                },
                {
                  "id": "ck1_n_mc4",
                  "question": "[Bài 6] Quốc gia nào chính thức giành độc lập muộn nhất ở khu vực Đông Nam Á (vào năm 2002)?",
                  "options": [
                    "Đông Ti-mo",
                    "Bru-nây",
                    "Campuchia",
                    "Mi-an-ma"
                  ],
                  "correct": 0,
                  "explanation": "Đông Ti-mo chính thức trở thành quốc gia độc lập vào ngày 20/5/2002."
                },
                {
                  "id": "ck1_n_mc5",
                  "question": "[Bài 7] Chiến thắng Bạch Đằng năm 981 chống quân Tống gắn liền với sự lãnh đạo của ai?",
                  "options": [
                    "Lê Hoàn",
                    "Ngô Quyền",
                    "Đinh Bộ Lĩnh",
                    "Lý Thường Kiệt"
                  ],
                  "correct": 0,
                  "explanation": "Năm 981, Lê Hoàn chỉ huy quân dân Đại Cồ Việt đánh tan quân Tống trên sông Bạch Đằng và ở Chi Lăng."
                },
                {
                  "id": "ck1_n_mc6",
                  "question": "[Bài 7] Việc Lý Thường Kiệt chủ động giảng hòa với quân Tống sau thắng lợi trên sông Như Nguyệt (1077) thể hiện điều gì?",
                  "options": [
                    "Truyền thống nhân đạo, giữ hòa hiếu lâu dài và tránh hao tổn thêm xương máu cho nhân dân",
                    "Quân Đại Việt đã hoàn toàn kiệt sức và sắp đầu hàng",
                    "Nhà Lý muốn cắt nhượng phần lớn lãnh thổ phía Bắc cho nhà Tống",
                    "Nhà Tống hứa sẽ viện trợ tài chính hàng năm cho Đại Việt"
                  ],
                  "correct": 0,
                  "explanation": "Chủ động mở lối thoát danh dự khi đã thắng giúp kết thúc chiến tranh sớm, giữ hòa bình ổn định."
                },
                {
                  "id": "ck1_n_mc7",
                  "question": "[Bài 7] Trận đánh nào trong kháng chiến chống Mông – Nguyên lần thứ ba (1288) đã cắt đứt hoàn toàn nguồn tiếp tế lương thực đường biển của giặc?",
                  "options": [
                    "Trận Vân Đồn (Trần Khánh Dư)",
                    "Trận Đông Bộ Đầu",
                    "Trận Chương Dương",
                    "Trận Ngọc Hồi"
                  ],
                  "correct": 0,
                  "explanation": "Trần Khánh Dư đánh tan đoàn thuyền lương Trương Văn Hổ tại Vân Đồn, đẩy quân Nguyên vào thế cùng quẫn."
                },
                {
                  "id": "ck1_n_mc8",
                  "question": "[Bài 7] Hội nghị Diên Hồng (1285) và Hội nghị Bình Than (1282) thời Trần là biểu hiện sinh động nhất của yếu tố nào?",
                  "options": [
                    "Khối đại đoàn kết toàn dân tộc từ triều đình, vương hầu đến các bô lão nhân dân",
                    "Sự chia rẽ sâu sắc trong nội bộ quý tộc nhà Trần",
                    "Kế hoạch rút lui vĩnh viễn khỏi Thăng Long",
                    "Chính sách ngoại giao cầu hòa với đế quốc Nguyên"
                  ],
                  "correct": 0,
                  "explanation": "Ý chí đồng lòng 'Sát Thát' của cả triều đình và nhân dân là nguồn sức mạnh đánh bại Mông – Nguyên."
                },
                {
                  "id": "ck1_n_mc9",
                  "question": "[Bài 7] Trong kháng chiến chống quân Xiêm (1785), Nguyễn Huệ đã bố trí trận địa mai phục tiêu diệt 5 vạn quân địch ở đâu?",
                  "options": [
                    "Đoạn sông Tiền từ Rạch Gầm đến Xoài Mút (Tiền Giang)",
                    "Phòng tuyến Tam Điệp – Biện Sơn",
                    "Cửa biển Thuận An",
                    "Sông Như Nguyệt"
                  ],
                  "correct": 0,
                  "explanation": "Trận Rạch Gầm – Xoài Mút đầu năm 1785 là một trong những trận thủy chiến tiêu diệt lớn nhất lịch sử."
                },
                {
                  "id": "ck1_n_mc10",
                  "question": "[Bài 7] Cuộc hành quân thần tốc đại phá 29 vạn quân Thanh của vua Quang Trung diễn ra vào thời điểm nào?",
                  "options": [
                    "Tết Kỷ Dậu (đầu năm 1789)",
                    "Mùa thu năm 1785",
                    "Cuối năm 1771",
                    "Mùa xuân năm 1428"
                  ],
                  "correct": 0,
                  "explanation": "Chỉ trong vòng 5 ngày Tết Kỷ Dậu (mùng 5 Tết 1789), quân Tây Sơn đại phá quân Thanh tại Ngọc Hồi – Đống Đa."
                },
                {
                  "id": "ck1_n_mc11",
                  "question": "[Bài 7] Sai lầm về nghệ thuật quân sự khiến nhà Hồ nhanh chóng thất bại trước quân Minh (1406–1407) là gì?",
                  "options": [
                    "Sa vào thế phòng ngự bị động, quá ỷ lại vào thành Đa Bang và tuyến phòng thủ cố định",
                    "Tấn công quá sớm sang lãnh thổ nhà Minh",
                    "Không chịu xây dựng thành lũy và đóng thuyền chiến",
                    "Giải tán quân đội ngay khi quân Minh vượt biên giới"
                  ],
                  "correct": 0,
                  "explanation": "Nhà Hồ không phát động chiến tranh nhân dân rộng rãi mà chỉ cố thủ phòng tuyến cố định nên dễ bị chọc thủng."
                },
                {
                  "id": "ck1_n_mc12",
                  "question": "[Bài 7] Hiệp ước nào năm 1884 đánh dấu việc triều đình nhà Nguyễn chính thức đầu hàng thực dân Pháp trên toàn bộ Việt Nam?",
                  "options": [
                    "Hiệp ước Pa-tơ-nốt (Patenôtre)",
                    "Hiệp ước Nhâm Tuất (1862)",
                    "Hiệp ước Giáp Tuất (1874)",
                    "Hiệp ước Đông Quan (1427)"
                  ],
                  "correct": 0,
                  "explanation": "Hiệp ước Pa-tơ-nốt (6/6/1884) đặt nền bảo hộ của thực dân Pháp trên toàn cõi Việt Nam."
                },
                {
                  "id": "ck1_n_mc13",
                  "question": "[Bài 7 - Ý Tự luận] Vai trò, ý nghĩa quan trọng nhất của chiến tranh bảo vệ Tổ quốc đối với lịch sử dân tộc Việt Nam là gì?",
                  "options": [
                    "Quyết định sự tồn vong của quốc gia, bảo vệ vững chắc độc lập, chủ quyền, thống nhất và bản sắc văn hóa dân tộc",
                    "Giúp Việt Nam thôn tính toàn bộ khu vực Đông Á",
                    "Xóa bỏ hoàn toàn mọi khó khăn kinh tế thời trung đại",
                    "Khiến các nước phương Tây không thể tiến vào Biển Đông"
                  ],
                  "correct": 0,
                  "explanation": "Không giữ được độc lập thì không thể có điều kiện xây dựng và phát triển nền văn hiến Đại Việt."
                },
                {
                  "id": "ck1_n_mc14",
                  "question": "[Bài 7 - Ý Tự luận] Bài học lịch sử nào từ chiến tranh bảo vệ Tổ quốc có ý nghĩa trực tiếp nhất đối với việc bảo vệ chủ quyền Biển Đông hiện nay?",
                  "options": [
                    "Củng cố khối đại đoàn kết toàn dân, xây dựng thế trận quốc phòng toàn dân kết hợp đấu tranh ngoại giao hòa bình, kiên quyết",
                    "Chỉ tập trung phát triển lực lượng bộ binh ở vùng núi",
                    "Đóng cửa hoàn toàn, từ chối mọi hợp tác kinh tế biển quốc tế",
                    "Phó mặc vấn đề chủ quyền cho các nước lớn tự quyết định"
                  ],
                  "correct": 0,
                  "explanation": "Kết hợp sức mạnh toàn dân với đường lối đối ngoại mềm dẻo nhưng kiên quyết về chủ quyền là bài học cốt lõi."
                },
                {
                  "id": "ck1_n_mc15",
                  "question": "[Bài 8] Năm 248, nhân dân quận Cửu Chân đã vùng lên khởi nghĩa chống lại ách đô hộ của nhà Ngô dưới sự lãnh đạo của ai?",
                  "options": [
                    "Bà Triệu (Triệu Thị Trinh)",
                    "Hai Bà Trưng",
                    "Lý Bí",
                    "Mai Thúc Loan"
                  ],
                  "correct": 0,
                  "explanation": "Khởi nghĩa Bà Triệu (248) bùng nổ từ vùng núi Nưa (Thanh Hóa), làm rung chuyển chính quyền nhà Ngô."
                },
                {
                  "id": "ck1_n_mc16",
                  "question": "[Bài 8] Sau khi đánh đuổi quân Lương năm 544, Lý Bí lên ngôi Hoàng đế và đặt quốc hiệu nước ta là gì?",
                  "options": [
                    "Vạn Xuân",
                    "Đại Cồ Việt",
                    "Đại Ngu",
                    "Âu Lạc"
                  ],
                  "correct": 0,
                  "explanation": "Quốc hiệu Vạn Xuân thể hiện khát vọng đất nước mãi mãi thanh bình, độc lập tự chủ."
                },
                {
                  "id": "ck1_n_mc17",
                  "question": "[Bài 8] Căn cứ đầm lầy hiểm trở nào gắn liền với chiến thuật đánh du kích ban đêm của Triệu Quang Phục chống quân Lương?",
                  "options": [
                    "Đầm Dạ Trạch (Hưng Yên)",
                    "Núi Chí Linh (Thanh Hóa)",
                    "Đường Lâm (Hà Nội)",
                    "Hoan Châu (Nghệ An)"
                  ],
                  "correct": 0,
                  "explanation": "Triệu Quang Phục (Dạ Trạch Vương) bám trụ ở đầm Dạ Trạch, đánh bại quân Lương năm 550."
                },
                {
                  "id": "ck1_n_mc18",
                  "question": "[Bài 8] Hai cuộc khởi nghĩa lớn của Mai Thúc Loan và Phùng Hưng trong thế kỉ VIII đều nhằm chống lại chính quyền đô hộ của triều đại nào?",
                  "options": [
                    "Nhà Đường",
                    "Nhà Hán",
                    "Nhà Ngô",
                    "Nhà Minh"
                  ],
                  "correct": 0,
                  "explanation": "Cả Mai Thúc Loan (Mai Hắc Đế) và Phùng Hưng (Bố Cái Đại Vương) đều lãnh đạo nhân dân chống nhà Đường."
                },
                {
                  "id": "ck1_n_mc19",
                  "question": "[Bài 8] Năm 1416, Lê Lợi cùng các hào kiệt đã tổ chức sự kiện nào để kết nghĩa anh em, thề quyết tâm đánh đuổi giặc Minh?",
                  "options": [
                    "Hội thề Lũng Nhai (Thanh Hóa)",
                    "Hội thề Đông Quan",
                    "Hội nghị Diên Hồng",
                    "Hội nghị Bình Than"
                  ],
                  "correct": 0,
                  "explanation": "Hội thề Lũng Nhai (1416) là bước chuẩn bị quan trọng về tổ chức và tinh thần trước khi dựng cờ năm 1418."
                },
                {
                  "id": "ck1_n_mc20",
                  "question": "[Bài 8] Tướng lĩnh nào của nghĩa quân Lam Sơn đã hiến kế tiến vào giải phóng Nghệ An (cuối năm 1424) tạo ra bước ngoặt chiến lược?",
                  "options": [
                    "Nguyễn Chích",
                    "Nguyễn Trãi",
                    "Lê Lai",
                    "Trần Nguyên Hãn"
                  ],
                  "correct": 0,
                  "explanation": "Nguyễn Chích đề xuất rời núi rừng Thanh Hóa vào đánh chiếm Nghệ An — nơi đất rộng người đông, hiểm yếu."
                },
                {
                  "id": "ck1_n_mc21",
                  "question": "[Bài 8] Sự kiện nào ngày 10/12/1427 đã chính thức chấm dứt chiến tranh, buộc Vương Thông phải rút hết quân Minh về nước?",
                  "options": [
                    "Hội thề Đông Quan",
                    "Trận Tốt Động – Chúc Động",
                    "Hội thề Lũng Nhai",
                    "Trận Bạch Đằng"
                  ],
                  "correct": 0,
                  "explanation": "Tại Hội thề Đông Quan, quân Minh cam kết rút quân và được nghĩa quân Lam Sơn cấp thuyền, ngựa, lương thực."
                },
                {
                  "id": "ck1_n_mc22",
                  "question": "[Bài 8] Khẩu hiệu nào được Nguyễn Huệ sử dụng khi tiến quân ra Bắc lần thứ nhất (tháng 6/1786) để lật đổ chính quyền chúa Trịnh?",
                  "options": [
                    "'Phù Lê diệt Trịnh'",
                    "'Tiên phát chế nhân'",
                    "'Bình Ngô phục quốc'",
                    "'Vườn không nhà trống'"
                  ],
                  "correct": 0,
                  "explanation": "Khẩu hiệu 'Phù Lê diệt Trịnh' giúp Nguyễn Huệ tranh thủ sự ủng hộ của nhân dân Đàng Ngoài và xóa bỏ họ Trịnh."
                },
                {
                  "id": "ck1_n_mc23",
                  "question": "[Bài 8] Điểm chung nổi bật nhất giữa khởi nghĩa Lam Sơn (1418–1427) và phong trào Tây Sơn (cuối thế kỉ XVIII) là gì?",
                  "options": [
                    "Đều quy tụ được sức mạnh đại đoàn kết nhân dân, phát triển thành chiến tranh giải phóng dân tộc thắng lợi vẻ vang",
                    "Đều chỉ diễn ra ở vùng đồng bằng Bắc Bộ",
                    "Đều chống lại cùng một kẻ thù là thực dân Pháp",
                    "Đều thất bại sau khi thủ lĩnh qua đời sớm"
                  ],
                  "correct": 0,
                  "explanation": "Cả hai phong trào đều xuất phát từ nhân dân, biết chớp thời cơ và lập nên chiến công hiển hách."
                },
                {
                  "id": "ck1_n_mc24",
                  "question": "[Bài 8] Ba bài học lịch sử lớn nhất rút ra từ các cuộc khởi nghĩa và chiến tranh giải phóng dân tộc (TK III TCN – cuối TK XIX) là gì?",
                  "options": [
                    "Xây dựng lực lượng vững mạnh, củng cố khối đại đoàn kết toàn dân và nghệ thuật quân sự sáng tạo",
                    "Chỉ dựa vào thành lũy kiên cố, vũ khí ngoại nhập và cầu hòa dài lâu",
                    "Chỉ phát động đấu tranh ở thành thị và bỏ qua nông thôn",
                    "Tách rời đấu tranh quân sự khỏi lòng dân và văn hóa dân tộc"
                  ],
                  "correct": 0,
                  "explanation": "Đây là 3 bài học cốt lõi được nhấn mạnh trong Bảng đặc tả Bài 8."
                }
              ],
              "tf": [
                {
                  "id": "ck1_n_tf1",
                  "context": "[Ma trận Bài 6 - Nâng cao 1] Tư liệu: Cuộc đấu tranh giành độc lập ở Đông Nam Á trải qua ba giai đoạn chính từ cuối thế kỉ XIX đến năm 1975.",
                  "statements": [
                    {
                      "text": "a) [Biết] Giai đoạn cuối thế kỉ XIX – 1920 đánh dấu bước chuyển từ phong trào chống xâm lược dưới ngọn cờ phong kiến sang khuynh hướng tư sản.",
                      "answer": true,
                      "explanation": "Đúng. Đầu TK XX, các trí thức mới và tầng lớp tư sản bắt đầu dẫn dắt phong trào."
                    },
                    {
                      "text": "b) [Hiểu] Sự ra đời của Đảng Cộng sản In-đô-nê-xi-a (1920) và Đảng Cộng sản Việt Nam (1930) đã mở ra khuynh hướng vô sản trong phong trào giải phóng dân tộc.",
                      "answer": true,
                      "explanation": "Đúng. Giai đoạn 1920–1945 chứng kiến sự lớn mạnh của cả khuynh hướng tư sản lẫn vô sản."
                    },
                    {
                      "text": "c) [Vận dụng] Khác với Việt Nam phải tiến hành kháng chiến trường kì chống Pháp và Mỹ (1945–1975), Ma-lai-xi-a và Xin-ga-po giành độc lập chủ yếu qua con đường hòa bình, đàm phán.",
                      "answer": true,
                      "explanation": "Đúng. Hình thức giành độc lập ở Đông Nam Á rất đa dạng tùy bối cảnh từng nước."
                    },
                    {
                      "text": "d) [Vận dụng] Sau khi giành độc lập, các nước Đông Nam Á đều giữ nguyên mô hình kinh tế thuộc địa cũ mà không tiến hành công nghiệp hóa.",
                      "answer": false,
                      "explanation": "Sai. Các nước đều bước vào công cuộc tái thiết và công nghiệp hóa mạnh mẽ."
                    }
                  ]
                },
                {
                  "id": "ck1_n_tf2",
                  "context": "[Ma trận Bài 6 - Nâng cao 2] Tư liệu: Tác động của chế độ thực dân đối với các nước Đông Nam Á và liên hệ thực tế Việt Nam.",
                  "statements": [
                    {
                      "text": "a) [Biết] Chính sách cai trị phổ biến của thực dân phương Tây ở Đông Nam Á là 'chia để trị', vơ vét tài nguyên và kìm hãm văn hóa bản địa ('ngu dân').",
                      "answer": true,
                      "explanation": "Đúng. Đây là bản chất bóc lột của chủ nghĩa thực dân."
                    },
                    {
                      "text": "b) [Hiểu] Ở Việt Nam, thực dân Pháp thiết lập chính sách độc quyền, thuế khóa nặng nề khiến đời sống nông dân và công nhân vô cùng cơ cực.",
                      "answer": true,
                      "explanation": "Đúng. Hai cuộc khai thác thuộc địa của Pháp làm xã hội Việt Nam phân hóa sâu sắc."
                    },
                    {
                      "text": "c) [Vận dụng] Việc Việt Nam gia nhập ASEAN năm 1995 đã góp phần khép lại quá khứ đối đầu, mở ra thời kì hợp tác và phát triển chung của toàn khu vực.",
                      "answer": true,
                      "explanation": "Đúng. Việt Nam là thành viên thứ 7 của ASEAN (28/7/1995)."
                    },
                    {
                      "text": "d) [Vận dụng] Nhờ công lao 'khai hóa' của thực dân phương Tây, Việt Nam trước năm 1945 đã có nền giáo dục phổ cập hiện đại cho toàn dân.",
                      "answer": false,
                      "explanation": "Sai. Chính sách 'ngu dân' của Pháp khiến hơn 90% dân số Việt Nam trước 1945 mù chữ."
                    }
                  ]
                },
                {
                  "id": "ck1_n_tf3",
                  "context": "[Ma trận Bài 7 - Nâng cao 1] Tư liệu: Cuộc kháng chiến chống Tống thời Lý (1075–1077) dưới sự chỉ huy của Thái úy Lý Thường Kiệt.",
                  "statements": [
                    {
                      "text": "a) [Biết] Năm 1075, Lý Thường Kiệt đưa quân sang đánh phá thành Ung Châu, Khâm Châu, Liêm Châu để triệt phá hậu cần của nhà Tống.",
                      "answer": true,
                      "explanation": "Đúng. Đây là đòn phủ đầu 'Tiên phát chế nhân' vô cùng táo bạo."
                    },
                    {
                      "text": "b) [Hiểu] Bài thơ 'Nam quốc sơn hà' vang lên bên phòng tuyến sông Như Nguyệt (1077) khẳng định chủ quyền thiêng liêng và khích lệ ý chí quyết thắng của quân dân Đại Việt.",
                      "answer": true,
                      "explanation": "Đúng. Bài thơ được coi là bản Tuyên ngôn Độc lập đầu tiên của dân tộc."
                    },
                    {
                      "text": "c) [Vận dụng] Tư tưởng chủ động phòng ngừa chiến tranh từ sớm, từ xa của Lý Thường Kiệt vẫn được kế thừa trong chiến lược bảo vệ Tổ quốc Việt Nam ngày nay.",
                      "answer": true,
                      "explanation": "Đúng. Bảo vệ Tổ quốc 'từ sớm, từ xa' là tư tưởng chiến lược quan trọng hiện nay."
                    },
                    {
                      "text": "d) [Vận dụng] Sau chiến thắng Như Nguyệt, nhà Lý từ chối mọi đề nghị giảng hòa và truy kích quân Tống đến tận kinh đô Biện Kinh.",
                      "answer": false,
                      "explanation": "Sai. Lý Thường Kiệt chủ động đề nghị giảng hòa để kết thúc chiến tranh trong hòa hiếu."
                    }
                  ]
                },
                {
                  "id": "ck1_n_tf4",
                  "context": "[Ma trận Bài 7 - Nâng cao 2] Tư liệu: Ba lần kháng chiến chống quân xâm lược Mông – Nguyên của quân dân nhà Trần (1258, 1285, 1287–1288).",
                  "statements": [
                    {
                      "text": "a) [Biết] Cả ba lần đối mặt với vó ngựa Mông – Nguyên, nhà Trần đều thắng lợi với những trận đánh lớn như Đông Bộ Đầu, Chương Dương, Hàm Tử, Vân Đồn và Bạch Đằng.",
                      "answer": true,
                      "explanation": "Đúng. Đây là những chiến công tiêu biểu trong 3 lần kháng chiến."
                    },
                    {
                      "text": "b) [Hiểu] Sự đoàn kết giữa hoàng tộc nhà Trần với nhân dân (qua Hội nghị Bình Than, Hội nghị Diên Hồng và Hịch tướng sĩ) là nhân tố quyết định giúp Đại Việt vượt qua thế giặc mạnh.",
                      "answer": true,
                      "explanation": "Đúng. Triều đình và nhân dân đồng lòng 'trăm họ đều là binh'."
                    },
                    {
                      "text": "c) [Vận dụng] Chiến thắng Bạch Đằng năm 1288 cho thấy tầm quan trọng của việc nghiên cứu, tận dụng địa hình sông nước và quy luật thủy triều trong nghệ thuật quân sự Việt Nam.",
                      "answer": true,
                      "explanation": "Đúng. Trần Quốc Tuấn kế thừa xuất sắc kinh nghiệm bãi cọc ngầm của Ngô Quyền năm 938."
                    },
                    {
                      "text": "d) [Vận dụng] Trong ba lần kháng chiến, nhà Trần luôn giữ cố định quân chủ lực ở Thăng Long để đánh trực diện với kỵ binh Mông Cổ ngay từ ngày đầu.",
                      "answer": false,
                      "explanation": "Sai. Nhà Trần chủ động rút khỏi Thăng Long thực hiện 'vườn không nhà trống' để bảo toàn lực lượng."
                    }
                  ]
                },
                {
                  "id": "ck1_n_tf5",
                  "context": "[Ma trận Bài 7 - Nâng cao 3] Tư liệu: Thắng lợi của phong trào Tây Sơn chống quân Xiêm (1785) và quân Thanh (1789) dưới sự chỉ huy của thiên tài quân sự Nguyễn Huệ (Quang Trung).",
                  "statements": [
                    {
                      "text": "a) [Biết] Đầu năm 1785, Nguyễn Huệ đánh tan 5 vạn quân Xiêm tại khúc sông Tiền từ Rạch Gầm đến Xoài Mút.",
                      "answer": true,
                      "explanation": "Đúng. Đập tan hoàn toàn âm mưu can thiệp của phong kiến Xiêm vào Gia Định."
                    },
                    {
                      "text": "b) [Hiểu] Việc rút quân chiến lược về phòng tuyến Tam Điệp – Biện Sơn của Ngô Thì Nhậm (cuối 1788) đã tạo điều kiện cho đại quân Quang Trung phản công thần tốc dịp Tết Kỷ Dậu.",
                      "answer": true,
                      "explanation": "Đúng. Kế hoạch rút lui chủ động giúp bảo toàn lực lượng và giữ bí mật chiến dịch."
                    },
                    {
                      "text": "c) [Vận dụng] Tinh thần 'đánh cho để dài tóc, đánh cho để đen răng' trong lời hiệu dụ của Quang Trung nhấn mạnh mục tiêu bảo vệ độc lập gắn liền với bảo vệ bản sắc văn hóa dân tộc.",
                      "answer": true,
                      "explanation": "Đúng. Giữ nước cũng chính là giữ gìn tiếng nói, phong tục, bản sắc Việt."
                    },
                    {
                      "text": "d) [Vận dụng] Chiến thắng Ngọc Hồi – Đống Đa chỉ có ý nghĩa bảo vệ ngai vàng cho dòng họ Tây Sơn chứ không có giá trị đối với độc lập dân tộc.",
                      "answer": false,
                      "explanation": "Sai. Đây là chiến công vĩ đại quét sạch 29 vạn quân Thanh xâm lược, giữ vững độc lập Tổ quốc."
                    }
                  ]
                },
                {
                  "id": "ck1_n_tf6",
                  "context": "[Ma trận Bài 7 - Nâng cao 4 (Chuẩn bị Tự luận)] Tư liệu: Bài học lịch sử từ các cuộc kháng chiến thắng lợi và không thành công trong lịch sử Việt Nam.",
                  "statements": [
                    {
                      "text": "a) [Biết] Thất bại của An Dương Vương (179 TCN) gắn liền với sự chủ quan, mất cảnh giác trước âm mưu của Triệu Đà.",
                      "answer": true,
                      "explanation": "Đúng. Bài học cảnh giác trước kẻ thù luôn còn nguyên giá trị."
                    },
                    {
                      "text": "b) [Hiểu] Triều đình nhà Nguyễn (1858–1884) thất bại trước thực dân Pháp chủ yếu vì đường lối thủ hòa, thiếu quyết tâm và xa rời phong trào kháng chiến của nhân dân.",
                      "answer": true,
                      "explanation": "Đúng. Sự do dự của triều đình Huế làm mất đi nhiều cơ hội đánh thắng Pháp."
                    },
                    {
                      "text": "c) [Vận dụng] Trong bối cảnh hiện nay, việc tăng cường khối đại đoàn kết toàn dân và cảnh giác trước mọi âm mưu chia rẽ là bài học trực tiếp từ lịch sử chống ngoại xâm.",
                      "answer": true,
                      "explanation": "Đúng. Đoàn kết và cảnh giác là hai trụ cột bảo vệ an ninh quốc gia."
                    },
                    {
                      "text": "d) [Vận dụng] Học sinh chỉ cần học thuộc mốc năm mà không cần rút ra giá trị thực tiễn của lịch sử đối với công cuộc bảo vệ Tổ quốc.",
                      "answer": false,
                      "explanation": "Sai. Mục tiêu của chương trình mới là vận dụng bài học lịch sử vào cuộc sống và trách nhiệm công dân."
                    }
                  ]
                },
                {
                  "id": "ck1_n_tf7",
                  "context": "[Ma trận Bài 8 - Nâng cao 1] Tư liệu: Phong trào đấu tranh giành độc lập thời kì Bắc thuộc (thế kỉ I – thế kỉ VIII) là bản anh hùng ca bất khuất của dân tộc Việt.",
                  "statements": [
                    {
                      "text": "a) [Biết] Cuộc khởi nghĩa Hai Bà Trưng (40–43) và Bà Triệu (248) là những cuộc đấu tranh tiêu biểu chống lại sự thống trị của nhà Hán và nhà Ngô.",
                      "answer": true,
                      "explanation": "Đúng. Hai cuộc khởi nghĩa khẳng định vai trò đặc biệt của phụ nữ Việt Nam."
                    },
                    {
                      "text": "b) [Hiểu] Việc Lý Bí lập ra nhà nước Vạn Xuân (544) đánh dấu bước trưởng thành của ý thức độc lập, khẳng định nước ta ngang hàng với các triều đại phương Bắc.",
                      "answer": true,
                      "explanation": "Đúng. Lý Bí xưng Hoàng đế, đặt niên hiệu riêng và quốc hiệu Vạn Xuân."
                    },
                    {
                      "text": "c) [Vận dụng] Truyền thống yêu nước và ý chí không chịu khuất phục từ các cuộc khởi nghĩa thời Bắc thuộc là cội nguồn sức mạnh giúp dân tộc Việt Nam vượt qua mọi thử thách hiện nay.",
                      "answer": true,
                      "explanation": "Đúng. Ý chí tự lực tự cường là di sản tinh thần vô giá."
                    },
                    {
                      "text": "d) [Vận dụng] Các cuộc khởi nghĩa thời Bắc thuộc hoàn toàn không để lại kinh nghiệm quân sự nào cho các thế hệ sau.",
                      "answer": false,
                      "explanation": "Sai. Chiến thuật đánh du kích ở đầm Dạ Trạch của Triệu Quang Phục là kinh nghiệm quý báu."
                    }
                  ]
                },
                {
                  "id": "ck1_n_tf8",
                  "context": "[Ma trận Bài 8 - Nâng cao 2] Tư liệu: Tổng kết giá trị lịch sử của khởi nghĩa Lam Sơn (1418–1427) và phong trào Tây Sơn (cuối thế kỉ XVIII).",
                  "statements": [
                    {
                      "text": "a) [Biết] Khởi nghĩa Lam Sơn trải qua 4 giai đoạn chính từ 1418 đến 1427, kết thúc bằng Hội thề Đông Quan chấm dứt 20 năm đô hộ của nhà Minh.",
                      "answer": true,
                      "explanation": "Đúng. Tháng 1/1428, toàn bộ quân Minh rút về nước."
                    },
                    {
                      "text": "b) [Hiểu] Cả khởi nghĩa Lam Sơn và phong trào Tây Sơn đều chứng minh vai trò quyết định của việc xây dựng căn cứ địa vững chắc và chớp thời cơ chiến lược.",
                      "answer": true,
                      "explanation": "Đúng. Từ Lam Sơn – Nghệ An đến Tây Sơn thượng đạo – Quy Nhơn đều là bàn đạp quyết định."
                    },
                    {
                      "text": "c) [Vận dụng] Tinh thần 'lấy đại nghĩa để thắng hung tàn, lấy chí nhân để thay cường bạo' là nền tảng cho đường lối đối ngoại hòa bình, nhân văn của Việt Nam hiện nay.",
                      "answer": true,
                      "explanation": "Đúng. Việt Nam luôn kiên quyết bảo vệ chủ quyền nhưng yêu chuộng hòa bình."
                    },
                    {
                      "text": "d) [Vận dụng] Ngày nay, bài học về xây dựng lực lượng và đoàn kết toàn dân chỉ áp dụng trong chiến tranh, không có ý nghĩa trong phát triển kinh tế – xã hội.",
                      "answer": false,
                      "explanation": "Sai. Đại đoàn kết toàn dân là động lực lớn nhất trong cả xây dựng và bảo vệ Tổ quốc."
                    }
                  ]
                }
              ],
              "short": []
            }
          }
        }
      ]
    },
    {
      "id": "dia",
      "name": "Địa lí",
      "hasCalculation": true,
      "lessons": [],
      "matrices": []
    },
    {
      "id": "ktpl",
      "name": "Kinh tế – Pháp luật",
      "hasCalculation": false,
      "lessons": [],
      "matrices": []
    }
  ]
};
