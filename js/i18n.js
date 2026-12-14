/**
 * ANHNGOCINC — BILINGUAL I18N ENGINE (VI / EN)
 * Works seamlessly on file:///, localhost, and GitHub Pages.
 */

(() => {
  const STORAGE_KEY = 'anhngocinc_lang';

  // Tier 1: Exact normalized text dictionary (Vietnamese -> English)
  const TEXT_MAP = {
    // 1. Navbar, Breadcrumbs, Buttons & Sidebar
    'Trang chủ': 'Home',
    'Dự án': 'Projects',
    'N-Software': 'N-Software',
    'Video (YouTube)': 'Videos (YouTube)',
    'Audio (Hanoirec)': 'Audio (Hanoirec)',
    'Về Trang Chủ': 'Back to Home',
    'Quay lại Trang chủ': 'Back to Home',
    'Quay lại N-Software': 'Back to N-Software',
    'Quay lại Danh sách Dự án': 'Back to Projects',
    'Xem trên YouTube': 'Watch on YouTube',
    '"Xem trên YouTube"': '"Watch on YouTube"',
    'Chi tiết kỹ thuật': 'Technical Details',
    'Xem chi tiết kỹ thuật': 'Technical Details',
    'Hồ sơ dự án': 'Project Details',
    'Hồ sơ sản xuất & Credits': 'Production Notes',
    'Hồ sơ thành tích': 'Milestones',
    'Hành trình chi tiết': 'Full Journey',
    'Chi tiết công nghệ': 'Tech & Tools',
    'Thư viện dự án': 'Project Archive',
    'Xem trang N-Software': 'View N-Software',
    'Khám phá N-Software': 'Explore N-Software',
    'Hồ Sơ Chi Tiết': 'Full Profile',
    'Đăng ký trải nghiệm / Góp ý': 'Request Access / Feedback',
    'Liên hệ trải nghiệm': 'Request Access',
    'Liên hệ hợp tác': 'Get in Touch',
    'Liên hệ trao đổi': 'Get in Touch',
    'Gửi email: anhngocinc@gmail.com': 'Email: anhngocinc@gmail.com',
    'Email: anhngocinc@gmail.com': 'Email: anhngocinc@gmail.com',
    'Ghé thăm Kênh YouTube': 'Visit YouTube Channel',
    'Ghé thăm SoundCloud HanoiRec': 'Visit HanoiRec on SoundCloud',
    'Hanoirec trên Soundcloud': 'Hanoirec on SoundCloud',
    'Nghe Audio Records': 'Listen to Audio Records',
    'Khám phá Wave N Player': 'Explore Wave N Player',
    'Khám phá tính năng & Kiến trúc': 'Features & Architecture',
    'Xem chi tiết & Phím tắt': 'Details & Shortcuts',
    'Khám phá tính năng & Keymap': 'Features & Keymap',
    'Xem tất cả dự án trong Gallery': 'View All Projects in Gallery',
    'MỤC LIÊN QUAN': 'RELATED',
    'MỤC XEM NHANH': 'QUICK LINKS',
    'KHÁM PHÁ THÊM': 'EXPLORE MORE',
    'KẾT NỐI MẠNG XÃ HỘI': 'SOCIAL & LINKS',
    'CÁC ỨNG DỤNG N-SOFTWARE KHÁC': 'MORE N-SOFTWARE APPS',
    'BÀI VIẾT KINH NGHIỆM': 'FIELD NOTES',
    'Mục tiêu & Ý tưởng': 'Purpose & Vision',
    'Công cụ & Thiết bị': 'Tools & Equipment',
    'Tổng quan': 'Overview',

    // 2. Index.html — Hero & Profile
    '20+ YEARS EXP': '20+ YEARS EXP',
    'AnhNgocInc Profile': 'AnhNgocInc Profile',
    'Với hơn 2 thập kỷ tận tụy nghiên cứu, phát triển và làm việc trong các biến cố thường nhật, AnhNgocInc là nguồn gốc của những ý tưởng giàu cảm xúc, phát triển các công cụ, ứng dụng truyền thông phục vụ đời sống xã hội.':
      'With over two decades of dedicated research, development, and hands-on work through everyday challenges, AnhNgocInc is the origin of heartfelt ideas—building practical media tools and applications that serve real-world creative workflows.',

    // 3. Index.html — Master Showreel Slideshow
    'DỰ ÁN TIÊU BIỂU': 'FEATURED ARCHIVE',
    'MASTER SHOWREEL • 4K': 'MASTER SHOWREEL • 4K',
    'AnhNgocInc Master Cinematic Showreel': 'AnhNgocInc Master Cinematic Showreel',
    'Tuyển tập tác phẩm điện ảnh, TVC & giải pháp công nghệ bởi AnhNgocInc':
      'Selected cinematography, commercial TVCs & N-Software tools by AnhNgocInc',
    '01 • DOP & ON-SET': '01 • DOP & ON-SET',
    'Đạo Diễn Hình Ảnh & Chỉ Đạo Hiện Trường': 'Director of Photography & On-Set Direction',
    '02 • TVC SHOOTING': '02 • TVC SHOOTING',
    'Hiện Trường Sản Xuất TVC Thương Mại': 'Commercial TVC On-Set Production',
    '03 • LIFETV 2011': '03 • LIFETV 2011',
    'Chuyển Giao Công Nghệ Livestream LifeTV': 'LifeTV Livestream Technology Transfer',
    '04 • HANOIREC STUDIO': '04 • HANOIREC STUDIO',
    'Phòng Thu Âm Chuyên Nghiệp HanoiRec': 'HanoiRec Recording Studio',
    '05 • KỊCH NGHỆ SKN': '05 • HANOI SMALL STAGE',
    'Dự Án Sân Khấu Nhỏ Hà Nội': 'Hanoi Small Stage Theater Archive',
    '06 • NDT POST-PRODUCTION': '06 • NDT POST-PRODUCTION',
    'Trung Tâm Hậu Kỳ Phim NDT Post': 'NDT Post-Production Center',
    '07 • R&D SOFTWARE • RUST': '07 • N-SOFTWARE • RUST',
    'QuickProj: Tự Động Hóa Premiere Pro': 'QuickProj: Premiere Pro Automation',
    '08 • AUDIO SOFTWARE': '08 • N-SOFTWARE • AUDIO',
    'Wave N Player 1.2.2: Sample Audio Player': 'Wave N Player 1.2.2: Sample Audio Player',
    '09 • VIDEO PLAYER': '09 • N-SOFTWARE • VIDEO',
    'AirBlade N Player 0.1.2: Desktop Player': 'AirBlade N Player 0.1.2: Desktop Player',
    '10 • N-SOFTWARE • C++20': '10 • N-SOFTWARE • C++20',
    'VisioNscope: GPU Video Scope Overlay': 'VisioNscope: GPU Video Scope Overlay',
    '11 • N-SOFTWARE • RUST': '11 • N-SOFTWARE • RUST',
    'NDT Keylover: Keyboard Overlay Widget': 'NDT Keylover: Keyboard Overlay Widget',
    '12 • N-SOFTWARE • THREE.JS': '12 • N-SOFTWARE • THREE.JS',
    'nCubix: 3D Rubik & STEM Puzzle': 'nCubix: 3D Rubik & STEM Puzzle',

    // 4. Index.html — Skills, Milestones, Posts, Collaboration, Socials
    'KỸ NĂNG & PHẦN MỀM CHUYÊN NGHIỆP': 'CORE TOOLS & DISCIPLINES',
    'Dựng phim • 20y': 'Editing • 20y',
    'Color Grading': 'Color Grading',
    'Motion & VFX': 'Motion & VFX',
    'DẤU ẤN THỰC CHỨNG (2006 — 2026)': 'VERIFIED MILESTONES (2006 — 2026)',
    'Năm làm nghề': 'Years in Craft',
    'Lĩnh vực thực chiến': 'Core Disciplines',
    'Ứng dụng N-Software': 'N-Software Apps',
    'Khởi hành tại Hà Nội': 'Started in Hanoi',
    'TABLE OF CONTENT • BÀI VIẾT CHUYÊN MÔN': 'TABLE OF CONTENT • FIELD NOTES',
    '01 • Hậu kỳ phim': '01 • Post-Production',
    '22 Tháng 10, 2026 • 6 phút đọc': 'Oct 22, 2026 • 6 min read',
    'Quy trình dựng phim tốc độ cao Premiere Pro, Davinci Resolve, Finalcut':
      'High-Speed Editing Workflow: Premiere Pro, DaVinci Resolve & Final Cut',
    '02 • Color Grading': '02 • Color Grading',
    '18 Tháng 10, 2026 • 8 phút đọc': 'Oct 18, 2026 • 8 min read',
    'Phương pháp Color Grading tự nhiên trong TVC quảng cáo':
      'Natural Color Grading Approach in Commercial TVCs',
    '03 • Motion & AI': '03 • Motion & AI',
    '10 Tháng 10, 2026 • 5 phút đọc': 'Oct 10, 2026 • 5 min read',
    'Tối ưu hóa Motion Design với After Effects kết hợp AI 2026':
      'Optimizing Motion Design with After Effects & AI Workflows',
    'TRAO ĐỔI & HỢP TÁC': 'COLLABORATION & CONTACT',
    'Sẵn sàng trao đổi về Đạo diễn hình ảnh & Hậu kỳ, Đào tạo quy trình dựng phim hoặc Phát triển công cụ tùy biến cho phòng dựng và studio.':
      'Open to conversations on Cinematography & Post-Production, Editing Workflow Training, or Custom Software Tools for studios and post houses.',
    'Phản hồi trực tiếp • Hà Nội': 'Direct Response • Hanoi',
    'KẾT NỐI MẠNG XÃ HỘI & HỒ SƠ CHÍNH THỨC': 'OFFICIAL CHANNELS & PROFILES',

    // 5. Index.html — Timeline & History
    'Kéo trượt ngang bằng chuột hoặc chọn cột mốc để xem từng dự án':
      'Drag horizontally with your mouse or select a milestone below to explore each project',
    '2006–2010 • DoP': '2006–2010 • DoP',
    '2011 • LifeTV': '2011 • LifeTV',
    '2012–2024 • HanoiRec': '2012–2024 • HanoiRec',
    '2015 • SKN Hà Nội': '2015 • Hanoi Stage',
    '2016–2024 • TVC': '2016–2024 • TVC',
    '2017–2025 • NDT Post': '2017–2025 • NDT Post',
    '2025–2026 • R&D Apps': '2025–2026 • N-Software',
    'Đạo Diễn Hình Ảnh (DoP)': 'Director of Photography (DoP)',
    'Đặt nền móng chỉ đạo hình ảnh, điều phối ánh sáng và hệ thống camera cinema rig tại hiện trường.':
      'Established on-set cinematography direction, lighting coordination, and cinema camera rig workflows.',
    'Xem dự án DoP': 'View DoP Project',
    'Chuyển Giao Công Nghệ LifeTV': 'LifeTV Tech Transfer',
    'Thực hiện chuyển giao giải pháp phát sóng livestream đa máy quay chuyên nghiệp cho kênh LifeTV.':
      'Delivered multi-camera live broadcast and streaming infrastructure for LifeTV.',
    'Xem dự án LifeTV': 'View LifeTV Project',
    'Phòng Thu Âm HanoiRec': 'HanoiRec Recording Studio',
    'Xây dựng & vận hành phòng thu âm chuyên nghiệp: sản xuất âm nhạc, mixing/mastering và MV ca nhạc.':
      'Built and operated a dedicated recording studio for music production, mixing, mastering, and music videos.',
    'Xem dự án HanoiRec': 'View HanoiRec Project',
    'Sân Khấu Nhỏ Hà Nội': 'Hanoi Small Stage (SKN)',
    'Ghi hình kịch nghệ đa góc máy cùng ĐD Phan Khởi Nhật, BS. Nguyễn Văn Dũng & NSND Phạm Thanh Hương.':
      'Multi-cam theater filming with Director Phan Khoi Nhat, Dr. Nguyen Van Dung & People’s Artist Pham Thanh Huong.',
    'Xem dự án SKN': 'View SKN Project',
    'Hiện Trường TVC Shooting': 'TVC On-Set Production',
    'Sản xuất phim quảng cáo thương mại tốc độ cao, dolly track, lighting và kỹ xảo thương hiệu.':
      'High-paced commercial TVC production featuring dolly tracks, studio lighting, and brand finishing.',
    'Xem dự án TVC': 'View TVC Project',
    'NDT Post-Production Center': 'NDT Post-Production Center',
    'Vận hành trung tâm hậu kỳ phim chuyên sâu, hoàn thiện 9000+ dự án Color Grading & đào tạo chuyên gia.':
      'Operated a specialized post-production center for color grading, finishing, and hands-on editor training.',
    'Xem dự án NDT Post': 'View NDT Post Project',
    'Hệ Sinh Thái N-Software': 'N-Software Ecosystem',
    '6 ứng dụng tự nghiên cứu & phát triển: VisioNscope, NDT Keylover, nCubix, QuickProj, Wave N Player & AirBlade N Player.':
      'Six self-built tools: VisioNscope, NDT Keylover, nCubix, QuickProj, Wave N Player & AirBlade N Player.',

    // 6. Index.html — Block 8 N-Software
    'N-SOFTWARE • 06 ỨNG DỤNG TỰ NGHIÊN CỨU & PHÁT TRIỂN': 'N-SOFTWARE • 06 SELF-BUILT R&D APPLICATIONS',
    'Overlay video scope thời gian thực (Waveform, Parade, Vectorscope, Histogram) 100% trên GPU, xuyên chuột thông minh.':
      'Real-time GPU video scope overlay (Waveform, Parade, Vectorscope, Histogram) with smart click-through.',
    'Widget bàn phím ảo trong suốt phục vụ giảng dạy dựng phim, tách cụm phím độc lập, RAM 10–25MB, 0% keylog.':
      'Transparent on-screen keyboard widget for editing instruction with cluster splitting, 10–25MB RAM, and zero keylogging.',
    'Mô phỏng khối Rubik 3D đồng bộ đồ thị chu trình hoán vị 2D, bộ giải hai pha và timer chuẩn WCA.':
      '3D Rubik’s puzzle simulator synced with a 2D permutation cycle graph, two-phase solver, and WCA timer.',
    'Khởi tạo sẵn project Adobe Premiere Pro bằng 1 cú nhấp chuột phải, bảo toàn cây Nested Bins và Sequence chuẩn.':
      'Create Adobe Premiere Pro projects with one right-click, preserving Nested Bins and auto-configured Sequences.',
    'Trình duyệt & nghe thử sample âm thanh tức thì, hiển thị Waveform trực quan, kéo thả trực tiếp sang DAW & Premiere.':
      'Instant audio sample browser with full waveform view and native drag-and-drop into DAWs & Premiere Pro.',
    'Trình phát video desktop kiểu VLC/MPC-HC: Zoom/Pan theo con trỏ, Address Bar phát stream & xuất clip lossless.':
      'Desktop video player inspired by VLC/MPC-HC featuring cursor-centered Zoom/Pan, stream bar & lossless clipping.',

    // 7. N-Software.html
    'N-Software — Công Cụ Sinh Ra Từ Phòng Làm Việc Thực Tế': 'N-Software — Tools Born From Real Studio Work',
    'Mỗi ứng dụng dưới đây đều bắt nguồn từ một thao tác lặp đi lặp lại trong quá trình làm hậu kỳ, chỉnh màu, thu âm và giảng dạy nhiều năm qua. Không chạy theo sự phức tạp — chỉ tập trung vào độ nhẹ, tốc độ phản hồi và tính thực dụng hàng ngày cho người làm nghề.':
      'Every application below grew out of a repetitive task encountered during years of editing, color grading, recording, and teaching. Rather than adding bloat, each tool focuses on lightweight performance, instant response, and everyday usefulness.',
    'Tiện ích overlay trong suốt hiển thị Waveform, RGB Parade, Vectorscope và Histogram trực tiếp trên màn hình Windows — chạy hoàn toàn bằng Compute Shader trên GPU, không ghi nhận hay truyền dữ liệu ra ngoài.':
      'Transparent overlay utility displaying Waveform, RGB Parade, Vectorscope, and Histogram directly on Windows—powered 100% by GPU Compute Shaders with zero network calls or screen recording.',
    'Bàn phím ảo trong suốt phục vụ giảng dạy dựng phim và hướng dẫn phím tắt tại NDT Post-Production. Chia cụm phím độc lập, xuyên chuột (Passive), không cướp focus, tiêu thụ khoảng 10–25MB RAM.':
      'Transparent keyboard overlay built for teaching editing shortcuts at NDT Post-Production. Supports cluster splitting, passive click-through, non-focus-stealing windows, and ~10–25MB RAM usage.',
    'Ứng dụng mô phỏng khối Rubik 3D đồng bộ trực tiếp với đồ thị chu trình hoán vị 2D, tích hợp bộ giải, bộ đếm chuẩn WCA và chế độ học trực quan cho người mới, speedcuber và giáo dục STEM.':
      '3D Rubik’s puzzle simulator synchronized with a 2D permutation cycle graph, built-in solver, WCA timer, and visual learning modes for beginners, speedcubers, and STEM education.',
    'Khởi tạo sẵn file project Adobe Premiere Pro 2022+ chỉ bằng 1 cú nhấp chuột phải trong Windows Explorer. Quét hàng nghìn tệp media dưới 1 giây, giữ nguyên cây thư mục Nested Bins và tạo Sequence chuẩn.':
      'Generate Adobe Premiere Pro 2022+ project files with a single Windows Explorer right-click. Scans thousands of media files in under a second while preserving Nested Bins and matching Sequence presets.',
    'Trình duyệt và nghe thử thư viện sample âm thanh tốc độ cao với độ trễ gần như bằng 0. Hiển thị dạng sóng toàn diện, hỗ trợ kéo thả trực tiếp sang DAW / Premiere Pro và chọn thiết bị xuất âm thanh riêng.':
      'Zero-latency audio sample browser and player inspired by Resonic UX. Features full waveform overview, native drag-and-drop to DAWs or Premiere Pro, and dedicated audio output device selection.',
    'v1.2.2 • Song ngữ Việt–Anh': 'v1.2.2 • EN / VI Bilingual',
    'OPEN FEEDBACK • CHIA SẺ & CẢI TIẾN': 'OPEN FEEDBACK • SHARE & IMPROVE',
    'Quan tâm trải nghiệm hoặc có ý tưởng công cụ mới cho phòng dựng?':
      'Interested in trying these tools or have an idea for a new workflow utility?',
    'Mọi góp ý từ anh em làm hậu kỳ, kỹ thuật viên và giảng viên đều rất quý giá để hoàn thiện các bản dựng tiếp theo.':
      'Feedback from editors, technicians, and instructors is always welcome to help refine upcoming releases.',

    // 8. Gallery.html
    'Dự Án • Portfolio Suite': 'Projects • Portfolio Archive',
    'Các Dự Án & Tác Phẩm — AnhNgocInc': 'Projects & Works — AnhNgocInc',
    'Các dự án nổi bật: Sản xuất phim, Đào tạo chuyên gia Post-production, Chuyển giao công nghệ và Hệ sinh thái phần mềm tự động hóa độc quyền.':
      'Selected projects spanning film production, post-production training, live broadcast technology transfer, and self-built N-Software tools.',
    'N-Software (6 Ứng Dụng) →': 'N-Software (6 Apps) →',
    'Hiện trường sản xuất': 'On-Set Production',
    'Đạo diễn hình ảnh, Chỉ đạo bối cảnh & điều phối on-set': 'Director of Photography & On-Set Direction',
    'Hiện trường sản xuất & ghi hình TVC thương mại': 'Commercial TVC Shooting & On-Set Production',
    'Thực hiện chuyển giao công nghệ livestream cho LifeTV (2011)': 'Livestream Technology Transfer for LifeTV (2011)',
    'Phòng thu âm HANOIREC': 'HANOIREC Recording Studio',
    'Phòng thu âm chuyên nghiệp (2012–2024)': 'Professional Recording Studio (2012–2024)',
    'Sân khấu nhỏ Hà Nội': 'Hanoi Small Stage',
    'Tham gia cùng ĐD Phan Khởi Nhật, BS. Nguyễn Văn Dũng & NSND Phạm Thanh Hương':
      'In collaboration with Director Phan Khoi Nhat, Dr. Nguyen Van Dung & People’s Artist Pham Thanh Huong',
    'Trung tâm xử lý hậu kỳ video & đào tạo chuyên gia dựng phim':
      'Video Post-Production Center & Editor Training',
    'Phần Mềm • Rust 2026': 'Software • Rust 2026',
    'QuickProj: Tự động hóa Adobe Premiere Pro siêu tốc': 'QuickProj: High-Speed Adobe Premiere Pro Automation',
    'Wave N Player 1.2.2: Trình phát sample âm thanh tức thì': 'Wave N Player 1.2.2: Instant Audio Sample Browser',
    'AirBlade N Player 0.1.2: Trình phát video chuyên nghiệp & lossless clip':
      'AirBlade N Player 0.1.2: Desktop Video Player & Lossless Clipper',

    // 9. Videos.html
    'Video Gallery: Phim tài liệu, phim ngắn, TVC, MV..': 'Video Gallery: Documentaries, TVCs, Theater & Music Videos',
    '⚠️ Lưu ý khi duyệt web từ ổ đĩa máy tính (giao thức file:///)': '⚠️ Notice when opening locally via file:/// protocol',
    'AnhNgocInc Master Cinematic Showreel (4K UHD)': 'AnhNgocInc Master Cinematic Showreel (4K UHD)',
    'Tổng hợp hơn 85 chiến dịch TVC thương mại, phim tài liệu nghệ thuật và phim ngắn viễn tưởng. Toàn bộ hình ảnh được hiệu chỉnh màu sắc chuẩn điện ảnh DCI-P3 trên hệ thống DaVinci Resolve Studio.':
      'Highlights from commercial TVCs, cultural documentaries, and short film projects graded in DaVinci Resolve Studio.',
    '01 • NDT POST-PRODUCTION • SÂN KHẤU & ÂM NHẠC': '01 • NDT POST-PRODUCTION • STAGE & MUSIC',
    'Liên Khúc Xuân 2018 — Trung Tâm Âm Nhạc Bắc Ninh • Nhật Piano':
      'Spring Medley 2018 — Bac Ninh Music Center • Nhat Piano',
    'Chương trình đại nhạc hội chào xuân 2018 do Trung tâm âm nhạc Bắc Ninh phối hợp cùng nghệ sĩ Nhật Piano biểu diễn. Đạo diễn hình ảnh, ghi hình đa góc máy sân khấu trực tiếp và hoàn thiện hậu kỳ bởi NDT Post-production.':
      'Live multi-camera stage production and post-production for Bac Ninh Music Center featuring pianist Nhat Piano (2018).',
    'Hồ sơ NDT Post-Production': 'NDT Post-Production Profile',
    'Amasco Điều Dưỡng HL08 — One Shot TVC & Color Grading':
      'Amasco Nursing HL08 — One-Shot TVC & Color Grading',
    'Phim TVC one-shot giới thiệu môi trường đào tạo chuyên nghiệp của các bạn Điều Dưỡng AMASCO. Thực hiện hiệu chỉnh màu sắc điện ảnh (New Colour Grading), ổn định khung hình và hoàn thiện âm thanh tại NDT Post-Production.':
      'One-shot commercial introducing AMASCO nursing training, featuring color grading, stabilization, and audio finishing at NDT Post-Production.',
    '03 • TVC THỂ THAO & QUẢNG CÁO': '03 • SPORTS & COMMERCIAL TVC',
    'UNI Volleyball TVC — Phim Quảng Cáo Năng Động & Tiết Tấu Nhanh':
      'UNI Volleyball TVC — Fast-Paced Sports Commercial',
    'Chiến dịch TVC thể thao bóng chuyền UNI. Ứng dụng kỹ thuật dựng nhịp điệu cao độ (Fast-paced Montage), đồng bộ hiệu ứng âm thanh va đập mạnh mẽ và hiệu chỉnh màu sắc tương phản sắc nét.':
      'Dynamic sports commercial for UNI Volleyball featuring fast-paced montage editing, punchy sound design, and crisp color grading.',
    'Hiện trường TVC Shooting': 'TVC On-Set Production',
    '04 • SỰ KIỆN & NIGHTLIFE': '04 • EVENTS & NIGHTLIFE',
    'Bar Event Recap — Xử Lý Ánh Sáng Đêm & Kỹ Thuật Dựng Sự Kiện':
      'Bar Event Recap — Low-Light Nightlife & Event Editing',
    'Thước phim ghi lại năng lượng bùng nổ của sự kiện Bar/Club. Thử thách xử lý dải nhạy sáng cao trong môi trường ánh sáng laser/strobe phức tạp, khử nhiễu sensor và hòa quyện âm thanh điện tử EDM sống động.':
      'High-energy nightlife event recap handling complex laser/strobe lighting, noise reduction, and rhythmic EDM audio mixing.',
    'Đạo diễn hình ảnh (DoP)': 'Director of Photography (DoP)',
    '05 • SÂN KHẤU NHỎ HÀ NỘI': '05 • HANOI SMALL STAGE',
    'Vở Kịch: "Vợ Tôi Muốn Lấy Chồng" — Sân Khấu Nhỏ Hà Nội':
      'Stage Play: "My Wife Wants to Marry" — Hanoi Small Stage',
    'Tác phẩm kịch nói đặc sắc của Sân Khấu Nhỏ Hà Nội, quy tụ các nghệ sĩ gạo cội và ê-kíp sáng tạo: Đạo diễn Phan Khởi Nhật, BS. Nguyễn Văn Dũng và NSND. Phạm Thanh Hương. AnhNgocInc chỉ đạo ghi hình và xử lý hoàn thiện hình ảnh.':
      'Stage play by Hanoi Small Stage featuring Director Phan Khoi Nhat, Dr. Nguyen Van Dung, and People’s Artist Pham Thanh Huong, directed and finished by AnhNgocInc.',
    'Hồ sơ dự án SKN': 'SKN Project Archive',
    '06 • SÂN KHẤU NHỎ HÀ NỘI (2015)': '06 • HANOI SMALL STAGE (2015)',
    'Vở Kịch: "Vơ Lấy Tội" — Sân Khấu Nhỏ Hà Nội 2015':
      'Stage Play: "Taking the Blame" — Hanoi Small Stage 2015',
    'Vở kịch sân khấu tâm lý xã hội sâu lắng. Kỹ thuật dàn dựng máy quay chuyên nghiệp bắt trọn từng biểu cảm tinh tế và ánh mắt của nhân vật trong không gian sân khấu kịch truyền thống Hà Nội.':
      'Social drama stage production captured with multi-camera framing to preserve subtle acting expressions in Hanoi’s intimate theater.',
    'Chi tiết dự án kịch SKN': 'SKN Theater Details',
    'MV: "Chẳng Ai Là Của Riêng Ai" — Knk [Hanoirec Official]':
      'Music Video: "No One Belongs to Anyone" — Knk [Hanoirec Official]',
    'Tác phẩm âm nhạc chính thức phát hành bởi HANOIREC. Đạo diễn hình ảnh, sản xuất on-set, thu âm, hòa âm mastering và hậu kỳ màu sắc trọn gói bởi AnhNgocInc.':
      'Official music video produced at HANOIREC: cinematography, on-set production, recording, mixing, mastering, and color grading by AnhNgocInc.',
    'Hồ sơ phòng thu Hanoirec': 'HanoiRec Studio Profile',
    '08 • VĂN HÓA & TÍN NGƯỠNG': '08 • CULTURE & HERITAGE',
    'Trẩy Hội Hàn Sơn — Ba Bông (2016)':
      'Han Son Temple Festival — Ba Bong Documentary (2016)',
    'Tác phẩm tài liệu văn hóa tín ngưỡng tứ phủ, Lễ Hội Hàn Sơn. Đạo diễn & biên kịch: Nguyễn Xuân Chung; Quay phim: Trần Ngọc, Dương Ấn, Quang Vinh. Color Grading và Hậu kỳ bởi AnhNgocInc / NDT Post-production.':
      'Cultural documentary on the Four Palaces tradition at Han Son Festival. Directed & written by Nguyen Xuan Chung; Cinematography by Tran Ngoc, Duong An, Quang Vinh; Color & Post by AnhNgocInc.',

    // 10. Audio.html
    'Phòng thu âm chuyên nghiệp Hà Nội Rec — Sản xuất âm nhạc, Thu âm ca khúc, Hòa âm Mastering, sản xuất MV.':
      'HanoiRec Recording Studio — Music production, vocal tracking, mixing, mastering, and music video production.',
    'Một số bản thu âm được thực hiện trong dự án Hanoirec':
      'Selected recordings produced at HanoiRec Studio',
    'Top 10 Tác Phẩm tiêu biểu': 'Top 10 Featured Tracks',
    'Ốc Mượn Hồn': 'Oc Muon Hon (Hermit Crab)',
    'Lâm Phi Quỳnh': 'Lam Phi Quynh',
    'Đêm Gành Hào': 'Dem Ganh Hao',
    'NSND Thanh Hương': 'People’s Artist Thanh Huong',
    'Có Phải Anh Là': 'Co Phai Anh La',
    'Thu Hòa Trần': 'Thu Hoa Tran',
    'Hãy cho Em thời gian': 'Hay Cho Em Thoi Gian',
    'Hương at Hanoirec Studio': 'Huong at Hanoirec Studio',
    'Dòng Máu': 'Dong Mau',
    'Áo Hoa': 'Ao Hoa',
    'Lâm Tuấn Hoàng ft Yến Ngọc': 'Lam Tuan Hoang ft. Yen Ngoc',
    'CÔNG CỤ DÀNH CHO PRODUCER & STUDIO': 'TOOLS FOR PRODUCERS & STUDIOS',
    'Wave N Player 1.2.2 — Trình Phát Nhạc & Sample Âm Thanh Tốc Độ Cao':
      'Wave N Player 1.2.2 — High-Speed Audio Sample Browser & Player',
    'Lấy cảm hứng từ Resonic Player: Xem dạng sóng trực quan, tua zero-latency, kéo thả trực tiếp sang DAW và Premiere Pro.':
      'Inspired by Resonic UX: full waveform overview, zero-latency scrubbing, and native drag-and-drop into DAWs & Premiere Pro.',

    // 11. Subpages — Common & Core Profiles
    'Tiểu sử & Quan điểm': 'Bio & Philosophy',
    'Vai trò: Founder, Research and Development': 'Role: Founder, Research and Development',
    'Giai đoạn: 2006 — 2026': 'Period: 2006 — 2026',
    'AnhNgocInc — Hành Trình Làm Nghề & Tự Tạo Công Cụ':
      'AnhNgocInc — Two Decades of Craft & Building Tools',
    'Khởi sự giản dị, đi đường dài bằng sự bền bỉ': 'Humble Beginnings, Built on Persistence',
    'Quan điểm làm nghề': 'Philosophy of Craft',
    'Những việc tôi đang làm mỗi ngày': 'What I Work On Every Day',
    'AnhNgocInc — Hơn hai thập kỷ đồng hành cùng hình ảnh, âm thanh và nghiên cứu phát triển công cụ.':
      'AnhNgocInc — Over two decades of visual, audio, and software tool craftsmanship.',
    'Từ những ngày đầu cầm máy quay ở hiện trường, triển khai hệ thống truyền hình trực tiếp LifeTV (2011), vận hành phòng thu âm HanoiRec (2012–2024), ghi hình cho Sân Khấu Nhỏ Hà Nội đến xây dựng trung tâm hậu kỳ NDT Post-Production — mỗi giai đoạn đều để lại những bài học thực tế quý giá.':
      'From early days behind the camera on set, deploying LifeTV live broadcast infrastructure (2011), running HanoiRec Studio (2012–2024), filming Hanoi Small Stage plays, to leading NDT Post-Production—every chapter brought lasting practical lessons.',
    '"Công nghệ thay đổi mỗi ngày, nhưng sự chân thật của cảm xúc và tính hữu ích thực sự dành cho con người luôn là điều còn lại sau cùng."':
      '"Technology changes every day, yet genuine human emotion and practical usefulness are what endure."',
    'Sản xuất hình ảnh, TVC & Hậu kỳ': 'Visual Production, TVC & Post-Production',
    'Đạo diễn hình ảnh (DoP), chỉ đạo hiện trường, dựng phim, chỉnh màu tự nhiên và đồng hành đào tạo quy trình hậu kỳ thực chiến.':
      'Cinematography (DoP), on-set direction, editing, natural color grading, and hands-on workflow training.',
    'Âm thanh & Ghi hình nghệ thuật': 'Audio & Stage Recording',
    'Kinh nghiệm hơn một thập kỷ thu âm, hòa âm tại HanoiRec và ghi hình sân khấu kịch, sự kiện văn hóa truyền thống.':
      'Over a decade of vocal recording and mixing at HanoiRec alongside multi-camera stage and cultural documentation.',
    'Nghiên cứu & Phát triển N-Software': 'N-Software Research & Development',
    'Tự viết những phần mềm gọn nhẹ giải quyết chính nhu cầu của người làm nghề: VisioNscope, NDT Keylover, nCubix, QuickProj, Wave N Player và AirBlade N Player.':
      'Building lean desktop utilities for real creative workflows: VisioNscope, NDT Keylover, nCubix, QuickProj, Wave N Player, and AirBlade N Player.',
    'Sẵn sàng trao đổi chuyên môn, đồng hành cùng những dự án có chiều sâu và đón nhận góp ý cho các công cụ N-Software.':
      'Always open to thoughtful creative collaborations and feedback on N-Software tools.',
    'Hành trình 2006 — 2026': 'Journey 2006 — 2026',
    'Các cột mốc thực tế': 'Verified Milestones',

    // 12. Achievements, Skills, Showreel-Detail
    'Hành trình & Dấu mốc': 'Milestones & Journey',
    'Hành Trình 20 Năm Làm Nghề & Nghiên Cứu': '20 Years of Practice & Research',
    'Địa bàn: Hà Nội, Việt Nam': 'Location: Hanoi, Vietnam',
    'Sản xuất Media & N-Software R&D': 'Media Production & N-Software R&D',
    'Những dấu mốc thực chứng': 'Verified Milestones',
    'Thời gian gắn bó với nghề': 'Years in the Craft',
    '20+ Năm liên tục': '20+ Continuous Years',
    'Đi qua đầy đủ các thế hệ thiết bị từ thời băng từ đến hệ sinh thái số hiện đại.':
      'Worked across generations of equipment from tape-based workflows to modern digital pipelines.',
    '06 Mảng chuyên môn': '06 Core Disciplines',
    'DoP, TVC Shooting, Livestream, Thu âm HanoiRec, Kịch sân khấu và Hậu kỳ NDT Post.':
      'DoP, TVC Shooting, Livestream, HanoiRec Audio, Theater Filming, and NDT Post-Production.',
    'Nghiên cứu & Phần mềm': 'Research & Software',
    '06 Ứng dụng N-Software': '06 N-Software Applications',
    'VisioNscope, NDT Keylover, nCubix, QuickProj, Wave N Player và AirBlade N Player.':
      'VisioNscope, NDT Keylover, nCubix, QuickProj, Wave N Player, and AirBlade N Player.',
    'Chia sẻ & Đào tạo': 'Sharing & Training',
    'Đồng hành hướng dẫn quy trình dựng phim và viết công cụ trực quan phục vụ giảng dạy.':
      'Mentoring editors in real-world workflows and building visual teaching tools.',
    'Các chặng đường chính': 'Key Chapters',
    'Khởi đầu với quay phim & dựng hình': 'Early Days in Filming & Editing',
    'Tự học và tích lũy kinh nghiệm thực địa từ những dự án nhỏ nhất, xây dựng tư duy ánh sáng, bố cục và nhịp dựng.':
      'Self-taught and shaped by field experience from small independent shoots, building fundamentals in lighting, framing, and pacing.',
    'Chuyển giao công nghệ Livestream — LifeTV': 'Livestream Tech Transfer — LifeTV',
    'Thiết kế và chuyển giao hệ thống phát sóng trực tiếp đa máy quay cho kênh LifeTV trong giai đoạn hạ tầng livestream còn mới mẻ.':
      'Designed and handed over a multi-camera live broadcast workflow for LifeTV when livestream infrastructure was still emerging.',
    'HanoiRec Studio & Sân Khấu Nhỏ Hà Nội': 'HanoiRec Studio & Hanoi Small Stage',
    'Vận hành phòng thu âm HanoiRec (2012–2024) và phối hợp ghi hình nhiều vở diễn cùng ĐD Phan Khởi Nhật, BS. Nguyễn Văn Dũng & NSND Phạm Thanh Hương.':
      'Operated HanoiRec Studio (2012–2024) and filmed stage productions with Director Phan Khoi Nhat, Dr. Nguyen Van Dung & People’s Artist Pham Thanh Huong.',
    'NDT Post-Production & Đào tạo hậu kỳ': 'NDT Post-Production & Editor Training',
    'Tập trung xử lý hậu kỳ, chỉnh màu cho TVC, sự kiện, phóng sự văn hóa và chia sẻ kinh nghiệm thực chiến cho thế hệ dựng phim trẻ.':
      'Focused on post-production, color grading for commercials, events, cultural documentaries, and practical training for younger editors.',
    'Phát triển hệ sinh thái phần mềm N-Software': 'Developing the N-Software Ecosystem',
    'Chuyển hóa trải nghiệm 20 năm làm nghề thành các công cụ phần mềm gọn nhẹ bằng C++20, Rust, Python và TypeScript để giải quyết trực tiếp bài toán hàng ngày.':
      'Distilled 20 years of studio experience into lean software tools in C++20, Rust, Python, and TypeScript.',
    'Luôn giữ tinh thần học hỏi, làm kỹ từng chi tiết và sẵn sàng chia sẻ những gì đã trải qua.':
      'Committed to continuous learning, careful craftsmanship, and sharing practical knowledge.',
    'Tiểu sử & Quan điểm làm nghề': 'Bio & Craft Philosophy',
    'Hồ sơ cá nhân': 'Personal Profile',
    'Chuyên môn & Công nghệ': 'Capabilities & Tech',
    '6 phần mềm tự phát triển': '6 self-built applications',
    '6 ứng dụng tự phát triển': '6 self-built applications',

    // Skills Breakdown
    'Cập nhật: 2026': 'Updated: 2026',
    'Thực hành tại NDT Post & N-Software': 'Practiced at NDT Post & N-Software',
    'Hai Trụ Cột Chuyên Môn: Sản Xuất Media & Phát Triển Công Cụ':
      'Two Core Pillars: Media Production & Tool Development',
    '1. Sản xuất hình ảnh, âm thanh & hậu kỳ': '1. Visual, Audio & Post-Production',
    'Phần mềm chỉ là công cụ — điều quan trọng là tổ chức quy trình gọn gàng, ổn định và tôn trọng chất liệu hình ảnh, âm thanh của từng dự án.':
      'Software is only a tool—what matters is keeping workflows clean, reliable, and respectful of each project’s visual and audio material.',
    'Dựng phim & Chuẩn hóa quy trình': 'Editing & Workflow Standardization',
    'Tổ chức dữ liệu dự án, cắt dựng multicam, tối ưu tiến độ cho ekip và đào tạo người mới.':
      'Project organization, multicam editing, team turnaround optimization, and mentoring newcomers.',
    'Cân chỉnh màu sắc tự nhiên, kiểm soát skin-tone, đo lường chính xác qua scope.':
      'Natural color grading, skin-tone control, and accurate scope-based measurement.',
    'Thiết kế đồ họa chuyển động, clean-up khung hình, xử lý đồ họa hỗ trợ kể chuyện.':
      'Motion graphics, frame clean-up, and visual elements that serve the story.',
    'Thu âm, hòa âm mastering ca khúc và triển khai giải pháp truyền hình trực tiếp.':
      'Vocal tracking, mixing, mastering, and multi-camera live broadcast setup.',
    '2. Nghiên cứu & Lập trình phần mềm (N-Software)': '2. Software Research & Development (N-Software)',
    'Khi gặp những thao tác lặp lại tốn thời gian trong phòng dựng và lớp học, tôi chọn cách tự tìm hiểu và xây dựng công cụ riêng — ưu tiên sự gọn nhẹ, không phụ thuộc nặng nề và an toàn dữ liệu người dùng.':
      'Whenever repetitive tasks slowed down the edit suite or classroom, I built dedicated utilities—prioritizing speed, low footprint, and strict data privacy.',
    'Kết hợp kinh nghiệm làm nghề thực tế với tư duy xây dựng công cụ tinh gọn.':
      'Combining hands-on production experience with lean software engineering.',
    'Danh mục 6 ứng dụng N-Software': 'N-Software 6-App Catalog',
    'Xem toàn bộ phần mềm': 'View All Applications',
    'Hành trình 20 năm làm nghề': '20-Year Practice Journey',
    'Ghi chép nghề nghiệp': 'Field Notes',

    // Showreel-Detail
    'Showreel & Ghi chú sản xuất': 'Showreel & Production Notes',
    'Showreel & Tuyển Tập Sản Phẩm Thực Tế': 'Showreel & Real-World Works Archive',
    'Thời lượng reel giới thiệu: 00:37': 'Reel Duration: 00:37',
    'Định dạng: MP4 Direct Stream': 'Format: MP4 Direct Stream',
    'Thực hiện: AnhNgocInc & Cộng sự': 'Produced by: AnhNgocInc & Collaborators',
    'Đoạn video giới thiệu ngắn trích lọc cảm hứng hình ảnh và màu sắc từ các dự án đã đi qua.':
      'A short visual reel sampling color, framing, and mood across past projects.',
    'Những dự án & đơn vị đã đồng hành': 'Projects & Collaborators',
    'Truyền hình & Livestream': 'Broadcast & Livestream',
    'Chuyển giao công nghệ LifeTV (2011)': 'LifeTV Tech Transfer (2011)',
    'Âm thanh & Phòng thu': 'Audio & Recording Studio',
    'Nghệ thuật Sân khấu & Văn hóa': 'Theater & Cultural Heritage',
    'Sân Khấu Nhỏ Hà Nội • Lễ Hội Hàn Sơn': 'Hanoi Small Stage • Han Son Festival',
    'TVC, Sự kiện & Hậu kỳ': 'TVC, Events & Post-Production',
    'NDT Post-Production • Amasco • UNI • Bắc Ninh': 'NDT Post-Production • Amasco • UNI • Bac Ninh',
    'Quan điểm khi làm hình ảnh': 'Perspective on Visual Craft',
    'Mỗi dự án — dù là một vở kịch sân khấu nhỏ, một thước phim lễ hội văn hóa hay một TVC thương mại nhịp độ nhanh — đều có nhịp thở riêng. Công việc của người làm hình ảnh và hậu kỳ là tôn trọng chất liệu gốc, giữ sự chân thật trong cảm xúc và hoàn thiện kỹ thuật một cách chỉn chu nhất trong điều kiện thực tế.':
      'Every project—whether an intimate stage play, a cultural festival documentary, or a fast-paced commercial—has its own rhythm. Our role is to respect the original material, preserve authentic emotion, and deliver clean technical craft.',
    'Xem đầy đủ tác phẩm gốc': 'Watch Full Original Works',
    'Hơn 20 năm gắn bó với sản xuất hình ảnh, âm thanh, hậu kỳ và phát triển công cụ phần mềm cho ngành sáng tạo.':
      'Over 20 years in cinematography, audio production, post-production, and creative software tools.',
    'Hồ sơ 6 dự án thực tế': '6 Real-World Project Profiles',
    '59 ảnh hiện trường': '59 on-set photos',
    'Thư viện Video YouTube': 'YouTube Video Archive',
    '8 tác phẩm chọn lọc': '8 selected works',

    // 13. VisioNscope, Keylover, nCubix, QuickProj, Wave N Player, AirBlade N Player
    'VisioNscope — GPU Video Scope Overlay': 'VisioNscope — GPU Video Scope Overlay',
    'Ngôn ngữ: C++20 / HLSL': 'Language: C++20 / HLSL',
    'Nền tảng: Windows 10/11 (64-bit)': 'Platform: Windows 10/11 (64-bit)',
    'VisioNscope hiển thị Waveform, RGB Parade, Vectorscope và Histogram theo thời gian thực ngay trên màn hình Windows.':
      'VisioNscope displays real-time Waveform, RGB Parade, Vectorscope, and Histogram directly on Windows.',
    'Vì sao công cụ này ra đời?': 'Why This Tool Exists',
    'Nguyên tắc thiết kế: Toàn bộ trên GPU & Tôn trọng riêng tư tuyệt đối':
      'Design Principle: 100% GPU Pipeline & Strict Privacy',
    'Tính năng chính': 'Key Capabilities',
    'Đủ 4 chuẩn đo màu + Chế độ Quad Layout': 'All 4 Color Scopes + Quad Layout',
    'Hỗ trợ Luminance Waveform, RGB Parade, Vectorscope (kèm ô mục tiêu SMPTE 75%), Histogram 256 mức sáng và chế độ Quad Layout xem đồng thời cả 4 biểu đồ.':
      'Supports Luminance Waveform, RGB Parade, Vectorscope (with SMPTE 75% targets), 256-level Histogram, and simultaneous Quad Layout.',
    'Trùng bit GPU vs CPU & Nhẹ tài nguyên': 'Bit-Exact GPU vs CPU & Lightweight',
    'Thuật toán shader được đối chiếu trùng bit với mô hình tham chiếu CPU qua bộ test tự động. Tiêu thụ dưới 80MB RAM, không yêu cầu quyền Administrator.':
      'Compute shaders are verified bit-for-bit against CPU reference tests. Consumes under 80MB RAM with no Administrator rights required.',
    'Phím tắt nhanh toàn cục': 'Global Hotkeys',
    'Ẩn / Hiện Overlay': 'Toggle Overlay',
    'Bật / Tắt Edit Mode': 'Toggle Edit Mode',
    'Chọn loại Scope': 'Switch Scope Mode',
    'Đổi độ trong suốt': 'Cycle Opacity',
    'Tiện ích đo ánh sáng & màu sắc màn hình thời gian thực dành cho người làm hậu kỳ, chỉnh màu và kiểm tra tín hiệu video.':
      'Real-time on-screen luminance and color measurement utility for colorists, editors, and video engineers.',

    'NDT Keylover — Keyboard Overlay Widget': 'NDT Keylover — Keyboard Overlay Widget',
    'Phiên bản: v0.1.0': 'Version: v0.1.0',
    'Công nghệ: Rust / tiny-skia / egui': 'Stack: Rust / tiny-skia / egui',
    'RAM thường trú: ~10–25 MB': 'Resident RAM: ~10–25 MB',
    'NDT Keylover — Ứng dụng phát triển từ nhu cầu giảng dạy phím tắt dựng phim thực tế tại NDT Post-Production.':
      'NDT Keylover — Built from real-world shortcut teaching needs at NDT Post-Production.',
    'Kiến trúc tinh gọn: Không Electron, không WebView, không ghi log':
      'Lean Architecture: No Electron, No WebView, Zero Keylogging',
    'Ba chế độ vận hành linh hoạt': 'Three Flexible Modes',
    'Passive Mode (Mặc định an toàn)': 'Passive Mode (Safe Default)',
    'Luôn nổi trên cùng, đồng bộ sáng phím theo bàn phím thật, xuyên hoàn toàn thao tác chuột/chạm và không bao giờ cướp focus khỏi phần mềm dựng phim.':
      'Always-on-top, highlights keys pressed on your physical keyboard, fully click-through, and never steals focus from your NLE.',
    'Active Mode (Chạm / Click để gõ)': 'Active Mode (Touch / Click to Type)',
    'Cho phép chạm đa điểm trên màn hình cảm ứng Windows hoặc click chuột trực tiếp vào từng phím trên overlay để nhập liệu mà vẫn không làm mất focus cửa sổ mục tiêu.':
      'Supports Windows multi-touch or mouse clicks on overlay keys to type without stealing focus from the target app.',
    'Edit Mode (Tùy biến cụm phím tự do)': 'Edit Mode (Custom Cluster Layout)',
    'Tách bàn phím thành nhiều cụm phím độc lập (cluster), kéo đặt từng cụm vào vị trí mong muốn, tùy chỉnh màu sắc, độ trong suốt và lưu profile cấu hình riêng.':
      'Split the keyboard into independent clusters, drag them anywhere on screen, customize colors/opacity, and save profiles.',
    'Công cụ hiển thị phím tắt trực quan dành cho giảng viên, người hướng dẫn kỹ thuật và nhà sáng tạo nội dung.':
      'Visual keystroke overlay built for instructors, technical trainers, and content creators.',

    'nCubix — 3D Rubik Simulator & Cycle Graph': 'nCubix — 3D Rubik Simulator & Cycle Graph',
    'Kiến trúc: pnpm Monorepo': 'Architecture: pnpm Monorepo',
    'Vì sao dự án này ra đời?': 'Why This Project Exists',
    'Thiết kế mở rộng bằng dữ liệu (Data-Driven Architecture)': 'Data-Driven Extensible Architecture',
    'Điểm nổi bật': 'Highlights',
    'Mô phỏng 3D nhẹ, mượt 60 FPS': 'Lightweight 60 FPS 3D Simulation',
    'Sử dụng Three.js với flat shading tối giản polygon để vận hành ổn định ngay cả trên trình duyệt di động phổ thông, hỗ trợ xoay lớp bằng phím tắt, chuột và cảm ứng.':
      'Built with Three.js using low-poly flat shading for smooth 60 FPS performance even on entry-level mobile browsers.',
    'Đồ thị chu trình 2D & Phát lại từng bước': '2D Cycle Graph & Step Replay',
    'Bộ đếm chuẩn WCA & Định hướng thi đấu': 'WCA Timer & Competitive Mode',
    'Dự án nghiên cứu kết hợp tư duy trực quan 3D và toán học hoán vị cho người yêu puzzle và giáo dục STEM.':
      'Research project combining 3D visualization and permutation group math for puzzle enthusiasts and STEM education.',

    // QuickProj, Wave N Player, AirBlade N Player
    'QuickProj of AnhNgocInc.com': 'QuickProj of AnhNgocInc.com',
    'Giới thiệu công cụ': 'Tool Overview',
    '⚡ Tốc độ thần tốc & Hiệu năng tối đa': '⚡ Native Rust Speed & Performance',
    'Tính năng đột phá': 'Key Capabilities',
    'Bảo toàn 100% phân cấp thư mục (Nested Bins)': '100% Nested Bin Hierarchy Preservation',
    'Tự động dò thông số & Tạo Sequence chuẩn': 'Auto-Detect Media Specs & Sequence Creation',
    'Phân loại & Tối ưu hóa từng loại Media': 'Smart Media Classification',
    'Tích hợp chuột phải Windows Explorer (Context Menu)': 'Windows Explorer Right-Click Integration',
    'Cơ chế an toàn dữ liệu Atomic Write': 'Atomic Write Data Safety',
    'Thông số kỹ thuật (Technical Specs)': 'Technical Specifications',
    'Lệnh chẩn đoán hệ thống (Doctor Mode)': 'System Diagnostics (Doctor Mode)',
    'Giới thiệu ứng dụng': 'Application Overview',
    '⚡ Trải nghiệm Resonic UX: Phản hồi tức thì không độ trễ': '⚡ Resonic-Inspired UX: Zero-Latency Response',
    'Điểm nổi bật & Tính năng chuyên sâu': 'Highlights & Features',
    'Hiển thị dạng sóng Waveform toàn diện (Full Overview)': 'Full Waveform Overview',
    'Kéo thả trực tiếp sang phần mềm dựng phim & DAW': 'Native Drag-and-Drop to NLEs & DAWs',
    'Lựa chọn cổng âm thanh phần cứng chuyên biệt': 'Dedicated Audio Output Device Selection',
    'Quản trị file âm thanh nhanh như chớp': 'Fast Audio File Management',
    'Song ngữ Anh — Việt': 'English — Vietnamese Bilingual UI',
    'Bảng phím tắt điều khiển nhanh (Keyboard Shortcuts)': 'Keyboard Shortcuts',
    'Thông số kỹ thuật & Đóng gói': 'Technical Specs & Packaging',
    '🔍 Cursor-Centered Zoom & Pan: Kiểm tra chi tiết khung hình điện ảnh': '🔍 Cursor-Centered Zoom & Pan',
    'Address Bar tích hợp đa luồng trực tuyến (Online Streams)': 'Multi-Protocol Online Stream Address Bar',
    'Mark-In / Mark-Out & Lossless Clip Export (`-c copy`)': 'Mark-In / Mark-Out & Lossless Clip Export (-c copy)',
    'Tùy biến phím tắt toàn diện (Action Registry & Keymap)': 'Customizable Action Registry & Keymaps',
    'Điều hướng thư mục thông minh kiểu MPC-HC (Natural Sort)': 'MPC-HC Style Natural Sort Folder Navigation',
    'Kiểm soát khung hình chính xác (Frame-Step Precision)': 'Frame-Step Precision',
    'Kiến trúc phần mềm': 'Software Architecture',
    'Thông số kỹ thuật & Hệ thống': 'System Specifications',
    'Phím tắt tiện dụng': 'Quick Shortcuts',

    // 14. Posts & 6 Project Pages (Titles, Badges, Headings)
    'Ghi Chép Nghề • Post-Production': 'Field Notes • Post-Production',
    'Quy Trình Dựng Phim Tốc Độ Cao: Premiere Pro, DaVinci Resolve & Final Cut':
      'High-Speed Editing Workflow: Premiere Pro, DaVinci Resolve & Final Cut',
    'Góc làm việc thực tế phục vụ dựng phim và cân chỉnh màu tại NDT Post-Production.':
      'Real editing and color grading workstation at NDT Post-Production.',
    '💡 Nguyên tắc cốt lõi: Tách biệt tư duy Kể chuyện và Kỹ thuật':
      '💡 Core Principle: Separate Storytelling from Technical Polish',
    '5 Giai đoạn chuẩn hóa quy trình hậu kỳ': '5 Standardized Post-Production Stages',
    'Tư duy thị giác & Nghệ thuật Color Grading trong TVC quảng cáo':
      'Visual Thinking & Natural Color Grading in Commercial TVCs',
    'Tối ưu hóa Motion Design với After Effects kết hợp AI 2026':
      'Optimizing Motion Design with After Effects & AI Workflows',

    'DOP: Đạo Diễn Hình Ảnh': 'DOP: Director of Photography',
    'DOP: Đạo Diễn Hình Ảnh & Nghệ Thuật Khung Hình Điện Ảnh':
      'DOP: Director of Photography & On-Set Cinematography',
    'Triết lý ánh sáng & Ngôn ngữ thị giác của DoP': 'Lighting Philosophy & Visual Language',
    '💡 Nguyên tắc làm việc trên phim trường': '💡 On-Set Working Principles',
    'Quy trình thiết lập & Quản trị On-Set': 'On-Set Setup & Management',
    'Thư viện hình ảnh hiện trường (13 Khung hình tiêu biểu)': 'On-Set Photo Gallery (13 Selected Frames)',

    'TVC Shooting: Hiện Trường': 'TVC Shooting: On-Set',
    'TVC SHOOTING: Hiện Trường Sản Xuất TVC Quảng Cáo Chuyên Nghiệp':
      'TVC SHOOTING: Commercial Film Set Production',
    'Kỷ luật thép và sự chính xác trên phim trường TVC': 'Precision & Discipline on Commercial Sets',
    '⚡ Sản phẩm TVC thể thao hoàn tất từ hiện trường': '⚡ Completed Sports TVC from the Set',
    'Trang thiết bị & Quy chuẩn phim trường TVC': 'TVC Set Equipment & Standards',
    'Thư viện hình ảnh hiện trường TVC Shooting (8 Khung hình)': 'TVC Shooting Gallery (8 Frames)',

    'LIFETV: Chuyển Giao Livestream': 'LIFETV: Livestream Tech Transfer',
    'Dự Án Chuyển Giao Công Nghệ Livestream Cho Kênh Truyền Thông LifeTV (2011)':
      'LifeTV Livestream Technology Transfer Project (2011)',
    'Dấu ấn tiên phong phát sóng trực tiếp năm 2011': 'Pioneering Live Broadcast Setup in 2011',
    '📡 Thách thức & Giải pháp công nghệ thời kỳ đầu': '📡 Early Challenges & Engineering Solutions',
    'Hạng mục chuyển giao & Đào tạo': 'Delivered Systems & Training',
    'Thư viện hình ảnh dự án LifeTV (15 Khung hình tư liệu)': 'LifeTV Archive Gallery (15 Photos)',

    'HANOIREC: Phòng Thu Âm': 'HANOIREC: Recording Studio',
    'Dự Án Phòng Thu Âm Chuyên Nghiệp Hanoirec Studio (2012 — 2024)':
      'HanoiRec Recording Studio Project (2012 — 2024)',
    'Hành trình 12 năm kiến tạo âm thanh cảm xúc': '12 Years of Crafting Emotional Sound',
    '🎵 Tác phẩm MV chính thức sản xuất bởi HanoiRec': '🎵 Official Music Video Produced by HanoiRec',
    'Trang thiết bị âm học & Quy trình sản xuất': 'Acoustic Treatment & Production Workflow',
    'Thư viện hình ảnh phòng thu HanoiRec Studio': 'HanoiRec Studio Photo Gallery',

    'SKN: Sân Khấu Nhỏ Hà Nội': 'SKN: Hanoi Small Stage',
    'Dự Án Nghệ Thuật Sân Khấu Nhỏ Hà Nội (2015)': 'Hanoi Small Stage Theater Project (2015)',
    'Giao thoa giữa Kịch nghệ truyền thống và Ngôn ngữ Điện ảnh':
      'Where Traditional Theater Meets Cinematic Framing',
    '🎭 Các tác phẩm kịch tiêu biểu phát hành chính thức': '🎭 Featured Stage Productions',
    'Giải pháp kỹ thuật ghi hình sân khấu': 'Stage Multi-Camera Technical Approach',
    'Thư viện hình ảnh tư liệu Sân Khấu Nhỏ Hà Nội (9 Khung hình)': 'Hanoi Small Stage Gallery (9 Frames)',

    'NDT Post-Production — Trung Tâm Hậu Kỳ Phim & Kỹ Xảo Điện Ảnh':
      'NDT Post-Production — Film Post-Production & VFX Center',
    'Hệ sinh thái hậu kỳ chuẩn công nghiệp điện ảnh': 'End-to-End Post-Production Workflow',
    '🎬 Các tác phẩm tiêu biểu hoàn tất tại NDT Post-Production': '🎬 Featured Works Finished at NDT Post-Production',
    'Thư viện hình ảnh trạm hậu kỳ NDT Post-Production': 'NDT Post-Production Suite Gallery'
  };

  // Tier 2: Mixed-HTML blocks (preserving <strong>, <code>, <a>, <em>)
  const HTML_MAP = {
    'Với hơn 2 thập kỷ tận tụy nghiên cứu, phát triển và làm việc trong các biến cố thường nhật, <strong>AnhNgocInc</strong> là nguồn gốc của những ý tưởng giàu cảm xúc, phát triển các công cụ, ứng dụng truyền thông phục vụ đời sống xã hội.':
      'With over two decades of dedicated research, development, and hands-on work through everyday challenges, <strong>AnhNgocInc</strong> is the origin of heartfelt ideas—building practical media tools and applications that serve real-world creative workflows.',
    '<span class="gold-text-dark">N-Software</span> — Công Cụ Sinh Ra Từ Phòng Làm Việc Thực Tế':
      '<span class="gold-text-dark">N-Software</span> — Tools Born From Real Studio Work',
    'Trình phát video desktop lấy cảm hứng từ VLC/MPC-HC: phóng to khung hình theo tọa độ con trỏ chuột, thanh Address Bar phát luồng trực tuyến, điều hướng thư mục Natural Sort và cắt clip lossless (<code>-c copy</code>).':
      'Modern desktop video player inspired by VLC/MPC-HC: cursor-centered Zoom &amp; Pan, online stream Address Bar, Natural Sort folder navigation, and lossless FFmpeg clip export (<code>-c copy</code>).',
    'Sẵn sàng trao đổi về <strong>Đạo diễn hình ảnh &amp; Hậu kỳ</strong>, <strong>Đào tạo quy trình dựng phim</strong> hoặc <strong>Phát triển công cụ tùy biến</strong> cho phòng dựng và studio.':
      'Open to conversations on <strong>Cinematography &amp; Post-Production</strong>, <strong>Editing Workflow Training</strong>, or <strong>Custom Software Tools</strong> for studios and post houses.',
    'Xem các video nổi bật từ kênh chính thức <strong>YouTube.com/anhngocinc</strong> và sản phẩm của <strong>NDT Post-Production</strong>. Bấm Play để xem trực tiếp ngay tại đây.':
      'Watch featured works from the official <strong>YouTube.com/anhngocinc</strong> channel and <strong>NDT Post-Production</strong>. Press Play to watch directly.',
    'Chính sách bảo mật CORS và bản quyền của Google YouTube yêu cầu trang web chạy qua giao thức mạng (<code>http://</code> hoặc <code>https://</code>) có tên miền hợp lệ để cấp quyền phát video nhúng. Khi mở trực tiếp file HTML từ ổ đĩa (<code>file:///</code>), YouTube sẽ hiển thị thông báo <em>"Video không có sẵn"</em>.':
      'YouTube CORS security policies require pages to be served over <code>http://</code> or <code>https://</code> to authorize embedded playback. When opened directly from disk via <code>file:///</code>, YouTube displays <em>"Video unavailable"</em>.',
    'Ứng dụng dùng <code>Windows.Graphics.Capture</code> để đọc khung hình, tính toán trực tiếp bằng Compute Shader HLSL (<code>cs_5_0/ps_5_0</code>) trên GPU và dựng lớp trong suốt bằng <code>DirectComposition</code>. Không truy cập mạng, không gửi telemetry và không bao giờ lưu ảnh chụp màn hình xuống ổ đĩa.':
      'Captures frames via <code>Windows.Graphics.Capture</code>, computes scopes directly with HLSL Compute Shaders (<code>cs_5_0/ps_5_0</code>) on the GPU, and renders transparent overlays via <code>DirectComposition</code>. Zero network access, zero telemetry, and never writes screenshots to disk.',
    'Phần overlay chạy bằng Rust thuần + cửa sổ native (Win32 / AppKit) kết hợp thư viện vẽ <code>tiny-skia</code>, tiêu thụ chỉ khoảng 10–25 MB RAM và gần 0% CPU khi rảnh. Hộp thoại Cài đặt (<code>egui</code>) chạy ở tiến trình riêng theo yêu cầu — đóng là giải phóng toàn bộ bộ nhớ. Tuyệt đối không ghi log hay gửi nội dung phím ra mạng.':
      'The overlay runs in pure Rust with native windows (Win32 / AppKit) and <code>tiny-skia</code>, using ~10–25 MB RAM and ~0% idle CPU. The Settings dialog (<code>egui</code>) runs in a separate on-demand process and never logs or transmits keystrokes.',
    'Lõi toán học (<code>packages/core</code>) hoàn toàn tách biệt khỏi lớp đồ họa <code>Three.js</code> và giao diện. Mọi biến thể puzzle (2x2, 3x3, 3x3x4, Pyraminx, 4x4...) đều được mô tả bằng cấu trúc hoán vị, cho phép thêm puzzle mới mà không cần viết lại động cơ giải.':
      'The core math engine (<code>packages/core</code>) is completely decoupled from <code>Three.js</code> rendering and UI. Every puzzle variant (2x2, 3x3, 3x3x4, Pyraminx, 4x4...) is defined by permutation data so new puzzles require zero solver rewrites.',
    'Bạn có thể xem trực tiếp 8 video đầy đủ tại trang <a href="../../videos.html" style="color: var(--accent-gold);">Video (YouTube)</a>, nghe 10 bản thu tại <a href="../../audio.html" style="color: var(--accent-gold);">Audio (Hanoirec)</a> hoặc xem 59 ảnh hiện trường tại <a href="../../gallery.html" style="color: var(--accent-gold);">Dự án</a>.':
      'Watch all 8 full videos on <a href="../../videos.html" style="color: var(--accent-gold);">Videos (YouTube)</a>, listen to 10 tracks on <a href="../../audio.html" style="color: var(--accent-gold);">Audio (Hanoirec)</a>, or browse 59 on-set photos in <a href="../../gallery.html" style="color: var(--accent-gold);">Projects</a>.'
  };

  // Tier 3: Standalone text nodes inside mixed elements (e.g., "Liên hệ: " before <a>)
  const TEXT_NODE_PREFIX_MAP = {
    'Liên hệ:': 'Contact:',
    'Kênh YouTube:': 'YouTube Channel:',
    'Chủ đề:': 'Topics:',
    'Xem ngay lập tức:': 'Watch immediately:',
    'Phát trực tiếp ngay trên trang:': 'Play directly on this page:'
  };

  // Showreel slide EN overrides (keyed by slide href)
  const SLIDE_EN = {
    'content/projects/showreel-detail.html': {
      title: 'AnhNgocInc — Master Showreel',
      subtitle: 'Selected cinematography, commercial TVCs & N-Software tools by AnhNgocInc',
      tag: 'MASTER SHOWREEL • 4K',
      caption: 'AnhNgocInc Master Cinematic Showreel'
    },
    'content/projects/dop.html': {
      title: '01 • Director of Photography (DoP)',
      subtitle: 'On-set camera direction, cinema rigs & lighting coordination',
      tag: '01 • DOP & ON-SET',
      caption: 'Director of Photography & On-Set Direction'
    },
    'content/projects/tvc-shooting.html': {
      title: '02 • Commercial TVC Shooting',
      subtitle: 'High-speed commercial filming, dolly tracks & brand finishing',
      tag: '02 • TVC SHOOTING',
      caption: 'Commercial TVC On-Set Production'
    },
    'content/projects/lifetv.html': {
      title: '03 • LifeTV Livestream Tech Transfer',
      subtitle: 'Multi-camera live broadcast infrastructure delivered for LifeTV (2011)',
      tag: '03 • LIFETV 2011',
      caption: 'LifeTV Livestream Technology Transfer'
    },
    'content/projects/hanoirec.html': {
      title: '04 • HanoiRec Recording Studio',
      subtitle: 'Professional studio (2012–2024): Recording, Mixing/Mastering & Music Videos',
      tag: '04 • HANOIREC STUDIO',
      caption: 'HanoiRec Recording Studio'
    },
    'content/projects/skn.html': {
      title: '05 • Hanoi Small Stage (SKN)',
      subtitle: 'Stage play filming with Director Phan Khoi Nhat, Dr. Nguyen Van Dung & People’s Artist Pham Thanh Huong',
      tag: '05 • HANOI SMALL STAGE',
      caption: 'Hanoi Small Stage Theater Archive'
    },
    'content/projects/ndtpost.html': {
      title: '06 • NDT Post-Production',
      subtitle: 'Video post-production center, color grading & hands-on editor training',
      tag: '06 • NDT POST-PRODUCTION',
      caption: 'NDT Post-Production Center'
    },
    'content/projects/quickproj.html': {
      title: '07 • QuickProj by AnhNgocInc',
      subtitle: 'Lightning-fast Adobe Premiere Pro project generator built in Rust',
      tag: '07 • N-SOFTWARE • RUST',
      caption: 'QuickProj: Premiere Pro Automation'
    },
    'content/projects/wave-n-player.html': {
      title: '08 • Wave N Player 1.2.2',
      subtitle: 'Zero-latency audio sample browser & player inspired by Resonic UX',
      tag: '08 • N-SOFTWARE • AUDIO',
      caption: 'Wave N Player 1.2.2: Sample Audio Player'
    },
    'content/projects/airblade-n-player.html': {
      title: '09 • AirBlade N Player 0.1.2',
      subtitle: 'Desktop video player (PySide6/libmpv): cursor Zoom/Pan & lossless clip export',
      tag: '09 • N-SOFTWARE • VIDEO',
      caption: 'AirBlade N Player 0.1.2: Desktop Player'
    },
    'content/projects/visionscope.html': {
      title: '10 • VisioNscope (GPU Scope Overlay)',
      subtitle: 'Real-time Waveform, RGB Parade, Vectorscope & Histogram 100% on GPU (C++20 / D3D11)',
      tag: '10 • N-SOFTWARE • C++20',
      caption: 'VisioNscope: GPU Video Scope Overlay'
    },
    'content/projects/keylover.html': {
      title: '11 • NDT Keylover (Keyboard Overlay)',
      subtitle: 'Transparent Rust + tiny-skia keyboard widget built for teaching editing shortcuts',
      tag: '11 • N-SOFTWARE • RUST',
      caption: 'NDT Keylover: Keyboard Overlay Widget'
    },
    'content/projects/ncubix.html': {
      title: '12 • nCubix (3D Rubik & Cycle Graph)',
      subtitle: '3D Rubik’s simulator synchronized with a 2D permutation cycle graph (TypeScript / Three.js)',
      tag: '12 • N-SOFTWARE • THREE.JS',
      caption: 'nCubix: 3D Rubik & STEM Puzzle'
    }
  };

  const originalHtmlCache = new WeakMap();
  const originalTextNodeCache = new WeakMap();
  const originalAttrCache = new WeakMap();
  const originalTitle = document.title;

  const normalize = (str) => str.replace(/\s+/g, ' ').trim();

  const getInitialLang = () => {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('lang');
      if (q === 'en' || q === 'vi') {
        localStorage.setItem(STORAGE_KEY, q);
        return q;
      }
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'vi') return saved;
    } catch (_) {
      // Ignore storage errors
    }
    return 'vi';
  };

  let currentLang = getInitialLang();

  const updateSwitcherUI = (lang) => {
    document.querySelectorAll('.lang-switch-btn').forEach((btn) => {
      btn.querySelectorAll('.lang-opt').forEach((opt) => {
        opt.classList.toggle('is-current', opt.dataset.lang === lang);
      });
    });
  };

  const translateSlides = (lang) => {
    const slides = document.querySelectorAll('.showreel-slide');
    if (slides.length === 0) return;

    slides.forEach((slide) => {
      const href = slide.getAttribute('href');
      if (!originalAttrCache.has(slide)) {
        originalAttrCache.set(slide, {
          title: slide.dataset.title || '',
          subtitle: slide.dataset.subtitle || '',
          tag: (slide.querySelector('.showreel-slide-tag') || {}).textContent || '',
          caption: (slide.querySelector('.showreel-slide-caption') || {}).textContent || ''
        });
      }
      const orig = originalAttrCache.get(slide);
      const tagEl = slide.querySelector('.showreel-slide-tag');
      const capEl = slide.querySelector('.showreel-slide-caption');

      if (lang === 'en' && SLIDE_EN[href]) {
        slide.dataset.title = SLIDE_EN[href].title;
        slide.dataset.subtitle = SLIDE_EN[href].subtitle;
        if (tagEl) tagEl.textContent = SLIDE_EN[href].tag;
        if (capEl) capEl.textContent = SLIDE_EN[href].caption;
      } else {
        slide.dataset.title = orig.title;
        slide.dataset.subtitle = orig.subtitle;
        if (tagEl) tagEl.textContent = orig.tag;
        if (capEl) capEl.textContent = orig.caption;
      }
    });

    const activeSlide = document.querySelector('.showreel-slide.is-active');
    const titleEl = document.getElementById('showreelTitle');
    const subtitleEl = document.getElementById('showreelSubtitle');
    if (activeSlide) {
      if (titleEl && activeSlide.dataset.title) titleEl.textContent = activeSlide.dataset.title;
      if (subtitleEl && activeSlide.dataset.subtitle) subtitleEl.textContent = activeSlide.dataset.subtitle;
    }
  };

  const applyLanguage = (lang) => {
    currentLang = lang;
    document.documentElement.lang = lang;

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage errors
    }

    updateSwitcherUI(lang);
    translateSlides(lang);

    const selectors = [
      'h1', 'h2', 'h3', 'h4', 'p', 'span', 'a', 'li',
      'div.card-meta-tag', 'div.media-caption', 'div.spec-name', 'div.spec-val',
      'div.skill-level', 'div.skill-name', 'div.stat-label',
      'div.related-title', 'div.timeline-card-title', 'div.showreel-slide-caption'
    ].join(', ');

    const nodes = document.querySelectorAll(selectors);

    if (lang === 'en') {
      // Tier 1 & 2: Exact HTML_MAP or TEXT_MAP
      nodes.forEach((el) => {
        if (el.closest('.lang-switch-btn')) return;

        const normHtml = normalize(el.innerHTML);
        if (HTML_MAP[normHtml]) {
          if (!originalHtmlCache.has(el)) {
            originalHtmlCache.set(el, el.innerHTML);
          }
          el.innerHTML = HTML_MAP[normHtml];
          return;
        }

        if (el.children.length === 0) {
          const normText = normalize(el.textContent);
          if (TEXT_MAP[normText]) {
            if (!originalHtmlCache.has(el)) {
              originalHtmlCache.set(el, el.innerHTML);
            }
            el.textContent = TEXT_MAP[normText];
          }
        } else {
          // Mixed element (e.g. <a><svg/>Text</a>): translate only direct text nodes, keep child tags intact
          el.childNodes.forEach((child) => {
            if (child.nodeType !== Node.TEXT_NODE) return;
            const t = normalize(child.nodeValue);
            if (t && TEXT_MAP[t]) {
              if (!originalTextNodeCache.has(child)) {
                originalTextNodeCache.set(child, child.nodeValue);
              }
              child.nodeValue = child.nodeValue.replace(child.nodeValue.trim(), TEXT_MAP[t]);
            }
          });
        }
      });

      // Tier 3: Translate standalone text nodes inside mixed containers (e.g., "Liên hệ:")
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
      let textNode;
      while ((textNode = walker.nextNode())) {
        if (!textNode.parentElement || textNode.parentElement.closest('script, style, .lang-switch-btn')) continue;
        const trimmed = textNode.nodeValue.trim();
        if (TEXT_NODE_PREFIX_MAP[trimmed]) {
          if (!originalTextNodeCache.has(textNode)) {
            originalTextNodeCache.set(textNode, textNode.nodeValue);
          }
          textNode.nodeValue = textNode.nodeValue.replace(trimmed, TEXT_NODE_PREFIX_MAP[trimmed]);
        }
      }

      const h1 = document.querySelector('h1');
      if (h1 && TEXT_MAP[normalize(h1.textContent)]) {
        document.title = `${h1.textContent} | AnhNgocInc`;
      } else if (window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/')) {
        document.title = 'AnhNgocInc — Founder, Research and Development | Media & N-Software';
      }
    } else {
      nodes.forEach((el) => {
        if (originalHtmlCache.has(el)) {
          el.innerHTML = originalHtmlCache.get(el);
        }
      });

      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
      let textNode;
      while ((textNode = walker.nextNode())) {
        if (originalTextNodeCache.has(textNode)) {
          textNode.nodeValue = originalTextNodeCache.get(textNode);
        }
      }
      document.title = originalTitle;
    }
  };

  const initI18n = () => {
    document.querySelectorAll('.lang-switch-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = currentLang === 'vi' ? 'en' : 'vi';
        applyLanguage(nextLang);
      });
    });

    updateSwitcherUI(currentLang);
    if (currentLang === 'en') {
      applyLanguage('en');
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initI18n);
  } else {
    initI18n();
  }
})();
