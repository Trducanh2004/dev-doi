# Dev Đời Studio 1.0 • Codex trong VS Code

Giải nén vào .agents/skills/ ở thư mục gốc project. Kiểm tra .agents/skills/dev-doi/SKILL.md. Dùng Node.js 22 hoặc 24 và npm. Mở đúng thư mục gốc trong VS Code, bắt đầu phiên Codex mới. Nếu cần, tải lại cửa sổ VS Code. Không cần cài Claude Code hay ba skill khác.

## Lệnh thử trong Codex

    $dev-doi Khởi tạo phim trong thu-mau và render đúng 3 cảnh mẫu. Giữ nhạc, chưa dùng giọng. Kiểm tra hình và âm thanh rồi cho tôi đường dẫn MP4.

    $dev-doi Dựng tập mới trong tap-01 dài 25 giây. Minh đi phỏng vấn và gặp robot tuyển dụng. Tạo nền văn phòng và robot SVG mới. Kể ngôi thứ ba, phụ đề vàng theo từ, kết bất ngờ. Render bản nháp có nhạc, không gửi lời thoại ra ngoài.

    $dev-doi Chỉ sửa cảnh mail trong thu-mau. Giữ nguyên nhân vật, các cảnh khác và nhạc. Đổi tiêu đề thành “Thư từ phòng HR”. Xuất phiên bản v02, giữ bản trước.

## Chạy thủ công bằng PowerShell tại thư mục gốc

    node .agents/skills/dev-doi/scripts/init.mjs thu-mau
    Set-Location thu-mau
    npm.cmd ci
    npm.cmd run check
    npm.cmd run render
    npm.cmd run preview

Cần mạng để tải các gói và trình duyệt lần đầu. Xem out/episode.mp4. File episode.json điều khiển nhịp dựng. Xem references/production.md để thêm voice, phụ đề và xử lý sự cố.

## Phạm vi

Một bối cảnh quán cà phê, Minh với 3 biểu cảm, 3 hành động, nhạc tổng hợp và 3 hiệu ứng. Cảnh mới, nhân vật khác và nhép môi cần Codex viết thêm component. Demo 9 giây không lời. Giọng online là tùy chọn chưa thử với dịch vụ thật.

## Nguồn tham khảo

Đây là triển khai độc lập theo chức năng mô tả công khai, không đóng gói mã nguồn hoặc SKILL.md của ba kho. Dự án dùng Remotion trực tiếp thông qua npm.

- https://github.com/deenukhan/story-animator — quy trình lời kể, bố cục, phối tiếng và QA.
- https://github.com/Griff2325/cartoon-motion — tách lớp, điểm xoay, diễn xuất và kiểm tra pose.
- https://github.com/remotion-dev/skills — tổ chức composition, preview và render.
- https://developers.openai.com/codex/skills/ — cấu trúc skill Codex.
- https://www.remotion.dev/license — kiểm tra điều kiện sử dụng theo quy mô nhóm trước khi phát hành thương mại.
