(function (g) {
  const THEM = ['Ngô Sĩ Liên'];
  const DS = "Academy Road|Ái Mộ|An Dương|An Dương Vương|An Hoà|An Khang|An Khánh|An Thắng|An Thọ|An Thượng|An Thượng - Đông La|An Trạch|An Trai|An Trường|An Viên|An Vượng|An Xá|Anh Dũng|Ánh Dương|Anh Đào|Ao Sào|Ao Sen|Atlas Street|Âu Cơ|Âu Lạc|Ấu Triệu|Bà Huyện Thanh Quan|Ba La|Bà Triệu|Bac Hung Hai River Trail|Bạch Đằng|Bạch Mai|Bạch Thái Bưởi|Bạch Thành Phong|Ban Tím|Ban Trắng|Bảo Đà|Báo Khánh|Bảo Linh|Bát Đàn|Bát Khối|Bát Phúc|Bát Sứ|Bát Tràng|Bắc Hồng|Bắc Hồng Ngang|Bắc Hưng Hải|Bắc Lai Xá|Bắc Lãm|Bắc Linh Đàm|Bắc Sơn|Bắc Yên Lũng|Bằng B|Bằng Lăng|Bằng Liệt|Bế Văn Đàn|Bến Chằm|Bến Phà|Bệnh viện Thận Hà Nội|Bích Câu|Biên Giang|Biển Hồ|Bính Hạ|Bình Minh|Bình Sơn|Bồ Đề|Bồ Kết|Bờ Đầm|Bờ Sông|Bờ Sông Sét|Bờ tây sông Nhuệ|Bùi Bằng Đoàn|Bùi Huy Bích|Bùi Huy Đáp|Bùi Ngọc Dương|Bùi Quốc Khái|Bùi Thị Xuân|Bùi Thiện Ngộ|Bùi Trang Chước|Bùi Xuân Phái|Bùi Xương Trạch|Bưởi|Cảm Hội|Cao Bá Quát|Cao Đạt|Cao Thắng|Cao Xuân Huy|Cát Linh|Cây Gạo Ba Đê|Cây Trà|Central|Central Park|Chả Cá|Chân Cầm|Châu Đài|Châu Long|Châu Văn Liêm|Chế Lan Viên|Chiến Thắng|Chính Kinh|Chính Trung|Chợ|Chợ Ẩm Thực Ngọc Lâm|Chợ Gạo|Chợ Gốm|Chợ Khâm Thiên|Chợ Phùng Khoang|Chu Huy Mân|Chu Mạnh Trinh|Chu Văn An|Chùa Bộc|Chùa Bụt Mọc|Chùa Hà|Chùa Láng|Chùa Một Cột|Chùa Quỳnh|Chùa Tổng|Chùa Trầm|Chùa Võ|Chùa Vua|Chúc Sơn|Chử Đồng Tử|Chương Dương Độ|Chương Đức|Coconut Lane|Cổ Bản - Nhân Sơn|Cổ Bi|Cổ Điển|Cổ Điển Nam|Cổ Linh|Cổ Loa|Cổ Mai|Cổ Nhuế|Cổ Tân|Cống Đá|Cộng Hòa|Cống Liên Mạc|Công viên Văn Phú|Cù Chính Lan|Cụm công nghiệp Trường An|Cự Khối|Cự Lộc|Cửa Bắc|Cửa Đông|Cửa Nam|Cửa Quán|Cương Kiên|Cương Ngô|Cựu Chiến Binh|Cửu Việt|Dã Hương|Dã Tượng|Di Ái|Di Trạch|Dịch Vọng|Dịch Vọng Hậu|Do Nha|Doãn Kế Thiện|Doãn Khuê|Dream Town|Dục Tú|Duy Tân|Duyên Hà - Vạn Phúc|Dương Bá Trạc|Dương Đình Nghệ|Dương Đình Nghệ kéo dài|Dương Hà|Dương Khuê|Dương Lâm|Dương Nội|Dương Quảng Hàm|Dương Văn An|Dương Văn Bé|Đ nội bộ Sky Oasis|Đa Sỹ|Đa Tốn|Đa Vạn|Đại An|Đại Cát|Đại Cồ Việt|Đại Dương|Đại Đồng|Đại Hưng|Đại Khang|Đại Kim|Đại La|Đại Linh|Đại Mỗ|Đại Tây Dương|Đại Thanh|Đại Từ|Đại Việt|Đại Yên|Đạm Phương|Đàm Quang Trung|Đan Hoài|Đan Khê|Đào Duy Anh|Đào Duy Từ|Đào Đình Luyện|Đào Hinh|Đào Tấn|Đào Thế Tuấn|Đào Trực|Đào Văn Tập|Đào Văn Tập kéo dài|Đào Xuyên|Đăm|Đặng Công Chất|Đặng Dung|Đặng Phúc Thông|Đặng Tất|Đặng Thai Mai|Đặng Thái Thân|Đặng Thùy Trâm|Đặng Tiến Đông|Đặng Trần Côn|Đặng Trần Đức|Đặng Văn Ngữ|Đặng Vũ Hỷ|Đặng Xuân Bảng|Đầm Dọc Ngang|Đầm Trấu|Đê La Thành|Đê Tô Hoàng|Đê Trần Khát Chân|Đền Lừ|Đền Vẽ|Điện Biên Phủ|Đình Bắc Lãm|Định Công|Định Công Hạ|Định Công Thượng|Đinh Công Tráng|Đinh Đức Thiện|Đinh Đức Thiện kéo dài|Đinh Lễ|Đinh Liệt|Đình Ngang|Đình Nhị|Đinh Núp|Đình Quán|Đình Thị|Đình Thôn|Đinh Tiên Hoàng|Đình Trịnh Xá|Đình Xuyên|Đoàn Khuê|Đoàn Quang Dung|Đoàn Thị Điểm|Đoàn Trần Nghiệp|Đoàn Văn Minh|Đỗ Cao Mại|Đỗ Đình Thiện|Đỗ Đức Dục|Đỗ Hành|Đỗ Mười|Đỗ Ngọc Du|Đỗ Nhuận|Đỗ Quang|Đỗ Tông|Đỗ Xuân Hợp|Độc Lập|Đốc Ngữ|Đội Cấn|Đội Cung|Đội Nhân|Đông An Thọ|Đống Ba|Đồng Bát|Đồng Bát A|Đông Các|Đồng Cổ|Đồng Dâu|Đồng Dinh|Đồng Dương|Đồng Hoàng Bãi|Đông Hội|Đông Kiều|Đống Kỳ|Đông La|Động Lãm|Đống Mác|Đồng Me|Đồng Mơ|Đồng Mới|Đông Mỹ|Đông Ngạc|Đồng Nhân|Đông Quan|Đồng Sợi|Đông Tác|Đông Thái|Đồng Thanh|Đông Thắng|Đông Thiên|Đồng Thuận|Đồng Tiến|Đông Trạch|Đồng Xuân|Đức Diễn|Đức Giang|Đức Thắng|Đường Bưởi|Đường Láng|Ecopark|Gạch|Galaxy Tố Hữu|Gamuda City|Gia Cốc|Gia Lương|Gia Minh|Gia Ngư|Gia Quất|Gia Thụy|Gia Thượng|Giải Phóng|Giang Biên|Giang Cao|Giang Chính|Giang Hương|Giang Văn Minh|Giảng Võ|Giáp Bát|Giáp Hải|Giap Hai Trail|Giáp Nhất|Giáp Nhị|Hạ Dương|Hạ Đình|Hạ Hội|Hà Huy Tập|Hà Kế Tấn|Ha Noi Super Karting|Hạ Trại|Hà Trì|Hà Trung|Hà Văn Chúc|Hạ Yên Quyết|Hai Bà Trưng|Hải Bối|Hải Đăng|Hàm Long|Hàm Nghi|Hàm Tử Quan|Hàn Thuyên|Hàng Bạc|Hàng Bài|Hàng Bè|Hàng Bồ|Hàng Bông|Hàng Bún|Hàng Buồm|Hàng Bút|Hàng Cá|Hàng Cân|Hàng Chai|Hàng Cháo|Hàng Chiếu|Hàng Chĩnh|Hàng Chuối|Hàng Cót|Hàng Da|Hàng Dầu|Hàng Đào|Hàng Đậu|Hàng Điếu|Hàng Đồng|Hàng Đường|Hàng Gà|Hàng Gai|Hàng Giầy|Hàng Giấy|Hàng Hòm|Hàng Khay|Hàng Khoai|Hàng Lọng|Hàng Lược|Hàng Mã|Hàng Mành|Hàng Mắm|Hàng Muối|Hàng Ngang|Hàng Nón|Hàng Phèn|Hàng Quạt|Hàng Rươi|Hàng Than|Hàng Thiếc|Hàng Thùng|Hàng Tre|Hàng Trống|Hàng Vải|Hàng Vôi|Hạnh Đàn|Hạnh Hoa|Hào Nam|Hậu Ái|Hậu Dưỡng|Hoa Bằng|Hòa Bình|Hoa Động|Hoa Lan|Hoa Lâm|Hỏa Lò|Hoa Lư|Hoà Mã|Hoa Phượng|Hoà Sơn|Hoa Sữa|Hoa Thám|Hoài Thanh|Hoàng Công|Hoàng Công Chất|Hoàng Diệu|Hoàng Đạo Thành|Hoàng Đạo Thúy|Hoàng Đôn Hoà|Hoàng gia|Hoàng Hoa Thám|Hoàng Lan|Hoàng Liên|Hoàng Liệt|Hoàng Mai|Hoàng Minh Đạo|Hoàng Minh Giám|Hoàng Minh Thảo|Hoàng Ngân|Hoàng Ngọc Phách|Hoàng Như Tiếp|Hoàng Quán Chi|Hoàng Quốc Việt|Hoàng Quốc Việt kéo dài|Hoàng Sâm|Hoàng Tăng Bí|Hoàng Thế Thiện|Hoàng Tích Trí|Hoàng Trình Thanh|Hoàng Trọng Mậu|Hoàng Tùng|Hoàng Văn Thái|Hoàng Văn Thụ|Học Phi|Hoè Nhai|Hòe Thị|Hồ Đắc Di|Hồ Đền Lừ|Hồ Giám|Hồ Hoàn Kiếm|Hồ Học Lãm|Hồ Linh Quang|Hồ Mễ Trì|Hồ Tai Trâu|Hồ Tùng Mậu|Hồ Văn Chương|Hồ Vĩnh Hoàng|Hồ Xuân Hương|Hội Xá|Hội Xá Kéo Dài|Hồng Đô|Hồng Hà|Hồng Mai|Hồng Phúc|Hồng Quang|Hồng Tiến|Hồng Vân|Huế|Hùng Vương|Huy Du|Huyền Kỳ|Huỳnh Tấn Phát|Huỳnh Thúc Kháng|Huỳnh Văn Nghệ|Hưng Phúc|Hưng Thịnh|Hướng đi An Dương Vương|Hướng đi Trần Quang Khải|Hướng đi Võ Chí Công|Hương Viên|Hữu Cước|Hữu Hoà|Hữu Hòa|Hữu Hưng|Hữu Nghị|Kẻ Giàn|Kẻ Tạnh|Kẻ Vẽ|Khâm Thiên|Khuất Duy Tiến|Khúc Hạo|Khúc Thủy|Khúc Thừa Dụ|Khuyến Lương|Khương Đình|Khương Hạ|Khương Thượng|Khương Trung|Kiến Hưng|Kiên Thành|Kiến Thiết|Kiều Mai|Kim Đài|Kim Đồng|Kim Giang|Kim Hoa|Kim Hoàng|Kim Lan|Kim Mã|Kim Mã Thượng|Kim Ngưu|Kim Quan|Kim Quan Thượng|Kim Thìa|Kỳ Vũ|La Dương|La Nội|La Phù|La Thành|Lạc Chính|Lạc Hồng|Lạc Hồng B|Lạc Long Quân|Lạc Nghiệp|Lạc Trung|Lại Dụ|Lai Xá|Lại Yên|Lake Road|Lam Viên|Lãn Ông|Láng|Láng Hạ|Lãng Yên|Lâm Du|Lâm Hạ|Lê Duẩn|Lê Đại|Lê Đại Hành|Lê Đức Thọ|Lê Gia Đỉnh|Lê Giản|Lê Hồng Phong|Lê Hữu Trác|Lê Lai|Lê Lợi|Lệ Mật|Lê Ngọc Hân|Lê Phụng Hiểu|Lê Quang Đạo|Lê Quý Đôn|Lê Sạn|Lê Thạch|Lê Thái Tổ|Lê Thanh Nghị|Lê Thánh Tông|Lê Trần Cẩn|Lê Trọng Tấn|Lê Trực|Lê Văn Hiến|Lê Văn Hưu|Lê Văn Linh|Lê Văn Lương|Lê Văn Tám|Lê Văn Thiêm|Lê Xá|Liên Hồng|Liên Mạc|Liên Ninh - Đông Mỹ|Liên Trì|Liên Xã Thôn Hữu Lê|Liễu Giai|Linh Đàm|Linh Đường|Linh Lang|Lĩnh Nam|Lĩnh Nam mở rộng|Linh Quang|Lò Đúc|Lò Rèn|Lò Sũ|Lò Vôi|Long Biên|Long Cảnh|Long Châu|Long Viên|Louis City|Lô Nhà Vườn|Lộc|Lộc Vừng|Lụa|Lương Định Của|Lương Khánh Thiện|Lương Ngọc Quyến|Lương Thế Vinh|Lương Văn Can|Lương Yên|Lưu Cơ|Lưu Hữu Phước|Lưu Khánh Đàm|Lưu Quang Vũ|Lý Anh Tông|Lý Cao Tông|Lý Chiêu Hoàng|Lý Đàm Nghiên|Lý Đạo Thành|Lý Huệ Tông|Lý Khánh Văn|Lý Nam Đế|Lý Nhân Tông|Lý Quốc Mẫu|Lý Quốc Sư|Lý Sơn|Lý Thái Tổ|Lý Thánh Tông|Lý Triện|Lý Tự Trọng|Lý Văn Phức|Mã Mây|Mạc Đĩnh Chi|Mạc Thái Tổ|Mạc Thái Tông|Mạc Thị Bưởi|Mạc Xá|Mai Anh Tuấn|Mai Chí Thọ|Mai Dịch|Mai Động|Mai Hắc Đế|Mai Phúc|Mai Xuân Thưởng|Main Street|Market|Mậu Lương|Mễ Trì|Mễ Trì Hạ|Mễ Trì Thượng|Miếu Đầm|Miêu Nha|Miêu Nha mở rộng|Minh Khai|Minh Tảo|Minh Xuân|Mộ Lao|Mộc Lan|Mới|Mỹ Đình|Mỹ Đình Pearl|Nam An Khánh|Nam Cao|Nam Dư|Nam Đồng|Nam Đuống|Nam Hồng|Nam Ngư|Nam Phú|Nam Phù Liệt|Nam Phú Vinh|Nam Sơn|Nam Tràng|Nam Yên Lũng|Ngang|Nghi Tàm|Nghĩa Bình|Nghĩa Dũng|Nghĩa Đô|Nghĩa Lộ|Nghĩa Tân|Nghiêm Xuân Yêm|Ngọa Long|Ngoài|Ngọc Động|Ngọc Giang|Ngọc Hà|Ngọc Hòa|Ngọc Hồi|Ngọc Khánh|Ngọc Kiệu|Ngọc Lâm|Ngọc Sơn|Ngọc Thụy|Ngọc Trai|Ngọc Trì|Ngọc Trục|Ngô Đình Mẫn|Ngô Gia Khảm|Ngô Gia Tự|Ngô Huy Quỳnh|Ngô Quyền|Ngô Sỹ Liên|Ngô Tất Tố|Ngô Thì Nhậm|Ngô Thì Sỹ|Ngô Văn Sở|Ngô Viết Thụ|Ngô Xuân Quảng|Ngôi Sao|Ngũ Hiệp|Ngũ Nhạc|Ngũ Xã|Ngụy Như Kon Tum|Nguyễn An Ninh|Nguyễn Bá Khoản|Nguyễn Bặc|Nguyễn Biểu|Nguyễn Bỉnh Khiêm|Nguyễn Bồ|Nguyễn Cảnh Chân|Nguyễn Cảnh Dị|Nguyễn Cao|Nguyễn Cao Luyện|Nguyễn Chánh|Nguyễn Chế Nghĩa|Nguyễn Chí Thanh|Nguyễn Chính|Nguyễn Công Hoan|Nguyễn Công Thái|Nguyễn Công Trứ|Nguyễn Cơ Thạch|Nguyễn Du|Nguyễn Duy Thì|Nguyễn Duy Trinh|Nguyễn Đạo An|Nguyễn Đình Chiểu|Nguyễn Đình Hoàn|Nguyễn Đình Huấn|Nguyễn Đình Thi|Nguyễn Đình Tứ|Nguyễn Đỗ Cung|Nguyễn Đổng Chi|Nguyễn Đức Cảnh|Nguyễn Đức Thuận|Nguyễn Gia Bồng|Nguyễn Gia Thiều|Nguyễn Hiền|Nguyễn Hoàng|Nguyễn Hoàng Tôn|Nguyên Hồng|Nguyễn Huy Thảo|Nguyễn Huy Tự|Nguyễn Huy Tưởng|Nguyễn Hữu An|Nguyễn Hữu Huân|Nguyễn Hữu Liêu|Nguyễn Hữu Thọ|Nguyễn Hy Quang|Nguyễn Khả Trạc|Nguyễn Khang|Nguyễn Khánh Toàn|Nguyễn Khắc Cần|Nguyễn Khắc Hạnh|Nguyễn Khắc Hiếu|Nguyễn Khắc Nhu|Nguyễn Khắc Viện|Nguyễn Khiêm Ích|Nguyên Khiết|Nguyễn Khoái|Nguyễn Khuyến|Nguyễn Lam|Nguyễn Lân|Nguyễn Long|Nguyễn Lương Bằng|Nguyễn Mậu Tài|Nguyễn Minh Châu|Nguyễn Ngọc Chân|Nguyễn Ngọc Doãn|Nguyễn Ngọc Nại|Nguyễn Ngọc Vũ|Nguyễn Như Đổ|Nguyễn Như Uyên|Nguyễn Phạm Tuân|Nguyễn Phan Chánh|Nguyễn Phong Sắc|Nguyễn Phúc Lai|Nguyễn Quang Bích|Nguyễn Quốc Trị|Nguyễn Quốc Trinh|Nguyễn Quý Đức|Nguyễn Quý Trị|Nguyễn Quyền|Nguyễn Siêu|Nguyễn Sơn|Nguyễn Sơn Hà|Nguyễn Thái Học|Nguyễn Thanh Bình|Nguyễn Thế Rục|Nguyễn Thị Duệ|Nguyễn Thị Định|Nguyễn Thị Minh Khai|Nguyễn Thị Thập|Nguyễn Thiện Thuật|Nguyễn Thiếp|Nguyễn Thời Trung|Nguyễn Thượng Hiền|Nguyễn Trác|Nguyễn Trãi|Nguyễn Tri Phương|Nguyễn Trung Ngạn|Nguyễn Trung Trực|Nguyễn Trực|Nguyễn Trường Tộ|Nguyễn Tuân|Nguyễn Tư Giản|Nguyễn Văn Cừ|Nguyễn Văn Giáp|Nguyễn Văn Huyên|Nguyễn Văn Hưởng|Nguyễn Văn Linh|Nguyễn Văn Lộc|Nguyễn Văn Luyện|Nguyễn Văn Ngọc|Nguyễn Văn Ninh|Nguyễn Văn Tố|Nguyễn Văn Trỗi|Nguyễn Văn Tuyết|Nguyễn Văn Viên|Nguyễn Viết Thứ|Nguyễn Viết Xuân|Nguyễn Vĩnh Bảo|Nguyên Xá|Nguyễn Xá|Nguyễn Xí|Nguyễn Xiển|Nguyễn Xuân Khoát|Nguyễn Xuân Linh|Nguyễn Xuân Nguyên|Nguyễn Xuân Nham|Nguyệt Quế|Nhà Chung|Nhà Hoả|Nhà Thờ|Nhân Hòa|Nhân Huệ|Nhân Trạch|Nhật Chiêu|Nhật Nguyệt|Nhật Tảo|Nhổn|Nhuệ Giang|Ninh Hiệp|Ninh Kiều|Ninh Sơn|Nội Bộ Bộ Ngoại Giao|Nội Bộ Goldmark City|Nông Dân|Nông Quốc Chấn|Nông Vụ|Núi Trúc|Orange Road|Osaka|Ô Cách|Ô Chợ Dừa|Ô Diên|Ô Đồng Lầm|Ô Quan Chưởng|Ông Ích Khiêm|Park|Park Road|Park Street|Pasteur|Pegasus Street|Phạm Đình Hổ|Phạm Hồng Thái|Phạm Hùng|Phạm Huy Thông|Phạm Khắc Hòe|Phạm Khắc Quang|Phạm Khắc Quảng|Phạm Ngọc Thạch|Phạm Ngũ Lão|Phạm Sư Mạnh|Phạm Thận Duật|Phạm Tiến Duật|Phạm Tu|Phạm Tuấn Tài|Phạm Văn Bạch|Phạm Văn Đồng|Phạm Văn Nghị|Phan Bá Vành|Phan Bội Châu|Phan Chu Trinh|Phan Đăng Lưu|Phan Đình Giót|Phan Đình Phùng|Phan Hiền|Phan Huy Chú|Phan Huy Ích|Phan Kế Bính|Phan Kế Toại|Phan Long|Phan Phu Tiên|Phan Tây Nhạc|Phan Trọng Tuệ|Phan Văn Đáng|Phan Văn Trị|Phan Văn Trường|Phan Văn Trường mở rộng|Pháo Đài Láng|Pháp Vân|Phó Đức Chính|Phố Huế|Phú Cường|Phú Diễn|Phủ Doãn|Phú Đô|Phù Đổng Thiên Vương|Phú Gia|Phú Hựu|Phú Kiều|Phú La|Phú Lương|Phú Minh|Phú Mỹ|Phụ Nữ|Phù Sa|Phú Thượng|Phú Viên|Phú Vinh|Phú Xá|Phú Yên|Phúc Diễn|Phúc Đam|Phúc Hoa|Phúc La|Phúc Lợi|Phúc Lý|Phúc Minh|Phúc Tân|Phúc Thành|Phúc Tiến|Phúc Xá|Phụng Châu|Phùng Chí Kiên|Phùng Hưng|Phùng Khắc Khoan|Phùng Khoang|Phượng Bãi|Phương Bản|Phương Canh|Phương Dung|Phượng Giang|Phượng Hoàng Đỏ|Phương Liệt|Phương Mai|Phương Nam|Phương Nhị|Phương Trạch|Pineapple Lane|Pitlane|Pomelo Line|Promenade Road|Quan Hoa|Quan Nhân|Quán Sứ|Quán Thánh|Quan Thổ 1|Quan Thổ 2|Quan Thổ 3|Quan Thôn|Quán Tình|Quảng An|Quảng Bá|Quảng Khánh|Quang Lai|Quang Lãm|Quang Liệt|Quang Tiến|Quang Trung|Quảng trường Mặt Trời|Quần Ngựa|Quốc Tử Giám|Quyết Thắng|Quỳnh Lâm|Quỳnh Lôi|Quỳnh Mai|Rạng Đông|Royal City|Rừng Cọ|Rừng Thông|Sa Đôi|Sài Đồng|San Hô|Sau Đồng|Sân Bát Giác|Sân chờ tài|Sân Đại Bái|Sân xếp khách|Siêu Quần|Singapore Line|Singapore Road|Song Tháp|Sông Nhuệ|Sông Sét|Sông Tô Lịch|Sở Thượng|Sơn Đồng|Sơn Tây|Splendora|Sùng Khang|Sunrise A|Sunrise C|Sunrise D|Sunrise E|Sunshine City|Tà Đáy|Tạ Đông Trung|Tạ Hiện|Tạ Quang Bửu|Tả Thanh Oai|Tam Hiệp|Tam Khương|Tam Trinh|Tam Trinh mở rộng|Tàm Xá|Tản Đà|Tăng Bạt Hổ|Tăng Thiết Giáp|Tân Ấp|Tân Dân|Tân Hội|Tân Hồng|Tân Khai|Tân Lập|Tân Mai|Tân Mỹ|Tân Nhuệ|Tân Phong|Tân Thuỵ|Tân Thụy|Tân Triều|Tân Xuân|Tây Đam|Tây Hồ|Tây Kết|Tây Lai Xá|Tây Mỗ|Tây Sơn|Tây Thăng Long|Tây Trà|Tây Tựu|Tây Vân Lũng|Thạch Bàn|Thạch Thảo|Thái Hà|Thái Phiên|Thái Thịnh|Thanh Am|Thanh Bảo|Thanh Bình|Thành Công|Thanh Đàm|Thanh Hà|Thanh Lãm|Thanh Lâm|Thanh Lân|Thanh Liệt|Thanh Nhàn|Thanh Niên|Thành Thái|Thành Trung|Thanh Yên|Thảo Nguyên|Tháp Truyền Hình|Thăng Long|Thăng Long Phố|Thăng Long Victory|Thâm Tâm|Thép Mới|Thể Giao|Thị Cấm|Thi Sách|Thiên Đức|Thiên Hiền|Thiên Hùng|Thiên Nga|Thiên Phúc|Thiền Quang|Thịnh Lang|Thịnh Liệt|Thịnh Phát|Thịnh Quang|Thịnh Yên|Thọ Am|Thọ Lão|Thọ Tháp|Thổ Quan|Thống Nhất|Thông Phong|Thợ Nhuộm|Thời Đại|Thuận An|Thuốc Bắc|Thụy Khuê|Thúy Lĩnh|Thủy Nguyên|Thụy Phương|Thủy Trúc|Thượng Cát|Thượng Đình|Thượng Hội|Thượng Mao|Thượng Ốc|Thượng Thanh|Thượng Thụy|Tiên Dung|Tiến Thành|Tiểu Công Nghệ|Tình Quang|Tổ Dân Phố Phú Minh|Tô Hiến Thành|Tô Hiệu|Tố Hữu|Tô Ngọc Vân|Tô Quyền|Tố Tịch|Tô Vĩnh Diện|Tôn Đức Thắng|Tôn Quang Phiệt|Tôn Thất Đàm|Tôn Thất Thiệp|Tôn Thất Thuyết|Tôn Thất Tùng|Tôn Thất Tùng mở rộng|Tống Duy Tân|Tông Đản|Tống Tất Thắng|Trại Gà|Trạm|Trạm sạc Fast+|Tràng Thi|Tràng Tiền|Trần Bình|Trần Bình Trọng|Trần Cao Vân|Trần Cung|Trần Danh Tuyên|Trần Duy Hưng|Trần Đại Nghĩa|Trần Đăng Khoa|Trần Đăng Ninh|Trần Điền|Trần Hòa|Trần Huy Liệu|Trần Hưng Đạo|Trần Hữu Dực|Trần Hữu Tước|Trần Khánh Dư|Trần Khát Chân|Trần Kim Xuyến|Trần Nguyên Đán|Trần Nguyên Hãn|Trần Nhân Tông|Trần Nhật Duật|Trần Phú|Trần Quang Diệu|Trần Quang Khải|Trần Quốc Hoàn|Trần Quốc Toản|Trần Quốc Vượng|Trần Quý Cáp|Trần Quý Kiên|Trần Tế Xương|Trần Thái Tông|Trần Thánh Tông|Trần Thủ Độ|Trần Tử Bình|Trần Văn Cẩn|Trần Văn Chuông|Trần Văn Lai|Trần Văn Trà|Trấn Vũ|Trần Vỹ|Trần Xuân Soạn|Trâu Quỳ|Trích Sài|Triều Khúc|Triệu Quốc Đạt|Triệu Túc|Triệu Việt Vương|Trịnh Công Sơn|Trịnh Đình Cửu|Trịnh Hoài Đức|Trinh Lương|Trịnh Tháp - Đa Hội|Trịnh Tố Tâm|Trịnh Văn Bô|Trịnh Xá|Trúc|Trúc Bạch|Trúc Khê|Trung Hoà|Trung Kiên|Trung Kính|Trung Liệt|Trung Phụng|Trung Thành|Trung Thư|Trung Tựu|Trung Văn|Trưng Nhị|Trưng Trắc|Trường Chinh|Trương Công Định|Trương Công Giai|Trương Định|Trương Hán Siêu|Trường Lâm|Trường Sa|Tu Hoàng|Tú Mỡ|Tuệ Tĩnh|Tuổi Trẻ|Tư Đình|Tứ Hiệp|Từ Hoa|Tứ Liên|Tưởng Dân Bảo|Tương Mai|Tựu Liệt|Tựu Phúc|Vạn Bảo|Vạn Hạnh|Vạn Kiếp|Vạn Phúc|Vạn Xuân|Vàng Anh|Văn Cao|Văn Hiến|Văn Hóa|Văn Hội|Văn Khê|Văn La|Văn Lang|Văn Miếu|Văn Minh|Văn Nội|Văn Phú|Văn Phúc|Văn Quán|Văn Sơn|Văn Tân|Văn Tiến Dũng|Văn Trì|Văn Yên|Vân Canh|Vân Đồn|Ven Hồ Định Công|Vệ Hồ|Viên|Viên Chiếu|Viễn Đông|Việt Hưng|Vĩnh Hoàng|Vĩnh Hồ|Vĩnh Hưng|Vĩnh Khang|Vĩnh Kỳ|Vĩnh Phúc|Vĩnh Quỳnh|Vĩnh Tuy|Võ Chí Công|Võ Nguyên Giáp|Võ Quý Huân|Võ Thị Sáu|Vo Thượng|Vo Trung|Võ Văn Dũng|Vọng|Vọng Đức|Vọng Hà|Võng Thị|Vòng Xoay Đường Đại Việt|Vòng Xoay phố Tây Mỗ|Vòng xuyến La Khê|Vòng xuyến Văn Giang|Vũ Đình Tụng|Vũ Đức Thận|Vũ Đức Úy|Vũ Hữu|Vũ Hữu Lợi|Vũ Lăng|Vũ Lập|Vũ Miên|Vũ Nam Long|Vũ Ngọc Phan|Vũ Phạm Hàm|Vũ Phạm Hàm nối dài|Vũ Quỳnh|Vũ Thạnh|Vũ Thành Nam|Vũ Tông Phan|Vũ Trọng Khánh|Vũ Trọng Phụng|Vũ Tuấn Chiêu|Vũ Tuyên Hoàng|Vũ Văn Cẩn|Vũ Xuân Thiều|Vườn Cam|Vườn Đào|Vương Thừa Vũ|Xã Đàn|Xa La|Xoài|Xóm Âm Thôn Vỹ|Xóm Chùa|Xóm Giếng|Xóm La|Xóm Sung|Xốm|Xuân Canh|Xuân Diệu|Xuân Đỉnh|Xuân Đỗ|Xuân Khôi|Xuân La|Xuân Phương|Xuân Quỳnh|Xuân Tảo|Xuân Thuỷ|Xuân Thủy|Xuân Thụy|Xưa|Ỷ La|Y Miếu|Yec Xanh|Yersin|Yên Bình|Yên Duyên|Yên Hoa|Yên Hòa|Yên Lạc|Yên Lãng|Yên Lộ|Yên Nghĩa|Yên Ngưu|Yên Ninh|Yên Nội|Yên Phú|Yên Phụ|Yên Phúc|Yên Sở|Yên Sơn|Yên Thế|Yên Thường|Yên Xá|Yết Kiêu".split('|').concat(THEM);
  const boDau = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/\s+/g, ' ').trim();
  const CO = new Set(DS.map(t => t.toLowerCase())), KD = new Map(); for (const t of DS) { const k = boDau(t); KD.set(k, (KD.get(k) || []).concat(t)); }
  const K = [...KD.keys()], lech1 = (a, b) => { if (Math.abs(a.length - b.length) > 1) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; let x = a.length - 1, y = b.length - 1; while (x >= i && y >= i && a[x] === b[y]) { x--; y--; } return x - i < 1 && y - i < 1; };
  const HO = new Set('nguyễn trần lê phạm hoàng huỳnh phan vũ võ đặng bùi đỗ hồ ngô dương lý tô đinh đào trịnh lương mai chu cao tạ hà lưu tôn triệu phùng'.split(' ')), TRUNG_TEN = new Set(['hoan kiem', 'tai trau', 'van chuong', 'minh chau', 'hong thai', 'son ha']);
  const themHo = (k, am, ten) => { if (am < 2 || TRUNG_TEN.has(k)) return ''; const d = K.filter(x => x.endsWith(' ' + k) && x.split(' ').length === am + 1); if (d.length !== 1 || KD.get(d[0]).length !== 1) return ''; const t = KD.get(d[0])[0]; return HO.has(t.split(' ')[0].toLowerCase()) && t.toLowerCase().endsWith(' ' + ten.toLowerCase()) ? t : ''; };
  function chuan(ten, canHo) {
    const t = String(ten || '').normalize('NFC').trim(), k = boDau(t), am = k.split(' ').length; if (!k || CO.has(t.toLowerCase())) return t && DS.find(x => x.toLowerCase() === t.toLowerCase()) || '';
    if (KD.has(k)) return KD.get(k).length === 1 ? KD.get(k)[0] : '';
    if (am >= 2) { const d = K.filter(x => x.startsWith(k + ' ')); if (d.length === 1 && d[0].split(' ').length === am + 1 && KD.get(d[0]).length === 1) return KD.get(d[0])[0]; if (d.length) return ''; }
    if (am >= 3) { const d = K.filter(x => x.split(' ').length === am && lech1(x, k)); if (d.length === 1 && KD.get(d[0]).length === 1) return KD.get(d[0])[0]; }
    return canHo ? '' : themHo(k, am, t);
  }
  const TRUOC = /(?:(?<!\p{L})(?:phố|đường|ngõ(?:\s+[\d./]+)?|nhà riêng|nhà|ccmn|chdv|tập thể|ngõ ô tô|căn hộ|chung cư|mặt ngõ|đất)\s+(?:tại\s+)?)$/iu;
  function sua(chu) {
    return String(chu == null ? '' : chu).normalize('NFC').replace(/(?<![\p{L}\d])\p{Lu}[\p{L}]*(?: \p{Lu}[\p{L}]*){1,9}(?![\p{L}])/gu, (m, i, c) => {
      if (CO.has(m.toLowerCase())) return m; const hoa = m === m.toUpperCase(), tr = TRUOC.test(c.slice(Math.max(0, i - 30), i)), am = m.split(' ').length; const dung = (r) => hoa ? r.toUpperCase() : r;
      if (tr) { const r = chuan(m, /(?:căn hộ|chung cư)\s+(?:tại\s+)?$/iu.test(c.slice(0, i))); if (r) return dung(r); }
      const w = m.split(' '); for (let n = Math.min(5, am); n >= 3; n--) for (let i = 0; i + n <= w.length; i++) { const v = w.slice(i, i + n).join(' '), k = boDau(v); if (!CO.has(v.toLowerCase()) && KD.has(k) && KD.get(k).length === 1) w.splice(i, n, ...dung(KD.get(k)[0]).split(' ')); }
      return w.join(' '); });
  }
  const api = { DS, chuan, sua, co: (t) => CO.has(String(t).normalize('NFC').toLowerCase()) };
  if (typeof module === 'object' && module.exports) module.exports = api; else g.TenPho = api;
})(typeof window === 'object' ? window : this);

