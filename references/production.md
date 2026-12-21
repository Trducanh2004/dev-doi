# Cách sản xuất

Node.js 22 hoặc 24, npm và trình duyệt Chromium do Remotion tải ở lần chạy đầu. Trên Windows có thể gọi npm.cmd nếu PowerShell chặn npm.ps1. Chạy lệnh trong thư mục phim mới sau init. Không cài dependencies vào skill.

    npm ci
    npm run check
    npm run preview
    npm run render

Preview là tiến trình dài, mở terminal riêng hoặc dừng bằng Ctrl+C. Render xuất out/episode.mp4. Khi có file trước, dùng tên phiên bản mới như sau.

    npx remotion render src/index.jsx Episode out/ep02-v02.mp4 --codec=h264
    npx remotion still src/index.jsx Episode out/test.png --frame=32

## Dữ liệu

Xem episode.json mẫu, UTF-8. Thứ tự scenes là thứ tự phát. Mỗi cảnh cần id duy nhất dạng chữ Latin, số, dấu gạch ngang hoặc dưới, seconds 0.5–60 s, label tối đa 24 ký tự, title 21, text 42, mood hope/joy/shock, action type/wave/freeze, zoom 1–1.35. Độ dài thực bằng tổng round(seconds × 30) theo cảnh. Giữ chữ ngắn hơn nếu font rộng. freeze vẫn chớp mắt và thở.

Tệp âm thanh đặt trực tiếp trong public, tên ASCII không dấu cách, định dạng wav/mp3/m4a. music cấp tập chạy lặp, voice cấp tập phát từ giây 0. Hoặc khai báo audio trong từng cảnh khi voice=null. sfx mỗi cảnh tùy chọn, bắt đầu tại đầu cảnh. Đặt null để bỏ. Dùng starts theo giây từ đầu cảnh, một số tăng dần cho mỗi từ tách bằng khoảng trắng, ví dụ "Minh chờ email." đi với [0.1,0.45,0.81]. Thiếu starts thì chia đều, chỉ là ước lượng. Kiểm tra độ dài audio với ffprobe để tránh cắt cuối. sound.mjs tái tạo bốn WAV mẫu, chạy sẽ ghi lại chúng.

## Giọng Việt tùy chọn

Ưu tiên bản thu có sẵn. Với file xuất từ ElevenLabs hoặc Vbee, đưa vào public và gán audio hoặc voice. Nếu người dùng đồng ý gửi lời sang dịch vụ đọc trực tuyến Microsoft qua thư viện bên thứ ba edge-tts, cần Python 3.10+, ffprobe trên PATH và mạng. Kiểm tra quyền sử dụng trước khi phát hành. Không lưu khóa riêng trong dự án.

    python -m pip install edge-tts==7.4.2
    python voice.py vi-VN-NamMinhNeural

Hoặc dùng vi-VN-HoaiMyNeural. Script đọc text, tạo MP3 riêng, cập nhật thời lượng, dùng WordBoundary nếu số từ khớp, lưu bản sao JSON cũ. Chạy trên tập chưa có giọng. Nếu dịch vụ lỗi, giữ file cũ, báo rõ trạng thái. Không gọi lại TTS cho cả tập khi chỉ sửa một câu. Dùng bản sao JSON chỉ chứa cảnh thay đổi, sau đó ghép lại bằng id và kiểm tra nhịp.

## Kiểm tra

Chạy npm run check trước render. Kiểm tra mốc cắt ±1 frame, nét mặt, dấu tiếng Việt, dòng cuối, cạnh phải và vùng giao diện TikTok. Kiểm tra ảnh tại đầu, giữa và cuối mỗi cảnh. Nếu có FFmpeg, dùng các lệnh sau và thay thời điểm cần xem.

    ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,duration out/episode.mp4
    ffmpeg -ss 1.5 -i out/episode.mp4 -frames:v 1 out/review.png
    ffmpeg -i out/episode.mp4 -af volumedetect -f null -

Xem lại cả clip khi có trình phát. Đối chiếu thời lượng với JSON và nghe lời trên loa nhỏ. Không coi có track AAC là đã có giọng đọc. Nếu mạng chặn Chromium, dùng --browser-executable với đường dẫn Chrome cục bộ. Nếu thiếu RAM thêm --concurrency=2.
