import bcrypt from 'bcryptjs';

export function seed(db) {
  // --- PROJECTS ---
  const projectCount = db.prepare('SELECT COUNT(*) as count FROM projects').get();
  if (projectCount.count === 0) {
    const insertProject = db.prepare(`
      INSERT INTO projects (title, slug, category, client, location, area, year, description, cover_image, images, featured)
      VALUES (@title, @slug, @category, @client, @location, @area, @year, @description, @cover_image, @images, @featured)
    `);

    const architectureProjects = [
      {
        title: 'Biệt thự Ngọc Tuyên – Đà Nẵng',
        slug: 'biet-thu-ngoc-tuyen-da-nang',
        category: 'architecture',
        client: 'Gia đình ông Nguyễn Văn Tuyên',
        location: 'Ngũ Hành Sơn, Đà Nẵng',
        area: '450m²',
        year: 2023,
        description: 'Công trình biệt thự cao cấp mang đậm triết lý kiến trúc của Ngọc Tuyên – nơi sự tinh tế gặp gỡ bền vững. Thiết kế khai thác tối đa địa hình tự nhiên, kết hợp hệ thống mái dốc truyền thống với vật liệu hiện đại như kính cường lực Low-E và bê tông hoàn thiện mịn. Không gian sống mở, đón ánh sáng và gió tự nhiên, giảm thiểu năng lượng điều hòa. Hồ bơi vô cực tạo điểm nhấn kết nối nội – ngoại thất. Vườn cảnh được thiết kế bởi chuyên gia với cây xanh nhiệt đới bản địa.',
        cover_image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
          'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80',
          'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=1200&q=80'
        ]),
        featured: 1
      },
      {
        title: 'Villa Bình Minh – Hội An',
        slug: 'villa-binh-minh-hoi-an',
        category: 'architecture',
        client: 'Gia đình bà Trần Thị Bình',
        location: 'Cẩm Hà, Hội An, Quảng Nam',
        area: '620m²',
        year: 2023,
        description: 'Villa nghỉ dưỡng phong cách Indochine hiện đại ven hồ nước. Kiến trúc lấy cảm hứng từ nhà cổ Hội An với hệ thống cửa gỗ chạm khắc thủ công, mái ngói âm dương và không gian sân trong. Khu bơi và vườn thiết kế tối ưu hóa tầm nhìn, mang thiên nhiên vào từng góc nhà. Vật liệu bản địa như đá sa thạch Hội An và gỗ lim được sử dụng xuyên suốt, tạo nên bản sắc đặc trưng.',
        cover_image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
          'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=1200&q=80',
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80'
        ]),
        featured: 1
      },
      {
        title: 'Nhà phố Thanh Lịch – Hà Nội',
        slug: 'nha-pho-thanh-lich-ha-noi',
        category: 'architecture',
        client: 'Gia đình ông Lê Minh Quân',
        location: 'Tây Hồ, Hà Nội',
        area: '320m²',
        year: 2022,
        description: 'Nhà phố 5 tầng tại Tây Hồ với thiết kế thanh lịch, tối giản. Mặt tiền kính nhôm hệ hệ thống cửa trượt toàn khung kết hợp tấm đá ốp tạo nhịp điệu thị giác. Giếng trời trung tâm dẫn ánh sáng xuống mọi tầng. Nội thất built-in gỗ óc chó và đá marble trắng tạo không gian sống sang trọng trong lòng phố cổ.',
        cover_image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80',
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80',
          'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
          'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=1200&q=80'
        ]),
        featured: 0
      },
      {
        title: 'Resort Mini – Đà Lạt',
        slug: 'resort-mini-da-lat',
        category: 'architecture',
        client: 'Công ty TNHH Du lịch Cao Nguyên Xanh',
        location: 'Phường 4, Đà Lạt, Lâm Đồng',
        area: '1200m²',
        year: 2023,
        description: 'Khu nghỉ dưỡng mini 8 villa giữa đồi thông Đà Lạt. Từng villa thiết kế theo phong cách nhà kính nhiệt đới, khai thác tầm nhìn đồi núi và ánh sáng tự nhiên tối đa. Kiến trúc tổng thể hòa quyện với thiên nhiên, không làm xáo trộn địa hình gốc. Hệ thống năng lượng mặt trời và xử lý nước tái chế đảm bảo vận hành bền vững.',
        cover_image: 'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=1200&q=80',
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=1200&q=80',
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80',
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80'
        ]),
        featured: 1
      },
      {
        title: 'Biệt thự Ven Biển – Nha Trang',
        slug: 'biet-thu-ven-bien-nha-trang',
        category: 'architecture',
        client: 'Gia đình ông Phạm Hải Nam',
        location: 'Bãi Dài, Cam Ranh, Khánh Hòa',
        area: '780m²',
        year: 2022,
        description: 'Biệt thự 3 tầng ven biển với hồ bơi vô cực và tầm nhìn ra vịnh Cam Ranh. Sử dụng vật liệu chịu mặn đặc biệt – kính cường lực chống UV, nhôm anode hóa hàng hải và đá granite địa phương. Thiết kế khí động học giảm sức gió bão, hệ thống mái che mưa hướng Nam đặc trưng khí hậu miền Trung.',
        cover_image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80',
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80',
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
          'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80'
        ]),
        featured: 0
      },
      {
        title: 'Nhà Vườn Sinh Thái – Bình Dương',
        slug: 'nha-vuon-sinh-thai-binh-duong',
        category: 'architecture',
        client: 'Gia đình ông Trần Hữu Nghĩa',
        location: 'Thuận An, Bình Dương',
        area: '560m²',
        year: 2021,
        description: 'Nhà vườn sinh thái tích hợp nông trại hữu cơ và không gian sống. Thiết kế khai thác địa hình vườn cây ăn trái sẵn có, giữ nguyên hệ thống cây lâu năm. Nhà chính xây dựng trên nền móng cọc để bảo tồn đất tự nhiên. Mái xanh trồng rau sạch và hệ thống thu nước mưa cung cấp 70% nhu cầu nước sinh hoạt.',
        cover_image: 'https://images.unsplash.com/photo-1599619351208-3e6c839d6828?w=1200&q=80',
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1599619351208-3e6c839d6828?w=1200&q=80',
          'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=1200&q=80',
          'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=80'
        ]),
        featured: 0
      },
      {
        title: 'Căn hộ Penthouse – TP.HCM',
        slug: 'can-ho-penthouse-tphcm',
        category: 'architecture',
        client: 'Gia đình bà Nguyễn Thị Hoa',
        location: 'Quận 1, TP. Hồ Chí Minh',
        area: '280m²',
        year: 2023,
        description: 'Penthouse tầng 42 tại tòa nhà cao tầng trung tâm TP.HCM. Thiết kế kiến trúc tối ưu hóa tầm nhìn 270 độ ra sông Sài Gòn và toàn cảnh thành phố. Hành lang kính toàn phần, sân thượng riêng với bể bơi plunge và vườn cảnh quan. Hệ thống smarthome tích hợp toàn bộ thiết bị điện, chiếu sáng và an ninh.',
        cover_image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
          'https://images.unsplash.com/photo-1625602812206-5ec545ca1231?w=1200&q=80'
        ]),
        featured: 0
      },
      {
        title: 'Nhà phố Hiện Đại – Hải Phòng',
        slug: 'nha-pho-hien-dai-hai-phong',
        category: 'architecture',
        client: 'Gia đình ông Vũ Đức Mạnh',
        location: 'Hồng Bàng, Hải Phòng',
        area: '240m²',
        year: 2022,
        description: 'Nhà phố 4 tầng phong cách hiện đại tại trung tâm Hải Phòng. Mặt tiền kết hợp vật liệu đá ốp tự nhiên và tấm panel nhôm sơn tĩnh điện. Tầng trệt thiết kế thương mại linh hoạt, các tầng trên là không gian sống gia đình. Sân thượng tầng 4 có vườn cây và khu BBQ ngoài trời.',
        cover_image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=80',
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=80',
          'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=1200&q=80',
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80'
        ]),
        featured: 0
      },
      {
        title: 'Biệt thự Đồi Thông – Đà Lạt',
        slug: 'biet-thu-doi-thong-da-lat',
        category: 'architecture',
        client: 'Gia đình ông Hoàng Văn Sơn',
        location: 'Phường 2, Đà Lạt, Lâm Đồng',
        area: '900m²',
        year: 2021,
        description: 'Biệt thự châu Âu cổ điển giữa rừng thông Đà Lạt. Kiến trúc lấy cảm hứng từ villa Pháp thế kỷ 19 với mái dốc lớn, ống khói gạch và cửa sổ vòm. Vật liệu đá granite đen địa phương ốp tường ngoài tạo vẻ cổ kính trường tồn. Hệ thống sưởi sàn và lò sưởi gỗ phù hợp khí hậu lạnh cao nguyên.',
        cover_image: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=1200&q=80',
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=1200&q=80',
          'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=1200&q=80',
          'https://images.unsplash.com/photo-1599619351208-3e6c839d6828?w=1200&q=80'
        ]),
        featured: 0
      },
      {
        title: 'Công trình Văn phòng – Đà Nẵng',
        slug: 'cong-trinh-van-phong-da-nang',
        category: 'architecture',
        client: 'Tập đoàn TechVina Group',
        location: 'Hải Châu, Đà Nẵng',
        area: '1500m²',
        year: 2023,
        description: 'Tòa văn phòng 8 tầng tiêu chuẩn LEED Silver tại trung tâm Đà Nẵng. Hệ thống mái xanh và tường đứng phủ cây giảm nhiệt hiệu ứng đảo nhiệt đô thị. Tấm kính 3 lớp cách nhiệt, hệ thống thu hồi nhiệt và điều hòa thông minh tiết kiệm 45% điện năng so với tòa nhà thông thường. Sảnh tầng trệt mở rộng rãi kết nối không gian công cộng.',
        cover_image: 'https://images.unsplash.com/photo-1625602812206-5ec545ca1231?w=1200&q=80',
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1625602812206-5ec545ca1231?w=1200&q=80',
          'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80'
        ]),
        featured: 0
      }
    ];

    const interiorProjects = [
      {
        title: 'Nội thất Căn hộ Cao cấp – TP.HCM',
        slug: 'noi-that-can-ho-cao-cap-tphcm',
        category: 'interior',
        client: 'Anh Nguyễn Minh Khoa',
        location: 'Bình Thạnh, TP. Hồ Chí Minh',
        area: '120m²',
        year: 2023,
        description: 'Căn hộ 3 phòng ngủ phong cách Luxury Minimalism tại Saigon Pearl. Nội thất tối giản nhưng sang trọng với sofa da ý Poltrona Frau, bàn ăn đá marble Calacatta và tủ bếp Arclinea Italy. Hệ thống chiếu sáng Lutron điều khiển thông minh theo kịch bản (sáng, tiệc, phim, ngủ). Màu sắc chủ đạo kem – vàng đồng – gỗ óc chó tạo không gian ấm áp nhưng tinh tế.',
        cover_image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80',
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80',
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=80',
          'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=80',
          'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1200&q=80'
        ]),
        featured: 1
      },
      {
        title: 'Showroom Nội thất Luxury – Hà Nội',
        slug: 'showroom-noi-that-luxury-ha-noi',
        category: 'interior',
        client: 'Công ty CP Nội thất Hoàng Gia',
        location: 'Ba Đình, Hà Nội',
        area: '350m²',
        year: 2023,
        description: 'Showroom trưng bày nội thất cao cấp thiết kế theo concept gallery nghệ thuật. Không gian phân chia linh hoạt bằng vách kính di động và rèm linen trắng. Hệ thống chiếu sáng museum-grade làm nổi bật từng sản phẩm. Sàn microcement xám lạnh tương phản với nội thất gỗ ấm tạo bố cục thị giác ấn tượng.',
        cover_image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=80',
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=80',
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80',
          'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80'
        ]),
        featured: 1
      },
      {
        title: 'Văn phòng Sáng tạo – Đà Nẵng',
        slug: 'van-phong-sang-tao-da-nang',
        category: 'interior',
        client: 'Công ty CP Quảng cáo Sáng Tạo Việt',
        location: 'Sơn Trà, Đà Nẵng',
        area: '200m²',
        year: 2022,
        description: 'Văn phòng sáng tạo cho agency quảng cáo 50 nhân sự. Thiết kế open-space với các khu vực làm việc tập trung, phòng brainstorm và góc thư giãn. Tường bê tông lộ cốt pha, sàn gỗ thô và đèn Edison vintage tạo không khí sáng tạo, tự do. Các trạm làm việc đứng – ngồi linh hoạt hỗ trợ ergonomics nhân viên.',
        cover_image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80',
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80',
          'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=80',
          'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1200&q=80'
        ]),
        featured: 0
      },
      {
        title: 'Nhà hàng Fine Dining – Hội An',
        slug: 'nha-hang-fine-dining-hoi-an',
        category: 'interior',
        client: 'Bà Lê Thị Ngọc Hân',
        location: 'Cẩm Châu, Hội An, Quảng Nam',
        area: '180m²',
        year: 2023,
        description: 'Nhà hàng fine dining phong cách Indochine contemporary ven sông Thu Bồn. Không gian chia thành khu trong nhà (20 khách) và khu ngoài trời ven sông (30 khách). Trang trí bằng đèn lồng Hội An thủ công, vách gỗ chạm khắc hoa văn truyền thống và lụa tơ tằm. Ánh sáng ấm 2700K tạo bầu không khí lãng mạn, thân mật hoàn hảo cho tối fine dining.',
        cover_image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=80',
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=80',
          'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1200&q=80',
          'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1200&q=80'
        ]),
        featured: 1
      },
      {
        title: 'Spa & Wellness Center – Nha Trang',
        slug: 'spa-wellness-center-nha-trang',
        category: 'interior',
        client: 'Công ty CP Sức Khỏe Toàn Diện',
        location: 'Lộc Thọ, Nha Trang, Khánh Hòa',
        area: '250m²',
        year: 2022,
        description: 'Spa cao cấp phong cách Zen Á Đông, không gian thanh tịnh mang lại trải nghiệm thư giãn toàn diện. Đá tự nhiên, tre trúc và gỗ teak Việt Nam là ba vật liệu chủ đạo. Hệ thống âm thanh thiên nhiên và hương liệu tinh dầu sả – bạch đàn – hoa nhài. Phòng trị liệu tối hóa ánh sáng với đèn Himalayan salt lamp tạo môi trường healing hoàn hảo.',
        cover_image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1200&q=80',
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1200&q=80',
          'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80',
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=80'
        ]),
        featured: 0
      },
      {
        title: 'Khách sạn Boutique – Đà Lạt',
        slug: 'khach-san-boutique-da-lat',
        category: 'interior',
        client: 'Công ty Du lịch Cao Nguyên Mộng Mơ',
        location: 'Phường 10, Đà Lạt, Lâm Đồng',
        area: '1800m²',
        year: 2022,
        description: 'Khách sạn boutique 25 phòng phong cách Colonial Chic, thương hiệu riêng của Đà Lạt. Từng phòng là một câu chuyện khác nhau – từ phòng hoa hồng đến phòng thông, từ phòng vintage đến phòng boho. Khu vực sảnh và nhà hàng thiết kế theo concept "cà phê vườn Đà Lạt" với cây xanh, gạch thẻ và nội thất gỗ vintage.',
        cover_image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1200&q=80',
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1200&q=80',
          'https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?w=1200&q=80',
          'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=80'
        ]),
        featured: 0
      },
      {
        title: 'Penthouse Hiện Đại – Hà Nội',
        slug: 'penthouse-hien-dai-ha-noi',
        category: 'interior',
        client: 'Anh Đinh Văn Trường',
        location: 'Cầu Giấy, Hà Nội',
        area: '340m²',
        year: 2023,
        description: 'Penthouse tầng 38 tại Hà Nội với thiết kế hiện đại sang trọng. Không gian mở kết nối phòng khách, bếp và ăn trong một flow liên tục. Hệ thống đèn Vibia Espanha đặt hàng riêng, bàn ăn đá onyx backlit và kệ rượu wine cellar kính tạo ba điểm nhấn đặc biệt. Sàn gỗ sồi trắng Boen 189mm gia tăng cảm giác rộng rãi.',
        cover_image: 'https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?w=1200&q=80',
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?w=1200&q=80',
          'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1200&q=80',
          'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80'
        ]),
        featured: 0
      },
      {
        title: 'Villa Interior – Phú Quốc',
        slug: 'villa-interior-phu-quoc',
        category: 'interior',
        client: 'Gia đình ông Phùng Mạnh Hùng',
        location: 'Dương Tơ, Phú Quốc, Kiên Giang',
        area: '420m²',
        year: 2023,
        description: 'Nội thất villa nghỉ dưỡng tại Phú Quốc lấy cảm hứng từ vẻ đẹp biển đảo nhiệt đới. Màu sắc xanh biển – trắng ngọc trai – vàng cát chủ đạo. Nội thất mây tre cao cấp Mekong Décor kết hợp vải linen tự nhiên. Hệ thống cửa trượt gỗ – kính toàn phần hòa tan ranh giới trong – ngoài nhà. Bể bơi và khu thư giãn ngoài trời thiết kế cảnh quan nhiệt đới.',
        cover_image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1200&q=80',
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1200&q=80',
          'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80',
          'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80'
        ]),
        featured: 0
      },
      {
        title: 'Café Minimalist – Đà Nẵng',
        slug: 'cafe-minimalist-da-nang',
        category: 'interior',
        client: 'Chị Trần Thị Hương Lan',
        location: 'Ngũ Hành Sơn, Đà Nẵng',
        area: '80m²',
        year: 2022,
        description: 'Không gian cà phê tối giản với triết lý "less is more". Tường xi măng trần sơn trắng, sàn bê tông đánh bóng và đồ gỗ thô. Chiếu sáng tự nhiên tối đa qua hệ thống cửa sổ lớn hướng Đông và khoảng sân trong có cây xanh. Chỉ 8 bộ bàn ghế thủ công từ gỗ thông tái chế. Không gian này đã trở thành điểm check-in nổi tiếng Đà Nẵng.',
        cover_image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80',
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80',
          'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&q=80',
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80'
        ]),
        featured: 0
      },
      {
        title: 'Studio Chụp Ảnh – TP.HCM',
        slug: 'studio-chup-anh-tphcm',
        category: 'interior',
        client: 'Anh Nguyễn Hoàng Lâm',
        location: 'Quận 3, TP. Hồ Chí Minh',
        area: '150m²',
        year: 2021,
        description: 'Studio nhiếp ảnh chuyên nghiệp kết hợp showroom và nơi làm việc sáng tạo. Không gian linh hoạt thay đổi backdrop với hệ thống ray treo màn chuyên dụng. Phòng thay đồ, phòng chờ khách và zone xử lý hậu kỳ được bố trí hiệu quả trong diện tích khiêm tốn. Tông màu đen – trắng – gỗ teak là bảng màu chủ đạo, trung lập và chuyên nghiệp.',
        cover_image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&q=80',
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&q=80',
          'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80',
          'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1200&q=80'
        ]),
        featured: 0
      }
    ];

    const insertMany = db.transaction((projects) => {
      for (const project of projects) {
        insertProject.run(project);
      }
    });
    insertMany([...architectureProjects, ...interiorProjects]);
    console.log('✓ Seeded 20 projects');
  }

  // --- NEWS ---
  const newsCount = db.prepare('SELECT COUNT(*) as count FROM news').get();
  if (newsCount.count === 0) {
    const insertNews = db.prepare(`
      INSERT INTO news (title, slug, excerpt, content, cover_image, category, published_at)
      VALUES (@title, @slug, @excerpt, @content, @cover_image, @category, @published_at)
    `);

    const newsItems = [
      {
        title: 'Xu hướng kiến trúc 2024: Bền vững và Hiện đại',
        slug: 'xu-huong-kien-truc-2024-ben-vung-hien-dai',
        excerpt: 'Năm 2024 đánh dấu sự chuyển mình mạnh mẽ của kiến trúc Việt Nam với làn sóng công trình xanh, bền vững kết hợp thẩm mỹ đương đại – xu hướng đang định hình lại bộ mặt đô thị.',
        content: `## Kiến trúc bền vững: Không còn là lựa chọn, mà là tất yếu

Năm 2024, kiến trúc bền vững (sustainable architecture) đã vượt ra ngoài phạm vi của những dự án thử nghiệm để trở thành tiêu chuẩn mới của ngành xây dựng tại Việt Nam. Áp lực từ biến đổi khí hậu, chi phí năng lượng tăng cao và ý thức môi trường của thế hệ trẻ đang thúc đẩy cả chủ đầu tư lẫn kiến trúc sư hướng tới những giải pháp xanh hơn.

### 1. Công trình LEED và EDGE ngày càng phổ biến

Các tiêu chuẩn chứng nhận công trình xanh quốc tế như LEED (Mỹ) và EDGE (IFC) đang được nhiều chủ đầu tư Việt Nam nhắm tới. Không chỉ vì lý do môi trường, công trình đạt chứng nhận xanh còn có giá trị thương mại cao hơn 10-15% và chi phí vận hành thấp hơn đáng kể.

### 2. Kiến trúc nhiệt đới thích ứng

Thay vì áp đặt phong cách nước ngoài vào khí hậu Việt Nam, các kiến trúc sư đang quay lại nghiên cứu kiến trúc dân gian bản địa – nhà sàn, nhà mái dốc lớn, giếng trời – và tái diễn giải chúng theo ngôn ngữ đương đại.

### 3. Vật liệu tái chế và địa phương

Bê tông geopolymer, gạch đất nung không nung, gỗ FSC có chứng nhận và đá địa phương đang thay thế dần các vật liệu nhập khẩu. Xu hướng này không chỉ giảm lượng carbon mà còn tạo ra bản sắc địa phương rõ rệt.

### 4. Tích hợp thiên nhiên vào kiến trúc

Mái xanh, tường cây, vườn thẳng đứng và mặt nước không còn là điểm nhấn trang trí mà trở thành giải pháp kỹ thuật giảm nhiệt, lọc không khí và quản lý nước mưa hiệu quả.

Tại Ngọc Tuyên, chúng tôi đã áp dụng triết lý kiến trúc bền vững từ những ngày đầu thành lập. Mỗi công trình đều được thiết kế với mục tiêu tối thiểu hóa tác động môi trường trong khi tối đa hóa chất lượng cuộc sống của người dùng.`,
        cover_image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80',
        category: 'architecture',
        published_at: '2024-01-15'
      },
      {
        title: 'Nghệ thuật phối màu trong nội thất cao cấp',
        slug: 'nghe-thuat-phoi-mau-trong-noi-that-cao-cap',
        excerpt: 'Màu sắc là ngôn ngữ cảm xúc mạnh mẽ nhất trong thiết kế nội thất. Hiểu và sử dụng đúng màu sắc sẽ biến không gian bình thường thành một tác phẩm nghệ thuật sống.',
        content: `## Màu sắc: Linh hồn của không gian nội thất

Trong thế giới thiết kế nội thất cao cấp, màu sắc không đơn thuần là thẩm mỹ – đó là công cụ tâm lý học không gian. Một palette màu được chọn lựa kỹ lưỡng có thể thay đổi hoàn toàn cảm nhận về kích thước, nhiệt độ và cảm xúc của một không gian.

### Nguyên tắc 60-30-10 vàng trong phối màu

Đây là quy tắc nền tảng mà mọi nhà thiết kế nội thất đều thuộc lòng:
- **60%** màu chủ đạo: thường là màu trung tính cho tường, sàn, trần
- **30%** màu phụ: nội thất lớn như sofa, tủ, rèm cửa
- **10%** màu accent: gối tựa, tranh nghệ thuật, đèn trang trí

### Tâm lý học màu sắc trong không gian sống

**Màu trắng và trung tính**: Mở rộng không gian, tạo cảm giác sạch sẽ và tinh tế. Lý tưởng cho nhà nhỏ hoặc những không gian muốn tạo canvas trung lập để tô điểm bằng nội thất.

**Màu đất (Earthy tones)**: Mocha, terracotta, sage green đang là xu hướng 2024-2025. Những màu này tạo cảm giác ấm áp, kết nối với thiên nhiên và không bao giờ lỗi thời.

**Màu xanh dương và lam**: Trấn an, mát mẻ và sang trọng khi dùng đúng tone. Navy và teal là lựa chọn an toàn cho không gian cao cấp.

**Màu vàng và vàng đồng**: Không phải là màu tường mà là màu của ánh sáng, phụ kiện và chi tiết kim loại. Vàng đồng (brass) đang thay thế chrome và nickel trong nội thất luxury.

### Xu hướng palette màu 2025

Pantone Color of the Year 2025 là **Mocha Mousse** – một nâu ấm, sang trọng và bền thời gian. Dự báo palette màu sẽ xoay quanh các tông warm neutral: kem sữa, nâu cà phê sữa, cam đất nung và xanh rêu mờ.

Tại studio, chúng tôi luôn tư vấn palette màu cá nhân hóa cho từng gia chủ, dựa trên lối sống, sở thích và đặc điểm không gian của từng dự án.`,
        cover_image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
        category: 'interior',
        published_at: '2024-02-20'
      },
      {
        title: 'Biệt thự Ngọc Tuyên: Hành trình từ ý tưởng đến thực tế',
        slug: 'biet-thu-ngoc-tuyen-hanh-trinh-y-tuong-den-thuc-te',
        excerpt: 'Câu chuyện đằng sau dự án biệt thự flagship của Ngọc Tuyên tại Đà Nẵng – từ những phác thảo đầu tiên đến ngày khánh thành, với tất cả thách thức và giải pháp sáng tạo.',
        content: `## Câu chuyện Biệt thự Ngọc Tuyên

Dự án Biệt thự Ngọc Tuyên tại Ngũ Hành Sơn, Đà Nẵng không chỉ là một công trình kiến trúc – đây là tuyên ngôn thiết kế của studio, là tổng hòa của triết lý "Tinh tế – Sang trọng – Bền vững" mà chúng tôi đã theo đuổi suốt 15 năm.

### Khởi đầu: Khi đất đai lên tiếng

Lô đất 600m² tại Ngũ Hành Sơn có địa hình đặc biệt – phần trước bằng phẳng, phần sau thoai thoải xuống kênh nhỏ. Thay vì san lấp đơn thuần, chúng tôi quyết định biến địa hình thành tài nguyên thiết kế.

### Quá trình thiết kế: 4 tháng của những bản phác thảo

**Tháng 1**: Nghiên cứu địa hình, hướng gió, quỹ đạo mặt trời và tầm nhìn. Phỏng vấn sâu gia chủ về lối sống, thói quen và kỳ vọng.

**Tháng 2**: 3 phương án thiết kế được đề xuất với triết lý khác nhau. Gia chủ lựa chọn phương án "Mở – Kết nối" với không gian sống hướng vườn.

**Tháng 3**: Phát triển chi tiết bản vẽ kỹ thuật, mô hình 3D real-time và bảng vật liệu. Không gian master bedroom và phòng khách được điều chỉnh 5 lần cho đến khi hoàn hảo.

**Tháng 4**: Hoàn thiện hồ sơ thi công, bảng màu, và kế hoạch chiếu sáng chi tiết.

### Thi công: 14 tháng của sự tỉ mỉ

Đội ngũ 45 người gồm kỹ sư, thợ lành nghề và giám sát chuyên dụng. Điểm thách thức lớn nhất là hệ thống bể bơi vô cực tràn xuống kênh phía sau – đòi hỏi kỹ thuật thủy lực đặc biệt và chống thấm cao cấp.

### Kết quả: Một ngôi nhà thở

Ngôi biệt thự hoàn thành tháng 9/2023 đã được Tạp chí Architecture Vietnam vinh danh là "Công trình xuất sắc năm 2023". Nhưng phần thưởng thực sự nhất với chúng tôi là khi gia chủ nói: "Đây là ngôi nhà tôi mơ cả đời".`,
        cover_image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
        category: 'architecture',
        published_at: '2024-03-10'
      },
      {
        title: '5 nguyên tắc thiết kế không gian sống lý tưởng',
        slug: '5-nguyen-tac-thiet-ke-khong-gian-song-ly-tuong',
        excerpt: 'Sau 15 năm thiết kế hàng trăm công trình, chúng tôi đúc kết 5 nguyên tắc bất biến tạo nên không gian sống đích thực lý tưởng – vượt qua xu hướng và thời gian.',
        content: `## 5 Nguyên tắc Thiết kế Không gian Sống

Sau 15 năm thiết kế và hoàn thiện hàng trăm dự án kiến trúc và nội thất, đội ngũ Ngọc Tuyên đã đúc rút được 5 nguyên tắc cốt lõi tạo nên không gian sống lý tưởng. Những nguyên tắc này không phụ thuộc vào phong cách hay xu hướng, mà là nền tảng vĩnh cửu của thiết kế tốt.

### Nguyên tắc 1: Ánh sáng tự nhiên là ưu tiên số một

Không có vật liệu hay nội thất nào đắt tiền có thể bù đắp cho sự thiếu hụt ánh sáng tự nhiên. Trong mỗi dự án, chúng tôi luôn bắt đầu bằng việc phân tích quỹ đạo mặt trời, hướng gió và địa hình để tối ưu hóa ánh sáng và thông gió tự nhiên.

**Giải pháp**: Cửa sổ lớn hướng Đông và Nam, giếng trời trung tâm, hành lang kính và bề mặt phản chiếu ánh sáng có chủ đích.

### Nguyên tắc 2: Công năng trước, thẩm mỹ sau

Một không gian đẹp mà không tiện dụng là thất bại thiết kế. Chúng tôi luôn bắt đầu bằng câu hỏi "Bạn sống như thế nào?" trước khi hỏi "Bạn muốn nhà trông như thế nào?".

**Giải pháp**: Phỏng vấn sâu gia chủ về thói quen sinh hoạt, lưu lượng di chuyển trong nhà và các không gian ưu tiên.

### Nguyên tắc 3: Kết nối trong – ngoài

Ranh giới giữa không gian trong nhà và ngoài vườn nên được làm mờ tối đa. Sân trong, hành lang ngoài trời và cửa trượt toàn phần là những công cụ kết nối hiệu quả.

### Nguyên tắc 4: Ít nhưng chất

Mỗi yếu tố thiết kế – từ vật liệu đến nội thất đến chi tiết trang trí – đều phải có lý do tồn tại và đóng góp vào tổng thể. Sự phức tạp không cần thiết là kẻ thù của thiết kế tốt.

### Nguyên tắc 5: Thiết kế cho tương lai

Ngôi nhà của bạn hôm nay cần phục vụ bạn trong 20-30 năm tới. Hãy nghĩ đến sự linh hoạt trong sử dụng, khả năng nâng cấp và thích ứng với sự thay đổi của gia đình theo thời gian.`,
        cover_image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80',
        category: 'interior',
        published_at: '2024-04-05'
      },
      {
        title: 'Vật liệu xây dựng cao cấp: Xu hướng 2024',
        slug: 'vat-lieu-xay-dung-cao-cap-xu-huong-2024',
        excerpt: 'Khám phá những vật liệu xây dựng và hoàn thiện đang định hình công trình cao cấp năm 2024 – từ bê tông kiến trúc đến đá thiên nhiên và kim loại cao cấp.',
        content: `## Vật liệu Xây dựng Cao cấp 2024

Thị trường vật liệu xây dựng cao cấp tại Việt Nam năm 2024 chứng kiến sự bùng nổ của nhiều xu hướng mới, phản ánh sự trưởng thành của thị hiếu người tiêu dùng và sự phát triển của kỹ thuật thi công.

### 1. Bê tông Kiến trúc (Architectural Concrete)

Bê tông không còn chỉ là vật liệu kết cấu ẩn sau lớp sơn hay ốp lát. Bê tông kiến trúc với bề mặt mịn hoặc có vân kết cấu, được đúc cẩn thận trong ván khuôn đặc biệt, đang trở thành vật liệu hoàn thiện cao cấp cho tường, sàn và nội thất.

### 2. Đá Tự nhiên Cao cấp

Đá marble Calacatta và Statuario từ Italy, đá onyx backlit và đá quartzite Brazil đang được ưa chuộng. Xu hướng 2024 là sử dụng những tấm đá khổ lớn (1.2 x 2.4m) để tối thiểu hóa mạch nối, tạo bề mặt liên tục và ấn tượng.

### 3. Gỗ Kỹ thuật Cao cấp

Gỗ kỹ thuật (engineered wood) với lõi HDF và lớp veneer gỗ thật dày đang thay thế gỗ tự nhiên thuần túy trong nhiều ứng dụng nội thất. Ổn định hơn, thân thiện môi trường hơn và có thể sản xuất với kích thước khổ lớn không giới hạn.

### 4. Kim loại Cao cấp: Brass và Bronze

Đồng thau (brass) và đồng cổ (bronze) với hoàn thiện brushed hoặc antique đang thay thế chrome bóng trong các chi tiết nội thất. Tay nắm cửa, vòi nước, thanh treo đèn và phụ kiện bếp bằng brass tạo điểm nhấn ấm áp và sang trọng.

### 5. Kính Thông minh và Đặc biệt

Kính Low-E cách nhiệt, kính smart glass (có thể chuyển từ trong sang mờ), kính laminé có màu và kính có in hoa văn đang mở ra vô số khả năng thiết kế mới cho cả kiến trúc và nội thất.

### Lưu ý khi chọn vật liệu cao cấp

Vật liệu cao cấp chỉ thực sự phát huy giá trị khi được thi công bởi người thợ lành nghề và được bảo dưỡng đúng cách. Đừng tiết kiệm chi phí thi công khi đã đầu tư vào vật liệu tốt.`,
        cover_image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80',
        category: 'architecture',
        published_at: '2024-05-18'
      },
      {
        title: 'Thiết kế nội thất văn phòng hiện đại',
        slug: 'thiet-ke-noi-that-van-phong-hien-dai',
        excerpt: 'Không gian làm việc ảnh hưởng trực tiếp đến năng suất, sức sáng tạo và hạnh phúc của nhân viên. Thiết kế văn phòng hiện đại cần cân bằng giữa công năng, thẩm mỹ và sức khỏe.',
        content: `## Thiết kế Văn phòng Hiện đại: Nơi Con người là Trung tâm

Sau đại dịch Covid-19, quan niệm về văn phòng đã thay đổi hoàn toàn. Không gian làm việc không còn chỉ là nơi đặt bàn ghế máy tính – đây phải là nơi nuôi dưỡng sáng tạo, tạo điều kiện kết nối và mang lại hạnh phúc cho người làm việc.

### Activity-Based Working (ABW) – Làm việc theo hoạt động

Thay vì một bàn làm việc cố định cho mỗi người, văn phòng hiện đại cung cấp đa dạng không gian cho đa dạng hoạt động:
- **Focus zones**: Khu vực yên tĩnh cho công việc tập trung sâu
- **Collaboration zones**: Không gian mở cho teamwork và brainstorm
- **Social zones**: Bếp, lounge và khu thư giãn kết nối phi chính thức
- **Private zones**: Phòng điện thoại (phone booth) cho cuộc gọi riêng tư

### Biophilic Design trong văn phòng

Nghiên cứu của Đại học Exeter (Anh) cho thấy cây xanh trong văn phòng tăng năng suất 15% và giảm stress 37%. Xu hướng 2024 là tích hợp thiên nhiên vào văn phòng một cách có hệ thống: tường cây sống, khu vực nghỉ ngơi trong vườn nội thất và ánh sáng tự nhiên tối đa.

### Ergonomics và Sức khỏe nhân viên

Bàn làm việc đứng – ngồi điều chỉnh chiều cao, ghế ergonomic chứng nhận y tế, màn hình chống lóa và ánh sáng điều chỉnh theo nhiệt độ màu (circadian lighting) đang trở thành tiêu chuẩn mới cho văn phòng chăm sóc nhân viên.

### Công nghệ tích hợp tàng hình

WiFi 6, hệ thống hội nghị video một chạm, cảm biến chiếu sáng và điều hòa tự động, cổng sạc không dây ẩn trong bàn – tất cả công nghệ cần được tích hợp tinh tế, không làm nhiễu loạn thẩm mỹ không gian.

### Xu hướng Màu sắc văn phòng 2024

Tạm biệt văn phòng all-white lạnh lùng. Xu hướng 2024 là màu xanh lá và xanh dương calming tạo sự tập trung, màu vàng và cam ấm áp ở khu social để kích thích năng lượng và sáng tạo.`,
        cover_image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
        category: 'interior',
        published_at: '2024-06-22'
      }
    ];

    const insertMany = db.transaction((items) => {
      for (const item of items) {
        insertNews.run(item);
      }
    });
    insertMany(newsItems);
    console.log('✓ Seeded 6 news articles');
  }

  // --- TESTIMONIALS ---
  const testimonialCount = db.prepare('SELECT COUNT(*) as count FROM testimonials').get();
  if (testimonialCount.count === 0) {
    const insertTestimonial = db.prepare(`
      INSERT INTO testimonials (name, role, content, avatar, rating)
      VALUES (@name, @role, @content, @avatar, @rating)
    `);

    const testimonials = [
      {
        name: 'Nguyễn Văn Tuyên',
        role: 'Chủ biệt thự Ngọc Tuyên – Đà Nẵng',
        content: 'Ngọc Tuyên đã hiểu rõ từng mong muốn của gia đình tôi và biến chúng thành hiện thực vượt xa kỳ vọng. Từ bản phác thảo đầu tiên đến khi bàn giao, đội ngũ luôn chuyên nghiệp, minh bạch và tận tâm. Biệt thự của chúng tôi giờ là niềm tự hào của cả gia đình.',
        avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
        rating: 5
      },
      {
        name: 'Trần Thị Bình',
        role: 'Chủ Villa Bình Minh – Hội An',
        content: 'Tôi đặc biệt ấn tượng với sự am hiểu kiến trúc địa phương của studio. Họ đã tạo ra một villa mang hồn cốt Hội An nhưng hoàn toàn hiện đại và tiện nghi. Khách lưu trú luôn trầm trồ khi bước vào, và công suất phòng của chúng tôi tăng gấp đôi sau khi hoàn thiện.',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
        rating: 5
      },
      {
        name: 'Lê Thị Ngọc Hân',
        role: 'Chủ nhà hàng Fine Dining – Hội An',
        content: 'Không gian nhà hàng do Ngọc Tuyên thiết kế đã trở thành "điểm check-in" nổi tiếng nhất Hội An. Mỗi góc là một bức ảnh, mỗi chi tiết là câu chuyện. Doanh thu tăng 60% sau khi khai trương. Đây là khoản đầu tư sinh lời nhất tôi từng thực hiện.',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
        rating: 5
      },
      {
        name: 'Phùng Mạnh Hùng',
        role: 'Chủ Villa – Phú Quốc',
        content: 'Tôi đã làm việc với nhiều studio thiết kế quốc tế, nhưng Ngọc Tuyên cho tôi trải nghiệm hoàn toàn khác biệt. Họ không chỉ thiết kế không gian, họ hiểu lối sống của bạn và tạo ra môi trường sống hoàn hảo cho lối sống đó. Villa Phú Quốc của tôi là bằng chứng.',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
        rating: 5
      },
      {
        name: 'Nguyễn Minh Khoa',
        role: 'Chủ căn hộ Cao cấp – TP.HCM',
        content: 'Từ một căn hộ 120m² bình thường, Ngọc Tuyên đã tạo ra không gian sống sang trọng tương đương khách sạn 5 sao. Chi tiết nào cũng được chăm chút, từ đường chỉ của ốp tường đến góc nghiêng của ánh đèn. Tôi cảm thấy mình sống trong một tác phẩm nghệ thuật.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
        rating: 5
      }
    ];

    const insertMany = db.transaction((items) => {
      for (const item of items) {
        insertTestimonial.run(item);
      }
    });
    insertMany(testimonials);
    console.log('✓ Seeded 5 testimonials');
  }

  // --- FAQS ---
  const faqCount = db.prepare('SELECT COUNT(*) as count FROM faqs').get();
  if (faqCount.count === 0) {
    const insertFaq = db.prepare(`
      INSERT INTO faqs (question, answer, order_num)
      VALUES (@question, @answer, @order_num)
    `);

    const faqs = [
      {
        question: 'Chi phí thiết kế kiến trúc và nội thất tại Ngọc Tuyên là bao nhiêu?',
        answer: 'Chi phí thiết kế phụ thuộc vào quy mô dự án, độ phức tạp và gói dịch vụ bạn lựa chọn. Phí thiết kế kiến trúc thường từ 2-5% tổng giá trị công trình; phí thiết kế nội thất từ 3-8%. Chúng tôi luôn báo giá minh bạch và không phát sinh chi phí ẩn. Liên hệ để được tư vấn và nhận báo giá chi tiết miễn phí.',
        order_num: 1
      },
      {
        question: 'Ngọc Tuyên có nhận dự án ngoài Đà Nẵng không?',
        answer: 'Có, chúng tôi nhận dự án trên toàn quốc và cả nước ngoài. Hiện tại chúng tôi đã hoàn thành dự án tại Hà Nội, TP.HCM, Hội An, Nha Trang, Đà Lạt, Phú Quốc và nhiều tỉnh thành khác. Đối với dự án xa, chúng tôi sắp xếp lịch họp trực tuyến thường xuyên và đến giám sát tại các giai đoạn quan trọng.',
        order_num: 2
      },
      {
        question: 'Thời gian từ khi ký hợp đồng đến khi hoàn thành thiết kế là bao lâu?',
        answer: 'Thời gian thiết kế phụ thuộc vào quy mô dự án. Thiết kế nội thất căn hộ (80-150m²) thường mất 6-8 tuần. Thiết kế kiến trúc biệt thự (300-600m²) mất 3-4 tháng. Thiết kế công trình lớn (resort, văn phòng) có thể từ 4-6 tháng. Chúng tôi cung cấp timeline chi tiết ngay khi ký hợp đồng và cam kết đúng tiến độ.',
        order_num: 3
      },
      {
        question: 'Ngọc Tuyên có cung cấp dịch vụ giám sát thi công không?',
        answer: 'Có. Ngoài dịch vụ thiết kế thuần túy, chúng tôi còn cung cấp dịch vụ giám sát thi công toàn phần (Full Project Management) – đảm bảo công trình được xây dựng đúng bản vẽ và đúng chất lượng vật liệu đã chọn. Dịch vụ này đặc biệt được khuyến nghị cho dự án có tổng đầu tư từ 3 tỷ đồng trở lên.',
        order_num: 4
      },
      {
        question: 'Quy trình làm việc của Ngọc Tuyên như thế nào?',
        answer: 'Quy trình của chúng tôi gồm 6 bước: (1) Tư vấn ban đầu và khảo sát công trình miễn phí; (2) Đề xuất phương án và báo giá; (3) Ký hợp đồng và khởi động dự án; (4) Phát triển thiết kế qua các vòng góp ý; (5) Hoàn thiện hồ sơ thi công; (6) Hỗ trợ triển khai và bàn giao. Mỗi bước đều có sản phẩm bàn giao rõ ràng và lịch họp định kỳ với khách hàng.',
        order_num: 5
      },
      {
        question: 'Ngọc Tuyên có cam kết bảo hành sau khi bàn giao không?',
        answer: 'Có. Chúng tôi cung cấp bảo hành thiết kế 12 tháng sau bàn giao, bao gồm hỗ trợ kỹ thuật, điều chỉnh nhỏ theo phản hồi thực tế sử dụng và tư vấn bảo trì định kỳ. Đối với dự án có gói giám sát thi công, bảo hành công trình lên đến 24 tháng.',
        order_num: 6
      },
      {
        question: 'Tôi cần chuẩn bị gì trước buổi tư vấn đầu tiên?',
        answer: 'Bạn không cần chuẩn bị quá nhiều. Chỉ cần có: (1) Thông tin cơ bản về dự án (diện tích, địa điểm, mục đích sử dụng); (2) Ngân sách dự kiến (tổng đầu tư); (3) Những hình ảnh tham khảo phong cách bạn yêu thích (từ Pinterest, Instagram...); (4) Lịch sống và thói quen sinh hoạt của gia đình. Phần còn lại, hãy để chúng tôi dẫn dắt.',
        order_num: 7
      },
      {
        question: 'Ngọc Tuyên có thiết kế theo phong cách cụ thể mà khách hàng yêu cầu không?',
        answer: 'Tuyệt đối có. Chúng tôi không áp đặt phong cách của studio lên khách hàng. Từ Minimalism, Tropical Modern, Indochine, Địa Trung Hải, Japandi, Luxury Contemporary đến bất kỳ phong cách nào bạn yêu thích – chúng tôi đều có thể thực hiện. Điều quan trọng nhất là không gian phải phản ánh cá tính và phù hợp với lối sống của bạn.',
        order_num: 8
      }
    ];

    const insertMany = db.transaction((items) => {
      for (const item of items) {
        insertFaq.run(item);
      }
    });
    insertMany(faqs);
    console.log('✓ Seeded 8 FAQs');
  }

  // --- ADMIN USER ---
  const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get();
  if (userCount.count === 0) {
    const hash = bcrypt.hashSync('admin123', 10);
    db.prepare('INSERT INTO users (email, password, role) VALUES (?, ?, ?)').run('admin@hoangkim.vn', hash, 'admin');
    console.log('✓ Seeded admin user: admin@hoangkim.vn / admin123');
  }

  console.log('✓ Database seed complete');
}
