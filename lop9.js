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
    },
    {
      "id": "gdcd",
      "name": "Giáo dục công dân",
      "hasCalculation": false,
      "lessons": [
        {
          "id": "decuong_bai1_6",
          "title": "Đề cương ôn tập GDCD 9 (Bài 1–6)",
          "summaryHtml": "<h3>Tóm tắt trọng tâm 6 bài</h3><ul><li><strong>Bài 1 – Sống có lí tưởng:</strong> Xác định mục đích sống cao đẹp, nỗ lực học tập, rèn luyện và vận dụng kiến thức vào thực tế để đóng góp cho cộng đồng và đất nước.</li><li><strong>Bài 2 – Khoan dung:</strong> Tôn trọng, thấu hiểu, chấp nhận sự khác biệt về cá tính, sở thích và sẵn sàng tha thứ khi người khác biết nhận lỗi, sửa lỗi.</li><li><strong>Bài 3 – Hoạt động cộng đồng:</strong> Tham gia các việc làm vì lợi ích chung (thiện nguyện, đền ơn đáp nghĩa, bảo vệ môi trường...) giúp bản thân sống có ý nghĩa và rèn kĩ năng.</li><li><strong>Bài 4 – Khách quan và công bằng:</strong> Nhìn nhận, đánh giá sự việc đúng bản chất, không thiên vị, đặt lợi ích chung lên trên tình cảm riêng tư.</li><li><strong>Bài 5 – Bảo vệ hòa bình:</strong> Hòa bình là không có chiến tranh hay xung đột vũ trang; con người sống vui vẻ, hòa thuận, hạnh phúc. Bảo vệ hòa bình là trách nhiệm của mọi quốc gia, dân tộc và từng công dân.</li><li><strong>Bài 6 – Quản lí thời gian hiệu quả:</strong> Sắp xếp, phân bổ thời gian hợp lí giữa học tập, rèn luyện và nghỉ ngơi để hoàn thành công việc theo kế hoạch, tránh quá tải.</li></ul><h3>Gợi ý trả lời Phần III – Tự luận (trong đề cương)</h3><ol><li><strong>Hậu quả thiếu khách quan, thiếu công bằng:</strong> Gây đánh giá sai lệch, làm nảy sinh mâu thuẫn, mất đoàn kết, xói mòn lòng tin và cản trở sự phát triển chung. <em>Liên hệ tục ngữ/ca dao:</em> \"Quân pháp bất vị thân\", \"Công ai nấy nhớ, tội ai nấy chịu\", \"Yêu ai yêu cả đường đi / Ghét ai ghét cả tông chi họ hàng\" (cảnh tỉnh lối nhìn cảm tính).</li><li><strong>Ý nghĩa câu ca dao về tình cảm và phép công:</strong> Khuyên con người giữ trọn tình cảm gia đình, thân thiết nhưng khi giải quyết công việc chung vẫn phải tuân thủ pháp luật và nguyên tắc công bằng, không vì nể nang mà làm sai.</li><li><strong>Vì sao nhân loại mong muốn hòa bình & hậu quả chiến tranh:</strong> Hòa bình mang lại cuộc sống an toàn, ổn định, phát triển và hạnh phúc. Chiến tranh gây thiệt hại nặng nề về tính mạng, sức khỏe, kinh tế, phá hủy cơ sở hạ tầng, di sản văn hóa và kìm hãm sự phát triển của xã hội.</li><li><strong>Việc làm cụ thể học sinh có thể tham gia bảo vệ hòa bình:</strong> Học tập tốt, cư xử văn minh, tôn trọng sự khác biệt, giải quyết mâu thuẫn bằng đối thoại hòa bình, tham gia hoạt động đền ơn đáp nghĩa, giao lưu hữu nghị và phản đối bạo lực, chiến tranh.</li><li><strong>Tình huống bạn T mê bóng đá bỏ bê bài vở:</strong><br/><em>a) Nhận xét:</em> T chưa biết quản lí thời gian hiệu quả, mất cân bằng giữa giải trí và học tập nên bị mệt mỏi, nợ bài tập và còn bảo thủ khi bạn bè góp ý.<br/><em>b) Gợi ý cải thiện:</em> Lập thời gian biểu cụ thể, ưu tiên hoàn thành bài tập trước, giới hạn khung giờ chơi bóng hợp lí, đảm bảo thời gian ngủ nghỉ và biết lắng nghe góp ý tích cực từ bạn bè.</li></ol>",
          "levels": {
            "hieu": {
              "mc": [
                {
                  "id": "gdcd_h_mc1",
                  "question": "Câu 1 (Đề cương): Hành vi nào cho thấy thanh niên hiện nay sống có lí tưởng?",
                  "options": [
                    "Biết áp dụng kiến thức đã học vào đời sống thực tế.",
                    "Chỉ theo đuổi tiền bạc và danh vọng cá nhân.",
                    "Có ước mơ nhưng thường xuyên chần chừ, trì hoãn.",
                    "Sống hoàn toàn theo mong muốn áp đặt của người khác."
                  ],
                  "correct": 0,
                  "explanation": "Sống có lí tưởng thể hiện ở việc nỗ lực học tập và vận dụng kiến thức vào thực tiễn để tạo ra giá trị cho bản thân và xã hội."
                },
                {
                  "id": "gdcd_h_mc2",
                  "question": "Câu 2 (Đề cương): Biểu hiện đúng của lí tưởng sống ở thanh niên Việt Nam hiện nay là gì?",
                  "options": [
                    "Sống có trách nhiệm với xã hội và cộng đồng.",
                    "Chỉ chú trọng lợi ích vật chất và địa vị.",
                    "Sống buông xuôi, không có ước mơ, hoài bão.",
                    "Xem nhẹ lịch sử và truyền thống dân tộc."
                  ],
                  "correct": 0,
                  "explanation": "Thanh niên sống có lí tưởng luôn gắn mục tiêu cá nhân với trách nhiệm xã hội và sự phát triển của đất nước."
                },
                {
                  "id": "gdcd_h_mc3",
                  "question": "Câu 3 (Đề cương): Cách ứng xử nào dưới đây thể hiện lòng khoan dung?",
                  "options": [
                    "Kiên quyết không tha thứ cho bất kì sai sót nào.",
                    "Chỉ trích tất cả những người từng phạm lỗi.",
                    "Ganh ghét, hẹp hòi với người mình không có thiện cảm.",
                    "Tôn trọng và chấp nhận nét riêng về cá tính, sở thích của người khác."
                  ],
                  "correct": 3,
                  "explanation": "Khoan dung là biết tôn trọng sự khác biệt và sẵn sàng thông cảm, tha thứ cho lỗi lầm của người khác."
                },
                {
                  "id": "gdcd_h_mc4",
                  "question": "Câu 4 (Đề cương): Khi tham gia hoạt động cộng đồng, thanh thiếu niên nhận được lợi ích nào?",
                  "options": [
                    "Cảm nhận cuộc sống của bản thân trở nên ý nghĩa hơn.",
                    "Kĩ năng xã hội ngày càng bị hạn chế.",
                    "Cảm thấy việc giúp đỡ mọi người thật phiền phức.",
                    "Chỉ giúp tăng sức khỏe thể chất thuần túy."
                  ],
                  "correct": 0,
                  "explanation": "Tham gia hoạt động vì cộng đồng giúp ta thấy sống có ích, mở rộng hiểu biết và rèn luyện nhiều kĩ năng sống tích cực."
                },
                {
                  "id": "gdcd_h_mc5",
                  "question": "Câu 5 (Đề cương): Lời dạy của Bác Hồ về việc đặt việc công, việc nước lên trước việc riêng nói đến phẩm chất nào?",
                  "options": [
                    "Thật thà và trung thực.",
                    "Trung thành và trách nhiệm.",
                    "Khách quan và công bằng.",
                    "Chí công và khách quan."
                  ],
                  "correct": 3,
                  "explanation": "Đặt lợi ích chung lên trên lợi ích riêng thể hiện tinh thần chí công vô tư và khách quan trong giải quyết công việc."
                },
                {
                  "id": "gdcd_h_mc6",
                  "question": "Câu 6 (Đề cương): Câu nói \"Công ai nấy nhớ, tội ai nấy chịu\" nhấn mạnh điều gì?",
                  "options": [
                    "Cần thu thập đầy đủ chứng cứ khi xét xử.",
                    "Lối sống ích kỉ, chỉ nghĩ đến lợi ích bản thân.",
                    "Nguyên tắc công bằng: mỗi người tự chịu trách nhiệm về việc mình làm.",
                    "Sự bất bình đẳng trong đối xử giữa các cá nhân."
                  ],
                  "correct": 2,
                  "explanation": "Câu nói khẳng định sự công minh: khen đúng người có công, xử lí đúng người có lỗi."
                },
                {
                  "id": "gdcd_h_mc7",
                  "question": "Câu 7 (Đề cương): Câu tục ngữ nào nói về sự công bằng, khách quan trong nhìn nhận và đánh giá?",
                  "options": [
                    "Nén bạc đâm toạc tờ giấy.",
                    "Quân pháp bất vị thân.",
                    "Chín bỏ làm mười.",
                    "Mập mờ đánh lận con đen."
                  ],
                  "correct": 1,
                  "explanation": "\"Quân pháp bất vị thân\" nghĩa là phép nước công minh, không thiên vị người thân."
                },
                {
                  "id": "gdcd_h_mc8",
                  "question": "Câu 8 (Đề cương): Bộ từ đúng điền vào khái niệm hòa bình (không có __ hay xung đột __; con người sống vui vẻ, hòa thuận, __; là __ của toàn nhân loại) là?",
                  "options": [
                    "chiến tranh, vũ trang, hạnh phúc, khát vọng",
                    "vũ trang, chiến tranh, bình đẳng, tiến bộ",
                    "chiến tranh, vũ trang, bình đẳng, tiến bộ",
                    "mâu thuẫn, vũ trang, bình đẳng, tôn trọng"
                  ],
                  "correct": 0,
                  "explanation": "Hòa bình là tình trạng không có chiến tranh hay xung đột vũ trang, con người sống vui vẻ, hòa thuận, hạnh phúc và là khát vọng của toàn nhân loại."
                },
                {
                  "id": "gdcd_h_mc9",
                  "question": "Câu 9 (Đề cương): Hoạt động nào KHÔNG thuộc tính chất của chiến tranh phi nghĩa?",
                  "options": [
                    "Xóa bỏ độc lập, tự do của quốc gia có chủ quyền.",
                    "Đồng hóa hoặc triệt tiêu sự tồn tại của các dân tộc.",
                    "Bảo tồn và phát huy các giá trị văn hóa truyền thống.",
                    "Xâm chiếm lãnh thổ, cướp đoạt tài nguyên và nô dịch nhân dân."
                  ],
                  "correct": 2,
                  "explanation": "Gìn giữ và phát huy giá trị văn hóa truyền thống là việc làm tích cực, mang tính bảo vệ chứ không phải chiến tranh phi nghĩa."
                },
                {
                  "id": "gdcd_h_mc10",
                  "question": "Câu 10 (Đề cương): Ai có trách nhiệm bảo vệ hòa bình?",
                  "options": [
                    "Chỉ những nước có nền kinh tế mạnh.",
                    "Chỉ các nhà lãnh đạo quốc gia.",
                    "Tất cả các quốc gia, dân tộc và mỗi công dân.",
                    "Chỉ các tổ chức quốc tế."
                  ],
                  "correct": 2,
                  "explanation": "Hòa bình là giá trị chung của nhân loại nên việc bảo vệ hòa bình là trách nhiệm của tất cả các nước, dân tộc và từng người dân."
                },
                {
                  "id": "gdcd_h_mc11",
                  "question": "Câu 11 (Đề cương): Theo phương châm đối ngoại, Việt Nam sẵn sàng là bạn, đối tác tin cậy của các nước phấn đấu vì điều gì?",
                  "options": [
                    "Hòa bình, dân chủ và phát triển.",
                    "Hòa bình, độc lập và phát triển.",
                    "Hòa bình, hữu nghị và phát triển.",
                    "Hòa bình, hợp tác và phát triển."
                  ],
                  "correct": 3,
                  "explanation": "Phương châm đối ngoại trong chương trình GDCD 9 nêu rõ mục tiêu phấn đấu vì \"hòa bình, hợp tác và phát triển\"."
                },
                {
                  "id": "gdcd_h_mc12",
                  "question": "Câu 12 (Đề cương): Quản lí thời gian hiệu quả được hiểu là gì?",
                  "options": [
                    "Dùng thời gian tùy hứng theo sở thích cá nhân.",
                    "Sắp xếp và sử dụng thời gian hợp lí để hoàn thành công việc đúng kế hoạch.",
                    "Dành phần lớn thời gian trong ngày cho vui chơi giải trí.",
                    "Làm việc theo cảm hứng nhất thời, không cần lập lịch."
                  ],
                  "correct": 1,
                  "explanation": "Quản lí thời gian hiệu quả là biết lập kế hoạch và phân bổ thời gian khoa học để đạt mục tiêu đề ra."
                }
              ],
              "tf": [
                {
                  "id": "gdcd_h_tf1",
                  "context": "Câu 1 (Đề cương): Nhận định các câu ca dao, tục ngữ sau có nói về khách quan và công bằng hay không:",
                  "statements": [
                    {
                      "text": "Câu \"Suy bụng ta ra bụng người\" thể hiện đánh giá khách quan, công bằng.",
                      "answer": false,
                      "explanation": "Câu này chỉ lối suy diễn chủ quan từ bản thân sang người khác, thiếu khách quan."
                    },
                    {
                      "text": "Câu \"Khôn ngoan tính trọn mọi bề / Chẳng cho ai lận, chẳng hề lận ai\" thể hiện sự công bằng.",
                      "answer": true,
                      "explanation": "Hành xử sòng phẳng, không gian lận người khác và không để ai lừa dối là biểu hiện công bằng."
                    },
                    {
                      "text": "Câu \"Đi hỏi già, về nhà hỏi trẻ\" nói trực tiếp về nguyên tắc công bằng.",
                      "answer": false,
                      "explanation": "Câu này nói về kinh nghiệm học hỏi, lắng nghe từ nhiều lứa tuổi."
                    },
                    {
                      "text": "Câu \"Yêu ai yêu cả đường đi / Ghét ai ghét cả tông chi họ hàng\" thể hiện khách quan.",
                      "answer": false,
                      "explanation": "Đây là biểu hiện đánh giá cảm tính, thiên vị, thiếu khách quan và công bằng."
                    }
                  ]
                },
                {
                  "id": "gdcd_h_tf2",
                  "context": "Câu 2 (Đề cương): Trong cuộc thi \"Tìm kiếm tài năng\" của lớp 9A, khi bạn P chuẩn bị bỏ phiếu bình chọn tiết mục xuất sắc nhất, bạn Q đưa ra các lời khuyên sau:",
                  "statements": [
                    {
                      "text": "Khuyên bỏ phiếu cho bạn A chỉ vì nhóm chơi thân với nhau là đúng.",
                      "answer": false,
                      "explanation": "Chọn theo tình cảm thân thiết là thiên vị, không công bằng với các thí sinh khác."
                    },
                    {
                      "text": "Khuyên xem xét kĩ các tiết mục và bầu chọn theo đúng thực lực là khách quan.",
                      "answer": true,
                      "explanation": "Bỏ phiếu dựa trên chất lượng thực tế là cách đánh giá khách quan, công bằng."
                    },
                    {
                      "text": "Nhắc không để tình bạn làm ảnh hưởng đến lá phiếu là thể hiện sự công bằng.",
                      "answer": true,
                      "explanation": "Tách bạch tình cảm cá nhân khỏi việc đánh giá chung giúp đảm bảo tính công bằng."
                    },
                    {
                      "text": "Rủ bỏ phiếu giống mình cho bạn A dù tiết mục của A chưa xuất sắc nhất là khách quan.",
                      "answer": false,
                      "explanation": "Bầu chọn không đúng năng lực thực tế là thiếu khách quan."
                    }
                  ]
                },
                {
                  "id": "gdcd_h_tf3",
                  "context": "Câu 3 (Đề cương): Sau chuyến viếng nghĩa trang liệt sĩ, học sinh lớp 9A viết thu hoạch. K phản đối bạo lực vì gây thiệt hại lớn; T nghĩ xung đột chỉ giải quyết bằng vũ lực; H cho rằng học sinh cần đấu tranh vì hòa bình.",
                  "statements": [
                    {
                      "text": "Viếng nghĩa trang liệt sĩ chỉ thể hiện lòng biết ơn, không phải hoạt động cộng đồng.",
                      "answer": false,
                      "explanation": "Đền ơn đáp nghĩa là một dạng hoạt động cộng đồng giàu ý nghĩa."
                    },
                    {
                      "text": "K phản đối việc dùng bạo lực giải quyết mâu thuẫn là nhận định chủ quan cá nhân.",
                      "answer": false,
                      "explanation": "Đó là nhận thức đúng đắn, phù hợp với tinh thần bảo vệ hòa bình."
                    },
                    {
                      "text": "Quan điểm của lớp trưởng H về trách nhiệm học sinh với hòa bình là thiếu công bằng.",
                      "answer": false,
                      "explanation": "Bảo vệ hòa bình là trách nhiệm chung của mọi người, kể cả học sinh."
                    },
                    {
                      "text": "Bảo vệ hòa bình là vấn đề toàn cầu và học sinh THCS nên góp sức bằng việc làm phù hợp.",
                      "answer": true,
                      "explanation": "Học sinh có thể góp phần bảo vệ hòa bình qua học tập, cư xử văn minh và hoạt động tập thể."
                    }
                  ]
                },
                {
                  "id": "gdcd_h_tf4",
                  "context": "Câu 4 & Câu 6 (Đề cương - nội dung giống nhau): Bạn B (trong câu hỏi ghi B/Bích) tích cực tham gia thiện nguyện, quyên góp sách vở ngoài giờ học. Bạn thân khuyên B không nên tham gia vì sợ ảnh hưởng việc học.",
                  "statements": [
                    {
                      "text": "Quyên góp sách vở giúp học sinh khó khăn là hoạt động cộng đồng.",
                      "answer": true,
                      "explanation": "Đây là hoạt động thiện nguyện hướng tới lợi ích của cộng đồng."
                    },
                    {
                      "text": "Sẵn sàng giúp đỡ người gặp khó khăn là biểu hiện đặc trưng của lòng khoan dung.",
                      "answer": false,
                      "explanation": "Hành động này thể hiện sự sẻ chia, tương thân tương ái và trách nhiệm cộng đồng; khoan dung nhấn mạnh sự tôn trọng khác biệt và tha thứ."
                    },
                    {
                      "text": "Vừa học tập vừa tham gia thiện nguyện ngoài giờ cho thấy biết sắp xếp thời gian hợp lí.",
                      "answer": true,
                      "explanation": "Chủ động bố trí lịch hoạt động ngoài giờ học thể hiện kĩ năng quản lí thời gian hiệu quả."
                    },
                    {
                      "text": "Lời khuyên của bạn thân rằng không nên tham gia hoạt động cộng đồng là đánh giá khách quan.",
                      "answer": false,
                      "explanation": "Đánh giá như vậy mang tính phiến diện vì chưa nhìn thấy lợi ích tích cực khi cân bằng tốt việc học và hoạt động xã hội."
                    }
                  ]
                },
                {
                  "id": "gdcd_h_tf5",
                  "context": "Câu 5 (Đề cương): Bạn A đặt ra nhiều mục tiêu trong học kì I (lên học sinh giỏi, tự học ngoại ngữ, học võ cổ truyền, tham gia CLB thể thao). Sau một thời gian, A mệt mỏi và muốn bỏ cuộc.",
                  "statements": [
                    {
                      "text": "A mệt mỏi vì đặt nhiều mục tiêu nhưng chưa biết bố trí thời gian khoa học.",
                      "answer": true,
                      "explanation": "Thiếu kế hoạch phân bổ thời gian dễ gây quá tải và nản chí."
                    },
                    {
                      "text": "Nâng kết quả học tập từ khá lên giỏi là một mục tiêu của bạn A.",
                      "answer": true,
                      "explanation": "Đúng với thông tin nêu trong tình huống."
                    },
                    {
                      "text": "Mục tiêu học tập kết hợp thể thao chắc chắn đã vượt quá khả năng của A.",
                      "answer": false,
                      "explanation": "Chưa thể kết luận vượt quá năng lực; nguyên nhân chính là chưa sắp xếp thời gian và mức độ ưu tiên hợp lí."
                    },
                    {
                      "text": "Khi mệt mỏi, A nên từ bỏ toàn bộ mục tiêu vì không cần quản lí thời gian.",
                      "answer": false,
                      "explanation": "Cần rà soát, điều chỉnh kế hoạch và phân bổ thời gian hợp lí thay vì bỏ cuộc hoàn toàn."
                    }
                  ]
                }
              ],
              "short": []
            },
            "nho": {
              "mc": [
                {
                  "id": "gdcd_n_mc1",
                  "question": "Bước đầu tiên giúp học sinh lớp 9 rèn luyện lối sống có lí tưởng là gì?",
                  "options": [
                    "Xác định mục tiêu học tập rõ ràng và lên kế hoạch phấn đấu.",
                    "Chờ đến khi lớn tuổi mới suy nghĩ về tương lai.",
                    "Làm theo mọi lựa chọn của bạn bè xung quanh.",
                    "Tránh tham gia các phong trào tập thể để tiết kiệm sức."
                  ],
                  "correct": 0,
                  "explanation": "Lí tưởng lớn luôn bắt đầu từ những mục tiêu cụ thể, phù hợp lứa tuổi học sinh."
                },
                {
                  "id": "gdcd_n_mc2",
                  "question": "Hành vi nào trái ngược với lối sống có lí tưởng?",
                  "options": [
                    "Tự giác học tập và rèn luyện mỗi ngày.",
                    "Sống ích kỉ, thờ ơ với tập thể và ngại khó.",
                    "Chủ động tìm tòi kiến thức mới.",
                    "Tích cực tham gia hoạt động giữ gìn môi trường."
                  ],
                  "correct": 1,
                  "explanation": "Sống thiếu mục tiêu, thờ ơ và ngại phấn đấu đi ngược lại tinh thần sống có lí tưởng."
                },
                {
                  "id": "gdcd_n_mc3",
                  "question": "Ý nghĩa quan trọng nhất của việc sống có lí tưởng đối với cá nhân là gì?",
                  "options": [
                    "Có động lực vượt khó và hoàn thiện bản thân.",
                    "Không bao giờ gặp thất bại trong cuộc sống.",
                    "Được miễn thực hiện các nghĩa vụ chung.",
                    "Luôn giàu có hơn tất cả mọi người."
                  ],
                  "correct": 0,
                  "explanation": "Lí tưởng tạo ra động lực bền bỉ để mỗi người vượt qua trở ngại."
                },
                {
                  "id": "gdcd_n_mc4",
                  "question": "Người có lí tưởng sống cao đẹp sẽ ứng xử thế nào khi gặp thất bại?",
                  "options": [
                    "Bỏ cuộc ngay lập tức.",
                    "Đổ lỗi cho hoàn cảnh và bạn bè.",
                    "Rút kinh nghiệm, kiên trì điều chỉnh cách làm để tiếp tục.",
                    "Thu mình lại và ngừng học hỏi."
                  ],
                  "correct": 2,
                  "explanation": "Kiên trì và biết rút kinh nghiệm là phẩm chất cần có để theo đuổi lí tưởng."
                },
                {
                  "id": "gdcd_n_mc5",
                  "question": "Biểu hiện nào KHÔNG phải là lòng khoan dung?",
                  "options": [
                    "Bỏ qua cho lỗi lầm của bạn khi bạn thật lòng xin lỗi.",
                    "Bao che cho hành vi sai trái cố tình lặp lại nhiều lần.",
                    "Lắng nghe ý kiến khác biệt một cách tôn trọng.",
                    "Khích lệ bạn sửa chữa khuyết điểm."
                  ],
                  "correct": 1,
                  "explanation": "Khoan dung không đồng nghĩa với bao che, dung túng cho cái sai."
                },
                {
                  "id": "gdcd_n_mc6",
                  "question": "Vì sao trong cuộc sống chúng ta cần có lòng khoan dung?",
                  "options": [
                    "Để người khác không bao giờ góp ý mình.",
                    "Để giữ hòa khí, xây dựng quan hệ gắn kết và giúp người mắc lỗi có cơ hội sửa sai.",
                    "Để tự cho phép bản thân làm sai.",
                    "Để tránh phải chịu trách nhiệm cá nhân."
                  ],
                  "correct": 1,
                  "explanation": "Khoan dung giúp mọi người sống chan hòa và tạo động lực hoàn thiện bản thân."
                },
                {
                  "id": "gdcd_n_mc7",
                  "question": "Khi bạn trong lớp có sở thích khác mình nhưng không gây hại cho ai, em nên làm gì?",
                  "options": [
                    "Cười nhạo và lôi kéo mọi người xa lánh.",
                    "Ép bạn đổi sở thích giống mình.",
                    "Tôn trọng sự khác biệt đó.",
                    "Ngừng nói chuyện với bạn."
                  ],
                  "correct": 2,
                  "explanation": "Tôn trọng sở thích chính đáng của người khác là biểu hiện của khoan dung."
                },
                {
                  "id": "gdcd_n_mc8",
                  "question": "Cần phân biệt khoan dung với tính cách nào dưới đây?",
                  "options": [
                    "Sự rộng lượng.",
                    "Sự dễ dãi, xuề xòa không nguyên tắc.",
                    "Sự cảm thông.",
                    "Sự tôn trọng."
                  ],
                  "correct": 1,
                  "explanation": "Khoan dung luôn có nguyên tắc và hướng tới cái tốt, khác với sự dễ dãi."
                },
                {
                  "id": "gdcd_n_mc9",
                  "question": "Hoạt động nào dưới đây là hoạt động cộng đồng phù hợp với học sinh THCS?",
                  "options": [
                    "Tự ý rời nhà đi xa không báo gia đình.",
                    "Tham gia dọn vệ sinh tuyến đường xanh - sạch - đẹp của địa phương.",
                    "Vượt quá sức lực để quyên góp tiền lớn.",
                    "Nghỉ học dài ngày để đi du lịch."
                  ],
                  "correct": 1,
                  "explanation": "Giữ gìn vệ sinh môi trường là hoạt động cộng đồng thiết thực, vừa sức."
                },
                {
                  "id": "gdcd_n_mc10",
                  "question": "Thái độ đúng khi tham gia các hoạt động vì cộng đồng là gì?",
                  "options": [
                    "Làm đối phó cho xong để lấy điểm.",
                    "Tự giác, nhiệt tình, tôn trọng và hợp tác với mọi người.",
                    "Chỉ tham gia khi được khen thưởng tiền bạc.",
                    "Chê bai những việc làm nhỏ."
                  ],
                  "correct": 1,
                  "explanation": "Tham gia tự nguyện và có trách nhiệm mới phát huy trọn vẹn giá trị của hoạt động cộng đồng."
                },
                {
                  "id": "gdcd_n_mc11",
                  "question": "Hoạt động cộng đồng góp phần giúp xã hội như thế nào?",
                  "options": [
                    "Tăng khoảng cách giữa các tầng lớp.",
                    "Lan tỏa tinh thần tương thân tương ái, giảm bớt khó khăn trong cộng đồng.",
                    "Làm học sinh mất hết thời gian học.",
                    "Chỉ mang lại lợi ích cho người giàu."
                  ],
                  "correct": 1,
                  "explanation": "Các hoạt động cộng đồng tạo nên sự gắn kết và hỗ trợ kịp thời cho những hoàn cảnh khó khăn."
                },
                {
                  "id": "gdcd_n_mc12",
                  "question": "Khi làm việc nhóm trong dự án thiện nguyện của lớp, học sinh cần tránh điều gì?",
                  "options": [
                    "Lắng nghe góp ý của thành viên.",
                    "Phân công công việc rõ ràng.",
                    "Đùn đẩy trách nhiệm, làm việc thiếu nghiêm túc.",
                    "Hỗ trợ nhau khi gặp vướng mắc."
                  ],
                  "correct": 2,
                  "explanation": "Đùn đẩy trách nhiệm làm giảm hiệu quả và mất đoàn kết tập thể."
                },
                {
                  "id": "gdcd_n_mc13",
                  "question": "Biểu hiện nào thể hiện tính khách quan khi đánh giá một sự việc?",
                  "options": [
                    "Căn cứ vào sự thật và nhiều nguồn thông tin đáng tin cậy.",
                    "Chỉ nghe lời kể một chiều của người thân.",
                    "Phán đoán dựa trên cảm xúc yêu ghét nhất thời.",
                    "Hùa theo số đông dù chưa kiểm chứng."
                  ],
                  "correct": 0,
                  "explanation": "Khách quan đòi hỏi tôn trọng sự thật và xem xét sự việc toàn diện."
                },
                {
                  "id": "gdcd_n_mc14",
                  "question": "Vì sao công bằng lại quan trọng trong tập thể lớp?",
                  "options": [
                    "Giúp mọi học sinh đều có cơ hội phát triển và tạo niềm tin chung.",
                    "Giúp người giỏi không phải cố gắng nữa.",
                    "Khiến mọi người ngại bày tỏ ý kiến.",
                    "Chỉ có lợi cho ban cán sự lớp."
                  ],
                  "correct": 0,
                  "explanation": "Sự công bằng khuyến khích nỗ lực thực chất và giữ vững sự đoàn kết."
                },
                {
                  "id": "gdcd_n_mc15",
                  "question": "Nếu phát hiện bạn thân vi phạm quy chế kiểm tra, ứng xử công bằng và khách quan là?",
                  "options": [
                    "Làm ngơ vì sợ mất lòng bạn.",
                    "Nhắc nhở thẳng thắn và giữ đúng quy định, trung thực.",
                    "Cùng chép bài với bạn cho đều.",
                    "Đổ lỗi cho học sinh ngồi bên cạnh."
                  ],
                  "correct": 1,
                  "explanation": "Bảo vệ sự công bằng trong kiểm tra đòi hỏi trung thực và không thiên vị."
                },
                {
                  "id": "gdcd_n_mc16",
                  "question": "Thành ngữ nào nói về lối nhìn thiên vị, không công bằng?",
                  "options": [
                    "Công minh chính trực.",
                    "Thiên vị bên trọng bên khinh.",
                    "Thẳng như ruột ngựa.",
                    "Quân pháp bất vị thân."
                  ],
                  "correct": 1,
                  "explanation": "\"Bên trọng bên khinh\" phản ánh thái độ đối xử không bình đẳng, thiên vị."
                },
                {
                  "id": "gdcd_n_mc17",
                  "question": "Khác biệt cơ bản giữa chiến tranh chính nghĩa và chiến tranh phi nghĩa nằm ở đâu?",
                  "options": [
                    "Số lượng vũ khí được sử dụng.",
                    "Mục đích đấu tranh: tự vệ, bảo vệ độc lập hay xâm lược, áp bức.",
                    "Thời gian diễn ra cuộc chiến.",
                    "Khí hậu nơi xảy ra xung đột."
                  ],
                  "correct": 1,
                  "explanation": "Chiến tranh chính nghĩa nhằm bảo vệ độc lập, tự do và chính nghĩa; chiến tranh phi nghĩa nhằm xâm lược, nô dịch."
                },
                {
                  "id": "gdcd_n_mc18",
                  "question": "Hành động nào của học sinh góp phần xây dựng môi trường hòa bình trong trường học?",
                  "options": [
                    "Dùng bạo lực để giải quyết hiểu lầm.",
                    "Bình tĩnh đối thoại, lắng nghe và hòa giải khi xảy ra bất đồng.",
                    "Lan truyền tin đồn gây chia rẽ giữa các nhóm bạn.",
                    "Cô lập bạn mới chuyển đến lớp."
                  ],
                  "correct": 1,
                  "explanation": "Đối thoại ôn hòa là cách giải quyết mâu thuẫn văn minh, ngăn chặn bạo lực học đường."
                },
                {
                  "id": "gdcd_n_mc19",
                  "question": "Hậu quả lâu dài nhất của chiến tranh đối với thế hệ trẻ là gì?",
                  "options": [
                    "Mất cơ hội học tập, tổn thương thể chất và tâm lí nặng nề.",
                    "Có thêm nhiều trò chơi mới.",
                    "Không ảnh hưởng gì nếu ở xa chiến trường.",
                    "Giúp kinh tế phát triển nhanh hơn."
                  ],
                  "correct": 0,
                  "explanation": "Chiến tranh để lại di chứng sâu sắc về sức khỏe, tinh thần và gián đoạn việc học hành."
                },
                {
                  "id": "gdcd_n_mc20",
                  "question": "Nguyên tắc quan trọng trong quan hệ hòa bình giữa các quốc gia là gì?",
                  "options": [
                    "Nước mạnh được quyền can thiệp vào nước yếu.",
                    "Tôn trọng độc lập, chủ quyền và toàn vẹn lãnh thổ của nhau.",
                    "Áp đặt văn hóa của nước này lên nước khác.",
                    "Cắt đứt mọi giao lưu kinh tế, văn hóa."
                  ],
                  "correct": 1,
                  "explanation": "Bình đẳng và tôn trọng chủ quyền là nền tảng giữ gìn hòa bình thế giới."
                },
                {
                  "id": "gdcd_n_mc21",
                  "question": "Trong kĩ năng quản lí thời gian, \"việc quan trọng và khẩn cấp\" cần xử lí thế nào?",
                  "options": [
                    "Để sang tuần sau làm.",
                    "Ưu tiên thực hiện ngay lập tức.",
                    "Bỏ qua hoàn toàn.",
                    "Nhờ người khác làm thay hết."
                  ],
                  "correct": 1,
                  "explanation": "Việc vừa quan trọng vừa gấp luôn phải đứng đầu danh sách ưu tiên."
                },
                {
                  "id": "gdcd_n_mc22",
                  "question": "Thói quen nào gây lãng phí thời gian nhiều nhất ở học sinh?",
                  "options": [
                    "Ghi chép mục tiêu học tập theo ngày.",
                    "Lướt mạng xã hội hoặc chơi game không kiểm soát giờ giấc.",
                    "Đọc sách ôn bài trước giờ kiểm tra.",
                    "Chuẩn bị cặp sách từ tối hôm trước."
                  ],
                  "correct": 1,
                  "explanation": "Giải trí không giới hạn dễ khiến ta trễ hạn bài tập và mất tập trung."
                },
                {
                  "id": "gdcd_n_mc23",
                  "question": "Mỗi bản kế hoạch thời gian cá nhân tốt cần đảm bảo yếu tố nào?",
                  "options": [
                    "Dày đặc 100% việc học, không có giờ nghỉ ngơi.",
                    "Rõ ràng, khả thi và cân bằng giữa học tập, sinh hoạt, giải trí.",
                    "Thay đổi ngẫu nhiên mỗi giờ không theo mục tiêu.",
                    "Sao chép y nguyên lịch của một bạn khác."
                  ],
                  "correct": 1,
                  "explanation": "Kế hoạch khả thi và cân đối giúp duy trì sức khỏe và hiệu suất lâu dài."
                },
                {
                  "id": "gdcd_n_mc24",
                  "question": "Khi bị trễ tiến độ một việc trong kế hoạch, ta nên làm gì?",
                  "options": [
                    "Hủy bỏ toàn bộ kế hoạch học kì.",
                    "Đánh giá nguyên nhân, điều chỉnh lịch hợp lí để hoàn thành bù.",
                    "Tiếp tục trì hoãn vì đằng nào cũng muộn.",
                    "Không bao giờ lập thời gian biểu nữa."
                  ],
                  "correct": 1,
                  "explanation": "Linh hoạt điều chỉnh giúp kế hoạch luôn sát thực tế và phát huy hiệu quả."
                }
              ],
              "tf": [
                {
                  "id": "gdcd_n_tf1",
                  "context": "Nhận định về lối sống có lí tưởng ở học sinh:",
                  "statements": [
                    { "text": "Học sinh THCS còn nhỏ nên chưa cần xác định mục tiêu sống.", "answer": false, "explanation": "Lứa tuổi học sinh rất cần hình thành mục tiêu học tập và rèn luyện rõ ràng." },
                    { "text": "Biết kết hợp ước mơ cá nhân với đóng góp cho xã hội là lí tưởng sống đúng đắn.", "answer": true, "explanation": "Đó là đặc trưng của lí tưởng sống tích cực." },
                    { "text": "Chỉ cần đặt mục tiêu lớn, không cần hành động hằng ngày.", "answer": false, "explanation": "Lí tưởng chỉ có ý nghĩa khi gắn với hành động cụ thể mỗi ngày." },
                    { "text": "Tự giác hoàn thành nhiệm vụ học tập là biểu hiện bước đầu của sống có lí tưởng.", "answer": true, "explanation": "Thực hiện tốt trách nhiệm học sinh là nền tảng hướng tới mục tiêu lớn hơn." }
                  ]
                },
                {
                  "id": "gdcd_n_tf2",
                  "context": "Tình huống về lòng khoan dung trong lớp học:",
                  "statements": [
                    { "text": "Tha thứ cho bạn khi bạn thành tâm nhận lỗi là thể hiện khoan dung.", "answer": true, "explanation": "Khoan dung giúp người mắc lỗi có cơ hội sửa sai." },
                    { "text": "Khoan dung nghĩa là im lặng đồng tình với mọi hành vi bắt nạt.", "answer": false, "explanation": "Hành vi gây hại cần được ngăn chặn và góp ý thẳng thắn." },
                    { "text": "Lắng nghe quan điểm khác với mình giúp giảm xung đột trong nhóm.", "answer": true, "explanation": "Sự tôn trọng giúp duy trì bầu không khí cởi mở, đoàn kết." },
                    { "text": "Giữ ác cảm lâu dài với lỗi lầm nhỏ của bạn giúp mối quan hệ bền chặt hơn.", "answer": false, "explanation": "Hẹp hòi làm xa cách tình bạn và tạo căng thẳng không cần thiết." }
                  ]
                },
                {
                  "id": "gdcd_n_tf3",
                  "context": "Đánh giá về hoạt động cộng đồng:",
                  "statements": [
                    { "text": "Chỉ người lớn mới có thể tham gia các hoạt động vì cộng đồng.", "answer": false, "explanation": "Học sinh hoàn toàn có thể đóng góp qua các việc làm vừa sức." },
                    { "text": "Tham gia phong trào \"Áo ấm vùng cao\" là hoạt động cộng đồng mang tính nhân văn.", "answer": true, "explanation": "Chương trình giúp đỡ học sinh và người dân vùng khó khăn." },
                    { "text": "Làm việc tốt vì cộng đồng chỉ đáng giá khi được đăng lên mạng xã hội.", "answer": false, "explanation": "Giá trị nằm ở tấm lòng và lợi ích thực tế mang lại." },
                    { "text": "Hoạt động cộng đồng giúp học sinh rèn luyện tinh thần đoàn kết và giao tiếp.", "answer": true, "explanation": "Môi trường tập thể giúp phát triển nhiều kĩ năng xã hội." }
                  ]
                },
                {
                  "id": "gdcd_n_tf4",
                  "context": "Tình huống bình bầu học sinh tiêu biểu cuối kì:",
                  "statements": [
                    { "text": "Bầu chọn dựa trên bảng thành tích và ý thức rèn luyện thực tế là công bằng.", "answer": true, "explanation": "Đánh giá theo tiêu chí chung đảm bảo sự minh bạch." },
                    { "text": "Lớp trưởng được quyền tự ý loại bạn mình không thích khỏi danh sách dù bạn đủ tiêu chuẩn.", "answer": false, "explanation": "Hành vi này mang tính lạm quyền, thiếu khách quan." },
                    { "text": "Nêu ra cả ưu điểm lẫn hạn chế một cách trung thực là đánh giá khách quan.", "answer": true, "explanation": "Khách quan là nhìn nhận đúng cả hai mặt của vấn đề." },
                    { "text": "Nếu đã là bạn thân thì không bao giờ cần nhắc đến khuyết điểm khi nhận xét chung.", "answer": false, "explanation": "Nhắc nhở chân thành theo sự thật giúp bạn tiến bộ và đảm bảo công bằng." }
                  ]
                },
                {
                  "id": "gdcd_n_tf5",
                  "context": "Nhận định về bảo vệ hòa bình:",
                  "statements": [
                    { "text": "Hòa bình chỉ đơn thuần là không có tiếng súng ở thời điểm hiện tại.", "answer": false, "explanation": "Hòa bình còn gắn với cuộc sống vui vẻ, hòa thuận, tôn trọng và phát triển." },
                    { "text": "Đấu tranh chống bạo lực học đường là cách bảo vệ hòa bình gần gũi nhất với học sinh.", "answer": true, "explanation": "Hòa bình bắt đầu từ môi trường sống và học tập hằng ngày." },
                    { "text": "Giao lưu văn hóa giúp các dân tộc hiểu biết và tôn trọng nhau hơn.", "answer": true, "explanation": "Sự thấu hiểu lẫn nhau là nền tảng củng cố hòa bình bền vững." },
                    { "text": "Chiến tranh chỉ ảnh hưởng đến quốc gia trực tiếp tham chiến.", "answer": false, "explanation": "Chiến tranh thường kéo theo hệ lụy kinh tế, an ninh và nhân đạo trên phạm vi rộng." }
                  ]
                },
                {
                  "id": "gdcd_n_tf6",
                  "context": "Tình huống quản lí thời gian mùa ôn thi:",
                  "statements": [
                    { "text": "Lập danh sách việc cần làm theo thứ tự ưu tiên giúp học tập hiệu quả hơn.", "answer": true, "explanation": "Thứ tự ưu tiên giúp tập trung nguồn lực vào việc quan trọng nhất." },
                    { "text": "Thức trắng nhiều đêm liên tục để học dồn là cách quản lí thời gian tối ưu.", "answer": false, "explanation": "Học dồn gây kiệt sức, giảm khả năng ghi nhớ và hại sức khỏe." },
                    { "text": "Dành thời gian ngắn nghỉ giải lao hợp lí giúp não bộ phục hồi độ tập trung.", "answer": true, "explanation": "Nghỉ ngơi khoa học giúp duy trì hiệu suất học tập." },
                    { "text": "Không nên lập kế hoạch tuần vì cuộc sống luôn có việc phát sinh.", "answer": false, "explanation": "Kế hoạch vẫn cần thiết và ta có thể dự phòng thời gian để xử lí phát sinh." }
                  ]
                },
                {
                  "id": "gdcd_n_tf7",
                  "context": "Nhận định về mối liên hệ giữa các phẩm chất:",
                  "statements": [
                    { "text": "Biết quản lí thời gian tốt giúp học sinh vừa học giỏi vừa tham gia được hoạt động cộng đồng.", "answer": true, "explanation": "Bố trí thời gian hợp lí cho phép cân bằng nhiều mục tiêu tích cực." },
                    { "text": "Người khách quan và công bằng sẽ dễ giữ được hòa khí, giảm mâu thuẫn trong tập thể.", "answer": true, "explanation": "Sự minh bạch tạo niềm tin và hạn chế bất bình." },
                    { "text": "Khoan dung và công bằng luôn đối lập, không thể cùng tồn tại.", "answer": false, "explanation": "Ta hoàn toàn có thể xử lí công minh đồng thời giữ thái độ nhân văn, khoan dung." },
                    { "text": "Sống có lí tưởng không cần rèn luyện kĩ năng sắp xếp thời gian.", "answer": false, "explanation": "Kĩ năng quản lí thời gian là công cụ thiết yếu để biến lí tưởng thành hiện thực." }
                  ]
                },
                {
                  "id": "gdcd_n_tf8",
                  "context": "Phân biệt hành vi đúng - sai trong đời sống hằng ngày:",
                  "statements": [
                    { "text": "Tự kiểm điểm và điều chỉnh thời gian biểu sau mỗi tuần là thói quen tốt.", "answer": true, "explanation": "Rà soát định kì giúp kịp thời khắc phục điểm chưa hợp lí." },
                    { "text": "Khi có bất đồng ý kiến trên mạng, chửi bới công kích cá nhân là cách bảo vệ quan điểm đúng.", "answer": false, "explanation": "Cần tranh luận văn minh, tôn trọng và giữ thái độ hòa bình." },
                    { "text": "Tích cực giúp đỡ bạn học yếu hơn là một hành động nhỏ mang lại lợi ích cho cộng đồng lớp.", "answer": true, "explanation": "Sự sẻ chia học tập tạo nên tập thể tiến bộ và gắn kết." },
                    { "text": "Đánh giá người khác chỉ qua vẻ bề ngoài là biểu hiện của tính khách quan.", "answer": false, "explanation": "Nhìn nhận phiến diện qua ngoại hình là chủ quan và dễ sai lệch." }
                  ]
                }
              ],
              "short": []
            }
          }
        }
      ]
    }
  ]
};
