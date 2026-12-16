/*
 * [AI_CONTENT_GUIDE] — HƯỚNG DẪN NẠP DỮ LIỆU CHO AI
 * - Mỗi khối lớp nằm ở một file riêng: lop1.js ... lop12.js
 * - Khi người dùng yêu cầu thêm bài học/câu hỏi cho lớp nào, chỉ cần sửa đúng file lop<N>.js đó.
 * - Cấu trúc mỗi bài học trong mảng `lessons` của môn học:
 *   {
 *     id: "baiX",
 *     title: "Bài X: Tên bài học",
 *     summaryHtml: "<p>Tóm tắt chắt lọc SGK cho nút Đọc nội dung</p>",
 *     levels: {
 *       hieu: {
 *         mc: [ { id, question, options: [A,B,C,D], correct: 0..3, explanation } ], // Chuẩn: 12 câu
 *         tf: [ { id, context, statements: [{ text, answer: true/false, explanation } x4] } ], // Chuẩn: 4 câu
 *         short: [ { id, question, answer: "...", explanation } ] // Chuẩn: 4 câu (CHỈ dùng khi hasCalculation: true)
 *       },
 *       nho: {
 *         mc: [ ... ],   // Chuẩn: 24 câu (gấp đôi mức Hiểu, xoáy sâu chi tiết)
 *         tf: [ ... ],   // Chuẩn: 8 câu
 *         short: [ ... ] // Chuẩn: 8 câu (nếu hasCalculation: true)
 *       }
 *       // KHÔNG tạo mức "vandung" trong file data — app tự động gộp Hiểu + Nhớ và trộn ngẫu nhiên!
 *     }
 *   }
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
      ]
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
      "id": "hoa",
      "name": "Hóa học",
      "hasCalculation": true,
      "lessons": []
    },
    {
      "id": "su",
      "name": "Lịch sử",
      "hasCalculation": false,
      "lessons": [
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
                }
              ],
              "tf": [],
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
                }
              ],
              "tf": [],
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
      "lessons": []
    },
    {
      "id": "ktpl",
      "name": "Kinh tế – Pháp luật",
      "hasCalculation": false,
      "lessons": []
    }
  ]
};