(function (g) {
  const T = '(?<!\\p{L})', S = '(?!\\p{L})';
  const NANG = new RegExp([
    'YCCC\\p{L}*', T + '(?:ký|kí)\\s+phiếu' + S, T + 'phiếu (?:yêu cầu|dẫn khách|xem nhà)', T + 'CCCD' + S, '(?:4|bốn) số cuối', T + 'đầu khách' + S, 'phản hồi của (?:khách|kh)' + S, '(?:mục đích|họ tên) (?:của )?khách(?: mua)?(?=\\s*[,:.]|$)',
    'gửi (?:luôn |ngay |đầy đủ |đủ )*(?:thông tin|tt)(?: khách)?(?: cho)?[^.\\n]{0,30}(?:đảm bảo|quyền lợi|khách|chốt)', 'báo cáo đầy đủ', 'đảm bảo quyền lợi', 'quay video(?: khách)?' + S, 'dẫn xong' + S, 'dẫn khách (?:báo|xong|phải|gửi|qua|trước)', 'khách xem (?:trong|ngoài)',
    T + 'hoa hồng\\s*(?::|\\d|cho|mg|môi giới|đầu)', 'bài viết,? yêu cầu', 'sẵn sàng trên bài viết',
  ].join('|'), 'iu');
  const NHE = new RegExp('^\\P{L}*(?:' + [
    '(?:không )?(?:truyền thông(?: nhà)?)', 'báo cáo (?:thông tin|khách)[^,.]*', 'hái hoa[^,.]*', 'chúc (?:ace|anh em|các bác)[^,.]*', 'khách cọc[^,.]*', 'hỗ trợ chủ rút sổ[^,.]*', 'mua bán nhanh gọn', 'tránh ồn ào', '(?:đã )?(?:sẵn sàng|sẫn sàng|sẵn) (?:giao dịch|bàn giao, yêu cầu)(?: (?:ngay|luôn|nhanh(?: chóng)?))?', 'giao dịch (?:ngay|luôn|hanh thông|nhanh(?: chóng| gọn)?)', '(?:chủ nhà |chủ )?cất két(?: giao dịch)?(?: nhanh(?: chóng)?)?', 'chốt (?:nhà|ngay|nhanh|luôn|deal)[^,.]*', '(?:sớm )?(?:hái|chia) hoa(?: hồng)?', 'sớm chốt[^,.]*',
    '(?:pp|đầu chủ|đc|chuyên viên)\\s+\\p{L}+(?: \\p{L}+)?', 'làm việc tế nhị', 'tế nhị[^,.]*', 'xin c[áả]m ơn', '(?:gia đình|chủ nhà|gia chủ|chủ)(?:\\s+(?!xây|ở|mua|từ|năm|sửa|làm|bán|có|đang|đã)\\p{L}+){1,4},?\\s*(?:sinh\\s+|sn\\s*)?(?:19[3-9]\\d|200\\d)', 'giá vào việc[^,.]*', '(?:chủ )?(?:rất )?mót bán', 'sđcc[^,.]*', '(?:xem chi tiết|link|chi tiết (?:tại|xem))\\s*:?', 'nhiều triệu đô[^,.]*',
  ].join('|') + ')\\P{L}*$', 'iu');
  const LINK = /(?:https?:\/\/|www\.)\S+|(?<![\p{L}\d@.])[a-z\d-]+(?:\.[a-z\d-]+)*\.(?:com|vn|net|app|org|info|me|gl|ly|page|site|shop|io)(?:\/\S*)?(?![\p{L}\d])/giu;
  const SDT = /(?<!\d)(?:\+?84|0)(?:[\s.\-]?\d){8,10}(?!\d)/;
  const hoaDau = (s) => s.replace(/^(\P{L}*)(\p{Ll})/u, (x, a, c) => /\d/.test(a) ? x : a + c.toUpperCase());
  const chuCai = (s) => (s.match(/\p{L}/gu) || []).length;

  function sachDong(l, dau) {
    let t = l, doi = false;
    if (LINK.test(t)) { LINK.lastIndex = 0; t = t.replace(LINK, '').replace(/(?:xem (?:thêm|chi tiết)|chi tiết|link|website|web)\s*(?:tại|ở|bài)?\s*:?\s*$/iu, ''); doi = true; if (!dau && chuCai(t) < 6 && !SDT.test(t)) return null; }
    LINK.lastIndex = 0;
    if (SDT.test(t) && !NANG.test(t)) return doi ? t.trim() : l;
    if (NANG.test(t) && !dau && !/\d\s*(?:tỷ|tỉ)(?!\p{L})/iu.test(t)) return null;
    const m = t.split(/([,;.]+\s+)/), ve = []; for (let i = 0; i < m.length; i += 2) ve.push([m[i], m[i + 1] || '']);
    const giu = []; for (const [v, d] of ve) { if (/\d\s*(?:tỷ|tỉ)(?!\p{L})/iu.test(v) || !(NHE.test(v) || NANG.test(v))) giu.push([v, d]); else if (giu.length && /\./.test(d)) giu[giu.length - 1][1] = d.replace(/^[,;.]+/, '.'); }
    if (giu.length !== ve.length) {
      if (!giu.length) { if (!dau) return null; } else {
        const dauDong = /^[^\p{L}\d]*/u.exec(t)[0], cham = /\.\s*$/.test(t); t = ''; giu.forEach(([v, d], i) => { const x = i ? v : v.replace(/^[^\p{L}\d]+/u, ''); t += (/[.]\s*$/.test(t) ? hoaDau(x) : x) + (i < giu.length - 1 ? d : ''); });
        t = dauDong + t.replace(/[\s,;.]+$/, '') + (cham ? '.' : ''); t = hoaDau(t); doi = true;
      }
    }
    return doi ? t.replace(/[ \t]{2,}/g, ' ').replace(/\s*:?\s*[,.]\s*(?=[,.](?:\s|$))/g, '').replace(/\s+([,.])(?=\s|$)/g, '$1').replace(/:\./g, '.').replace(/\s+$/, '') : l;
  }
  const TT = '(?:tập thể|ktt)', NAM_O = new RegExp('(?:căn hộ|căn|bán|thuộc|nằm|trong|tại|ở)[^.\\n,;]{0,25}' + T + TT + S, 'iu'), KHONG_PHAI = /(?:gần|cạnh|sát|sau|đối diện|sân chơi|sinh hoạt|bể|không phải)[^.\n,;]{0,20}(?:tập thể|ktt)/giu;
  function laTapThe(chu) {
    const t = String(chu || '').normalize('NFC').replace(KHONG_PHAI, ''), d1 = t.split(/\r?\n/).find(l => l.trim()) || '';
    if (new RegExp(T + TT + S, 'iu').test(d1)) return true;
    return !/(?<!\p{L})(?:nhà (?:riêng|mặt|ngõ|phố|cấp|đất)|biệt thự|liền kề|đất|toà văn phòng|tòa văn phòng|ccmn|khách sạn)(?!\p{L})/iu.test(d1) && NAM_O.test(t);
  }
  const DAU_KHU = '(?:(?:[Kk]hu(?: nhà)?|KHU(?: NHÀ)?|[Dd]ãy(?: nhà)?|DÃY(?: NHÀ)?|[Tt](?:òa|oà)(?: nhà)?|T(?:ÒA|OÀ)(?: NHÀ)?|[Nn]hà|NHÀ|[Ll]ô|LÔ|[Bb]lock|BLOCK|[Đđ]ơn nguyên|ĐƠN NGUYÊN|[Ss]ố|SỐ)\\s+)';
  const MA = '(?!(?:M[23]|QL\\d|VĐ\\d|DT\\d|MT\\d|PN\\d|VS\\d|WC\\d|TL\\d))[A-ZĐ]{1,2}\\d{1,3}[A-Za-z]?', CUOI = '(?![\\p{L}\\d²³])', TRUOC = '(?<![\\p{L}\\d.,/])';
  const QUAN = 'Ba Đình|Cầu Giấy|Đống Đa|Hai Bà Trưng|Hoàn Kiếm|Thanh Xuân|Hoàng Mai|Long Biên|Hà Đông|Tây Hồ|Nam Từ Liêm|Bắc Từ Liêm|Hà Nội', QUAN_RE = QUAN + '|' + QUAN.toUpperCase();
  const KHU_RE = [
    [new RegExp(TRUOC + DAU_KHU + '+(?:' + MA + '|[A-ZĐ](?:\\d{1,3})?|\\d{1,3}[A-Z]?)' + CUOI + '(?!\\s*(?:tầng|TẦNG|phòng|PHÒNG|m²|m2|M²|M2|mặt|MẶT|ngủ|NGỦ|[.,]\\d))', 'gu'), ''],
    [new RegExp(TRUOC + '(?!T\\d)' + MA + CUOI, 'gu'), ''],
    [new RegExp(TRUOC + 'T\\d{1,2}[A-Z]?' + CUOI + '(?=\\s*(?:[-–—,.]|$|(?:[Pp]hố|PHỐ|[Nn]gõ|NGÕ|[Đđ]ường|ĐƯỜNG|\\p{Lu}\\p{L})))', 'gmu'), ''],
    [new RegExp('((?:[Kk]hu|KHU)\\s+(?:[Tt]ập thể|TẬP THỂ|[Tt]ập Thể)|KTT)(?:\\s+(?!(?:' + QUAN_RE + ')' + S + ')(?:của\\s+)?(?:\\p{Lu}[\\p{L}\\d]*))+', 'gu'), '$1'],
    [/((?:tập thể|ktt))\s+(?:của\s+)?(?:đại học|học viện|trường|cục|bộ|viện|bệnh viện|nhà máy|xí nghiệp|công ty|tổng công ty|quân đội|công an|sở|ban|liên đoàn)(?![\p{L}])(?:\s+(?!(?:phố|đường|ngõ|quận|phường|diện|giá|có|với|gồm|rộng|ở|tại|nằm|gần|và)(?!\p{L}))[\p{L}\d]+){0,5}/giu, '$1'],
  ];
  function boTenKhu(chu, ep) {
    const goc = String(chu == null ? '' : chu); if (!ep && !laTapThe(goc)) return goc;
    let dau = true;
    return goc.split(/\r?\n/).map(l0 => { if (!l0.trim()) return l0; const l = l0.normalize('NFC'), la1 = dau; dau = false; if (SDT.test(l)) return l0;
      let t = l; for (const [re, r] of KHU_RE) t = t.replace(re, r); if (t === l) return l0;
      t = t.replace(/\(\s*\)/g, '').replace(/[ \t]{2,}/g, ' ').replace(/\s+(?:nằm |ngay |vị trí )?(?:tại|ở|thuộc|trong|TẠI|Ở|THUỘC)(?=\s*(?:[,.;]|$))/gu, '').replace(/([–—-])\s*(?:[–—,-]\s*)+/g, '$1 ').replace(/,\s*(?:[,–—-]\s*)+/g, ', ').replace(/\s+([,.;])/g, '$1').replace(/((?:BÁN|Bán)(?: GẤP| NHANH)?)\s*[–—,-]\s*/u, '$1 ').replace(/\s*[–—,-]\s*(?=\.?\s*$)/u, '').trim();
      t = t.replace(/^([^\p{L}\d]*?)[,–—-]\s*/u, '$1'); if (!la1 && chuCai(t) < 8) return null; return hoaDau(t);
    }).filter(l => l !== null).join('\n');
  }
  const QH = /qu[iy]\s+hoạch|(?<!\p{L})QH(?!\p{L})/iu, SO_NH = /sổ[^,.;\n]{0,40}(?:ngân hàng|(?<!\p{L})bank)|(?:ngân hàng|bank)(?![^,.;\n]{0,25}(?:hỗ trợ|cho vay))[^,.;\n]{0,25}(?<!\p{L})(?:sổ|nợ|vay)(?!\p{L})|(?:nợ|đang vay|còn vay)\s+(?:tiền\s+|của\s+)?(?:ngân hàng|bank)|(?:cất|gửi|nằm)\s+(?:ở |trong |tại )?(?:ngân hàng|bank)|dư nợ|thế chấp|giải chấp|tất toán|rút sổ/iu;
  const MAY = '(?<![\\p{L}\\d.,])(?:\\d{1,2}|hai|ba|bốn|một)\\s+', MAY_SO = new RegExp(MAY + 'sổ' + S, 'iu'), MAY_CHU = new RegExp(MAY + 'chủ' + S + '(?!\\s+(?:đề|ở|đầu tư|xây))', 'iu'), PL_SO = /(?<!\p{L})sổ\s+(?:đỏ|hồng)(?!\p{L})/iu;
  const hoaTheo = (mau, t) => mau === mau.toUpperCase() ? t.toUpperCase() : t;
  const TUYEN = /((?<!\p{L})(?:[Đđ]ường|[Tt]uyến|[Tt]rục|[Cc]ao tốc|[Cc]ầu)\s+(?:\p{Lu}[\p{Ll}\d]*\s+){0,3}\p{Lu}[\p{Ll}\d]*)\s*[-–—]\s*(?=\p{Lu}\p{Ll}+\s+\p{Lu}\p{Ll}+)/gu;
  function quyUocDong(l, dau) {
    if (!(QH.test(l) || SO_NH.test(l) || MAY_SO.test(l)) || SDT.test(l)) return l;
    let t = l;
    if (/metro|đường sắt|vành đai|(?<!\p{L})cầu \p{Lu}/iu.test(t)) t = t.replace(/\s*,?\s*theo (?:bản )?qu[iy] hoạch(?: đang lấy ý kiến)?/giu, (m) => /dự kiến|khởi công|thi công/iu.test(l) ? '' : hoaTheo(m, ' dự kiến'));
    if (MAY_SO.test(t)) { const mot = MAY_CHU.test(t);
      t = t.replace(new RegExp(MAY + '(sổ\\s+(?:đỏ|hồng))' + S, 'giu'), '$1').replace(new RegExp('\\s*(?:[,;+&]|và|-|–)?\\s*(?:cùng |chung )?' + MAY + 'chủ' + S + '(?!\\s+(?:đề|ở|đầu tư|xây))', 'giu'), '');
      t = PL_SO.test(t) ? t.replace(new RegExp('\\s*[,;+&-]?\\s*(?:có )?' + MAY + 'sổ' + S, 'giu'), '') : t.replace(new RegExp(MAY + '(sổ)' + S + '(?:\\s+riêng(?: biệt)?(?!\\p{L}))?', 'iu'), (m, a) => hoaTheo(a, 'sổ đầy đủ'));
      if (mot && !/chính chủ/iu.test(t)) t = t.replace(/sổ\s+(?:đỏ|hồng)(?!\p{L})|sổ đầy đủ/iu, (m) => /đầy/iu.test(m) ? hoaTheo(m, 'sổ chính chủ') : m + hoaTheo(m, ' chính chủ')); t = hoaDau(t); }
    if (QH.test(t) || SO_NH.test(t)) {
      t = t.replace(/nói không với[^.\n]*/giu, '');
      t = t.replace(TUYEN, (m, a) => a + '\u0001');
      const m = t.split(/(\s*[,;.]+\s+|\s+[-–—|]\s+)/), ve = []; for (let i = 0; i < m.length; i += 2) ve.push([m[i], m[i + 1] || '']);
      const CO_GIA = /\d\s*(?:tỷ|tỉ)(?!\p{L})/iu, giu = []; let theo = false; for (const x of ve) { const v = x[0], boTheo = theo && !CO_GIA.test(v); theo = (theo || (QH.test(v) && /^[^\p{L}\d]*(?:sau|khi|sau khi|nếu)(?!\p{L})/iu.test(v))) && !/\./.test(x[1]); if (boTheo) { if (giu.length && /\./.test(x[1])) giu[giu.length - 1][1] = x[1]; continue; } if (v.trim() && (!(QH.test(v) || SO_NH.test(v)) || (CO_GIA.test(v) && /giá|bán/iu.test(v) && !/nợ|vay/iu.test(v)))) giu.push(x); else if (giu.length && /\./.test(x[1])) giu[giu.length - 1][1] = x[1]; }
      if (!giu.length) return dau ? t.replace(/\u0001/g, ' – ').replace(/(?:không |ko )?(?:dính |lo |vướng )?qu[iy] hoạch/giu, '').replace(/\s{2,}/g, ' ').trim() : null;
      const dd = /^[^\p{L}\d]*/u.exec(t)[0], cham = /\.\s*$/.test(l); t = giu.map(([v, d], i) => (i ? v : v.replace(/^[^\p{L}\d]+/u, '')) + (i < giu.length - 1 ? d : '')).join('').replace(/\u0001/g, ' – '); t = dd + t.replace(/[\s,;.–-]+$/, '') + (cham ? '.' : ''); t = hoaDau(t);
    }
    if (!dau && chuCai(t) < 4) return null; return t.replace(/[ \t]{2,}/g, ' ').replace(/\s+([,.])(?=\s|$)/g, '$1');
  }
  function quyUoc(chu) { const goc = String(chu == null ? '' : chu); if (!/qu[iy]\s+hoạch|QH|sổ|ngân hàng|bank|nợ|thế chấp|giải chấp/iu.test(goc.normalize('NFC'))) return goc; let dau = true; return goc.split(/\r?\n/).map(l => { if (!l.trim()) return l; const n = l.normalize('NFC'), t = quyUocDong(n, dau); dau = false; return t === n ? l : t; }).filter(l => l !== null).join('\n'); }
  const ICON = /(?:(?![©®™])\p{Extended_Pictographic}|[\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}\u2190-\u21FF\u25A0-\u27BF\u2B00-\u2BFF]|[\uFE0E\uFE0F\u200D\u20E3])+/gu;
  function boIcon(chu) {
    const goc = String(chu == null ? '' : chu); if (goc.search(ICON) < 0) return goc;
    return goc.split('\n').map(l => { if (l.search(ICON) < 0) return l;
      const t = l.replace(/(\d)\uFE0F?\u20E3/gu, '$1').replace(ICON, ' ').replace(/[ \t]{2,}/g, ' ').replace(/\s+([,.;:!?)])/g, '$1').trim(); return /[\p{L}\d]/u.test(t) ? t : null; }).filter(l => l !== null).join('\n');
  }
  function dauCong(chu) {
    let dau = true; return String(chu == null ? '' : chu).split('\n').map(l => { if (!l.trim()) return l; if (dau) { dau = false; return l.replace(/^\s*\+\s*/, ''); } if (SDT.test(l)) return l;
      const t = l.replace(/^[\s\-–—•*+·]+/u, '').trimEnd(); return t ? (/^\s*-\s*(?:tầng\s*\d|tum|hầm|trệt|sân thượng)/iu.test(l) ? '- ' : '+ ') + t : null; }).filter(l => l !== null).join('\n');
  }
  const SO1 = { 'một': 1, 'mốt': 1, 'hai': 2, 'ba': 3, 'bốn': 4, 'tư': 4, 'năm': 5, 'lăm': 5, 'sáu': 6, 'bảy': 7, 'bẩy': 7, 'tám': 8, 'chín': 9 }, S1 = 'một|hai|ba|bốn|năm|sáu|bảy|bẩy|tám|chín', S2 = 'mốt|hai|ba|bốn|tư|năm|lăm|sáu|bảy|bẩy|tám|chín';
  const DON_VI = '(?=\\s+(?:phòng|tầng|mét(?!\\p{L})|m(?!\\p{L})|triệu|tỷ|ngủ|vệ sinh|căn|thang máy|mặt (?:thoáng|tiền|phố|ngõ)|thoáng|phút|ô tô|bếp|giường)(?!\\p{L}))';
  const CHU_SO = new RegExp('(?<![\\p{L}\\d]|(?:mỗi|hàng|tầng|phòng|tháng|/)\\s?)(?:(?:(' + S1 + ')\\s+mươi|(mười))(?:\\s+(' + S2 + '))?|(hai|ba|bốn|năm|sáu|bảy|bẩy|tám|chín))' + DON_VI, 'giu');
  const KHOE = /(?<!\p{L})(?:(?:rất|cực|siêu)\s+)?(?:vip|sang xịn|xịn sò|đỉnh cao|đẳng cấp|tuyệt vời|tuyệt đẹp|tuyệt đối|hoàn hảo|siêu phẩm|tuyệt phẩm)(?!\p{L})|(?<!\p{L}|văn\s)(?:cực kỳ|cực kì|siêu(?!\s*thị|\s*xe)|cực(?=\s+(?:đẹp|cao|hiếm|tốt|thoáng|rộng|gần|sang|giá trị|đỉnh)))\s*(?:đỉnh(?!\p{L}))?/giu;
  const HO_TEN = /(?<=[,;.]\s+|(?:gần|ra|phố|đường|chợ|cạnh|và)\s)(phạm|nguyễn|trần|hoàng|đống|tôn|tây|thái|chùa|vũ|đặng)(?=\s\p{Lu}\p{Ll})/gu;
  const TEN_PHO = ['Đống Đa', 'Đường Láng', 'La Thành', 'Thái Hà', 'Thái Thịnh', 'Khâm Thiên', 'Thổ Quan', 'Chùa Bộc', 'Tây Sơn', 'Xã Đàn', 'Tôn Đức Thắng', 'Nguyễn Chí Thanh', 'Hào Nam', 'Ô Chợ Dừa', 'Hoàng Cầu', 'Cầu Giấy', 'Thanh Xuân', 'Nhân Hòa', 'Phạm Ngọc Thạch', 'Hồ Gươm'], RE_PHO = new RegExp('(?<!\\p{L})(?:' + TEN_PHO.join('|') + ')(?!\\p{L})', 'giu');
  const suaPho = (l) => l.replace(RE_PHO, (m) => m === m.toUpperCase() || m === 'đường Láng' ? m : TEN_PHO.find(t => t.toLowerCase() === m.toLowerCase()) || m);
  const nheKhoe = (l) => l.replace(/(?<!\p{L})(?:cực kỳ|cực kì|cực|siêu)\s+(?=(?:đẹp|cao|hiếm|tốt|thoáng|rộng|gần|tiện|thuận tiện|sang|to|lớn|giá trị)(?!\p{L}))/giu, (m) => /^\p{Lu}/u.test(m) ? 'Rất ' : 'rất ').replace(/(rất cao) cấp/giu, 'cao cấp')
    .replace(/kinh doanh\s+(?:cực\s+)?(?:đỉnh cao|đỉnh|vip)(?!\p{L})/giu, (m) => m.slice(0, 10) + ' tốt').replace(/(ở hay kinh doanh đều|dòng tiền) (?:vip|đỉnh)(?: cao)?(?!\p{L})/giu, (m, a) => /đều$/iu.test(a) ? a + ' tốt' : a).replace(/(mặt ngõ|mặt phố) vip nhất phố/giu, '$1').replace(/(?<!\p{L})(phân lô|mặt phố|khu vực) vip(?!\p{L})/giu, '$1').replace(/đẹp tuyệt vời(?: ông mặt trời)?/giu, 'đẹp').replace(/(vị trí|nhà) tuyệt đẹp/giu, '$1 đẹp');
  const G = '(?<!\\p{L})', D = '(?!\\p{L})', RE = (s) => new RegExp(s, 'giu'), soCua = (c, d) => (c ? SO1[c.toLowerCase()] * 10 : 10) + (d ? SO1[d.toLowerCase()] : 0), S3 = S1.replace('|năm', '');
  const DEM = 'phòng|vệ sinh|wc|lửng|tầng|tum|hầm|bếp|ban công|lô gia|logia|sân|thang|cầu thang|mặt|phía|đầu|hướng|bên|thoáng|cửa|làn|lô|gian|sàn|dãy|khu|bước|phút|km|mét|m²|m2|m|triệu|tr|tỷ|tỉ|tháng|năm|ngày|tuần|giờ|người|thế hệ|xe|ô tô|chỗ|giường|ngủ|khách|gác|lần|nhà|hộ|cổng|kho|văn phòng|cửa hàng|ki ốt|kiot|điều hòa|nóng lạnh|tủ|máy|nhịp|block|đơn nguyên|ngõ|ngách|phố|đường|tuyến|trường|chợ|công viên|hồ|bệnh viện|trung tâm|phần|căn(?! nhà| hộ)|căn hộ(?= (?:cho thuê|khép kín))|ngôi nhà(?= là)';
  const CHAN_NAM = '(?<!(?:mỗi|hàng|một|1|hơn|vài|nhiều|lâu|cả|quanh|trong|đầu|cuối|giữa|qua|theo|từng|các|\\d)\\s)';
  const BO_SO = [
    [RE('(\\d+(?:[.,]\\d+)?|' + G + '(?:' + S1 + '))\\s+(tỷ|tỉ|triệu)\\s+rưỡi' + D), (m, n, d) => String((SO1[n.toLowerCase()] || +n.replace(',', '.')) + .5).replace('.', ',') + ' ' + d],
    [RE(G + 'nửa\\s+(tỷ|tỉ)' + D), () => '500 triệu'], [RE(G + 'nửa\\s+triệu' + D), () => '500 nghìn'],
    [RE(G + '(' + S1 + ')\\s+trăm(?:\\s+(' + S1 + ')\\s+mươi(?:\\s+(' + S2 + '))?|\\s+(mười)(?:\\s+(' + S2 + '))?)?' + D), (m, a, b, c, d, e) => SO1[a.toLowerCase()] * 100 + (b ? soCua(b, c) : d ? soCua('', e) : 0)],
    [RE(G + '(' + S1 + ')\\s+mươi(?:\\s+(' + S2 + ')(?!\\s+(?:trăm|mươi)))?' + D), (m, a, b) => soCua(a, b)],
    [RE(G + 'mười\\s+(' + S2 + ')' + D), (m, b) => soCua('', b)],
    [RE('(?<!\\d\\s|' + S1.split('|').map(x => x + '\\s').join('|') + ')' + G + '(tầng|t|lầu)(\\s+)(' + S1 + '|mười)(?!\\s+\\d{4})' + D), (m, t, c, n) => t + c + (SO1[n.toLowerCase()] || 10)],
    [RE('((?:tầng|lầu)\\s+\\d+(?:\\s*(?:,|và|đến|tới|-|–)\\s*\\d+)*\\s*(?:,|và|đến|tới|-|–)\\s*)(' + S1 + '|mười)(?!\\s+(?:(?:' + DEM + ')' + D + '|\\d{4}))' + D), (m, t, n) => t + (SO1[n.toLowerCase()] || 10)],
    [RE('(?<!\\p{L})cấp\\s+(một|hai|ba|bốn)' + D), (m, c) => m.slice(0, 4) + SO1[c.toLowerCase()]], [RE(G + '(?:hơn|gần|được|để|khoảng)\\s+chục(?=\\s+(?:chiếc|xe|mét|m|phòng|người|phút))'), (m) => m.replace(/(được|để)\s+chục/iu, '$1 khoảng chục').replace(/chục/iu, '10')], [/(?<!\p{L})ba Đình(?!\p{L})/gu, () => 'Ba Đình'], [RE(G + 'ba\\s+gác' + D), () => '3 gác'],
    [RE(G + '(' + S3 + '|mười)(?=\\s+(?:' + DEM + ')' + D + ')'), (m) => SO1[m.toLowerCase()] || 10],
    [RE(CHAN_NAM + G + 'năm(?=\\s+(?:' + DEM + ')' + D + ')'), () => 5],
  ];
  const TEN_SO = /(?<!\p{L})(?:(?:Hai|Ba|Năm|Bốn|Bảy|Tám|Chín|Mười|Một)(?=\s+\p{Lu}\p{Ll})|(?:một|1) (?:phần(?! \d)|bên(?! \d)|đường|ngày không xa|khu(?! \d)|trung tâm)|hai bà trưng|(?:năm|tháng|ngày) một)(?!\p{L})/gu;
  const boSoChu = (l) => { const cat = []; let t = l.replace(TEN_SO, (m, i, c) => (/^(?:Hai|Ba|Năm|Bốn|Bảy|Tám|Chín|Mười|Một)$/u.test(m) && !/(?:gần|ra|phố|quận|đường|hồ|ga|ngõ|cạnh|tại|–|-|,)\s*$/iu.test(c.slice(0, i))) ? m : (cat.push(m), '\u0001' + (cat.length - 1) + '\u0002'));
    for (let v = 0; v < 2; v++) for (const [re, f] of BO_SO) t = t.replace(re, f); t = t.replace(/(\d)\s*mét vuông(?!\p{L})/giu, '$1m²').replace(/(\d)\s+(?:mét|m)(²|2)?(?![\p{L}\d²])/giu, (m, a, b) => a + 'm' + (b ? '²' : '')); t = t.replace(/(tầng \d+) (?=\d+ (?:phòng|vệ sinh|căn|thoáng|ban công)(?!\p{L}))/giu, '$1: '); return t.replace(/\u0001(\d+)\u0002/g, (_, i) => cat[+i]); };
  const boKhoe = (l) => l.replace(/(?<=\S.*)(?:(?:cực|rất|siêu)(?: kỳ)?\s+)?đắc địa(?!\p{L})/giu, (m, i, c) => /vị trí\s*$/iu.test(c.slice(0, i)) && /^\s*[,.]|^\s*$/.test(c.slice(i + m.length)) ? m : 'đẹp').replace(/(?<!\p{L})(mặt ngõ|mặt phố|mặt đường|phân lô|khu vực|khu|phố) vip(?: nhất(?: phố)?)?(?!\p{L})/giu, '$1').replace(/,\s*(?:nằm ở |tại )?(?:vị trí (?:đắc địa|vàng|kim cương|quyền lực|mạnh mẽ)|khu vực sang trọng)(?=\s*(?:[,.]|$))/giu, '').replace(/(hiện đại) (?:cực|siêu) tiện(?!\p{L})/giu, '$1, tiện')
    .replace(/(?<!\p{L})(?:cực kỳ|cực kì|cực|siêu|rất|vô cùng)\s+(?=(?:đẹp|cao|hiếm|tốt|thoáng|rộng|gần|tiện|thuận tiện|sang|to|lớn|giá trị)(?!\p{L}))/giu, (m, i, c) => /^rất/iu.test(m) && !/^rất\s+(?:đẹp|hiếm|sang)/iu.test(c.slice(i)) ? m : '')
    .replace(/(?<!\p{L})rất (cao cấp)/giu, '$1').replace(/(?<!\p{L})(nội thất|đồ đạc|thiết kế|không gian|phòng khách) (?:sang trọng|sang xịn|xịn sò|xịn|đẳng cấp|long lanh|lung linh)(?!\p{L})/giu, '$1 đẹp').replace(/(thang máy|bếp|tủ|sàn|cửa) (?:xịn sò|xịn|sang xịn)(?!\p{L})/giu, '$1')
    .replace(/(khu vực|vị trí) sang trọng(?!\p{L})/giu, '$1').replace(/,\s*sang trọng(?=[,.]|$)/giu, '').replace(/(đẹp|đẹp mắt) (?:long lanh|lung linh|mê ly|không tì vết)(?!\p{L})/giu, '$1').replace(/view hồ tuyệt(?!\p{L})(?! vời| đẹp)/giu, 'view hồ')
    .replace(/kinh doanh (?:vô địch|vô đối|đỉnh cao|đỉnh)(?!\p{L})/giu, (m) => m === m.toUpperCase() ? 'KINH DOANH TỐT' : m.slice(0, 10) + ' tốt')
    .replace(/\s*[–-]\s*vị trí (?:vàng|kim cương|đắc địa|đỉnh)(?!\p{L})(?=\s+\d)/giu, ' –').replace(/(vị trí|lô góc|phố|trung tâm|quỹ đất)(?: lô góc)? (?:đắc địa|vàng|kim cương|hiếm có|hiếm|bậc nhất|siêu đẹp)(?!\p{L})/giu, (m, a) => /lô góc/iu.test(m) && !/^lô góc/iu.test(a) ? a + ' lô góc' : a)
    .replace(/,\s*hiếm (?:có )?(?:trong|tại|ở) [^,.\n]*/giu, '').replace(/\s*(?<!\p{L})(?:hiếm có|có một không hai|độc nhất vô nhị|bậc nhất|nhất phố|số 1 khu vực)(?!\p{L})(?:\s+(?:trong|tại|ở)?\s*(?:khu vực|quận [\p{Lu}][\p{L}]*(?: \p{Lu}\p{L}*)*))?/gu, '').replace(/^HIẾM (?=BÁN )/u, '')
    .replace(/[ \t]{2,}/g, ' ').replace(/\s+([,.;])/g, '$1');
  const donTro = (l) => { const d = /^[^\p{L}\d]*/u.exec(l)[0], cham = /\.\s*$/.test(l), g = l.slice(d.length).replace(/\.\s*$/, '').split(/,\s+/).filter(v => !/^(?:vị trí|phố|trung tâm|khu|khu vực)$/iu.test(v.trim())); if (!g.length) return null; const s = g.join(', '); return d + s.charAt(0).toUpperCase() + s.slice(1) + (cham ? '.' : ''); };
  const VE_DUA = /^(?:(?:cùng |cả nhà |mình |nào )*hái hoa(?: \p{L}+){0,3}|(?:ông )?mặt trời luôn|chia (?:xi[ềêeè]n|xèng)[^,.]*|(?:(?:a\s?e|ace?|anh em|anh chị em|các bác)\s+)?(?:làm\s+)?(?:tuân\s+)?(?:theo\s+)?(?:đúng\s+)?quy định(?: của)?(?: công ty)?)(?:\s+(?:nhé|nhá|nha|nhen|ạ))*$/iu;
  const QUAN_THUONG = /(?<!\p{L})(?:đống đa|ba đình|hoàn kiếm|hai bà trưng|cầu giấy|tây hồ|hoàng mai|long biên|hà đông|bắc từ liêm|nam từ liêm)(?!\p{L})/gu, hoaTu = (s) => s.replace(/(?<!\p{L})\p{Ll}/gu, c => c.toUpperCase());
  function nghiemTuc(l) {
    if (SDT.test(l)) return l;
    let t = l.replace(/vỉa hè\s+(?:rất\s+|siêu\s+)?(?:rộng(?: rãi)?\s+)?(?:(?:lát\s+)?đá bóng|lát đá(?! \p{L}))(?:\s+(?:rộng rãi|rộng|thoải mái|thoáng|được|luôn))*(?!\p{L})/giu, (m) => m.slice(0, 6) + (/rộng rãi/iu.test(m) ? ' rộng rãi' : ' rộng'))
      .replace(/\s*(?:tuyệt vời\s+)?ông mặt trời(?:\s+luôn)?(?!\p{L})/giu, '').replace(/\s+thì\s+(?:quá|siêu|cực)\s+là\s+/giu, ', ').replace(/(?<!\p{L})(?:quá|siêu|cực)\s+là\s+/giu, '')
      .replace(/(?<![,.;])\s+chia (?:xi[ềêeè]n|xèng)(?:\s+m[ừùu])?(?!\p{L})/giu, '');
    for (let v = 0; v < 2; v++) t = t.replace(/\s+(?:lun|thui|mừ|hihi|hehe|hì hì)(?=\s*(?:[,.!;]|$))/giu, '');
    const d = /^[^\p{L}\d]*/u.exec(t)[0], cham = /\.\s*$/.test(t), ve = t.slice(d.length).replace(/[.\s]+$/, '').split(/,\s+/), giu = ve.filter(x => !VE_DUA.test(x.trim()));
    if (giu.length < ve.length) { if (!giu.length) return null; t = d + giu.join(', ') + (cham ? '.' : ''); }
    if (t === l) return l;
    t = t.replace(QUAN_THUONG, hoaTu).replace(/(?<!\p{L})(phố|đường) (\p{Ll}+ \p{Ll}+)(?=\s*(?:,|$))/giu, (m, a, b) => a + ' ' + hoaTu(b));
    return d + t.slice(d.length).replace(/^\p{Ll}/u, c => c.toUpperCase());
  }
  const soTP = (s) => +String(s).replace(',', '.');
  const docSoTT = (dong, dt) => { for (const m of (' ' + String(dong || '').normalize('NFC').split('\n')[0]).matchAll(/\s(\d+(?:[.,]\d+)?)\/(\d+(?:[.,]\d+)?)(?=\s*(?:m2|m²)?\s)/giu)) { const a = soTP(m[1]), b = soTP(m[2]); if (a >= 6 && b > a && b / a <= 3 && (!dt || Math.abs(dt - a) < 1 || Math.abs(dt - b) < 1)) return { so: a, th: b }; } return null; };
  function haiDT(bai, c) {
    if (!bai || !c || !(c.th > c.so)) return bai;
    const N = (n) => String(n).replace('.', '[.,]') + '(?:[.,]0+)?\\s*m(?:²|2)?(?![\\p{L}\\d²])', re = (s) => new RegExp(s, 'iu'), hai = '(?:' + N(c.th) + '|' + N(c.so) + ')', L = String(bai).split('\n');
    let k = L.findIndex((l, i) => i && re('^\\+\\s*(?:tổng )?(?:diện tích|dt)(?: đất)?\\s*:?\\s*' + hai + '(?=\\s*(?:[,.;–-]|$))').test(l)); if (k < 0) k = L.findIndex((l, i) => i && re('^\\+\\s*' + hai + '(?=\\s*(?:[,.;]|\\d+ tầng|$))').test(l));
    if (k < 0) {
      const than = L.slice(1).join('\n'), co = (n) => re('(?<![\\d.,])' + N(n)).test(than); if (co(c.so) === co(c.th)) return bai;
      const n = co(c.th) ? c.th : c.so, i = L.findIndex((l, q) => q && re('(?<![\\d.,])' + N(n)).test(l)), so = (v) => (/\d\.\d/.test(L[i]) ? String(v) : String(v).replace('.', ',')) + 'm²';
      L[i] = L[i].replace(re('(?<![\\d.,])' + N(n)), (m) => n === c.th ? m + (/thực tế|sử dụng/iu.test(L[i]) ? '' : ' thực tế') + ' (trên sổ ' + so(c.so) + ')' : m + ' trên sổ (thực tế ' + so(c.th) + ')'); return L.join('\n');
    }
    const cu = L[k], vn = (n) => /\d\.\d/.test(bai) && !/\d,\d/.test(bai) ? String(n) : String(n).replace('.', ','), kc = /\d m²/.test(cu) ? ' m²' : 'm²';
    const thua = re('^\\+\\s*(?:diện tích|dt)\\s*(?:đất )?(?:trên |trong )?sổ(?: đỏ| hồng)?\\s*(?:là|:)?\\s*' + N(c.so) + '(?:\\s*,?\\s*(?:diện tích )?(?:sử dụng |xây )?thực tế(?: sử dụng)?\\s*(?:là|:|khoảng)?\\s*' + N(c.th) + ')?\\s*\\.?$');
    const K = L.filter((l, i) => i === k || !i || !thua.test(l)), j = K.indexOf(cu), noi = K.some((l, i) => i && i !== j && re('(?:sổ|diện tích|thực tế)[^\\n]*(?<![\\d.,])' + N(c.so)).test(l));
    K[j] = cu.replace(re('^(\\+\\s*)(?:(?:tổng )?(?:diện tích|dt)(?: đất)?\\s*:?\\s*)?' + hai + '(?=(\\s*\\d+ tầng)?)'), (m, d, t) => d + (noi ? 'Diện tích sử dụng thực tế ' : 'Diện tích trên sổ ' + vn(c.so) + kc + ', sử dụng thực tế ') + vn(c.th) + kc + (t ? ',' : ''));
    return K.join('\n');
  }
  function chuanChu(chu) {
    return String(chu == null ? '' : chu).split('\n').map((l, i) => {
      if (i && l.trim()) { l = nghiemTuc(l); if (l === null) return null; }
      l = boSoChu(l).replace(CHU_SO, (m, c, muoi, d, le) => le ? SO1[le.toLowerCase()] : (c ? SO1[c.toLowerCase()] * 10 : 10) + (d ? SO1[d.toLowerCase()] : 0)).replace(HO_TEN, (m) => m.charAt(0).toUpperCase() + m.slice(1)).replace(/(nhà cấp) bốn/giu, '$1 4'); l = suaPho(l); { const k = boKhoe(l); if (k !== l) l = i ? donTro(k) : k.replace(/[\s–-]+$/, ''); if (l === null) return null; } if (i) { l = nheKhoe(l);
        if (/(?<!\p{L})(?:ngay|tại|nằm ở)\s*,/iu.test(l)) { const v = l.split(/\s*,\s+/), co = new Set(), g = v.filter((x, k) => { const n = x.replace(/^\+\s*/, '').replace(/[.\s]+$/, '').toLowerCase(); if (/^(?:nhà\s+)?(?:nằm\s+)?(?:ngay|tại|nằm ở)$/u.test(n) || co.has(n)) return false; co.add(n); return true; }); if (g.length && g.length < v.length) l = (/^\+/.test(l) && !/^\+/.test(g[0]) ? '+ ' : '') + g.join(', ').replace(/([^.])$/, /\.\s*$/.test(l) ? '$1.' : '$1'); } }
      if (!i || !new RegExp(KHOE.source, 'iu').test(l)) return l;
      const d = /^[^\p{L}\d]*/u.exec(l)[0], cham = /\.\s*$/.test(l), ve = l.slice(d.length).replace(/\.\s*$/, '').split(/,\s+/).map(v => { if (!new RegExp(KHOE.source, 'iu').test(v)) return v;
        const n = v.replace(KHOE, ' ').replace(/\s+/g, ' ').trim(); return n.split(' ').length < 3 || /^(?:vị trí|định nghĩa|công năng|dòng tiền|kinh doanh|đầy đủ|căn nhà|ngôi nhà|nhà)\s*\S*$/iu.test(n) || /(?<!\p{L})(?:tại|về|là|và|với|có)$/iu.test(n) || /^định nghĩa/iu.test(n) ? (/nội thất/iu.test(n) ? n : '') : n; }).filter(Boolean);
      if (!ve.length) return null; const s = ve.join(', '); return d + s.charAt(0).toUpperCase() + s.slice(1) + (cham ? '.' : '');
    }).filter(l => l !== null).join('\n');
  }
  const PHU = /(?:chưa|tương lai|sẽ|tiềm năng|không|có thể|chờ|sắp|dự kiến|để|tiện|hợp|đang làm|quy hoạch)[^,.;]{0,24}$/iu, XA = /(?:cách|ra|gần|cạnh|sát|tới|đến|sau|vài|chỉ|\d\s*(?:m|mét|phút))[^,.;]{0,24}$/iu, bangSo = (s) => +String(s).replace(',', '.');
  function yManh(chu, x) {
    const t = String(chu).replace(/^\+\s*/gm, ''), can = x.cat === 'chungcu' || x.cat === 'tapthe', ra = {}, tim = (k, re, lam, chan) => { if (ra[k]) return; for (const m of t.matchAll(re)) { const tr = t.slice(0, m.index).split('\n').pop(), ca = tr + t.slice(m.index).split('\n')[0]; if (PHU.test(tr) || (chan && chan(tr, ca, m))) continue; const v = lam(m); if (v) { ra[k] = v; return; } } };
    tim('tien', /(?<![\d,.–-])(\d+(?:[,.]\d+)?(?:\s?[–-]\s?\d+(?:[,.]\d+)?)?)\s*(triệu|tr|tỷ)\s*(?:\/|mỗi|một|1)\s*(?:1\s*)?(tháng|năm)/giu, (m) => (/^\s*\(?\s*chưa trừ/iu.test(m.input.slice(m.index + m[0].length)) || /doanh thu/iu.test(m.input.slice(0, m.index).split('\n').pop()) && !/dòng tiền/iu.test(m.input.slice(0, m.index).split('\n').pop()) ? 'doanh thu ' : 'dòng tiền ') + m[1].replace(/\s/g, '') + ' ' + (/^tr/i.test(m[2]) ? 'triệu' : 'tỷ') + '/' + m[3].toLowerCase(), (tr, ca) => /(?:mỗi|1|một|từng)\s+(?:phòng|căn|sàn|tầng)|\/\s*(?:phòng|căn|sàn)|(?<!chưa trừ (?:chi )?)phí|thu nhập|(?<!\p{L})(?:trước (?:đây|cho|kia)|nhu cầu|phù hợp|dự kiến)|^\s*(?:công năng\s*:\s*)?tầng\s*\d+\s*:/iu.test(ca) || /tầng\s*\d+[^,.;]*(?:cho )?thuê[^,.;]*$/iu.test(tr) || (/^[\s+-]*tầng\s*\d+\s+[^.;]*thuê[^.;]*$/iu.test(tr) && !/cả (?:nhà|tòa)|toàn bộ|tổng|tòa nhà/iu.test(tr)) || !/thuê|dòng tiền|doanh thu|thu/iu.test(ca));
    tim('phong', /(?<![\d,.–-])(\d+)\s*(?:phòng|căn)(?: hộ)? (?:cho thuê |ngủ )?khép kín/giu, m => +m[1] >= 5 && +m[1] < 100 ? m[1] + ' phòng khép kín' : '', (tr) => /(?:mỗi|1|một|từng)\s+(?:tầng|sàn)[^,.;]*$|tầng\s*\d[^,.;]*$/iu.test(tr));
    if (!can) tim('goc', /(?:lô|căn|nhà) góc(?!\p{L})/giu, () => 'lô góc'); else tim('goc', /căn góc(?!\p{L})/giu, () => 'căn góc');
    tim('mat', /(?<!\d)([2-4]) (?:mặt )?thoáng/giu, m => m[1] + ' mặt thoáng');
    if (!can) {
      tim('oto', /ô tô (?:tránh|vào (?:tận )?nhà|đỗ (?:tận )?cửa|đỗ ngày đêm|đỗ trước cửa)/giu, m => { const s = m[0].toLowerCase(); return /tránh/.test(s) ? 'ô tô tránh' : /vào/.test(s) ? 'ô tô vào nhà' : 'ô tô đỗ cửa'; }, (tr, ca, m) => XA.test(tr) || /^\s*(?:(?:nhau|được|nhau được)\s+)?(?:cách|gần|\d|chỉ \d|khoảng)/iu.test(ca.slice(tr.length + m[0].length)));
      tim('phodi', /cách (?:mặt )?phố[^,.;\n\d]{0,14}(\d+)\s*(?:m|mét)(?!\p{L}|²)/giu, m => +m[1] <= 200 ? 'cách phố ' + m[1] + ' m' : '');
      tim('phodi', /vài bước(?: chân)?[^,.;\n]{0,10} ra (?:mặt )?phố|cách (?:mặt )?phố (?:chỉ )?vài bước/giu, () => 'vài bước ra phố');
      tim('thang', /thang máy/giu, () => 'có thang máy', (tr) => /(?:ô|chừa|lắp|làm|hố|vị trí|gần)[^,.;]{0,14}$/iu.test(tr));
      tim('ham', /(?:có|1|2) (?:tầng )?hầm(?!\p{L})|tầng hầm/giu, () => 'có tầng hầm'); tim('gara', /gara(?: ô tô)?/giu, () => 'có gara');
      tim('viahe', /vỉa hè(?: rộng| lớn| to)?/giu, m => /rộng|lớn|to/i.test(m[0]) ? 'vỉa hè rộng' : 'có vỉa hè', (tr) => XA.test(tr) || x.type !== 'Mặt phố'); tim('hau', /nở hậu/giu, () => 'nở hậu');
      if (x.front >= 5) ra.mt = 'mặt tiền ' + String(x.front).replace('.', ',') + ' m'; }
    tim('thue', /đang (?:có khách |cho )(?:[^,.;\n]{0,14})?thuê/giu, () => ra.tien ? '' : 'đang cho thuê', (tr) => /tầng\s*\d[^;]*$/iu.test(tr));
    tim('kd', /kinh doanh (?:tốt|sầm uất|đa ngành|mọi mặt hàng|ngày đêm|đỉnh|đông)/giu, () => 'kinh doanh tốt', (tr) => XA.test(tr) || /cách [^,.;]*$/iu.test(tr)); tim('view', /view (hồ|công viên|sông|vườn hoa)/giu, m => 'view ' + m[1].toLowerCase());
    tim('nt', /(?:full|đầy đủ|đủ|toàn bộ|trọn bộ) nội thất|nội thất (?:đầy đủ|đủ|full)/giu, () => 'đủ nội thất'); tim('ongay', /(?:về|vào|dọn vào|dọn về) ở (?:được )?(?:ngay|luôn)|ở được (?:ngay|luôn)/giu, () => 'về ở ngay');
    if (can && x.rooms) ra.rooms = String(x.rooms).replace(/(\d)\s*ngủ/, '$1 phòng ngủ').split(',')[0]; tim('bancong', /ban công rộng|(\d) ban công/giu, m => m[0].toLowerCase());
    if (ra.tien || ra.thue) delete ra.ongay;
    return ra;
  }
  function diemManh(chu, x) {
    const ra = yManh(chu, x), can = x.cat === 'chungcu' || x.cat === 'tapthe';
    const loai = can ? 'can' : /CCMN|khách sạn/i.test(x.type || '') ? 'toa' : /mặt phố|văn phòng/i.test(x.type || '') ? 'pho' : 'nha';
    const TT = { toa: 'tien phong thang goc oto mat phodi thue mt nt hau', pho: 'goc tien mat mt viahe thang ham kd view thue oto nt hau', nha: 'oto goc phodi mat gara thang mt view tien hau ongay nt kd thue', can: 'goc rooms view mat nt ongay bancong tien' }[loai].split(' ');
    return TT.map(k => ra[k]).filter(Boolean);
  }
  const PHOS = () => (typeof module === 'object' && module.exports ? require('./ten-pho.js') : g.TenPho) || { sua: (t) => t, co: () => false };
  const DONG_TANG = /^[-+]\s*(?:các\s+)?(?:tầng|t)\s*\d+(?:\s*(?:[-–‑,]|và|đến)\s*(?:tầng\s*)?\d+)*(?!\d|\s*(?:phòng|căn|m|thoáng))/iu, VT_TAT = /^(?:WC|VS|PN|CCMN|CHDV|PCCC|TTTM|KĐT|KTT|BĐS|TT|SH|UBND|THCS|THPT|GPXD|ĐH|ĐHQG|HN|VP|TDTT|BTCT|NOXH|CC|CT\d*|HH\d*|VIP|KTX|TP|HĐMB|VNPT|MB|BIDV|FPT|VTV|EVN)$/u;
  const thuongHoa = (l) => l.replace(/(?<![\p{L}\d])\p{Lu}{2,}(?:\s+\p{Lu}+)*(?![\p{L}\d])/gu, (m, i, c) => {
    const w = m.split(/\s+/); if (w.every(x => VT_TAT.test(x)) || !w.some(x => /[^A-ZĐ]/u.test(x) && /[AEIOUYĂÂÊÔƠƯÀ-Ỹ]/u.test(x))) return m; if (w.some(x => VT_TAT.test(x))) return w.map(x => VT_TAT.test(x) ? x : thuongHoa(x)).join(' ');
    const ten = w.map(x => x[0] + x.slice(1).toLowerCase()).join(' '); if (w.length > 1 && (PHOS().co(ten) || new RegExp('^(?:' + QUAN_RE + ')$', 'iu').test(ten))) return ten; const t = m.toLowerCase(); return /^[-+\s]*$/.test(c.slice(0, i)) ? t[0].toUpperCase() + t.slice(1) : t; });
  const boLienKhoi = (l) => l.replace(/^([-+]\s*)từ tầng \d+ liền khối (?:với|có) (?=\p{Ll})/iu, '$1').replace(/^([-+]\s*)(\p{Ll})/u, (m, a, b) => a + b.toUpperCase()).replace(/((?:từ\s+)?tầng\s+\d+(?:\s*(?:[-–‑,]|và|đến)\s*\d+)*)\s*(?:xây |thiết kế |thông )?liền khối\s*(?:với|có|gồm)?\s*,?\s*(?:có|gồm)?\s*/giu, '$1: ').replace(/,?\s*(?:xây |thiết kế |kết cấu )?(?<!\p{L})liền khối(?!\p{L})/giu, '').replace(/^([-+]\s*)?từ (tầng \d+):\s*(?=\d+ (?:phòng )?ngủ)/iu, '$1Từ $2: tổng ');
  const goTang = (t) => /(?:tầng\s*\d.*){2}/iu.test(t) ? t.split(/;\s*/).map((v, i) => v.replace(/(tầng\s*\d+)–(\d+), (\d+)(?=\s+mỗi)/giu, (m, a, b, c) => +c === +b + 1 ? a + '–' + c : m).replace(/(?<!\p{L})từ tầng\s*(\d+)\s*đến\s*(?:tầng\s*)?(\d+)/giu, 'tầng $1–$2').replace(/(?<!\p{L})các (tầng\s*\d)/giu, '$1').replace(/(tầng\s*)(\d+(?:\s*,\s*\d+)+)(?!\d|\s*phòng)/giu, (m, a, b) => { const n = b.match(/\d+/g).map(Number); return n.length > 2 && n.every((v, q) => !q || v === n[q - 1] + 1) ? a + n[0] + '–' + n[n.length - 1] : m; }).replace(/^mỗi (tầng\s*\d+(?:\s*[,–‑-]\s*\d+)+)\s+/iu, '$1 mỗi tầng ')
    .replace(i || /công năng/iu.test(v) ? /^((?:công năng(?: \p{L}+){0,2}? gồm )?)([^:;,]{3,40}?)\s+(?:nằm |đặt )?ở (tầng\s*\d+)$/iu : /$^/, (m, a, b, c) => (a ? 'Công năng: ' : '') + c + ': ' + b)).join('; ') : t;
  function tachTang(L, soTang) {
    const ra = [], tang = []; let cho = -1, tong = +soTang || 0;
    for (const l of L) {
      const than = goTang(l.replace(/^[-+]\s*/, '')), m = /^(.*?)(?=(?<!\p{L})(?:các\s+)?tầng\s*\d)/iu.exec(than), dau = m ? m[1] : '';
      const nhan = /^(?:nhà\s+(?:có\s+|gồm\s+)?)?(?:\d+\s*tầng\s*)?(?:công năng|thiết kế|cấu trúc|cấu tạo|phân bố|bố trí|kết cấu|căn gồm|nhà gồm)?(?:\s*(?:gồm|có|nhà|các tầng|từng tầng|đầy đủ|cụ thể|chi tiết|sử dụng|thiết kế|hợp lý|như sau))*\s*(?:\d+\s*tầng)?\s*[:,]?\s*$/iu.test(dau);
      if (/^thiết kế:\s*từng tầng\.?$/iu.test(than)) continue;
      if (/^thiết kế:\s*\d+\s*tầng\.?$/iu.test(than)) { tong = tong || +/\d+/.exec(than)[0]; if (cho < 0) cho = ra.length; continue; }
      if (m && nhan && /^(?:các\s+)?tầng\s*\d+(?:\s*(?:[-–‑,]|và|đến)\s*(?:tầng\s*)?\d+)*(?!\s*(?:thoáng|m(?!\p{L})))/iu.test(than.slice(dau.length))) {
        const st = /(\d+)\s*tầng/iu.exec(dau); if (st) tong = tong || +st[1];
        const v = than.slice(dau.length).replace(/[.\s]+$/, '').split(/\s*[;.]\s+(?=(?:các\s+)?(?:tầng|tum|hầm|trệt|sân thượng))|,\s+(?=tầng\s*\d+(?:\s*[-–‑]\s*\d+)?\s*(?::|là|gồm|có|\p{Ll}))/iu), gop = [];
        for (const x of v) { const p = gop[gop.length - 1]; if (p && /^(?:các\s+)?tầng\s*\d+(?:\s*[,–‑-]\s*\d+)*$/iu.test(p)) gop[gop.length - 1] = p + ', ' + x.replace(/^tầng\s*/iu, ''); else gop.push(x); }
        const ok = gop.every(x => /^(?:các\s+)?(?:tầng\s*\d|tầng lửng|tum|hầm|trệt|sân thượng)/iu.test(x)) && (gop.length > 1 || /^(?:các\s+)?tầng\s*\d+(?:\s*(?:[-–‑,]|và|đến)\s*(?:tầng\s*)?\d+)*\s*(?::|là |gồm |có |mỗi |\p{Ll})/iu.test(gop[0]));
        if (ok) { if (cho < 0) cho = ra.length; tang.push(...gop); continue; } }
      ra.push(l);
    }
    if (!tang.length) return cho >= 0 ? (ra.splice(cho, 0, '+ Thiết kế: ' + tong + ' tầng'), ra) : ra;
    const D = tang.map(x => { const k = /^(?:các\s+)?(tầng\s*\d+(?:\s*(?:[-–‑,]|và|đến)\s*(?:tầng\s*)?\d+)*|tầng lửng|tum|hầm|trệt|sân thượng)\s*(?:của (?:căn )?nhà(?!\p{L})\s*)?(?::|là(?!\p{L})|gồm(?!\p{L})|bao gồm|được bố trí|bố trí|có(?!\p{L}|\s+thể))?\s*(?:gồm(?!\p{L})|có(?!\p{L}|\s+thể))?\s*[:,]*\s*(.*)$/iu.exec(x); if (!k) return '- ' + x; const n = k[1].replace(/\s+/g, ' ').replace(/\d+(?:\s*(?:[-–‑,]|và)\s*\d+)+/u, q => { const a = q.match(/\d+/g).map(Number); return a.length > 2 && a.every((v, i) => !i || v === a[i - 1] + 1) ? a[0] + '–' + a[a.length - 1] : q; }).replace(/^./u, c => c.toUpperCase()), nd = k[2].replace(/^\p{Lu}(?=\p{Ll})/u, c => c.toLowerCase()).replace(/(\d+) phòng ngủ(?=\s*(?:[+,;.]|$|và|\d|wc|vệ sinh))/giu, '$1 ngủ').replace(/(?<!\p{L})(?:wc|ưc)(?!\p{L})/giu, 'WC'); return '- ' + n + (nd ? ': ' + nd : ''); });
    const cao = Math.max(...tang.flatMap(x => (/^(?:các\s+)?tầng\s*([\d\s,–‑-]+)/iu.exec(x) || ['', ''])[1].match(/\d+/g) || []).map(Number), 0), so = Math.max(tong, cao);
    const them = [];
    for (let i = 0; i < D.length; i++) { const nh = D[i].split(':')[0], k = D.findIndex((y, q) => q > i && y.split(':')[0] === nh); if (k > 0) { if (D[k].length > D[i].length && !/tầng/iu.test(D[k].slice(nh.length)) || /tầng/iu.test(D[i].slice(nh.length))) [D[i], D[k]] = [D[k], D[i]];
      const con = D.filter((_, q) => q !== k).join(' ').toLowerCase().replace(/vệ sinh/g, 'wc'), bo = D[k].slice(nh.length + 1).split(/,\s+(?=(?:các )?tầng)/iu).filter(v => { const y = v.toLowerCase().replace(/vệ sinh/g, 'wc').replace(/[^\p{L}\d]+/gu, ' ').split(' ').filter(w => w.length > 1 && !/^(?:các|tầng|trên|gồm|có|và|với|cùng|mỗi|là|phòng|rộng|rãi|nhiều|kèm|đủ|để)$/.test(w)); return y.some(w => !con.includes(w)); });
      D.splice(k, 1); if (bo.length) them.push(...bo.map(v => { v = v.trim(); return /^(?:các )?tầng/iu.test(v) ? '+ ' + v[0].toUpperCase() + v.slice(1) + '.' : '+ ' + nh.slice(2) + ' có ' + v + '.'; })); i--; } }
    if (D.length < 2) ra.splice(cho, 0, ...D.map(x => '+ ' + x.slice(2).replace(/[.\s]*$/, '.'))); else ra.splice(cho, 0, '+ Thiết kế: ' + (tong || cao >= 3 ? so + ' tầng' : 'từng tầng'), ...D, ...them); return ra;
  }
  const khoaY = (s) => ' ' + s.toLowerCase().replace(/(?<!\p{L})(?:hai)(?!\p{L})/giu, '2').replace(/[^\p{L}\d]+/gu, ' ').trim() + ' ', SO_LIEU = /^[-+]\s*(?:diện tích|giá|pháp lý|thiết kế:|tầng\s*\d)/iu;
  function boTrung(L) {
    const xa = /(?<!\p{L})(?:cách|ra|gần|cạnh|sát|tới|đến|chưa|không|tương lai|sẽ|chờ)(?!\p{L})[^,.;]{0,24}$/iu, K = L.map(khoaY);
    const ra = L.map((l, i) => { if (!i || SDT.test(l) || SO_LIEU.test(l)) return l; if (K.slice(1, i).includes(K[i])) return null;
      let d = /^[-+]\s*/.exec(l), cham = /\.\s*$/.test(l), v = l.slice(d ? d[0].length : 0).replace(/[.\s]+$/, '').split(/,\s+/), kv = v.map(khoaY), goc = kv; kv = kv.map(s => s.replace(/^ (?:nhà có|có sẵn|có|đất|nhà)(?= \p{L}+ \p{L})/u, '').replace(/^ có(?= (?:gara|hầm) $)/u, ''));
      const giu = v.filter((x, k) => { const n = goc[k].trim().split(' ').length; if (n > 5 || !kv[k].trim() || /^ \d+ $/.test(goc[k])) return true;   /* "Bán tầng 3, 4, 5": số tầng không phải ý trùng */
        if (/^ mặt tiền \d/u.test(kv[k]) && L.some((y, q) => q && q !== i && /^[-+]\s*diện tích/iu.test(y) && K[q].includes(kv[k]))) return false;
        if (kv.some((y, q) => q !== k && y.includes(kv[k]) && (y !== kv[k] || q < k) && !xa.test(y.slice(0, y.indexOf(kv[k]))))) return false; if (n < 2) return true;
        return !L.some((y, q) => { if (!q || q === i || L[q] === null || !K[q].includes(kv[k])) return false; if (K[q] === K[i]) return false; const c = K[q].slice(0, K[q].indexOf(kv[k])); return !xa.test(c) && (K[q].length > K[i].length || (K[q].length === K[i].length && q < i)); }); });
      if (giu.length === v.length) return l; if (!giu.length) return null; const t = giu.join(', '); return (d ? d[0] : '') + t[0].toUpperCase() + t.slice(1) + (cham ? '.' : ''); });
    return ra.filter(l => l !== null);
  }
  const DEM_Y = /^(?:nhà|toà nhà|tòa nhà|tòa|toà|căn hộ|căn nhà|căn|xây|xây dựng|hiện trạng|hiện tại|hiện|đang|có|gồm|bao gồm|bao|thiết kế|bố trí|công năng|tổng|tổng cộng|được|và|với|là|cao|số|đã|thực tế|nội thất|riêng biệt|rộng rãi|hợp lý|\s|[+,.:;&–-])+$/iu;
  const XA_NGO = /(?<!\p{L})(?:cách|ra|gần|cạnh|sát|tới|đến|chưa|không|sau|cuối|đầu)(?!\p{L})[^,.;]{0,24}$/iu;
  function moKyHieu(bai) {
    const L = String(bai == null ? '' : bai).split('\n'), can = /căn hộ|tập thể|chung cư(?! mini)|officetel/iu.test(L[0]);
    return L.map((l, i) => { if (!i || !l.trim() || SDT.test(l)) return l; let n = l; const D = '(?<![\\p{L}\\d.,/-])(?<!(?:tòa|toà|nhà|tháp|sảnh|lô|số)\\s)';
      if (can) n = n.replace(new RegExp(D + '([1-9])\\s?P?N\\s*[-,+/&]?\\s*([1-9])\\s?(?:WC|VS|W|NVS)(?![\\p{L}\\d])', 'giu'), '$1 phòng ngủ, $2 vệ sinh').replace(new RegExp(D + '([1-9])\\s?N(?=\\s*(?:$|[,.;:+)/&]|\\s(?:và|\\d)))', 'giu'), '$1 phòng ngủ');
      return n.replace(/(?<![\p{L}\d.,/-])([1-9])\s?PN(?![\p{L}\d])/giu, '$1 phòng ngủ').replace(/(?<![\p{L}\d.,/-])([1-9])\s?(?:VS|WC)(?![\p{L}\d])/giu, '$1 vệ sinh'); }).join('\n');
  }
  const KHAC_TANG = /hầm|(?<!\p{L})tum(?!\p{L})|lửng|tầng nổi|(?<!\p{L})khối(?!\p{L})|bên cạnh|hàng xóm|\d\s*m?[²2]?\s*x\s*\d/iu, KHAC_TRUOC = /(?:móng|phép|quy hoạch|đập|có thể|(?<!\p{L})lên|nhu cầu|được xây|xây được|hợp xây|để xây|về xây|xây lại)(?!\p{L})[^.;]{0,30}$/iu;
  const TIEN_T = /(\d+(?:[.,]\d+)?(?:\s*[–-]\s*\d+(?:[.,]\d+)?)?)\s*(?:tr|triệu)(?: đồng)?\s*\/?\s*(?:1 |một |mỗi )?tháng/iu, tienSo = (s) => s.replace(/\s/g, '').replace('–', '-');
  const DEM_T = /^(?:hiện tại|hiện|nhà|chủ|đang|được|cho|thuê|có|sẵn|dòng tiền|doanh thu|thu nhập|ổn định|đều|khoảng|gần|đạt|là|với|giá|vận hành|nhẹ nhàng|khai thác|đơn vị|theo thông tin cung cấp|[\s:,])+$/iu;
  const Y_CHUNG = [
    [/^(?:nhà |có |nhà có |có sẵn )?gara(?: ô tô)?$/iu, /(?<!\p{L})gara(?!\p{L})/iu],
    [/^(?:nhà |có |nhà có |có sẵn )?thang máy$/iu, /(?<!(?:chờ|lắp|đặt|thêm|làm|chưa có|không có|không)\s)thang máy/iu],
    [/^(?:nhà |có |để lại |tặng )?(?:đủ|full|đầy đủ) nội thất$|^nội thất (?:đầy đủ|đủ|full)$/iu, /(?:toàn bộ|tặng|để lại|đủ|full)[^,.;]{0,14} nội thất|nội thất[^,.;]{0,12} (?:đủ|full|để lại|làm từ)/iu],
    ...[['2', 'hai'], ['3', 'ba'], ['4', 'bốn']].map(([s, c]) => [new RegExp('^(?:nhà |có |nhà có )?(?:' + s + '|' + c + ') (?:mặt )?thoáng$', 'iu'), new RegExp('(?<![\\d\\p{L}])(?:' + s + '|' + c + ') (?:mặt )?thoáng' + (s === '2' ? '|thoáng (?:cả )?trước (?:và )?sau|trước (?:và )?sau (?:đều )?thoáng' : ''), 'iu')])];
  function boTangThoang(L) {
    L = L.map((l) => l.normalize('NFC')); const canHo = /^\P{L}*bán (?:căn hộ(?! dịch vụ)|tập thể|chung cư(?! mini))/iu.test(L[0]);
    const DTD = (l, i) => i && /^[-+]\s*diện tích[^:]*\d/iu.test(l), laDT = (l, i) => DTD(l, i) && /(?<![\d–-])\d+\s*tầng/iu.test(l), dt = L.findIndex(laDT), tg = dt > 0 && !canHo ? /(?<![\d–-])(\d+)\s*tầng/iu.exec(L[dt])[1] : '';
    const hoa = (s) => s[0].toUpperCase() + s.slice(1), T = tg && new RegExp('(?<![\\d–.,/-])(?<!\\d\\s?[x–-]\\s?)' + tg + '\\s*tầng(?!\\p{L}|\\s*(?:đều|mỗi|nào|đầu|trên|dưới|x(?!\\p{L})))', 'iu');
    if (tg) L = L.map((l, i) => { if (!i || i === dt || !/^\+/.test(l) || SDT.test(l) || !T.test(l)) return l;
      if (new RegExp('^\\+\\s*(?:thiết kế|số tầng|quy mô|kết cấu|nhà(?: xây)?)?:?\\s*' + tg + '\\s*tầng[.:\\s]*$', 'iu').test(l)) return null;
      if (/^\+\s*(?:đất|dt|nhà)?\s*\d+(?:[.,]\d+)?\s*m[²2][,\s]*(?:mt|mặt tiền)\s*\d+(?:[.,]\d+)?\s*m[,\s]*\d+\s*tầng[.\s]*$/iu.test(l)) return null;
      if (KHAC_TANG.test(l) || KHAC_TRUOC.test(l.slice(0, T.exec(l).index)) || /^\+\s*(?:giá|pháp lý|diện tích)/iu.test(l)) return l;
      const n = l.replace(/^\+\s*/, ''), m = T.exec(n), dau = n.slice(0, m.index), sau = n.slice(m.index + m[0].length);
      let s = /^\s*thang máy/iu.test(sau) && dau.trim() && !/(?:thiết kế|có|và|,)\s*$/iu.test(dau) ? dau.trim() + ', ' + sau.trim() : (dau.trim() ? dau : /^\s*(?:mới|chắc|kiên|đẹp|cũ|hiện đại|thoáng)/iu.test(sau) ? 'Nhà ' : '') + '\u0001' + sau.replace(/^\s*(?:gồm có|gồm)(?=\s)/iu, dau.trim() ? '$&' : '');
      s = s.replace(/:\s*\u0001(?=\s*(?:đầy đủ|đủ)(?!\p{L}))/iu, ' ').replace(/gồm\s*\u0001(?=\s*(?:đầy đủ|đủ)(?!\p{L}))/iu, '').replace(/^nhà\s*\u0001\s*với(?=\s)/iu, 'Nhà có').replace(/(?:(?:với|có|,)\s+)?(?:thiết kế|quy mô|gồm|cao)\s*\u0001\s*(?=[,.;]|$)/iu, '').replace(/\u0001/g, '').replace(/\s+([,.:;])/g, '$1').replace(/^[\s,.:;]+/, '').replace(/,\s*,/g, ',').replace(/\s{2,}/g, ' ').trim();
      return !s || DEM_Y.test(s + ' ') ? null : '+ ' + hoa(s); }).filter((l) => l !== null);
    const gt = new Set(); L = L.map((l, i) => { if (!i || !/^\+/.test(l) || SDT.test(l) || /^\+\s*(?:giá|pháp lý|diện tích)/iu.test(l)) return l; const cham = /\.\s*$/.test(l), v = l.replace(/^\+\s*/, '').replace(/[.\s]+$/, '').split(/,\s+/), moi = [];
      const g = v.map((x) => { const m = TIEN_T.exec(x); if (!m) return x; const k = tienSo(m[1]); if (!gt.has(k)) { moi.push(k); return x; } const r = x.replace(TIEN_T, ''); if (DEM_T.test(r + ' ')) return ''; const h = /^(tự vận hành[^:,]*):/iu.exec(x); return h && DEM_T.test(r.slice(h[0].length) + ' ') ? h[1] : x; }).filter(Boolean); moi.forEach((k) => gt.add(k));
      return g.join() === v.join() ? l : g.length ? '+ ' + hoa(g.join(', ')) + (cham ? '.' : '') : null; }).filter((l) => l !== null);
    for (const [RIENG, CO] of Y_CHUNG) { const M = L.map((l, i) => !i || SDT.test(l) || !/^[-+]/.test(l) ? [] : l.replace(/^[-+]\s*/, '').replace(/[.\s]+$/, '').split(/,\s+/)); let ro = M.some((v, i) => v.some((x) => CO.test(x) && !(/^\+/.test(L[i]) && RIENG.test(x.trim()))));
      L = L.map((l, i) => { if (!i || !/^\+/.test(l) || !M[i].some((x) => RIENG.test(x.trim()))) return l; const g = M[i].filter((x) => { if (!RIENG.test(x.trim())) return true; if (ro) return false; ro = true; return true; });
        return g.length === M[i].length ? l : g.length ? '+ ' + hoa(g.join(', ')) + (/\.\s*$/.test(l) ? '.' : '') : null; }).filter((l) => l !== null); }
    return L;
  }
  function boYLap(bai) { bai = bai == null ? bai : moKyHieu(bai); if (bai != null) { const g = String(bai).split('\n'), m = boTangThoang(g); if (m.join('\n') !== g.join('\n')) bai = m.join('\n'); }
    const L = String(bai == null ? '' : bai).split('\n'), dt = L.findIndex((l, i) => i && /^[-+]\s*diện tích[^:]*\d/iu.test(l)); if (L.length < 4) return bai;
    const D = dt > 0 ? L[dt].normalize('NFC') : '', so = (re) => (re.exec(D) || [])[1], tg = so(/(?<![\d–-])(\d+)\s*tầng/iu), ng = so(/(\d+)\s*phòng ngủ/iu), vs = so(/(\d+)\s*(?:phòng )?(?:vệ sinh|wc)/iu);
    const CHAN = '(?<!(?:thành|thêm|lên|được|mỗi|trên|dưới|từ|đến|tới|cải tạo|sửa|chia|còn|phép|móng|xây tiếp|cả|đủ|[\\d–,-])\\s*)(?<![\\p{L}\\d])', KHUNG = '(?=\\s*(?:$|[,.;+]|và(?!\\p{L})))';
    const P = [ng && new RegExp(CHAN + ng + '\\s*(?:phòng ngủ|pn|ngủ)' + KHUNG, 'giu'), vs && new RegExp(CHAN + vs + '\\s*(?:phòng |nhà )?(?:vệ sinh|wc|vs|phòng tắm)' + KHUNG, 'giu')].filter(Boolean);
    const TG = tg && new RegExp('^([-+]\\s*|)((?:nhà|tòa nhà|toà nhà|tòa|toà|căn nhà|xây|nhà xây|thiết kế|hiện trạng|nhà hiện trạng|hiện tại|nhà thiết kế|nhà hiện tại|nhà mới xây|nhà xây mới)\\s+)?(?:cao\\s+)?' + tg + '\\s*tầng(?!\\s*(?:đều|mỗi|nào|đầu|trên|dưới|hầm|nổi|là|thông|cho|khép|x|\\d+\\s*(?:m|x)|:|[+,&]?\\s*(?:\\d\\s*|và\\s+|thêm\\s+)?(?:tum|lửng|hầm)|để|liền|có thể ở|\\p{L}))\\s*', 'iu');
    const TG2 = tg && new RegExp('^([-+]\\s*|)((?:nhà|tòa nhà|toà nhà|tòa|toà|nhà xây|thiết kế|xây)\\s+)?' + tg + '\\s*tầng\\s+(?=(?:\\d+ (?:phòng|căn|ngủ|pn)|xây|mới|chắc|kiên cố|khung|bê tông|thang máy|có|đẹp|cực|rất|siêu|thoáng|full|kinh doanh|hiện đại|vừa|đang|sẵn|nội thất|hoàn thiện|cũ|gồm|xinh)(?!\\p{L}))', 'iu');
    let ra = L.map((l, i) => {
      if (!i || i === dt || !/^\+/.test(l) || SDT.test(l) || SO_LIEU.test(l) || /^\+\s*công năng|công năng\s*(?::|gồm)|tầng\s*\d|tổng|trong đó|pháp lý/iu.test(l)) return l; const n = l.normalize('NFC'), cham = /[.\s]+$/.exec(n);
      let v = n.replace(/^\+\s*/, '').replace(/[.\s]+$/, '').split(/,\s+/), doi = false;
      v = v.map((x, k0) => { let y = x; for (const re of P) y = y.replace(re, '\u0001');
        if (TG) { y = y.replace(TG2, (m, a, b, o, ca) => b || (k0 || !/^(?:mới|chắc|kiên|đẹp|cực|rất|siêu|hiện đại|thoáng|vừa)/iu.test(ca.slice(m.length)) ? '' : 'Nhà ')); if (TG.test(y)) y = y.replace(TG, (m, a, b) => /mới/iu.test(b || '') ? b : '\u0001'); }
        if (y === x) return x; if (DEM_Y.test(y.replace(/\u0001/g, ' ') + ' ')) { doi = true; return ''; }
        const z = y.replace(/^((?:\p{L}+:?\s+){0,8}?)\u0001\s*(?:\+|và|,)?\s*(?:\u0001\s*(?:\+|và|,)?\s*)*/u, '$1').replace(/\s*(?:\+|và|,)\s*\u0001/gu, '').replace(/\u0001\s*/g, '').replace(/\s{2,}/g, ' ').replace(/:\s*\+\s*/u, ': ').replace(/^\s*(?:\+|và)\s+/u, '').trim(); if (/\d\s*(?:phòng ngủ|vệ sinh|phòng vệ sinh)/iu.test(z) && y.includes('\u0001')) { return x; } doi = true; return /^\p{L}+$/u.test(z) ? '' : z; }).filter(Boolean);
      if (!doi) return l; if (!v.length) return null; const t = v.join(', '); if (chuCai(t) < 4) return null; return '+ ' + t[0].toUpperCase() + t.slice(1) + (cham ? '.' : ''); }).filter(l => l !== null);
    const co = (re, i) => ra.some((y, q) => { if (!q || q === i || !/^\+/.test(y)) return false; const n = y.normalize('NFC'); return [...n.matchAll(re)].some(m => !XA_NGO.test(n.slice(0, m.index)) && !/^[^,.;]{0,12}cách/iu.test(n.slice(m.index + m[0].length))); });
    ra = ra.filter((l, i) => { if (!i) return true; const n = l.normalize('NFC');
      if (/^\+\s*ngõ (?:xe )?(?:3|ba) gác\s*\.?\s*$/iu.test(n)) return !co(/(?:(?:3|ba) gác|ô tô (?:đỗ cửa|vào nhà|tránh))(?!\p{L})/giu, i);
      if (/^\+\s*ngõ ô tô\s*\.?\s*$/iu.test(n)) return !co(/ngõ[^,.;]{0,24}ô tô|ô tô\s+(?:\p{L}+\s+)?(?:tránh|vào|đỗ cửa|đỗ tận|đỗ trong|quay đầu)(?!\p{L})/giu, i);
      return true; });
    const THUE = /^(?:(?:hiện tại|hiện|nhà|chủ|đang|được|cho thuê|thuê|có|sẵn|làm khách sạn|dòng tiền|doanh thu|thu nhập|ổn định|đều|khoảng|đạt|là|với|giá)\s*:?\s+)+(\d+(?:[.,]\d+)?)\s*(?:tr|triệu)(?: đồng)?\s*\/?\s*(?:1 |một |mỗi )?tháng$/iu, TIEN = /(?<![\d.,])(\d+(?:[.,]\d+)?)\s*(?:tr|triệu)(?: đồng)?\s*\/?\s*(?:1 |một |mỗi )?tháng/giu, gap = new Set();
    ra = ra.map((l, i) => { if (!i || !/^\+/.test(l) || SDT.test(l)) return l; const n = l.normalize('NFC'), v = n.replace(/^\+\s*/, '').replace(/[.\s]+$/, '').split(/,\s+/), g = v.filter(x => { const m = THUE.exec(x); return !(m && gap.has(m[1])); }); for (const m of n.matchAll(TIEN)) gap.add(m[1]); if (g.length === v.length) return l; if (!g.length) return null; const t = g.join(', '); return '+ ' + t[0].toUpperCase() + t.slice(1) + (/\.\s*$/.test(n) ? '.' : ''); }).filter(l => l !== null);
    const BOC = /^(?:nhà|căn|hộ|có|và|với|là|các|được|rất|cực|đẹp|này|của|cho|để|thì|đã|mỗi|gồm|bao|ngay|luôn|đều|rộng|rãi|thoáng|tiện|thuận|lợi)$/, tu = (s) => [...new Set((s.normalize('NFC').toLowerCase().replace(/vệ sinh/g, 'wc').match(/[\p{L}\d²]+/gu) || []).filter(w => !BOC.test(w)))];
    const K = ra.map(tu); ra = ra.map((l, i) => { if (!i || !/^\+/.test(l) || /^\+\s*(?:diện tích|giá|thiết kế:)/iu.test(l) || SDT.test(l) || /pháp lý|giá/iu.test(l) || K[i].length < 3) return l;
      const j = ra.findIndex((y, q) => q && q !== i && ra[q] !== null && /^[+-]/.test(y) && K[q].length >= K[i].length && (K[q].length > K[i].length || q < i) && K[i].every(w => K[q].includes(w))); if (j < 0) return l; K[i] = []; return null; }).filter(l => l !== null);
    const t = ra.join('\n'); return t === L.join('\n') ? bai : t;
  }
  const boLapTen = (t) => String(t == null ? '' : t).replace(/(?<![\p{L}\d])(\p{Lu}[\p{L}\d]*(?:\s+\p{Lu}[\p{L}\d]*){1,4})([^\n,]*?)[\s.–-]+\1(?![\p{L}\d])/u, '$1$2').replace(/\s{2,}/g, ' ');
  function loGocTen(t, than) {
    if (!t || /^\P{L}*bán\s/iu.test(t) || /lô góc|căn góc|góc \d mặt|\d mặt (?:tiền|phố|thoáng)/iu.test(t) || /tập thể|chung cư(?! mini)|căn hộ/iu.test(t) || !diemManh('x\n' + than, { type: '' }).includes('lô góc')) return t;
    const hoa = !/\p{Ll}{2}/u.test(t.replace(/m²|m2/g, '')), g = hoa ? 'LÔ GÓC' : 'Lô góc';
    const r = t.replace(/^(.{0,24}?)(?<!\p{L})(nhà)\s+(riêng\s+)?(ngõ|mặt|phân lô)(?!\p{L})/iu, (m, a, n, x, s) => a + n + ' ' + g + ', ' + s).replace(/^([^–]{0,24}?)(?<!\p{L})(nhà riêng|to[àa]\s+(?:nhà\s+)?ccmn|t[òo]a\s+(?:nhà\s+)?ccmn|nhà|đất)(?!\s*(?:lô góc|,|\p{L}*\s*lô))(?!\p{L})/iu, (m, a, n) => /lô góc/iu.test(t.replace(/^(.{0,24}?)(?<!\p{L})(nhà)\s+(riêng\s+)?(ngõ|mặt|phân lô)(?!\p{L})/iu, '$1$2 lô góc $4')) && /^(?:.{0,24}?)(?<!\p{L})nhà\s+(?:riêng\s+)?(?:ngõ|mặt|phân lô)(?!\p{L})/iu.test(t) ? m : a + n + ' ' + g);
    return r;
  }
  const PHONG = /phòng khách|khách|phòng bếp|bếp|phòng ăn|phòng thờ|thờ|sân phơi|phòng ngủ|ngủ|vệ sinh|wc|để xe|gara|phòng giặt|giặt|khép kín|sân thượng/giu;
  function boCongNang(L) {
    const T = L.filter(l => /^-\s*(?:tầng|tum)/iu.test(l)).join(' ').toLowerCase().replace(/vệ sinh/g, 'wc'); if (L.filter(l => /^-\s*(?:tầng|tum)/iu.test(l)).length < 2) return L;
    return L.filter((l, i) => { if (!i || !/^\+\s*công năng/iu.test(l) || /\d/.test(l)) return true; const y = (l.match(PHONG) || []).map(v => v.toLowerCase().replace('vệ sinh', 'wc').replace(/^phòng /, '')), con = l.replace(PHONG, ' ').replace(/công năng|gồm|có|đầy đủ|đủ|các|phòng|và|cùng|riêng|biệt|rộng|thoáng|hợp lý|[-+,.:]/giu, ' ').trim(); return con || !y.length || !y.every(v => T.includes(v)); });
  }
  const NHAN_KIEU = /^((?:bán|cho thuê)\s+)?(?:(?:nhấn mạnh\s+)?ưu điểm|nhấn mạnh|thân mật|gần gũi|gia đình|an cư|đầu tư|tích lũy|dòng tiền|sang trọng|chỉn chu|chuyên nghiệp|ngắn gọn|súc tích|so sánh|tư vấn|khan hiếm|cơ hội|minh bạch|giá trị thực|vị trí|kết nối)(?:\s*,\s*(?:gần gũi|an cư|tích lũy|cho thuê|chỉn chu|súc tích|tư vấn|cơ hội|minh bạch|kết nối))?\s*[–:-]\s*(?=\p{L}{2,}\s+\p{L})/iu;
  const boNhanKieu = (t) => String(t || '').replace(NHAN_KIEU, (m, a, i, ca) => { const con = ca.slice(m.length); return a && !/^(?:bán|cho thuê|cần bán)(?!\p{L})/iu.test(con) ? a : ''; });
  const MOI_XEM = /^\+\s*(?:(?:kính )?mời\s+)?(?:anh chị|anh\/chị|a\/c|quý khách|khách)(?: quan tâm| thiện chí)?\s*(?:cứ |hãy )?(?:qua|đến|ghé|tới|đi)?\s*(?:xem|tham quan)(?: (?:nhà|đất|căn hộ|căn|thực tế|trực tiếp))*(?:,?\s*em (?:dẫn đi|dẫn|đưa đi|sẵn sàng dẫn)(?: xem)?)?(?: ạ| nhé)?[\s.!]*$/iu;
  function locCuoi(bai, coKet) {
    let t = chotBai(dauCong(chuanChu(bai))), L = t.split('\n');
    if (coKet && L.length > 5) { const g = L.filter((l, i) => !i || !MOI_XEM.test(l.normalize('NFC'))); if (g.length >= 4) t = g.join('\n'); }
    return t;
  }
  const TT_DT = '(?:(?:tổng\\s+)?(?:diện tích|dt)|(?:trên|theo|trong)\\s+(?:sổ|giấy)|sổ(?=\\s*(?:đỏ|hồng)?\\s*(?:ghi|là|:)?\\s*\\d)|sử dụng|thực tế|dtsd|cơi nới)', TT_NOI = '(?:sổ(?: đỏ| hồng)?|giấy(?: tờ)?|đỏ|hồng|trên|theo|diện tích|dt|dtsd|sử dụng|thực tế|căn hộ|của|đất|khoảng|gần|hơn|là|ghi|rộng|được|lên|tới|đến|thành|thêm|tầm|cơi nới|:|\\()', TT_SO = '(\\d+(?:[.,]\\d+)?)\\s*m(?:²|2)?(?![\\p{L}\\d²])';
  const TT_CUM = new RegExp('(?<!\\p{L})' + TT_DT + '(?:\\s*' + TT_NOI + ')*\\s*' + TT_SO + '(?:\\s*(?:sử dụng|thực tế)(?!\\p{L})(?![^\\n,.;]{0,24}\\d))?\\)?', 'giu');
  const cumDT = (l) => [...String(l).matchAll(TT_CUM)].map((m) => ({ chu: m[0], so: +m[1].replace(',', '.'), dung: /sử dụng|thực tế|dtsd|cơi nới (?:lên|tới|đến|thành|được|rộng|khoảng|\d)/iu.test(m[0]) && !/thêm/iu.test(m[0]) }));
  const dtDung = (bai, so) => { const d = String(bai || '').normalize('NFC').split('\n').flatMap(cumDT).find((c) => c.dung); return d && d.so >= 8 && !(+so && (d.so > +so * 5 || d.so < +so * .7)) ? d.so : 0; };
  const TT_TANG = /(?:\s*[,–-])?\s*(?:(?:nằm|ở|tại|trên|thuộc)\s+){0,2}(?<![\p{L}\d])(?<!(?:mỗi|các|\d|hai|ba)\s)(?:(?:tầng|lầu)\s*(?:số\s*)?(?:\d{1,2}(?:\s*(?:[,&\/–-]|và)\s*(?:tầng\s*)?\d{1,2}(?!\s*(?:\p{L}|m²)))*|một|hai|ba|bốn|tư|năm|trệt|thấp|trung|cao|đẹp)|T[1-9])(?![\p{L}\d²])(?!\s*(?:phòng|pn|wc|vs|vệ sinh|ngủ|khách|bếp|m²|m2|tầng)(?!\p{L}))/giu;
  function boTangTT(l) {
    if (/tầng (?:mái|áp mái|trên cùng|thượng)(?!\p{L})|(?<!\p{L})áp mái/iu.test(l)) return null;
    return l.replace(/((?:\d|hai|ba)\s+tầng)\s*\d{1,2}(?:\s*(?:,|&|và|–|-)\s*\d{1,2})+/giu, '$1').replace(/[ ,]*(?:do |vì |nhờ )?(?:dùng|sử dụng|có) (?:thêm |cả )*tầng trên/giu, '').replace(TT_TANG, '');
  }
  const donTT = (l) => { const d = /^\s*[-+]\s*/.exec(l), v = (d ? l.slice(d[0].length) : l).replace(/\s{2,}/g, ' ').replace(/\s+([,.;])/g, '$1').replace(/([,;:])(?:\s*[,;:.])+/g, (m) => /\.$/.test(m) ? '.' : ',').replace(/^[\s,.;:–-]+/, '').replace(/[\s,;:–-]+$/, '').trim(); return !/\p{L}/u.test(v) || /^(?:căn hộ|căn|nhà|vị trí|nằm|ở|với|và)[\s.:]*$/iu.test(v) ? null : (d ? d[0].trim() + ' ' : '') + v[0].toUpperCase() + v.slice(1); };
  const DT_KIEU = [[/(\d+(?:[.,]\d+)?)\s*m(?:²|2)\s*(?:(?:diện tích )?(?:thực tế|sử dụng)\s*)?\((?:diện tích )?(?:trên |theo )?sổ[^\d)\n]{0,12}\d+(?:[.,]\d+)?\s*m(?:²|2)?\)/giu, 'diện tích sử dụng $1m²'], [/\d+(?:[.,]\d+)?\s*m(?:²|2)\s*(?:trên sổ\s*)?\((?:diện tích )?(?:thực tế|sử dụng)[^\d)\n]{0,16}(\d+(?:[.,]\d+)?)\s*m(?:²|2)?\)/giu, 'diện tích sử dụng $1m²'],
    [/(\d+(?:[.,]\d+)?)\s*m(?:²|2)\s+diện tích (?:trên |theo )?sổ(?: đỏ| hồng)?/giu, 'diện tích $1m²'], [/^(\s*[-+]\s*)(\d+(?:[.,]\d+)?\s*m(?:²|2))(?=\s*(?:[.,]|$))/iu, '$1Diện tích $2'], [/(sổ (?:đỏ|hồng) chính chủ)\s*\d+(?:[.,]\d+)?\s*m(?:²|2)/giu, '$1'], [/(\d+(?:[.,]\d+)?)\s*m(?:²|2)\s*(?:\(sổ(?: đỏ| hồng)?\)|trên sổ(?: đỏ| hồng)?)(?:\s*nhưng)?/giu, 'diện tích $1m²'], [/(?:không gian )?(?<!\p{L})(?:diện tích|dt)(?: nhà)?\s*(?:là|:)?\s*(?=diện tích)/giu, '']];
  function baiTapThe(bai, dt) {
    const L = String(bai == null ? '' : bai).normalize('NFC').split('\n'), dau = L.findIndex((l) => l.trim()); if (dau < 0) return bai;
    const than = L.slice(dau + 1).map((l) => SDT.test(l) ? l : DT_KIEU.reduce((s, [a, b]) => s.replace(a, b), l)), cum = than.flatMap((l) => SDT.test(l) ? [] : cumDT(l)), td = cumDT(L[dau]), so = +dt || (td.find((c) => !c.dung) || cum.find((c) => !c.dung) || {}).so || 0, dung = td.length && !+dt ? (td.find((c) => c.dung) || {}).so || 0 : dtDung(than.join('\n'), so), giu = dung || so, vn = String(Math.round(giu * 100) / 100).replace('.', ','); let co = false;
    const ra = than.map((l0) => { if (!l0.trim() || SDT.test(l0)) return l0; let l = boTangTT(l0); if (l === null) return null; if (!cumDT(l).length) return l === l0 ? l0 : donTT(l);
      if (!co && /\p{L}/u.test(l.slice(0, l.search(TT_CUM)))) { co = true; let k = 0; return donTT(l.replace(TT_CUM, (m) => k++ ? ' ' : 'diện tích ' + (dung ? 'sử dụng ' : '') + vn + 'm²')); }
      l = l.replace(TT_CUM, ' ').replace(/^(\s*[-+]\s*)(?:[\s,;:.]*(?:với|và|có(?= \d))\s+)/iu, '$1'); const con = donTT(l); if (co) return con; co = true;
      const d = (/^\s*[-+]\s*/.exec(l0) || ['+ '])[0], phong = con && /^\s*[-+]?\s*\d+ (?:phòng ngủ|ngủ|pn|vệ sinh)/iu.test(con); return [d + 'Diện tích ' + (dung ? 'sử dụng ' : '') + vn + 'm²' + (phong ? ', ' + con.replace(/^\s*[-+]?\s*/, '') : '.'), ...(con && !phong ? [con] : [])]; }).flat().filter((l) => l !== null);
    const chinh = ra.find((l) => /^\s*[-+]?\s*Diện tích (?:sử dụng )?\d/u.test(l)) || '';
    const L1 = donTT(L[dau].replace(TT_TANG, '')) || L[dau]; return [...L.slice(0, dau), L1, ...ra.filter((l) => l === chinh || !/^\s*[-+]\s*\d+ (?:phòng ngủ|vệ sinh)\.?\s*$/iu.test(l) || !chinh.includes(l.replace(/^\s*[-+]\s*|\.\s*$/g, '')))].join('\n');
  }
  const LIEN = (a, b) => { const r = []; for (let i = +a; i <= +b; i++) r.push(i); return r; }, SO_TANG = '(\\d{1,2}(?:\\s*[,–‑-]\\s*\\d{1,2})+)';
  const CUT = /^[-+]\s*(?:diện tích(?: sử dụng| đất| sàn)?|dòng tiền|doanh thu|khách|mặt tiền|thiết kế|công năng|vị trí|nội thất|kết cấu|hướng|ngõ|pháp lý|gồm|bao gồm|tiện ích|thông tin chi tiết|thông tin|đặc điểm|ưu điểm|mô tả|nội thất và hoàn thiện)\s*[:.,]*$/iu;
  const caoNha = (L, x) => +((x || {}).floors) || +(/(\d{1,2}) tầng/iu.exec(L[0] || '') || /^\+ Diện tích[^\n]*?, (\d{1,2}) tầng/imu.exec(L.join('\n')) || [])[1] || 0;
  const laDT = (n, L, x) => { const v = +String(n).replace(',', '.'), D = [+((x || {}).area) || 0, ...L.filter((l, i) => !i || /^\+\s*diện tích/iu.test(l)).flatMap((l) => [...l.matchAll(/(\d+(?:[.,]\d+)?)\s*m[²2]/giu)].map((m) => +m[1].replace(',', '.')))]; return v >= 10 && D.some((d) => d && Math.abs(d - v) <= 1); };
  const boSoTro = (L, canHo) => L.map((l, i) => {
    if (!i || !l.trim() || SDT.test(l)) return l; let t = l;
    if (!canHo) t = t.replace(/^([-+]\s*)\d{1,4}[A-Za-z]?(?:[/.-]\d+[A-Za-z]?)*\s+(\p{Lu}\p{Ll}*(?:\s+\p{Lu}\p{Ll}*){0,3})(?:\s+\d{1,4})?(?:\s*[,.;]\s*|\s*$)/u, (m, a, ten) => L[0].includes(ten) ? a : m);
    t = t.replace(/\s*,?\s*(?:(?:đặc biệt|nhưng)\s*:?\s*)?(?<!\p{L})sổ gốc\s*:?\s*(\d+(?:[.,]\d+)?)(?![\d.,]*\d|\s*(?:m|năm|tháng|\/))/giu, (m, n) => new RegExp('trên sổ ' + n.replace(/[.,]/, '[.,]') + '\\s*m', 'iu').test(L.join('\n')) ? '' : ', diện tích sổ gốc ' + n + 'm²');
    t = t.replace(/((?<!\p{L})cách [^,.;\d]{3,50} )(\d{2,3}0)(?=\s*(?:[,;]|\.(?!\d)|$))/giu, '$1$2m').replace(/\s*[-–,]\s*trung tâm Trưng(?!\p{L})/gu, '');
    if (t === l) return l; if (!/\p{L}{2}/u.test(t) || /^[-+]\s*(?:mặt )?ngõ\s*\.?\s*$/iu.test(t)) return null; return t.replace(/^([-+])[,.;:\s]*(\p{L})/u, (m, a, c) => a + ' ' + c.toUpperCase());
  }).filter((l) => l !== null).map((l, i) => i ? l.replace(/^([-+]\s*)nhưng (?:mà )?(\p{L})/iu, (m, a, c) => a + c.toUpperCase()) : l);
  function soatLoi(bai, x) {
    const L = String(bai == null ? '' : bai).split('\n'), cao = caoNha(L, x), canHo = /^(?:chungcu|tapthe)$/.test((x || {}).cat || '') || /^\P{L}*bán (?:căn hộ|tập thể)(?!\p{L})/iu.test(L[0]);
    const dinh = (n) => { const c = String(n); return c.length === 2 && +c[1] === +c[0] + 1 && +n > cao && +c[1] <= cao ? c[0] + ', ' + c[1] : ''; };
    let ra = L.map((l, i) => { if (!i || !l.trim() || SDT.test(l)) return l; let t = l;
      if (cao) t = t.replace(/^([-+]\s*tầng\s*)(\d{2})(?=\s*:)/iu, (m, a, n) => dinh(n) ? a + dinh(n) : m).replace(/^([-+]\s*thiết kế:\s*)(\d{2})(?=\s*tầng)/iu, (m, a, n) => dinh(n) ? a + cao : m);
      t = t.replace(new RegExp('^([-+]\\s*tầng\\s*)(\\d{1,2})\\s*[–‑-]\\s*(\\d{1,2})\\s*:\\s*(\\d{1,2})(?=\\s*[.,:]?\\s*(?:$|\\p{L}))(?!\\s*(?:phòng|pn|ngủ|căn|wc|vệ sinh|toilet|khách|bếp|sân|xe|ô tô|mặt|thoáng|studio|gác|m²|m2|m|p|tầng|đến|và)(?!\\p{L}))', 'iu'), (m, a, p, q, r) => +r === +q + 1 ? a + p + '–' + r + ':' : m);
      t = t.replace(/^(-\s*tầng\s*)(\d)\s*:\s*(\d(?:\.\d)*)\s*:\s*(?=\p{L})/iu, (m, a, p, q) => { const n = [p, ...q.split('.')].map(Number); return n.every((v, i) => !i || v === n[i - 1] + 1) ? a + (n.length > 2 ? p + '–' + n[n.length - 1] : n.join(', ')) + ': ' : m; });
      t = t.replace(new RegExp('^([-+]\\s*tầng\\s*' + SO_TANG + '\\s*:\\s*)(?:mỗi\\s+)?tầng\\s+(?:có\\s+)?(?=\\d+\\s*(?:phòng|ngủ|pn|căn|p(?!\\p{L})))', 'iu'), '$1mỗi tầng ');
      t = t.replace(/(?<![\p{L}])(\d*)\s*pkk(?!\p{L})/giu, (m, n) => (n ? n + ' ' : '') + 'phòng khép kín').replace(/(phòng|ngủ)\s+kk(?!\p{L})/giu, '$1 khép kín').replace(/(?<!\p{L})(\d+)\s*pk(?!\p{L})/giu, '$1 phòng khách').replace(/(?<!\p{L})(o|ô)to(?!\p{L})/giu, (m, a) => (a === a.toUpperCase() ? 'Ô' : 'ô') + ' tô');
      t = t.replace(/((?:ngõ|ngách|hẻm)(?:\s+(?:trước nhà|nhà|vào|xe|ô tô))?\s+rộng)\s+(?:khoảng\s+|hơn\s+)?(\d+(?:[.,]\d+)?)\s*m(?![²2\p{L}])/giu, (m, a, n) => laDT(n, L, x) ? a.replace(/\s+rộng$/iu, '') + '\u0001' : +n.replace(',', '.') >= 20 ? a : m).replace(/\u0001\s*,?\s*/gu, ' ').replace(/\s+([.;]|$)/gu, '$1');
      t = t.replace(/(\d)(?=phòng(?!\p{L}))/giu, '$1 ');
      const mo = (t.match(/\(/g) || []).length, dong = (t.match(/\)/g) || []).length; if (mo > dong) t = t.replace(/\s*\(\s*/g, ' (').replace(/[.\s]*$/, '') + ')'.repeat(mo - dong) + (/^\+/.test(t) ? '.' : ''); else if (dong > mo && !mo) t = t.replace(/\)/g, '');
      if (/^\P{L}*bán (?:căn hộ|chung cư)/iu.test(L[0]) || (x || {}).cat === 'chungcu') if (/^\+\s*(?:rất )?(?:phù hợp|thích hợp|tiện)[^,.;]{0,12} (?:mở|làm) (?:cửa hàng|showroom|quán)[^,;]*$/iu.test(t)) return null;
      return CUT.test(t) || /^-\s*tầng\s*[\d\s,–‑-]+:\s*\d*\s*\.?$/iu.test(t) && !/:\s*$/.test(t) ? null : t; }).filter((l) => l !== null);
    for (let i = 1; i < ra.length; i++) if (/^-\s*tầng\s*\d+\s*[–‑-]\s*\d+\s*:\s*$/iu.test(ra[i])) { const k = ra.findIndex((l, q) => q && /^\+\s*mỗi tầng\s+\d/iu.test(l)); if (k > 0) { ra[i] = ra[i].trim() + ' ' + ra[k].replace(/^\+\s*M/u, 'm').replace(/\.\s*$/, ''); ra.splice(k, 1); if (k < i) i--; } else ra.splice(i--, 1); }
    ra = ra.map((l, i) => l.replace(/^(-\s*tầng\s*)(\d+)\s*,\s*(\d+)(?=\s*:\s*mỗi tầng)/iu, (m, a, p, q) => q - p > 1 && !ra.some((y, k) => k !== i && /^[-+]\s*tầng/iu.test(y) && LIEN(+p + 1, +q - 1).some((n) => new RegExp('tầng[^:]*(?<!\\d)' + n + '(?!\\d)', 'iu').test(y))) ? a + p + '–' + q : m));
    const soT = (l) => +(/^-\s*tầng\s*(\d+)/iu.exec(l) || [])[1] || 0; for (let i = 1; i < ra.length; i++) for (let k = i; k > 1 && soT(ra[k]) && soT(ra[k - 1]) > soT(ra[k]); k--) [ra[k - 1], ra[k]] = [ra[k], ra[k - 1]];
    return boTangThoang(boSoTro(ra, canHo)).join('\n');
  }
  function nghiSai(bai, x) {
    const L = String(bai || '').split('\n'), cao = caoNha(L, x), ra = [], than = L.slice(1).filter((l) => !SDT.test(l)), so = (s) => +String(s).replace(',', '.');
    const tien = (l) => [...l.matchAll(/(?:doanh thu|dòng tiền)[^\n\d]{0,25}(\d+(?:[.,]\d+)?)\s*(?:triệu|tr)(?!\p{L})/giu)].map((m) => so(m[1])), T = [...new Set(L.flatMap(tien))]; if (T.length > 1) ra.push('dòng tiền ghi ' + T.join(' và ') + ' triệu');
    const thay = new Set(); for (const l of than) { const m = /^-\s*tầng\s*([\d\s,–‑-]+):/iu.exec(l), n = m ? (/^\d+\s*[–‑-]\s*\d+\s*$/.test(m[1]) ? LIEN(...m[1].match(/\d+/g)) : (m[1].match(/\d+/g) || []).map(Number)) : [];
      if (cao && n.some((v) => v > cao + 1)) ra.push('nhà ' + cao + ' tầng mà tả tầng ' + Math.max(...n)); if (m && !/^-[^:]*:\s*(?:rộng |đua ra )?[^,;]{0,12}\d+(?:[.,]\d+)?\s*m(?:²|2)?(?!\p{L})/iu.test(l)) { if (n.some((v) => thay.has(v))) ra.push('một tầng tả hai lần khác nhau: ' + l.replace(/^-\s*/, '')); n.forEach((v) => thay.add(v)); }
      const g = /(?:ngõ|ngách|hẻm)[^,.;\n\d]{0,14}rộng\s*(\d+(?:[.,]\d+)?)\s*m(?![²2\p{L}])/iu.exec(l); if (g && so(g[1]) >= 12 && !laDT(g[1], L, x)) ra.push('ngõ rộng ' + g[1] + 'm'); const mt = /mặt tiền (\d+(?:[.,]\d+)?)\s*m(?![²2])/iu.exec(l); if (mt && so(mt[1]) > 30) ra.push('mặt tiền ' + mt[1] + 'm'); }
    if (!/^(?:chungcu|tapthe)$/.test((x || {}).cat || '')) for (const l of than) if (/^[-+]\s*\d{1,4}[A-Za-z]?(?:\/\d+)*\s+\p{Lu}\p{Ll}+\s+\p{Lu}\p{Ll}*/u.test(l)) ra.push('có thể lộ số nhà ở đầu câu');
    return [...new Set(ra)];
  }
  const chotBai = (bai, x) => { bai = boSoCan(suaChinhTa(bai)); let t = chotMot(boViTri(boNghe(bai, x), x), x); for (let i = 0; i < 4; i++) { const n = chotMot(t, x); if (n === t) break; t = n; } t = soatLoi(boYLap(t), x); return laTapThe(t) ? baiTapThe(t) : t; };
  function chotMot(bai, x) {
    const goc = String(bai == null ? '' : bai); if (!goc.trim()) return goc; x = x || {};
    let L = PHOS().sua(goc.replace(/tỽ/g, 'tỷ').replace(/diện tích trên sổ (\d+(?:[.,]\d+)?)\s*(m²|m2) thực tế \(trên sổ (\d+(?:[.,]\d+)?)\s*(?:m²|m2)\)/giu, (m, a, d, b) => (m[0] === 'D' ? 'Diện' : 'diện') + ' tích trên sổ ' + b + d + ', sử dụng thực tế ' + a + d)
      .replace(/(\s*[,–-]\s*|\s+(?:tại|ở|thuộc)\s+)(?:(?:thành phố|tp\.?|thủ đô)\s+)?Hà Nội(?!\p{L})(?=\s*(?:[.,–\n]|-\s|$))/giu, (m, a, i, t) => /(?:metro[^\n]{0,40}|Nga|Úc|Anh|Pháp|Việt|Nhật|Đức|Nhổn)\s*$/iu.test(t.slice(Math.max(0, i - 45), i)) ? m : '').replace(/(?<!\p{L})(nhà cấp)(?=\s+\p{Lu}\p{L}+\s+\p{Lu})(?!\s+(?:bốn|ba|hai|một|cứu|tập))/giu, '$1 4').replace(/(?<!\p{L})(T)owen(?!\p{L})/gu, '$1ower')).split('\n').map((l, i) => { if (!l.trim() || SDT.test(l)) return l; l = l.replace(/(t)ầng\s*1\s*[.,:]\s*5\s*\(\s*lửng\s*\)/giu, '$1ầng lửng').replace(/(?<!\p{L})ưc(?!\p{L})/giu, 'WC').replace(/(tầng\s*\d+(?:\s*[,–‑-]\s*\d+)*)\s*:?\s+(\d+)(?=\s+mỗi tầng)/giu, '$1, $2').replace(/(tầng\s*[\d–‑, -]+?)\s*:\s*,\s*/giu, '$1: ').replace(/(phòng )?(?<!\p{L})vskk(?!\p{L})/giu, (m, a) => a ? 'phòng khép kín' : 'vệ sinh khép kín').replace(/(\d)\s+m(²?)(?![\p{L}\d²])/gu, '$1m$2'); return i ? thuongHoa(boLienKhoi(l)) : l; }).filter((l, i) => !i || l.trim());
    if (L.length < 2) return L.join('\n');
    const moi = (l) => /^[-+]\s*(?:chủ nhà chào giá|mức giá|giá)(?!\s*(?:trị|thuê lại))[^\n]{0,60}\d/iu.test(l) && !/diện tích/iu.test(l) && l.length < 110, st = (/(?<![\d–‑-])(\d+)\s*tầng(?!\p{L})/iu.exec(L.join('\n')) || [])[1];
    L = boTrung(boCongNang(tachTang(L, +x.floors || st))); L[0] = loGocTen(boNhanKieu(L[0]), L.slice(1).join('\n'));
    L = L.flatMap((l, i) => { if (!i || SDT.test(l) || /^-/.test(l) || moi(l)) return [l]; const m = /^(\+\s*.*?\S)\s*[,.;]\s*((?:mức )?giá(?: chào bán| chào| bán)?\s*:?\s*\d+(?:[.,]\d+)?\s*(?:tỷ|tỉ)(?!\p{L}|\s*\/)(?:\s*,?\s*\(?(?:có thể |có |còn )?thương lượng(?: được| trực tiếp| với chủ nhà)?\)?)?)(?:\s*([,.;])\s*(.*))?$/iu.exec(l);
      if (!m) return [l]; const dau = (m[1] + (m[4] ? (m[3] === '.' ? '. ' : ', ') + m[4] : '')).replace(/[.,;\s]+$/, '') + '.'; return [dau, '+ ' + m[2][0].toUpperCase() + m[2].slice(1) + '.']; });
    if (!L.some((l, i) => i && moi(l))) { const k = L.findIndex((l, i) => i && !SDT.test(l) && !/^-/.test(l) && !/thuê|dòng tiền|doanh thu|thu nhập|diện tích|\/\s*(?:m|năm|tháng)/iu.test(l) && (/(?:giá|tầm tiền)[^\n]{0,20}\d\s*(?:tỷ|tỉ)(?!\p{L})/iu.test(l) || /\d\s*(?:tỷ|tỉ),?\s*(?:có )?thương lượng/iu.test(l))); if (k > 0) { const c = L.splice(k, 1)[0]; let q = L.length; while (q > 1 && SDT.test(L[q - 1])) q--; L.splice(q, 0, c); } }
    { const g = L.findIndex((l, i) => i && moi(l)), t = L.findIndex((l, i) => i && /^\+\s*(?:có|có thể)?\s*thương lượng(?: được)?\.?$/iu.test(l)); if (g > 0 && t > 0) { if (!/thương lượng/iu.test(L[g])) L[g] = L[g].replace(/[.\s]*$/, '') + ', có thương lượng.'; L.splice(t, 1); } }
    L = L.map((l, i) => i && !SDT.test(l) ? l.replace(/(\d)(tỷ|tỉ)(?!\p{L})/giu, '$1 $2') : l);
    const gia = L.filter((l, i) => i && moi(l)); if (gia.length) { L = L.filter((l, i) => !i || !moi(l)); let k = L.length; while (k > 1 && SDT.test(L[k - 1])) k--; L.splice(k, 0, ...[...new Set(gia)].slice(0, 1)); }
    return L.join('\n');
  }
  const NHAN_OTO = /^\P{L}*ngõ (?:ô tô|oto)(?:\s*,\s*xe vào nhà thuận tiện)?\s*\.?\s*$/iu, XA_OTO = /(?:ra|cách|gần|sát|mặt|bước|đường|tới|đến|lý thuyết)[^.\n]{0,30}$/iu;
  function laBaGac(nguon) {
    const s = String(nguon || '').normalize('NFC').split('\n').filter((l, i) => !NHAN_OTO.test(l) && !/^\P{L}*(?:bán\s+)?nhà ngõ (?:ô tô|oto)/iu.test(l)).join('\n');
    if (!/(?:3|ba) gác\s+(?:\p{L}+\s+){0,2}(?:đỗ|đậu|tránh|vào|đi)(?!\p{L})|(?<!\p{L})ngõ[^.\n]{0,40}(?:3|ba) gác/iu.test(s)) return false;
    return ![...s.matchAll(/(?:ô tô|oto)\s+(?:\p{L}+\s+){0,1}(?:đỗ|đậu|vào|tránh|dừng)(?!\p{L})|(?<!\p{L})ngõ (?:ô tô|oto)(?!\p{L})/giu)].some(m => !XA_OTO.test(s.slice(Math.max(0, m.index - 45), m.index)));
  }
  function theoNgo(bai, nguon) {
    if (!bai || !/ngõ (?:ô tô|oto)/iu.test(bai) || !laBaGac(nguon || bai)) return bai;
    const H = (m, t) => m === m.toUpperCase() ? t.toUpperCase() : /^\p{Lu}/u.test(m) ? t[0].toUpperCase() + t.slice(1) : t;
    let L = String(bai).normalize('NFC').split('\n').map(l => l.replace(/nhà ngõ (?:ô tô|oto)(?!\p{L})/giu, m => H(m, 'nhà riêng')));
    const coGac = L.some(l => /(?:3|ba) gác/iu.test(l));
    return L.filter(l => !(coGac && NHAN_OTO.test(l))).map(l => l.replace(/ngõ (?:ô tô|oto)(?!\p{L})/giu, (m, i) => XA_OTO.test(l.slice(0, i)) ? m : H(m, 'ngõ xe 3 gác')).replace(/(ngõ xe 3 gác),? (?:xe|ô tô) (?:vào|đỗ|đậu|tránh)[^.,;\n]*/giu, '$1')).join('\n');
  }
  const HANG = 'vietlott|xổ số|giặt là|giặt ủi|giặt|cà phê|cafe|café|coffee|trà sữa|trà|ăn uống|ăn|bar|nhậu|bia|phở|bún|cơm|lẩu|thuốc tây|thuốc|vàng bạc|vàng|cắt tóc|tóc|nail|quần áo|thời trang|mỹ phẩm|giày dép|điện thoại|hoa tươi|hoa|bánh ngọt|bánh|kính mắt|kính|xe máy|tạp ho[aá]|tạp hóa|tiện lợi|đồ gỗ|nội thất|tranh|ảnh|sách|mẹ và bé';
  const NGHE = '(?:(?:cửa hàng|cửa hiệu|hiệu|tiệm|quán|shop|dịch vụ)\\s+(?:kinh doanh\\s+)?(?:' + HANG + ')|gallery(?:\\s+tranh)?|phòng tranh|phòng khám(?:\\s+(?:đông y|nha khoa|răng|da liễu|đa khoa|sản|mắt|nhi))?|nha khoa|đông y|nhà thuốc|quầy thuốc|spa|thẩm mỹ viện|salon(?:\\s+tóc)?|karaoke|(?:phòng )?(?:gym|yoga)|nhà hàng|siêu thị(?:\\s+mini)?|showroom|ngân hàng|trường mầm non|mầm non|lớp học|trung tâm (?:tiếng anh|ngoại ngữ|gia sư)|studio|quần áo|thời trang|mỹ phẩm|tạp hóa|tạp hoá|vietlott|xổ số)(?![\\p{L}\\d])';
  const DS_NGHE = NGHE + '(?:\\s*(?:,|và|&|\\+|kết hợp|kiêm)\\s*' + NGHE + ')*', RN = (s) => new RegExp('(?<!\\p{L})' + s, 'giu'), NGHE_1 = RN(NGHE);
  const N_CHO = RN('(cho)\\s+(?:(?:\\d+|một)\\s+)?' + DS_NGHE + '\\s+(?=thuê)'), N_THUE = RN('(cho thuê(?:\\s+\\d+\\s+tầng)?(?:\\s+(?:kinh doanh|kd))?)\\s+(?:để\\s+)?(?:(?:làm|mở)\\s+)?' + DS_NGHE), N_KD = RN('((?:đang|hiện|hiện đang|tầng\\s*\\d+\\s*:?)\\s+(?:(?:khai thác|hoạt động|cho thuê)\\s+)?(?:kinh doanh|kd|bán))\\s+(?:(?:dịch vụ|mặt hàng)\\s+)?' + DS_NGHE);
  const N_LA = RN('(?:đang\\s+(?:là|làm|mở|hoạt động|vận hành)|(?<=tầng\\s*\\d+\\s*:?\\s+)(?:là|làm|hoạt động))\\s+(?:(?:một|1)\\s+)?' + DS_NGHE), N_CO = RN('đang có\\s+(?:(?:một|1)\\s+)?' + DS_NGHE + '(?:\\s+(?:hoạt động|kinh doanh|thuê))?'), N_TANG = new RegExp('^([-+]\\s*tầng\\s*\\d+(?:\\s*[–-]\\s*\\d+)?\\s*:\\s*)' + DS_NGHE, 'iu');
  const N_CANH = /^\s*(?:nằm\s+)?(?:ngay\s+)?(?:cạnh|bên cạnh|sát cạnh|sát vách|liền kề|kế bên)(?!\p{L}).*(?:khách sạn|cửa hàng|quán|nhà hàng|siêu thị|ngân hàng|showroom|phòng khám|KFC|Highlands|Starbucks|Lotteria|Jollibee|McDonald|Pizza|Circle ?K|WinMart|Vinmart|Phúc Long)/iu;
  const laMatPho = (bai, x) => !!(x && x.type === 'Mặt phố') || /mặt phố(?!\p{L})/iu.test(String(bai || '').normalize('NFC').split('\n').find(l => l.trim()) || '');
  function boNghe(bai, x) {
    const goc = String(bai == null ? '' : bai); if (!laMatPho(goc, x)) return goc;
    let dau = true; return goc.split('\n').map(l => { if (!l.trim() || dau) { if (l.trim()) dau = false; return l; } if (SDT.test(l)) return l; const n = l.normalize('NFC'); let t = n;
      if (N_CANH.test(t.replace(/^[-+]\s*/, '')) || /,\s*(?:ngay\s+)?(?:cạnh|bên cạnh|sát|liền kề)/iu.test(t)) { const d = /^[-+]?\s*/.exec(t)[0], ve = t.slice(d.length).replace(/[.\s]+$/, '').split(/,\s+/), g = ve.filter(v => !N_CANH.test(v)); if (!g.length) return null; if (g.length < ve.length) t = d + hoaDau(g.join(', ')) + (/\.\s*$/.test(n) ? '.' : ''); }
      if (t.search(NGHE_1) >= 0) t = t.replace(N_CHO, '$1 ').replace(N_THUE, '$1').replace(N_KD, '$1').replace(N_CO, (m) => hoaTheoDau(m, 'đang kinh doanh')).replace(N_LA, (m) => hoaTheoDau(m, /^đang/iu.test(m) ? 'đang kinh doanh' : 'kinh doanh')).replace(N_TANG, '$1kinh doanh').replace(/(kinh doanh)\s+kinh doanh/giu, '$1').replace(/[ \t]{2,}/g, ' ').replace(/\s+([,.;])/g, '$1');
      return t === n ? l : t; }).filter(l => l !== null).join('\n');
  }
  const hoaTheoDau = (mau, t) => /^\p{Lu}/u.test(mau) ? t[0].toUpperCase() + t.slice(1) : t;
  const conNghe = (bai, x) => laMatPho(bai, x) && boNghe(bai, x) !== String(bai);
  const { boViTri, conViTri } = (() => {
  const HOA = '(?:\\p{Lu}[\\p{L}\\d]*|\\d+/\\d+|\\d[.,]\\d)', TEN = HOA + '(?:\\s+(?:' + HOA + '|\\d+(?![\\p{L}\\d]|\\s*(?:m|nhà))))*', NOI = '\\s*(?:,|và|–|-|‑|&|\\+)\\s*', DAI_TEN = TEN + '(?:' + NOI + TEN + ')*';
  const LOAI_CHO = [[/bệnh viện|(?<!\p{L})viện (?:nhi|k)(?!\p{L})/iu, 'bệnh viện'], [/trường (?!ca)|đại học|học viện|(?<!\p{L})(?:HV|ĐH\p{L}*|KHXH)(?!\p{L})|mầm non|tiểu học|THCS|THPT|cao đẳng/iu, 'trường học'], [/(?<!\p{L})chợ(?! dừa)/iu, 'chợ'], [/siêu thị|thương mại|vincom|aeon|(?<!\p{L})mall/iu, 'trung tâm thương mại'],
    [/vui chơi|sân chơi/iu, 'khu vui chơi'], [/công viên|vườn hoa/iu, 'công viên'], [/(?<!\p{Lu}\p{L}{0,6}\s)[Hh]ồ(?!\p{L})/u, 'hồ'], [/dự án/iu, 'dự án lớn'], [/đô thị|kđt|vin(?:homes)?(?!\p{L})|park ?city|star ?lake/iu, 'khu đô thị'], [/chung cư/iu, 'chung cư'], [/(?:tòa|toà)(?! án)(?!\p{L})|(?<!\p{L})tháp/iu, 'tòa nhà lớn'], [/[Mm]etro|(?<!\p{L})[Gg]a (?=\p{Lu})/u, 'ga tàu'],
    [/ngân hàng/iu, 'ngân hàng'], [/nhà văn h/iu, 'nhà văn hóa'], [/đại sứ|ĐSQ/iu, 'đại sứ quán'], [/quận (?:ủy|uỷ)|(?:ủy|uỷ) ban|UBND|kiểm sát|công an|tòa án|kho bạc/iu, 'cơ quan nhà nước'], [/doanh trại|quân đội/iu, 'khu quân đội']];
  const loaiCho = (s) => { const v = LOAI_CHO.map(([r, t]) => [s.search(r), t]).filter(a => a[0] >= 0).sort((a, b) => a[0] - b[0]).map(a => a[1]); for (const mot of ['ngân hàng', 'dự án lớn']) if (v.includes(mot)) return mot; return v.slice(0, 3).join(', ') || 'nhiều tiện ích'; };
  const coLoai = (s) => LOAI_CHO.some(([r]) => r.test(s)), coHoa = (s) => /\p{Lu}/u.test(s);
  const CHO_LON = /ngã tư (?:sở|vọng)|ô chợ dừa|hồ (?:tây|gươm|hoàn kiếm)|văn miếu|công viên (?:thống nhất|hòa bình)|bạch mai|smart city|vinhomes(?! the)|vin tây mỗ|times? city|royal city|ciputra|ngoại giao đoàn|star ?lake|mỹ đình|đại lộ|(?<!\p{L})cầu \p{L}|vành đai|(?<!\p{L})đê (?!la)|đại học|học viện|cao đẳng|(?<!\p{L})(?:HV|ĐH)(?!\p{L})/iu;
  const LA_CC = (bai, x) => x && x.cat ? x.cat === 'chungcu' : /^\P{L}*bán (?:căn hộ(?! (?:tập thể|dịch vụ))|chung cư(?! mini))/iu.test(String(bai || '').trim());
  const DUOI = /^(.*?\S)(\s+(?:và(?=\s+(?:gần|cách|hàng|có|là|đi|rất|nhà|ngõ|vỉa|ô tô|đối|sát|cạnh))|nên|để|với|giúp|rất|giao thông|đi lại|thuận|nghỉ|tiện ích|tấp|xe|lộng|sầm|chuẩn bị|sắp|đang|khu vực|di chuyển|dễ|ngõ|ở|tạo)(?!\p{L}).*)$/u;
  const tach = (s) => { const m = DUOI.exec(s); return m ? [m[1], m[2]] : [s.trim(), '']; };
  const RU = (s) => new RegExp('(?<!\\p{L})' + s, 'gu'), RA = '(?:ra|đến|tới|lên|sang)', BUOC = '(?:\\d+(?:-\\d+)?\\s*m(?!\\p{L})|(?:[Vv]ài|[Mm]ấy|\\d+)\\s+[Bb]ước(?:\\s+chân)?)', DEM = '(?:(?:[Tt]ừ nhà|đi bộ|[Cc]ách|[Cc]hỉ|[Kk]hoảng|[Cc]hừng|[Tt]ầm|[Đđ]úng)\\s+)*';
  const PHO = '(?:(?:mặt\\s+)?(?:phố|đường)|trục đường|trục chính)', V_KHOANG = '(?:(?:chỉ|khoảng|tầm|chừng|đúng|hơn|mới|gần|là|:)\\s*)*(\\d+(?:-\\d+)?|trăm|vài chục)\\s*(?:m2|mét|m|M)(?![\\p{L}\\d²])';
  const V_NGA = RU('(?:' + DEM + BUOC + '\\s+' + RA + '\\s+)?((?:(?:[Nn]gay|[Ss]át|[Cc]ạnh|[Gg]ần|[Tt]ại|[Gg]óc|[Đđ]ầu|[Tt]rung tâm|khu vực|(?:[Tt]iếp )?giáp|[Cc]ách)\\s+)*)[Nn]gã (ba|tư|năm|sáu|Tư|Ba|Năm|Sáu|\\d)(?!\\p{L})(?:\\s+(?:giao\\s+)?(?:với\\s+)?(?:phố\\s+|đường\\s+)?(sở|' + TEN + ')(?:\\s*(?:–|-|‑|và)\\s*' + TEN + ')?)?(?:\\s+vài bước(?:\\s+chân)?)?');
  const V_SAT = RU('(?<!(?:[Kk]hảo|[Cc]ảnh|[Kk]iểm|[Tt]rinh|[Hh]ình)\\s)((?:[Đđ]ối diện(?:\\s+(?:với|bên kia là|là))?|(?:[Tt]iếp giáp\\s+)?(?:[Nn]gay\\s+)?(?:[Nn]ằm\\s+)?(?:[Nn]gay\\s+)?(?:[Ss]át cạnh|[Ss]át chân|[Ss]át vách|[Ss]át(?: là)?|[Bb]ên cạnh(?: nhà)?(?: là| có)?|[Cc]ạnh|[Kk]ề bên|[Kk]ế bên|(?:[Tt]iếp\\s+)?[Gg]iáp(?=\\s+(?:khu vui|công viên|trường|bệnh viện|chợ|tòa))|(?<!(?:[Nn]hà|[Cc]ăn|[Kk]hu|là)\\s)[Ll]iền kề(?=\\s+(?:khu|công|trường|bệnh|hồ|chợ|KĐT|kđt)))|(?:[Nn]gay\\s+)?(?:phía\\s+)?sau(?=\\s+(?:phố|đường)\\s+\\p{Lu}))\\s+)(?![Nn]hà(?! văn)(?!\\p{L})|cổng|tường|trần|cửa|nhau|ngõ|vỉa|đó|đây|đất|phạt|hàng xóm|mặt hồ|mặt ngõ)((?:[^,.;]|[.,](?=\\d))+)((?:,\\s*' + TEN + '(?=\\s*(?:[,.;]|$)))*)');
  const V_SAU = RU('((?:[Pp]hía|[Mm]ặt) sau)(?: nhà| căn nhà)?\\s+(?:nhà\\s+)?(?:là|[Vv]iew(?: thoáng)?|nhìn ra|giáp)\\s+(?:sân (?:của )?)?(?=[^,.;]*(?:[Tt]rường|[Cc]ông viên|[Hh]ồ|[Vv]iện|[Cc]hợ|sân|UBND))([^,.;]+?)(?:\\s+rất thoáng)?(?=\\s*(?:[,.;]|$))'), V_VIEW = RU('([Vv]iew|[Tt]rực diện)\\s+(?:trực tiếp\\s+|thẳng\\s+)?(công viên|vườn hoa|tòa|tháp|trường)\\s+' + TEN);
  const V_CACH_PHO = RU('([Cc]ách\\s+' + PHO + ')\\s+(?:[Cc]hợ\\s+)?' + TEN + '(?:\\s+kéo dài)?\\s*:?\\s*(?=' + V_KHOANG + ')'), V_CACH_CHO = RU('([Cc])ách\\s+((?:(?:khu|KĐT|[Kk]hu đô thị|[Bb]ệnh viện|[Tt]rường|[Hh]ồ|[Cc]ông viên|[Đđ]ại sứ quán|[Đđ]ại học|[Hh]ọc viện|[Cc]hợ|[Tt]òa|[Cc]hung cư|[Gg]a|[Tt]rung tâm)\\s+)*' + TEN + ')\\s*' + V_KHOANG), V_CACH_LA = RU('[Cc]ách\\s+(?:khoảng\\s+|chừng\\s+)?\\d+\\s*m\\s+là\\s+([^,.;]*\\p{Lu}[^,.;]*)');
  const V_RA_PHO = RU('(' + BUOC + '\\s+(?:là\\s+)?' + RA + '\\s+)(' + PHO + ')\\s+(?:chính\\s+)?(?:[Cc]hợ\\s+)?(?:lớn\\s+)?' + DAI_TEN + '(?:\\s+kéo dài)?'), V_RA_TEN = RU('(' + DEM + ')(' + BUOC + '\\s+(?:là\\s+)?' + RA + '(?:\\s+đến)?\\s+)((?:(?:[Hh]ồ|[Cc]ông viên|[Tt]rường(?:\\s+(?:mầm non|tiểu học|đại học|cấp \\d))?|[Bb]ệnh viện|[Cc]hung cư|[Tt]òa|[Gg]a|[Cc]hợ|đê|[Kk]hu đô thị|khu|[Đđ]ại học|[Hh]ọc viện)\\s+(?:và\\s+công viên\\s+)?)?' + TEN + ')');
  const V_NHA1 = RU('(?:[Cc]hỉ\\s+)?[Cc]ách\\s+(?:chỉ\\s+|đúng\\s+)?(?:\\d|một|vài)\\s+nhà\\s+(?:là\\s+)?' + RA + '\\s+(?:mặt\\s+)?(?:phố|đường)(?!\\p{L})(\\s+ô tô(?:\\s+tránh)?)?(?:\\s+' + DAI_TEN + ')?(?:\\s+kéo dài)?'), V_NHA2 = RU('(?:[Cc]hỉ\\s+)?[Cc]ách\\s+(?:mặt\\s+)?(?:phố|đường)(?:\\s+(?:[Cc]hợ\\s+)?(?:' + TEN + '|\\d[.,]\\d))?(?:\\s+(?:kéo dài|lớn|chính))?\\s*(?:chỉ\\s+|đúng\\s+|khoảng\\s+)*(?:\\d|một|vài)\\s+nhà(?!\\p{L})'), V_NHA3 = RU('(?:[Cc]hỉ cần\\s+)?(?:(?:[Cc]hỉ\\s+|đi\\s+)?[Qq]ua\\s+|[Ss]au\\s+)?\\d nhà\\s+(?:là\\s+)?ra\\s+(?:mặt\\s+)?phố(?:\\s+' + TEN + ')?(?!\\p{L})'), V_NHA4 = RU('(?:[Nn]hà\\s+ra\\s+phố\\s+cách\\s+\\d\\s+nhà|(?:chỉ|đi)\\s+qua\\s+\\d\\s+nhà)(?!\\p{L})');
  const V_DAU = RU('(?:[Nn]gay\\s+)?[Đđ]ầu\\s+(ngõ|ngách|phố|đường)\\s+(' + TEN + ')'), V_DAU2 = RU('[Nn]gay\\s+đầu\\s+(?=' + TEN + ')'), V_HANG = RU('(có\\s+)?(?:cạnh\\s+)?[Hh]àng xóm\\s+(?:là\\s+)?((?:KĐT|kđt|khu đô thị)\\s+[^,.;]+|(?:(?:tòa|toà|chung cư|[Tt]rường(?: \\p{Ll}+)*)\\s+)?' + DAI_TEN + ')((?:,\\s*(?:kđt\\s+|KĐT\\s+)?' + TEN + '(?=\\s*(?:[,.;]|$)))*)(\\s+tiện ích (?:ngập tràn|bạt ngàn|đầy đủ))?');
  const V_GIAO = RU('[Gg]iao (?:với|lộ với|cắt)\\s+((?:các\\s+)?(?:tuyến\\s+)?(?:đường\\s+|phố\\s+)*)' + DAI_TEN), V_GIAO2 = RU('giao thoa các tuyến (?:đường|phố)\\s+[^.;]+'), V_NGAY = RU('[Nn]gay\\s+(?:cổng\\s+)?(?=(?:cầu|công viên|[Tt]rường|[Đđ]ại học|bệnh viện|chợ|hồ|ga|các trường|Đại lộ)\\s+\\p{L})'), V_NGO = /((?:nhiều|các) ngõ)\s*:\s*\d+(?:\s*,\s*\d+)*/gu, V_LAN = RU('sau\\s+([Ss]hophouse|dãy shophouse)\\s+' + TEN);
  const HOA_LAI = [[/hồ đắc di/g, 'Hồ Đắc Di'], [/phố đại la(?!\p{L})/gu, 'phố Đại La'], [/Xuân đỉnh/g, 'Xuân Đỉnh'], [/Cây đàn/g, 'Cây Đàn']];
  const Ch = (mau, t) => /^\p{Lu}/u.test(mau) ? t[0].toUpperCase() + t.slice(1) : t;
  function boViTriDong(n, mp) {
    let t = n; for (const [a, b] of HOA_LAI) t = t.replace(a, b); const lon = (s) => !mp && CHO_LON.test(s), gan = (s) => 'gần ' + (lon(s) || !coHoa(s) ? s : loaiCho(s));
    t = t.replace(V_NGO, '$1').replace(V_LAN, 'sau dãy shophouse').replace(/phía đối diện(?= (?:chuẩn bị|sắp|đang))/g, 'gần đó').replace(V_VIEW, '$1 $2');
    t = t.replace(V_NGA, (m, tr, so, ten) => { if (/^cách $/i.test(tr) && !/bước/.test(m)) return m; const s = /^\d$/.test(so) ? ({ 3: 'ba', 4: 'tư', 5: 'năm', 6: 'sáu' }[so] || 'tư') : so.toLowerCase(), l = ten && lon('ngã ' + s + ' ' + ten), to = 'gần ' + (l ? (/^sở|^vọng/iu.test(ten) ? 'Ngã Tư ' + ten[0].toUpperCase() + ten.slice(1) : 'ngã ' + s + ' ' + ten) : /năm|sáu/.test(s) ? 'nút giao lớn' : 'ngã ' + s);
      if (!tr && !/^\S*(?:ngã|Ngã)/u.test(m)) return Ch(m, to); return !tr ? (l || !ten ? m : 'ngã ' + s) : /^gần $/i.test(tr) && l ? m.replace(/ngã tư (sở|vọng)/iu, (a, b) => 'Ngã Tư ' + b[0].toUpperCase() + b.slice(1)) : Ch(m, to); });
    t = t.replace(V_SAU, (m, a, s) => a + ' thoáng, gần ' + (coHoa(s) ? loaiCho(s) : s.replace(/^sân trường$/, 'trường học')));
    t = t.replace(V_HANG, (m, co, s, them, ti) => co ? 'có nhiều tiện ích' : Ch(m, lon(s) ? 'gần ' + s + them + (ti ? ',' + ti : '') : 'gần ' + loaiCho(s) + (ti && loaiCho(s) !== 'nhiều tiện ích' ? ',' + ti : '')));
    for (let i = 0; i < 3; i++) t = t.replace(V_SAT, (m, a, s0, them) => { const [s, d] = tach(s0); if (/^(?:(?:mặt )?(?:phố|đường)|trục)(?!\p{L})/iu.test(s)) { if (!/\p{Lu}|^mặt/u.test(s)) return m; const p = s.replace(new RegExp('^((?:mặt )?(?:phố|đường))\\s+(?:chính\\s+)?' + TEN + '(?:\\s+kéo dài)?', 'iu'), /sau\s/.test(a) ? '$&' : '$1'); return Ch(m, 'gần ' + p.replace(/^(phố|đường)$/, '$1 lớn')) + d + them; }
      if (!coHoa(s) && !coLoai(s)) return m; return Ch(m, gan(s)) + d + (lon(s) || !/khu đô thị|KĐT|kđt/.test(s) ? them : ''); });
    t = t.replace(/(?<!\p{L})(?:[Cc]hỉ )?([Cc])ách (?:chỉ |đúng )?(?:\d|một|vài) nhà (?:là )?(?:ra|đến|tới) (?:mặt )?ngõ/gu, (m, c) => (/^\p{Lu}/u.test(m) ? 'Gần' : 'gần') + ' ngõ').replace(/(?<!\p{L})([Cc])ách ([Đđ]ại lộ(?: \p{Lu}\p{L}+)+) (?:khoảng |chỉ |tầm )?\d+(?:[.,]\d+)? ?k?m(?!\p{L})/gu, (m, c, d) => (c === 'C' ? 'Gần ' : 'gần ') + d);
    if ((t.match(new RegExp(TEN + '\\s*' + V_KHOANG, 'gu')) || []).length > 1 && /[Cc]ách/.test(t)) t = t.replace(RU('([Cc])ách\\s+((?:\\p{L}+\\s+){0,4}?' + DAI_TEN + ')\\s*' + V_KHOANG), (m, c, s) => (c === 'C' ? 'Gần ' : 'gần ') + s).replace(new RegExp('(' + TEN + ')\\s*' + V_KHOANG, 'gu'), '$1');
    t = t.replace(V_NHA1, (m, o) => Ch(m, o ? 'gần đường' + o : 'gần mặt phố')).replace(V_NHA2, (m) => Ch(m, 'gần mặt phố')).replace(V_NHA4, (m) => /^nhà/i.test(m) ? Ch(m, 'nhà gần phố') : 'gần mặt phố').replace(V_NHA3, (m) => Ch(m, 'gần mặt phố'));
    t = t.replace(V_CACH_LA, (m, s) => Ch(m, gan(s))).replace(V_CACH_PHO, '$1 ').replace(/((?:phố|đường)) mới (?=\d+\s*m)/g, '$1 chỉ ').replace(V_CACH_CHO, (m, c, s) => !lon(s) && !coLoai(s) ? m.replace(s, 'phố lớn') : (c === 'C' ? 'Gần ' : 'gần ') + (lon(s) ? s : loaiCho(s)));
    t = t.replace(V_RA_PHO, (m, a, b) => a + b).replace(V_RA_TEN, (m, dem, a, s) => lon(s) || coLoai(s) || /^(?:Bia|Đền|Đình|Lăng|Big|Royal|Times)\s/u.test(s) ? Ch(m, 'gần ' + (lon(s) ? s : loaiCho(s))) : dem + a + 'phố');
    t = t.replace(V_DAU, (m, v, ten) => /ngõ|ngách/.test(v) ? Ch(m, 'gần đầu ngõ') : Ch(m, (mp ? '' : 'gần ') + v + ' ' + ten)).replace(V_DAU2, (m) => Ch(m, 'gần ')).replace(V_GIAO2, 'gần nhiều tuyến đường lớn').replace(V_GIAO, (m, v) => Ch(m, new RegExp('(?:,|và)\\s*' + TEN, 'u').test(m) ? 'gần nhiều tuyến phố lớn' : 'gần tuyến đường lớn')).replace(V_NGAY, (m) => Ch(m, 'gần '));
    if (t === n) return n; t = t.replace(/(?<!\p{L})[Gg]ần\s+(?:gần|Gần|ngay gần)\s+/gu, (m) => Ch(m, 'gần ')).replace(/(?<=, )Gần (?=\p{L})/gu, 'gần ').replace(/(?<!\p{L})chỉ (?=gần )/gu, '').replace(/(?<!\p{L})Chỉ gần /gu, 'Gần ').replace(/[ \t]{2,}/g, ' ').replace(/\s+([,.;])/g, '$1');
    if ((t.match(/tiện ích/gi) || []).length > 1) t = t.replace(/(?:,| và)\s+gần nhiều tiện ích(?=\s*(?:[,.;]|$))/giu, '');
    const dd = /^[-+]?\s*/.exec(t)[0], co = new Set(), ve = t.slice(dd.length).replace(/[.\s]+$/, '').split(/,\s+/).filter(v => { const k = v.toLowerCase().trim(); if (/^gần /.test(k) && co.has(k)) return false; co.add(k); return true; });
    return dd + hoaDau(ve.join(', ')) + (/\.\s*$/.test(n) ? '.' : '');
  }
  const DAN_RIENG = new Set(['+ Chỉ 10m ra mặt phố Định Công Thượng.']);
  function boViTri(bai, x) {
    const goc = String(bai == null ? '' : bai); if (LA_CC(goc, x)) return goc; const mp = laMatPho(goc, x); let dau = true; const da = new Set();
    return goc.split('\n').map(l => { if (!l.trim() || dau) { if (l.trim()) dau = false; return l; } if (SDT.test(l) || /^[-+]\s*(?:diện tích|pháp lý|giá|tầng \d)/iu.test(l)) return l;
      const n = l.normalize('NFC'); if (DAN_RIENG.has(n.trim())) return l; const t = boViTriDong(n, mp); if (t === n) return l; const k = t.toLowerCase().replace(/[^\p{L}\d]+/gu, ' ').trim(); if (da.has(k)) return null; da.add(k); return t; }).filter(l => l !== null).join('\n');
  }
  const conViTri = (bai, x) => boViTri(bai, x) !== String(bai);
  return { boViTri, conViTri };
  })();
  const khuon = (bai, x) => chotBai(khuonGoc(bai, x), x);
  function khuonGoc(bai, x) {
    bai = theoNgo(bai);
    const L = chuanChu(bai).split('\n').map(l => l.trim()).filter(Boolean); if (L.length < 3) return L.length ? dauCong(L.join('\n')) : ''; x = x || {}; L[0] = loGocTen(L[0], L.slice(1).join('\n'));
    if (/^\+ (?:Diện tích|Giá)/mu.test(L.join('\n')) && /^\+ Giá/mu.test(L.join('\n')) && /^\+ (?:Pháp lý|Giá)/u.test(L[L.length - 1])) return dauCong(L.join('\n'));
    const boD = (l) => l.replace(/^\+\s*/, ''), iG = L.findIndex((l, i) => i && /(?:^|\.\s+|\+\s)Giá (?:chào|thuê|:|bán)[^\n]*$/u.test(l) && l.length < 220); if (iG < 0 || !/^(?:Bán|Cho thuê|Sang nhượng)/iu.test(L[0])) return dauCong(L.join('\n'));
    const m = /^(.*?)(Giá(?: chào| thuê| bán|:)[^\n]*)$/u.exec(boD(L[iG])), pl = m[1].trim(), gia = m[2].trim(), than = L.filter((l, i) => i && i !== iG).map(boD);
    const iDT = than.findIndex(l => /^diện tích/iu.test(l)), dt = iDT >= 0 ? than.splice(iDT, 1)[0] : '', tang = [], conLai = [], gopSo = (s) => s.replace(/^((?:tầng|t)\s*)(\d+(?:,\s*\d+)+)(?=\s*:)/iu, (m, a, ds) => { const n = ds.split(/,\s*/).map(Number); return n.length > 1 && n.every((v, k) => !k || v === n[k - 1] + 1) ? a + n[0] + '–' + n[n.length - 1] : m; });
    for (const l of than) { const c = /^công năng\s*:\s*((?:tầng|trệt|tum|hầm).*)$/iu.exec(l), n = /^(?:tầng|t)\s*\d/iu.test(l); if (!c) { (n && /^(?:tầng|t)\s*\d+(?:\s*[–-]\s*\d+)?\s*:/iu.test(l) ? tang : conLai).push(l); continue; } c[1].replace(/\.\s*$/, '').split(/;\s*/).forEach(v => tang.push(gopSo(v.charAt(0).toUpperCase() + v.slice(1)) + '.')); }
    const co = diemManh([...conLai, ...tang].join('\n'), x), T0 = L[0].toLowerCase(), cau = /, (?:dt \d|giá \d)/u.test(T0), chuaCo = co.filter(v => !T0.includes(cau ? v.replace(/^có /, '') : v) && !(cau && /^mặt tiền \d/.test(v) && /, mt \d/.test(T0))), dau = chuaCo.shift();
    const td = dau && !cau && !/ – /.test(L[0]) && (L[0] + dau).length < 95 ? L[0].replace(/[.\s]+$/, '') + ' – ' + dau : L[0]; if (td === L[0] && dau) chuaCo.unshift(dau);
    const tom = chuaCo.slice(0, 4), noi = ' ' + (td + ' ' + tom.join(' ')).toLowerCase() + ' ';
    const giu = conLai.filter(l => !l.replace(/\.\s*$/, '').toLowerCase().split(/,\s+/).every(v => v.split(' ').length <= 3 && noi.includes(v.trim())));
    return dauCong([td, tom.length >= 2 ? tom.join(', ').replace(/^./u, c => c.toUpperCase()) + '.' : '', dt, gia, ...tang, ...giu, ...(tom.length === 1 && !giu.length ? [tom[0].replace(/^./u, c => c.toUpperCase()) + '.'] : []), pl].filter(Boolean).join('\n'));
  }
  function donKyTu(bai) {
    const L = String(bai == null ? '' : bai).replace(/[\u00ad\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff\ufffd]/g, '').split('\n'), can = /căn hộ|tập thể|chung cư(?! mini)|officetel/iu.test(L[0]);
    return L.map((l) => { if (!l.trim() || SDT.test(l) || /https?:|#can\//.test(l)) return l; let t = l;
      t = t.replace(/(?<=\S) {2,}/g, ' ').replace(/\[/g, '(').replace(/\]/g, ')').replace(/\(\s+/g, '(').replace(/\s+\)/g, ')').replace(/(?<=\p{Ll}{2})\((?=[\p{Ll}\d])/gu, ' (').replace(/\s*\(\s*\)/g, '').replace(/(?<=[\p{L}\d]) & (?=[\p{L}\d])/gu, ' và ');
      t = t.replace(/^([-+]\s*)(?:[:;,.]\s*)+/u, '$1').replace(/(?:,\s*)+[:;]\s*/g, ', ').replace(/,(?:\s*,)+/g, ',').replace(/(?<=[\p{L}\d)])\s+([,;:])(?=\s|$)/gu, '$1').replace(/(?<!\p{L}|\d\s*)tầng:\s*(?=\d)/giu, (m) => m.replace(':', '').replace(/\s*$/, ' '));
      if (!can) t = t.replace(/^([-+]\s*)T\s?(\d{1,2}(?:\s*[-–,&+]\s*T?\d{1,2})*)(?![\d.]|\p{L})\s*[:.]?\s*(?!đến|tới|CN|chủ nhật)(?=\p{L}|\d+ ?(?:phòng|ngủ|PN))/u, (m, a, n) => a + 'Tầng ' + n.replace(/[T\s]/g, '').replace(/[-–&+,]/g, ', ') + ': ');
      return t; }).join('\n');
  }
  const OTO_NGU = /(?<!\p{L})(mặt ngõ |ngõ |có thể (?:để |cho )?|để (?:được )?|cho |có |gara (?:cho )?)?(?:\d+\s+)?(?:xe\s+)?(?:ô\s?tô|oto|xe hơi|xe con|xế hộp|xe)(?:\s+(?:CX\s?\d|VF\s?\d|[4-7] chỗ|to|lớn|con))?\s*(?:(?:phòng|p)\s+(?=ngủ[^.,;\n]{0,12} trong nhà))?(?:(?:có thể|được|vào|thoải mái)\s+)*ngủ(?!\s*(?:khép|rộng|thoáng|tầng|master|\d))(?:\s+(?:qua đêm|đêm|ngon|được|thoải mái|ở|ngay))*(?:\s+(?:trong|tại|ở)\s+(?:nhà|gara|sân nhà|sân))?(?:\s+(?:là có thật|rất tiện lợi|rất tiện|thoải mái|được))?(?![\p{L}])/giu;
  const boOtoNgu = (chu) => String(chu == null ? '' : chu).split('\n').map((l) => { const n = l.normalize('NFC'); if (!/ngủ/iu.test(n)) return l; const t = n.replace(OTO_NGU, (m, a, i) => { const ng = /ngõ $/iu.test(a || '') ? a.trim() + ', ' : '', d = 'có gara ô tô'; return ng + (!ng && /^\p{Lu}/u.test(m) ? 'Có gara ô tô' : m === m.toUpperCase() ? d.toUpperCase() : d); }); return t === n ? l : t; }).join('\n');
  const suaChinhTa = (bai) => suaChinhTaGoc(donKyTu(boOtoNgu(bai))), suaChinhTaGoc = (() => {
    const B = [
      ['ngo(?=\\s+\\d)', 'ngõ'], ['ngach(?=\\s+\\d)', 'ngách'], ['hem(?=\\s+\\d)', 'hẻm'], ['pho(?=\\s+\\p{Lu}\\p{L}*[^\\x00-\\x7F])', 'phố'], ['nha(?=\\s+\\d+\\s*(?:m²|m2|tầng))', 'nhà'],
      ['r[ảẢ]nh(?=\\s+(?:\\d{1,2}|[A-Z]\\d?)(?![\\p{L}\\d]))', 'sảnh'], ['sách va ?li', 'xách vali'], ['tấp lập', 'tấp nập'], ['như cầu', 'nhu cầu'], ['thương mai(?!\\s+\\p{L}+\\s+(?:nở|vàng))', 'thương mại'], ['gác xếp', 'gác xép'], ['trục mét', 'chục mét'], ['sửa thàng', 'sửa thành'], ['phong bar', 'phòng bar'], ['cầu thăng(?!\\s*long)', 'cầu thang'],
      ['sâm uất', 'sầm uất'], ['khép kin', 'khép kín'], ['mỗi (?:tẩng|tàng)', 'mỗi tầng'], ['môi tầng', 'mỗi tầng'], ['tầng tủm', 'tầng tum'], ['đại hộc', 'đại học'], ['đong tiền', 'dòng tiền'], ['tho[ảả][iả]? mái', 'thoải mái'], ['gường', 'giường'], ['giừơng', 'giường'], ['vỉ hè', 'vỉa hè'], ['tông số', 'tổng số'], ['nhà năm trong', 'nhà nằm trong'], ['thửa đạt', 'thửa đất'], ['mặt phố(?=\\d+\\s*m)', 'mặt phố '], ['cấp(?=\\d)', 'cấp '],
      ['sta(?:r)?lake', 'Starlake'], ['trum\\s*towen', 'Trump Tower'], ['time city', 'Times City'], ['ap+r+(?:t)?ment', 'Apartment'], ['matster', 'master'], ['phenikaa?', 'Phenikaa'], ['cx5', 'CX5'], ['vf3', 'VF3'],
      ['duong noi bo cua khu', 'đường nội bộ của khu'], ['khang trang, rong rai va co ham de xe rieng', 'khang trang, rộng rãi và có hầm để xe riêng'], ['an sinh dinh cao', 'an ninh tốt'], ['co bao ve truc', 'có bảo vệ trực'], ['nha co cay coi thoang mat', 'nhà có cây cối thoáng mát'], ['thang may nhap khau', 'thang máy nhập khẩu'], ['va ham de xe', 'và hầm để xe'], ['chu nha tang lai noi thot', 'chủ nhà tặng lại nội thất'], ['co ban lien tuong', 'cơ bản liền tường'],
    ].map(([a, b]) => [new RegExp('(?<!\\p{L})' + a + '(?!\\p{Ll})', 'giu'), b]);
    return (chu) => { const goc = String(chu == null ? '' : chu), n = goc.normalize('NFC'); let t = n.replace(/(?<!\p{L})(?:rất|tuyệt) phẩm\s+(\p{L})/giu, (m, c) => /^\p{Lu}/u.test(m) ? c.toUpperCase() : c).replace(/[\u200B\u2060\uFEFF]/g, '').replace(/ა/g, 'a').replace(/,\s*:\s*(?=\d)/g, ', ').replace(/^([+-])[ \t]{2,}/gmu, '$1 ');
      for (const [re, b] of B) t = t.replace(re, (m) => /^\p{Lu}/u.test(b) ? b : m.length > 1 && m === m.toUpperCase() && /\p{L}{2}/u.test(m) ? b.toUpperCase() : /^\p{Lu}/u.test(m) ? b[0].toUpperCase() + b.slice(1) : b); return t === n ? goc : t; };
  })();
  const { boSoCan, conSoCan } = (() => {
    const DV = '(?![\\p{L}\\d²³]|[.,/]\\d|\\s*[-–]\\s*\\d+(?:[.,]\\d+)?\\s*(?:m|tỷ|tr)|\\s*(?:m²|m2|m(?!\\p{L})|mét|%|tỷ|tỉ|triệu|tr(?!\\p{L})|nghìn|phòng|pn(?!\\p{L})|p(?!\\p{L})|n(?!\\p{L})|ngủ|vệ sinh|vs(?!\\p{L})|wc|tầng|căn|hộ|nhà|mặt|thoáng|người|khách|phút|năm|tháng|ngày|bước|xe|thang|sao|ô tô|oto|view|lô|sổ|chủ))';
    const TOA = '\\s*[,.–—-]?\\s*(?:thuộc\\s+|tại\\s+|ở\\s+|nằm\\s+(?:tại|ở|trong)\\s+|của\\s+)?(?:tòa|toà|tháp|block|chung cư|cc(?!\\p{L})|kđt|khu|dự án|tập thể|tt(?!\\p{L})|nhà\\s+\\p{L}?\\d|(?:CT|N|T|HH|VP|OCT|A|B|C|D|S|R|V|K)\\d)';
    const SO_DAI = '(?:(?:[A-Z]{1,2}\\d?[-.]?)?\\d{3,5}[AB]?|\\d{1,2}[AB]\\d{2}|(?:[A-Z]{1,2}\\d?[-.])?\\d{1,2}[-.]\\d{2}[AB]?)', SO_NGAN = '(?:\\d{1,2}[AB]?|[A-Z]{1,2}[-. ]?\\d{1,2}[AB]?(?=\\s*[,–—-]?\\s*(?:tòa|toà|tháp|block)))';
    const T0 = '(?<![\\p{L}\\d])', CAN = '(?:căn hộ|căn góc|căn)', PH = '(?:phòng|p\\.?h?|ch)', SO = '\\s*(?:số|mã)?\\s*[:.]?\\s*';
    const MAU = [
      [new RegExp(T0 + '(?:số|mã)\\s+(?:căn hộ|căn|phòng)\\s*(?:là|:)?\\s*(?:[A-Z]{1,2}\\d?[-. ]?)?\\d{1,5}[A-Z]?' + DV, 'giu'), true],
      [new RegExp(T0 + '(?:căn hộ|căn|phòng)\\s+số\\s*(?:[A-Z]{1,2}\\d?[-. ]?)?\\d{1,5}[A-Z]?' + DV, 'giu'), false],
      [new RegExp(T0 + '(' + CAN + ')\\s+(?:trục\\s+)?(?:0\\d|\\d{4,5}[AB]?|\\d{1,2}[AB]\\d{2}|(?:[A-Z]{1,2}\\d?[-.])\\d{3,5}[AB]?|[A-Z]\\d{4}|\\d{1,2}[-.]0\\d)' + DV, 'giu'), false],
      [new RegExp(T0 + '(?<!\\d\\s)(?<!mỗi\\s)(' + CAN + ')' + SO + '(?:' + SO_DAI + '|' + SO_NGAN + ')(?=' + TOA + ')' + DV, 'giu'), false],
      [new RegExp(T0 + '(?<!\\d\\s)' + PH + SO + SO_DAI + DV, 'gu'), true], [new RegExp(T0 + '(?:P\\.?H?|CH|PHÒNG|Phòng)\\s*[-:.]?\\s*' + SO_DAI + DV, 'gu'), true],
      [new RegExp(T0 + '(?<!\\d\\s)(?:phòng|p\\.?)\\s*\\d{1,2}[A-Z]?(?=\\s*[,–—-]?\\s*(?:tòa|toà|tháp|chung cư|tập thể|ktt|tt(?!\\p{L})|nhà\\s+\\p{Lu}?\\d))' + DV, 'giu'), true],
    ];
    const dong = (l, dau) => {
      if (!/\d/.test(l)) return l; let t = l;
      for (const [re, het] of MAU) t = t.replace(re, (m, ...g) => het ? '' : (/^(?:căn hộ|căn góc|căn|phòng)/iu.exec(m) || [''])[0].replace(/^phòng$/iu, ''));
      if (t === l) return l;
      if (!dau) t = t.replace(/^([+\-•\s]*)(?:căn hộ|căn góc|căn)\s*[,–—-]?\s*(?=(?:tòa|toà|tháp|block|chung cư|kđt|khu|dự án)(?!\p{L}))/iu, '$1');
      t = t.replace(/((?<!\p{L})(?:căn hộ|căn góc|căn|bán))\s*[–—-]+\s*(?=[\p{L}\d])/giu, '$1 ').replace(/\(\s*\)/g, '').replace(/[ \t]{2,}/g, ' ').replace(/\s+([,.;:)])/g, '$1').replace(/([,–—-])\s*(?:[,–—-]\s*)+/g, '$1 ').replace(/^([+•-]?)\s*[,.;:–—-]+\s*(?=\p{L})/u, (m, a) => a ? a + ' ' : '').replace(/(\p{L})\s*[–—-]\s*$/u, '$1').trimEnd();
      if (!dau && chuCai(t) < 6) return null; return hoaDau(t);
    };
    const boSoCan = (chu) => { const goc = String(chu == null ? '' : chu); let dau = true; return goc.split(/\r?\n/).map(l => { if (!l.trim()) return l; const n = l.normalize('NFC'), t = dong(n, dau); dau = false; return t === n ? l : t; }).filter(l => l !== null).join('\n'); };
    return { boSoCan, conSoCan: (chu) => boSoCan(chu) !== String(chu == null ? '' : chu) };
  })();
  function sach(chu) { return boTenKhu(sachGoc(quyUoc(boSoCan(suaChinhTa(boIcon(chu)))))); }
  function sachGoc(chu) {
    const goc = String(chu == null ? '' : chu); if (!goc.trim()) return goc;
    let dau = true, bo = false;
    const ra = goc.split(/\r?\n/).map(l => { if (!l.trim()) return l; const t = sachDong(l.normalize('NFC'), dau); dau = false; if (t === null) bo = true; return t; }).filter(l => l !== null).join('\n');
    return bo ? ra.replace(/\n{3,}/g, '\n\n').trim() : ra;
  }
  const laNoiBo = (dong) => sachDong(String(dong || '').normalize('NFC'), false) === null;
  const api = { sach, boNghe, conNghe, boViTri, conViTri, laMatPho, nghiemTuc, haiDT, docSoTT, boIcon, dauCong, chuanChu, boSoChu, chotBai, locCuoi, boNhanKieu, loGocTen, khuon, diemManh, yManh, theoNgo, laBaGac, quyUoc, laNoiBo, laTapThe, boTenKhu, boSoCan, conSoCan, suaChinhTa, boYLap, boLapTen, moKyHieu, baiTapThe, dtDung, soatLoi, nghiSai, donKyTu, boOtoNgu };
  if (typeof module === 'object' && module.exports) module.exports = api; else g.LocBai = api;
})(typeof window === 'object' ? window : this);

