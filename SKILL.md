---
name: dev-doi
description: Dựng hoặc chỉnh video hoạt hình kể chuyện nghề IT tiếng Việt, phong cách vector 2D đời thường, cutout, phụ đề nhấn từ và âm thanh. Dùng cho yêu cầu kiểu Debug Đời, Minh mới ra trường, TikTok, Shorts và Reels với Remotion trong Codex.
---

# Dev Đời Studio

Thực hiện yêu cầu bằng mã và xuất video khi người dùng muốn dựng. Trả lời bằng tiếng Việt. Đọc references/director.md để lên cảnh và references/production.md để thực thi. Đường dẫn trong hướng dẫn tính từ thư mục chứa SKILL.md, lệnh npm chạy tại project phim.

1. Tìm episode.json, package.json, src, âm thanh, ảnh tham chiếu và yêu cầu phiên bản hiện có. Nếu sửa, giữ nguyên các cảnh ngoài phạm vi, ID, giọng, tài sản và thay đổi người dùng. Xem diff trước khi kết thúc. Không khởi tạo lại dự án đang dùng.
2. Nếu tạo mới, chạy node "<skill>/scripts/init.mjs" "<thư mục phim mới>" và npm ci trong bản sao. Không sửa template gốc. Dùng bản mẫu để kiểm thử, thay toàn bộ nội dung ví dụ khi dựng tập mới.
3. Viết kịch bản ngôi thứ ba theo đề bài, chia thành các nhịp hình và tiếng, lưu episode.json. Tận dụng nội dung đã duyệt. Chọn thời lượng theo lời đọc và giữ nhịp nghỉ cho câu chốt. Tạo thêm component SVG theo bối cảnh thay vì mặc định mọi tập đều ở quán cà phê.
4. Dùng nhân vật nguyên bản. Đối chiếu hình dáng, khớp, lớp che, đường nhìn và vị trí tay ở đầu, giữa, cuối hành động. Thể hiện một chuyển động chủ đích cho mỗi nhịp. Đổi nét mặt đúng từ khóa. Khi đổi cảnh thêm nhánh render thực tế và validation cho trường mới.
5. Chọn giọng có sẵn hoặc TTS được phép, căn chữ, chọn hiệu ứng. Nếu thiếu nguồn tiếng, vẫn dựng bản nháp có nhạc và phụ đề, ghi rõ thiếu gì. Không gửi lời thoại ra dịch vụ ngoài khi chưa được phép.
6. Chạy npm run check, render, kiểm tra hình tiếng và sửa lỗi. Nếu chỉ yêu cầu sửa kịch bản hay preview, giới hạn đầu ra theo yêu cầu. Báo đường dẫn file, thời lượng, kích thước, âm thanh có thật, phần còn ước lượng và lệnh mở preview. Không tuyên bố kiểm thử những gì chưa chạy.
