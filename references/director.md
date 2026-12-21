# Đạo diễn một tập

Mục tiêu là chuyện đời thường của dân công nghệ Việt Nam. Dùng ngôn ngữ hoạt hình phẳng, nét viền đậm, đạo cụ có ý nghĩa và chuyển động ngắn. Xây nhân vật, lời thoại, nền, âm thanh gốc. Tránh chép nhân vật, logo hoặc nguyên cảnh của kênh tham khảo.

## Nhịp

Mở thẳng vào nghịch lý trong 2–3 giây. Cảnh sau cho khán giả biết Minh đang mong gì. Chèn một chi tiết khiến họ đoán nhầm. Giữ một nhịp im trước khi lật tình huống. Kết bằng phản ứng hoặc câu hỏi dẫn sang tập kế. Mỗi cảnh 1 cụm phụ đề. Khi một hành động kéo qua nhiều cụm, dùng frame toàn cục hoặc cộng offset cho nhân vật và nền để tránh khởi động lại. Đừng lặp hiệu ứng bật tiêu đề mỗi câu nếu vẫn cùng cảnh.

Ví dụ tập mới trong văn phòng

| Nhịp | Lời dẫn | Động tác và âm thanh |
|---|---|---|
| 1 | Minh vừa nhận việc đầu tiên. | Thẻ nhân viên bật lên, tiếng chuông |
| 2 | Sếp bảo sửa đúng một chữ. | Cận màn hình, gõ một phím |
| 3 | Cậu bấm lưu. | Dừng nhạc 8 khung |
| 4 | Cả công ty được nghỉ sớm. | Màn hình tối, mắt mở lớn |

## Tạo hình

Minh 23 tuổi, tóc đen lệch, kính chữ nhật, áo xanh cổ vịt. Giữ tỉ lệ, bảng màu và điểm neo xuyên suốt. Nền lạnh, ánh đèn ấm, đồng hồ, cửa sổ và đạo cụ Việt Nam. Mỗi cảnh có chiều sâu qua ba lớp gồm nền chuyển động chậm, nhân vật và vật thể che phía trước. Không để chữ trong hình nền tạo sinh. Viết chữ tiếng Việt bằng SVG text hoặc React.

Sân khấu SVG 540 × 960, xuất gấp đôi. Nét chính 5–6 đơn vị. Camera phóng quanh (260,490), đặt tiêu đề và phụ đề ngoài camera. Khi thêm cảnh, tách Cafe thành component nền, đưa bàn và đạo cụ ra component riêng, chọn bằng s.location. Giữ mặc định cafe cho dữ liệu cũ. Mở rộng check.mjs cùng thay đổi.

Rig Minh có hệ tọa độ cục bộ. Gốc ở (248,485+bob), vai ở (±72,91), khuỷu ở (0,48) theo vai, bàn tay ở (0,52) theo khuỷu. Dùng transform lồng nhau. Khi cầm cốc, tính điểm nắm theo cổ tay và chỉ vẽ cốc một lần. Với cảnh nói, chuyển hình miệng bằng biên độ tiếng hoặc mốc âm vị. Lời kể ngoài hình không cần nhép môi. Kiểm tra khớp cả lúc giơ tay tối đa.

Chỉ dùng useCurrentFrame, spring, interpolate hoặc seed cố định. Không dùng đồng hồ hệ thống, Math.random, CSS animation hay tải tài sản mạng trong frame. Thêm hiệu ứng theo hành động, giảm nhạc dưới lời, kiểm tra đầu cuối loop.