(function (g) {
  const R = 'Nhà riêng', V = 'Toà văn phòng', C = 'Toà CCMN', D = 'Đất/C4', M = 'Mặt phố', K = 'Liền kề';
  const BANG = {
    CGNP8599: [V, R], CGNP1998: [V, R], CGNP3969: [V, R], BDNP3418: [V, R], BDNP8353: [V, C],
    DDNP4743: [R, C], HBTNP1154: [R, C], DDNP2716: [R, C], DDNP9343: [R, C], DDNP3598: [R, C],
    DDNP7673: [C, R], THNP9897: [C, R], HDNP1563: [M, K],
    DDNP4908: [M, M, 'Đất mặt phố'], BTLNP4377: [R, D], DDNP1762: [D, R], DDNP5990: [D, R], CGNP2261: [K, R], BDNP7519: [R, C] };
  const DAU = { [R]: 'Nhà riêng', [V]: 'Toà văn phòng', [C]: 'Toà CCMN', [D]: 'Đất', [M]: 'Nhà mặt phố', [K]: 'Liền kề' };
  const BO = /^(?:\d+ tầng )?(?:nhà (?:mặt phố|mặt ngõ|riêng|ngõ ô tô|liền kề|cấp 4)|(?:to[àa]|tòa)(?: nhà)?(?: ccmn| văn phòng)?|liền kề|biệt thự|khách sạn|ccmn|đất|nhà)\s+/iu;
  const thuong = (s) => s.replace(/^./u, c => c.toLowerCase());
  const RO = { BDNP8353: 'CHDV' }, MINI = /(?<!\p{L})(?:chung cư mini|ccmn)(?!\p{L})/iu, DV = /(?<!\p{L})(?:căn hộ dịch vụ|chdv)(?!\p{L})/iu;
  const NHAN = /^(?:ngõ[^,.]*|lô góc|thang máy|gara ô tô|mặt phố|kinh doanh|thuê ở|dòng tiền|căn hộ(?: dịch vụ| cao cấp)?|chung cư mini|văn phòng|homestay|cửa hàng|liền kề)$/iu;
  function ro(x) {
    if (!x || x.type !== 'Toà CCMN') return ''; if (RO[x.ma]) return RO[x.ma]; const f = x.feats || [];
    const s = String(x.bai || '').normalize('NFC').split('\n').slice(1).map(l => l.replace(/^[+\s]+|[.\s]+$/g, '')).filter(l => !l.split(/,\s*/).every(p => NHAN.test(p.trim()))).join('\n').replace(/[^\n.]*(?:phù hợp|có thể|tiềm năng|cải tạo|khu vực)[^\n.]*/giu, '');
    return MINI.test(s) ? 'CCMN' : DV.test(s) || f.includes('Căn hộ dịch vụ') ? 'CHDV' : 'CCMN';
  }
  const hoa = (m, r) => m === m.toUpperCase() && /\p{L}{3}/u.test(m) && !/^ccmn$/iu.test(m) ? r.toUpperCase() : /^\p{Lu}/u.test(m) && !/^CCMN$/.test(m) ? r[0].toUpperCase() + r.slice(1) : r;
  function than(t, r) {
    if (typeof t !== 'string' || !r) return t;
    return t.split('\n').map((l, i) => !i || /phù hợp|thích hợp|khu vực|có thể|cải tạo/iu.test(l) ? l : r === 'CHDV' ? l.replace(/(?<!\p{L})(?:căn hộ )?chung cư mini(?!\p{L})|(?<!\p{L})CCMN(?!\p{L})/giu, m => hoa(m, 'căn hộ dịch vụ'))
      : l.replace(/(?<!\p{L})(t[oòóỏ]?[aàáả]\s+(?:nhà\s+)?)căn hộ dịch vụ(?!\p{L})/giu, (m, a) => a + hoa(m.slice(a.length), 'chung cư mini')).replace(/^(\+?\s*)căn hộ dịch vụ(?!\p{L})/iu, (m, a) => a + 'Chung cư mini').replace(/^(\+?\s*ngõ[^.\n]*, )căn hộ dịch vụ(?=\s*[.,]|$)/iu, '$1chung cư mini')).join('\n');
  }
  const sua = (x) => { const y = xep(x); return y && y.type === 'Toà CCMN' ? { ...y, ro: ro(y) } : y; };
  const DAT_MP = /^(?:bán\s+)?(?:lô |mảnh )?(?:đất|nhà cấp 4|nhà c4)\s+(?:lô góc,?\s+)?mặt (?:phố|đường)(?!\p{L})/iu;
  const HT_DAT = /(?:^|\n)[^\n]{0,3}diện tích[^\n]*nhà cấp (?:4|bốn)(?!\p{L})|(?:xác định|chủ) (?:bán|mua) đất|hiện trạng[^\n.]{0,20}(?:đất trống|nhà cấp (?:4|bốn)|(?<![\p{L}\d])c4(?![\p{L}\d]))|nhà hiện (?:là|đang là) (?:c4|cấp 4)/iu;
  function mucPhu(type, t, bai) {
    const ten = String(t || '').normalize('NFC').replace(/^bán\s+/iu, ''), s = String(bai || '').normalize('NFC');
    if (type === D) return /liền kề/iu.test(ten) ? K : /biệt thự/iu.test(ten) ? 'Biệt thự' : R;
    return [M, R, K, 'Biệt thự'].includes(type) && (/^(?:lô |mảnh )?(?:đất|nhà cấp 4|nhà c4)(?!\p{L})/iu.test(ten) || HT_DAT.test(s)) ? D : '';
  }
  const nhan = (type, phu, r) => hien(type === D && phu ? phu + ' · ' + D : [type, phu].filter(Boolean).join(' · '), r);
  function xep(x) {
    if (x && x.cat === 'nhapho' && x.type === D && (DAT_MP.test(String(x.t || '').normalize('NFC')) || /^(?:bán\s+)?(?:nhà\s+)?mặt (?:phố|đường)(?!\p{L})/iu.test(String(x.t || '').normalize('NFC')))) return { ...x, type: M };
    const k = x && x.cat === 'nhapho' && BANG[String(x.ma).toUpperCase()]; if (!k || x.type !== k[0]) return x;
    const dau = k[2] || DAU[k[1]], y = { ...x, type: k[1], t: dau + ' ' + String(x.t || '').normalize('NFC').replace(BO, '') }, L = String(x.bai || '').normalize('NFC').split('\n');
    if (/^bán\s/iu.test(L[0])) L[0] = 'Bán ' + thuong(dau) + ' ' + L[0].replace(/^bán\s+/iu, '').replace(BO, '');
    if (k[1] === D) { y.floors = ''; const i = L.findIndex(l => /^\+ Diện tích/u.test(l)); if (i > 0) L[i] = L[i].replace(/,\s*\d+\s*tầng(?!\p{L})/iu, ''); }
    y.bai = L.join('\n'); return y;
  }
  const LOAI2 = /(?<!\p{L})(t)(o)?([òóàaáo]{1,2}|òa|oà)(\s+)(?:nhà\s+)?(?:CCMN\/CHDV|CCMN|CHDV|chung cư mini|căn hộ dịch vụ|căn hộ cho thuê)(?!\p{L})/giu;
  const hien = (s, r) => typeof s !== 'string' ? s : s.replace(LOAI2, (m, t, o, v, c) => (/^T\p{Lu}/u.test(m) ? 'TÒA' : t + 'òa') + c + (r || 'CCMN'));
  const goc = (s) => typeof s !== 'string' ? s : s.replace(/(?<!\p{L})(t)(òa|oà)(\s+)(?:CCMN\/CHDV|CCMN|CHDV)(?!\p{L})/giu, (m, t, a, c) => t + (a === a.toUpperCase() ? 'OÀ' : 'oà') + c + 'CCMN');
  const api = { BANG, sua, mucPhu, nhan, DAT_MP, ro, than, hien, goc };
  if (typeof module === 'object' && module.exports) module.exports = api; else g.KieuNha = api;
})(typeof window === 'object' ? window : globalThis);

(function (g) {
  const MAX = 98;
  function gonTieuDe(chu) {
    const t = String(chu || '').normalize('NFC').replace(/\s+/g, ' ').trim(); if (t.length <= MAX) return t;
    const m = /\s*[,–-]\s*(?:giá\s*(?:chào|bán)?\s*:?\s*)?\d+(?:[.,]\d+)?\s*(?:tỷ|tỉ|triệu)(?:\s*\d{1,3})?[.\s]*$/iu.exec(t);
    const gia = m ? ' – ' + m[0].replace(/^[\s,–-]+|[.\s]+$/g, '') : '', dau = m ? t.slice(0, m.index) : t, cho = MAX - gia.length;
    const ve = dau.split(/(,\s+|\s+[–-]\s+)/); let r = ve[0];
    for (let i = 1; i < ve.length && (r + ve[i] + ve[i + 1]).length <= cho; i += 2) r += ve[i] + ve[i + 1];
    if (r.length > cho) r = r.slice(0, cho + 1).replace(/\s+\S*$/, '').slice(0, cho);
    return r.replace(/[\s,.–-]+$/, '') + gia;
  }
  const SO = { một: 1, hai: 2, ba: 3, bốn: 4, năm: 5, sáu: 6 };
  function docPhong(chu, canHo) {
    const s = String(chu || '').normalize('NFC').toLowerCase().replace(/(?<!\p{L})(một|hai|ba|bốn|năm|sáu)(?=\s+(?:phòng|nhà|ngủ|vệ|wc|pn|vs))/gu, m => SO[m]), N = '(?<![\\d.,])([1-6])\\s*';
    const sua = new RegExp('sửa (?:lại )?thành ' + N + '(?:phòng )?(?:ngủ|pn)', 'u').exec(s), n = sua || new RegExp(N + '(?:phòng\\s*ngủ|ngủ|pn(?!\\p{L})|n(?=\\d|\\s*[-,.;:/&+)\\n]|\\s+\\d\\s*(?:w|v|t|nhà|phòng)|\\s*$))', 'u').exec(s);
    const v = new RegExp('(?:(?<=\\dn)|(?<![\\d.,]))([1-6])\\s*(?:(?:nhà|phòng)\\s*)?(?:vệ sinh|wc|vs|toilet|w)(?!\\p{L})', 'u').exec(s), mot = (re) => canHo && re.test(s) ? 1 : 0;
    const a = n ? +n[1] : mot(/(?:công năng|thiết kế|bao gồm|gồm)[^\n\d]{0,20}(?:phòng )?ngủ(?!\p{L})/u), w = v ? +v[1] : mot(/(?:^|\n|[+,.])\s*(?:wc|vệ sinh)(?:\s*(?:khép kín|riêng))?\s*(?=[+,.\n]|$)/u);
    return { ngu: a, vs: w };
  }
  const chuPhong = (p) => [p.ngu && p.ngu + ' ngủ', p.vs && p.vs + ' vệ sinh'].filter(Boolean).join(', ');
  function dtTieuDe(chu, dongKho) {
    const s = String(chu || '').normalize('NFC'), so = (v) => v.replace(',', '.').replace(/\.0+$/, ''), M = '(\\d+(?:[.,]\\d+)?)\\s*m(?:²|2|(?!\\p{L}))';
    const dung = new RegExp('(?:diện tích |dt )?(?:sử dụng thực tế|thực tế sử dụng|sử dụng|thực tế|thông thủy)(?: (?:xây|rộng|khoảng|hơn|là|của căn hộ))*\\s*:?\\s*' + M + '(?! mỗi)', 'iu').exec(s) || new RegExp('(?<!\\/|\\d|sổ )' + M + '\\s*(?:sử dụng|thực tế)(?!\\p{L})', 'iu').exec(s);
    const kho = /\s(\d+(?:[.,]\d+)?)\/(\d+(?:[.,]\d+)?)\s+(?:T?\d+|C4|đất)\s/iu.exec(String(dongKho || '')); if (dung) return so(dung[1]); if (kho) return so(kho[2]);
    const m = new RegExp('(?:diện tích|dt|sổ)[^\\d\\n]{0,24}' + M, 'iu').exec(s) || new RegExp('(?<![\\d.,])' + M, 'iu').exec(s); return m && /²|2$/u.test(m[0]) ? so(m[1]) : m ? so(m[1]) : '';
  }
  const QUAN = 'Ba Đình|Hoàn Kiếm|Hai Bà Trưng|Đống Đa|Tây Hồ|Cầu Giấy|Thanh Xuân|Hoàng Mai|Long Biên|Nam Từ Liêm|Bắc Từ Liêm|Hà Đông|Thanh Trì|Gia Lâm|Đông Anh';
  const KN = typeof module === 'object' && module.exports ? require('./kieu-nha.js') : g.KieuNha;
  const TL = () => typeof module === 'object' && module.exports ? require('./tieu-de-loai.js') : g.TieuDeLoai;
  function tuBai(b, F) {
    const LB = F.LocBai, L = String(b.noiDung || '').normalize('NFC').split('\n').filter(l => l.trim()), tho = String(b.tho || '').normalize('NFC'), web = !!b.nguonWeb;
    const cc0 = /CC\d+$/.test(b.nguonWeb || ''), L00 = (L[0] || '').replace(/((?:Tòa|Tháp|Sảnh)\s+\S+)\s+[–-]\s+/u, cc0 ? '$1, ' : '$&');
    let dau = (web && (tho.split('\n').find(l => l.trim()) || (/^\P{L}*bán\s/iu.test(L00) ? L00 : b.ten || '').replace(/\s+[–-]\s+.*$|,\s*(?:DT \d|giá \d).*$/iu, ''))) || b.ten || L[0] || ''; dau = KN.goc(dau);
    if (cc0) dau = dau.replace(/((?:Tòa|Tháp|Sảnh)\s+\S+)\s+[–-]\s+/u, '$1, ');
    if (!web) { const l0 = (L[0] || '').replace(/[.\s]+$/, ''); if ((String(b.ten || '').length < 45 && l0.toLowerCase().startsWith(String(b.ten || '').toLowerCase().slice(0, 20)) && l0.length > dau.length) || !/\p{Lu}\p{Ll}+\s+\p{Lu}\p{Ll}/u.test(dau.replace(/^chính chủ /iu, '').slice(4))) dau = l0; dau = dau.replace(/^(?:chính chủ|gia đình)?\s*(?:cần\s+)?bán(?:\s+(?:nhanh|gấp))?\s+/iu, 'Bán '); }
    if (!/^bán\s/iu.test(dau)) return '';
    const chuBai = L.slice(1).join('\n'), chu = tho && web ? tho : chuBai, ca = tho + '\n' + chuBai, ma = b.nguonWeb || '', cc = /CC\d+$/.test(ma) || (!/TT\d+$/.test(ma) && /chung cư(?! mini)/iu.test(dau)), tt = /TT\d+$/.test(ma) || /tập thể/iu.test(dau);
    let ten = dau.replace(/^bán\s+/iu, '').replace(/^\d+ tầng\s+(?=nhà)/iu, '');
    if (!web) ten = ten.replace(/(?:\s*[,–-]\s*|\s+)(?:diện tích\s*|dt\s*)?\d+(?:[.,]\d+)?\s*m(?:²|2)(?!\p{L}).*$/iu, '').replace(/\s*[–-]\s*/g, ', ');
    ten = ten.replace(/\s*[.–,-]+\s*$/, '').replace(new RegExp('(?:\\s*[,–-]\\s*|\\s+)(?:quận\\s+)?(?:' + QUAN + ')$', 'iu'), (m, i, t) => /^\s*[,–-]/.test(m) || /\p{Lu}\p{L}*\s+\p{Lu}/u.test(t.slice(0, i)) ? '' : m).replace(/\s*[,–-]?\s*(?:thành phố |tp\.? )?Hà Nội$/iu, '').trim();
    const phoTS = () => { const m = /^[\d.+\-\/A-Z\s]*?\s*(\p{Lu}\p{L}*(?:\s+(?:\p{Lu}\p{L}*|\d{1,2}(?=\s+\p{Lu}?\d)))*)\s+\d/u.exec(String(b.thongSo || '').normalize('NFC').replace(/^\S+\s+/, 'x ').replace(/^x /, '')); return m ? m[1] : ''; };
    if (/^(?:căn hộ (?:chung cư|tập thể)|nhà riêng|nhà mặt phố|nhà ngõ ô tô|nhà|tòa|toà|đất|toà CCMN)$/iu.test(ten)) { const p = b.nhan && /\p{Lu}/u.test(b.nhan) ? b.nhan.replace(/^(?:đường|phố)\s+/iu, '').split(',')[0] : phoTS(); if (p) ten += ' ' + p; }
    const toa = cc && F.TenToa ? F.TenToa.tim(ma, b.thongSo, ca) : null; if (toa) ten = (/officetel/iu.test(ca) ? 'officetel' : 'căn hộ') + ' chung cư ' + F.TenToa.app(toa);
    if (tt) { ten = LB.boTenKhu(ten, true) || ten; if (!/tập thể/iu.test(ten)) ten = 'căn hộ tập thể ' + ten.replace(/^(?:nhà cấp 4|nhà riêng|căn hộ|nhà)\s+(?:phố\s+)?/iu, ''); const k = F.TenToa && F.TenToa.PHO[(/([A-Z]+\d+)$/.exec(ma) || [])[1]]; if (k) ten = 'căn hộ tập thể ' + k; } if (!cc && !tt) { ten = LB.theoNgo(ten, ca).replace(/^nhà riêng(?= )/iu, 'nhà'); ten = LB.loGocTen(LB.loGocTen('Bán ' + ten, tho || chuBai), chuBai).replace(/^Bán\s+/iu, ''); }
    if (ten === ten.toUpperCase()) ten = ten.toLowerCase().replace(/(^|\s)(\p{L})/gu, (m, a, c) => a + c.toUpperCase()); ten = ten.replace(/^(?:Căn Hộ|Nhà|Tòa|Toà|Đất|Căn hộ|Lô)(?: Chung Cư| Tập Thể| Riêng| Mặt Phố)?(?: Mini)?/u, m => m.toLowerCase()).replace(/^(căn hộ tập thể|căn hộ chung cư|nhà|đất) phố /iu, '$1 ');
    ten = F.TenPho ? F.TenPho.sua(ten) : ten; if (cc && F.TenToa) ten = F.TenToa.phay(LB.suaChinhTa(ten)).replace(/\s+[–-]\s+(?!Kim Lũ)/gu, ', ');
    const dt = dtTieuDe(ca, b.thongSo), dat = /^(?:đất|lô đất)/iu.test(ten), c4 = /cấp 4/iu.test(ten), ts = /\s\d+(?:[.,]\d+)?(?:\/\d+(?:[.,]\d+)?)?\s+(\d{1,2})\s+/.exec(' ' + String(b.thongSo || '').replace(/^\S+\s/, ''));
    const mt = /(?<![\d–.,-]|tầng )(\d{1,2})\s*tầng(?!\p{L})/iu, tang = cc || tt || dat || c4 ? '' : (mt.exec(chu.replace(/(?:mỗi|thêm|lên|xây được|cao)[^\n.,]{0,12}\d+\s*tầng/giu, '')) || mt.exec(chuBai) || ts || [])[1] || '';
    const p = cc ? docPhong(ca, true) : {}, dongGia = [...L].reverse().find(l => /^[-+\s]*(?:chủ nhà chào giá|mức giá|giá)(?!\s*(?:trị|thuê))/iu.test(l) && /\d\s*(?:tỷ|tỉ)/iu.test(l)) || '';
    const g = /(\d+(?:[.,]\d+)?)\s*(?:tỷ|tỉ)(?!\p{L}|\s*\/)(?:\s*(\d{1,3})(?!\d|\s*m))?/iu.exec(dongGia), gia = g ? g[1].replace(',', '.') + ' tỷ' + (g[2] ? ' ' + g[2] : '') : F.gia ? String(Math.round(F.gia * 1000) / 1000) + ' tỷ' : '';
    if (!dt && !gia) return ''; const KL = (TL().LOAI[F.loai] || F.loai === 'Đất/C4') && !/^(?:Chung cư|Tập thể)$/.test(F.loai) ? F.loai : TL().loaiTen(dau), q = new RegExp('(?<!\\p{L})(?:' + QUAN + ')(?!\\p{L})', 'u').exec([b.quan, dau, b.thongSo].filter(Boolean).join(' | '));
    return TL().tuTin({ ma, cat: cc ? 'chungcu' : tt ? 'tapthe' : 'nhapho', type: cc || tt ? '' : KL, ro: b.ro, t: 'Bán ' + ten, d: q ? q[0] : '', area: +b.dtWeb || dt, floors: tang, front: b.mtWeb, price: '', rooms: p.ngu ? p.ngu + ' ngủ' : '', bai: 'x\n' + chu });
  }
  function giaBai(b, F) {
    const L = String(b.noiDung || '').normalize('NFC').split('\n').slice(1), l = [...L].reverse().find(l => /^[-+\s]*(?:chủ nhà chào giá|mức giá|giá)(?!\s*(?:trị|thuê))/iu.test(l) && /\d\s*(?:tỷ|tỉ)/iu.test(l)) || '';
    const m = /(\d+(?:[.,]\d+)?)\s*(?:tỷ|tỉ)(?!\p{L}|\s*\/)(?:\s*(\d{1,3})(?!\d|\s*m))?/iu.exec(l); return TL().giaChu(m ? +m[1].replace(',', '.') + (m[2] ? +('0.' + m[2]) : 0) : F.gia);
  }
  function duLieu(b, F) { const x = b.tdx || tuBai(b, F); return x && typeof x === 'object' ? { ...x, ...(x.loai === 'Tập thể' && x.sd ? { dt: x.sd, dtsd: 1 } : {}), gia: giaBai(b, F) || x.gia } : null; }
  const tieuDeMau = (b, F) => { const x = duLieu(b, F || {}); return x ? TL().cau(x, b.tdKieu) : ''; };
  const phienBan = (b, F) => { const x = duLieu(b, F || {}); return x ? TL().phienBan(x) : []; };
  const chuTron = (t) => String(t || '').normalize('NFC').toLowerCase().replace(/[^\p{L}]/gu, '');
  const thayDau = (t, td) => { const L = String(t || '').split('\n'); if (L.length < 2) return t; const r = [td, ...(/^\s*[-+]/.test(L[0]) ? L : L.slice(1))].join('\n'); if (!/^bán (?:căn hộ )?tập thể(?!\p{L})/iu.test(td)) return r;
    const LB = typeof module === 'object' && module.exports ? require('./loc-bai.js') : g.LocBai; return [td, ...LB.baiTapThe(r).split('\n').slice(1)].join('\n'); };
  function datTieuDe(b, F) {
    if (b && b.tdTay && b.tdChu && b.noiDung) { const t = b.tdChu, r = [b.ten, b.noiDung, ...(b.banAI || [])].join('\x00'); chonKieu(b, b.tdKieu, t); b.tdTay = 1; return r !== [b.ten, b.noiDung, ...(b.banAI || [])].join('\x00'); }
    if (!b || b.tdTay || !/\S\s*\n\s*\S/.test(b.noiDung || '')) return false;
    const cu = b.noiDung.split('\n')[0]; if (b.tdMay ? chuTron(cu) !== chuTron(b.tdMay) : false) return false;
    if (!b.nguonWeb) { if (b.tdMay && !b.tdx && !/\dm2(?!\p{L})/u.test(b.tdMay)) return false; }
    else if (!b.tdx && /\dm2(?!\p{L})/u.test(b.tdMay || '')) return false;
    if (!b.tdx) { const x = tuBai(b, F); if (x) b.tdx = x; }
    const t = tieuDeMau(b, F); if (!t) return false; if (b.tdMay === t && cu === t && b.ten === t && (b.banAI || []).every(x => thayDau(x, t) === x)) return false;
    b.ten = b.tdMay = t; b.noiDung = thayDau(b.noiDung, t); if (Array.isArray(b.banAI)) b.banAI = b.banAI.map(x => typeof x === 'string' && x.trim() ? thayDau(x, t) : x); return true;
  }
  function chonKieu(b, kieu, chu) { delete b.tdTay; b.tdKieu = +kieu || 1; b.ten = b.tdMay = chu; b.noiDung = thayDau(b.noiDung, chu); if (Array.isArray(b.banAI)) b.banAI = b.banAI.map(x => typeof x === 'string' && x.trim() ? thayDau(x, chu) : x); return b; }
  const dungTieuDe = (t, b) => b && b.tdMay && b.noiDung ? thayDau(t, b.noiDung.split('\n')[0]) : t;
  function luuTay(b, cu) {
    const d = (t) => String(t || '').split('\n')[0].trim(), a = d(cu.noiDung), m = d(b.noiDung); if (!cu.tdMay || d(b.tdMay) === m && b.ten === m) return b;
    if (b.ten !== cu.ten && m === a && d(cu.ten) === a && b.ten) b.noiDung = thayDau(b.noiDung, b.ten); else if (m !== a && m && b.ten === cu.ten && d(cu.ten) === a) b.ten = m;
    if (d(b.noiDung) !== a) { b.tdTay = 1; b.tdChu = b.tdMay = d(b.noiDung); } return b;
  }
  const api = { luuTay, gonTieuDe, docPhong, chuPhong, dtTieuDe, tieuDeMau, phienBan, chonKieu, datTieuDe, dungTieuDe, MAX };
  if (typeof module === 'object' && module.exports) module.exports = api; else g.TieuDe = api;
})(typeof window === 'object' ? window : globalThis);

(function (g) {
  const BANG = {
    HMCC5083: 'Park 3|Times City', BDCC4787: 'Tòa M1|Vinhomes Metropolis, Liễu Giai', HMCC1201: 'Tòa CT12C|KĐT Kim Văn Kim Lũ', BTLCC8431: 'Tòa N03-T3|KĐT Ngoại Giao Đoàn, Hoàng Minh Thảo', CGCC5390: '|KĐT Nghĩa Đô, ngõ 106 Hoàng Quốc Việt', CGCC8291: 'Tòa N06|KĐT Dịch Vọng, Trần Đăng Ninh', CGCC5157: 'Tòa N07|KĐT Dịch Vọng, Trần Đăng Ninh', CGCC6515: 'Tòa N06|KĐT Dịch Vọng, Trần Quý Kiên', TXCC1832: 'Tòa R4|Royal City, Nguyễn Trãi', CGCC5626: 'Tòa CT4-5|KĐT Yên Hòa, số 6 Dương Đình Nghệ', HDCC8680: 'Tòa CT5A|KĐT Văn Khê, Tố Hữu', HDCC9988: '|Hemisco, KĐT Xa La',
    NTLCC7480: 'Tòa P2|Mỹ Đình Pearl, Châu Văn Liêm', CGCC1747: 'Tòa V4|Home City, 177 Trung Kính', CGCC7168: 'Tòa B6A|KĐT Nam Trung Yên', THCC4136: '|Oriental Westlake, 174 Lạc Long Quân',
    HDCC9570: 'Tòa CT3|The Pride, Tố Hữu', TXCC5798: 'Tòa N5D|Hoàng Đạo Thúy', HDCC5259: 'Tháp A|New Skyline, Văn Quán', TXCC9897: '|Thống Nhất Complex, 82 Nguyễn Tuân',
    HBTCC6837: 'Tòa D|Imperia Sky Garden, 423 Minh Khai', TXCC6636: 'Tòa 17T1|Hapulico, Vũ Trọng Phụng', NTLCC1867: 'Tòa C|C’Land, 81 Lê Đức Thọ', THCC6305: 'Tháp NH2|Kosmo, Xuân La',
    TXCC6671: 'Tòa R4A|Royal City, Nguyễn Trãi', HBTCC5671: 'Tòa A|Hinode, 201 Minh Khai', HDCC3485: 'Tòa CT2|Khu nhà ở Bộ Tư lệnh Thủ đô, Quyết Thắng', CGCC2311: 'Tòa S2|Vinhomes Skylake, Phạm Hùng',
    NTLCC9964: 'Tòa C|789 Mỹ Đình', HMCC6560: 'Tòa B2|Sky Central, 176 Định Công', NTLCC7804: '|36 Nguyễn Hoàng', NTLCC3483: 'Tòa E|Xuân Phương Residence, Trịnh Văn Bô',
    BTLCC7840: 'Tòa HHA|Nhà ở cán bộ chiến sỹ Bộ Công an, Phạm Văn Đồng', HMCC8148: 'Tòa Nơ 5|KĐT Linh Đàm', LBCC7001: 'Tòa CT2A|KĐT Thạch Bàn', BTLCC2702: 'Tòa CT2B|KĐT Nghĩa Đô, 106 Hoàng Quốc Việt',
    THCC3222: 'Tòa R3|Sunshine Riverside, Võ Chí Công', TXCC3767: 'Tòa Summer 2|Goldseason, 47 Nguyễn Tuân', HMCC5724: 'Tòa Nam|Rice City, Bùi Quốc Khái', TXCC8984: 'Tòa G4|Five Star, Kim Giang',
    NTLCC8746: '|FLC Complex, 36 Phạm Hùng', NTLCC9191: '|An Lạc, Lưu Hữu Phước', HBTCC5107: 'Sảnh B|Imperia Sky Garden, 423 Minh Khai', NTLCC9123: 'Tòa CT2A|KĐT Mỹ Đình 2, Lưu Hữu Phước',
    HDCC4462: '|Bình Vượng, 200 Quang Trung', HDCC7615: 'Tòa CT2|HPC Landmark 105, Tố Hữu', HDCC8709: '|KĐT Xa La, Phúc La', CGCC8207: 'Nhà A|Trần Bình', CGCC7082: 'Tòa NO04B1|KĐT Dịch Vọng, Thành Thái',
    CGCC7158: 'Tòa A|Thăng Long Number One, Khuất Duy Tiến', HDCC3196: 'Tháp B|Thiên Niên Kỷ, 4 Quang Trung', TXCC5111: 'Tòa B|283 Khương Trung', NTLCC7696: 'Tòa D|Báo Nhân Dân, Trịnh Văn Bô',
    THCC2545: 'Tòa CT13B|Ciputra, Lạc Long Quân', TXCC6459: 'Tòa C|Imperia Garden, 203 Nguyễn Huy Tưởng', HDCC3179: '|Sông Đà, 131 Trần Phú', CGCC5055: 'Tòa S1|Vinhomes Skylake, Phạm Hùng',
    HDCC8974: 'Tòa CT7G|KĐT Dương Nội, Nguyễn Văn Trác', HDCC6297: 'Tòa 3|Hưng Thịnh, KĐT Kiến Hưng, Phúc La', BTLCC3898: 'Tòa Ruby 2|Goldmark City, 136 Hồ Tùng Mậu', DDCC5049: '|187 Nguyễn Lương Bằng',
    HDCC9371: 'Tòa CT01|Viện 103, Nguyễn Khuyến', LBCC8953: 'Tòa H5|Hope Residences, Nguyễn Lam', CGCC5940: 'Tòa 34T|Yên Hòa Condominium, Hoàng Đạo Thúy', THCC3469: 'Tòa T1|Heritage West Lake, Lạc Long Quân',
    HDCC7048: 'Tòa CT1|ICID Complex, Lê Trọng Tấn', HBTCC9432: 'Tòa A|Hinode, 201 Minh Khai', BTLCC3794: 'Tòa OCT5B|KĐT Resco, Phạm Văn Đồng', HDCC9376: 'Tòa E|Mulberry Lane, Mỗ Lao',
    BTLCC3165: 'Tòa N03-T8|KĐT Ngoại Giao Đoàn, Nguyễn Xuân Khoát', BTLCC5930: 'Tòa NOVO|Kosmo Tây Hồ, 161 Xuân La', TXCC8425: '|Pandora, 53 Triều Khúc', CGCC2259: 'Tòa B|Thăng Long Number One, Khuất Duy Tiến',
    DDCC1477: '|ROX Center, 90 Đường Láng', DDCC1988: '|ROX Center, 90 Đường Láng', DDCC1742: '|Meco Complex, 102 Trường Chinh', DDCC8700: '|Meco Complex, 102 Trường Chinh', DDCC3467: 'Tòa N01|84 Chùa Láng',
    DDCC5952: '|Vườn Xuân, 71 Nguyễn Chí Thanh', DDCC4300: '|The Gloria, 8 Nguyên Hồng', DDCC4943: '|187 Tây Sơn', DDCC7544: 'Tòa CT2A|34 Hoàng Cầu', DDCC5867: 'Tòa M3-M4|91 Nguyễn Chí Thanh',
    DDCC9760: 'Tòa B|Hà Thành Plaza, Thái Thịnh', DDCC3443: 'Tòa A|M3, 91 Nguyễn Chí Thanh', DDCC9644: '|GP Building, 170 Đê La Thành',
    HMCC3808: 'Tòa CT12B|KĐT Kim Văn Kim Lũ', THCC5288: 'Tòa A|Võ Chí Công', LBCC2475: '|ngõ 67 Đức Giang', BTLCC3862: 'Tòa CT1B|KĐT Thành phố Giao Lưu, Phạm Văn Đồng', CGCC9177: 'Tòa N07|KĐT Dịch Vọng, Trần Đăng Ninh',
  };
  const PHO = { DDTT4722: 'Lương Định Của' };
  const DUOI = /\s+\d+(?:[.,]\d+)?(?:\/\d+(?:[.,]\d+)?)?\s+(?:T\d+|C4)\s+(?:\d+(?:[.,]\d+)?\s+)?\d+(?:[.,]\d+)?\s*(?:tỷ|tỉ).*$/iu, KHOI = /^(?:CT|OCT|NO|N|S|R|V|B|T|G|H|HH|NH|M|K|A|C|D|E|U|P|L|I)\d{0,2}[A-Z]?\d{0,2}$/;
  const RIENG = /(?<!\p{L})(Park|Ruby|Sapphire|Spring|Summer|Autumn|Winter)\s?(\d{1,2})(?![\d\p{L}])/iu;
  const hoa = (t) => t[0].toUpperCase() + t.slice(1).toLowerCase();
  function khuTrongBai(bai) {
    const m = /(?<!\p{L})(?:thuộc|(?:nằm|tọa lạc|toạ lạc)\s+(?:trong|tại|ở)|trong lõi|căn hộ tại|căn hộ ở)\s+(khu đô thị|kđt|dự án|khu chung cư)(?:\s+mới)?\s+((?:\p{Lu}[\p{L}\d]*)(?:\s+(?:\p{Lu}[\p{L}\d]*|\d{1,2}(?![\d\p{L}])))*)/iu.exec(String(bai || '').normalize('NFC'));
    if (!m) return ''; const t = (/^(?:\p{Lu}[\p{L}\d]*(?:\s+(?=\p{Lu}|\d)|$)|\d{1,2}(?:\s+(?=\p{Lu})|$))+/u.exec(m[2]) || [''])[0].trim(); return t && t.length <= 30 && !/^(?:Hà Nội|Cao|Trung tâm)/u.test(t) && !QUAN.test(t) ? (/^(?:khu đô thị|kđt)$/iu.test(m[1]) ? 'KĐT ' : '') + t : '';
  }
  function toaTrongBai(bai) {
    const s = String(bai || '').normalize('NFC'), co = new Set();
    const gan = (i) => /(?:gần|cạnh|sát|đối diện|view|nhìn|cách|khu vực)[^,.;\n]{0,20}$/iu.test(s.slice(Math.max(0, i - 40), i).split('\n').pop());
    for (const m of s.matchAll(/(?<!\p{L})(tòa|toà|tháp|block)\s+(?:nhà\s+)?((?:CT|OCT|NO|HH|NH|VP|[A-Z])\d{0,2}[A-Z]?\d{0,2}(?:-[A-Z]?\d{1,2})?)(?![\p{L}\d²])/giu)) {
      if (!/^[A-Z\d-]+$/.test(m[2]) || gan(m.index)) continue;
      co.add((/^tháp$/iu.test(m[1]) ? 'Tháp ' : 'Tòa ') + m[2]);
    }
    if (!co.size) for (const m of s.matchAll(/(?<![\p{L}\d.\/-])((?:[Cc]hung cư|CHUNG CƯ|[Cc][Cc]|[Cc]ụm|[Kk]hối)\s+)?((?:CT|OCT|NO|HH|NH|N)\d{1,2}[A-Z]?\d{0,2}(?:-[A-Z]?\d{1,2})?)(?![\p{L}\d²])(?:\s*[-–,]?\s*(?:đường|phố)?\s*((?:\p{Lu}\p{L}*)(?:\s+\p{Lu}\p{L}*){1,3}))?/gu)) {
      if (gan(m.index)) continue; const w = (m[3] || '').split(/\s+/), pho = [4, 3, 2].some(n => w.length >= n && PHOS().co(w.slice(0, n).join(' ')));
      if (m[1] || pho) co.add('Tòa ' + m[2]);
    }
    return co.size === 1 ? [...co][0] : '';
  }
  function tach(dong, bai) {
    const r = tachDong(dong, bai); if (!r) return null; { const k = toaTrongBai(bai); if (k && k.split(' ')[1] !== r.khoi.split(' ')[1] && !/^(?:Park|Tòa (?:Ruby|Sapphire|Spring|Summer|Autumn|Winter))/.test(r.khoi)) r.khoi = k; }
    if (/^(?:Ruby|Sapphire) \d/.test(r.khoi.slice(4)) && /Hồ Tùng Mậu/.test(r.ten) && !/Goldmark/i.test(r.ten)) r.ten = 'Goldmark City, 136 Hồ Tùng Mậu';
    if (/^(?:Spring|Summer|Autumn|Winter) \d/.test(r.khoi.slice(4)) && /Nguyễn Tuân/.test(r.ten) && !/Gold\s?season/i.test(r.ten)) r.ten = 'Goldseason, 47 Nguyễn Tuân';
    if (chiCoPho(r.ten)) { const k = khuTrongBai(bai); if (k && !khong(r.ten).includes(khong(k).replace(/^kdt /, ''))) r.ten = k + ', ' + r.ten; }
    return r;
  }
  function tachDong(dong, bai) {
    let s = String(dong || '').normalize('NFC').replace(/\s+/g, ' ').trim(); if (!DUOI.test(s)) return null; s = s.replace(DUOI, '').replace(/toà/g, 'tòa').replace(/Toà/g, 'Tòa').replace(/TOÀ/g, 'TÒA');
    s = s.replace(/\(\s*\d+(?:[.,/]\d+)*\s*\)/g, ' ').replace(/(?<![\p{L}\d])\p{Lu}\d{2,4}\.\p{Lu}\d{1,3}(?![\p{L}\d])/gu, ' ').replace(/\s+/g, ' ');
    let khoi = ''; const lay = (re, f) => { const m = re.exec(s); if (m && !khoi) { khoi = f(m); s = s.slice(0, m.index) + ' ' + s.slice(m.index + m[0].length); } };
    s = s.replace(/khu đô thị(?: mới)?|KĐTM|KĐT mới/giu, 'KĐT').replace(/(?<!\p{L})(?:P|PH)\.?\s?\d{1,2}\p{Lu}\d{1,2}(?![\p{L}\d])/gu, ' ').replace(/(?<!\p{L})(\p{Lu}\d)\.\s*(?=P?\d{3,4})/gu, '$1 ');
    if (/time'?s?\s*city/iu.test(s)) { const m = /(?<!\p{L})(Park|T)\s?(\d{1,2})(?![\d\p{L}])/iu.exec(s) || /(?<!\p{L})(?:tòa|toà)\s*:?\s*(Park|T)\s?(\d{1,2})(?![\d\p{L}])/iu.exec(String(bai || '').normalize('NFC')); return { khoi: m ? (/^t$/i.test(m[1]) ? 'Tòa T' : 'Park ') + +m[2] : '', ten: 'Times City' }; }
    if (/royal\s*city/iu.test(s)) { const m = /(?<![\p{L}\d])R(\d)([AB]?)\s?[.-]?\s?(?:\d{4}(?!\d)|(?![\d\p{L}]))/iu.exec(s); return { khoi: m ? 'Tòa R' + m[1] + m[2].toUpperCase() : '', ten: 'Royal City, Nguyễn Trãi' }; }
    s = s.replace(/^(?:căn hộ|phòng|căn|p|ch)\s*(?:cc)?\s*\.?\s*\p{Lu}?\d{3,4}\p{Lu}?\d{0,2}(?=[\s\-–,.]|$)/iu, ' ').replace(/(?<![\p{L}\d])(?:p|ph|phòng|căn)\s*\.?\s*\p{Lu}?\d{3,4}\p{Lu}?\d{0,2}(?![\p{L}\d])/giu, ' ');
    s = s.replace(/^\s*căn hộ\s+/iu, ' '); lay(new RegExp('(?:tòa\\s+)?' + RIENG.source, 'iu'), m => 'Tòa ' + hoa(m[1]) + ' ' + +m[2]);
    lay(/(?<!\p{L})(tòa|tháp|sảnh|nhà|đơn nguyên)\s+(\p{Lu}{0,3}\d{0,2}\p{Lu}?\d{0,2})(?![\p{L}\d])(?!\s*(?:ở|hỗn))/iu, m => !/^(?:\p{Lu}+[\dA-Z]*|\p{L}|\d[\dA-Z]*)$/u.test(m[2]) || /[À-ỹ]/u.test(m[2]) ? '?' : (/^(?:tháp|sảnh)$/iu.test(m[1]) ? m[1][0].toUpperCase() + m[1].slice(1).toLowerCase() : 'Tòa') + ' ' + m[2].toUpperCase());
    s = s.replace(/^[\s\-–,.]*(?:cc|chung cư)\s+(?=(?:CT|OCT|NO|N|HH|B|S|R)\d)/iu, ' '); if (!khoi) { const m = s.replace(/^[\s\-–,.]+/, '').split(/[\s,]+/)[0]; if (/\d/.test(m) && KHOI.test(m)) { khoi = 'Tòa ' + m; s = s.replace(m, ' '); } }
    if (khoi && !khoi.split(' ')[1]) return null;
    let ten = s.replace(/(?<!\p{L})(?:khu\s+)?(?:chung cư|cc|tòa nhà|tòa)(?!\p{L})/giu, ' ').replace(/^[\s\-–,.:]+|[\s\-–,.:]+$/g, '').replace(/\s+[-–]\s+/g, ', ').replace(/\s*,[\s,]*/g, ', ').replace(/\s+/g, ' ').trim();
    ten = ten.replace(/((?:\p{Lu}\p{L}*\s+){1,3}\p{Lu}\p{L}*)\s+\1$/u, '$1').replace(/^số\s+(?=\d)/iu, '');
    if (!ten || /[()]|\d\.\d|\d{4}|\/|^\p{Lu}?\d+\p{Lu}?$/u.test(ten) || !/\p{Lu}\p{Ll}+\s+\p{Lu}\p{Ll}+/u.test(ten) || ten.length > 60) return null;
    if ((ten.match(/\d{3}/g) || []).length > 1 || /\p{L}\d{3}/u.test(ten)) return null;
    return { khoi, ten };
  }
  function tim(ma, dong, bai) { const k = (/([A-Z]{2,5}\d{3,5})$/.exec(String(ma || '')) || [])[1], v = BANG[k]; if (v) { const [khoi, ten] = v.split('|'); return { khoi, ten }; } return tach(dong, bai); }
  const PHOS = () => typeof module === 'object' && module.exports ? require('./ten-pho.js') : g.TenPho;
  const KHU = ['nam trung yên', 'mỗ lao', 'trung hòa', 'nhân chính', 'pháp vân'], LIEN = /(?:Kim Văn[ -]*Kim Lũ|789 Mỹ Đình|Kosmo Tây Hồ|Heritage West Lake|Royal City|Times City)$/u, QUAN = /^(?:Ba Đình|Hoàn Kiếm|Hai Bà Trưng|Đống Đa|Tây Hồ|Cầu Giấy|Thanh Xuân|Hoàng Mai|Long Biên|Nam Từ Liêm|Bắc Từ Liêm|Hà Đông|Thanh Trì|Gia Lâm|Đông Anh)$/u;
  const khong = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, ' ').trim();
  function tachPho(v, conPhay) {
    const k = /^(.*?\S)\s+((?:KĐT|Khu đô thị)\s+\p{Lu}.*)$/u.exec(v); if (k && !/\s[-–]$/.test(k[1])) return [...tachPho(k[1], conPhay), ...tachPho(k[2], conPhay)];
    if (LIEN.test(v)) return [v]; const w = v.split(' ');
    for (let n = Math.min(5, w.length); n >= 2; n--) {
      const ten = w.slice(-n).join(' '); if (!/^\p{Lu}/u.test(ten) || !(PHOS().co(ten) || KHU.includes(ten.toLowerCase()))) continue;
      let dau = w.slice(0, -n).join(' '), so = ''; const m = /(?:^|\s)((?:số\s+\d+|\d{2,}|\d+\/\d+)[A-Z]?(?:\/\d+)*)$/iu.exec(dau), ng = /(?:^|\s)((?:ngõ|ngách|hẻm)\s+[\d/.]+)$/iu.exec(dau);
      if (ng) { so = ng[1] + ' '; dau = dau.slice(0, ng.index).trim(); } else if (m && !/(?:Landmark|Tòa|Tháp|Sảnh|Nhà)$/iu.test(dau.slice(0, m.index).trim())) { so = m[1] + ' '; dau = dau.slice(0, m.index).trim(); }
      if (conPhay && !so && /\s[-–]$/.test(dau)) return [v];
      dau = dau.replace(/\s+[-–]$/, ''); if (!dau || /^\d+[A-Z]?$/.test(dau) || (!so && /(?:^|\s)(?:KĐT|khu|khu đô thị|đô thị|ngõ|ngách|phố|đường|số|viện|bộ|làng|chợ|dự án|tòa|nhà|của)$/iu.test(dau))) return [v];
      return [dau, so + ten];
    }
    return [v];
  }
  function phay(chu) {
    const t = String(chu == null ? '' : chu).normalize('NFC'), m = /^((?:bán\s+)?(?:căn hộ|officetel)(?:\s+chung cư)?\s+)(\S.*)$/iu.exec(t.trim()); if (!m || /^(?:tập thể|chung cư)(?!\p{L})/iu.test(m[2])) return chu;
    let r = m[2].replace(/(?<!\p{L})khu đô thị(?: mới)?(?=\s+\p{Lu})/giu, 'KĐT').replace(/\.\s+(?=\p{Lu}\p{L}{2})/gu, ', ').replace(/\s+[-–]\s+(?=(?:số\s+)?\d+[A-Z]?\s+\p{Lu}\p{Ll})/giu, (x, i, c) => /^\s+[-–]\s+789 Mỹ Đình/.test(c.slice(i)) ? x : ', ');
    let v = r.split(/\s*,\s*/).filter(Boolean); { const cp = v.some((x, i) => i && !QUAN.test(x)); v = v.flatMap(x => tachPho(x, cp)); }
    v = v.filter((x, i) => { const a = ' ' + khong(x) + ' '; if (QUAN.test(x)) return true; return !v.some((y, j) => { const b = ' ' + khong(y) + ' '; return j !== i && (j < i ? b.includes(a) : b !== a && b.startsWith(a)); }); });
    return m[1] + v.join(', ');
  }
  const thuanDiaChi = (ten) => !/,/.test(ten) && ten !== '789 Mỹ Đình' && (/^\d+[A-Z]?\s/.test(ten) || PHOS().co(ten) || KHU.includes(ten.toLowerCase()));
  const chiCoPho = (ten) => { const t = String(ten || '').replace(/^(?:ngõ|ngách|hẻm|đường|phố)\s+(?:[\d/.]+\s+)?/iu, '').trim(); return !/[,\d]/.test(t) && (PHOS().co(t) || KHU.includes(t.toLowerCase())); };
  const thieu = (t) => { const m = /^(?:bán\s+)?căn hộ(?:\s+chung cư)?\s*(.*)$/iu.exec(String(t || '').normalize('NFC').trim()); return m && (!m[1] || chiCoPho(m[1])) ? 'toa-khu' : ''; };
  const web = (t) => t ? 'Căn hộ ' + (t.khoi ? t.khoi + (thuanDiaChi(t.ten) ? ', ' : ' - ') : '') + t.ten : '';
  const app = (t) => t ? (t.khoi ? t.khoi + ', ' : '') + t.ten : '';
  const api = { BANG, PHO, tach, tim, web, app, phay, thieu, khuTrongBai, toaTrongBai };
  if (typeof module === 'object' && module.exports) module.exports = api; else g.TenToa = api;
})(typeof window === 'object' ? window : globalThis);

(function (g) {
  const LOAI = {
    'Mặt phố': { dau: 'nhà Mặt phố', thu: 'y dt mt', y: 'goc mat2 c4 thang tien mat thue viahe ham', so: 1 },
    'Nhà riêng': { dau: 'nhà', thu: 'tang dt y mt', y: 'goc thang gara oto tien mat2 mat hau thue', so: 2 },
    'Biệt thự': { dau: 'nhà Biệt thự', thu: 'y dt tang mt', y: 'lap goc san beboi thang gara mat oto', so: 2 },
    'Liền kề': { dau: 'nhà Liền kề', thu: 'y dt tang mt', y: 'goc thang gara mat oto', so: 1 },
    'Khách sạn': { dau: 'khách sạn', thu: 'tang dt phong y mt', y: 'tien goc thang thue mat', so: 1 },
    'Toà CCMN': { dau: 'tòa CCMN', thu: 'tang dt phong y mt', y: 'tien goc thang mat oto', so: 1 },
    'Toà văn phòng': { dau: 'tòa Văn phòng', thu: 'tang dt y mt', y: 'goc tien thang ham mat', so: 2 },
    'Đất': { dau: 'đất', thu: 'dt mt y', y: 'goc mat2 oto mat hau', so: 1 },
    'Đất mặt phố': { dau: 'đất Mặt phố', thu: 'dt mt y', y: 'goc mat2 viahe', so: 1 },
    'Cấp 4': { dau: 'nhà cấp 4', thu: 'dt mt y', y: 'goc mat2 oto mat hau', so: 1 },
    'Chung cư': { dau: 'căn hộ Chung cư', thu: 'phongngu dt y', y: 'dup goccan nt view mat', so: 1 },
    'Tập thể': { dau: 'tập thể', thu: 'dt phongngu', y: 'goccan nt mat', so: 0 },
  };
  const n1 = (v) => { const k = parseFloat(String(v == null ? '' : v).replace(',', '.')); return isFinite(k) && k > 0 ? k : 0; };
  const chuSo = (k) => String(Math.round(k * 100) / 100), chuMT = (k) => String(Math.floor(k * 10 + 1e-6) / 10);
  function loaiTen(t) {
    const s = String(t || '').normalize('NFC').replace(/^bán\s+/iu, '').split(/[,–]/).slice(0, 2).join(',');
    if (/chung cư mini|(?<!\p{L})(?:ccmn|chdv)(?!\p{L})|căn hộ (?:cho thuê|dịch vụ)/iu.test(s)) return 'Toà CCMN'; if (/tập thể/iu.test(s)) return 'Tập thể'; if (/^(?:căn hộ|chung cư|officetel)/iu.test(s)) return 'Chung cư';
    if (/văn phòng/iu.test(s)) return 'Toà văn phòng'; if (/khách sạn/iu.test(s)) return 'Khách sạn'; if (/^(?:nhà )?biệt thự/iu.test(s)) return 'Biệt thự'; if (/^(?:nhà |đất )?liền kề/iu.test(s)) return 'Liền kề';
    if (/mặt (?:phố|đường)/iu.test(s)) return 'Mặt phố'; if (/^(?:lô |mảnh )?đất|cấp 4|(?<!\p{L})c4(?!\p{L})/iu.test(s)) return 'Đất/C4'; return 'Nhà riêng';
  }
  const BO = /^(?:\d+ tầng|tòa nhà|toà nhà|toà|tòa|nhà|căn hộ|chung cư mini|chung cư|tập thể|ccmn|chdv|cho thuê|dịch vụ|văn phòng|khách sạn|biệt thự|liền kề|riêng|mặt phố|mặt đường|mặt ngõ|ngõ ô tô|ngõ xe 3 gác|ngõ 3 gác|trong ngõ|phân lô|cấp 4|c4|\d mặt(?: tiền| thoáng| phố| ngõ)?|lô đất|mảnh đất|đất|phố|đường|tại|ở)\s+(?=\S)/u;
  function tenDuong(t, quan) {
    let s = String(t || '').normalize('NFC').replace(/^bán\s+/iu, '').trim(); { const v = s[0] ? s[0].toLowerCase() + s.slice(1) : s; if (BO.test(v) && !/^(?:đường|phố|ngõ|đê) \p{Lu}/u.test(v)) s = v; }
    for (let i = 0; i < 9; i++) { const c = s; s = s.replace(/^(?:lô góc|căn góc)\s*,?\s*/iu, '').replace(/^(?:CCMN|CHDV)\s+/u, '').replace(BO, '').replace(/^(?:Mặt phố|Văn phòng|Chung cư|Tập thể|Biệt thự|Liền kề)\s+(?=\p{Lu})/u, ''); if (c === s) break; }
    s = s.replace(/\s*,\s*(?:lô góc|căn góc|ngõ ô tô)\s*$/iu, '').replace(/\s+(?:lô góc|căn góc)$/iu, ''); const q = String(quan || '').normalize('NFC').trim();
    if (q && s.toLowerCase().endsWith(', ' + q.toLowerCase())) s = s.slice(0, -q.length - 2); return s.replace(/[\s,.–-]+$/, '').trim();
  }
  function diem(than, manh, ten) {
    const s = String(than || '').normalize('NFC'), y = {}, co = (re) => { for (const m of s.matchAll(re)) { const tr = s.slice(Math.max(0, m.index - 30), m.index).split(/[\n.;,]/).pop(); if (!/(?:cách|ra|gần|cạnh|sát|tới|đến|có thể|tiềm năng|phù hợp|khu vực|không|chưa|để|làm|dự kiến|tương lai)(?!\p{L})/iu.test(tr)) return m; } return null; };
    const tien = String(manh.tien || '').replace(/(\d)[,](\d)/g, '$1.$2').replace(/(\d)-(\d)/, '$1–$2').replace(/^(dòng tiền|doanh thu) (\d+(?:\.\d+)?)(?= )/, (m, a, k) => new RegExp('gần\\s*' + k.replace('.', '[.,]') + '\\s*(?:triệu|tr|tỷ)', 'iu').test(s) ? a + ' gần ' + k : m);
    if (manh.goc === 'lô góc' || /(?<!\p{L})lô góc(?!\p{L})/iu.test(ten || '')) y.goc = 'lô góc'; if (manh.goc === 'căn góc') y.goccan = 'căn góc';
    if (co(/(?<![\p{L}\d])(?:2|hai) mặt tiền(?!\p{L})/giu)) y.mat2 = '2 mặt tiền'; if (manh.mat) y.mat = manh.mat; if (manh.thang) y.thang = 'thang máy';
    if (co(/gara (?:ô tô|để ô tô|xe hơi)/giu)) y.gara = 'gara ô tô'; if (manh.ham) y.ham = 'có tầng hầm'; if (tien) y.tien = tien; if (manh.thue) y.thue = 'đang cho thuê'; if (manh.viahe === 'vỉa hè rộng') y.viahe = 'vỉa hè rộng'; if (manh.hau) y.hau = 'nở hậu';
    y.oto = manh.oto === 'ô tô tránh' ? 'ngõ ô tô tránh' : manh.oto || (/ngõ ô tô/iu.test(ten || '') ? 'ngõ ô tô' : ''); if (/ô tô vào nhà/.test(y.oto)) delete y.gara;
    const lap = co(/(?<!\p{L})(song lập|đơn lập|tứ lập)(?!\p{L})/giu); if (lap) y.lap = lap[1].toLowerCase(); if (co(/(?<!\p{L})sân vườn(?!\p{L})/giu)) y.san = 'sân vườn'; if (co(/(?<!\p{L})(?:hồ|bể) bơi(?: riêng)(?!\p{L})/giu)) y.beboi = 'bể bơi riêng';
    const dup = /(?<!\p{L})(duplex|penthouse)(?!\p{L})/iu.exec((ten || '') + '\n' + s); if (dup) y.dup = dup[1][0].toUpperCase() + dup[1].slice(1).toLowerCase(); if (manh.nt) y.nt = 'đủ nội thất'; if (manh.view) y.view = manh.view;
    if (/(?:đã|được) cơi nới|cơi nới (?:thêm|rộng|lên)|chuồng cọp/iu.test(s) && !/chưa cơi nới/iu.test(s)) y.coi = 'đã cơi nới';
    const p = /(\d+) phòng/.exec(manh.phong || ''), q = co(/(?<!\d)(\d{1,2})\s*(?:phòng|căn hộ|căn)(?!\s*(?:ngủ|vệ|khách|tắm|bếp|\/|mỗi|một|1 tầng))(?!\p{L})/giu); y.soPhong = p ? +p[1] : 0;
    if (!y.soPhong) for (const m of s.matchAll(/(?:tổng(?: cộng| số)?|gồm|có|quy mô|với|chia)\s*(?:là\s*)?(\d{1,2})\s*(?:phòng|căn hộ|căn)(?!\s*(?:ngủ|vệ|khách|tắm|bếp|mỗi))(?!\p{L})([^\n]{0,20})/giu)) { const tr = s.slice(Math.max(0, m.index - 24), m.index).split('\n').pop(); if (+m[1] >= 6 && !/tầng|sàn/iu.test(tr) && !/^[^,.;]{0,12}(?:\/|mỗi|một tầng)/iu.test(m[2])) { y.soPhong = +m[1]; break; } }
    if (!y.soPhong) { const m = /(?:^|,)\s*\+?\s*(\d{1,2}) phòng(?=\s*(?:[,.\n]|$))/imu.exec(s); if (m && +m[1] >= 6) y.soPhong = +m[1]; }
    return y;
  }
  function cacY(x) {
    const kieu = x.loai === 'Mặt phố' && x.dat ? 'Đất mặt phố' : x.loai === 'Đất/C4' ? (x.dat ? 'Đất' : 'Cấp 4') : LOAI[x.loai] ? x.loai : 'Nhà riêng', L = LOAI[kieu], mt = n1(x.mt), y = { ...(x.y || {}) };
    if (kieu === 'Mặt phố' && x.c4) y.c4 = 'nhà cấp 4';
    const dau = kieu === 'Toà CCMN' ? 'tòa ' + (x.ro === 'CHDV' ? 'CHDV' : 'CCMN') : kieu === 'Chung cư' && x.officetel ? 'căn hộ Officetel' : L.dau, ten = /Mặt phố$/.test(dau) ? String(x.ten || '').replace(/^(?:Phố|phố|Đường|đường) (?=\p{Lu})/u, (m, i, c) => /^Đường Láng/.test(c) ? m : '') : x.ten;
    return { kieu, L, y, dau: 'Bán ' + dau + (ten ? ' ' + ten : ''), dt: n1(x.dt) ? (x.dtsd ? 'DTSD ' : 'DT ') + chuSo(n1(x.dt)) + 'm²' : '', tang: n1(x.tang) >= 1 && !x.c4 ? Math.floor(n1(x.tang)) + ' tầng' : '', mt: mt >= 4 && mt < 100 && !(n1(x.dt) && mt > n1(x.dt) / 2) ? 'MT ' + chuMT(mt) + 'm' : '',
      phong: y.soPhong ? y.soPhong + ' phòng' : '', phongngu: x.pn ? x.pn + 'PN' + (x.vs && kieu === 'Chung cư' ? ' ' + x.vs + 'VS' : '') : x.studio ? 'Studio' : '', gia: x.gia ? 'giá ' + String(x.gia).replace(/^giá\s+/iu, '') : '', diem: L.y.split(' ').map((k) => y[k]).filter(Boolean) };
  }
  const MAX = 98, noi = (a) => a.filter(Boolean).join(', ');
  function vua(c, thu, so) {
    const viet = (o) => noi([o.dau, ...thu.map((k) => k === 'y' ? noi(c.diem.slice(0, o.so)) : k === 'phongngu' ? o.phongngu : k === 'mt' && o.boMT ? '' : c[k] || (k === 'quan' ? c.quan : '')), c.gia]), o = { dau: c.dau, so, phongngu: c.phongngu }; let t = viet(o);
    while (t.length > MAX) {
      if (o.so > 0) o.so--; else if (/ \dVS$/.test(o.phongngu)) o.phongngu = o.phongngu.replace(/ \dVS$/, ''); else if ((c.kieu === 'Chung cư' || c.kieu === 'Tập thể') && o.dau.split(', ').length > (/ (?:Tòa|Tháp|Park) /u.test(o.dau) ? 2 : 1)) o.dau = o.dau.replace(/,\s*[^,]*$/, ''); else if (!o.boMT && c.mt) o.boMT = 1; else return can('TieuDe', './tieu-de.js').gonTieuDe(t);
      t = viet(o);
    }
    if (o.phongngu !== c.phongngu) { const v = viet({ ...o, phongngu: c.phongngu }); if (v.length <= MAX) return v; }
    return t;
  }
  const KIEU = [[1, 'Chuẩn'], [2, 'Nhấn vị trí'], [3, 'Nhấn đặc điểm'], [4, 'Nhấn công năng'], [5, 'Ngắn gọn']];
  function soan(x, kieu = 1) {
    const c = cacY(x), thu = c.L.thu.split(' '), y = c.y; if (!x.ten || (!c.dt && !c.gia)) return '';
    if (kieu === 2) { c.quan = x.quan && !String(x.ten).toLowerCase().includes(String(x.quan).toLowerCase()) ? x.quan : ''; const gan = [y.oto, y.goc, y.viahe, y.view].filter(Boolean); c.diem = gan; return vua(c, ['quan', 'y', 'dt', ...(thu.includes('phongngu') ? ['phongngu'] : ['tang'])], 1); }
    if (kieu === 3) return vua(c, ['y', 'dt', ...(thu.includes('tang') ? ['tang'] : []), ...thu.filter((k) => /phongngu|mt/.test(k))], 3);
    if (kieu === 4) { const cn = [y.tien, y.thue && !y.tien && y.thue, y.thang, y.nt].filter(Boolean); c.diem = cn; if (!cn.length && !c.phong) return ''; const du = [...(c.tang && thu.includes('tang') ? ['tang'] : []), ...(c.phong && thu.includes('phong') ? ['phong'] : []), ...(thu.includes('phongngu') ? ['phongngu'] : [])]; return vua(c, [...(thu.includes('phong') ? ['phong'] : []), 'y', ...du.filter((k) => k !== 'phong'), 'mt', 'dt'].filter((k) => k !== 'mt' || thu.includes('mt')), 2); }
    if (kieu === 5) return vua(c, ['dt'], 0);
    return vua(c, thu, c.L.so);
  }
  const phienBan = (x) => { const co = new Set(); return KIEU.map(([k, ten]) => ({ kieu: k, ten, chu: soan(x, k) })).filter((v) => v.chu && !co.has(v.chu) && co.add(v.chu)); };
  const dauQuan = (x) => { const c = cacY(x); return noi([c.dau, x.quan && !String(x.ten).toLowerCase().includes(String(x.quan).toLowerCase()) && x.quan]); };
  function nguoiGo(dong, quan, t) {
    const l = String(dong || '').normalize('NFC').trim().replace(/[.\s]+$/, ''), q = String(quan || '').normalize('NFC').trim(); if (!l || !/^bán\s/iu.test(l)) return false;
    const a = l.replace(/\s+–\s+[^–]*$/u, ''); if (q && a.toLowerCase().endsWith(q.toLowerCase())) { const c = (s) => tenDuong(s, quan).toLowerCase().replace(/^(?:phố|đường)\s+/u, '').replace(/[^\p{L}\d]+/gu, ' ').trim(); return !!t && !/căn hộ|chung cư|tập thể/iu.test(a) && c(a).includes(c(t).split(' ').slice(-2).join(' ')) && c(a).length > c(t).length + 3; }
    const v = l.split(', ').slice(1); if (!v.length && !/\d\s*(?:tỷ|tỉ|m²|m2)/iu.test(l)) return false;
    if (/^bán (?:căn hộ )?tập thể /iu.test(l) && v.length && v.every((k) => /^(?:DT(?:SD)? [\d.,]+m[²2]|(?:sử dụng|cơi nới) [\d.,]+m[²2]|tầng \d+|\dPN|Studio|đủ nội thất|căn góc|giá [\d.,]+ (?:tỷ|triệu)(?: \d+)?)$/iu.test(k))) return false;
    return !(v.length && /(?:^|, )(?:DT [\d.]+m2|giá [\d.]+ tỷ(?: \d+)?)$/u.test(l) && v.every((k) => /^(?:DT [\d.]+m2|\d+ tầng|\d ngủ(?: \d vệ sinh)?|\d vệ sinh|\dPN(?: \dVS)?|giá [\d.]+ tỷ(?: \d+)?|[\p{Lu}\d][^,]*|mặt phố [^,]*|ngõ [^,]*)$/u.test(k)) && !/m²/.test(l));
  }
  const node = typeof module === 'object' && module.exports, can = (ten, tep) => node ? require(tep) : g[ten];
  const giaChu = (v) => { const k = n1(v); return !k ? '' : k < 1 ? Math.round(k * 1000) + ' triệu' : Math.round(k * 1000) / 1000 + ' tỷ'; };
  function tuTin(r) {
    if (!r || r.cat === 'chothue') return null; const LB = can('LocBai', './loc-bai.js'), TP = can('TenPho', './ten-pho.js'), TT = can('TenToa', './ten-toa.js'), TD = can('TieuDe', './tieu-de.js');
    const bai = String(r.bai || '').normalize('NFC'), L = bai.split('\n').filter((l) => l.trim()), dau = /^\P{L}*bán\s/iu.test(L[0] || '') ? L[0] : '', quan = String(r.d || '').normalize('NFC').replace(/^(?:quận|huyện)\s+/iu, '').trim();
    const than = LB.chuanChu('x\n' + (dau ? L.slice(1) : L).join('\n')).split('\n').slice(1).join('\n'), ma = (/([A-Z]{2,5}\d{3,5})$/.exec(String(r.ma || '')) || [])[1] || '';
    let t = LB.boLapTen(LB.suaChinhTa(String(r.t || '')).trim()), loai = r.cat === 'chungcu' ? 'Chung cư' : r.cat === 'tapthe' ? 'Tập thể' : r.type || loaiTen(t); const x = { loai, quan, gia: giaChu(r.price) }; if (r.ro) x.ro = r.ro;
    if (loai === 'Chung cư' || loai === 'Tập thể') {
      t = LB.boSoCan(t); const p = TD.docPhong([r.rooms, than].filter(Boolean).join('.\n'), true); if (p.ngu) x.pn = p.ngu; if (p.vs) x.vs = p.vs; if (!p.ngu && /(?<!\p{L})studio(?!\p{L})/iu.test(t + ' ' + than)) x.studio = 1; if (/officetel/iu.test(t + '\n' + than)) x.officetel = 1;
    }
    if (loai === 'Chung cư') {
      const k = TT.BANG[ma] && TT.tim(ma); if (k) x.ten = TT.app(k);
      else { let s = t.replace(/^(?:bán\s+)?(?:(?:căn hộ|chung cư|officetel)\s+)+/iu, '').trim(); s = TT.phay('Căn hộ ' + TP.sua(s)).replace(/^Căn hộ\s+/u, '').replace(/\s+[–-]\s+(?!Kim Lũ)/gu, ', '); const toa = TT.toaTrongBai(than); if (toa && !/(?:^|[\s,])(?:Tòa|Tháp|Sảnh|Park|Nhà|(?:CT|OCT|N|NO|HH|R|S|V|B|T)\d)/u.test(s)) s = toa + ', ' + s; x.ten = s; }
    } else if (loai === 'Tập thể') { const s = TT.PHO[ma] || LB.boTenKhu(t, true).replace(/^(?:bán\s+)?(?:(?:căn hộ|nhà|tập thể)\s+)+/iu, ''); x.ten = tenDuong(TP.sua(s), quan); }
    else {
      t = LB.theoNgo(TP.sua(t), than); x.ten = tenDuong(t, quan); const s = t.replace(/^bán\s+/iu, ''), dt = /diện tích[^\n]*/iu.exec(than);
      if (/^(?:lô |mảnh )?đất(?!\p{L})/iu.test(s)) x.dat = 1; else if (/cấp 4|(?<![\p{L}\d])c4(?![\p{L}\d])/iu.test(s) || (dt && /nhà cấp 4/iu.test(dt[0]) && n1(r.floors) <= 1)) x.c4 = 1;
      if (loai === 'Nhà riêng' && x.c4 && n1(r.floors) <= 1) x.loai = 'Đất/C4'; if (loai === 'Đất/C4' && !x.dat) x.c4 = 1;
      if (n1(r.floors) && !x.dat) x.tang = n1(r.floors); if (n1(r.front)) x.mt = n1(r.front); if (/Đường Láng/.test(t) && x.ten === 'Láng') x.ten = 'Đường Láng';
    }
    x.dt = n1(TD.dtTieuDe(than, '')) || n1(r.area); if (n1(r.area) && (x.dt > n1(r.area) * (loai === 'Tập thể' ? 5 : 3) || x.dt < n1(r.area) * .5)) x.dt = n1(r.area); if (loai === 'Tập thể') { const sd = LB.dtDung(than, n1(r.area)); x.dt = sd || n1(r.area) || x.dt; if (sd) x.dtsd = 1; }
    x.y = diem(than, LB.yManh('x\n' + than, { cat: r.cat, type: loai, front: 0 }), t); for (const k of Object.keys(x.y)) if (!x.y[k]) delete x.y[k];
    if (dau && nguoiGo(dau, quan, r.t)) { x.tay = loai === 'Tập thể' ? LB.baiTapThe(dau.trim()) : dau.trim(); x.tayGia = x.gia; }
    return x.ten ? x : null;
  }
  const tayMoi = (x) => { const a = /^([\d.]+) (tỷ|triệu)$/.exec(x.tayGia || ''), b = /^([\d.]+) (tỷ|triệu)$/.exec(x.gia || ''); if (!a || !b || x.gia === x.tayGia) return x.tay; return x.tay.replace(new RegExp('(?<![\\d.,])' + a[1].replace('.', '[.,]') + '(\\s*)' + a[2] + '(?!\\p{L})', 'giu'), (m, k) => b[1] + (k || ' ') + b[2]); };
  const cau = (x, kieu) => !x ? '' : x.tay ? can('TieuDe', './tieu-de.js').gonTieuDe(tayMoi(x)) : soan(x, kieu || 1) || soan(x, 1);
  const api = { tuTin, cau, giaChu, LOAI, KIEU, loaiTen, tenDuong, diem, soan, phienBan, dauQuan, nguoiGo, n1 };
  if (typeof module === 'object' && module.exports) module.exports = api; else g.TieuDeLoai = api;
})(typeof window === 'object' ? window : globalThis);
(() => {
'use strict';
const L = window.LocBai;
const DC_RE = /(?<!\p{L})(?:(?:ngõ|ngách|hẻm|kiệt)\s+(?:số\s+)?\d+(?![\d.,]*\s*(?:gác|m|mét|ô tô|oto|xe|mặt|thoáng|tầng)(?!\p{L}))|số(?:\s+nhà)?\s+\d+(?!\s*(?:tầng|phòng|m|mét)(?!\p{L}))|(?:phòng|căn)\s+(?:số\s+)?[A-Z]?\d{3,}|nhà\s+\d{2,}(?!\d|[.,]?\d*\s*(?:cm|m|mét|tầng|phòng|tỷ|năm)(?!\p{L})))/iu;
const MAU_THUA = /^(?:thiết kế(?: chi tiết| nhà)?|thiết kê|mô tả chi tiết|thông tin (?:sản phẩm|căn hộ|căn nhà)|thông số(?: vàng| nổi bật)?|điểm nổi bật|ưu điểm(?: nổi bật)?|cụ thể công năng|công năng|kết cấu(?: nhà)?|trong nhà|trên sổ|vị trí|tiện ích)$/iu;
const boMau = (l) => { const d = /^[^\p{L}\d]*/u.exec(l)[0], cham = /\.\s*$/.test(l), v = l.slice(d.length).replace(/\.\s*$/, '').split(/,\s+/), g = v.filter(x => !MAU_THUA.test(x.trim())); return g.length === v.length ? l : g.length ? d + g[0].charAt(0).toUpperCase() + g.join(', ').slice(1) + (cham ? '.' : '') : null; };
const suaGo = (t) => String(t || '').normalize('NFC').replace(/(?<!\p{L})(n)go(?=\s+\d)/giu, '$1gõ').replace(/(?<!\p{L})(n)gach(?=\s+\d)/giu, '$1gách').replace(/(?<!\p{L})(h)em(?=\s+\d)/giu, '$1ẻm').replace(/(?<!\p{L})(s)o nha(?=\s+\d)/giu, '$1ố nhà').replace(/(?<![\d.,])\d{3,}(?=mặt(?!\p{L}))/giu, '').replace(/(?<!\p{L})(ngõ)\s+(?:3|ba)\s+gác/giu, '$1 xe 3 gác').replace(/^\P{L}*(?:gia đình|chủ nhà|gia chủ|chủ)\s+\p{Lu}[^\n]{0,40}(?:19[3-9]\d|200\d)\.?[ \t]*(?:\n|$)/gimu, '').replace(/\n{3,}/g, '\n\n');
const TANG = /,?\s*(?:ở\s*)?(?<!\p{L})(?:tầng|lầu)\s*(?:số\s*)?(?:\d+(?:\s*\/\s*\d+)?|thấp|trung|cao|đẹp)(?![\p{L}\d])/giu;
const lap = s => { let t; do { t = s; s = s.replace(/(^|[^\p{L}\p{N}])((?:[\p{L}\p{N}]+[ \t]+){0,2}[\p{L}\p{N}]+)[ \t]+\2(?![\p{L}\p{N}])/giu, '$1$2'); } while (s !== t); return s; };
const hoa = s => s.replace(/^([^\p{L}\d]*)(\p{Ll})/u, (_, a, c) => a + c.toUpperCase());
window.LOC_TIN = {
  khuon: L.khuon, boNghe: L.boNghe, boViTri: L.boViTri, theoNgo: L.theoNgo, laBaGac: L.laBaGac, chuanChu: L.chuanChu, boYLap: L.boYLap, baiTapThe: L.baiTapThe, soatLoi: L.soatLoi, nghiSai: L.nghiSai, boLapTen: L.boLapTen, tenPho: window.TenPho.sua, loGocTen: L.loGocTen, gonTen: window.TieuDe.gonTieuDe, tenToa: window.TenToa, kieuNha: window.KieuNha, tieuDe: window.TieuDeLoai, docPhong: (s, canHo) => window.TieuDe.chuPhong(window.TieuDe.docPhong(s, canHo)),
  ten(t, cat) {
    t = L.boLapTen(lap(L.suaChinhTa(suaGo(t)).trim())); if (cat === 'chungcu' || cat === 'tapthe') t = L.boSoCan(t);
    if (cat === 'tapthe') { t = L.boTenKhu(t, true).replace(/^(?:căn hộ\s+)?tập thể\s*/iu, '').trim(); return ('Tập thể ' + t).trim(); }
    if (cat === 'chungcu') { const r = t.replace(/^(?:căn hộ|chung cư)\s*/iu, '').replace(/\s*chung cư\s+\d*\s*/iu, ' ').trim(); return r ? window.TenToa.phay('Căn hộ ' + r) : 'Căn hộ chung cư'; }
    return t;
  },
  bai(s, cat) {
    const canHo = cat === 'chungcu' || cat === 'tapthe'; s = suaGo(String(s || '').replace(/\[object Object\]/g, ''));
    s = s.split(/\r?\n/).map((l, i) => DC_RE.test(l) ? (i ? null : l.replace(DC_RE, '')) : l).filter(l => l !== null).join('\n');
    if (cat === 'tapthe') s = L.boTenKhu(s, true);
    s = s.replace(/^Pháp lý: Sổ[^\n]*$/gmu, m => m.replace(/sẵn sàng giao dịch/u, 'ssgdx'));
    s = L.sach(s).replace(/^(Pháp lý:[^\n]*)$/gmu, m => m.replace(/,\s*[^,.\n]*(?:cất két|giao dịch)[^,.\n]*(?=[,.])/giu, '')).split('\n').map(l => l.replace('ssgdx', 'sẵn sàng giao dịch')).map((l, i) => i && l.trim() ? boMau(l) : l).filter(l => l !== null);
    return s.map(l => hoa(lap(canHo ? l.replace(TANG, '') : l).replace(/\s+([,.])/g, '$1').replace(/^(\+\s*)[,.]\s*/, '$1'))).filter(l => !/^[+\s.,]+$/.test(l) || !l.trim()).join('\n').trim();
  }
};
})();
