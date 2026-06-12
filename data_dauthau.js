const questionsData = [
    {
        "num": "1",
        "question": "Câu 1: Trường hợp nào sau đây bắt buộc phải lựa chọn nhà thầu theo quy định tại Luật Đấu thầu?",
        "options": {
            "A": "A: Gói thầu thuộc dự án sử dụng vốn ngân sách nhà nước của cơ quan nhà nước",
            "B": "B: Lựa chọn nhà thầu của doanh nghiệp nhà nước không sử dụng vốn ngân sách nhà nước",
            "C": "C: Lựa chọn nhà thầu của đơn vị sự nghiệp công lập tự bảo đảm chi thường xuyên không sử dụng ngân sách nhà nước",
            "D": "D: Việc thuê, mua, thuê mua nhà, trụ sở, tài sản gắn liền với đất"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 1: trường hợp nào sau đây bắt buộc phải lựa chọn nhà thầu theo quy định tại luật đấu thầu? a: gói thầu thuộc dự án sử dụng vốn ngân sách nhà nước của cơ quan nhà nước b: lựa chọn nhà thầu của doanh nghiệp nhà nước không sử dụng vốn ngân sách nhà nước c: lựa chọn nhà thầu của đơn vị sự nghiệp công lập tự bảo đảm chi thường xuyên không sử dụng ngân sách nhà nước d: việc thuê, mua, thuê mua nhà, trụ sở, tài sản gắn liền với đất"
    },
    {
        "num": "2",
        "question": "Câu 2: Chọn phương án đúng về phạm vi điều chỉnh của Luật Đấu thầu?",
        "options": {
            "A": "A: Quy định về quản lý nhà nước đối với hoạt động đấu thầu",
            "B": "B: Quy định về thẩm quyền và trách nhiệm của các cơ quan, tổ chức, cá nhân trong hoạt động đấu thầu",
            "C": "C: Quy định về hoạt động lựa chọn nhà thầu thực hiện gói thầu, hoạt động lựa chọn nhà đầu tư thực hiện dự án đầu tư kinh doanh",
            "D": "D: Tất cả phương án trên đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 2: chọn phương án đúng về phạm vi điều chỉnh của luật đấu thầu? a: quy định về quản lý nhà nước đối với hoạt động đấu thầu b: quy định về thẩm quyền và trách nhiệm của các cơ quan, tổ chức, cá nhân trong hoạt động đấu thầu c: quy định về hoạt động lựa chọn nhà thầu thực hiện gói thầu, hoạt động lựa chọn nhà đầu tư thực hiện dự án đầu tư kinh doanh d: tất cả phương án trên đều đúng"
    },
    {
        "num": "3",
        "question": "Câu 3: Trường hợp nào sau đây không thuộc đối tượng áp dụng của Luật Đấu thầu?",
        "options": {
            "A": "A: Gói thầu mua thuốc, hoá chất, vật tư xét nghiệm sử dụng nguồn ngân sách nhà nước của bệnh viện công lập A",
            "B": "B: Gói thầu xây dựng đường giao thông sử dụng vốn đầu tư công do Ban Quản lý dự án đầu tư xây dựng công trình tỉnh A làm chủ đầu tư",
            "C": "C: Gói thầu mua sắm trang thiết bị làm việc sử dụng vốn nhà nước của Văn phòng UBND tỉnh A",
            "D": "D: Hoạt động mua phần mềm kế toán của hộ kinh doanh cá thể"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 3: trường hợp nào sau đây không thuộc đối tượng áp dụng của luật đấu thầu? a: gói thầu mua thuốc, hoá chất, vật tư xét nghiệm sử dụng nguồn ngân sách nhà nước của bệnh viện công lập a b: gói thầu xây dựng đường giao thông sử dụng vốn đầu tư công do ban quản lý dự án đầu tư xây dựng công trình tỉnh a làm chủ đầu tư c: gói thầu mua sắm trang thiết bị làm việc sử dụng vốn nhà nước của văn phòng ubnd tỉnh a d: hoạt động mua phần mềm kế toán của hộ kinh doanh cá thể"
    },
    {
        "num": "4",
        "question": "Câu 4: Theo quy định pháp luật về đấu thầu, gói thầu nào là gói thầu cung cấp dịch vụ tư vấn?",
        "options": {
            "A": "A: Thiết kế và cung cấp hệ thống xử lý nước thải",
            "B": "B: Gói thầu lập nhiệm vụ quy hoạch vùng",
            "C": "C: Gói thầu quảng cáo trên nền tảng xã hội và phát sóng trên VTV",
            "D": "D: Gói thầu mua phần mềm kế toán MISA"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 4: theo quy định pháp luật về đấu thầu, gói thầu nào là gói thầu cung cấp dịch vụ tư vấn? a: thiết kế và cung cấp hệ thống xử lý nước thải b: gói thầu lập nhiệm vụ quy hoạch vùng c: gói thầu quảng cáo trên nền tảng xã hội và phát sóng trên vtv d: gói thầu mua phần mềm kế toán misa"
    },
    {
        "num": "5",
        "question": "Câu 5: Theo quy định pháp luật về đấu thầu, gói thầu nào là gói thầu cung cấp dịch vụ phi tư vấn?",
        "options": {
            "A": "A: Gói thầu in sổ công tác của tỉnh A",
            "B": "B: Gói thầu thuê kiểm toán dự án",
            "C": "C: Gói thầu mua phần mềm kế toán hỗ trợ doanh nghiệp khởi nghiệp sáng tạo, doanh nghiệp nhỏ do phụ nữ làm chủ",
            "D": "D: Gói thầu xây dựng trụ sở làm việc của tỉnh A."
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 5: theo quy định pháp luật về đấu thầu, gói thầu nào là gói thầu cung cấp dịch vụ phi tư vấn? a: gói thầu in sổ công tác của tỉnh a b: gói thầu thuê kiểm toán dự án c: gói thầu mua phần mềm kế toán hỗ trợ doanh nghiệp khởi nghiệp sáng tạo, doanh nghiệp nhỏ do phụ nữ làm chủ d: gói thầu xây dựng trụ sở làm việc của tỉnh a."
    },
    {
        "num": "6",
        "question": "Câu 6: Theo quy định pháp luật về đấu thầu, đấu thầu là gì?",
        "options": {
            "A": "A: Là quá trình lựa chọn nhà thầu để ký kết, thực hiện hợp đồng cung cấp dịch vụ tư vấn, dịch vụ phi tư vấn, mua sắm hàng hóa, xây lắp trên cơ sở bảo đảm cạnh tranh, công bằng, minh bạch, hiệu quả kinh tế và trách nhiệm giải trình",
            "B": "B: Là quá trình lựa chọn nhà đầu tư để ký kết, thực hiện hợp đồng dự án đầu tư kinh doanh trên cơ sở bảo đảm cạnh tranh, công bằng, minh bạch, hiệu quả kinh tế và trách nhiệm giải trình",
            "C": "C: Là quá trình lựa chọn đơn vị để thực hiện hợp đồng thông qua các quy trình, thủ tục do pháp luật đấu thầu quy định.",
            "D": "D: Phương án A và B đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 6: theo quy định pháp luật về đấu thầu, đấu thầu là gì? a: là quá trình lựa chọn nhà thầu để ký kết, thực hiện hợp đồng cung cấp dịch vụ tư vấn, dịch vụ phi tư vấn, mua sắm hàng hóa, xây lắp trên cơ sở bảo đảm cạnh tranh, công bằng, minh bạch, hiệu quả kinh tế và trách nhiệm giải trình b: là quá trình lựa chọn nhà đầu tư để ký kết, thực hiện hợp đồng dự án đầu tư kinh doanh trên cơ sở bảo đảm cạnh tranh, công bằng, minh bạch, hiệu quả kinh tế và trách nhiệm giải trình c: là quá trình lựa chọn đơn vị để thực hiện hợp đồng thông qua các quy trình, thủ tục do pháp luật đấu thầu quy định. d: phương án a và b đều đúng"
    },
    {
        "num": "7",
        "question": "Câu 7: Đấu thầu quốc tế là gì?",
        "options": {
            "A": "A: Là hoạt động đấu thầu mà nhà thầu trong nước, nhà thầu nước ngoài được tham dự thầu",
            "B": "B: Là hoạt động đấu thầu mà nhà thầu trong nước, nhà thầu nước ngoài được tham dự thầu, trong đó nhà thầu trong nước bắt buộc phải liên danh với nhà thầu nước ngoài",
            "C": "C: Là hoạt động đấu thầu chỉ nhà thầu quốc tế được phép tham dự thầu",
            "D": "D: Là hoạt động đấu thầu chỉ nhà thầu trong nước được phép tham dự thầu"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 7: đấu thầu quốc tế là gì? a: là hoạt động đấu thầu mà nhà thầu trong nước, nhà thầu nước ngoài được tham dự thầu b: là hoạt động đấu thầu mà nhà thầu trong nước, nhà thầu nước ngoài được tham dự thầu, trong đó nhà thầu trong nước bắt buộc phải liên danh với nhà thầu nước ngoài c: là hoạt động đấu thầu chỉ nhà thầu quốc tế được phép tham dự thầu d: là hoạt động đấu thầu chỉ nhà thầu trong nước được phép tham dự thầu"
    },
    {
        "num": "8",
        "question": "Câu 8: Giá đề nghị trúng thầu là gì?",
        "options": {
            "A": "A: Là giá dự thầu của nhà thầu ghi trong quyết định phê duyệt kết quả lựa chọn nhà thầu.",
            "B": "B: Là giá dự thầu của nhà thầu được đề nghị trúng thầu sau khi đã được sửa lỗi, hiệu chỉnh sai lệch theo yêu cầu của hồ sơ mời thầu, hồ sơ yêu cầu, trừ đi giá trị giảm giá (nếu có)",
            "C": "C: Là giá dự thầu của nhà thầu chưa tính sửa lỗi, hiệu chỉnh sai lệch và giá trị giảm giá (nếu có)",
            "D": "D: Là giá trị ghi trong hợp đồng giữa chủ đầu tư và nhà thầu"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 8: giá đề nghị trúng thầu là gì? a: là giá dự thầu của nhà thầu ghi trong quyết định phê duyệt kết quả lựa chọn nhà thầu. b: là giá dự thầu của nhà thầu được đề nghị trúng thầu sau khi đã được sửa lỗi, hiệu chỉnh sai lệch theo yêu cầu của hồ sơ mời thầu, hồ sơ yêu cầu, trừ đi giá trị giảm giá (nếu có) c: là giá dự thầu của nhà thầu chưa tính sửa lỗi, hiệu chỉnh sai lệch và giá trị giảm giá (nếu có) d: là giá trị ghi trong hợp đồng giữa chủ đầu tư và nhà thầu"
    },
    {
        "num": "9",
        "question": "Câu 9: Theo quy định pháp luật về đấu thầu, hàng hóa gồm?",
        "options": {
            "A": "A: Máy móc, thiết bị, nguyên liệu, nhiên liệu, vật liệu, vật tư, phụ tùng; sản phẩm; phương tiện; hàng tiêu dùng, phần mềm thương mại",
            "B": "B: Thuốc, hóa chất, vật tư xét nghiệm, thiết bị y tế",
            "C": "C: Phương án A và B đều đúng",
            "D": "D: Logistics, bảo hiểm, quảng cáo, nghiệm thu chạy thử, chụp ảnh vệ tinh"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 9: theo quy định pháp luật về đấu thầu, hàng hóa gồm? a: máy móc, thiết bị, nguyên liệu, nhiên liệu, vật liệu, vật tư, phụ tùng; sản phẩm; phương tiện; hàng tiêu dùng, phần mềm thương mại b: thuốc, hóa chất, vật tư xét nghiệm, thiết bị y tế c: phương án a và b đều đúng d: logistics, bảo hiểm, quảng cáo, nghiệm thu chạy thử, chụp ảnh vệ tinh"
    },
    {
        "num": "10",
        "question": "Câu 10: Đối tượng nào sau đây được hưởng ưu đãi trong lựa chọn nhà thầu?",
        "options": {
            "A": "A: Hàng hóa có xuất xứ Việt Nam",
            "B": "B: Nhà thầu trong nước sản xuất hàng hóa có xuất xứ Việt Nam phù hợp với hồ sơ mời thầu",
            "C": "C: Sản phẩm, dịch vụ thân thiện môi trường theo quy định của pháp luật về bảo vệ môi trường",
            "D": "D: Tất cả các phương án trên đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 10: đối tượng nào sau đây được hưởng ưu đãi trong lựa chọn nhà thầu? a: hàng hóa có xuất xứ việt nam b: nhà thầu trong nước sản xuất hàng hóa có xuất xứ việt nam phù hợp với hồ sơ mời thầu c: sản phẩm, dịch vụ thân thiện môi trường theo quy định của pháp luật về bảo vệ môi trường d: tất cả các phương án trên đều đúng"
    },
    {
        "num": "11",
        "question": "Câu 11: Nhà thầu trong nước nào được hưởng ưu đãi trong lựa chọn nhà thầu?",
        "options": {
            "A": "A: Nhà thầu trong nước sản xuất hàng hóa có xuất xứ Việt Nam phù hợp với hồ sơ mời thầu",
            "B": "B: Nhà thầu trong nước tham dự thầu với tư cách độc lập hoặc liên danh với nhà thầu trong nước khác khi tham dự đấu thầu quốc tế",
            "C": "C: Nhà thầu trong nước có sử dụng lao động nữ, thương binh, người khuyết tật hoặc người dân tộc thiểu số",
            "D": "D: Tất cả các phương án trên đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 11: nhà thầu trong nước nào được hưởng ưu đãi trong lựa chọn nhà thầu? a: nhà thầu trong nước sản xuất hàng hóa có xuất xứ việt nam phù hợp với hồ sơ mời thầu b: nhà thầu trong nước tham dự thầu với tư cách độc lập hoặc liên danh với nhà thầu trong nước khác khi tham dự đấu thầu quốc tế c: nhà thầu trong nước có sử dụng lao động nữ, thương binh, người khuyết tật hoặc người dân tộc thiểu số d: tất cả các phương án trên đều đúng"
    },
    {
        "num": "12",
        "question": "Câu 12: Trường hợp nào sau đây cơ quan, tổ chức, doanh nghiệp được tự quyết định việc lựa chọn nhà thầu trên cơ sở bảo đảm công khai, minh bạch, hiệu quả và trách nhiệm giải trình?",
        "options": {
            "A": "A: Thực hiện gói thầu thuộc dự án sử dụng vốn đầu tư công của cơ quan nhà nước",
            "B": "B: Thực hiện gói thầu thuộc dự án sử dụng vốn đầu tư công của đơn vị sự nghiệp công lập bảo đảm một phần chi thường xuyên",
            "C": "C: Thực hiện gói thầu thuộc dự án sử dụng vốn ngân sách nhà nước của doanh nghiệp nhà nước",
            "D": "D: Lựa chọn nhà thầu của doanh nghiệp nhà nước không sử dụng vốn ngân sách nhà nước, đơn vị sự nghiệp công lập tự bảo đảm chi thường xuyên và chi đầu tư, đơn vị sự nghiệp công lập tự bảo đảm chi thường xuyên không sử dụng ngân sách nhà nước"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 12: trường hợp nào sau đây cơ quan, tổ chức, doanh nghiệp được tự quyết định việc lựa chọn nhà thầu trên cơ sở bảo đảm công khai, minh bạch, hiệu quả và trách nhiệm giải trình? a: thực hiện gói thầu thuộc dự án sử dụng vốn đầu tư công của cơ quan nhà nước b: thực hiện gói thầu thuộc dự án sử dụng vốn đầu tư công của đơn vị sự nghiệp công lập bảo đảm một phần chi thường xuyên c: thực hiện gói thầu thuộc dự án sử dụng vốn ngân sách nhà nước của doanh nghiệp nhà nước d: lựa chọn nhà thầu của doanh nghiệp nhà nước không sử dụng vốn ngân sách nhà nước, đơn vị sự nghiệp công lập tự bảo đảm chi thường xuyên và chi đầu tư, đơn vị sự nghiệp công lập tự bảo đảm chi thường xuyên không sử dụng ngân sách nhà nước"
    },
    {
        "num": "13",
        "question": "Câu 13: Ngôn ngữ sử dụng đối với đấu thầu quốc tế là gì?",
        "options": {
            "A": "A: Tiếng Việt",
            "B": "B: Tiếng Đức",
            "C": "C: Tiếng Anh hoặc tiếng Việt và tiếng Anh",
            "D": "D: Tiếng Đức hoặc tiếng Anh"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 13: ngôn ngữ sử dụng đối với đấu thầu quốc tế là gì? a: tiếng việt b: tiếng đức c: tiếng anh hoặc tiếng việt và tiếng anh d: tiếng đức hoặc tiếng anh"
    },
    {
        "num": "14",
        "question": "Câu 14: Đối với đấu thầu quốc tế, trường hợp ngôn ngữ sử dụng trong hồ sơ mời thầu là tiếng Việt và tiếng Anh thì khi tham dự thầu, nhà thầu được sử dụng ngôn ngữ gì?",
        "options": {
            "A": "A: Chỉ tiếng Việt",
            "B": "B: Chỉ tiếng Anh",
            "C": "C: Tiếng Việt hoặc tiếng Anh",
            "D": "D: Bắt buộc cả tiếng Việt và tiếng Anh"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 14: đối với đấu thầu quốc tế, trường hợp ngôn ngữ sử dụng trong hồ sơ mời thầu là tiếng việt và tiếng anh thì khi tham dự thầu, nhà thầu được sử dụng ngôn ngữ gì? a: chỉ tiếng việt b: chỉ tiếng anh c: tiếng việt hoặc tiếng anh d: bắt buộc cả tiếng việt và tiếng anh"
    },
    {
        "num": "15",
        "question": "Câu 15: Điều kiện để tổ chức đấu thầu quốc tế lựa chọn nhà thầu thực hiện gói thầu mua sắm hàng hóa là gì?",
        "options": {
            "A": "A: Gói thầu mua sắm hàng hóa thông dụng, đơn giản, có sẵn trên thị trường",
            "B": "B: Gói thầu mua sắm hàng hóa mà hàng hóa đó trong nước sản xuất được và đáp ứng các yêu cầu về kỹ thuật, chất lượng, giá nhưng chủ đầu tư yêu cầu phải mua hàng hóa nhập khẩu",
            "C": "C: Gói thầu mua sắm hàng hóa mà hàng hóa đó trong nước không sản xuất được hoặc sản xuất được nhưng không đáp ứng một trong các yêu cầu về kỹ thuật, chất lượng, giá",
            "D": "D: Gói thầu mua sắm hàng hóa thông dụng đã được nhập khẩu và chào bán tại Việt Nam nhưng hàng hóa đó trong nước không sản xuất được"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 15: điều kiện để tổ chức đấu thầu quốc tế lựa chọn nhà thầu thực hiện gói thầu mua sắm hàng hóa là gì? a: gói thầu mua sắm hàng hóa thông dụng, đơn giản, có sẵn trên thị trường b: gói thầu mua sắm hàng hóa mà hàng hóa đó trong nước sản xuất được và đáp ứng các yêu cầu về kỹ thuật, chất lượng, giá nhưng chủ đầu tư yêu cầu phải mua hàng hóa nhập khẩu c: gói thầu mua sắm hàng hóa mà hàng hóa đó trong nước không sản xuất được hoặc sản xuất được nhưng không đáp ứng một trong các yêu cầu về kỹ thuật, chất lượng, giá d: gói thầu mua sắm hàng hóa thông dụng đã được nhập khẩu và chào bán tại việt nam nhưng hàng hóa đó trong nước không sản xuất được"
    },
    {
        "num": "16",
        "question": "Câu 16: Trong trường hợp hủy thầu, toàn bộ hồ sơ liên quan đến quá trình lựa chọn nhà thầu của gói thầu đó có cần phải lưu trữ không?",
        "options": {
            "A": "A: Không cần lưu trữ, hủy hồ sơ ngay sau khi quyết định hủy thầu được ban hành nhưng phải đảm bảo thông tin không bị tiết lộ",
            "B": "B: Không cần lưu trữ, trả lại hồ sơ cho nhà thầu theo nguyên trạng ngay sau khi quyết định hủy thầu được ban hành",
            "C": "C: Có cần lưu trữ, trong thời hạn 05 năm kể từ ngày quyết định hủy thầu được ban hành",
            "D": "D: Có cần lưu trữ, trong thời hạn 03 năm kể từ ngày quyết định hủy thầu được ban hành"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 16: trong trường hợp hủy thầu, toàn bộ hồ sơ liên quan đến quá trình lựa chọn nhà thầu của gói thầu đó có cần phải lưu trữ không? a: không cần lưu trữ, hủy hồ sơ ngay sau khi quyết định hủy thầu được ban hành nhưng phải đảm bảo thông tin không bị tiết lộ b: không cần lưu trữ, trả lại hồ sơ cho nhà thầu theo nguyên trạng ngay sau khi quyết định hủy thầu được ban hành c: có cần lưu trữ, trong thời hạn 05 năm kể từ ngày quyết định hủy thầu được ban hành d: có cần lưu trữ, trong thời hạn 03 năm kể từ ngày quyết định hủy thầu được ban hành"
    },
    {
        "num": "17",
        "question": "Câu 17: Đối với đấu thầu rộng rãi quốc tế, trường hợp hồ sơ đề xuất về tài chính của nhà thầu không vượt qua bước đánh giá về kỹ thuật, nhà thầu từ chối nhận lại hồ sơ đề xuất của mình thì Chủ đầu tư phải xử lý như thế nào?",
        "options": {
            "A": "A: Chủ đầu tư xem xét, quyết định việc hủy hồ sơ nhưng phải đảm bảo thông tin không bị tiết lộ",
            "B": "B: Chủ đầu tư phải lưu trữ theo quy định của pháp luật về lưu trữ",
            "C": "C: Chủ đầu tư lưu trữ tối thiểu 05 năm",
            "D": "D: Tất cả các phương án trên đều sai"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 17: đối với đấu thầu rộng rãi quốc tế, trường hợp hồ sơ đề xuất về tài chính của nhà thầu không vượt qua bước đánh giá về kỹ thuật, nhà thầu từ chối nhận lại hồ sơ đề xuất của mình thì chủ đầu tư phải xử lý như thế nào? a: chủ đầu tư xem xét, quyết định việc hủy hồ sơ nhưng phải đảm bảo thông tin không bị tiết lộ b: chủ đầu tư phải lưu trữ theo quy định của pháp luật về lưu trữ c: chủ đầu tư lưu trữ tối thiểu 05 năm d: tất cả các phương án trên đều sai"
    },
    {
        "num": "18",
        "question": "Câu 18: Hồ sơ hoàn công và quyết toán của gói thầu được lưu trữ theo quy định nào?",
        "options": {
            "A": "A: Quy định nội bộ của nhà thầu",
            "B": "B: Quy định của tư vấn giám sát",
            "C": "C: Quy định của pháp luật về lưu trữ",
            "D": "D: Tất cả phương án trên đều sai"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 18: hồ sơ hoàn công và quyết toán của gói thầu được lưu trữ theo quy định nào? a: quy định nội bộ của nhà thầu b: quy định của tư vấn giám sát c: quy định của pháp luật về lưu trữ d: tất cả phương án trên đều sai"
    },
    {
        "num": "19",
        "question": "Câu 19: Đối với gói thầu xây lắp đấu thầu không qua mạng, hồ sơ đề xuất tài chính của nhà thầu không vượt qua bước đánh giá về kỹ thuật sẽ được trả lại khi nào?",
        "options": {
            "A": "A: Khi gửi thư mời thương thảo",
            "B": "B: Khi kết thúc giai đoạn đánh giá kỹ thuật",
            "C": "C: Khi hoàn trả bảo đảm dự thầu của nhà thầu không được lựa chọn hoặc đăng tải kết quả lựa chọn nhà thầu",
            "D": "D: Khi ký hợp đồng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 19: đối với gói thầu xây lắp đấu thầu không qua mạng, hồ sơ đề xuất tài chính của nhà thầu không vượt qua bước đánh giá về kỹ thuật sẽ được trả lại khi nào? a: khi gửi thư mời thương thảo b: khi kết thúc giai đoạn đánh giá kỹ thuật c: khi hoàn trả bảo đảm dự thầu của nhà thầu không được lựa chọn hoặc đăng tải kết quả lựa chọn nhà thầu d: khi ký hợp đồng"
    },
    {
        "num": "20",
        "question": "Câu 20: Đối với đấu thầu quốc tế, hồ sơ mời thầu được phát hành như thế nào?",
        "options": {
            "A": "A: Hồ sơ mời thầu được phát hành trên Hệ thống mạng đấu thầu quốc gia; Nhà thầu nộp tiền mua bản điện tử hồ sơ mời thầu khi nộp hồ sơ dự thầu",
            "B": "B: Hồ sơ mời thầu được bán vào giờ hành chính từ thứ 2 tới thứ 6 tại địa chỉ do Chủ đầu tư quy định",
            "C": "C: Phương án A và B đều đúng",
            "D": "D: Phương án A và B đều sai"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 20: đối với đấu thầu quốc tế, hồ sơ mời thầu được phát hành như thế nào? a: hồ sơ mời thầu được phát hành trên hệ thống mạng đấu thầu quốc gia; nhà thầu nộp tiền mua bản điện tử hồ sơ mời thầu khi nộp hồ sơ dự thầu b: hồ sơ mời thầu được bán vào giờ hành chính từ thứ 2 tới thứ 6 tại địa chỉ do chủ đầu tư quy định c: phương án a và b đều đúng d: phương án a và b đều sai"
    },
    {
        "num": "21",
        "question": "Câu 21: Đối với gói thầu sử dụng vốn ngân sách nhà nước, tiền bán bản điện tử hồ sơ mời thầu, hồ sơ yêu cầu sẽ được xử lý như thế nào?",
        "options": {
            "A": "A: Sử dụng theo quy chế tài chính của chủ đầu tư",
            "B": "B: Nộp vào ngân sách nhà nước theo quy định của Luật Ngân sách nhà nước",
            "C": "C: Sử dụng theo cơ chế khoán chi",
            "D": "D: Tất cả các phương án trên đều sai"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 21: đối với gói thầu sử dụng vốn ngân sách nhà nước, tiền bán bản điện tử hồ sơ mời thầu, hồ sơ yêu cầu sẽ được xử lý như thế nào? a: sử dụng theo quy chế tài chính của chủ đầu tư b: nộp vào ngân sách nhà nước theo quy định của luật ngân sách nhà nước c: sử dụng theo cơ chế khoán chi d: tất cả các phương án trên đều sai"
    },
    {
        "num": "22",
        "question": "Câu 22: Chi phí đăng tải quyết định phê duyệt kế hoạch lựa chọn nhà thầu và quyết định phê duyệt kết quả lựa chọn nhà thầu trên Hệ thống mạng đấu thầu quốc gia đối với gói thầu chỉ định thầu là bao nhiêu?",
        "options": {
            "A": "A: 220.000 đồng/1 gói thầu (đã bao gồm thuế giá trị gia tăng)",
            "B": "B: 330.000 đồng/1 gói thầu (đã bao gồm thuế giá trị gia tăng)",
            "C": "C: Miễn phí",
            "D": "D: 110.000 đồng/1 gói thầu (đã bao gồm thuế giá trị gia tăng)"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 22: chi phí đăng tải quyết định phê duyệt kế hoạch lựa chọn nhà thầu và quyết định phê duyệt kết quả lựa chọn nhà thầu trên hệ thống mạng đấu thầu quốc gia đối với gói thầu chỉ định thầu là bao nhiêu? a: 220.000 đồng/1 gói thầu (đã bao gồm thuế giá trị gia tăng) b: 330.000 đồng/1 gói thầu (đã bao gồm thuế giá trị gia tăng) c: miễn phí d: 110.000 đồng/1 gói thầu (đã bao gồm thuế giá trị gia tăng)"
    },
    {
        "num": "23",
        "question": "Câu 23: Thành viên tổ chuyên gia thuộc tổ chức tư vấn đấu thầu cần có tối thiểu bao nhiêu năm kinh nghiệm trong lĩnh vực liên quan?",
        "options": {
            "A": "A: 01 năm công tác thuộc một trong các lĩnh vực liên quan đến nội dung pháp lý, kỹ thuật, tài chính của gói thầu",
            "B": "B: 02 năm công tác thuộc một trong các lĩnh vực liên quan đến nội dung pháp lý, kỹ thuật, tài chính của gói thầu",
            "C": "C: 03 năm công tác thuộc một trong các lĩnh vực liên quan đến nội dung pháp lý, kỹ thuật, tài chính của gói thầu",
            "D": "D: Không có quy định về số năm kinh nghiệm"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 23: thành viên tổ chuyên gia thuộc tổ chức tư vấn đấu thầu cần có tối thiểu bao nhiêu năm kinh nghiệm trong lĩnh vực liên quan? a: 01 năm công tác thuộc một trong các lĩnh vực liên quan đến nội dung pháp lý, kỹ thuật, tài chính của gói thầu b: 02 năm công tác thuộc một trong các lĩnh vực liên quan đến nội dung pháp lý, kỹ thuật, tài chính của gói thầu c: 03 năm công tác thuộc một trong các lĩnh vực liên quan đến nội dung pháp lý, kỹ thuật, tài chính của gói thầu d: không có quy định về số năm kinh nghiệm"
    },
    {
        "num": "24",
        "question": "Câu 24: Đơn vị sự nghiệp công lập A đã trúng thầu gói thầu tổ chức lớp đào tạo cán bộ cho UBND tỉnh X sử dụng vốn ngân sách địa phương. Đơn vị sự nghiệp công lập A có phải tổ chức lựa chọn nhà thầu theo Luật Đấu thầu để thuê dịch vụ hậu cần (như địa điểm ăn nghỉ, photo tài liệu, hội trường tổ chức) hay không?",
        "options": {
            "A": "A: Phải lựa chọn nhà thầu theo quy định của Luật Đấu thầu",
            "B": "B: Căn cứ vào hợp đồng quy định giữa đơn vị A và UBND tỉnh X",
            "C": "C: Đơn vị A được tự quyết định việc mua sắm trên cơ sở bảo đảm công khai, minh bạch, hiệu quả và trách nhiệm giải trình",
            "D": "D: Căn cứ theo phân cấp quyết định mua sắm của UBND tỉnh X"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 24: đơn vị sự nghiệp công lập a đã trúng thầu gói thầu tổ chức lớp đào tạo cán bộ cho ubnd tỉnh x sử dụng vốn ngân sách địa phương. đơn vị sự nghiệp công lập a có phải tổ chức lựa chọn nhà thầu theo luật đấu thầu để thuê dịch vụ hậu cần (như địa điểm ăn nghỉ, photo tài liệu, hội trường tổ chức) hay không? a: phải lựa chọn nhà thầu theo quy định của luật đấu thầu b: căn cứ vào hợp đồng quy định giữa đơn vị a và ubnd tỉnh x c: đơn vị a được tự quyết định việc mua sắm trên cơ sở bảo đảm công khai, minh bạch, hiệu quả và trách nhiệm giải trình d: căn cứ theo phân cấp quyết định mua sắm của ubnd tỉnh x"
    },
    {
        "num": "25",
        "question": "Câu 25: Sở Y tế tỉnh A được doanh nghiệp trong nước tài trợ 5 tỷ đồng để mua sắm thuốc phục vụ khám chữa bệnh cho người nghèo, hỏi Sở Y tế có phải tổ chức đấu thầu thuốc theo quy định của Luật Đấu thầu không?",
        "options": {
            "A": "A: Sở Y tế A được tự quyết định việc mua sắm trên cơ sở bảo đảm công khai, minh bạch, hiệu quả và trách nhiệm giải trình trong trường hợp nhà tài trợ yêu cầu không lựa chọn nhà thầu theo quy định của Luật Đấu thầu",
            "B": "B: Sở Y tế A phải tổ chức lựa chọn nhà thầu theo quy định của Luật Đấu thầu",
            "C": "C: Trong mọi trường hợp Sở Y tế A không phải thực hiện theo Luật Đấu thầu do đây là nguồn doanh nghiệp trong nước tài trợ",
            "D": "D: Phải xin ý kiến của UBND tỉnh A để có cơ sở xác định có phải tổ chức lựa chọn nhà thầu theo Luật Đấu thầu hay không"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 25: sở y tế tỉnh a được doanh nghiệp trong nước tài trợ 5 tỷ đồng để mua sắm thuốc phục vụ khám chữa bệnh cho người nghèo, hỏi sở y tế có phải tổ chức đấu thầu thuốc theo quy định của luật đấu thầu không? a: sở y tế a được tự quyết định việc mua sắm trên cơ sở bảo đảm công khai, minh bạch, hiệu quả và trách nhiệm giải trình trong trường hợp nhà tài trợ yêu cầu không lựa chọn nhà thầu theo quy định của luật đấu thầu b: sở y tế a phải tổ chức lựa chọn nhà thầu theo quy định của luật đấu thầu c: trong mọi trường hợp sở y tế a không phải thực hiện theo luật đấu thầu do đây là nguồn doanh nghiệp trong nước tài trợ d: phải xin ý kiến của ubnd tỉnh a để có cơ sở xác định có phải tổ chức lựa chọn nhà thầu theo luật đấu thầu hay không"
    },
    {
        "num": "26",
        "question": "Câu 26: Đối với gói thầu cung cấp dịch vụ tư vấn không qua mạng, trường hợp hồ sơ đề xuất về tài chính của nhà thầu không vượt qua bước đánh giá về kỹ thuật sẽ được xử lý như thế nào theo quy định của pháp luật về đấu thầu?",
        "options": {
            "A": "A: Trả lại nguyên trạng cho nhà thầu trong thời hạn 10 ngày kể từ ngày ký hợp đồng với nhà thầu được lựa chọn",
            "B": "B: Trả lại nguyên trạng cho nhà thầu trong thời hạn 05 ngày kể từ ngày ký hợp đồng với nhà thầu được lựa chọn",
            "C": "C: Trả lại nguyên trạng cho nhà thầu trong thời hạn 15 ngày kể từ ngày ký hợp đồng với nhà thầu được lựa chọn",
            "D": "D: Hồ sơ được lưu trữ theo quy định của Pháp luật về lưu trữ"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 26: đối với gói thầu cung cấp dịch vụ tư vấn không qua mạng, trường hợp hồ sơ đề xuất về tài chính của nhà thầu không vượt qua bước đánh giá về kỹ thuật sẽ được xử lý như thế nào theo quy định của pháp luật về đấu thầu? a: trả lại nguyên trạng cho nhà thầu trong thời hạn 10 ngày kể từ ngày ký hợp đồng với nhà thầu được lựa chọn b: trả lại nguyên trạng cho nhà thầu trong thời hạn 05 ngày kể từ ngày ký hợp đồng với nhà thầu được lựa chọn c: trả lại nguyên trạng cho nhà thầu trong thời hạn 15 ngày kể từ ngày ký hợp đồng với nhà thầu được lựa chọn d: hồ sơ được lưu trữ theo quy định của pháp luật về lưu trữ"
    },
    {
        "num": "27",
        "question": "Câu 27: Việc giữ lại hồ sơ tài chính của nhà thầu không đạt kỹ thuật sau thời hạn quy định sẽ…?",
        "options": {
            "A": "A: Là cơ sở để tiếp tục đánh giá trong trường hợp phải đánh giá lại",
            "B": "B: Bảo đảm trách nhiệm của chủ đầu tư theo quy định của pháp luật về đấu thầu",
            "C": "C: Có thể dẫn tới khiếu nại từ nhà thầu",
            "D": "D: Phương án A và B đều đúng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 27: việc giữ lại hồ sơ tài chính của nhà thầu không đạt kỹ thuật sau thời hạn quy định sẽ…? a: là cơ sở để tiếp tục đánh giá trong trường hợp phải đánh giá lại b: bảo đảm trách nhiệm của chủ đầu tư theo quy định của pháp luật về đấu thầu c: có thể dẫn tới khiếu nại từ nhà thầu d: phương án a và b đều đúng"
    },
    {
        "num": "28",
        "question": "Câu 28: Trường hợp nào sau đây Công ty B khi tham dự gói thầu xây lắp X thuộc Dự án Y được kết luận là đáp ứng về bảo đảm cạnh tranh trong đấu thầu?",
        "options": {
            "A": "A: Công ty B sử dụng nhà thầu phụ là công ty A, công ty A là nhà thầu tư vấn lập Chương V yêu cầu kỹ thuật cho E-HSMT của gói thầu xây lắp X",
            "B": "B: Công ty B tham dự gói thầu xây lắp X đồng thời là nhà thầu tư vấn lập Chương V yêu cầu kỹ thuật của E-HSMT của gói thầu xây lắp X.",
            "C": "C: Công ty B sử dụng nhà thầu phụ là công ty tư vấn C, công ty tư vấn C sở hữu 30% cổ phần của công ty A và công ty A là nhà thầu tư vấn thiết kế kỹ thuật cho dự án Y",
            "D": "D: Công ty A là nhà thầu tư vấn lập hồ sơ mời thầu gói thầu xây lắp X có sở hữu 30% vốn góp của Công ty B"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 28: trường hợp nào sau đây công ty b khi tham dự gói thầu xây lắp x thuộc dự án y được kết luận là đáp ứng về bảo đảm cạnh tranh trong đấu thầu? a: công ty b sử dụng nhà thầu phụ là công ty a, công ty a là nhà thầu tư vấn lập chương v yêu cầu kỹ thuật cho e-hsmt của gói thầu xây lắp x b: công ty b tham dự gói thầu xây lắp x đồng thời là nhà thầu tư vấn lập chương v yêu cầu kỹ thuật của e-hsmt của gói thầu xây lắp x. c: công ty b sử dụng nhà thầu phụ là công ty tư vấn c, công ty tư vấn c sở hữu 30% cổ phần của công ty a và công ty a là nhà thầu tư vấn thiết kế kỹ thuật cho dự án y d: công ty a là nhà thầu tư vấn lập hồ sơ mời thầu gói thầu xây lắp x có sở hữu 30% vốn góp của công ty b"
    },
    {
        "num": "29",
        "question": "Câu 29: Chọn phương án đúng đối với nhà thầu phụ đặc biệt?",
        "options": {
            "A": "A: Đối với đấu thầu trong nước, khi tham gia gói thầu của dự án thuộc lĩnh vực khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số thì nhà thầu trong nước được sử dụng nhà thầu phụ đặc biệt là nhà thầu nước ngoài đối với phần công việc đặc thù mà nhà thầu trong nước chưa thực hiện được hoặc cần chuyển giao công nghệ",
            "B": "B: Trong mọi trường hợp, đối với đấu thầu trong nước, nhà thầu không được phép sử dụng nhà thầu phụ đặc biệt là nhà thầu nước ngoài",
            "C": "C: Giá trị công việc tối đa dành cho nhà thầu phụ trong hợp đồng phải bao gồm khối lượng công việc dành cho nhà thầu phụ đặc biệt",
            "D": "D: Phương án A và C đều đúng"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 29: chọn phương án đúng đối với nhà thầu phụ đặc biệt? a: đối với đấu thầu trong nước, khi tham gia gói thầu của dự án thuộc lĩnh vực khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số thì nhà thầu trong nước được sử dụng nhà thầu phụ đặc biệt là nhà thầu nước ngoài đối với phần công việc đặc thù mà nhà thầu trong nước chưa thực hiện được hoặc cần chuyển giao công nghệ b: trong mọi trường hợp, đối với đấu thầu trong nước, nhà thầu không được phép sử dụng nhà thầu phụ đặc biệt là nhà thầu nước ngoài c: giá trị công việc tối đa dành cho nhà thầu phụ trong hợp đồng phải bao gồm khối lượng công việc dành cho nhà thầu phụ đặc biệt d: phương án a và c đều đúng"
    },
    {
        "num": "30",
        "question": "Câu 30: Đối với đấu thầu không qua mạng, việc phê duyệt và phát hành hồ sơ mời thầu được thực hiện theo phương án nào sau đây?",
        "options": {
            "A": "A: P hê duyệt và phát hành hồ sơ mời thầu trên Hệ thống mạng đấu thầu quốc gia",
            "B": "B: Phê duyệt trên Hệ thống mạng đấu thầu quốc gia và phát hành hồ sơ mời thầu bản giấy",
            "C": "C: Phê duyệt và phát hành hồ sơ mời thầu bản giấy",
            "D": "D: C ác phương án trên đều đúng"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 30: đối với đấu thầu không qua mạng, việc phê duyệt và phát hành hồ sơ mời thầu được thực hiện theo phương án nào sau đây? a: p hê duyệt và phát hành hồ sơ mời thầu trên hệ thống mạng đấu thầu quốc gia b: phê duyệt trên hệ thống mạng đấu thầu quốc gia và phát hành hồ sơ mời thầu bản giấy c: phê duyệt và phát hành hồ sơ mời thầu bản giấy d: c ác phương án trên đều đúng"
    },
    {
        "num": "31",
        "question": "Câu 31: Gói thầu nào sau đây thuộc trường hợp được áp dụng chào hàng cạnh tranh?",
        "options": {
            "A": "A: Tất cả gói thầu mua sắm hàng hoá có giá không quá 10 tỷ đồng",
            "B": "B: Gói thầu dịch vụ phi tư vấn thông dụng, đơn giản có giá không quá 10 tỷ đồng",
            "C": "C: Gói thầu dịch vụ tư vấn thông dụng, đơn giản có giá không quá 10 tỷ đồng",
            "D": "D: Gói thầu xây lắp công trình đơn giản đã có dự toán được phê duyệt có giá không quá 15 tỷ đồng"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 31: gói thầu nào sau đây thuộc trường hợp được áp dụng chào hàng cạnh tranh? a: tất cả gói thầu mua sắm hàng hoá có giá không quá 10 tỷ đồng b: gói thầu dịch vụ phi tư vấn thông dụng, đơn giản có giá không quá 10 tỷ đồng c: gói thầu dịch vụ tư vấn thông dụng, đơn giản có giá không quá 10 tỷ đồng d: gói thầu xây lắp công trình đơn giản đã có dự toán được phê duyệt có giá không quá 15 tỷ đồng"
    },
    {
        "num": "32",
        "question": "Câu 32: Đối với gói thầu mua sắm hàng hóa thông dụng, sẵn có trên thị trường có giá gói thầu 05 tỷ đồng thì kế hoạch lựa chọn nhà thầu phê duyệt áp dụng hình thức lựa chọn nhà thầu nào sau đây?",
        "options": {
            "A": "A: Chỉ được áp dụng hình thức chào hàng cạnh tranh",
            "B": "B: Được áp dụng hình thức chào hàng cạnh tranh hoặc đấu thầu rộng rãi",
            "C": "C: Bắt buộc áp dụng hình thức chỉ định thầu",
            "D": "D: Được áp dụng hình thức chỉ định thầu hoặc chào hàng cạnh tranh hoặc đấu thầu rộng rãi"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 32: đối với gói thầu mua sắm hàng hóa thông dụng, sẵn có trên thị trường có giá gói thầu 05 tỷ đồng thì kế hoạch lựa chọn nhà thầu phê duyệt áp dụng hình thức lựa chọn nhà thầu nào sau đây? a: chỉ được áp dụng hình thức chào hàng cạnh tranh b: được áp dụng hình thức chào hàng cạnh tranh hoặc đấu thầu rộng rãi c: bắt buộc áp dụng hình thức chỉ định thầu d: được áp dụng hình thức chỉ định thầu hoặc chào hàng cạnh tranh hoặc đấu thầu rộng rãi"
    },
    {
        "num": "33",
        "question": "Câu 33: Hạn mức chỉ định thầu đối với gói thầu không hình thành dự án thuộc dự toán mua sắm thường xuyên là?",
        "options": {
            "A": "A: 500 triệu đồng",
            "B": "B: 800 triệu đồng",
            "C": "C: 01 tỷ đồng",
            "D": "D: 300 triệu đồng"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 33: hạn mức chỉ định thầu đối với gói thầu không hình thành dự án thuộc dự toán mua sắm thường xuyên là? a: 500 triệu đồng b: 800 triệu đồng c: 01 tỷ đồng d: 300 triệu đồng"
    },
    {
        "num": "34",
        "question": "Câu 34: Hạn mức chỉ định thầu đối với gói thầu mua sắm hàng hóa thuộc dự án đầu tư là?",
        "options": {
            "A": "A: 800 triệu đồng",
            "B": "B: 500 triệu đồng",
            "C": "C: 01 tỷ đồng",
            "D": "D: 02 tỷ đồng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 34: hạn mức chỉ định thầu đối với gói thầu mua sắm hàng hóa thuộc dự án đầu tư là? a: 800 triệu đồng b: 500 triệu đồng c: 01 tỷ đồng d: 02 tỷ đồng"
    },
    {
        "num": "35",
        "question": "Câu 35: Phương án nào không phải là một trong các hình thức lựa chọn nhà thầu được phê duyệt trong kế hoạch lựa chọn nhà thầu?",
        "options": {
            "A": "A: Đấu thầu rộng rãi",
            "B": "B: Đấu thầu hạn chế",
            "C": "C: Mua sắm trực tiếp",
            "D": "D: Đấu thầu qua mạng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 35: phương án nào không phải là một trong các hình thức lựa chọn nhà thầu được phê duyệt trong kế hoạch lựa chọn nhà thầu? a: đấu thầu rộng rãi b: đấu thầu hạn chế c: mua sắm trực tiếp d: đấu thầu qua mạng"
    },
    {
        "num": "36",
        "question": "Câu 36: Gói thầu lựa chọn tư vấn là tổ chức có giá gói thầu là 500 triệu đồng áp dụng hình thức lựa chọn nhà thầu nào?",
        "options": {
            "A": "A: Bắt buộc áp dụng hình thức chỉ định thầu",
            "B": "B: Được áp dụng hình thức chỉ định thầu hoặc đấu thầu rộng rãi",
            "C": "C: Được áp dụng hình thức chào hàng cạnh tranh hoặc đấu thầu rộng rãi",
            "D": "D: Được áp dụng hình thức chỉ định thầu hoặc đấu thầu rộng rãi hoặc chào hàng cạnh tranh"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 36: gói thầu lựa chọn tư vấn là tổ chức có giá gói thầu là 500 triệu đồng áp dụng hình thức lựa chọn nhà thầu nào? a: bắt buộc áp dụng hình thức chỉ định thầu b: được áp dụng hình thức chỉ định thầu hoặc đấu thầu rộng rãi c: được áp dụng hình thức chào hàng cạnh tranh hoặc đấu thầu rộng rãi d: được áp dụng hình thức chỉ định thầu hoặc đấu thầu rộng rãi hoặc chào hàng cạnh tranh"
    },
    {
        "num": "37",
        "question": "Câu 37: Chọn phương án đúng về hạn mức đối với đấu thầu rộng rãi?",
        "options": {
            "A": "A: Không quy định hạn mức áp dụng",
            "B": "B: Giá gói thầu trên 20 tỷ đồng",
            "C": "C: Giá gói thầu trên 10 tỷ đồng",
            "D": "D: Giá gói thầu trên 20 tỷ đồng đối với xây lắp, hàng hoá; trên 10 tỷ đồng đối với gói thầu dịch vụ tư vấn, phi tư vấn"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 37: chọn phương án đúng về hạn mức đối với đấu thầu rộng rãi? a: không quy định hạn mức áp dụng b: giá gói thầu trên 20 tỷ đồng c: giá gói thầu trên 10 tỷ đồng d: giá gói thầu trên 20 tỷ đồng đối với xây lắp, hàng hoá; trên 10 tỷ đồng đối với gói thầu dịch vụ tư vấn, phi tư vấn"
    },
    {
        "num": "38",
        "question": "Câu 38: Chọn phương án đúng về loại gói thầu đối với hình thức mua sắm trực tiếp?",
        "options": {
            "A": "A: Chỉ gói thầu mua sắm hàng hoá",
            "B": "B: Chỉ gói thầu xây lắp",
            "C": "C: Chỉ gói thầu dịch vụ phi tư vấn",
            "D": "D: Gói thầu mua sắm hàng hóa và dịch vụ phi tư vấn"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 38: chọn phương án đúng về loại gói thầu đối với hình thức mua sắm trực tiếp? a: chỉ gói thầu mua sắm hàng hoá b: chỉ gói thầu xây lắp c: chỉ gói thầu dịch vụ phi tư vấn d: gói thầu mua sắm hàng hóa và dịch vụ phi tư vấn"
    },
    {
        "num": "39",
        "question": "Câu 39: Phương án nào không phải là điều kiện để được áp dụng hình thức mua sắm trực tiếp?",
        "options": {
            "A": "A: Nhà thầu đã trúng thầu thông qua đấu thầu rộng rãi, đấu thầu hạn chế và đã ký hợp đồng gói thầu thực hiện gói thầu trước đó",
            "B": "B: Thời gian từ khi ký hợp đồng gói thầu trước đến ngày phê duyệt kết quả mua sắm trực tiếp không quá 12 tháng",
            "C": "C: Đơn giá các phần việc thuộc gói thầu mua sắm trực tiếp không vượt đơn giá phần việc tương ứng của gói thầu đã ký trước đó thuộc gói thầu tương tự đã ký hợp đồng trước đó, đồng thời, phù hợp với giá thị trường tại thời điểm hoàn thiện hợp đồng",
            "D": "D: Chủ đầu tư được áp dụng mua sắm trực tiếp nhiều lần đối với các loại hàng hóa thuộc gói thầu"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 39: phương án nào không phải là điều kiện để được áp dụng hình thức mua sắm trực tiếp? a: nhà thầu đã trúng thầu thông qua đấu thầu rộng rãi, đấu thầu hạn chế và đã ký hợp đồng gói thầu thực hiện gói thầu trước đó b: thời gian từ khi ký hợp đồng gói thầu trước đến ngày phê duyệt kết quả mua sắm trực tiếp không quá 12 tháng c: đơn giá các phần việc thuộc gói thầu mua sắm trực tiếp không vượt đơn giá phần việc tương ứng của gói thầu đã ký trước đó thuộc gói thầu tương tự đã ký hợp đồng trước đó, đồng thời, phù hợp với giá thị trường tại thời điểm hoàn thiện hợp đồng d: chủ đầu tư được áp dụng mua sắm trực tiếp nhiều lần đối với các loại hàng hóa thuộc gói thầu"
    },
    {
        "num": "40",
        "question": "Câu 40: Hãy chọn phương án đúng về hình thức đặt hàng?",
        "options": {
            "A": "A: Là một trong các hình thức lựa chọn nhà thầu",
            "B": "B: Pháp luật quản lý ngành, lĩnh vực quy định về quy trình, thủ tục đặt hàng khác với quy trình, thủ tục của pháp luật về đấu thầu thì áp dụng quy định của pháp luật về đấu thầu.",
            "C": "C: Đặt hàng chỉ được áp dụng cho sản phẩm, dịch vụ công",
            "D": "D: Đặt hàng chỉ áp dụng đối với nguồn chi thường xuyên ngân sách nhà nước, không được áp dụng đối với nguồn vốn khác"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 40: hãy chọn phương án đúng về hình thức đặt hàng? a: là một trong các hình thức lựa chọn nhà thầu b: pháp luật quản lý ngành, lĩnh vực quy định về quy trình, thủ tục đặt hàng khác với quy trình, thủ tục của pháp luật về đấu thầu thì áp dụng quy định của pháp luật về đấu thầu. c: đặt hàng chỉ được áp dụng cho sản phẩm, dịch vụ công d: đặt hàng chỉ áp dụng đối với nguồn chi thường xuyên ngân sách nhà nước, không được áp dụng đối với nguồn vốn khác"
    },
    {
        "num": "41",
        "question": "Câu 41: Kế hoạch lựa chọn nhà thầu của dự án thuộc đối tượng áp dụng của Luật Đấu thầu bắt buộc phải đăng tải ở đâu?",
        "options": {
            "A": "A: Hệ thống mạng đấu thầu quốc gia",
            "B": "B: Báo Tài chính-Đầu tư",
            "C": "C: Cổng Thông tin điện tử của Bộ, ngành",
            "D": "D: Phương án A và B đều đúng"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 41: kế hoạch lựa chọn nhà thầu của dự án thuộc đối tượng áp dụng của luật đấu thầu bắt buộc phải đăng tải ở đâu? a: hệ thống mạng đấu thầu quốc gia b: báo tài chính-đầu tư c: cổng thông tin điện tử của bộ, ngành d: phương án a và b đều đúng"
    },
    {
        "num": "42",
        "question": "Câu 42: Chậm nhất là bao nhiêu ngày thì kế hoạch lựa chọn nhà thầu phải được đăng tải trên Hệ thống mạng đấu thầu quốc gia?",
        "options": {
            "A": "A: 05 ngày làm việc kể từ ngày kế hoạch lựa chọn nhà thầu được ban hành",
            "B": "B: 07 ngày kể từ ngày kế hoạch lựa chọn nhà thầu được ban hành",
            "C": "C: 07 ngày làm việc kể từ ngày kế hoạch lựa chọn nhà thầu được ban hành",
            "D": "D: 10 ngày kể từ ngày kế hoạch lựa chọn nhà thầu được ban hành"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 42: chậm nhất là bao nhiêu ngày thì kế hoạch lựa chọn nhà thầu phải được đăng tải trên hệ thống mạng đấu thầu quốc gia? a: 05 ngày làm việc kể từ ngày kế hoạch lựa chọn nhà thầu được ban hành b: 07 ngày kể từ ngày kế hoạch lựa chọn nhà thầu được ban hành c: 07 ngày làm việc kể từ ngày kế hoạch lựa chọn nhà thầu được ban hành d: 10 ngày kể từ ngày kế hoạch lựa chọn nhà thầu được ban hành"
    },
    {
        "num": "43",
        "question": "Câu 43: Kế hoạch lựa chọn nhà thầu bao gồm nội dung nào sau đây?",
        "options": {
            "A": "A: Giá gói thầu",
            "B": "B: Thời gian thực hiện hợp đồng",
            "C": "C: Giám sát hoạt động đấu thầu",
            "D": "D: Cả 3 phương án trên đều đúng"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 43: kế hoạch lựa chọn nhà thầu bao gồm nội dung nào sau đây? a: giá gói thầu b: thời gian thực hiện hợp đồng c: giám sát hoạt động đấu thầu d: cả 3 phương án trên đều đúng"
    },
    {
        "num": "44",
        "question": "Câu 44: Đối với nội dung mua sắm hàng hóa có giá không quá 50 triệu đồng thì được thực hiện như thế nào?",
        "options": {
            "A": "A: Không phải lập kế hoạch lựa chọn nhà thầu nhưng phải thực hiện mua sắm trên cơ sở tiết kiệm, hiệu quả, bảo đảm đầy đủ hoá đơn, chứng từ",
            "B": "B: Không phải lập kế hoạch lựa chọn nhà thầu nhưng phải thực hiện mua sắm theo giá công khai, giá niêm yết và không cần hoá đơn, chứng từ",
            "C": "C: Được hình thành gói thầu để thực hiện lựa chọn nhà thầu theo một trong hình thức lựa chọn nhà thầu (đấu thầu rộng rãi, chào hàng cạnh tranh, chỉ định thầu) nhưng phải lập kế hoạch lựa chọn nhà thầu",
            "D": "D: Phương án A và C đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 44: đối với nội dung mua sắm hàng hóa có giá không quá 50 triệu đồng thì được thực hiện như thế nào? a: không phải lập kế hoạch lựa chọn nhà thầu nhưng phải thực hiện mua sắm trên cơ sở tiết kiệm, hiệu quả, bảo đảm đầy đủ hoá đơn, chứng từ b: không phải lập kế hoạch lựa chọn nhà thầu nhưng phải thực hiện mua sắm theo giá công khai, giá niêm yết và không cần hoá đơn, chứng từ c: được hình thành gói thầu để thực hiện lựa chọn nhà thầu theo một trong hình thức lựa chọn nhà thầu (đấu thầu rộng rãi, chào hàng cạnh tranh, chỉ định thầu) nhưng phải lập kế hoạch lựa chọn nhà thầu d: phương án a và c đều đúng"
    },
    {
        "num": "45",
        "question": "Câu 45: Lựa chọn phương án phù hợp nhất đối với nội dung đền bù giải phóng mặt bằng khi lập kế hoạch lựa chọn nhà thầu?",
        "options": {
            "A": "A: Tất cả nội dung công việc có liên quan đến giải phóng mặt bằng thuộc phần công việc không áp dụng một trong các hình thức lựa chọn nhà thầu",
            "B": "B: Đối với các công việc mà Hội đồng đền bù giải phóng mặt bằng tự làm (ví dụ: tổ chức họp với người sử dụng đất, chủ sở hữu tài sản; trình duyệt, công khai phương án bồi thường, bàn giao chi phí bồi thường..,) thì thuộc phần không áp dụng một trong các hình thức lựa chọn nhà thầu",
            "C": "C: Đối với phần việc phải hình thành gói thầu thuê tư vấn để thực hiện nhằm phục vụ công việc giải phóng mặt bằng thì thuộc phần công việc thuộc kế hoạch lựa chọn nhà thầu",
            "D": "D: Phương án B và C đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 45: lựa chọn phương án phù hợp nhất đối với nội dung đền bù giải phóng mặt bằng khi lập kế hoạch lựa chọn nhà thầu? a: tất cả nội dung công việc có liên quan đến giải phóng mặt bằng thuộc phần công việc không áp dụng một trong các hình thức lựa chọn nhà thầu b: đối với các công việc mà hội đồng đền bù giải phóng mặt bằng tự làm (ví dụ: tổ chức họp với người sử dụng đất, chủ sở hữu tài sản; trình duyệt, công khai phương án bồi thường, bàn giao chi phí bồi thường..,) thì thuộc phần không áp dụng một trong các hình thức lựa chọn nhà thầu c: đối với phần việc phải hình thành gói thầu thuê tư vấn để thực hiện nhằm phục vụ công việc giải phóng mặt bằng thì thuộc phần công việc thuộc kế hoạch lựa chọn nhà thầu d: phương án b và c đều đúng"
    },
    {
        "num": "46",
        "question": "Câu 46: Đối với các gói thầu đã thanh lý hợp đồng, khi lập tờ trình Kế hoạch lựa chọn nhà thầu, giá trị phần công việc đã thực hiện của các gói thầu này được tính như thế nào?",
        "options": {
            "A": "A: Giá gói thầu",
            "B": "B: Giá trị thanh lý hợp đồng",
            "C": "C: Giá hợp đồng",
            "D": "D: Tất cả phương án đều đúng"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 46: đối với các gói thầu đã thanh lý hợp đồng, khi lập tờ trình kế hoạch lựa chọn nhà thầu, giá trị phần công việc đã thực hiện của các gói thầu này được tính như thế nào? a: giá gói thầu b: giá trị thanh lý hợp đồng c: giá hợp đồng d: tất cả phương án đều đúng"
    },
    {
        "num": "47",
        "question": "Câu 47: Bảo đảm cạnh tranh trong đấu thầu thuộc nội dung đánh giá về?",
        "options": {
            "A": "A: Tư cách hợp lệ",
            "B": "B: Năng lực, kinh nghiệm",
            "C": "C: Kỹ thuật",
            "D": "D: Tài chính"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 47: bảo đảm cạnh tranh trong đấu thầu thuộc nội dung đánh giá về? a: tư cách hợp lệ b: năng lực, kinh nghiệm c: kỹ thuật d: tài chính"
    },
    {
        "num": "48",
        "question": "Câu 48: Nhà thầu tham gia đấu thầu gói thầu hàng hóa phải độc lập với chủ thể nào sau đây?",
        "options": {
            "A": "A: Phải độc lập với nhà thầu tư vấn lập hồ sơ mời thầu gói thầu hàng hóa",
            "B": "B: Phải độc lập với nhà thầu khác khi tham gia đấu thầu rộng rãi",
            "C": "C: Phải độc lập với nhà thầu tư vấn lập kế hoạch tổng thể lựa chọn nhà thầu",
            "D": "D: Phải độc lập với nhà thầu tư vấn lập kế hoạch lựa chọn nhà thầu"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 48: nhà thầu tham gia đấu thầu gói thầu hàng hóa phải độc lập với chủ thể nào sau đây? a: phải độc lập với nhà thầu tư vấn lập hồ sơ mời thầu gói thầu hàng hóa b: phải độc lập với nhà thầu khác khi tham gia đấu thầu rộng rãi c: phải độc lập với nhà thầu tư vấn lập kế hoạch tổng thể lựa chọn nhà thầu d: phải độc lập với nhà thầu tư vấn lập kế hoạch lựa chọn nhà thầu"
    },
    {
        "num": "49",
        "question": "Câu 49: Nhận định nào sau đây không phù hợp với quy định về bảo đảm cạnh tranh trong đấu thầu?",
        "options": {
            "A": "A: Nhà thầu tham dự thầu phải độc lập với chủ đầu tư, trừ trường hợp: nhà thầu là đơn vị sự nghiệp công lập thuộc cơ quan quản lý nhà nước có chức năng, nhiệm vụ được giao phù hợp với tính chất gói thầu của cơ quan quản lý nhà nước đó; đơn vị sự nghiệp công lập và doanh nghiệp có cùng một cơ quan trực tiếp quản lý, góp vốn; các đơn vị sự nghiệp công lập có cùng một cơ quan trực tiếp quản lý",
            "B": "B: Nhà thầu tham dự thầu phải độc lập với nhà thầu tư vấn quản lý dự án, tư vấn giám sát",
            "C": "C: Nhà thầu tham dự thầu phải độc lập với nhà thầu tư vấn lập, thẩm tra, thẩm định hồ sơ thiết kế, dự toán",
            "D": "D: Nhà thầu thực hiện hợp đồng phải độc lập với nhà thầu tư vấn lập kế hoạch lựa chọn nhà thầu."
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 49: nhận định nào sau đây không phù hợp với quy định về bảo đảm cạnh tranh trong đấu thầu? a: nhà thầu tham dự thầu phải độc lập với chủ đầu tư, trừ trường hợp: nhà thầu là đơn vị sự nghiệp công lập thuộc cơ quan quản lý nhà nước có chức năng, nhiệm vụ được giao phù hợp với tính chất gói thầu của cơ quan quản lý nhà nước đó; đơn vị sự nghiệp công lập và doanh nghiệp có cùng một cơ quan trực tiếp quản lý, góp vốn; các đơn vị sự nghiệp công lập có cùng một cơ quan trực tiếp quản lý b: nhà thầu tham dự thầu phải độc lập với nhà thầu tư vấn quản lý dự án, tư vấn giám sát c: nhà thầu tham dự thầu phải độc lập với nhà thầu tư vấn lập, thẩm tra, thẩm định hồ sơ thiết kế, dự toán d: nhà thầu thực hiện hợp đồng phải độc lập với nhà thầu tư vấn lập kế hoạch lựa chọn nhà thầu."
    },
    {
        "num": "50",
        "question": "Câu 50: Nội dung nào sau đây không thuộc quy định về bảo đảm cạnh tranh trong đấu thầu khi nhà thầu tham dự thầu đấu thầu rộng rãi gói thầu EPC, EP, EC?",
        "options": {
            "A": "A: Nhà thầu tham dự thầu phải độc lập với nhà thầu lập, thẩm tra thiết kế FEED",
            "B": "B: Nhà thầu tham dự thầu phải độc lập với nhà thầu lập, thẩm tra báo cáo nghiên cứu khả thi trong trường hợp không lập thiết kế FEED",
            "C": "C: Nhà thầu tham dự thầu phải độc lập với nhà thầu lập, thẩm tra báo cáo kinh tế kỹ thuật trong trường hợp không lập báo cáo nghiên cứu khả thi, không lập thiết kế FEED theo quy định của pháp luật về xây dựng",
            "D": "D: Nhà thầu tham dự thầu phải độc lập với nhà thầu khác cùng tham dự đấu thầu rộng rãi"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 50: nội dung nào sau đây không thuộc quy định về bảo đảm cạnh tranh trong đấu thầu khi nhà thầu tham dự thầu đấu thầu rộng rãi gói thầu epc, ep, ec? a: nhà thầu tham dự thầu phải độc lập với nhà thầu lập, thẩm tra thiết kế feed b: nhà thầu tham dự thầu phải độc lập với nhà thầu lập, thẩm tra báo cáo nghiên cứu khả thi trong trường hợp không lập thiết kế feed c: nhà thầu tham dự thầu phải độc lập với nhà thầu lập, thẩm tra báo cáo kinh tế kỹ thuật trong trường hợp không lập báo cáo nghiên cứu khả thi, không lập thiết kế feed theo quy định của pháp luật về xây dựng d: nhà thầu tham dự thầu phải độc lập với nhà thầu khác cùng tham dự đấu thầu rộng rãi"
    },
    {
        "num": "51",
        "question": "Câu 51: Nội dung nào là nội dung đánh giá tính hợp lệ của hồ sơ dự thầu?",
        "options": {
            "A": "A: Nhân sự chủ chốt",
            "B": "B: Hiệu lực của hồ sơ dự thầu",
            "C": "C: Năng lực tài chính",
            "D": "D: Việc thực hiện nghĩa vụ kê khai thuế, nộp thuế"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 51: nội dung nào là nội dung đánh giá tính hợp lệ của hồ sơ dự thầu? a: nhân sự chủ chốt b: hiệu lực của hồ sơ dự thầu c: năng lực tài chính d: việc thực hiện nghĩa vụ kê khai thuế, nộp thuế"
    },
    {
        "num": "52",
        "question": "Câu 52: Đối với đấu thầu không qua mạng, nội dung nào không phải là tiêu chuẩn đánh giá về tính hợp lệ của hồ sơ dự thầu gói thầu tư vấn?",
        "options": {
            "A": "A: Hiệu lực của hồ sơ đề xuất về kỹ thuật đáp ứng yêu cầu theo quy định trong hồ sơ mời thầu",
            "B": "B: Có bản gốc hồ sơ đề xuất về kỹ thuật",
            "C": "C: Bảo đảm dự thầu hợp lệ",
            "D": "D: Đã thực hiện nghĩa vụ kê khai thuế và nộp thuế"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 52: đối với đấu thầu không qua mạng, nội dung nào không phải là tiêu chuẩn đánh giá về tính hợp lệ của hồ sơ dự thầu gói thầu tư vấn? a: hiệu lực của hồ sơ đề xuất về kỹ thuật đáp ứng yêu cầu theo quy định trong hồ sơ mời thầu b: có bản gốc hồ sơ đề xuất về kỹ thuật c: bảo đảm dự thầu hợp lệ d: đã thực hiện nghĩa vụ kê khai thuế và nộp thuế"
    },
    {
        "num": "53",
        "question": "Câu 53: Đối với gói thầu mua sắm hàng hóa, xây lắp, phi tư vấn, phương pháp để đánh giá về năng lực và kinh nghiệm là?",
        "options": {
            "A": "A: Sử dụng tiêu chí đạt, không đạt",
            "B": "B: Sử dụng phương pháp chấm điểm",
            "C": "C: Kết hợp cả hai phương pháp: tiêu chí đạt, không đạt và phương pháp chấm điểm",
            "D": "D: Phương pháp dựa trên kỹ thuật"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 53: đối với gói thầu mua sắm hàng hóa, xây lắp, phi tư vấn, phương pháp để đánh giá về năng lực và kinh nghiệm là? a: sử dụng tiêu chí đạt, không đạt b: sử dụng phương pháp chấm điểm c: kết hợp cả hai phương pháp: tiêu chí đạt, không đạt và phương pháp chấm điểm d: phương pháp dựa trên kỹ thuật"
    },
    {
        "num": "54",
        "question": "Câu 54: Tiêu chuẩn đánh giá năng lực kinh nghiệm đối với gói thầu mua sắm hàng hóa bao gồm?",
        "options": {
            "A": "A: Doanh thu bình quân 3 năm gần nhất",
            "B": "B: Giấy phép bán hàng của nhà sản xuất",
            "C": "C: Số năm thành lập của doanh nghiệp",
            "D": "D: Năng lực quản lý của doanh nghiệp"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 54: tiêu chuẩn đánh giá năng lực kinh nghiệm đối với gói thầu mua sắm hàng hóa bao gồm? a: doanh thu bình quân 3 năm gần nhất b: giấy phép bán hàng của nhà sản xuất c: số năm thành lập của doanh nghiệp d: năng lực quản lý của doanh nghiệp"
    },
    {
        "num": "55",
        "question": "Câu 55: Nội dung nào là tiêu chuẩn đánh giá về năng lực và kinh nghiệm không bắt buộc đối với gói thầu mua sắm hàng hóa áp dụng đấu thầu rộng rãi?",
        "options": {
            "A": "A: Kinh nghiệm thực hiện hợp đồng cung cấp hàng hóa tương tự",
            "B": "B: Giá trị tài sản ròng của nhà thầu",
            "C": "C: Doanh thu của nhà thầu",
            "D": "D: Việc thực hiện nghĩa vụ kê khai thuế, nộp thuế"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 55: nội dung nào là tiêu chuẩn đánh giá về năng lực và kinh nghiệm không bắt buộc đối với gói thầu mua sắm hàng hóa áp dụng đấu thầu rộng rãi? a: kinh nghiệm thực hiện hợp đồng cung cấp hàng hóa tương tự b: giá trị tài sản ròng của nhà thầu c: doanh thu của nhà thầu d: việc thực hiện nghĩa vụ kê khai thuế, nộp thuế"
    },
    {
        "num": "56",
        "question": "Câu 56: Nội dung nào là tiêu chuẩn đánh giá đánh giá về năng lực và kinh nghiệm bắt buộc đối với gói thầu xây lắp tổ chức đấu thầu rộng rãi không qua mạng?",
        "options": {
            "A": "A: Có bản gốc hồ sơ dự thầu",
            "B": "B: Có tên trong danh sách ngắn",
            "C": "C: Năng lực tài chính",
            "D": "D: Có bảo đảm dự thầu hợp lệ"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 56: nội dung nào là tiêu chuẩn đánh giá đánh giá về năng lực và kinh nghiệm bắt buộc đối với gói thầu xây lắp tổ chức đấu thầu rộng rãi không qua mạng? a: có bản gốc hồ sơ dự thầu b: có tên trong danh sách ngắn c: năng lực tài chính d: có bảo đảm dự thầu hợp lệ"
    },
    {
        "num": "57",
        "question": "Câu 57: Tiêu chuẩn đánh giá về kỹ thuật được yêu cầu về nhãn hiệu theo nhóm nhãn hiệu cho nguyên nhiên vật liệu, vật tư và các yếu tố đầu vào đối với trường hợp nào?",
        "options": {
            "A": "A: Nội dung công việc xây lắp thuộc gói thầu xây lắp, gói thầu EC",
            "B": "B: Nội dung công việc xây lắp thuộc gói thầu EPC",
            "C": "C: Nội dung công việc xây lắp thuộc gói thầu EPC và gói thầu PC",
            "D": "D: Nội dung công việc xây lắp thuộc gói thầu xây lắp và gói thầu PC"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 57: tiêu chuẩn đánh giá về kỹ thuật được yêu cầu về nhãn hiệu theo nhóm nhãn hiệu cho nguyên nhiên vật liệu, vật tư và các yếu tố đầu vào đối với trường hợp nào? a: nội dung công việc xây lắp thuộc gói thầu xây lắp, gói thầu ec b: nội dung công việc xây lắp thuộc gói thầu epc c: nội dung công việc xây lắp thuộc gói thầu epc và gói thầu pc d: nội dung công việc xây lắp thuộc gói thầu xây lắp và gói thầu pc"
    },
    {
        "num": "58",
        "question": "Câu 58: Nội dung nào không phải là tiêu chuẩn đánh giá về kỹ thuật của gói thầu tư vấn?",
        "options": {
            "A": "A: Giải pháp phương pháp luận",
            "B": "B: Uy tín của nhà thầu thông qua việc tham dự thầu, kết quả thực hiện hợp đồng của nhà thầu",
            "C": "C: Đã thực hiện nghĩa vụ kê khai thuế và nộp thuế",
            "D": "D: Kinh nghiệm và năng lực nhà thầu"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 58: nội dung nào không phải là tiêu chuẩn đánh giá về kỹ thuật của gói thầu tư vấn? a: giải pháp phương pháp luận b: uy tín của nhà thầu thông qua việc tham dự thầu, kết quả thực hiện hợp đồng của nhà thầu c: đã thực hiện nghĩa vụ kê khai thuế và nộp thuế d: kinh nghiệm và năng lực nhà thầu"
    },
    {
        "num": "59",
        "question": "Câu 59: Một trong các căn cứ lập hồ sơ mời thầu là?",
        "options": {
            "A": "A: Báo giá của nhà thầu",
            "B": "B: Quyết định mua sắm được phê duyệt",
            "C": "C: Kế hoạch lựa chọn nhà thầu được duyệt",
            "D": "D: Phương án B và C đều đúng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 59: một trong các căn cứ lập hồ sơ mời thầu là? a: báo giá của nhà thầu b: quyết định mua sắm được phê duyệt c: kế hoạch lựa chọn nhà thầu được duyệt d: phương án b và c đều đúng"
    },
    {
        "num": "60",
        "question": "Câu 60: Đối với gói thầu cung cấp dịch vụ tư vấn, phương pháp đánh giá nào không được áp dụng?",
        "options": {
            "A": "A: Giá thấp nhất",
            "B": "B: Giá đánh giá",
            "C": "C: Kết hợp giữa kỹ thuật và giá",
            "D": "D: Giá cố định"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 60: đối với gói thầu cung cấp dịch vụ tư vấn, phương pháp đánh giá nào không được áp dụng? a: giá thấp nhất b: giá đánh giá c: kết hợp giữa kỹ thuật và giá d: giá cố định"
    },
    {
        "num": "61",
        "question": "Câu 61: Nội dung nào sau đây không thuộc hồ sơ mời thầu?",
        "options": {
            "A": "A: Chỉ dẫn nhà thầu, tùy chọn mua thêm",
            "B": "B: Bảng dữ liệu đấu thầu",
            "C": "C: Phạm vi cung cấp, yêu cầu về kỹ thuật",
            "D": "D: Biên bản hoàn thiện hợp đồng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 61: nội dung nào sau đây không thuộc hồ sơ mời thầu? a: chỉ dẫn nhà thầu, tùy chọn mua thêm b: bảng dữ liệu đấu thầu c: phạm vi cung cấp, yêu cầu về kỹ thuật d: biên bản hoàn thiện hợp đồng"
    },
    {
        "num": "62",
        "question": "Câu 62: Trường hợp nào hồ sơ mời thầu được đưa ra yêu cầu về giấy phép bán hàng?",
        "options": {
            "A": "A: Hàng hóa thông thường, có sẵn trên thị trường",
            "B": "B: Hàng hóa nhập khẩu",
            "C": "C: Hàng hóa đặc thù, phức tạp cần gắn với trách nhiệm của nhà sản xuất",
            "D": "D: Hàng hóa có giá trị lớn"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 62: trường hợp nào hồ sơ mời thầu được đưa ra yêu cầu về giấy phép bán hàng? a: hàng hóa thông thường, có sẵn trên thị trường b: hàng hóa nhập khẩu c: hàng hóa đặc thù, phức tạp cần gắn với trách nhiệm của nhà sản xuất d: hàng hóa có giá trị lớn"
    },
    {
        "num": "63",
        "question": "Câu 63: Nội dung nào sau đây nếu đưa vào E-HSMT của gói thầu mua sắm hàng hóa áp dụng hình thức đấu thầu rộng rãi qua mạng có thể bị đánh giá là hạn chế cạnh tranh?",
        "options": {
            "A": "A: Yêu cầu nhà thầu cung cấp tài liệu chứng minh hợp đồng tương tự",
            "B": "B: Yêu cầu nhà thầu phải là chủ sở hữu thiết bị chào thầu",
            "C": "C: Yêu cầu nhà thầu có năng lực tài chính lành mạnh",
            "D": "D: Yêu cầu nhà thầu phải hoàn thành nghĩa vụ thuế"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 63: nội dung nào sau đây nếu đưa vào e-hsmt của gói thầu mua sắm hàng hóa áp dụng hình thức đấu thầu rộng rãi qua mạng có thể bị đánh giá là hạn chế cạnh tranh? a: yêu cầu nhà thầu cung cấp tài liệu chứng minh hợp đồng tương tự b: yêu cầu nhà thầu phải là chủ sở hữu thiết bị chào thầu c: yêu cầu nhà thầu có năng lực tài chính lành mạnh d: yêu cầu nhà thầu phải hoàn thành nghĩa vụ thuế"
    },
    {
        "num": "64",
        "question": "Câu 64: Gói thầu mua sắm máy điều hòa không khí của Sở Tài chính tỉnh X được tổ chức đấu thầu tập trung theo hình thức đấu thầu rộng rãi qua mạng thì E-HSMT có được nêu xuất xứ hàng hóa không?",
        "options": {
            "A": "A: Được nêu xuất xứ cụ thể của một nước bất kỳ",
            "B": "B: Được nêu xuất xứ theo nhóm nước, vùng lãnh thổ",
            "C": "C: Được nêu xuất xứ cụ thể của một nước bất kỳ nhưng phải kèm theo cụm từ \"hoặc tương đương\"",
            "D": "D: Không được nêu xuất xứ theo nhóm nước, vùng lãnh thổ"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 64: gói thầu mua sắm máy điều hòa không khí của sở tài chính tỉnh x được tổ chức đấu thầu tập trung theo hình thức đấu thầu rộng rãi qua mạng thì e-hsmt có được nêu xuất xứ hàng hóa không? a: được nêu xuất xứ cụ thể của một nước bất kỳ b: được nêu xuất xứ theo nhóm nước, vùng lãnh thổ c: được nêu xuất xứ cụ thể của một nước bất kỳ nhưng phải kèm theo cụm từ \"hoặc tương đương\" d: không được nêu xuất xứ theo nhóm nước, vùng lãnh thổ"
    },
    {
        "num": "65",
        "question": "Câu 65: Khi tham dự thầu đấu thầu qua mạng, đại diện hợp pháp của nhà thầu có được ủy quyền cho Giám đốc chi nhánh để ký đơn dự thầu hay không?",
        "options": {
            "A": "A: Được ủy quyền nhưng phải bằng văn bản",
            "B": "B: Không được ủy quyền",
            "C": "C: Được ủy quyền nhưng phải tạo tài khoản nghiệp vụ cho Giám đốc chi nhánh khi tham dự thầu trên Hệ thống mạng đấu thầu quốc gia",
            "D": "D: Các phương án trên đều sai"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 65: khi tham dự thầu đấu thầu qua mạng, đại diện hợp pháp của nhà thầu có được ủy quyền cho giám đốc chi nhánh để ký đơn dự thầu hay không? a: được ủy quyền nhưng phải bằng văn bản b: không được ủy quyền c: được ủy quyền nhưng phải tạo tài khoản nghiệp vụ cho giám đốc chi nhánh khi tham dự thầu trên hệ thống mạng đấu thầu quốc gia d: các phương án trên đều sai"
    },
    {
        "num": "66",
        "question": "Câu 66: Đối với đấu thầu rộng rãi qua mạng, trường hợp gói thầu có giá trị bảo đảm dự thầu nhỏ hơn 50 triệu đồng, thời gian có hiệu lực của thư bảo lãnh dự thầu hoặc giấy chứng nhận bảo hiểm bảo lãnh được quy định tại đâu?",
        "options": {
            "A": "A: Trong E-HSMT",
            "B": "B: Trong thông báo mời đối chiếu tài liệu",
            "C": "C: Trong thông báo mời thương thảo hợp đồng",
            "D": "D: Các phương án trên đều sai"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 66: đối với đấu thầu rộng rãi qua mạng, trường hợp gói thầu có giá trị bảo đảm dự thầu nhỏ hơn 50 triệu đồng, thời gian có hiệu lực của thư bảo lãnh dự thầu hoặc giấy chứng nhận bảo hiểm bảo lãnh được quy định tại đâu? a: trong e-hsmt b: trong thông báo mời đối chiếu tài liệu c: trong thông báo mời thương thảo hợp đồng d: các phương án trên đều sai"
    },
    {
        "num": "67",
        "question": "Câu 67: Đối với đấu thầu rộng rãi qua mạng, trường hợp gói thầu có giá trị bảo đảm dự thầu nhỏ hơn 50 triệu đồng, nhà thầu thực hiện nộp thư bảo lãnh dự thầu hoặc giấy chứng nhận bảo hiểm bảo lãnh thì thời gian có hiệu lực của thư bảo lãnh dự thầu hoặc giấy chứng nhận bảo hiểm bảo lãnh được tính từ ngày nào?",
        "options": {
            "A": "A: Ngày có thời điểm đóng thầu",
            "B": "B: Ngày phê duyệt kết quả lựa chọn nhà thầu",
            "C": "C: Ngày thực hiện đối chiếu tài liệu",
            "D": "D: Các phương án trên đều sai"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 67: đối với đấu thầu rộng rãi qua mạng, trường hợp gói thầu có giá trị bảo đảm dự thầu nhỏ hơn 50 triệu đồng, nhà thầu thực hiện nộp thư bảo lãnh dự thầu hoặc giấy chứng nhận bảo hiểm bảo lãnh thì thời gian có hiệu lực của thư bảo lãnh dự thầu hoặc giấy chứng nhận bảo hiểm bảo lãnh được tính từ ngày nào? a: ngày có thời điểm đóng thầu b: ngày phê duyệt kết quả lựa chọn nhà thầu c: ngày thực hiện đối chiếu tài liệu d: các phương án trên đều sai"
    },
    {
        "num": "68",
        "question": "Câu 68: Đối với đấu thầu qua mạng, trường hợp EHSMT có yêu cầu cung cấp hàng mẫu, nhà thầu có thể nộp bổ sung hàng mẫu theo phương án nào sau đây?",
        "options": {
            "A": "A: Trong thời hạn 07 ngày làm việc sau thời điểm đóng thầu",
            "B": "B: Trong thời hạn 07 ngày làm việc sau thời điểm mở thầu",
            "C": "C: Trong thời hạn 05 ngày làm việc sau thời điểm đóng thầu",
            "D": "D: Không được nộp bổ sung hàng mẫu sau thời điểm đóng thầu"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 68: đối với đấu thầu qua mạng, trường hợp ehsmt có yêu cầu cung cấp hàng mẫu, nhà thầu có thể nộp bổ sung hàng mẫu theo phương án nào sau đây? a: trong thời hạn 07 ngày làm việc sau thời điểm đóng thầu b: trong thời hạn 07 ngày làm việc sau thời điểm mở thầu c: trong thời hạn 05 ngày làm việc sau thời điểm đóng thầu d: không được nộp bổ sung hàng mẫu sau thời điểm đóng thầu"
    },
    {
        "num": "69",
        "question": "Câu 69: Đối với gói thầu tư vấn tổ chức đấu thầu rộng rãi qua mạng, sử dụng thang điểm 1.000 để xây dựng tiêu chuẩn đánh giá về kỹ thuật, E-HSMT quy định số điểm đối với tiêu chí đánh giá về uy tín của nhà thầu thông qua việc tham dự thầu, kết quả thực hiện hợp đồng của nhà thầu là bao nhiêu?",
        "options": {
            "A": "A: 150 điểm",
            "B": "B: 100 điểm",
            "C": "C: 50 điểm",
            "D": "D: Từ 0 đến 49 điểm"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 69: đối với gói thầu tư vấn tổ chức đấu thầu rộng rãi qua mạng, sử dụng thang điểm 1.000 để xây dựng tiêu chuẩn đánh giá về kỹ thuật, e-hsmt quy định số điểm đối với tiêu chí đánh giá về uy tín của nhà thầu thông qua việc tham dự thầu, kết quả thực hiện hợp đồng của nhà thầu là bao nhiêu? a: 150 điểm b: 100 điểm c: 50 điểm d: từ 0 đến 49 điểm"
    },
    {
        "num": "70",
        "question": "Câu 70: Đối với gói thầu thuê hệ thống máy chủ áp dụng đấu thầu rộng rãi qua mạng, thời gian thực hiện gói thầu là 5 năm (có tính chất công việc lặp lại theo chu kỳ qua các năm), giá gói thầu là 5 tỷ đồng, quy mô hợp đồng tương tự tối thiểu được quy định trong EHSMT là bao nhiêu thì phù hợp quy định?",
        "options": {
            "A": "A: 2,5 tỷ đồng",
            "B": "B: 2 tỷ đồng",
            "C": "C: 1,5 tỷ đồng",
            "D": "D: 300 triệu đồng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 70: đối với gói thầu thuê hệ thống máy chủ áp dụng đấu thầu rộng rãi qua mạng, thời gian thực hiện gói thầu là 5 năm (có tính chất công việc lặp lại theo chu kỳ qua các năm), giá gói thầu là 5 tỷ đồng, quy mô hợp đồng tương tự tối thiểu được quy định trong ehsmt là bao nhiêu thì phù hợp quy định? a: 2,5 tỷ đồng b: 2 tỷ đồng c: 1,5 tỷ đồng d: 300 triệu đồng"
    },
    {
        "num": "71",
        "question": "Câu 71: Đối với đấu thầu quốc tế, hồ sơ mời thầu phải quy định sử dụng lao động trong nước trong trường hợp nào?",
        "options": {
            "A": "A: Những vị trí công việc mà lao động trong nước đáp ứng được và có khả năng cung cấp",
            "B": "B: Những vị trí công việc mà lao động trong nước không đáp ứng được nhưng cần tạo điều kiện để tiếp nhận công nghệ từ nước ngoài được chuyển giao",
            "C": "C: Lao động phổ thông",
            "D": "D: Phương án A và C đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 71: đối với đấu thầu quốc tế, hồ sơ mời thầu phải quy định sử dụng lao động trong nước trong trường hợp nào? a: những vị trí công việc mà lao động trong nước đáp ứng được và có khả năng cung cấp b: những vị trí công việc mà lao động trong nước không đáp ứng được nhưng cần tạo điều kiện để tiếp nhận công nghệ từ nước ngoài được chuyển giao c: lao động phổ thông d: phương án a và c đều đúng"
    },
    {
        "num": "72",
        "question": "Câu 72: Trường hợp hồ sơ mời thầu có quy định về xuất xứ theo nhóm nước, vùng lãnh thổ mà không bao gồm xuất xứ Việt Nam, nhà thầu chào hàng hóa có xuất xứ Việt Nam sẽ bị đánh giá như thế nào?",
        "options": {
            "A": "A: Hàng hóa của nhà thầu không được xem xét, đánh giá",
            "B": "B: Hàng hóa của nhà thầu vẫn được xem xét, đánh giá",
            "C": "C: Yêu cầu nhà thầu bổ sung hàng hóa theo đúng xuất xứ thuộc nhóm nước, vùng lãnh thổ theo yêu cầu hồ sơ mời thầu nhưng phải cùng ký mã hiệu, nhãn hiệu với hàng hóa nhà thầu đã đề xuất trong hồ sơ dự thầu",
            "D": "D: Yêu cầu nhà thầu bổ sung hàng hóa theo đúng xuất xứ thuộc nhóm nước, vùng lãnh thổ theo yêu cầu hồ sơ mời thầu, không phải đáp ứng cùng ký mã hiệu, nhãn hiệu với hàng hóa nhà thầu đã đề xuất trong hồ sơ dự thầu"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 72: trường hợp hồ sơ mời thầu có quy định về xuất xứ theo nhóm nước, vùng lãnh thổ mà không bao gồm xuất xứ việt nam, nhà thầu chào hàng hóa có xuất xứ việt nam sẽ bị đánh giá như thế nào? a: hàng hóa của nhà thầu không được xem xét, đánh giá b: hàng hóa của nhà thầu vẫn được xem xét, đánh giá c: yêu cầu nhà thầu bổ sung hàng hóa theo đúng xuất xứ thuộc nhóm nước, vùng lãnh thổ theo yêu cầu hồ sơ mời thầu nhưng phải cùng ký mã hiệu, nhãn hiệu với hàng hóa nhà thầu đã đề xuất trong hồ sơ dự thầu d: yêu cầu nhà thầu bổ sung hàng hóa theo đúng xuất xứ thuộc nhóm nước, vùng lãnh thổ theo yêu cầu hồ sơ mời thầu, không phải đáp ứng cùng ký mã hiệu, nhãn hiệu với hàng hóa nhà thầu đã đề xuất trong hồ sơ dự thầu"
    },
    {
        "num": "73",
        "question": "Câu 73: Gói thầu mua sắm 20 máy điều hòa, tổ chức đấu thầu rộng rãi qua mạng, một giai đoạn một túi hồ sơ, trường hợp E-HSMT có quy định về kinh nghiệm thực hiện hợp đồng tương tự thì tính chất tương tự được quy định như thế nào?",
        "options": {
            "A": "A: Quy định hàng hóa thuộc cùng lĩnh vực tổng quát với máy điều hòa (thiết bị điện...)",
            "B": "B: Chỉ quy định hàng hóa có cùng mã Chương, mã Nhóm (tương ứng với 4 số đầu tiên của bộ mã) trong Hệ thống mã HS với mã HS của máy điều hòa",
            "C": "C: Được quy định hàng hóa thuộc cùng chủng loại hoặc hàng hóa có cùng mã Chương, mã Nhóm (tương ứng với 4 số đầu tiên của bộ mã) trong Hệ thống mã HS với mã HS của máy điều hòa",
            "D": "D: Tất cả đáp án trên đều đúng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 73: gói thầu mua sắm 20 máy điều hòa, tổ chức đấu thầu rộng rãi qua mạng, một giai đoạn một túi hồ sơ, trường hợp e-hsmt có quy định về kinh nghiệm thực hiện hợp đồng tương tự thì tính chất tương tự được quy định như thế nào? a: quy định hàng hóa thuộc cùng lĩnh vực tổng quát với máy điều hòa (thiết bị điện...) b: chỉ quy định hàng hóa có cùng mã chương, mã nhóm (tương ứng với 4 số đầu tiên của bộ mã) trong hệ thống mã hs với mã hs của máy điều hòa c: được quy định hàng hóa thuộc cùng chủng loại hoặc hàng hóa có cùng mã chương, mã nhóm (tương ứng với 4 số đầu tiên của bộ mã) trong hệ thống mã hs với mã hs của máy điều hòa d: tất cả đáp án trên đều đúng"
    },
    {
        "num": "74",
        "question": "Câu 74: Tiêu chuẩn đánh giá về kỹ thuật gói thầu dịch vụ phi tư vấn không bao gồm nội dung nào sau đây?",
        "options": {
            "A": "A: Nhà thầu bị đánh giá về uy tín trong việc tham dự thầu",
            "B": "B: Bảo đảm điều kiện vệ sinh môi trường và các điều kiện khác như phòng cháy, chữa cháy, an toàn lao động.",
            "C": "C: Mức độ đáp ứng các yêu cầu về bảo hành, bảo trì (nếu có);",
            "D": "D: Tất cả đáp án trên đều sai"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 74: tiêu chuẩn đánh giá về kỹ thuật gói thầu dịch vụ phi tư vấn không bao gồm nội dung nào sau đây? a: nhà thầu bị đánh giá về uy tín trong việc tham dự thầu b: bảo đảm điều kiện vệ sinh môi trường và các điều kiện khác như phòng cháy, chữa cháy, an toàn lao động. c: mức độ đáp ứng các yêu cầu về bảo hành, bảo trì (nếu có); d: tất cả đáp án trên đều sai"
    },
    {
        "num": "75",
        "question": "Câu 75: Nhận định nào sau đây là đúng về tiêu chuẩn đánh giá E-HSDT gói thầu dịch vụ tư vấn tổ chức đấu thầu rộng rãi qua mạng?",
        "options": {
            "A": "A: Có thể không quy định về tiêu chuẩn kinh nghiệm và năng lực trong tiêu chuẩn đánh giá về kỹ thuật",
            "B": "B: Không được quy định mức điểm tối thiểu về kinh nghiệm và năng lực trong tiêu chuẩn đánh giá về kỹ thuật",
            "C": "C: Không được quy định uy tín của nhà thầu thông qua việc tham dự thầu trong tiêu chuẩn đánh giá về kỹ thuật",
            "D": "D: Hợp đồng tương tự được xác định trên cơ sở tương tự cả về tính chất và quy mô (giá trị hợp đồng)"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 75: nhận định nào sau đây là đúng về tiêu chuẩn đánh giá e-hsdt gói thầu dịch vụ tư vấn tổ chức đấu thầu rộng rãi qua mạng? a: có thể không quy định về tiêu chuẩn kinh nghiệm và năng lực trong tiêu chuẩn đánh giá về kỹ thuật b: không được quy định mức điểm tối thiểu về kinh nghiệm và năng lực trong tiêu chuẩn đánh giá về kỹ thuật c: không được quy định uy tín của nhà thầu thông qua việc tham dự thầu trong tiêu chuẩn đánh giá về kỹ thuật d: hợp đồng tương tự được xác định trên cơ sở tương tự cả về tính chất và quy mô (giá trị hợp đồng)"
    },
    {
        "num": "76",
        "question": "Câu 76: Đối với gói thầu xây dựng “Trường trung học phổ thông A”, bao gồm tổ hợp các công trình: + Nhà A1 (Nhà học): Cao 10 tầng, tổng diện tích sàn 8.000 m2, có giá trị theo dự toán được duyệt là (2X) VND. Nhà A1 là công trình kết cấu dạng nhà cấp II theo quy định của Thông tư số 06/2021/TT-BXD. + Nhà A2 (Nhà học): Cao 6 tầng, tổng diện tích sàn 1.000 m2, có giá trị theo dự toán được duyệt là (Y) VND. Nhà A2 là công trình kết cấu dạng nhà cấp III theo quy định của Thông tư số 06/2021/TT-BXD. + Hàng rào bảo vệ: Cao 3m + Nhà bảo vệ: Cao 1 tầng, diện tích sàn 12 m2. Kinh nghiệm thi công công trình tương tự được quy định trong hồ sơ mời thầu như thế nào là phù hợp?",
        "options": {
            "A": "A: Nhà thầu đã hoàn thành công trình xây dựng nhà, kết cấu dạng nhà cấp II, có giá trị tối thiểu là 50% x (2X) VND",
            "B": "B: Nhà thầu đã hoàn thành công trình xây dựng nhà, kết cấu dạng nhà cấp II, có giá trị tối thiểu là 50% x (2X) VND, trong đó phải bao gồm hạng mục hàng rào bảo vệ, nhà bảo vệ",
            "C": "C: Nhà thầu đã hoàn thành công trình xây dựng nhà, kết cấu dạng nhà cấp III, có giá trị tối thiểu là 50% x (2X) VND",
            "D": "D: Nhà thầu đã hoàn thành công trình xây dựng nhà, kết cấu dạng nhà cấp III, có giá trị tối thiểu là 50% x (2X) VND, trong đó phải bao gồm hạng mục hàng rào bảo vệ, nhà bảo vệ"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 76: đối với gói thầu xây dựng “trường trung học phổ thông a”, bao gồm tổ hợp các công trình: + nhà a1 (nhà học): cao 10 tầng, tổng diện tích sàn 8.000 m2, có giá trị theo dự toán được duyệt là (2x) vnd. nhà a1 là công trình kết cấu dạng nhà cấp ii theo quy định của thông tư số 06/2021/tt-bxd. + nhà a2 (nhà học): cao 6 tầng, tổng diện tích sàn 1.000 m2, có giá trị theo dự toán được duyệt là (y) vnd. nhà a2 là công trình kết cấu dạng nhà cấp iii theo quy định của thông tư số 06/2021/tt-bxd. + hàng rào bảo vệ: cao 3m + nhà bảo vệ: cao 1 tầng, diện tích sàn 12 m2. kinh nghiệm thi công công trình tương tự được quy định trong hồ sơ mời thầu như thế nào là phù hợp? a: nhà thầu đã hoàn thành công trình xây dựng nhà, kết cấu dạng nhà cấp ii, có giá trị tối thiểu là 50% x (2x) vnd b: nhà thầu đã hoàn thành công trình xây dựng nhà, kết cấu dạng nhà cấp ii, có giá trị tối thiểu là 50% x (2x) vnd, trong đó phải bao gồm hạng mục hàng rào bảo vệ, nhà bảo vệ c: nhà thầu đã hoàn thành công trình xây dựng nhà, kết cấu dạng nhà cấp iii, có giá trị tối thiểu là 50% x (2x) vnd d: nhà thầu đã hoàn thành công trình xây dựng nhà, kết cấu dạng nhà cấp iii, có giá trị tối thiểu là 50% x (2x) vnd, trong đó phải bao gồm hạng mục hàng rào bảo vệ, nhà bảo vệ"
    },
    {
        "num": "77",
        "question": "Câu 77: Đối với gói thầu áp dụng chào hàng cạnh tranh, việc đánh giá về kỹ thuật thực hiện theo phương án nào sau đây?",
        "options": {
            "A": "A: Phải sử dụng phương pháp đánh giá “đạt”, “không đạt”",
            "B": "B: Phải sử dụng phương pháp chấm điểm",
            "C": "C: Được sử dụng một trong hai phương pháp “đạt”, “không đạt” hoặc chấm điểm",
            "D": "D: Chỉ cần yêu cầu nhà thầu cam kết đáp ứng yêu cầu về kỹ thuật"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 77: đối với gói thầu áp dụng chào hàng cạnh tranh, việc đánh giá về kỹ thuật thực hiện theo phương án nào sau đây? a: phải sử dụng phương pháp đánh giá “đạt”, “không đạt” b: phải sử dụng phương pháp chấm điểm c: được sử dụng một trong hai phương pháp “đạt”, “không đạt” hoặc chấm điểm d: chỉ cần yêu cầu nhà thầu cam kết đáp ứng yêu cầu về kỹ thuật"
    },
    {
        "num": "78",
        "question": "Câu 78: Chủ đầu tư dự kiến mua sắm hàng hóa (không phải mua sắm tập trung hoặc mua sắm hàng hóa có số lượng, khối lượng mời thầu lớn) như sau: - Hàng hóa A có mã HS là 9035, giá trị dự toán là 4.000.000.000 đồng - Hàng hóa B có mã HS là 9035, giá trị dự toán là 6.000.000.000 E-HSMT yêu cầu về kinh nghiệm thực hiện hợp đồng cung cấp hàng hóa tương tự trong trường hợp nào sau đây là phù hợp?",
        "options": {
            "A": "A: Cung cấp 01 hợp đồng có mã hàng hóa 9035 với giá trị tối thiểu 02 tỷ đồng",
            "B": "B: Cung cấp 01 hợp đồng có mã hàng hóa 9035 với giá trị tối thiểu 03 tỷ đồng",
            "C": "C: Cung cấp 01 hợp đồng có mã hàng hóa 9035 với giá trị tối thiểu 05 tỷ đồng",
            "D": "D: Cung cấp 01 hợp đồng có mã hàng hóa 9035 với giá trị tối thiểu 07 tỷ đồng"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 78: chủ đầu tư dự kiến mua sắm hàng hóa (không phải mua sắm tập trung hoặc mua sắm hàng hóa có số lượng, khối lượng mời thầu lớn) như sau: - hàng hóa a có mã hs là 9035, giá trị dự toán là 4.000.000.000 đồng - hàng hóa b có mã hs là 9035, giá trị dự toán là 6.000.000.000 e-hsmt yêu cầu về kinh nghiệm thực hiện hợp đồng cung cấp hàng hóa tương tự trong trường hợp nào sau đây là phù hợp? a: cung cấp 01 hợp đồng có mã hàng hóa 9035 với giá trị tối thiểu 02 tỷ đồng b: cung cấp 01 hợp đồng có mã hàng hóa 9035 với giá trị tối thiểu 03 tỷ đồng c: cung cấp 01 hợp đồng có mã hàng hóa 9035 với giá trị tối thiểu 05 tỷ đồng d: cung cấp 01 hợp đồng có mã hàng hóa 9035 với giá trị tối thiểu 07 tỷ đồng"
    },
    {
        "num": "79",
        "question": "Câu 79: Gói thầu mua sắm hàng hóa có khối lượng, số lượng công việc căn cứ nhu cầu theo các năm và thời gian thực hiện gói thầu là 02 năm thì E-HSMT quy định về giá trị của hợp đồng tương tự như thế nào?",
        "options": {
            "A": "A: Có giá trị bằng 50% giá gói thầu",
            "B": "B: Có giá trị bằng 70% giá gói thầu",
            "C": "C: Có giá trị bằng 50% giá trị theo chu kỳ 01 năm của gói thầu",
            "D": "D: Có giá trị tối thiểu bằng 50% giá gói thầu"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 79: gói thầu mua sắm hàng hóa có khối lượng, số lượng công việc căn cứ nhu cầu theo các năm và thời gian thực hiện gói thầu là 02 năm thì e-hsmt quy định về giá trị của hợp đồng tương tự như thế nào? a: có giá trị bằng 50% giá gói thầu b: có giá trị bằng 70% giá gói thầu c: có giá trị bằng 50% giá trị theo chu kỳ 01 năm của gói thầu d: có giá trị tối thiểu bằng 50% giá gói thầu"
    },
    {
        "num": "80",
        "question": "Câu 80: Nội dung nào không phù hợp với quy định về nhà thầu phụ đối với gói thầu mua sắm hàng hóa?",
        "options": {
            "A": "A: Chủ đầu tư phải ghi tỷ lệ % giá trị dành cho nhà thầu phụ trong E-BDL làm cơ sở để nhà thầu lập E-HSDT",
            "B": "B: Năng lực và kinh nghiệm của nhà thầu phụ sẽ không được xem xét khi đánh giá E-HSDT của nhà thầu",
            "C": "C: Nhà thầu được ký kết hợp đồng với các nhà thầu phụ trong danh sách các nhà thầu phụ nêu trong E-HSDT",
            "D": "D: Nhà thầu được ký kết hợp đồng với các nhà thầu phụ được chủ đầu tư chấp thuận để tham gia thực hiện cung cấp dịch vụ liên quan"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 80: nội dung nào không phù hợp với quy định về nhà thầu phụ đối với gói thầu mua sắm hàng hóa? a: chủ đầu tư phải ghi tỷ lệ % giá trị dành cho nhà thầu phụ trong e-bdl làm cơ sở để nhà thầu lập e-hsdt b: năng lực và kinh nghiệm của nhà thầu phụ sẽ không được xem xét khi đánh giá e-hsdt của nhà thầu c: nhà thầu được ký kết hợp đồng với các nhà thầu phụ trong danh sách các nhà thầu phụ nêu trong e-hsdt d: nhà thầu được ký kết hợp đồng với các nhà thầu phụ được chủ đầu tư chấp thuận để tham gia thực hiện cung cấp dịch vụ liên quan"
    },
    {
        "num": "81",
        "question": "Câu 81: Trong quá trình đánh giá hồ sơ dự thầu gói thầu áp dụng đấu thầu rộng rãi, chủ đầu tư phát hiện người đại diện theo pháp luật của 02 nhà thầu tham dự thầu là anh em ruột thì xem xét, đánh giá như thế nào?",
        "options": {
            "A": "A: Thuộc hành vi bị cấm trong đấu thầu",
            "B": "B: Không đáp ứng yêu cầu về bảo đảm cạnh tranh trong đấu thầu",
            "C": "C: Hồ sơ dự thầu của một trong hai nhà thầu không được xem xét",
            "D": "D: Không thuộc hành vi bị cấm, không vi phạm quy định về bảo đảm cạnh tranh trong đấu thầu"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 81: trong quá trình đánh giá hồ sơ dự thầu gói thầu áp dụng đấu thầu rộng rãi, chủ đầu tư phát hiện người đại diện theo pháp luật của 02 nhà thầu tham dự thầu là anh em ruột thì xem xét, đánh giá như thế nào? a: thuộc hành vi bị cấm trong đấu thầu b: không đáp ứng yêu cầu về bảo đảm cạnh tranh trong đấu thầu c: hồ sơ dự thầu của một trong hai nhà thầu không được xem xét d: không thuộc hành vi bị cấm, không vi phạm quy định về bảo đảm cạnh tranh trong đấu thầu"
    },
    {
        "num": "82",
        "question": "Câu 82: Việc đánh giá nhà thầu đang trong thời gian bị cấm tham dự thầu thuộc nội dung đánh giá về?",
        "options": {
            "A": "A: Kỹ thuật",
            "B": "B: Tài chính",
            "C": "C: Tư cách hợp lệ",
            "D": "D: Năng lực, kinh nghiệm"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 82: việc đánh giá nhà thầu đang trong thời gian bị cấm tham dự thầu thuộc nội dung đánh giá về? a: kỹ thuật b: tài chính c: tư cách hợp lệ d: năng lực, kinh nghiệm"
    },
    {
        "num": "83",
        "question": "Câu 83: Khi đánh giá về năng lực kinh nghiệm đối với gói thầu mua sắm hàng hóa áp dụng đấu thầu rộng rãi, nhà thầu được đánh giá là đạt khi nào?",
        "options": {
            "A": "A: Nhà thầu được đánh giá đạt tất cả tiêu chuẩn đánh giá về năng lực và kinh nghiệm trong hồ sơ mời thầu",
            "B": "B: Nhà thầu đáp ứng một trong các tiêu chuẩn đánh giá về năng lực và kinh nghiệm trong hồ sơ mời thầu",
            "C": "C: Nhà thầu đáp ứng hai phần ba các tiêu chuẩn đánh giá về năng lực và kinh nghiệm trong hồ sơ mời thầu",
            "D": "D: Nhà thầu đáp ứng các tiêu chuẩn đánh giá về năng lực và kinh nghiệm quan trọng trong hồ sơ mời thầu"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 83: khi đánh giá về năng lực kinh nghiệm đối với gói thầu mua sắm hàng hóa áp dụng đấu thầu rộng rãi, nhà thầu được đánh giá là đạt khi nào? a: nhà thầu được đánh giá đạt tất cả tiêu chuẩn đánh giá về năng lực và kinh nghiệm trong hồ sơ mời thầu b: nhà thầu đáp ứng một trong các tiêu chuẩn đánh giá về năng lực và kinh nghiệm trong hồ sơ mời thầu c: nhà thầu đáp ứng hai phần ba các tiêu chuẩn đánh giá về năng lực và kinh nghiệm trong hồ sơ mời thầu d: nhà thầu đáp ứng các tiêu chuẩn đánh giá về năng lực và kinh nghiệm quan trọng trong hồ sơ mời thầu"
    },
    {
        "num": "84",
        "question": "Câu 84: Việc đánh giá về nhân sự chủ chốt và thiết bị chủ yếu đối với gói thầu xây lắp tổ chức đấu thầu rộng rãi được thực hiện như thế nào?",
        "options": {
            "A": "A: Đánh giá đối với tất cả các nhà thầu tham dự thầu",
            "B": "B: Đánh giá đối với nhà thầu xếp thứ nhất",
            "C": "C: Đánh giá đối với tất cả các nhà thầu được đánh giá đạt về kỹ thuật",
            "D": "D: Không đánh giá về nhân sự chủ chốt và thiết bị chủ yếu"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 84: việc đánh giá về nhân sự chủ chốt và thiết bị chủ yếu đối với gói thầu xây lắp tổ chức đấu thầu rộng rãi được thực hiện như thế nào? a: đánh giá đối với tất cả các nhà thầu tham dự thầu b: đánh giá đối với nhà thầu xếp thứ nhất c: đánh giá đối với tất cả các nhà thầu được đánh giá đạt về kỹ thuật d: không đánh giá về nhân sự chủ chốt và thiết bị chủ yếu"
    },
    {
        "num": "85",
        "question": "Câu 85: Đối với gói thầu mua sắm hàng hóa áp dụng hình thức chào hàng cạnh tranh, trường hợp hồ sơ mời thầu không yêu cầu về năng lực, kinh nghiệm thì việc đánh giá được thực hiện như thế nào?",
        "options": {
            "A": "A: Không phải đánh giá về năng lực, kinh nghiệm nhưng nhà thầu phải cam kết đáp ứng năng lực, kinh nghiệm trong đơn dự thầu",
            "B": "B: Trường hợp nhà thầu đính kèm tài liệu về năng lực, kinh nghiệm thì chủ đầu tư bắt buộc phải đánh giá về năng lực, kinh nghiệm của nhà thầu",
            "C": "C: Bắt buộc phải đánh giá năng lực, kinh nghiệm của nhà thầu",
            "D": "D: Phương án A và B đều đúng"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 85: đối với gói thầu mua sắm hàng hóa áp dụng hình thức chào hàng cạnh tranh, trường hợp hồ sơ mời thầu không yêu cầu về năng lực, kinh nghiệm thì việc đánh giá được thực hiện như thế nào? a: không phải đánh giá về năng lực, kinh nghiệm nhưng nhà thầu phải cam kết đáp ứng năng lực, kinh nghiệm trong đơn dự thầu b: trường hợp nhà thầu đính kèm tài liệu về năng lực, kinh nghiệm thì chủ đầu tư bắt buộc phải đánh giá về năng lực, kinh nghiệm của nhà thầu c: bắt buộc phải đánh giá năng lực, kinh nghiệm của nhà thầu d: phương án a và b đều đúng"
    },
    {
        "num": "86",
        "question": "Câu 86: Đối với gói thầu xây lắp tổ chức đấu thầu rộng rãi, có bắt buộc quy định việc đánh giá đối với yêu cầu về nguồn lực tài chính trong hồ sơ mời thầu phải bằng cam kết tín dụng không?",
        "options": {
            "A": "A: Bắt buộc quy định trong hồ sơ mời thầu do đây là tiêu chí chứng minh nguồn lực tài chính",
            "B": "B: Không bắt buộc quy định, hồ sơ mời thầu có thể đưa ra yêu cầu về cam kết cung cấp tín dụng hoặc không yêu cầu về cam kết cung cấp tín dụng",
            "C": "C: Bắt buộc quy định trong hồ sơ mời thầu đối với gói thầu xây lắp áp dụng phương thức một giai đoạn hai túi hồ sơ",
            "D": "D: Bắt buộc quy định trong hồ sơ mời thầu đối với gói thầu có giá trên 20 tỷ đồng"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 86: đối với gói thầu xây lắp tổ chức đấu thầu rộng rãi, có bắt buộc quy định việc đánh giá đối với yêu cầu về nguồn lực tài chính trong hồ sơ mời thầu phải bằng cam kết tín dụng không? a: bắt buộc quy định trong hồ sơ mời thầu do đây là tiêu chí chứng minh nguồn lực tài chính b: không bắt buộc quy định, hồ sơ mời thầu có thể đưa ra yêu cầu về cam kết cung cấp tín dụng hoặc không yêu cầu về cam kết cung cấp tín dụng c: bắt buộc quy định trong hồ sơ mời thầu đối với gói thầu xây lắp áp dụng phương thức một giai đoạn hai túi hồ sơ d: bắt buộc quy định trong hồ sơ mời thầu đối với gói thầu có giá trên 20 tỷ đồng"
    },
    {
        "num": "87",
        "question": "Câu 87: Đối với gói thầu chia thành 2 phần (phần 1: mua sắm máy tính; phần 2: mua sắm bàn ghế cho cán bộ công chức), áp dụng phương pháp giá thấp nhất (máy tính và bàn ghế là hàng hóa thuộc danh mục do Chính phủ, Thủ tướng Chính phủ quy định tiêu chuẩn, định mức), việc xét duyệt trúng thầu trong trường hợp này được thực hiện như thế nào?",
        "options": {
            "A": "A: Giá đề nghị trúng thầu của từng hàng hóa đảm bảo không vượt mức giá của từng hàng hóa đó theo tiêu chuẩn, định mức do cấp có thẩm quyền ban hành và tổng giá đề nghị trúng thầu của gói thầu là thấp nhất, không vượt giá gói thầu được duyệt",
            "B": "B: Tổng giá đề nghị trúng thầu của gói thầu là thấp nhất và không vượt giá gói thầu được duyệt mà không so sánh với ước tính chi phí của từng phần, không cần so sánh với tiêu chuẩn, định mức từng mặt hàng",
            "C": "C: Giá từng phần thấp nhất, tổng giá đề nghị trúng thầu không vượt giá gói thầu được duyệt, không cần so sánh với tiêu chuẩn, định mức từng mặt hàng",
            "D": "D: Tất cả phương án trên đều sai"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 87: đối với gói thầu chia thành 2 phần (phần 1: mua sắm máy tính; phần 2: mua sắm bàn ghế cho cán bộ công chức), áp dụng phương pháp giá thấp nhất (máy tính và bàn ghế là hàng hóa thuộc danh mục do chính phủ, thủ tướng chính phủ quy định tiêu chuẩn, định mức), việc xét duyệt trúng thầu trong trường hợp này được thực hiện như thế nào? a: giá đề nghị trúng thầu của từng hàng hóa đảm bảo không vượt mức giá của từng hàng hóa đó theo tiêu chuẩn, định mức do cấp có thẩm quyền ban hành và tổng giá đề nghị trúng thầu của gói thầu là thấp nhất, không vượt giá gói thầu được duyệt b: tổng giá đề nghị trúng thầu của gói thầu là thấp nhất và không vượt giá gói thầu được duyệt mà không so sánh với ước tính chi phí của từng phần, không cần so sánh với tiêu chuẩn, định mức từng mặt hàng c: giá từng phần thấp nhất, tổng giá đề nghị trúng thầu không vượt giá gói thầu được duyệt, không cần so sánh với tiêu chuẩn, định mức từng mặt hàng d: tất cả phương án trên đều sai"
    },
    {
        "num": "88",
        "question": "Câu 88: Đối với gói thầu xây lắp áp dụng đấu thầu rộng rãi qua mạng, trường hợp E-HSMT quy định nhà thầu phải cung cấp đầy đủ các tài liệu: giấy đăng ký thiết bị, hợp đồng, hóa đơn mua hàng, giấy đăng kiểm, kiểm định theo quy định của pháp luật để chứng minh khả năng huy động thiết bị thi công chủ yếu thì nhà thầu phải cung cấp những tài liệu nào?",
        "options": {
            "A": "A: Phải cung cấp đầy đủ theo yêu cầu của E-HSMT gồm: giấy đăng ký thiết bị, hợp đồng, hóa đơn mua hàng, giấy đăng kiểm, kiểm định theo quy định của pháp luật",
            "B": "B: Chỉ cần cung cấp một trong các tài liệu: giấy đăng ký thiết bị, hợp đồng, hóa đơn mua hàng, giấy đăng kiểm, kiểm định theo quy định của pháp luật",
            "C": "C: Phải bắt buộc cung cấp giấy đăng ký thiết bị kèm theo giấy đăng kiểm, kiểm định theo quy định của pháp luật",
            "D": "D: Phải bắt buộc cung cấp hợp đồng, hóa đơn mua hàng"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 88: đối với gói thầu xây lắp áp dụng đấu thầu rộng rãi qua mạng, trường hợp e-hsmt quy định nhà thầu phải cung cấp đầy đủ các tài liệu: giấy đăng ký thiết bị, hợp đồng, hóa đơn mua hàng, giấy đăng kiểm, kiểm định theo quy định của pháp luật để chứng minh khả năng huy động thiết bị thi công chủ yếu thì nhà thầu phải cung cấp những tài liệu nào? a: phải cung cấp đầy đủ theo yêu cầu của e-hsmt gồm: giấy đăng ký thiết bị, hợp đồng, hóa đơn mua hàng, giấy đăng kiểm, kiểm định theo quy định của pháp luật b: chỉ cần cung cấp một trong các tài liệu: giấy đăng ký thiết bị, hợp đồng, hóa đơn mua hàng, giấy đăng kiểm, kiểm định theo quy định của pháp luật c: phải bắt buộc cung cấp giấy đăng ký thiết bị kèm theo giấy đăng kiểm, kiểm định theo quy định của pháp luật d: phải bắt buộc cung cấp hợp đồng, hóa đơn mua hàng"
    },
    {
        "num": "89",
        "question": "Câu 89: Danh sách xếp hạng nhà thầu có phải thẩm định trước khi phê duyệt hay không?",
        "options": {
            "A": "A: Phải thẩm định trong trường hợp có hơn 01 nhà thầu trong danh sách xếp hạng",
            "B": "B: Không phải thẩm định",
            "C": "C: Do người có thẩm quyền quyết định",
            "D": "D: Phương án A và C đều đúng"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 89: danh sách xếp hạng nhà thầu có phải thẩm định trước khi phê duyệt hay không? a: phải thẩm định trong trường hợp có hơn 01 nhà thầu trong danh sách xếp hạng b: không phải thẩm định c: do người có thẩm quyền quyết định d: phương án a và c đều đúng"
    },
    {
        "num": "90",
        "question": "Câu 90: Đối với gói thầu xây lắp áp dụng hình thức đấu thầu rộng rãi trong nước (không áp dụng sơ tuyển), trường hợp tại thời điểm đóng thầu chỉ có 01 nhà thầu nộp hồ sơ dự thầu thì xử lý như thế nào?",
        "options": {
            "A": "A: Mở thầu ngay để tiến hành đánh giá",
            "B": "B: Gia hạn thời điểm đóng thầu tối thiểu 10 ngày",
            "C": "C: Báo cáo người có thẩm quyền xem xét, quyết định",
            "D": "D: Phương án A và B đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 90: đối với gói thầu xây lắp áp dụng hình thức đấu thầu rộng rãi trong nước (không áp dụng sơ tuyển), trường hợp tại thời điểm đóng thầu chỉ có 01 nhà thầu nộp hồ sơ dự thầu thì xử lý như thế nào? a: mở thầu ngay để tiến hành đánh giá b: gia hạn thời điểm đóng thầu tối thiểu 10 ngày c: báo cáo người có thẩm quyền xem xét, quyết định d: phương án a và b đều đúng"
    },
    {
        "num": "91",
        "question": "Câu 91: Đối với gói thầu xây lắp, trường hợp công ty mẹ tham dự thầu và huy động công ty con tham gia thực hiện gói thầu thì việc đánh giá kinh nghiệm thực hiện hợp đồng tương tự được thực hiện như thế nào?",
        "options": {
            "A": "A: Đánh giá kinh nghiệm thực hiện hợp đồng tương tự của công ty mẹ, không đánh giá kinh nghiệm của công ty con",
            "B": "B: Đánh giá kinh nghiệm thực hiện hợp đồng tương tự căn cứ vào giá trị, khối lượng công việc do công ty mẹ, công ty con đảm nhiệm trong gói thầu",
            "C": "C: Đánh giá kinh nghiệm thực hiện hợp đồng tương tự của công ty con, không đánh giá kinh nghiệm của công ty mẹ, không phân biệt khối lượng công việc do công ty mẹ, công ty con đảm nhiệm trong gói thầu",
            "D": "D: Đánh giá theo tổng kinh nghiệm thực hiện hợp đồng tương tự của công ty mẹ và công ty con, không phân biệt khối lượng công việc do công ty mẹ, công ty con đảm nhiệm trong gói thầu"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 91: đối với gói thầu xây lắp, trường hợp công ty mẹ tham dự thầu và huy động công ty con tham gia thực hiện gói thầu thì việc đánh giá kinh nghiệm thực hiện hợp đồng tương tự được thực hiện như thế nào? a: đánh giá kinh nghiệm thực hiện hợp đồng tương tự của công ty mẹ, không đánh giá kinh nghiệm của công ty con b: đánh giá kinh nghiệm thực hiện hợp đồng tương tự căn cứ vào giá trị, khối lượng công việc do công ty mẹ, công ty con đảm nhiệm trong gói thầu c: đánh giá kinh nghiệm thực hiện hợp đồng tương tự của công ty con, không đánh giá kinh nghiệm của công ty mẹ, không phân biệt khối lượng công việc do công ty mẹ, công ty con đảm nhiệm trong gói thầu d: đánh giá theo tổng kinh nghiệm thực hiện hợp đồng tương tự của công ty mẹ và công ty con, không phân biệt khối lượng công việc do công ty mẹ, công ty con đảm nhiệm trong gói thầu"
    },
    {
        "num": "92",
        "question": "Câu 92: Kinh nghiệm thực hiện hợp đồng xây lắp tương tự gói thầu chỉ bao gồm 01 công trình độc lập được xét trên cơ sở nào sau đây?",
        "options": {
            "A": "A: Xét theo công trình nhà thầu đã hoàn thành toàn bộ hoặc hoàn thành phần lớn có cùng loại kết cấu, cấp công trình và đáp ứng quy mô theo yêu cầu của hồ sơ mời thầu",
            "B": "B: Chỉ xét theo công trình nhà thầu đã hoàn thành toàn bộ, đã được nghiệm thu, cùng loại công trình và đáp ứng quy mô theo yêu cầu của hồ sơ mời thầu",
            "C": "C: Xét theo các hạng mục công việc có tính chất tương tự nhà thầu đã hoàn thành phần lớn và đáp ứng quy mô theo yêu cầu của hồ sơ mời thầu",
            "D": "D: Tất cả phương án trên đều đúng"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 92: kinh nghiệm thực hiện hợp đồng xây lắp tương tự gói thầu chỉ bao gồm 01 công trình độc lập được xét trên cơ sở nào sau đây? a: xét theo công trình nhà thầu đã hoàn thành toàn bộ hoặc hoàn thành phần lớn có cùng loại kết cấu, cấp công trình và đáp ứng quy mô theo yêu cầu của hồ sơ mời thầu b: chỉ xét theo công trình nhà thầu đã hoàn thành toàn bộ, đã được nghiệm thu, cùng loại công trình và đáp ứng quy mô theo yêu cầu của hồ sơ mời thầu c: xét theo các hạng mục công việc có tính chất tương tự nhà thầu đã hoàn thành phần lớn và đáp ứng quy mô theo yêu cầu của hồ sơ mời thầu d: tất cả phương án trên đều đúng"
    },
    {
        "num": "93",
        "question": "Câu 93: Đối với gói thầu mua sắm hàng hóa tổ chức đấu thầu rộng rãi qua mạng, kinh nghiệm thực hiện hợp đồng cung cấp hàng hóa tương tự được xét trên cơ sở nào sau đây?",
        "options": {
            "A": "A: Hàng hóa phải cùng chủng loại với gói thầu đang xét",
            "B": "B: Hàng hóa thuộc cùng lĩnh vực tổng quát với hàng hóa của gói thầu",
            "C": "C: Hàng hóa có 4 số đầu tiên mã HS cùng với mã HS của hàng hóa thuộc gói thầu",
            "D": "D: Cả 2 phương án B và C đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 93: đối với gói thầu mua sắm hàng hóa tổ chức đấu thầu rộng rãi qua mạng, kinh nghiệm thực hiện hợp đồng cung cấp hàng hóa tương tự được xét trên cơ sở nào sau đây? a: hàng hóa phải cùng chủng loại với gói thầu đang xét b: hàng hóa thuộc cùng lĩnh vực tổng quát với hàng hóa của gói thầu c: hàng hóa có 4 số đầu tiên mã hs cùng với mã hs của hàng hóa thuộc gói thầu d: cả 2 phương án b và c đều đúng"
    },
    {
        "num": "94",
        "question": "Câu 94: Gói thầu dịch vụ phi tư vấn chia thành nhiều phần thì việc đánh giá về doanh thu đối với nhà thầu tham dự nhiều phần được thực hiện như thế nào?",
        "options": {
            "A": "A: Việc đánh giá về doanh thu căn cứ trên tổng giá trị doanh thu bình quân yêu cầu đối với các phần mà nhà thầu tham dự",
            "B": "B: Việc đánh giá về doanh thu căn cứ trên từng phần mà nhà thầu tham dự, nhà thầu không phải đáp ứng tổng doanh thu đối với các phần mà nhà thầu tham dự",
            "C": "C: Việc đánh giá về doanh thu căn cứ trên phần có giá trị lớn nhất trong tổng số các phần nhà thầu tham dự",
            "D": "D: Các phương án trên đều sai"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 94: gói thầu dịch vụ phi tư vấn chia thành nhiều phần thì việc đánh giá về doanh thu đối với nhà thầu tham dự nhiều phần được thực hiện như thế nào? a: việc đánh giá về doanh thu căn cứ trên tổng giá trị doanh thu bình quân yêu cầu đối với các phần mà nhà thầu tham dự b: việc đánh giá về doanh thu căn cứ trên từng phần mà nhà thầu tham dự, nhà thầu không phải đáp ứng tổng doanh thu đối với các phần mà nhà thầu tham dự c: việc đánh giá về doanh thu căn cứ trên phần có giá trị lớn nhất trong tổng số các phần nhà thầu tham dự d: các phương án trên đều sai"
    },
    {
        "num": "95",
        "question": "Câu 95: Gói thầu mua sắm hàng hóa chia thành nhiều phần thì việc đánh giá về quy mô hợp đồng tương tự đối với nhà thầu tham dự nhiều phần được thực hiện như thế nào?",
        "options": {
            "A": "A: Việc đánh giá về quy mô hợp đồng tương tự căn cứ trên tổng quy mô hợp đồng tương tự đối với các phần mà nhà thầu tham dự",
            "B": "B: Việc đánh giá về quy mô hợp đồng tương tự tương ứng với từng phần mà nhà thầu tham dự, nhà thầu không phải đáp ứng tổng quy mô hợp đồng tương tự đối với các phần mà nhà thầu tham dự",
            "C": "C: Việc đánh giá về quy mô hợp đồng tương tự căn cứ trên phần có giá trị nhỏ nhất trong tổng số các phần mà nhà thầu tham dự",
            "D": "D: Các phương án trên đều sai"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 95: gói thầu mua sắm hàng hóa chia thành nhiều phần thì việc đánh giá về quy mô hợp đồng tương tự đối với nhà thầu tham dự nhiều phần được thực hiện như thế nào? a: việc đánh giá về quy mô hợp đồng tương tự căn cứ trên tổng quy mô hợp đồng tương tự đối với các phần mà nhà thầu tham dự b: việc đánh giá về quy mô hợp đồng tương tự tương ứng với từng phần mà nhà thầu tham dự, nhà thầu không phải đáp ứng tổng quy mô hợp đồng tương tự đối với các phần mà nhà thầu tham dự c: việc đánh giá về quy mô hợp đồng tương tự căn cứ trên phần có giá trị nhỏ nhất trong tổng số các phần mà nhà thầu tham dự d: các phương án trên đều sai"
    },
    {
        "num": "96",
        "question": "Câu 96: Trường hợp E-HSMT của gói thầu mua sắm hàng hóa có yêu cầu về cam kết, hợp đồng nguyên tắc bảo hành, bảo trì, duy tu, bảo dưỡng mà E-HSDT của nhà thầu không đính kèm các tài liệu này thì Chủ đầu tư xử lý như thế nào?",
        "options": {
            "A": "A: Hồ sơ dự thầu của nhà thầu bị loại, không được xem xét, đánh giá",
            "B": "B: Chủ đầu tư yêu cầu nhà thầu làm rõ, bổ sung tài liệu trong một khoảng thời gian phù hợp nhưng không ít hơn 03 ngày làm việc để làm cơ sở đánh giá E-HSDT",
            "C": "C: Xin ý kiến người có thẩm quyền để xử lý tình huống trong đấu thầu trên cơ sở bảo đảm các mục tiêu của công tác đấu thầu",
            "D": "D: Tiếp tục đánh giá E-HSDT, trường hơp nhà thầu trúng thầu thì yêu cầu nhà thầu bổ sung, làm rõ tài liệu"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 96: trường hợp e-hsmt của gói thầu mua sắm hàng hóa có yêu cầu về cam kết, hợp đồng nguyên tắc bảo hành, bảo trì, duy tu, bảo dưỡng mà e-hsdt của nhà thầu không đính kèm các tài liệu này thì chủ đầu tư xử lý như thế nào? a: hồ sơ dự thầu của nhà thầu bị loại, không được xem xét, đánh giá b: chủ đầu tư yêu cầu nhà thầu làm rõ, bổ sung tài liệu trong một khoảng thời gian phù hợp nhưng không ít hơn 03 ngày làm việc để làm cơ sở đánh giá e-hsdt c: xin ý kiến người có thẩm quyền để xử lý tình huống trong đấu thầu trên cơ sở bảo đảm các mục tiêu của công tác đấu thầu d: tiếp tục đánh giá e-hsdt, trường hơp nhà thầu trúng thầu thì yêu cầu nhà thầu bổ sung, làm rõ tài liệu"
    },
    {
        "num": "97",
        "question": "Câu 97: Đối với gói thầu mua sắm hàng hóa áp dụng đấu thầu rộng rãi, trong hồ sơ dự thầu nhà thầu không đề xuất cụ thể ký mã hiệu, nhãn hiệu, xuất xứ, hãng sản xuất thì xử lý như thế nào?",
        "options": {
            "A": "A: Chủ đầu tư yêu cầu nhà thầu làm rõ các thông tin này để làm cơ sở đánh giá trên cơ sở không được thay đổi giá dự thầu",
            "B": "B: Tổ chuyên gia căn cứ theo cataloge, đề xuất kỹ thuật kèm theo để làm cơ sở đánh giá",
            "C": "C: Hồ sơ dự thầu của nhà thầu không được xem xét, đánh giá",
            "D": "D: Tiếp tục đánh giá hồ sơ dự thầu, trường hơp nhà thầu trúng thầu thì yêu cầu nhà thầu bổ sung, làm rõ các thông tin này"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 97: đối với gói thầu mua sắm hàng hóa áp dụng đấu thầu rộng rãi, trong hồ sơ dự thầu nhà thầu không đề xuất cụ thể ký mã hiệu, nhãn hiệu, xuất xứ, hãng sản xuất thì xử lý như thế nào? a: chủ đầu tư yêu cầu nhà thầu làm rõ các thông tin này để làm cơ sở đánh giá trên cơ sở không được thay đổi giá dự thầu b: tổ chuyên gia căn cứ theo cataloge, đề xuất kỹ thuật kèm theo để làm cơ sở đánh giá c: hồ sơ dự thầu của nhà thầu không được xem xét, đánh giá d: tiếp tục đánh giá hồ sơ dự thầu, trường hơp nhà thầu trúng thầu thì yêu cầu nhà thầu bổ sung, làm rõ các thông tin này"
    },
    {
        "num": "98",
        "question": "Câu 98: Hồ sơ mời thầu của gói thầu xây lắp có quy định cho phép sử dụng nhà thầu phụ, trường hợp nhà thầu đề xuất sử dụng thầu phụ thì việc đánh giá năng lực, kinh nghiệm của nhà thầu phụ được thực hiện như thế nào?",
        "options": {
            "A": "A: Đánh giá năng lực, kinh nghiệm của nhà thầu phụ căn cứ theo phần công việc nhà thầu phụ đảm nhận, nhà thầu tham dự thầu không phải đáp ứng về năng lực, kinh nghiệm đối với phần công việc mà nhà thầu phụ đảm nhận",
            "B": "B: Không đánh giá năng lực, kinh nghiệm của nhà thầu phụ, nhà thầu tham dự thầu vẫn phải đáp ứng về năng lực, kinh nghiệm đối với phần công việc mà nhà thầu phụ đảm nhận",
            "C": "C: Do chủ đầu tư quyết định đánh giá hoặc không đánh giá năng lực, kinh nghiệm nhà thầu phụ",
            "D": "D: Đánh giá năng lực, kinh nghiệm của nhà thầu phụ căn cứ theo phần công việc nhà thầu phụ đảm nhận, nhà thầu tham dự thầu cũng phải đáp ứng về năng lực, kinh nghiệm đối với phần công việc mà nhà thầu phụ đảm nhận"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 98: hồ sơ mời thầu của gói thầu xây lắp có quy định cho phép sử dụng nhà thầu phụ, trường hợp nhà thầu đề xuất sử dụng thầu phụ thì việc đánh giá năng lực, kinh nghiệm của nhà thầu phụ được thực hiện như thế nào? a: đánh giá năng lực, kinh nghiệm của nhà thầu phụ căn cứ theo phần công việc nhà thầu phụ đảm nhận, nhà thầu tham dự thầu không phải đáp ứng về năng lực, kinh nghiệm đối với phần công việc mà nhà thầu phụ đảm nhận b: không đánh giá năng lực, kinh nghiệm của nhà thầu phụ, nhà thầu tham dự thầu vẫn phải đáp ứng về năng lực, kinh nghiệm đối với phần công việc mà nhà thầu phụ đảm nhận c: do chủ đầu tư quyết định đánh giá hoặc không đánh giá năng lực, kinh nghiệm nhà thầu phụ d: đánh giá năng lực, kinh nghiệm của nhà thầu phụ căn cứ theo phần công việc nhà thầu phụ đảm nhận, nhà thầu tham dự thầu cũng phải đáp ứng về năng lực, kinh nghiệm đối với phần công việc mà nhà thầu phụ đảm nhận"
    },
    {
        "num": "99",
        "question": "Câu 99: Đối với đấu thầu qua mạng, trường hợp cần sửa đổi E-HSDT đã nộp trước thời điểm đóng thầu, nhà thầu phải thực hiện theo phương án nào sau đây trong trường hợp EHSMT của gói thầu này không phải sửa đổi?",
        "options": {
            "A": "A: Phải tiến hành rút toàn bộ E-HSDT đã nộp trước đó để sửa đổi cho phù hợp và tiến hành nộp lại E-HSDT mới",
            "B": "B: Không phải tiến hành rút toàn bộ E-HSDT đã nộp trước đó, chỉ cần sửa đổi cho phù hợp và tiến hành nộp lại E-HSDT mới",
            "C": "C: Sửa đổi cho phù hợp E-HSDT đã nộp mà không phải nộp lại E-HSDT mới",
            "D": "D: Nhà thầu không được sửa đổi E-HSDT đã nộp"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 99: đối với đấu thầu qua mạng, trường hợp cần sửa đổi e-hsdt đã nộp trước thời điểm đóng thầu, nhà thầu phải thực hiện theo phương án nào sau đây trong trường hợp ehsmt của gói thầu này không phải sửa đổi? a: phải tiến hành rút toàn bộ e-hsdt đã nộp trước đó để sửa đổi cho phù hợp và tiến hành nộp lại e-hsdt mới b: không phải tiến hành rút toàn bộ e-hsdt đã nộp trước đó, chỉ cần sửa đổi cho phù hợp và tiến hành nộp lại e-hsdt mới c: sửa đổi cho phù hợp e-hsdt đã nộp mà không phải nộp lại e-hsdt mới d: nhà thầu không được sửa đổi e-hsdt đã nộp"
    },
    {
        "num": "100",
        "question": "Câu 100: Đối với đấu thầu qua mạng, nhà thầu đã nộp E-HSDT nhưng sau đó E-HSMT của gói thầu này sửa đổi thì nhà thầu cần thực hiện theo phương án nào sau đây?",
        "options": {
            "A": "A: Phải tiến hành rút toàn bộ E-HSDT đã nộp trước đó để sửa đổi cho phù hợp và tiến hành nộp lại E-HSDT mới",
            "B": "B: Không phải tiến hành rút toàn bộ E-HSDT đã nộp trước đó, chỉ cần sửa đổi cho phù hợp và tiến hành nộp lại E-HSDT mới",
            "C": "C: Sửa đổi cho phù hợp E-HSDT đã nộp mà không phải nộp lại E-HSDT mới",
            "D": "D: Các phương án trên đều sai"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 100: đối với đấu thầu qua mạng, nhà thầu đã nộp e-hsdt nhưng sau đó e-hsmt của gói thầu này sửa đổi thì nhà thầu cần thực hiện theo phương án nào sau đây? a: phải tiến hành rút toàn bộ e-hsdt đã nộp trước đó để sửa đổi cho phù hợp và tiến hành nộp lại e-hsdt mới b: không phải tiến hành rút toàn bộ e-hsdt đã nộp trước đó, chỉ cần sửa đổi cho phù hợp và tiến hành nộp lại e-hsdt mới c: sửa đổi cho phù hợp e-hsdt đã nộp mà không phải nộp lại e-hsdt mới d: các phương án trên đều sai"
    },
    {
        "num": "101",
        "question": "Câu 101: Đối với đấu thầu qua mạng, trường hợp nhà thầu rút E-HSDT sau thời điểm đóng thầu và trong thời gian có hiệu lực của E-HSDT thì nhà thầu bị xử lý theo phương án nào sau đây?",
        "options": {
            "A": "A: Không được hoàn trả bảo đảm dự thầu",
            "B": "B: Bị đánh giá là không đảm bảo uy tín khi tham dự thầu",
            "C": "C: Không được tiếp tục đánh giá E-HSDT",
            "D": "D: Các phương án trên đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 101: đối với đấu thầu qua mạng, trường hợp nhà thầu rút e-hsdt sau thời điểm đóng thầu và trong thời gian có hiệu lực của e-hsdt thì nhà thầu bị xử lý theo phương án nào sau đây? a: không được hoàn trả bảo đảm dự thầu b: bị đánh giá là không đảm bảo uy tín khi tham dự thầu c: không được tiếp tục đánh giá e-hsdt d: các phương án trên đều đúng"
    },
    {
        "num": "102",
        "question": "Câu 102: Trường hợp nào sau đây, nhà thầu được đánh giá là không đáp ứng quy định về bảo đảm cạnh tranh khi tham dự thầu gói thầu tổ chức đấu thầu rộng rãi?",
        "options": {
            "A": "A: Đơn vị sự nghiệp công lập A thuộc Sở Tài chính tỉnh X tham gia gói thầu do Sở Tài chính tỉnh X là chủ đầu tư mà chức năng, nhiệm vụ của đơn vị sự nghiệp công lập A phù hợp với gói thầu",
            "B": "B: Đơn vị sự nghiệp công lập A tham gia gói thầu do Chi cục B là chủ đầu tư. Chức năng nhiệm vụ của đơn vị sự nghiệp công lập A phù hợp với tính chất gói thầu. Đơn vị sự nghiệp công lập A và Chi cục B lần lượt là đơn vị sự nghiệp công lập và đơn vị hành chính do Sở Tài Chính tỉnh X trực tiếp quản lý",
            "C": "C: Đơn vị sự nghiệp công lập A tham gia gói thầu do đơn vị sự nghiệp công lập B là chủ đầu tư và cả hai đơn vị đều là đơn vị sự nghiệp do Sở Tài chính tỉnh X trực tiếp quản lý",
            "D": "D: Doanh nghiệp C tham gia gói thầu có sử dụng vốn ngân sách nhà nước do đơn vị sự nghiệp công lập A là chủ đầu tư. Đơn vị sự nghiệp công lập A và Doanh nghiệp C đều là đơn vị do Sở X trực tiếp quản lý"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 102: trường hợp nào sau đây, nhà thầu được đánh giá là không đáp ứng quy định về bảo đảm cạnh tranh khi tham dự thầu gói thầu tổ chức đấu thầu rộng rãi? a: đơn vị sự nghiệp công lập a thuộc sở tài chính tỉnh x tham gia gói thầu do sở tài chính tỉnh x là chủ đầu tư mà chức năng, nhiệm vụ của đơn vị sự nghiệp công lập a phù hợp với gói thầu b: đơn vị sự nghiệp công lập a tham gia gói thầu do chi cục b là chủ đầu tư. chức năng nhiệm vụ của đơn vị sự nghiệp công lập a phù hợp với tính chất gói thầu. đơn vị sự nghiệp công lập a và chi cục b lần lượt là đơn vị sự nghiệp công lập và đơn vị hành chính do sở tài chính tỉnh x trực tiếp quản lý c: đơn vị sự nghiệp công lập a tham gia gói thầu do đơn vị sự nghiệp công lập b là chủ đầu tư và cả hai đơn vị đều là đơn vị sự nghiệp do sở tài chính tỉnh x trực tiếp quản lý d: doanh nghiệp c tham gia gói thầu có sử dụng vốn ngân sách nhà nước do đơn vị sự nghiệp công lập a là chủ đầu tư. đơn vị sự nghiệp công lập a và doanh nghiệp c đều là đơn vị do sở x trực tiếp quản lý"
    },
    {
        "num": "103",
        "question": "Câu 103: Nhà thầu có được tham dự thầu với tư cách nhà thầu liên danh trong trường hợp phạm vi công việc của gói thầu mua sắm hàng hóa chỉ gồm 01 hạng mục là hệ thống máy chủ không?",
        "options": {
            "A": "A: Được liên danh nếu nhà thầu phân chia công việc trong liên danh theo các công việc thuộc quá trình sản xuất hạng mục trong bảng giá dự thầu",
            "B": "B: Không được liên danh, nhà thầu chỉ được tham dự với tư cách độc lập do phạm vi công việc chỉ gồm 01 hạng mục",
            "C": "C: Được liên danh trong trường hợp 01 thành viên thực hiện toàn bộ hạng mục hệ thống máy chủ, thành viên còn lại thực hiện thu xếp tài chính cho gói thầu",
            "D": "D: Phương án A và C đều đúng"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 103: nhà thầu có được tham dự thầu với tư cách nhà thầu liên danh trong trường hợp phạm vi công việc của gói thầu mua sắm hàng hóa chỉ gồm 01 hạng mục là hệ thống máy chủ không? a: được liên danh nếu nhà thầu phân chia công việc trong liên danh theo các công việc thuộc quá trình sản xuất hạng mục trong bảng giá dự thầu b: không được liên danh, nhà thầu chỉ được tham dự với tư cách độc lập do phạm vi công việc chỉ gồm 01 hạng mục c: được liên danh trong trường hợp 01 thành viên thực hiện toàn bộ hạng mục hệ thống máy chủ, thành viên còn lại thực hiện thu xếp tài chính cho gói thầu d: phương án a và c đều đúng"
    },
    {
        "num": "104",
        "question": "Câu 104: Có 4 nhà thầu tham dự thầu gói thầu mua sắm hàng hóa áp dụng phương pháp giá thấp nhất, trong đó: - Nhà thầu A, B, D là doanh nghiệp nhỏ và vừa do phụ nữ làm chủ. - Nhà thầu A, B, C và D có giá dự thầu sau sửa lỗi, hiệu chỉnh sai lệch, trừ đi giá trị giảm giá lần lượt là: 95 tỷ đồng, 100 tỷ đồng, 100 tỷ đồng và 105 tỷ đồng. - Nhà thầu A, B, C và D chứng minh được hàng hóa mình tham dự có tỷ lệ chi phí sản xuất trong nước lần lượt là: 20%, 40%, 45% và 60%. Trong trường hợp tất cả nhà thầu đều đáp ứng về kỹ thuật thì nhà thầu nào được xét duyệt trúng thầu?",
        "options": {
            "A": "A: Nhà thầu A được xét duyệt trúng thầu",
            "B": "B: Nhà thầu B được xét duyệt trúng thầu",
            "C": "C: Nhà thầu C được xét duyệt trúng thầu",
            "D": "D: Nhà thầu D được xét duyệt trúng thầu"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 104: có 4 nhà thầu tham dự thầu gói thầu mua sắm hàng hóa áp dụng phương pháp giá thấp nhất, trong đó: - nhà thầu a, b, d là doanh nghiệp nhỏ và vừa do phụ nữ làm chủ. - nhà thầu a, b, c và d có giá dự thầu sau sửa lỗi, hiệu chỉnh sai lệch, trừ đi giá trị giảm giá lần lượt là: 95 tỷ đồng, 100 tỷ đồng, 100 tỷ đồng và 105 tỷ đồng. - nhà thầu a, b, c và d chứng minh được hàng hóa mình tham dự có tỷ lệ chi phí sản xuất trong nước lần lượt là: 20%, 40%, 45% và 60%. trong trường hợp tất cả nhà thầu đều đáp ứng về kỹ thuật thì nhà thầu nào được xét duyệt trúng thầu? a: nhà thầu a được xét duyệt trúng thầu b: nhà thầu b được xét duyệt trúng thầu c: nhà thầu c được xét duyệt trúng thầu d: nhà thầu d được xét duyệt trúng thầu"
    },
    {
        "num": "105",
        "question": "Câu 105: Trong lễ mở thầu đối với gói thầu đấu thầu quốc tế không qua mạng, chủ đầu tư xử lý như thế nào khi nhà thầu đề nghị bổ sung thư giảm giá do bị thất lạc trong quá trình nộp hồ sơ dự thầu theo đường bưu điện?",
        "options": {
            "A": "A: Chủ đầu tư chấp nhận do đây là lỗi vận chuyển theo bưu điện",
            "B": "B: Chủ đầu tư không chấp nhận vì thư giảm giá của nhà thầu nộp sau thời điểm đóng thầu",
            "C": "C: Chủ đầu tư tạm thời ghi nhận nội dung trong thư giảm giá của nhà thầu và trình Người có thẩm quyền quyết định",
            "D": "D: Chủ đầu tư coi là tình huống trong đấu thầu và xử lý trên cơ sở bảo đảm cạnh tranh, công bằng, minh bạch, hiệu quả kinh tế và trách nhiệm giải trình"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 105: trong lễ mở thầu đối với gói thầu đấu thầu quốc tế không qua mạng, chủ đầu tư xử lý như thế nào khi nhà thầu đề nghị bổ sung thư giảm giá do bị thất lạc trong quá trình nộp hồ sơ dự thầu theo đường bưu điện? a: chủ đầu tư chấp nhận do đây là lỗi vận chuyển theo bưu điện b: chủ đầu tư không chấp nhận vì thư giảm giá của nhà thầu nộp sau thời điểm đóng thầu c: chủ đầu tư tạm thời ghi nhận nội dung trong thư giảm giá của nhà thầu và trình người có thẩm quyền quyết định d: chủ đầu tư coi là tình huống trong đấu thầu và xử lý trên cơ sở bảo đảm cạnh tranh, công bằng, minh bạch, hiệu quả kinh tế và trách nhiệm giải trình"
    },
    {
        "num": "106",
        "question": "Câu 106: Nhận định nào sau đây là đúng ?",
        "options": {
            "A": "A: Gói thầu xây lắp, hàng hóa và dịch vụ phi tư vấn áp dụng hình thức chào hàng cạnh tranh và sử dụng phương pháp dựa trên kỹ thuật để đánh giá về tài chính và có giá đề nghị trúng thầu vượt giá gói thầu được phép thương thảo về chi phí",
            "B": "B: Gói thầu mua thuốc áp dụng phương thức một giai đoạn hai túi hồ sơ và sử dụng phương pháp kết hợp giữa kỹ thuật và giá được phép thương thảo về chi phí trong quá trình thương thảo hợp đồng",
            "C": "C: Gói thầu dịch vụ tư vấn áp dụng hình thức đấu thầu rộng rãi được phép thương thảo về chi phí trong quá trình thương thảo hợp đồng",
            "D": "D: Không được phép thương thảo về chi phí trong quá trình thương thảo hợp đồng đối với tất cả các gói thầu, trừ trường hợp nhà thầu tự nguyện giảm giá"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 106: nhận định nào sau đây là đúng ? a: gói thầu xây lắp, hàng hóa và dịch vụ phi tư vấn áp dụng hình thức chào hàng cạnh tranh và sử dụng phương pháp dựa trên kỹ thuật để đánh giá về tài chính và có giá đề nghị trúng thầu vượt giá gói thầu được phép thương thảo về chi phí b: gói thầu mua thuốc áp dụng phương thức một giai đoạn hai túi hồ sơ và sử dụng phương pháp kết hợp giữa kỹ thuật và giá được phép thương thảo về chi phí trong quá trình thương thảo hợp đồng c: gói thầu dịch vụ tư vấn áp dụng hình thức đấu thầu rộng rãi được phép thương thảo về chi phí trong quá trình thương thảo hợp đồng d: không được phép thương thảo về chi phí trong quá trình thương thảo hợp đồng đối với tất cả các gói thầu, trừ trường hợp nhà thầu tự nguyện giảm giá"
    },
    {
        "num": "107",
        "question": "Câu 107: Hợp đồng nào được phép sử dụng để chứng minh hợp đồng tương tự khi tham dự gói thầu cung cấp thuốc có sử dụng ngân sách nhà nước của Bệnh viện?",
        "options": {
            "A": "A: Hợp đồng thuốc đã cung cấp thuốc cho cơ sở khám chữa bệnh tư nhân",
            "B": "B: Hợp đồng thuốc đã cung cấp thuốc cho các cơ sở kinh doanh thuốc",
            "C": "C: Phương án A và B đều đúng",
            "D": "D: Phương án A và B đều sai"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 107: hợp đồng nào được phép sử dụng để chứng minh hợp đồng tương tự khi tham dự gói thầu cung cấp thuốc có sử dụng ngân sách nhà nước của bệnh viện? a: hợp đồng thuốc đã cung cấp thuốc cho cơ sở khám chữa bệnh tư nhân b: hợp đồng thuốc đã cung cấp thuốc cho các cơ sở kinh doanh thuốc c: phương án a và b đều đúng d: phương án a và b đều sai"
    },
    {
        "num": "108",
        "question": "Câu 108: Khi thương thảo hợp đồng đối với gói thầu tư vấn áp dụng đấu thầu rộng rãi qua mạng, trường hợp nào nhà thầu được phép thay đổi nhân sự đã đề xuất trong E-HSDT?",
        "options": {
            "A": "A: Không được thay đổi nhân sự đã đề xuất trong E-HSDT trong mọi trường hợp",
            "B": "B: Được thay đổi nhân sự đã đề xuất trong E-HSDT 01 lần trong trường hợp nhân sự không đáp ứng yêu cầu hoặc không chứng minh được khả năng huy động",
            "C": "C: Được thay đổi nhân sự đã đề xuất trong E-HSDT trong trường hợp do thời gian đánh giá E-HSDT kéo dài hơn so với dự kiến trong kế hoạch lựa chọn nhà thầu hoặc vì lý do bất khả kháng mà các vị trí nhân sự chủ chốt do nhà thầu đã đề xuất không thể tham gia thực hiện hợp đồng",
            "D": "D: Phương án B và C đều đúng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 108: khi thương thảo hợp đồng đối với gói thầu tư vấn áp dụng đấu thầu rộng rãi qua mạng, trường hợp nào nhà thầu được phép thay đổi nhân sự đã đề xuất trong e-hsdt? a: không được thay đổi nhân sự đã đề xuất trong e-hsdt trong mọi trường hợp b: được thay đổi nhân sự đã đề xuất trong e-hsdt 01 lần trong trường hợp nhân sự không đáp ứng yêu cầu hoặc không chứng minh được khả năng huy động c: được thay đổi nhân sự đã đề xuất trong e-hsdt trong trường hợp do thời gian đánh giá e-hsdt kéo dài hơn so với dự kiến trong kế hoạch lựa chọn nhà thầu hoặc vì lý do bất khả kháng mà các vị trí nhân sự chủ chốt do nhà thầu đã đề xuất không thể tham gia thực hiện hợp đồng d: phương án b và c đều đúng"
    },
    {
        "num": "109",
        "question": "Câu 109: Đối với gói thầu xây lắp, áp dụng đấu thầu rộng rãi qua mạng, trường hợp hợp đồng tương tự mà nhà thầu cung cấp trong EHSDT không đáp ứng theo yêu cầu của EHSMT, chủ đầu tư xử lý như thế nào?",
        "options": {
            "A": "A: Đánh giá nhà thầu không đáp ứng về năng lực, kinh nghiệm. Nhà thầu không được bổ sung, thay thế hợp đồng tương tự khác",
            "B": "B: Yêu cầu nhà thầu bổ sung, thay thế hợp đồng tương tự khác (được cập nhật từ hồ sơ năng lực của nhà thầu trên Hệ thống). Trường hợp nhà thầu không có hợp đồng đáp ứng yêu cầu của EHSMT thì nhà thầu bị loại",
            "C": "C: Tiếp tục đánh giá E-HSDT của nhà thầu, trường hợp nhà thầu xếp thứ nhất, cho phép nhà thầu bổ sung, thay thế hợp đồng tương tự khác.",
            "D": "D: Đồng thời với việc yêu cầu nhà thầu bổ sung hợp đồng thay thế khác thì chủ đầu tư xem xét, điều chỉnh lại yêu cầu về hợp đồng tương tự trong hồ sơ mời thầu"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 109: đối với gói thầu xây lắp, áp dụng đấu thầu rộng rãi qua mạng, trường hợp hợp đồng tương tự mà nhà thầu cung cấp trong ehsdt không đáp ứng theo yêu cầu của ehsmt, chủ đầu tư xử lý như thế nào? a: đánh giá nhà thầu không đáp ứng về năng lực, kinh nghiệm. nhà thầu không được bổ sung, thay thế hợp đồng tương tự khác b: yêu cầu nhà thầu bổ sung, thay thế hợp đồng tương tự khác (được cập nhật từ hồ sơ năng lực của nhà thầu trên hệ thống). trường hợp nhà thầu không có hợp đồng đáp ứng yêu cầu của ehsmt thì nhà thầu bị loại c: tiếp tục đánh giá e-hsdt của nhà thầu, trường hợp nhà thầu xếp thứ nhất, cho phép nhà thầu bổ sung, thay thế hợp đồng tương tự khác. d: đồng thời với việc yêu cầu nhà thầu bổ sung hợp đồng thay thế khác thì chủ đầu tư xem xét, điều chỉnh lại yêu cầu về hợp đồng tương tự trong hồ sơ mời thầu"
    },
    {
        "num": "110",
        "question": "Câu 110: Đối với với gói thầu hàng hóa áp dụng đấu thầu rộng rãi không qua mạng, trường hợp nào sau đây thư bảo lãnh hoặc giấy chứng nhận bảo hiểm bảo lãnh dự thầu bị đánh giá là không hợp lệ?",
        "options": {
            "A": "A: Thời gian có hiệu lực dài hơn so với yêu cầu của hồ sơ mời thầu",
            "B": "B: Có giá trị cao hơn so với yêu cầu của hồ sơ mời thầu",
            "C": "C: Ký trước khi phát hành hồ sơ mời thầu",
            "D": "D: Tất cả phương án trên đều đúng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 110: đối với với gói thầu hàng hóa áp dụng đấu thầu rộng rãi không qua mạng, trường hợp nào sau đây thư bảo lãnh hoặc giấy chứng nhận bảo hiểm bảo lãnh dự thầu bị đánh giá là không hợp lệ? a: thời gian có hiệu lực dài hơn so với yêu cầu của hồ sơ mời thầu b: có giá trị cao hơn so với yêu cầu của hồ sơ mời thầu c: ký trước khi phát hành hồ sơ mời thầu d: tất cả phương án trên đều đúng"
    },
    {
        "num": "111",
        "question": "Câu 111: Gói thầu xây lắp tổ chức đấu thầu qua mạng có thời điểm đóng thầu là ngày 20/3/2025, năm tài chính của nhà thầu là 01/01 – 31/12, nhà thầu là công ty cổ phần được thành lập vào năm 2018 và E-HSMT yêu cầu nhà thầu nộp báo cáo tài chính của 03 năm gần nhất thì nhà thầu phải nộp báo cáo tài chính của các năm nào sau đây?",
        "options": {
            "A": "A: 2020, 2021, 2022",
            "B": "B: 2021, 2022, 2023",
            "C": "C: 2021, 2022, 2024",
            "D": "D: 2019, 2020, 2021"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 111: gói thầu xây lắp tổ chức đấu thầu qua mạng có thời điểm đóng thầu là ngày 20/3/2025, năm tài chính của nhà thầu là 01/01 – 31/12, nhà thầu là công ty cổ phần được thành lập vào năm 2018 và e-hsmt yêu cầu nhà thầu nộp báo cáo tài chính của 03 năm gần nhất thì nhà thầu phải nộp báo cáo tài chính của các năm nào sau đây? a: 2020, 2021, 2022 b: 2021, 2022, 2023 c: 2021, 2022, 2024 d: 2019, 2020, 2021"
    },
    {
        "num": "112",
        "question": "Câu 112: Đối với công trình đang xét là công trình xây dựng có loại kết cấu dạng nhà cấp II với giá trị công trình là 60 tỷ đồng, E-HSMT có yêu cầu về kinh nghiệm thực hiện hợp đồng xây lắp tương tự, trường hợp nào sau đây được đánh giá là một công trình xây lắp tương tự?",
        "options": {
            "A": "A: Nhà thầu có 2 công trình xây dựng có loại kết cấu dạng nhà cấp III với giá trị đã hoàn thành toàn bộ lần lượt là 30 tỷ đồng, 50 tỷ đồng",
            "B": "B: Nhà thầu có 2 công trình xây dựng có loại kết cấu dạng nhà cấp III với giá trị đã hoàn thành toàn bộ lần lượt là 30 tỷ đồng, 20 tỷ đồng",
            "C": "C: Nhà thầu có 3 công trình xây dựng có loại kết cấu dạng nhà cấp III với giá trị đã hoàn thành toàn bộ lần lượt là 30 tỷ đồng, 20 tỷ đồng, 10 tỷ đồng",
            "D": "D: Nhà thầu có 1 công trình xây dựng có loại kết cấu dạng nhà cấp III với giá trị đã hoàn thành toàn bộ là 60 tỷ đồng"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 112: đối với công trình đang xét là công trình xây dựng có loại kết cấu dạng nhà cấp ii với giá trị công trình là 60 tỷ đồng, e-hsmt có yêu cầu về kinh nghiệm thực hiện hợp đồng xây lắp tương tự, trường hợp nào sau đây được đánh giá là một công trình xây lắp tương tự? a: nhà thầu có 2 công trình xây dựng có loại kết cấu dạng nhà cấp iii với giá trị đã hoàn thành toàn bộ lần lượt là 30 tỷ đồng, 50 tỷ đồng b: nhà thầu có 2 công trình xây dựng có loại kết cấu dạng nhà cấp iii với giá trị đã hoàn thành toàn bộ lần lượt là 30 tỷ đồng, 20 tỷ đồng c: nhà thầu có 3 công trình xây dựng có loại kết cấu dạng nhà cấp iii với giá trị đã hoàn thành toàn bộ lần lượt là 30 tỷ đồng, 20 tỷ đồng, 10 tỷ đồng d: nhà thầu có 1 công trình xây dựng có loại kết cấu dạng nhà cấp iii với giá trị đã hoàn thành toàn bộ là 60 tỷ đồng"
    },
    {
        "num": "113",
        "question": "Câu 113: Gói thầu cung cấp dịch vụ vệ sinh tòa nhà do Sở Tài chính tỉnh X làm chủ đầu tư có giá gói thầu 01 tỷ đồng, thời gian thực hiện là 12 tháng, hợp đồng tương tự yêu cầu 30% giá gói thầu. Trường hợp nào sau đây nhà thầu được coi là đáp ứng về giá trị của hợp đồng tương tự?",
        "options": {
            "A": "A: Nhà thầu cung cấp hợp đồng A (chưa hoàn thành, chưa được thanh lý) có giá trị công việc dịch vụ vệ sinh tòa nhà (đã được nghiệm thu) là 100 triệu đồng; hợp đồng B (chưa hoàn thành, chưa được thanh lý) có giá trị công việc dịch vụ vệ sinh tòa nhà (đã được nghiệm thu) là 250 triệu đồng",
            "B": "B: Nhà thầu cung cấp hợp đồng A (đã nghiệm thu, đã được thanh lý) có giá trị công việc dịch vụ vệ sinh tòa nhà là 300 triệu đồng",
            "C": "C: Nhà thầu cung cấp hợp đồng A (chưa hoàn thành, chưa được thanh lý) có giá trị công việc dịch vụ vệ sinh tòa nhà (chưa được nghiệm thu) là 100 triệu đồng; hợp đồng B (chưa hoàn thành, chưa được thanh lý) có giá trị công việc dịch vụ vệ sinh tòa nhà (đã được nghiệm thu) là 400 triệu đồng",
            "D": "D: Tất cả đáp án trên đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 113: gói thầu cung cấp dịch vụ vệ sinh tòa nhà do sở tài chính tỉnh x làm chủ đầu tư có giá gói thầu 01 tỷ đồng, thời gian thực hiện là 12 tháng, hợp đồng tương tự yêu cầu 30% giá gói thầu. trường hợp nào sau đây nhà thầu được coi là đáp ứng về giá trị của hợp đồng tương tự? a: nhà thầu cung cấp hợp đồng a (chưa hoàn thành, chưa được thanh lý) có giá trị công việc dịch vụ vệ sinh tòa nhà (đã được nghiệm thu) là 100 triệu đồng; hợp đồng b (chưa hoàn thành, chưa được thanh lý) có giá trị công việc dịch vụ vệ sinh tòa nhà (đã được nghiệm thu) là 250 triệu đồng b: nhà thầu cung cấp hợp đồng a (đã nghiệm thu, đã được thanh lý) có giá trị công việc dịch vụ vệ sinh tòa nhà là 300 triệu đồng c: nhà thầu cung cấp hợp đồng a (chưa hoàn thành, chưa được thanh lý) có giá trị công việc dịch vụ vệ sinh tòa nhà (chưa được nghiệm thu) là 100 triệu đồng; hợp đồng b (chưa hoàn thành, chưa được thanh lý) có giá trị công việc dịch vụ vệ sinh tòa nhà (đã được nghiệm thu) là 400 triệu đồng d: tất cả đáp án trên đều đúng"
    },
    {
        "num": "114",
        "question": "Câu 114: Gói thầu mua sắm trang thiết bị do Sở Tư pháp tỉnh X làm chủ đầu tư có giá gói thầu 03 tỷ đồng, thời gian thực hiện là 12 tháng, trong đó có 02 hạng mục: máy điều hòa (mã HS 8415) giá dự toán 01 tỷ đồng, máy tính xách tay (mã HS 8507) giá dự toán 02 tỷ đồng, hợp đồng tương tự yêu cầu 50% giá gói thầu. Trường hợp nào sau đây nhà thầu được coi là không đáp ứng về giá trị của hợp đồng tương tự?",
        "options": {
            "A": "A: Nhà thầu cung cấp 02 hợp đồng, trong đó: 01 hợp đồng đã thực hiện việc cung cấp mã hàng hóa 8415 với giá trị 400 triệu đồng, 01 hợp đồng đã thực hiện việc cung cấp mã hàng hóa 8415 với giá trị 100 triệu đồng và mã hàng hóa 8507 với giá trị 01 tỷ đồng",
            "B": "B: Nhà thầu cung cấp 01 hợp đồng có đầy đủ các mã hàng hóa 8415 và 8507 và tổng giá trị của mã hàng hóa 8415, 8507 trong hợp đồng đã hoàn thành với giá trị 1,6 tỷ đồng",
            "C": "C: Nhà thầu cung cấp 02 hợp đồng, trong đó: 01 hợp đồng đã thực hiện việc cung cấp mã hàng hóa 8415 với giá trị 600 triệu đồng và 01 hợp đồng đã thực hiện việc cung cấp mã hàng hóa 8507 với giá trị 01 tỷ đồng",
            "D": "D: Phương án A và B đều không đáp ứng về giá trị hợp đồng tương tự"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 114: gói thầu mua sắm trang thiết bị do sở tư pháp tỉnh x làm chủ đầu tư có giá gói thầu 03 tỷ đồng, thời gian thực hiện là 12 tháng, trong đó có 02 hạng mục: máy điều hòa (mã hs 8415) giá dự toán 01 tỷ đồng, máy tính xách tay (mã hs 8507) giá dự toán 02 tỷ đồng, hợp đồng tương tự yêu cầu 50% giá gói thầu. trường hợp nào sau đây nhà thầu được coi là không đáp ứng về giá trị của hợp đồng tương tự? a: nhà thầu cung cấp 02 hợp đồng, trong đó: 01 hợp đồng đã thực hiện việc cung cấp mã hàng hóa 8415 với giá trị 400 triệu đồng, 01 hợp đồng đã thực hiện việc cung cấp mã hàng hóa 8415 với giá trị 100 triệu đồng và mã hàng hóa 8507 với giá trị 01 tỷ đồng b: nhà thầu cung cấp 01 hợp đồng có đầy đủ các mã hàng hóa 8415 và 8507 và tổng giá trị của mã hàng hóa 8415, 8507 trong hợp đồng đã hoàn thành với giá trị 1,6 tỷ đồng c: nhà thầu cung cấp 02 hợp đồng, trong đó: 01 hợp đồng đã thực hiện việc cung cấp mã hàng hóa 8415 với giá trị 600 triệu đồng và 01 hợp đồng đã thực hiện việc cung cấp mã hàng hóa 8507 với giá trị 01 tỷ đồng d: phương án a và b đều không đáp ứng về giá trị hợp đồng tương tự"
    },
    {
        "num": "115",
        "question": "Câu 115: Gói thầu cung cấp dịch vụ giặt là thực hiện đấu thầu qua mạng, E-HSMT có quy định cho phép sử dụng nhà thầu phụ tối đa 20% trên giá dự thầu của nhà thầu. Nhà thầu liên danh A-B, trong đó nhà thầu Công ty A đảm nhận 30% giá trị công việc, Công ty B đảm nhận 70% giá trị công việc. Việc sử dụng nhà thầu phụ đối với từng thành viên liên danh được thực hiện như thế nào?",
        "options": {
            "A": "A: Công ty A được sử dụng nhà thầu phụ tối đa 20% trên 30% giá trị công việc mà công ty A đảm nhận, Công ty B được sử dụng nhà thầu phụ tối đa 20% trên 70% giá trị công việc mà công ty B đảm nhận",
            "B": "B: Công ty A được sử dụng nhà thầu phụ tối đa 20% trên tổng giá trị (100%) công việc và Công ty B được sử dụng nhà thầu phụ tối đa 20% trên tổng giá trị (100%) công việc mà Công ty A và Công ty B đảm nhận",
            "C": "C: Thực hiện theo thỏa thuận giữa Công ty A và Công ty B, Công ty A hoặc Công ty B được sử dụng nhà thầu phụ tối đa 20% trên tổng giá trị (100%) công việc nhưng phải bảo đảm tổng khối lượng công việc của nhà thầu phụ của liên danh A-B tối đa 20% trên tổng giá trị (100%) công việc mà Công ty A và Công ty B đảm nhận",
            "D": "D: Tất cả đáp án trên đều đúng"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 115: gói thầu cung cấp dịch vụ giặt là thực hiện đấu thầu qua mạng, e-hsmt có quy định cho phép sử dụng nhà thầu phụ tối đa 20% trên giá dự thầu của nhà thầu. nhà thầu liên danh a-b, trong đó nhà thầu công ty a đảm nhận 30% giá trị công việc, công ty b đảm nhận 70% giá trị công việc. việc sử dụng nhà thầu phụ đối với từng thành viên liên danh được thực hiện như thế nào? a: công ty a được sử dụng nhà thầu phụ tối đa 20% trên 30% giá trị công việc mà công ty a đảm nhận, công ty b được sử dụng nhà thầu phụ tối đa 20% trên 70% giá trị công việc mà công ty b đảm nhận b: công ty a được sử dụng nhà thầu phụ tối đa 20% trên tổng giá trị (100%) công việc và công ty b được sử dụng nhà thầu phụ tối đa 20% trên tổng giá trị (100%) công việc mà công ty a và công ty b đảm nhận c: thực hiện theo thỏa thuận giữa công ty a và công ty b, công ty a hoặc công ty b được sử dụng nhà thầu phụ tối đa 20% trên tổng giá trị (100%) công việc nhưng phải bảo đảm tổng khối lượng công việc của nhà thầu phụ của liên danh a-b tối đa 20% trên tổng giá trị (100%) công việc mà công ty a và công ty b đảm nhận d: tất cả đáp án trên đều đúng"
    },
    {
        "num": "116",
        "question": "Câu 116: Nhà thầu liên danh A-B tham dự thầu và nộp bảo đảm dự thầu riêng rẽ, trong quá trình đánh giá hồ sơ dự thầu tổ chuyên gia có bằng chứng cho thấy nhà thầu A có hành vi gian lận, thuộc hành vi bị cấm trong đấu thầu, trong trường hợp này bảo đảm dự thầu của nhà thầu liên danh xử lý như thế nào?",
        "options": {
            "A": "A: Không hoàn trả bảo đảm dự thầu của cả nhà thầu liên danh A-B",
            "B": "B: Không hoàn trả bảo đảm dự thầu của nhà thầu A",
            "C": "C: Không hoàn trả bảo đảm dự thầu của nhà thầu B",
            "D": "D: Nhà thầu A và nhà thầu B vẫn được hoàn trả bảo đảm dự thầu"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 116: nhà thầu liên danh a-b tham dự thầu và nộp bảo đảm dự thầu riêng rẽ, trong quá trình đánh giá hồ sơ dự thầu tổ chuyên gia có bằng chứng cho thấy nhà thầu a có hành vi gian lận, thuộc hành vi bị cấm trong đấu thầu, trong trường hợp này bảo đảm dự thầu của nhà thầu liên danh xử lý như thế nào? a: không hoàn trả bảo đảm dự thầu của cả nhà thầu liên danh a-b b: không hoàn trả bảo đảm dự thầu của nhà thầu a c: không hoàn trả bảo đảm dự thầu của nhà thầu b d: nhà thầu a và nhà thầu b vẫn được hoàn trả bảo đảm dự thầu"
    },
    {
        "num": "117",
        "question": "Câu 117: Gói thầu đang xét là gói thầu giặt cho bệnh viện công lập (có tính chất công việc lặp lại theo chu kỳ qua các năm), có thời gian thực hiện gói thầu trong 3 năm với giá gói thầu là 12 tỷ đồng. Nhà thầu nào được xác định đáp ứng yêu cầu về giá trị hợp đồng tương tự khi tham dự gói thầu này?",
        "options": {
            "A": "A: Nhà thầu A có 01 hợp đồng giặt là X cho bệnh viện công lập có thời gian thực hiện gói thầu là 48 tháng (đang trong quá trình thực hiện, chưa hoàn thành, chưa được thanh lý), nhưng tính đến thời điểm tham dự thầu, nhà thầu A đã thực hiện được 24 tháng, trong đó giá trị công việc đã được nghiệm thu 12 tháng đầu là 1,2 tỷ đồng;",
            "B": "B: Nhà thầu B cung cấp 02 hợp đồng, trong đó có hợp đồng giặt X cho khách sạn tư nhân, thời gian thực hiện hợp đồng trong 06 tháng với giá trị là 300 triệu đồng; Hợp đồng giặt là Y cho bệnh viện công lập, thời gian thực hiện hợp đồng trong 24 tháng với giá trị là 3 tỷ đồng, trong đó giá trị công việc đã được nghiệm thu 12 tháng đầu là 1 tỷ đồng.",
            "C": "C: Nhà thầu A và B đều đáp ứng",
            "D": "D: Nhà thầu A và B đều không đáp ứng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 117: gói thầu đang xét là gói thầu giặt cho bệnh viện công lập (có tính chất công việc lặp lại theo chu kỳ qua các năm), có thời gian thực hiện gói thầu trong 3 năm với giá gói thầu là 12 tỷ đồng. nhà thầu nào được xác định đáp ứng yêu cầu về giá trị hợp đồng tương tự khi tham dự gói thầu này? a: nhà thầu a có 01 hợp đồng giặt là x cho bệnh viện công lập có thời gian thực hiện gói thầu là 48 tháng (đang trong quá trình thực hiện, chưa hoàn thành, chưa được thanh lý), nhưng tính đến thời điểm tham dự thầu, nhà thầu a đã thực hiện được 24 tháng, trong đó giá trị công việc đã được nghiệm thu 12 tháng đầu là 1,2 tỷ đồng; b: nhà thầu b cung cấp 02 hợp đồng, trong đó có hợp đồng giặt x cho khách sạn tư nhân, thời gian thực hiện hợp đồng trong 06 tháng với giá trị là 300 triệu đồng; hợp đồng giặt là y cho bệnh viện công lập, thời gian thực hiện hợp đồng trong 24 tháng với giá trị là 3 tỷ đồng, trong đó giá trị công việc đã được nghiệm thu 12 tháng đầu là 1 tỷ đồng. c: nhà thầu a và b đều đáp ứng d: nhà thầu a và b đều không đáp ứng"
    },
    {
        "num": "118",
        "question": "Câu 118: Trường hợp E-HSMT gói thầu xây lắp yêu cầu về cam kết cung cấp tín dụng, nhà thầu được chứng minh bằng cách nào?",
        "options": {
            "A": "A: Bằng số dư tài khoản hoặc tiền gửi tiết kiệm từ ngân hàng",
            "B": "B: Bằng cam kết cung cấp tín dụng của ngân hàng",
            "C": "C: Bằng xác nhận số dư hạn mức tín dụng khả dụng từ ngân hàng",
            "D": "D: Tất cả các phương án trên đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 118: trường hợp e-hsmt gói thầu xây lắp yêu cầu về cam kết cung cấp tín dụng, nhà thầu được chứng minh bằng cách nào? a: bằng số dư tài khoản hoặc tiền gửi tiết kiệm từ ngân hàng b: bằng cam kết cung cấp tín dụng của ngân hàng c: bằng xác nhận số dư hạn mức tín dụng khả dụng từ ngân hàng d: tất cả các phương án trên đều đúng"
    },
    {
        "num": "119",
        "question": "Câu 119: Hợp đồng theo tỷ lệ phần trăm có thể được áp dụng đối với gói thầu nào sau đây?",
        "options": {
            "A": "A: Mua sắm thiết bị y tế",
            "B": "B: Xây dựng công trình",
            "C": "C: Bảo hiểm công trình mà giá trị hợp đồng được xác định chính xác trên cơ sở giá trị công trình thực tế được nghiệm thu",
            "D": "D: Tư vấn giám sát"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 119: hợp đồng theo tỷ lệ phần trăm có thể được áp dụng đối với gói thầu nào sau đây? a: mua sắm thiết bị y tế b: xây dựng công trình c: bảo hiểm công trình mà giá trị hợp đồng được xác định chính xác trên cơ sở giá trị công trình thực tế được nghiệm thu d: tư vấn giám sát"
    },
    {
        "num": "120",
        "question": "Câu 120: Cơ sở để thanh toán hợp đồng cho nhà thầu là gì?",
        "options": {
            "A": "A: Giá hợp đồng và các điều khoản cụ thể về thanh toán được ghi trong hợp đồng",
            "B": "B: Dự toán gói thầu và các điều khoản cụ thể về thanh toán được ghi trong hợp đồng",
            "C": "C: Dự toán gói thầu",
            "D": "D: Phương án A và C đều sai"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 120: cơ sở để thanh toán hợp đồng cho nhà thầu là gì? a: giá hợp đồng và các điều khoản cụ thể về thanh toán được ghi trong hợp đồng b: dự toán gói thầu và các điều khoản cụ thể về thanh toán được ghi trong hợp đồng c: dự toán gói thầu d: phương án a và c đều sai"
    },
    {
        "num": "121",
        "question": "Câu 121: Nhà thầu không được hoàn trả bảo đảm thực hiện hợp đồng trong trường hợp nào?",
        "options": {
            "A": "A: Từ chối thực hiện hợp đồng khi hợp đồng đã có hiệu lực",
            "B": "B: Thực hiện hợp đồng chậm tiến độ nhưng vẫn hoàn thành hợp đồng",
            "C": "C: Nhà thầu đề nghị điều chỉnh tiến độ do bất khả kháng",
            "D": "D: Nhà thầu đề xuất thay đổi nhà thầu phụ"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 121: nhà thầu không được hoàn trả bảo đảm thực hiện hợp đồng trong trường hợp nào? a: từ chối thực hiện hợp đồng khi hợp đồng đã có hiệu lực b: thực hiện hợp đồng chậm tiến độ nhưng vẫn hoàn thành hợp đồng c: nhà thầu đề nghị điều chỉnh tiến độ do bất khả kháng d: nhà thầu đề xuất thay đổi nhà thầu phụ"
    },
    {
        "num": "122",
        "question": "Câu 122: Trường hợp nào sau đây phải áp dụng bảo đảm thực hiện hợp đồng?",
        "options": {
            "A": "A: Nhà thầu cung dịch vụ phi tư vấn",
            "B": "B: Nhà thầu thực hiện gói thầu có giá gói thầu thuộc hạn mức chỉ định thầu",
            "C": "C: Nhà thầu cung cấp dịch vụ tư vấn",
            "D": "D: Nhà thầu được lựa chọn theo hình thức tự thực hiện"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 122: trường hợp nào sau đây phải áp dụng bảo đảm thực hiện hợp đồng? a: nhà thầu cung dịch vụ phi tư vấn b: nhà thầu thực hiện gói thầu có giá gói thầu thuộc hạn mức chỉ định thầu c: nhà thầu cung cấp dịch vụ tư vấn d: nhà thầu được lựa chọn theo hình thức tự thực hiện"
    },
    {
        "num": "123",
        "question": "Câu 123: Hồ sơ hợp đồng bao gồm các tài liệu nào sau đây?",
        "options": {
            "A": "A: Văn bản hợp đồng",
            "B": "B: Phụ lục hợp đồng gồm danh mục chi tiết về phạm vi công việc, biểu giá, tiến độ thực hiện (nếu có)",
            "C": "C: Quyết định phê duyệt kết quả lựa chọn nhà thầu",
            "D": "D: Tất cả các phương án trên."
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 123: hồ sơ hợp đồng bao gồm các tài liệu nào sau đây? a: văn bản hợp đồng b: phụ lục hợp đồng gồm danh mục chi tiết về phạm vi công việc, biểu giá, tiến độ thực hiện (nếu có) c: quyết định phê duyệt kết quả lựa chọn nhà thầu d: tất cả các phương án trên."
    },
    {
        "num": "124",
        "question": "Câu 124: Đối với đấu thầu không qua mạng, quy định về việc công khai biên bản mở thầu trên Hệ thống mạng đấu thầu quốc gia nào sau đây là đúng?",
        "options": {
            "A": "A: Được đăng tải trên Hệ thống mạng đấu thầu quốc gia trong thời hạn 24 giờ kể từ thời điểm mở thầu",
            "B": "B: Được đăng tải trên Hệ thống mạng đấu thầu quốc gia trong thời hạn 02 giờ kể từ thời điểm mở thầu",
            "C": "C: Được đăng tải trên Hệ thống mạng đấu thầu quốc gia trong thời hạn 04 giờ kể từ thời điểm mở thầu",
            "D": "D: Được đăng tải trên Hệ thống mạng đấu thầu quốc gia trong thời hạn 03 ngày làm việc kể từ thời điểm mở thầu"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 124: đối với đấu thầu không qua mạng, quy định về việc công khai biên bản mở thầu trên hệ thống mạng đấu thầu quốc gia nào sau đây là đúng? a: được đăng tải trên hệ thống mạng đấu thầu quốc gia trong thời hạn 24 giờ kể từ thời điểm mở thầu b: được đăng tải trên hệ thống mạng đấu thầu quốc gia trong thời hạn 02 giờ kể từ thời điểm mở thầu c: được đăng tải trên hệ thống mạng đấu thầu quốc gia trong thời hạn 04 giờ kể từ thời điểm mở thầu d: được đăng tải trên hệ thống mạng đấu thầu quốc gia trong thời hạn 03 ngày làm việc kể từ thời điểm mở thầu"
    },
    {
        "num": "125",
        "question": "Câu 125: Chủ đầu tư A và nhà thầu B đã ký kết hợp đồng cung cấp 11000 đơn vị hàng hóa, loại hợp đồng theo đơn giá cố định. Trong quá trình thực hiện hợp đồng, nhu cầu sử dụng thực tế mà nhà thầu phải cung cấp cho chủ đầu tư chỉ là 10500 đơn vị hàng hóa. Hãy lựa chọn phương án đúng về sửa đổi hợp đồng trong trường hợp này?",
        "options": {
            "A": "A: Chủ đầu tư A và nhà thầu B bắt buộc phải thực hiện thủ tục sửa đổi hợp đồng, phải ký kết văn bản sửa đổi hợp đồng",
            "B": "B: Chủ đầu tư A và nhà thầu B không cần thực hiện thủ tục sửa đổi hợp đồng, không phải ký kết văn bản sửa đổi hợp đồng",
            "C": "C: Chủ đầu tư A và nhà thầu B bắt buộc phải thực hiện thủ tục ký phụ lục hợp đồng để điều chỉnh khối lượng",
            "D": "D: Phương án A và C đều đúng"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 125: chủ đầu tư a và nhà thầu b đã ký kết hợp đồng cung cấp 11000 đơn vị hàng hóa, loại hợp đồng theo đơn giá cố định. trong quá trình thực hiện hợp đồng, nhu cầu sử dụng thực tế mà nhà thầu phải cung cấp cho chủ đầu tư chỉ là 10500 đơn vị hàng hóa. hãy lựa chọn phương án đúng về sửa đổi hợp đồng trong trường hợp này? a: chủ đầu tư a và nhà thầu b bắt buộc phải thực hiện thủ tục sửa đổi hợp đồng, phải ký kết văn bản sửa đổi hợp đồng b: chủ đầu tư a và nhà thầu b không cần thực hiện thủ tục sửa đổi hợp đồng, không phải ký kết văn bản sửa đổi hợp đồng c: chủ đầu tư a và nhà thầu b bắt buộc phải thực hiện thủ tục ký phụ lục hợp đồng để điều chỉnh khối lượng d: phương án a và c đều đúng"
    },
    {
        "num": "126",
        "question": "Câu 126: Trường hợp nào sau đây các bên không phải thỏa thuận trong hợp đồng về quy trình, thủ tục sửa đổi hợp đồng?",
        "options": {
            "A": "A: Khi có sự thay đổi về chính sách, pháp luật làm ảnh hưởng trực tiếp đến việc thực hiện hợp đồng",
            "B": "B: Khi có sự kiện bất khả kháng",
            "C": "C: Khi thay đổi phương thức vận chuyển, địa điểm giao hàng, dịch vụ liên quan đối với gói thầu mua sắm hàng hóa",
            "D": "D: Tăng, giảm thời gian đối với hợp đồng theo thời gian; tăng, giảm chi phí trực tiếp thực hiện đối với hợp đồng chi phí cộng phí; tăng, giảm giá trị cơ sở để tính phần trăm chi phí đối với hợp đồng theo tỷ lệ phần trăm; tăng, giảm mức giảm trừ thanh toán, mức tăng giá trị thanh toán đối với hợp đồng theo kết quả đầu ra"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 126: trường hợp nào sau đây các bên không phải thỏa thuận trong hợp đồng về quy trình, thủ tục sửa đổi hợp đồng? a: khi có sự thay đổi về chính sách, pháp luật làm ảnh hưởng trực tiếp đến việc thực hiện hợp đồng b: khi có sự kiện bất khả kháng c: khi thay đổi phương thức vận chuyển, địa điểm giao hàng, dịch vụ liên quan đối với gói thầu mua sắm hàng hóa d: tăng, giảm thời gian đối với hợp đồng theo thời gian; tăng, giảm chi phí trực tiếp thực hiện đối với hợp đồng chi phí cộng phí; tăng, giảm giá trị cơ sở để tính phần trăm chi phí đối với hợp đồng theo tỷ lệ phần trăm; tăng, giảm mức giảm trừ thanh toán, mức tăng giá trị thanh toán đối với hợp đồng theo kết quả đầu ra"
    },
    {
        "num": "127",
        "question": "Câu 127: Phát hành hồ sơ mời quan tâm, hồ sơ mời sơ tuyển, hồ sơ mời thầu được thực hiện như thế nào?",
        "options": {
            "A": "A: Hồ sơ mời quan tâm, hồ sơ mời sơ tuyển, hồ sơ mời thầu được phát hành sau 01 ngày kể từ khi thông báo mời quan tâm, thông báo mời sơ tuyển, thông báo mời thầu được đăng tải thành công trên Hệ thống mạng đấu thầu quốc gia",
            "B": "B: Hồ sơ mời quan tâm, hồ sơ mời sơ tuyển, hồ sơ mời thầu được phát hành trước khi đăng tải thông báo mời quan tâm, thông báo mời sơ tuyển, thông báo mời thầu",
            "C": "C: Hồ sơ mời quan tâm, hồ sơ mời sơ tuyển, hồ sơ mời thầu được phát hành sau 03 ngày kể từ khi thông báo mời quan tâm, thông báo mời sơ tuyển, thông báo mời thầu được đăng tải thành công trên Hệ thống mạng đấu thầu quốc gia",
            "D": "D: Hồ sơ mời quan tâm, hồ sơ mời sơ tuyển, hồ sơ mời thầu được phát hành ngay sau khi đăng tải thành công thông báo mời quan tâm, thông báo mời sơ tuyển, thông báo mời thầu"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 127: phát hành hồ sơ mời quan tâm, hồ sơ mời sơ tuyển, hồ sơ mời thầu được thực hiện như thế nào? a: hồ sơ mời quan tâm, hồ sơ mời sơ tuyển, hồ sơ mời thầu được phát hành sau 01 ngày kể từ khi thông báo mời quan tâm, thông báo mời sơ tuyển, thông báo mời thầu được đăng tải thành công trên hệ thống mạng đấu thầu quốc gia b: hồ sơ mời quan tâm, hồ sơ mời sơ tuyển, hồ sơ mời thầu được phát hành trước khi đăng tải thông báo mời quan tâm, thông báo mời sơ tuyển, thông báo mời thầu c: hồ sơ mời quan tâm, hồ sơ mời sơ tuyển, hồ sơ mời thầu được phát hành sau 03 ngày kể từ khi thông báo mời quan tâm, thông báo mời sơ tuyển, thông báo mời thầu được đăng tải thành công trên hệ thống mạng đấu thầu quốc gia d: hồ sơ mời quan tâm, hồ sơ mời sơ tuyển, hồ sơ mời thầu được phát hành ngay sau khi đăng tải thành công thông báo mời quan tâm, thông báo mời sơ tuyển, thông báo mời thầu"
    },
    {
        "num": "128",
        "question": "Câu 128: Hãy chọn phương án đúng về đấu thầu trước?",
        "options": {
            "A": "A: Đấu thầu trước là việc thực hiện trước một số thủ tục trước khi dự án được phê duyệt đầu tư nhằm mục đích đẩy nhanh tiến độ thực hiện dự án, trừ gói thầu cần thực hiện trước khi phê duyệt dự án",
            "B": "B: Đấu thầu trước là việc thực hiện các gói thầu thuộc giai đoạn chuẩn bị đầu tư",
            "C": "C: Đấu thầu trước là việc lựa chọn nhà thầu không cần phê duyệt kế hoạch lựa chọn nhà thầu để đẩy nhanh tiến độ thực hiện",
            "D": "D: Đấu thầu trước là việc thực hiện trước một số thủ tục trước khi dự án, dự toán mua sắm được phê duyệt nhằm mục đích đẩy nhanh tiến độ thực hiện dự án, dự toán mua sắm, trừ gói thầu cần thực hiện trước khi phê duyệt dự án"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 128: hãy chọn phương án đúng về đấu thầu trước? a: đấu thầu trước là việc thực hiện trước một số thủ tục trước khi dự án được phê duyệt đầu tư nhằm mục đích đẩy nhanh tiến độ thực hiện dự án, trừ gói thầu cần thực hiện trước khi phê duyệt dự án b: đấu thầu trước là việc thực hiện các gói thầu thuộc giai đoạn chuẩn bị đầu tư c: đấu thầu trước là việc lựa chọn nhà thầu không cần phê duyệt kế hoạch lựa chọn nhà thầu để đẩy nhanh tiến độ thực hiện d: đấu thầu trước là việc thực hiện trước một số thủ tục trước khi dự án, dự toán mua sắm được phê duyệt nhằm mục đích đẩy nhanh tiến độ thực hiện dự án, dự toán mua sắm, trừ gói thầu cần thực hiện trước khi phê duyệt dự án"
    },
    {
        "num": "129",
        "question": "Câu 129: Quy trình, thủ tục lựa chọn nhà thầu đối với mua sắm trực tiếp không bao gồm bước nào sau đây?",
        "options": {
            "A": "A: Thẩm định hồ sơ yêu cầu",
            "B": "B: Đánh giá hồ sơ đề xuất và thương thảo về các đề xuất của nhà thầu",
            "C": "C: Phát hành hồ sơ yêu cầu",
            "D": "D: Phê duyệt và công khai kết quả mua sắm trực tiếp"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 129: quy trình, thủ tục lựa chọn nhà thầu đối với mua sắm trực tiếp không bao gồm bước nào sau đây? a: thẩm định hồ sơ yêu cầu b: đánh giá hồ sơ đề xuất và thương thảo về các đề xuất của nhà thầu c: phát hành hồ sơ yêu cầu d: phê duyệt và công khai kết quả mua sắm trực tiếp"
    },
    {
        "num": "130",
        "question": "Câu 130: Quy trình, thủ tục lựa chọn nhà thầu đối với chào hàng cạnh tranh không bao gồm bước nào sau đây?",
        "options": {
            "A": "A: Phê duyệt kết quả lựa chọn nhà thầu",
            "B": "B: Công khai kết quả lựa chọn nhà thầu",
            "C": "C: Thẩm định kết quả lựa chọn nhà thầu",
            "D": "D: Hoàn thiện, ký kết và quản lý thực hiện hợp đồng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 130: quy trình, thủ tục lựa chọn nhà thầu đối với chào hàng cạnh tranh không bao gồm bước nào sau đây? a: phê duyệt kết quả lựa chọn nhà thầu b: công khai kết quả lựa chọn nhà thầu c: thẩm định kết quả lựa chọn nhà thầu d: hoàn thiện, ký kết và quản lý thực hiện hợp đồng"
    },
    {
        "num": "131",
        "question": "Câu 131: Thời gian phê duyệt hồ sơ mời thầu được quy định như thế nào?",
        "options": {
            "A": "A: Do chủ đầu tư quyết định trên cơ sở bảo đảm tiến độ của dự án, gói thầu",
            "B": "B: Tối đa là 05 ngày làm việc kể từ ngày tổ chuyên gia trình dự thảo hồ sơ mời thầu trong trường hợp không thẩm định hồ sơ mời thầu",
            "C": "C: Tối đa là 05 ngày làm việc kể từ ngày tổ thẩm định gửi báo cáo thẩm định hồ sơ mời thầu",
            "D": "D: Phương án B và C đều đúng"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 131: thời gian phê duyệt hồ sơ mời thầu được quy định như thế nào? a: do chủ đầu tư quyết định trên cơ sở bảo đảm tiến độ của dự án, gói thầu b: tối đa là 05 ngày làm việc kể từ ngày tổ chuyên gia trình dự thảo hồ sơ mời thầu trong trường hợp không thẩm định hồ sơ mời thầu c: tối đa là 05 ngày làm việc kể từ ngày tổ thẩm định gửi báo cáo thẩm định hồ sơ mời thầu d: phương án b và c đều đúng"
    },
    {
        "num": "132",
        "question": "Câu 132: Thời gian phê duyệt kết quả lựa chọn nhà thầu được quy định như thế nào?",
        "options": {
            "A": "A: Do chủ đầu tư quyết định trên cơ sở bảo đảm tiến độ của dự án, gói thầu",
            "B": "B: Tối đa là 05 ngày làm việc kể từ ngày tổ chuyên gia trình báo cáo đánh giá hồ sơ dự thầu trong trường hợp không thẩm định kết quả lựa chọn nhà thầu",
            "C": "C: Tối đa là 05 ngày làm việc kể từ ngày tổ thẩm định trình báo cáo thẩm định kết quả lựa chọn nhà thầu",
            "D": "D: Phương án B và C đều đúng"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 132: thời gian phê duyệt kết quả lựa chọn nhà thầu được quy định như thế nào? a: do chủ đầu tư quyết định trên cơ sở bảo đảm tiến độ của dự án, gói thầu b: tối đa là 05 ngày làm việc kể từ ngày tổ chuyên gia trình báo cáo đánh giá hồ sơ dự thầu trong trường hợp không thẩm định kết quả lựa chọn nhà thầu c: tối đa là 05 ngày làm việc kể từ ngày tổ thẩm định trình báo cáo thẩm định kết quả lựa chọn nhà thầu d: phương án b và c đều đúng"
    },
    {
        "num": "133",
        "question": "Câu 133: Thời gian đánh giá hồ sơ dự thầu được quy định như thế nào?",
        "options": {
            "A": "A: Tối đa không quá 45 ngày đối với đấu thầu trong nước và không quá 60 ngày đối với đấu thầu quốc tế",
            "B": "B: Tối đa không quá 30 ngày đối với đấu thầu trong nước và không quá 60 ngày đối với đấu thầu quốc tế",
            "C": "C: Do người có thẩm quyền, chủ đầu tư có trách nhiệm quyết định",
            "D": "D: Do chủ đầu tư quyết định trên cơ sở bảo đảm tiến độ của dự án, gói thầu"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 133: thời gian đánh giá hồ sơ dự thầu được quy định như thế nào? a: tối đa không quá 45 ngày đối với đấu thầu trong nước và không quá 60 ngày đối với đấu thầu quốc tế b: tối đa không quá 30 ngày đối với đấu thầu trong nước và không quá 60 ngày đối với đấu thầu quốc tế c: do người có thẩm quyền, chủ đầu tư có trách nhiệm quyết định d: do chủ đầu tư quyết định trên cơ sở bảo đảm tiến độ của dự án, gói thầu"
    },
    {
        "num": "134",
        "question": "Câu 134: Quy trình, thủ tục lựa chọn nhà thầu đối với chỉ định thầu theo quy trình rút gọn bao gồm các bước nào sau đây?",
        "options": {
            "A": "A: Chuẩn bị và gửi dự thảo hợp đồng cho nhà thầu; thương thảo, hoàn thiện hợp đồng; trình, thẩm định, phê duyệt và công khai kết quả lựa chọn nhà thầu; ký kết hợp đồng",
            "B": "B: Chuẩn bị và gửi dự thảo hợp đồng cho nhà thầu; thương thảo hợp đồng; trình, thẩm định, phê duyệt kết quả lựa chọn nhà thầu; ký kết và quản lý thực hiện hợp đồng",
            "C": "C: Chuẩn bị và gửi dự thảo hợp đồng cho nhà thầu; hoàn thiện hợp đồng, phê duyệt và công khai kết quả lựa chọn nhà thầu; ký kết và quản lý thực hiện hợp đồng",
            "D": "D: Lập, phê duyệt hồ sơ yêu cầu; xác định nhà thầu dự kiến được mời nhận hồ sơ yêu cầu; đánh giá hồ sơ đề xuất và thương thảo về các đề xuất của nhà thầu; phê duyệt và công khai kết quả lựa chọn nhà thầu; hoàn thiện, ký kết và quản lý thực hiện hợp đồng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 134: quy trình, thủ tục lựa chọn nhà thầu đối với chỉ định thầu theo quy trình rút gọn bao gồm các bước nào sau đây? a: chuẩn bị và gửi dự thảo hợp đồng cho nhà thầu; thương thảo, hoàn thiện hợp đồng; trình, thẩm định, phê duyệt và công khai kết quả lựa chọn nhà thầu; ký kết hợp đồng b: chuẩn bị và gửi dự thảo hợp đồng cho nhà thầu; thương thảo hợp đồng; trình, thẩm định, phê duyệt kết quả lựa chọn nhà thầu; ký kết và quản lý thực hiện hợp đồng c: chuẩn bị và gửi dự thảo hợp đồng cho nhà thầu; hoàn thiện hợp đồng, phê duyệt và công khai kết quả lựa chọn nhà thầu; ký kết và quản lý thực hiện hợp đồng d: lập, phê duyệt hồ sơ yêu cầu; xác định nhà thầu dự kiến được mời nhận hồ sơ yêu cầu; đánh giá hồ sơ đề xuất và thương thảo về các đề xuất của nhà thầu; phê duyệt và công khai kết quả lựa chọn nhà thầu; hoàn thiện, ký kết và quản lý thực hiện hợp đồng"
    },
    {
        "num": "135",
        "question": "Câu 135: Đối với gói thầu áp dụng một giai đoạn một túi hồ sơ, trường hợp nào được thực hiện bước thương thảo hợp đồng?",
        "options": {
            "A": "A: Gói thầu hỗn hợp",
            "B": "B: Gói thầu mua sắm hàng hóa áp dụng đấu thầu quốc tế",
            "C": "C: Gói thầu áp dụng đấu thầu hạn chế do có yêu cầu đặc thù về kỹ thuật mà chỉ có một hoặc một số nhà thầu đáp ứng yêu cầu của gói thầu",
            "D": "D: Tất cả phương án trên đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 135: đối với gói thầu áp dụng một giai đoạn một túi hồ sơ, trường hợp nào được thực hiện bước thương thảo hợp đồng? a: gói thầu hỗn hợp b: gói thầu mua sắm hàng hóa áp dụng đấu thầu quốc tế c: gói thầu áp dụng đấu thầu hạn chế do có yêu cầu đặc thù về kỹ thuật mà chỉ có một hoặc một số nhà thầu đáp ứng yêu cầu của gói thầu d: tất cả phương án trên đều đúng"
    },
    {
        "num": "136",
        "question": "Câu 136: Danh mục hàng hóa, dịch vụ áp dụng mua sắm tập trung do Bộ trưởng Bộ Y tế ban hành:",
        "options": {
            "A": "A: Danh mục mua sắm tập trung cấp quốc gia đối với ô tô trong trường hợp cần thiết",
            "B": "B: Danh mục mua sắm tập trung cấp quốc gia đối với thuốc; danh mục mua sắm tập trung cấp quốc gia đối với thiết bị công nghệ thông tin trong trường hợp cần thiết",
            "C": "C: Danh mục mua sắm tập trung cấp quốc gia đối với thuốc; danh mục mua sắm tập trung cấp quốc gia đối với dịch vụ đơn giản trong trường hợp cần thiết",
            "D": "D: Danh mục mua sắm tập trung cấp quốc gia đối với thuốc; danh mục mua sắm tập trung cấp quốc gia đối với thiết bị y tế, vật tư xét nghiệm trong trường hợp cần thiết"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 136: danh mục hàng hóa, dịch vụ áp dụng mua sắm tập trung do bộ trưởng bộ y tế ban hành: a: danh mục mua sắm tập trung cấp quốc gia đối với ô tô trong trường hợp cần thiết b: danh mục mua sắm tập trung cấp quốc gia đối với thuốc; danh mục mua sắm tập trung cấp quốc gia đối với thiết bị công nghệ thông tin trong trường hợp cần thiết c: danh mục mua sắm tập trung cấp quốc gia đối với thuốc; danh mục mua sắm tập trung cấp quốc gia đối với dịch vụ đơn giản trong trường hợp cần thiết d: danh mục mua sắm tập trung cấp quốc gia đối với thuốc; danh mục mua sắm tập trung cấp quốc gia đối với thiết bị y tế, vật tư xét nghiệm trong trường hợp cần thiết"
    },
    {
        "num": "137",
        "question": "Câu 137: Hình thức lựa chọn nhà thầu khi áp dụng mua sắm tập trung bảo hiểm tài sản cho các cơ quan thuộc tỉnh Y",
        "options": {
            "A": "A: Đấu thầu rộng rãi.",
            "B": "B: Đấu thầu hạn chế.",
            "C": "C: Đàm phán giá.",
            "D": "D: Đấu thầu rộng rãi và đàm phán giá."
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 137: hình thức lựa chọn nhà thầu khi áp dụng mua sắm tập trung bảo hiểm tài sản cho các cơ quan thuộc tỉnh y a: đấu thầu rộng rãi. b: đấu thầu hạn chế. c: đàm phán giá. d: đấu thầu rộng rãi và đàm phán giá."
    },
    {
        "num": "138",
        "question": "Câu 138: Đơn vị mua sắm tập trung:",
        "options": {
            "A": "A: Thực hiện việc lựa chọn nhà thầu trên cơ sở nhiệm vụ được giao",
            "B": "B: Thực hiện việc lựa chọn nhà thầu trên cơ sở hợp đồng ký với các đơn vị có nhu cầu",
            "C": "C: Không được thực hiện việc lựa chọn nhà thầu",
            "D": "D: Phương án A và B đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 138: đơn vị mua sắm tập trung: a: thực hiện việc lựa chọn nhà thầu trên cơ sở nhiệm vụ được giao b: thực hiện việc lựa chọn nhà thầu trên cơ sở hợp đồng ký với các đơn vị có nhu cầu c: không được thực hiện việc lựa chọn nhà thầu d: phương án a và b đều đúng"
    },
    {
        "num": "139",
        "question": "Câu 139: Thời hạn của thỏa thuận khung:",
        "options": {
            "A": "A: Thời hạn áp dụng thỏa thuận khung được quy định là 40 tháng",
            "B": "B: Thời hạn áp dụng thỏa thuận khung được quy định trong kế hoạch lựa chọn nhà thầu nhưng không quá 36 tháng",
            "C": "C: Thời hạn áp dụng thỏa thuận khung do người có thẩm quyền quyết định trong kế hoạch lựa chọn nhà thầu",
            "D": "D: Phương án B và C đều đúng"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 139: thời hạn của thỏa thuận khung: a: thời hạn áp dụng thỏa thuận khung được quy định là 40 tháng b: thời hạn áp dụng thỏa thuận khung được quy định trong kế hoạch lựa chọn nhà thầu nhưng không quá 36 tháng c: thời hạn áp dụng thỏa thuận khung do người có thẩm quyền quyết định trong kế hoạch lựa chọn nhà thầu d: phương án b và c đều đúng"
    },
    {
        "num": "140",
        "question": "Câu 140: Tại bước hoàn thiện, ký kết và thực hiện hợp đồng với nhà thầu đối với gói thầu mua sắm tập trung:",
        "options": {
            "A": "A: Nhà thầu đã ký kết thỏa thuận khung phải thực hiện biện pháp bảo đảm thực hiện hợp đồng trước hoặc cùng thời điểm hợp đồng có hiệu lực cho đơn vị mua sắm tập trung",
            "B": "B: Nhà thầu đã ký kết thỏa thuận khung phải thực hiện biện pháp bảo đảm thực hiện hợp đồng trước hoặc cùng thời điểm hợp đồng có hiệu lực cho đơn vị có nhu cầu mua sắm",
            "C": "C: Nhà thầu đã ký kết thỏa thuận khung không phải thực hiện biện pháp bảo đảm thực hiện hợp đồng trước thời điểm hợp đồng có hiệu lực cho đơn vị có nhu cầu mua sắm",
            "D": "D: Nhà thầu đã ký kết thỏa thuận khung phải thực hiện biện pháp bảo đảm thực hiện hợp đồng sau thời điểm hợp đồng có hiệu lực cho đơn vị mua sắm tập trung"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 140: tại bước hoàn thiện, ký kết và thực hiện hợp đồng với nhà thầu đối với gói thầu mua sắm tập trung: a: nhà thầu đã ký kết thỏa thuận khung phải thực hiện biện pháp bảo đảm thực hiện hợp đồng trước hoặc cùng thời điểm hợp đồng có hiệu lực cho đơn vị mua sắm tập trung b: nhà thầu đã ký kết thỏa thuận khung phải thực hiện biện pháp bảo đảm thực hiện hợp đồng trước hoặc cùng thời điểm hợp đồng có hiệu lực cho đơn vị có nhu cầu mua sắm c: nhà thầu đã ký kết thỏa thuận khung không phải thực hiện biện pháp bảo đảm thực hiện hợp đồng trước thời điểm hợp đồng có hiệu lực cho đơn vị có nhu cầu mua sắm d: nhà thầu đã ký kết thỏa thuận khung phải thực hiện biện pháp bảo đảm thực hiện hợp đồng sau thời điểm hợp đồng có hiệu lực cho đơn vị mua sắm tập trung"
    },
    {
        "num": "141",
        "question": "Câu 141: Đối với các gói thầu mua sắm tập trung, trách nhiệm cung cấp thông tin về kết quả thực hiện hợp đồng của nhà thầu do ai thực hiện?",
        "options": {
            "A": "A: Đơn vị có nhu cầu mua sắm",
            "B": "B: Bên mời thầu",
            "C": "C: Đơn vị tư vấn được thuê làm bên mời thầu",
            "D": "D: Không phải đăng tải thông tin"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 141: đối với các gói thầu mua sắm tập trung, trách nhiệm cung cấp thông tin về kết quả thực hiện hợp đồng của nhà thầu do ai thực hiện? a: đơn vị có nhu cầu mua sắm b: bên mời thầu c: đơn vị tư vấn được thuê làm bên mời thầu d: không phải đăng tải thông tin"
    },
    {
        "num": "142",
        "question": "Câu 142: Áp dụng hình thức lựa chọn nhà thầu nào khi mua sắm tập trung đối với gói thầu điều hòa không khí thông dụng, sẵn có trên thị trường, có giá gói thầu là 03 tỷ đồng cho các cơ quan thuộc tỉnh X?",
        "options": {
            "A": "A: Đấu thầu rộng rãi hoặc mua sắm trực tiếp",
            "B": "B: Đấu thầu rộng rãi hoặc chỉ định thầu theo hạn mức",
            "C": "C: Đấu thầu rộng rãi hoặc chào hàng cạnh tranh",
            "D": "D: Đấu thầu rộng rãi hoặc chỉ định thầu hoặc đám phán giá"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 142: áp dụng hình thức lựa chọn nhà thầu nào khi mua sắm tập trung đối với gói thầu điều hòa không khí thông dụng, sẵn có trên thị trường, có giá gói thầu là 03 tỷ đồng cho các cơ quan thuộc tỉnh x? a: đấu thầu rộng rãi hoặc mua sắm trực tiếp b: đấu thầu rộng rãi hoặc chỉ định thầu theo hạn mức c: đấu thầu rộng rãi hoặc chào hàng cạnh tranh d: đấu thầu rộng rãi hoặc chỉ định thầu hoặc đám phán giá"
    },
    {
        "num": "143",
        "question": "Câu 143: Trách nhiệm trong mua sắm tập trung?",
        "options": {
            "A": "A: Đơn vị mua sắm tập trung thực hiện trách nhiệm của người có thẩm quyền theo quy định của Luật Đấu thầu",
            "B": "B: Đơn vị mua sắm tập trung thực hiện trách nhiệm của chủ đầu tư theo quy định của Luật Đấu thầu",
            "C": "C: Đơn vị mua sắm tập trung thực hiện trách nhiệm của bên mời thầu theo quy định của Luật Đấu thầu",
            "D": "D: Đơn vị mua sắm tập trung thực hiện trách nhiệm của tổ chuyên gia theo quy định của Luật Đấu thầu"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 143: trách nhiệm trong mua sắm tập trung? a: đơn vị mua sắm tập trung thực hiện trách nhiệm của người có thẩm quyền theo quy định của luật đấu thầu b: đơn vị mua sắm tập trung thực hiện trách nhiệm của chủ đầu tư theo quy định của luật đấu thầu c: đơn vị mua sắm tập trung thực hiện trách nhiệm của bên mời thầu theo quy định của luật đấu thầu d: đơn vị mua sắm tập trung thực hiện trách nhiệm của tổ chuyên gia theo quy định của luật đấu thầu"
    },
    {
        "num": "144",
        "question": "Câu 144: Nhà thầu đã ký thỏa thuận khung và được đơn vị có nhu cầu mua sắm yêu cầu ký hợp đồng nhưng không ký hợp đồng, không thực hiện biện pháp bảo đảm thực hiện hợp đồng sẽ bị xử lý như thế nào?",
        "options": {
            "A": "A: Nhà thầu sẽ bị khóa tài khoản trên Hệ thống mạng đấu thầu quốc gia trong thời hạn 06 tháng kể từ ngày đơn vị có nhu cầu mua sắm công khai tên nhà thầu trên Hệ thống mạng đấu thầu quốc gia",
            "B": "B: Nhà thầu sẽ bị khóa tài khoản trên Hệ thống mạng đấu thầu quốc gia trong thời hạn 06 tháng kể từ ngày đơn vị mua sắm tập trung công khai tên nhà thầu trên Hệ thống mạng đấu thầu quốc gia, trừ trường hợp bất khả kháng",
            "C": "C: Nhà thầu sẽ bị khóa tài khoản trên Hệ thống mạng đấu thầu quốc gia trong thời hạn trong thời hạn 03 tháng kể từ ngày Bộ Tài chính nhận được văn bản đề nghị của đơn vị có nhu cầu mua sắm, trừ trường hợp bất khả kháng",
            "D": "D: Nhà thầu sẽ bị khóa tài khoản trên Hệ thống mạng đấu thầu quốc gia trong thời hạn trong thời hạn 06 tháng kể từ ngày Bộ Tài chính nhận được văn bản đề nghị của đơn vị có nhu cầu mua sắm, trừ trường hợp bất khả kháng"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 144: nhà thầu đã ký thỏa thuận khung và được đơn vị có nhu cầu mua sắm yêu cầu ký hợp đồng nhưng không ký hợp đồng, không thực hiện biện pháp bảo đảm thực hiện hợp đồng sẽ bị xử lý như thế nào? a: nhà thầu sẽ bị khóa tài khoản trên hệ thống mạng đấu thầu quốc gia trong thời hạn 06 tháng kể từ ngày đơn vị có nhu cầu mua sắm công khai tên nhà thầu trên hệ thống mạng đấu thầu quốc gia b: nhà thầu sẽ bị khóa tài khoản trên hệ thống mạng đấu thầu quốc gia trong thời hạn 06 tháng kể từ ngày đơn vị mua sắm tập trung công khai tên nhà thầu trên hệ thống mạng đấu thầu quốc gia, trừ trường hợp bất khả kháng c: nhà thầu sẽ bị khóa tài khoản trên hệ thống mạng đấu thầu quốc gia trong thời hạn trong thời hạn 03 tháng kể từ ngày bộ tài chính nhận được văn bản đề nghị của đơn vị có nhu cầu mua sắm, trừ trường hợp bất khả kháng d: nhà thầu sẽ bị khóa tài khoản trên hệ thống mạng đấu thầu quốc gia trong thời hạn trong thời hạn 06 tháng kể từ ngày bộ tài chính nhận được văn bản đề nghị của đơn vị có nhu cầu mua sắm, trừ trường hợp bất khả kháng"
    },
    {
        "num": "145",
        "question": "Câu 145: Đối với gói thầu mua sắm tập trung áp dụng lựa chọn nhà thầu căn cứ theo khả năng cung cấp và áp dụng phương pháp giá thấp nhất, việc lựa chọn danh sách nhà thầu trúng thầu được thực hiện như thế nào?",
        "options": {
            "A": "A: Phải đảm bảo tổng số lượng hàng hóa mà các nhà thầu trúng thầu chào thầu tối thiểu bằng số lượng hàng hóa nêu trong hồ sơ mời thầu, đồng thời bảo đảm điểm tổng hợp của gói thầu cao nhất",
            "B": "B: Phải đảm bảo tổng số lượng hàng hóa mà các nhà thầu trúng thầu chào thầu bằng số lượng hàng hóa nêu trong hồ sơ mời thầu, đồng thời bảo đảm tổng giá đề nghị trúng thầu của gói thầu cao nhất",
            "C": "C: Phải đảm bảo tổng số lượng hàng hóa mà các nhà thầu trúng thầu chào thầu bằng số lượng hàng hóa nêu trong hồ sơ mời thầu, đồng thời bảo đảm tổng giá đề nghị trúng thầu của gói thầu thấp nhất",
            "D": "D: Phải đảm bảo tổng số lượng hàng hóa mà các nhà thầu trúng thầu chào thầu bằng số lượng hàng hóa nêu trong hồ sơ mời thầu, đồng thời bảo đảm tổng giá đánh giá của gói thầu là thấp nhất"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 145: đối với gói thầu mua sắm tập trung áp dụng lựa chọn nhà thầu căn cứ theo khả năng cung cấp và áp dụng phương pháp giá thấp nhất, việc lựa chọn danh sách nhà thầu trúng thầu được thực hiện như thế nào? a: phải đảm bảo tổng số lượng hàng hóa mà các nhà thầu trúng thầu chào thầu tối thiểu bằng số lượng hàng hóa nêu trong hồ sơ mời thầu, đồng thời bảo đảm điểm tổng hợp của gói thầu cao nhất b: phải đảm bảo tổng số lượng hàng hóa mà các nhà thầu trúng thầu chào thầu bằng số lượng hàng hóa nêu trong hồ sơ mời thầu, đồng thời bảo đảm tổng giá đề nghị trúng thầu của gói thầu cao nhất c: phải đảm bảo tổng số lượng hàng hóa mà các nhà thầu trúng thầu chào thầu bằng số lượng hàng hóa nêu trong hồ sơ mời thầu, đồng thời bảo đảm tổng giá đề nghị trúng thầu của gói thầu thấp nhất d: phải đảm bảo tổng số lượng hàng hóa mà các nhà thầu trúng thầu chào thầu bằng số lượng hàng hóa nêu trong hồ sơ mời thầu, đồng thời bảo đảm tổng giá đánh giá của gói thầu là thấp nhất"
    },
    {
        "num": "146",
        "question": "Câu 146: Đối với gói thầu mua sắm tập trung áp dụng lựa chọn nhà thầu căn cứ khối lượng mời thầu, danh sách phê duyệt nhà thầu trúng thầu bao gồm:",
        "options": {
            "A": "A: Danh sách chính (nhà thầu xếp thứ nhất) và danh sách dự bị (nhà thầu xếp thứ 2 trở đi)",
            "B": "B: Danh sách chính (nhà thầu xếp thứ nhất) và danh sách nhà thầu không đáp ứng yêu cầu của hồ sơ mời thầu",
            "C": "C: Danh sách các nhà thầu đáp ứng yêu cầu về năng lực và kinh nghiệm theo yêu cầu của hồ sơ mời thầu",
            "D": "D: Danh sách chính (nhà thầu xếp thứ nhất và nhà thầu xếp thứ 2) và danh sách dự bị (nhà thầu xếp thứ 3 trở đi)"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 146: đối với gói thầu mua sắm tập trung áp dụng lựa chọn nhà thầu căn cứ khối lượng mời thầu, danh sách phê duyệt nhà thầu trúng thầu bao gồm: a: danh sách chính (nhà thầu xếp thứ nhất) và danh sách dự bị (nhà thầu xếp thứ 2 trở đi) b: danh sách chính (nhà thầu xếp thứ nhất) và danh sách nhà thầu không đáp ứng yêu cầu của hồ sơ mời thầu c: danh sách các nhà thầu đáp ứng yêu cầu về năng lực và kinh nghiệm theo yêu cầu của hồ sơ mời thầu d: danh sách chính (nhà thầu xếp thứ nhất và nhà thầu xếp thứ 2) và danh sách dự bị (nhà thầu xếp thứ 3 trở đi)"
    },
    {
        "num": "147",
        "question": "Câu 147: Đối với hàng hóa, dịch vụ không thuộc danh mục mua sắm tập trung do Chủ tịch UBND tỉnh X ban hành nhưng nhiều cơ quan, tổ chức, đơn vị trong tỉnh X có nhu cầu mua sắm hàng hóa, dịch vụ cùng loại thì thực hiện như thế nào?",
        "options": {
            "A": "A: Từng cơ quan, tổ chức, đơn vị trong tỉnh X căn cứ vào thỏa thuận khung do UBND tỉnh X đã ký kết trước đó để mua sắm tập trung đối với các hàng hóa, dịch vụ này",
            "B": "B: Có thể gộp thành một gói thầu để một trong các cơ quan, tổ chức, đơn vị mua sắm hoặc để đơn vị có chức năng mua sắm tập trung thực hiện việc mua sắm đối với các hàng hóa, dịch vụ này",
            "C": "C: Sở Tài chính thuộc tỉnh X có trách nhiệm thực hiện mua sắm tập trung đối với các hàng hóa, dịch vụ này",
            "D": "D: Các cơ quan, tổ chức, đơn vị báo cáo lên người có thẩm quyền để phê duyệt kế hoạch chọn nhà thầu theo hình thức mua sắm tập trung đối với các hàng hóa, dịch vụ này"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 147: đối với hàng hóa, dịch vụ không thuộc danh mục mua sắm tập trung do chủ tịch ubnd tỉnh x ban hành nhưng nhiều cơ quan, tổ chức, đơn vị trong tỉnh x có nhu cầu mua sắm hàng hóa, dịch vụ cùng loại thì thực hiện như thế nào? a: từng cơ quan, tổ chức, đơn vị trong tỉnh x căn cứ vào thỏa thuận khung do ubnd tỉnh x đã ký kết trước đó để mua sắm tập trung đối với các hàng hóa, dịch vụ này b: có thể gộp thành một gói thầu để một trong các cơ quan, tổ chức, đơn vị mua sắm hoặc để đơn vị có chức năng mua sắm tập trung thực hiện việc mua sắm đối với các hàng hóa, dịch vụ này c: sở tài chính thuộc tỉnh x có trách nhiệm thực hiện mua sắm tập trung đối với các hàng hóa, dịch vụ này d: các cơ quan, tổ chức, đơn vị báo cáo lên người có thẩm quyền để phê duyệt kế hoạch chọn nhà thầu theo hình thức mua sắm tập trung đối với các hàng hóa, dịch vụ này"
    },
    {
        "num": "148",
        "question": "Câu 148: Phương án nào sau đây được xác định là một bước trong quá trình lựa chọn nhà thầu theo quy trình chỉ định thầu thông thường được pháp luật về đấu thầu quy định?",
        "options": {
            "A": "A: Xác định tối thiểu 03 nhà thầu có đủ năng lực, kinh nghiệm để mời nhận hồ sơ yêu cầu",
            "B": "B: Chuẩn bị và gửi dự thảo hợp đồng cho tối thiểu 03 nhà thầu có đủ năng lực, kinh nghiệm để đàm phán hợp đồng",
            "C": "C: Đánh giá hồ sơ đề xuất và thương thảo về các đề xuất của nhà thầu",
            "D": "D: Phương án A và C đều đúng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 148: phương án nào sau đây được xác định là một bước trong quá trình lựa chọn nhà thầu theo quy trình chỉ định thầu thông thường được pháp luật về đấu thầu quy định? a: xác định tối thiểu 03 nhà thầu có đủ năng lực, kinh nghiệm để mời nhận hồ sơ yêu cầu b: chuẩn bị và gửi dự thảo hợp đồng cho tối thiểu 03 nhà thầu có đủ năng lực, kinh nghiệm để đàm phán hợp đồng c: đánh giá hồ sơ đề xuất và thương thảo về các đề xuất của nhà thầu d: phương án a và c đều đúng"
    },
    {
        "num": "149",
        "question": "Câu 149: Trường hợp đơn vị được giao nhiệm vụ mua sắm tập trung không đủ năng lực, kinh nghiệm tổ chức lựa chọn nhà thầu thì thực hiện như thế nào?",
        "options": {
            "A": "A: Vẫn thực hiện nhiệm vụ được giao, tổ chuyên gia không cần phải đáp ứng yêu cầu về năng lực, kinh nghiệm",
            "B": "B: Phải thực hiện theo nhiệm vụ được giao, không được đi thuê đơn vị tư vấn để thực hiện việc lựa chọn nhà thầu",
            "C": "C: Được phép thuê đơn vị tư vấn đấu thầu có kinh nghiệm để thực hiện việc lựa chọn nhà thầu",
            "D": "D: Phương án A và C đều đúng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 149: trường hợp đơn vị được giao nhiệm vụ mua sắm tập trung không đủ năng lực, kinh nghiệm tổ chức lựa chọn nhà thầu thì thực hiện như thế nào? a: vẫn thực hiện nhiệm vụ được giao, tổ chuyên gia không cần phải đáp ứng yêu cầu về năng lực, kinh nghiệm b: phải thực hiện theo nhiệm vụ được giao, không được đi thuê đơn vị tư vấn để thực hiện việc lựa chọn nhà thầu c: được phép thuê đơn vị tư vấn đấu thầu có kinh nghiệm để thực hiện việc lựa chọn nhà thầu d: phương án a và c đều đúng"
    },
    {
        "num": "150",
        "question": "Câu 150: Phương án nào xác định quy mô của hợp đồng tương tự đối với gói thầu áp dụng mua sắm tập trung là phù hợp?",
        "options": {
            "A": "A: Trong mọi trường hợp có thể điều chỉnh giảm yêu cầu về quy mô của hợp đồng tương tự xuống còn Y/1,5 (Y thông thường khoảng 50% giá trị của gói thầu đang xét)",
            "B": "B: Trường hợp mua sắm tập trung hoặc mua sắm hàng hóa có số lượng, khối lượng mời thầu lớn thì có thể điều chỉnh giảm yêu cầu về quy mô của hợp đồng tương tự xuống còn Y/1,25 (Y thông thường khoảng 50% giá trị của gói thầu đang xét) và/hoặc chia gói thầu thành các phần (lô) để tăng tính cạnh tranh cho gói thầu",
            "C": "C: Trường hợp mua sắm tập trung hoặc mua sắm hàng hóa có số lượng, khối lượng mời thầu lớn thì có thể điều chỉnh giảm yêu cầu về quy mô của hợp đồng tương tự xuống còn Y/1,5 (Y thông thường khoảng 50% giá trị của gói thầu đang xét) và/hoặc chia gói thầu thành các phần (lô) để tăng tính cạnh tranh cho gói thầu",
            "D": "D: Trường hợp mua sắm tập trung hoặc mua sắm hàng hóa có số lượng, khối lượng mời thầu lớn, chủ đầu tư báo cáo người có thẩm quyền để điều chỉnh giảm yêu cầu về quy mô của hợp đồng tương tự xuống còn Y/1,25 (Y thông thường khoảng 50% giá trị của gói thầu đang xét) và/hoặc chia gói thầu thành các phần (lô) để tăng tính cạnh tranh cho gói thầu"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 150: phương án nào xác định quy mô của hợp đồng tương tự đối với gói thầu áp dụng mua sắm tập trung là phù hợp? a: trong mọi trường hợp có thể điều chỉnh giảm yêu cầu về quy mô của hợp đồng tương tự xuống còn y/1,5 (y thông thường khoảng 50% giá trị của gói thầu đang xét) b: trường hợp mua sắm tập trung hoặc mua sắm hàng hóa có số lượng, khối lượng mời thầu lớn thì có thể điều chỉnh giảm yêu cầu về quy mô của hợp đồng tương tự xuống còn y/1,25 (y thông thường khoảng 50% giá trị của gói thầu đang xét) và/hoặc chia gói thầu thành các phần (lô) để tăng tính cạnh tranh cho gói thầu c: trường hợp mua sắm tập trung hoặc mua sắm hàng hóa có số lượng, khối lượng mời thầu lớn thì có thể điều chỉnh giảm yêu cầu về quy mô của hợp đồng tương tự xuống còn y/1,5 (y thông thường khoảng 50% giá trị của gói thầu đang xét) và/hoặc chia gói thầu thành các phần (lô) để tăng tính cạnh tranh cho gói thầu d: trường hợp mua sắm tập trung hoặc mua sắm hàng hóa có số lượng, khối lượng mời thầu lớn, chủ đầu tư báo cáo người có thẩm quyền để điều chỉnh giảm yêu cầu về quy mô của hợp đồng tương tự xuống còn y/1,25 (y thông thường khoảng 50% giá trị của gói thầu đang xét) và/hoặc chia gói thầu thành các phần (lô) để tăng tính cạnh tranh cho gói thầu"
    },
    {
        "num": "151",
        "question": "Câu 151: Thẩm quyền phê duyệt kế hoạch tổng thể lựa chọn nhà thầu thuộc chủ thể nào?",
        "options": {
            "A": "A: Người có thẩm quyền",
            "B": "B: Chủ đầu tư (trường hợp xác định được chủ đầu tư)",
            "C": "C: Người đứng đầu cơ quan được giao chuẩn bị dự án",
            "D": "D: Bên mời thầu"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 151: thẩm quyền phê duyệt kế hoạch tổng thể lựa chọn nhà thầu thuộc chủ thể nào? a: người có thẩm quyền b: chủ đầu tư (trường hợp xác định được chủ đầu tư) c: người đứng đầu cơ quan được giao chuẩn bị dự án d: bên mời thầu"
    },
    {
        "num": "152",
        "question": "Câu 152: Trường hợp thuê đơn vị tư vấn lập hồ sơ mời quan tâm, hồ sơ mời sơ tuyển, hồ sơ mời thầu, hồ sơ yêu cầu; đánh giá hồ sơ quan tâm, hồ sơ dự sơ tuyển, hồ sơ dự thầu, hồ sơ đề xuất, tổ chuyên gia được thành lập bởi?",
        "options": {
            "A": "A: Người có thẩm quyền",
            "B": "B: Chủ đầu tư",
            "C": "C: Bên mời thầu",
            "D": "D: Đơn vị tư vấn được chủ đầu tư lựa chọn"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 152: trường hợp thuê đơn vị tư vấn lập hồ sơ mời quan tâm, hồ sơ mời sơ tuyển, hồ sơ mời thầu, hồ sơ yêu cầu; đánh giá hồ sơ quan tâm, hồ sơ dự sơ tuyển, hồ sơ dự thầu, hồ sơ đề xuất, tổ chuyên gia được thành lập bởi? a: người có thẩm quyền b: chủ đầu tư c: bên mời thầu d: đơn vị tư vấn được chủ đầu tư lựa chọn"
    },
    {
        "num": "153",
        "question": "Câu 153: Nhiệm vụ nào sau đây không thuộc trách nhiệm của người có thẩm quyền?",
        "options": {
            "A": "A: Phê duyệt kế hoạch lựa chọn nhà thầu",
            "B": "B: Giải quyết kiến nghị và xử lý các vi phạm pháp luật về đấu thầu",
            "C": "C: Quyết định việc hủy thầu khi thay đổi mục tiêu đầu tư trong quyết định đầu tư",
            "D": "D: Quyết định việc hủy thầu, đình chỉ cuộc đấu thầu, không công nhận kết quả lựa chọn nhà thầu khi phát hiện có hành vi vi phạm pháp luật về đấu thầu"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 153: nhiệm vụ nào sau đây không thuộc trách nhiệm của người có thẩm quyền? a: phê duyệt kế hoạch lựa chọn nhà thầu b: giải quyết kiến nghị và xử lý các vi phạm pháp luật về đấu thầu c: quyết định việc hủy thầu khi thay đổi mục tiêu đầu tư trong quyết định đầu tư d: quyết định việc hủy thầu, đình chỉ cuộc đấu thầu, không công nhận kết quả lựa chọn nhà thầu khi phát hiện có hành vi vi phạm pháp luật về đấu thầu"
    },
    {
        "num": "154",
        "question": "Câu 154: Trường hợp nào sau đây việc phê duyệt kế hoạch lựa chọn nhà thầu thuộc trách nhiệm của chủ đầu tư?",
        "options": {
            "A": "A: Chủ đầu tư không có trách nhiệm phê duyệt kế hoạch lựa chọn nhà thầu",
            "B": "B: Chủ đầu tư có trách nhiệm phê duyệt kế hoạch lựa chọn nhà thầu, trừ trường hợp chưa xác định được chủ đầu tư theo quy định của pháp luật",
            "C": "C: Trường hợp gói thầu được thực hiện trước khi có quyết định phê duyệt dự án và chưa xác định được chủ đầu tư",
            "D": "D: Chủ đầu tư chỉ được phê duyệt kế hoạch lựa chọn nhà thầu trong trường hợp được người có thẩm quyền ủy quyền"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 154: trường hợp nào sau đây việc phê duyệt kế hoạch lựa chọn nhà thầu thuộc trách nhiệm của chủ đầu tư? a: chủ đầu tư không có trách nhiệm phê duyệt kế hoạch lựa chọn nhà thầu b: chủ đầu tư có trách nhiệm phê duyệt kế hoạch lựa chọn nhà thầu, trừ trường hợp chưa xác định được chủ đầu tư theo quy định của pháp luật c: trường hợp gói thầu được thực hiện trước khi có quyết định phê duyệt dự án và chưa xác định được chủ đầu tư d: chủ đầu tư chỉ được phê duyệt kế hoạch lựa chọn nhà thầu trong trường hợp được người có thẩm quyền ủy quyền"
    },
    {
        "num": "155",
        "question": "Câu 155: Việc chấp thuận hoặc không chấp thuận việc điều chuyển khối lượng, phạm vi công việc của nhà thầu phụ cho tổ chức, đơn vị khác khi cần đáp ứng yêu cầu về tiến độ, chất lượng gói thầu do nhà thầu đề xuất thuộc trách nhiệm của ai?",
        "options": {
            "A": "A: Tổ chuyên gia",
            "B": "B: Chủ đầu tư",
            "C": "C: Người có thẩm quyền",
            "D": "D: Tổ thẩm định"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 155: việc chấp thuận hoặc không chấp thuận việc điều chuyển khối lượng, phạm vi công việc của nhà thầu phụ cho tổ chức, đơn vị khác khi cần đáp ứng yêu cầu về tiến độ, chất lượng gói thầu do nhà thầu đề xuất thuộc trách nhiệm của ai? a: tổ chuyên gia b: chủ đầu tư c: người có thẩm quyền d: tổ thẩm định"
    },
    {
        "num": "156",
        "question": "Câu 156: Nội dung nào không thuộc nội dung quản lý nhà nước đối với hoạt động đấu thầu?",
        "options": {
            "A": "A: Quản lý hệ thống thông tin và cơ sở dữ liệu về đấu thầu trên phạm vi cả nước.",
            "B": "B: Lập hồ sơ mời quan tâm, hồ sơ mời sơ tuyển, hồ sơ mời thầu, hồ sơ yêu cầu.",
            "C": "C: Đào tạo, bồi dưỡng kiến thức, nghiệp vụ chuyên môn về đấu thầu.",
            "D": "D: Hợp tác quốc tế về đấu thầu"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 156: nội dung nào không thuộc nội dung quản lý nhà nước đối với hoạt động đấu thầu? a: quản lý hệ thống thông tin và cơ sở dữ liệu về đấu thầu trên phạm vi cả nước. b: lập hồ sơ mời quan tâm, hồ sơ mời sơ tuyển, hồ sơ mời thầu, hồ sơ yêu cầu. c: đào tạo, bồi dưỡng kiến thức, nghiệp vụ chuyên môn về đấu thầu. d: hợp tác quốc tế về đấu thầu"
    },
    {
        "num": "157",
        "question": "Câu 157: Theo quy định pháp luật về đấu thầu, kiểm tra hoạt động đấu thầu được tiến hành theo hình thức nào?",
        "options": {
            "A": "A: Kiểm tra trực tiếp",
            "B": "B: Báo cáo bằng văn bản",
            "C": "C: Kết hợp giữa kiểm tra trực tiếp và báo cáo bằng văn bản",
            "D": "D: Kiểm tra định kỳ hoặc đột xuất"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 157: theo quy định pháp luật về đấu thầu, kiểm tra hoạt động đấu thầu được tiến hành theo hình thức nào? a: kiểm tra trực tiếp b: báo cáo bằng văn bản c: kết hợp giữa kiểm tra trực tiếp và báo cáo bằng văn bản d: kiểm tra định kỳ hoặc đột xuất"
    },
    {
        "num": "158",
        "question": "Câu 158: Thời hiệu áp dụng biện pháp cấm tham gia hoạt động đấu thầu là bao lâu?",
        "options": {
            "A": "A: 10 năm tính từ ngày xảy ra hành vi vi phạm",
            "B": "B: 10 năm tính từ ngày phát hiện ra hành vi vi phạm",
            "C": "C: 05 năm tính từ ngày phát hiện ra hành vi vi phạm",
            "D": "D: 05 năm tính từ ngày xảy ra hành vi vi phạm"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 158: thời hiệu áp dụng biện pháp cấm tham gia hoạt động đấu thầu là bao lâu? a: 10 năm tính từ ngày xảy ra hành vi vi phạm b: 10 năm tính từ ngày phát hiện ra hành vi vi phạm c: 05 năm tính từ ngày phát hiện ra hành vi vi phạm d: 05 năm tính từ ngày xảy ra hành vi vi phạm"
    },
    {
        "num": "159",
        "question": "Câu 159: Chủ thể nào không có quyền cấm tham gia hoạt động đấu thầu?",
        "options": {
            "A": "A: Người có thẩm quyền",
            "B": "B: Chủ đầu tư",
            "C": "C: Bộ trưởng, Thủ trưởng cơ quan ngang Bộ, cơ quan thuộc Chính phủ, cơ quan khác ở Trung ương",
            "D": "D: Chủ tịch Ủy ban nhân dân cấp tỉnh"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 159: chủ thể nào không có quyền cấm tham gia hoạt động đấu thầu? a: người có thẩm quyền b: chủ đầu tư c: bộ trưởng, thủ trưởng cơ quan ngang bộ, cơ quan thuộc chính phủ, cơ quan khác ở trung ương d: chủ tịch ủy ban nhân dân cấp tỉnh"
    },
    {
        "num": "160",
        "question": "Câu 160: Người có thẩm quyền ban hành quyết định cấm tham gia hoạt động đấu thầu với thời gian cấm bao lâu đối với trường hợp tổ chức, cá nhân có từ 02 hành vi vi phạm trở lên thuộc cùng phạm vi quản lý của người có thẩm quyền và các hành vi này chưa bị cấm tham gia hoạt động đấu thầu?",
        "options": {
            "A": "A: Bằng tổng thời gian cấm của các hành vi vi phạm nhưng tối thiểu trên 05 năm",
            "B": "B: Bằng tổng thời gian cấm của các hành vi vi phạm nhưng tối đa không quá 03 năm",
            "C": "C: Bằng tổng thời gian cấm của các hành vi vi phạm nhưng tối đa không quá 05 năm",
            "D": "D: Bằng thời gian cấm của hành vi vi phạm có thời gian bị cấm cao nhất"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 160: người có thẩm quyền ban hành quyết định cấm tham gia hoạt động đấu thầu với thời gian cấm bao lâu đối với trường hợp tổ chức, cá nhân có từ 02 hành vi vi phạm trở lên thuộc cùng phạm vi quản lý của người có thẩm quyền và các hành vi này chưa bị cấm tham gia hoạt động đấu thầu? a: bằng tổng thời gian cấm của các hành vi vi phạm nhưng tối thiểu trên 05 năm b: bằng tổng thời gian cấm của các hành vi vi phạm nhưng tối đa không quá 03 năm c: bằng tổng thời gian cấm của các hành vi vi phạm nhưng tối đa không quá 05 năm d: bằng thời gian cấm của hành vi vi phạm có thời gian bị cấm cao nhất"
    },
    {
        "num": "161",
        "question": "Câu 161: Hành vi gian lận trong hoạt động đấu thầu sẽ bị cấm tham gia hoạt động đấu thầu trong thời gian bao lâu?",
        "options": {
            "A": "A: Từ 06 tháng đến 01 năm",
            "B": "B: 02 năm",
            "C": "C: Từ 01 năm đến 02 năm",
            "D": "D: Từ 03 năm đến 05 năm"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 161: hành vi gian lận trong hoạt động đấu thầu sẽ bị cấm tham gia hoạt động đấu thầu trong thời gian bao lâu? a: từ 06 tháng đến 01 năm b: 02 năm c: từ 01 năm đến 02 năm d: từ 03 năm đến 05 năm"
    },
    {
        "num": "162",
        "question": "Câu 162: Hành vi cản trở trong hoạt động đấu thầu sẽ bị cấm tham gia hoạt động đấu thầu trong thời gian bao lâu?",
        "options": {
            "A": "A: 06 tháng",
            "B": "B: Từ 06 tháng đến dưới 1 năm",
            "C": "C: Từ 01 năm đến 03 năm",
            "D": "D: 05 năm"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 162: hành vi cản trở trong hoạt động đấu thầu sẽ bị cấm tham gia hoạt động đấu thầu trong thời gian bao lâu? a: 06 tháng b: từ 06 tháng đến dưới 1 năm c: từ 01 năm đến 03 năm d: 05 năm"
    },
    {
        "num": "163",
        "question": "Câu 163: Thành viên A trong nhà thầu liên danh A-B thực hiện hành vi \"làm giả hoặc làm sai lệch thông tin, hồ sơ, tài liệu trong đấu thầu\" thì việc cấm tham gia hoạt động đấu thầu được xử lý như thế nào?",
        "options": {
            "A": "A: Cấm tham gia hoạt động đấu thầu từ 03 năm đến 05 năm đối với thành viên A",
            "B": "B: Cấm tham gia hoạt động đấu thầu từ 01 năm đến dưới 03 năm đối với thành viên A",
            "C": "C: Cấm tham gia hoạt động đấu thầu từ 03 năm đến 05 năm đối với tất cả thành viên trong nhà thầu liên danh A-B",
            "D": "D: Cấm tham gia hoạt động đấu thầu từ 01 năm đến 03 năm đối với tất cả thành viên trong nhà thầu liên danh A-B"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 163: thành viên a trong nhà thầu liên danh a-b thực hiện hành vi \"làm giả hoặc làm sai lệch thông tin, hồ sơ, tài liệu trong đấu thầu\" thì việc cấm tham gia hoạt động đấu thầu được xử lý như thế nào? a: cấm tham gia hoạt động đấu thầu từ 03 năm đến 05 năm đối với thành viên a b: cấm tham gia hoạt động đấu thầu từ 01 năm đến dưới 03 năm đối với thành viên a c: cấm tham gia hoạt động đấu thầu từ 03 năm đến 05 năm đối với tất cả thành viên trong nhà thầu liên danh a-b d: cấm tham gia hoạt động đấu thầu từ 01 năm đến 03 năm đối với tất cả thành viên trong nhà thầu liên danh a-b"
    },
    {
        "num": "164",
        "question": "Câu 164: Đình chỉ cuộc thầu được thực hiện trong thời gian nào?",
        "options": {
            "A": "A: Từ ngày phát hành hồ sơ mời sơ tuyển, hồ sơ mời quan tâm, hồ sơ mời thầu, hồ sơ yêu cầu đến trước khi ký kết hợp đồng, thỏa thuận khung đối với mua sắm tập trung",
            "B": "B: Trong quá trình tổ chức lựa chọn nhà thầu cho đến trước khi phê duyệt kết quả lựa chọn nhà thầu",
            "C": "C: Sau khi phê duyệt kết quả lựa chọn nhà thầu đến khi ký kết hợp đồng, thỏa thuận khung đối với mua sắm tập trung",
            "D": "D: Trong quá trình thực hiện hợp đồng"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 164: đình chỉ cuộc thầu được thực hiện trong thời gian nào? a: từ ngày phát hành hồ sơ mời sơ tuyển, hồ sơ mời quan tâm, hồ sơ mời thầu, hồ sơ yêu cầu đến trước khi ký kết hợp đồng, thỏa thuận khung đối với mua sắm tập trung b: trong quá trình tổ chức lựa chọn nhà thầu cho đến trước khi phê duyệt kết quả lựa chọn nhà thầu c: sau khi phê duyệt kết quả lựa chọn nhà thầu đến khi ký kết hợp đồng, thỏa thuận khung đối với mua sắm tập trung d: trong quá trình thực hiện hợp đồng"
    },
    {
        "num": "165",
        "question": "Câu 165: Biện pháp nào sau đây được thực hiện trong quá trình thực hiện hợp đồng?",
        "options": {
            "A": "A: Hủy thầu",
            "B": "B: Đình chỉ cuộc thầu",
            "C": "C: Không công nhận kết quả lựa chọn nhà thầu",
            "D": "D: Phương án A và B đều đúng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 165: biện pháp nào sau đây được thực hiện trong quá trình thực hiện hợp đồng? a: hủy thầu b: đình chỉ cuộc thầu c: không công nhận kết quả lựa chọn nhà thầu d: phương án a và b đều đúng"
    },
    {
        "num": "166",
        "question": "Câu 166: Nhà thầu tư vấn giám sát đồng thời thực hiện tư vấn kiểm định đối với gói thầu do nhà thầu đó giám sát thì nhà thầu đó sẽ bị xử lý như thế nào?",
        "options": {
            "A": "A: Bị cấm tham gia hoạt động đấu thầu từ 01 năm đến 03 năm và khi tham dự thầu phải thực hiện biện pháp bảo đảm dự thầu với giá trị gấp 03 lần giá trị yêu cầu trong thời hạn 02 năm",
            "B": "B: Khi tham dự thầu phải thực hiện biện pháp bảo đảm dự thầu với giá trị gấp 03 lần giá trị yêu cầu trong thời hạn 02 năm",
            "C": "C: Bị cấm tham gia hoạt động đấu thầu từ 01 năm đến 03 năm",
            "D": "D: Không bị xử lý vi phạm"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 166: nhà thầu tư vấn giám sát đồng thời thực hiện tư vấn kiểm định đối với gói thầu do nhà thầu đó giám sát thì nhà thầu đó sẽ bị xử lý như thế nào? a: bị cấm tham gia hoạt động đấu thầu từ 01 năm đến 03 năm và khi tham dự thầu phải thực hiện biện pháp bảo đảm dự thầu với giá trị gấp 03 lần giá trị yêu cầu trong thời hạn 02 năm b: khi tham dự thầu phải thực hiện biện pháp bảo đảm dự thầu với giá trị gấp 03 lần giá trị yêu cầu trong thời hạn 02 năm c: bị cấm tham gia hoạt động đấu thầu từ 01 năm đến 03 năm d: không bị xử lý vi phạm"
    },
    {
        "num": "167",
        "question": "Câu 167: Tham gia lập, đồng thời tham gia thẩm định hồ sơ mời thầu đối với cùng một gói thầu sẽ bị cấm tham gia hoạt động đấu thầu trong thời gian bao lâu?",
        "options": {
            "A": "A: 02 năm",
            "B": "B: Từ trên 02 năm đến 03 năm",
            "C": "C: Từ trên 01 năm đến 02 năm",
            "D": "D: Từ 06 tháng đến 01 năm"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 167: tham gia lập, đồng thời tham gia thẩm định hồ sơ mời thầu đối với cùng một gói thầu sẽ bị cấm tham gia hoạt động đấu thầu trong thời gian bao lâu? a: 02 năm b: từ trên 02 năm đến 03 năm c: từ trên 01 năm đến 02 năm d: từ 06 tháng đến 01 năm"
    },
    {
        "num": "168",
        "question": "Câu 168: Nhà thầu liên danh A-B gồm 2 thành viên là nhà thầu A và nhà thầu B. Nhà thầu A làm giả thông tin, hồ sơ, tài liệu về hợp đồng tương tự của mình để tham dự thầu sẽ bị xử lý như thế nào?",
        "options": {
            "A": "A: Thành viên liên danh A bị cấm tham gia hoạt động đấu thầu từ 03 năm đến 05 năm",
            "B": "B: Tất cả thành viên trong liên danh A-B bị cấm tham gia hoạt động đấu thầu từ 03 năm đến 05 năm",
            "C": "C: Thành viên liên danh A bị cấm tham gia hoạt động đấu thầu từ 01 năm đến 03 năm",
            "D": "D: Tất cả thành viên trong liên danh A-B bị cấm tham gia hoạt động đấu thầu từ 01 năm đến 03 năm"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 168: nhà thầu liên danh a-b gồm 2 thành viên là nhà thầu a và nhà thầu b. nhà thầu a làm giả thông tin, hồ sơ, tài liệu về hợp đồng tương tự của mình để tham dự thầu sẽ bị xử lý như thế nào? a: thành viên liên danh a bị cấm tham gia hoạt động đấu thầu từ 03 năm đến 05 năm b: tất cả thành viên trong liên danh a-b bị cấm tham gia hoạt động đấu thầu từ 03 năm đến 05 năm c: thành viên liên danh a bị cấm tham gia hoạt động đấu thầu từ 01 năm đến 03 năm d: tất cả thành viên trong liên danh a-b bị cấm tham gia hoạt động đấu thầu từ 01 năm đến 03 năm"
    },
    {
        "num": "169",
        "question": "Câu 169: Nhà thầu liên danh A-B gồm 2 thành viên là nhà thầu A và nhà thầu B. Nhà thầu A dàn xếp, thỏa thuận với các bên rút hồ sơ dự thầu để liên danh A-B trúng thầu sẽ bị xử lý như thế nào?",
        "options": {
            "A": "A: Thành viên liên danh A bị cấm tham gia hoạt động đấu thầu từ 03 năm đến 05 năm",
            "B": "B: Tất cả thành viên trong liên danh A-B bị cấm tham gia hoạt động đấu thầu từ 03 năm đến 05 năm",
            "C": "C: Thành viên liên danh A bị cấm tham gia hoạt động đấu thầu từ 01 năm đến 03 năm",
            "D": "D: Tất cả thành viên trong liên danh A-B bị cấm tham gia hoạt động đấu thầu từ 01 năm đến 03 năm"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 169: nhà thầu liên danh a-b gồm 2 thành viên là nhà thầu a và nhà thầu b. nhà thầu a dàn xếp, thỏa thuận với các bên rút hồ sơ dự thầu để liên danh a-b trúng thầu sẽ bị xử lý như thế nào? a: thành viên liên danh a bị cấm tham gia hoạt động đấu thầu từ 03 năm đến 05 năm b: tất cả thành viên trong liên danh a-b bị cấm tham gia hoạt động đấu thầu từ 03 năm đến 05 năm c: thành viên liên danh a bị cấm tham gia hoạt động đấu thầu từ 01 năm đến 03 năm d: tất cả thành viên trong liên danh a-b bị cấm tham gia hoạt động đấu thầu từ 01 năm đến 03 năm"
    },
    {
        "num": "170",
        "question": "Câu 170: Trường hợp nhà thầu bị đánh giá về uy tín khi thực hiện hành vi: được lựa chọn trúng thầu nhưng không tiến hành hoặc từ chối tiến hành hoàn thiện hợp đồng hoặc không ký kết hợp đồng thì khi tham gia gói thầu khác, nhà thầu sẽ bị bất lợi như thế nào?",
        "options": {
            "A": "A: Đối với gói thầu hàng hóa, xây lắp, phi tư vấn, hỗn hợp, nhà thầu bị đánh giá về uy tín phải nộp gấp 3 lần bảo đảm dự thầu trong vòng 03 năm kể từ lần cuối cùng thực hiện hành vi",
            "B": "B: Đối với gói thầu tư vấn, thông tin uy tín này sẽ được sử dụng để đánh giá về kỹ thuật",
            "C": "C: Bị đưa vào xem xét, đánh giá về kỹ thuật trong quá trình lựa chọn nhà thầu đối với gói thầu xây lắp, phi tư vấn, hàng hóa, hỗn hợp",
            "D": "D: Đáp án B và C đều đúng"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 170: trường hợp nhà thầu bị đánh giá về uy tín khi thực hiện hành vi: được lựa chọn trúng thầu nhưng không tiến hành hoặc từ chối tiến hành hoàn thiện hợp đồng hoặc không ký kết hợp đồng thì khi tham gia gói thầu khác, nhà thầu sẽ bị bất lợi như thế nào? a: đối với gói thầu hàng hóa, xây lắp, phi tư vấn, hỗn hợp, nhà thầu bị đánh giá về uy tín phải nộp gấp 3 lần bảo đảm dự thầu trong vòng 03 năm kể từ lần cuối cùng thực hiện hành vi b: đối với gói thầu tư vấn, thông tin uy tín này sẽ được sử dụng để đánh giá về kỹ thuật c: bị đưa vào xem xét, đánh giá về kỹ thuật trong quá trình lựa chọn nhà thầu đối với gói thầu xây lắp, phi tư vấn, hàng hóa, hỗn hợp d: đáp án b và c đều đúng"
    },
    {
        "num": "171",
        "question": "Câu 171: Trong gói thầu dịch vụ tư vấn, thông tin về uy tín của nhà thầu được sử dụng để?",
        "options": {
            "A": "A: Đánh giá về năng lực, kinh nghiệm",
            "B": "B: Đánh giá tư cách hợp lệ của nhà thầu",
            "C": "C: Đánh giá về kỹ thuật",
            "D": "D: Loại nhà thầu đã bị đánh giá về uy tín"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 171: trong gói thầu dịch vụ tư vấn, thông tin về uy tín của nhà thầu được sử dụng để? a: đánh giá về năng lực, kinh nghiệm b: đánh giá tư cách hợp lệ của nhà thầu c: đánh giá về kỹ thuật d: loại nhà thầu đã bị đánh giá về uy tín"
    },
    {
        "num": "172",
        "question": "Câu 172: Đối với việc giải quyết kiến nghị về các vấn đề trước khi có thông báo kết quả lựa chọn nhà thầu, cá nhân, đơn vị nào sau đây có trách nhiệm giải quyết kiến nghị?",
        "options": {
            "A": "A: Chủ đầu tư, người có thẩm quyền",
            "B": "B: Chủ đầu tư, Hội đồng giải quyết kiến nghị",
            "C": "C: Người có thẩm quyền, Hội đồng giải quyết kiến nghị",
            "D": "D: Chủ đầu tư, tổ chuyên gia"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 172: đối với việc giải quyết kiến nghị về các vấn đề trước khi có thông báo kết quả lựa chọn nhà thầu, cá nhân, đơn vị nào sau đây có trách nhiệm giải quyết kiến nghị? a: chủ đầu tư, người có thẩm quyền b: chủ đầu tư, hội đồng giải quyết kiến nghị c: người có thẩm quyền, hội đồng giải quyết kiến nghị d: chủ đầu tư, tổ chuyên gia"
    },
    {
        "num": "173",
        "question": "Câu 173: Đối với việc giải quyết kiến nghị về kết quả lựa chọn nhà thầu, cá nhân, đơn vị nào sau đây có trách nhiệm giải quyết kiến nghị?",
        "options": {
            "A": "A: Chủ đầu tư, người có thẩm quyền",
            "B": "B: Chủ đầu tư, Hội đồng giải quyết kiến nghị",
            "C": "C: Người có thẩm quyền, Hội đồng giải quyết kiến nghị",
            "D": "D: Chủ đầu tư, Hội đồng tư vấn giải quyết kiến nghị"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 173: đối với việc giải quyết kiến nghị về kết quả lựa chọn nhà thầu, cá nhân, đơn vị nào sau đây có trách nhiệm giải quyết kiến nghị? a: chủ đầu tư, người có thẩm quyền b: chủ đầu tư, hội đồng giải quyết kiến nghị c: người có thẩm quyền, hội đồng giải quyết kiến nghị d: chủ đầu tư, hội đồng tư vấn giải quyết kiến nghị"
    },
    {
        "num": "174",
        "question": "Câu 174: Trường hợp đang trong quá trình giải quyết kiến nghị mà nhà thầu gửi đơn khiếu nại thì việc giải quyết kiến nghị được xử lý thế nào?",
        "options": {
            "A": "A: Tiếp tục giải quyết kiến nghị",
            "B": "B: Chấm dứt ngay việc giải quyết kiến nghị",
            "C": "C: Tạm dừng việc giải quyết kiến nghị đến khi có kết quả giải quyết khiếu nại",
            "D": "D: Tất cả phương án trên đều sai"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 174: trường hợp đang trong quá trình giải quyết kiến nghị mà nhà thầu gửi đơn khiếu nại thì việc giải quyết kiến nghị được xử lý thế nào? a: tiếp tục giải quyết kiến nghị b: chấm dứt ngay việc giải quyết kiến nghị c: tạm dừng việc giải quyết kiến nghị đến khi có kết quả giải quyết khiếu nại d: tất cả phương án trên đều sai"
    },
    {
        "num": "175",
        "question": "Câu 175: Chi phí giải quyết kiến nghị được nhà thầu nộp cho chủ thể nào sau đây?",
        "options": {
            "A": "A: Chủ tịch Hội đồng tư vấn giải quyết kiến nghị",
            "B": "B: Bộ phận thường trực giúp việc cho Chủ tịch Hội đồng giải quyết kiến nghị",
            "C": "C: Chủ đầu tư",
            "D": "D: Người có thẩm quyền"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 175: chi phí giải quyết kiến nghị được nhà thầu nộp cho chủ thể nào sau đây? a: chủ tịch hội đồng tư vấn giải quyết kiến nghị b: bộ phận thường trực giúp việc cho chủ tịch hội đồng giải quyết kiến nghị c: chủ đầu tư d: người có thẩm quyền"
    },
    {
        "num": "176",
        "question": "Câu 176: Trường hợp nào sau đây nhà thầu không được hoàn trả chi phí giải quyết kiến nghị?",
        "options": {
            "A": "A: Kiến nghị của nhà thầu được kết luận là đúng",
            "B": "B: Một hoặc các nội dung kiến nghị của nhà thầu được kết luận là không đúng",
            "C": "C: Nhà thầu rút đơn kiến nghị trong quá trình giải quyết kiến nghị",
            "D": "D: Phương án B và C đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 176: trường hợp nào sau đây nhà thầu không được hoàn trả chi phí giải quyết kiến nghị? a: kiến nghị của nhà thầu được kết luận là đúng b: một hoặc các nội dung kiến nghị của nhà thầu được kết luận là không đúng c: nhà thầu rút đơn kiến nghị trong quá trình giải quyết kiến nghị d: phương án b và c đều đúng"
    },
    {
        "num": "177",
        "question": "Câu 177: Đối với kiến nghị về kết quả lựa chọn nhà thầu, Hội đồng giải quyết kiến nghị phải có văn bản giải quyết kiến nghị trong thời hạn bao nhiêu ngày kể từ ngày Hội đồng được thành lập?",
        "options": {
            "A": "A: 25 ngày",
            "B": "B: 30 ngày",
            "C": "C: 35 ngày",
            "D": "D: 20 ngày"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 177: đối với kiến nghị về kết quả lựa chọn nhà thầu, hội đồng giải quyết kiến nghị phải có văn bản giải quyết kiến nghị trong thời hạn bao nhiêu ngày kể từ ngày hội đồng được thành lập? a: 25 ngày b: 30 ngày c: 35 ngày d: 20 ngày"
    },
    {
        "num": "178",
        "question": "Câu 178: Phương án nào sau đây là đúng trong việc giải quyết kiến nghị đối với gói thầu sử dụng vốn sản xuất kinh doanh của doanh nghiệp nhà nước?",
        "options": {
            "A": "A: Hội đồng giải quyết kiến nghị do Sở Tài chính thành lập có trách nhiệm giải quyết kiến nghị cho gói thầu",
            "B": "B: Hội đồng giải quyết kiến nghị do Bộ trưởng Bộ Tài chính thành lập có trách nhiệm giải quyết kiến nghị cho gói thầu",
            "C": "C: Người đứng đầu doanh nghiệp nhà nước tự ban hành điều kiện, quy trình về giải quyết kiến nghị trong đơn vị mình",
            "D": "D: Tất cả phương án A, B, C đều sai"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 178: phương án nào sau đây là đúng trong việc giải quyết kiến nghị đối với gói thầu sử dụng vốn sản xuất kinh doanh của doanh nghiệp nhà nước? a: hội đồng giải quyết kiến nghị do sở tài chính thành lập có trách nhiệm giải quyết kiến nghị cho gói thầu b: hội đồng giải quyết kiến nghị do bộ trưởng bộ tài chính thành lập có trách nhiệm giải quyết kiến nghị cho gói thầu c: người đứng đầu doanh nghiệp nhà nước tự ban hành điều kiện, quy trình về giải quyết kiến nghị trong đơn vị mình d: tất cả phương án a, b, c đều sai"
    },
    {
        "num": "179",
        "question": "Câu 179: Đối với kiến nghị về các vấn đề trước khi có thông báo kết quả lựa chọn nhà thầu, trường hợp nhà thầu gửi đơn kiến nghị đồng thời đến người có thẩm quyền và chủ đầu tư thì chủ thể nào có trách nhiệm giải quyết kiến nghị?",
        "options": {
            "A": "A: Người có thẩm quyền",
            "B": "B: Chủ đầu tư",
            "C": "C: Bộ phận thường trực",
            "D": "D: Hội đồng giải quyết kiến nghị"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 179: đối với kiến nghị về các vấn đề trước khi có thông báo kết quả lựa chọn nhà thầu, trường hợp nhà thầu gửi đơn kiến nghị đồng thời đến người có thẩm quyền và chủ đầu tư thì chủ thể nào có trách nhiệm giải quyết kiến nghị? a: người có thẩm quyền b: chủ đầu tư c: bộ phận thường trực d: hội đồng giải quyết kiến nghị"
    },
    {
        "num": "180",
        "question": "Câu 180: Đối với kiến nghị về kết quả lựa chọn nhà thầu, trường hợp nhà thầu gửi đơn kiến nghị đồng thời đến bộ phận thường trực giúp việc Hội đồng giải quyết kiến nghị và chủ đầu tư thì chủ thể nào có trách nhiệm giải quyết kiến nghị?",
        "options": {
            "A": "A: Người có thẩm quyền",
            "B": "B: Chủ đầu tư",
            "C": "C: Bộ phận thường trực",
            "D": "D: Hội đồng giải quyết kiến nghị"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 180: đối với kiến nghị về kết quả lựa chọn nhà thầu, trường hợp nhà thầu gửi đơn kiến nghị đồng thời đến bộ phận thường trực giúp việc hội đồng giải quyết kiến nghị và chủ đầu tư thì chủ thể nào có trách nhiệm giải quyết kiến nghị? a: người có thẩm quyền b: chủ đầu tư c: bộ phận thường trực d: hội đồng giải quyết kiến nghị"
    },
    {
        "num": "181",
        "question": "Câu 181: Đơn vị sự nghiệp công lập (tự chủ chi thường xuyên và chi đầu tư) thuộc tỉnh B tổ chức đấu thầu cho dự án sử dụng vốn ngân sách nhà nước thì Giám đốc Sở Tài chính Tỉnh B có trách nhiệm thành lập Hội đồng giải quyết kiến nghị cho gói thầu có kiến nghị tại Dự án này hay không?",
        "options": {
            "A": "A: Có trách nhiệm thành lập",
            "B": "B: Không có trách nhiệm thành lập",
            "C": "C: Thành lập khi chủ tịch UBND tỉnh yêu cầu",
            "D": "D: Thành lập khi Giám đốc doanh nghiệp A đề nghị"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 181: đơn vị sự nghiệp công lập (tự chủ chi thường xuyên và chi đầu tư) thuộc tỉnh b tổ chức đấu thầu cho dự án sử dụng vốn ngân sách nhà nước thì giám đốc sở tài chính tỉnh b có trách nhiệm thành lập hội đồng giải quyết kiến nghị cho gói thầu có kiến nghị tại dự án này hay không? a: có trách nhiệm thành lập b: không có trách nhiệm thành lập c: thành lập khi chủ tịch ubnd tỉnh yêu cầu d: thành lập khi giám đốc doanh nghiệp a đề nghị"
    },
    {
        "num": "182",
        "question": "Câu 182: Hội đồng giải quyết kiến nghị có quyền thực hiện việc nào sau đây?",
        "options": {
            "A": "A: Hủy thầu",
            "B": "B: Yêu cầu chủ đầu tư tạm dừng ký kết hợp đồng",
            "C": "C: Yêu cầu nhà thầu, chủ đầu tư và các cơ quan liên quan cung cấp thông tin của gói thầu, dự án và các thông tin liên quan khác để thực hiện nhiệm vụ",
            "D": "D: Không công nhận kết quả lựa chọn nhà thầu"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 182: hội đồng giải quyết kiến nghị có quyền thực hiện việc nào sau đây? a: hủy thầu b: yêu cầu chủ đầu tư tạm dừng ký kết hợp đồng c: yêu cầu nhà thầu, chủ đầu tư và các cơ quan liên quan cung cấp thông tin của gói thầu, dự án và các thông tin liên quan khác để thực hiện nhiệm vụ d: không công nhận kết quả lựa chọn nhà thầu"
    },
    {
        "num": "183",
        "question": "Câu 183: Đối với kiến nghị về quá trình tổ chức lựa chọn nhà thầu (không phải kiến nghị về nội dung hồ sơ mời thầu), đơn kiến nghị phải là của chủ thể nào?",
        "options": {
            "A": "A: Cá nhân quan tâm đến gói thầu",
            "B": "B: Nhà thầu tham dự thầu",
            "C": "C: Cơ quan, tổ chức quan tâm đến gói thầu",
            "D": "D: Phương án B và C đều đúng"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 183: đối với kiến nghị về quá trình tổ chức lựa chọn nhà thầu (không phải kiến nghị về nội dung hồ sơ mời thầu), đơn kiến nghị phải là của chủ thể nào? a: cá nhân quan tâm đến gói thầu b: nhà thầu tham dự thầu c: cơ quan, tổ chức quan tâm đến gói thầu d: phương án b và c đều đúng"
    },
    {
        "num": "184",
        "question": "Câu 184: Các tài liệu, thông tin nào sau đây trong việc giải quyết kiến nghị được công khai trên Hệ thống mạng đấu thầu quốc gia?",
        "options": {
            "A": "A: Nội dung kiến nghị kết quả lựa chọn nhà thầu",
            "B": "B: Văn bản giải quyết kiến nghị của chủ đầu tư",
            "C": "C: Văn bản giải quyết kiến nghị của người có thẩm quyền",
            "D": "D: Tất cả phương án trên đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 184: các tài liệu, thông tin nào sau đây trong việc giải quyết kiến nghị được công khai trên hệ thống mạng đấu thầu quốc gia? a: nội dung kiến nghị kết quả lựa chọn nhà thầu b: văn bản giải quyết kiến nghị của chủ đầu tư c: văn bản giải quyết kiến nghị của người có thẩm quyền d: tất cả phương án trên đều đúng"
    },
    {
        "num": "185",
        "question": "Câu 185: Nhà thầu có trách nhiệm nộp chi phí giải quyết kiến nghị trong thời hạn bao lâu kể từ ngày nhận được thông báo của bộ phận thường trực giúp việc cho Chủ tịch Hội đồng giải quyết kiến nghị?",
        "options": {
            "A": "A: 03 ngày làm việc",
            "B": "B: 02 ngày làm việc",
            "C": "C: 04 ngày làm việc",
            "D": "D: 05 ngày làm việc"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 185: nhà thầu có trách nhiệm nộp chi phí giải quyết kiến nghị trong thời hạn bao lâu kể từ ngày nhận được thông báo của bộ phận thường trực giúp việc cho chủ tịch hội đồng giải quyết kiến nghị? a: 03 ngày làm việc b: 02 ngày làm việc c: 04 ngày làm việc d: 05 ngày làm việc"
    },
    {
        "num": "186",
        "question": "Câu 186: Trung tâm X là đơn vị sự nghiệp công lập tự chủ chi thường xuyên thuộc tỉnh A tổ chức lựa chọn nhà thầu đối với gói thầu mua sắm hàng hóa sử dụng nguồn thu hợp pháp (không sử dụng ngân sách nhà nước), trường hợp nhà thầu có kiến nghị về hồ sơ mời thầu gửi cả người có thẩm quyền và chủ đầu tư của gói thầu thì việc giải quyết kiến nghị được thực hiện theo quy trình nào?",
        "options": {
            "A": "A: Chủ đầu tư thực hiện giải quyết kiến nghị theo quy trình giải quyết kiến nghị về các vấn đề trước khi có thông báo kết quả lựa chọn nhà thầu theo quy định của pháp luật về đấu thầu",
            "B": "B: Người có thẩm quyền giải quyết kiến nghị theo quy trình giải quyết kiến nghị về các vấn đề trước khi có thông báo kết quả lựa chọn nhà thầu theo quy định của pháp luật về đấu thầu",
            "C": "C: Thực hiện theo quy trình về giải quyết kiến nghị do người đứng đầu Trung tâm X ban hành trong đơn vị mình",
            "D": "D: Phương án A và B đều đúng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 186: trung tâm x là đơn vị sự nghiệp công lập tự chủ chi thường xuyên thuộc tỉnh a tổ chức lựa chọn nhà thầu đối với gói thầu mua sắm hàng hóa sử dụng nguồn thu hợp pháp (không sử dụng ngân sách nhà nước), trường hợp nhà thầu có kiến nghị về hồ sơ mời thầu gửi cả người có thẩm quyền và chủ đầu tư của gói thầu thì việc giải quyết kiến nghị được thực hiện theo quy trình nào? a: chủ đầu tư thực hiện giải quyết kiến nghị theo quy trình giải quyết kiến nghị về các vấn đề trước khi có thông báo kết quả lựa chọn nhà thầu theo quy định của pháp luật về đấu thầu b: người có thẩm quyền giải quyết kiến nghị theo quy trình giải quyết kiến nghị về các vấn đề trước khi có thông báo kết quả lựa chọn nhà thầu theo quy định của pháp luật về đấu thầu c: thực hiện theo quy trình về giải quyết kiến nghị do người đứng đầu trung tâm x ban hành trong đơn vị mình d: phương án a và b đều đúng"
    },
    {
        "num": "187",
        "question": "Câu 187: Ông A là người đại diện hợp pháp của nhà thầu B ký đơn kiến nghị về kết quả lựa chọn nhà thầu. Trong trường hợp này, anh C là con đẻ của ông A có được tham gia là thành viên Hội đồng giải quyết kiến nghị hay không?",
        "options": {
            "A": "A: Không được tham gia",
            "B": "B: Được tham gia nếu đủ năng lực, kinh nghiệm",
            "C": "C: Được tham gia khi Chủ tịch Hội đồng giải quyết kiến nghị chấp thuận",
            "D": "D: Được tham gia khi người có thẩm quyền chấp thuận"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 187: ông a là người đại diện hợp pháp của nhà thầu b ký đơn kiến nghị về kết quả lựa chọn nhà thầu. trong trường hợp này, anh c là con đẻ của ông a có được tham gia là thành viên hội đồng giải quyết kiến nghị hay không? a: không được tham gia b: được tham gia nếu đủ năng lực, kinh nghiệm c: được tham gia khi chủ tịch hội đồng giải quyết kiến nghị chấp thuận d: được tham gia khi người có thẩm quyền chấp thuận"
    },
    {
        "num": "188",
        "question": "Câu 188: Đơn vị nào có trách nhiệm tiếp nhận và quản lý chi phí do nhà thầu có kiến nghị nộp?",
        "options": {
            "A": "A: Người có thẩm quyền",
            "B": "B: Chủ đầu tư",
            "C": "C: Bộ phận thường trực giúp việc cho Chủ tịch Hội đồng giải quyết kiến nghị",
            "D": "D: Tổ chuyên gia"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 188: đơn vị nào có trách nhiệm tiếp nhận và quản lý chi phí do nhà thầu có kiến nghị nộp? a: người có thẩm quyền b: chủ đầu tư c: bộ phận thường trực giúp việc cho chủ tịch hội đồng giải quyết kiến nghị d: tổ chuyên gia"
    },
    {
        "num": "189",
        "question": "Câu 189: Gói thầu mua thuốc áp dụng phương thức một giai đoạn hai túi hồ sơ có giá gói thầu 100 tỷ đồng. Trong quá trình tham dự thầu, nhà thầu X không đạt về kỹ thuật có kiến nghị về kết quả lựa chọn nhà thầu của gói thầu gửi Hội đồng giải quyết kiến nghị (trong đơn kiến nghị nhà thầu nêu giá dự thầu của mình là 90 tỷ đồng). Chi phí giải quyết kiến nghị nhà thầu X phải nộp là?",
        "options": {
            "A": "A: Nhà thầu X phải nộp 25 triệu đồng",
            "B": "B: Nhà thầu X phải nộp 22,5 triệu đồng",
            "C": "C: Nhà thầu X phải nộp 20 triệu đồng",
            "D": "D: Nhà thầu X phải nộp 15 triệu đồng"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 189: gói thầu mua thuốc áp dụng phương thức một giai đoạn hai túi hồ sơ có giá gói thầu 100 tỷ đồng. trong quá trình tham dự thầu, nhà thầu x không đạt về kỹ thuật có kiến nghị về kết quả lựa chọn nhà thầu của gói thầu gửi hội đồng giải quyết kiến nghị (trong đơn kiến nghị nhà thầu nêu giá dự thầu của mình là 90 tỷ đồng). chi phí giải quyết kiến nghị nhà thầu x phải nộp là? a: nhà thầu x phải nộp 25 triệu đồng b: nhà thầu x phải nộp 22,5 triệu đồng c: nhà thầu x phải nộp 20 triệu đồng d: nhà thầu x phải nộp 15 triệu đồng"
    },
    {
        "num": "190",
        "question": "Câu 190: Trường hợp hồ sơ mời thầu cho phép nhà thầu đề xuất biện pháp thi công khác với biện pháp thi công nêu trong hồ sơ mời thầu thì phần sai khác giữa khối lượng công việc theo biện pháp thi công nêu trong hồ sơ mời thầu và khối lượng công việc theo biện pháp thi công do nhà thầu đề xuất được xem xét thế nào?",
        "options": {
            "A": "A: Bị hiệu chỉnh sai lệch, phần sai khác được tính là sai lệch thừa",
            "B": "B: Không bị hiệu chỉnh sai lệch, phần sai khác không được tính là sai lệch thừa",
            "C": "C: Bị hiệu chỉnh sai lệch, phần sai khác được tính là sai lệch thiếu",
            "D": "D: Không bị hiệu chỉnh sai lệch, phần sai khác không bị tính là sai lệch thiếu"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 190: trường hợp hồ sơ mời thầu cho phép nhà thầu đề xuất biện pháp thi công khác với biện pháp thi công nêu trong hồ sơ mời thầu thì phần sai khác giữa khối lượng công việc theo biện pháp thi công nêu trong hồ sơ mời thầu và khối lượng công việc theo biện pháp thi công do nhà thầu đề xuất được xem xét thế nào? a: bị hiệu chỉnh sai lệch, phần sai khác được tính là sai lệch thừa b: không bị hiệu chỉnh sai lệch, phần sai khác không được tính là sai lệch thừa c: bị hiệu chỉnh sai lệch, phần sai khác được tính là sai lệch thiếu d: không bị hiệu chỉnh sai lệch, phần sai khác không bị tính là sai lệch thiếu"
    },
    {
        "num": "191",
        "question": "Câu 191: Trường hợp hồ sơ dự thầu có giá dự thầu sau sửa lỗi, hiệu chỉnh sai lệch, trừ đi giá trị giảm giá (nếu có) thấp khác thường thì chủ đầu tư có thể quy định giá trị bảo đảm thực hiện hợp đồng tối đa là bao nhiêu để đề phòng rủi ro?",
        "options": {
            "A": "A: 30% giá hợp đồng",
            "B": "B: 35% giá hợp đồng",
            "C": "C: 40% giá hợp đồng",
            "D": "D: 45% giá hợp đồng"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 191: trường hợp hồ sơ dự thầu có giá dự thầu sau sửa lỗi, hiệu chỉnh sai lệch, trừ đi giá trị giảm giá (nếu có) thấp khác thường thì chủ đầu tư có thể quy định giá trị bảo đảm thực hiện hợp đồng tối đa là bao nhiêu để đề phòng rủi ro? a: 30% giá hợp đồng b: 35% giá hợp đồng c: 40% giá hợp đồng d: 45% giá hợp đồng"
    },
    {
        "num": "192",
        "question": "Câu 192: Đối với gói thầu chia phần, chủ đầu tư có thể phê duyệt kết quả lựa chọn nhà thầu cho từng phần hay không?",
        "options": {
            "A": "A: Không thể",
            "B": "B: Có thể nhưng phải bảo đảm điều kiện giá đề nghị trúng thầu không vượt giá gói thầu",
            "C": "C: Có thể nhưng phải bảo đảm tỷ lệ tiết kiệm tối thiểu 5%",
            "D": "D: Có thể nhưng phải bảo đảm điều kiện giá đề nghị trúng thầu không vượt giá của phần đó trong giá gói thầu"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 192: đối với gói thầu chia phần, chủ đầu tư có thể phê duyệt kết quả lựa chọn nhà thầu cho từng phần hay không? a: không thể b: có thể nhưng phải bảo đảm điều kiện giá đề nghị trúng thầu không vượt giá gói thầu c: có thể nhưng phải bảo đảm tỷ lệ tiết kiệm tối thiểu 5% d: có thể nhưng phải bảo đảm điều kiện giá đề nghị trúng thầu không vượt giá của phần đó trong giá gói thầu"
    },
    {
        "num": "193",
        "question": "Câu 193: Đối với gói thầu chia phần, trường hợp một phần của gói thầu không có nhà thầu tham dự thầu thì chủ đầu tư xử lý thế nào?",
        "options": {
            "A": "A: Tách phần đó ra thành gói thầu riêng biệt để tổ chức lựa chọn nhà thầu theo quy định",
            "B": "B: Hủy thầu",
            "C": "C: Đàm phán với nhà thầu trúng thầu của phần khác để thực hiện",
            "D": "D: Phương án B và C đều đúng"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 193: đối với gói thầu chia phần, trường hợp một phần của gói thầu không có nhà thầu tham dự thầu thì chủ đầu tư xử lý thế nào? a: tách phần đó ra thành gói thầu riêng biệt để tổ chức lựa chọn nhà thầu theo quy định b: hủy thầu c: đàm phán với nhà thầu trúng thầu của phần khác để thực hiện d: phương án b và c đều đúng"
    },
    {
        "num": "194",
        "question": "Câu 194: Thẩm quyền xử lý tình huống phức tạp trong đấu thầu?",
        "options": {
            "A": "A: Chủ đầu tư quyết định xử lý tình huống sau khi có ý kiến của người có thẩm quyền",
            "B": "B: Người có thẩm quyền quyết định xử lý tình huống sau khi có ý kiến của Tổ chuyên gia",
            "C": "C: Người có thẩm quyền quyết định xử lý tình huống sau khi có ý kiến của chủ đầu tư",
            "D": "D: Người có thẩm quyền quyết định xử lý tình huống sau khi có ý kiến của chủ đầu tư và Tổ chuyên gia"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 194: thẩm quyền xử lý tình huống phức tạp trong đấu thầu? a: chủ đầu tư quyết định xử lý tình huống sau khi có ý kiến của người có thẩm quyền b: người có thẩm quyền quyết định xử lý tình huống sau khi có ý kiến của tổ chuyên gia c: người có thẩm quyền quyết định xử lý tình huống sau khi có ý kiến của chủ đầu tư d: người có thẩm quyền quyết định xử lý tình huống sau khi có ý kiến của chủ đầu tư và tổ chuyên gia"
    },
    {
        "num": "195",
        "question": "Câu 195: Trường hợp một hoặc một số thành viên liên danh vi phạm hợp đồng, không còn năng lực để tiếp tục thực hiện hợp đồng, làm ảnh hưởng nghiêm trọng đến tiến độ, chất lượng, hiệu quả của gói thầu thì việc đánh giá uy tín của nhà thầu trong việc thực hiện hợp đồng được xử lý như nào?",
        "options": {
            "A": "A: Nhà thầu liên danh vi phạm hợp đồng bị coi là không hoàn thành hợp đồng và bị chủ đầu tư đăng tải thông tin nhà thầu liên danh vi phạm hợp đồng trên Hệ thống mạng đấu thầu quốc gia",
            "B": "B: Chỉ một hoặc một số thành viên liên danh vi phạm hợp đồng bị coi là không hoàn thành hợp đồng và bị chủ đầu tư đăng tải thông tin thành viên liên danh vi phạm hợp đồng trên Hệ thống mạng đấu thầu quốc gia",
            "C": "C: Chỉ một hoặc một số thành viên liên danh vi phạm hợp đồng bị coi là không hoàn thành hợp đồng và bị bên mời thầu đăng tải thông tin thành viên liên danh vi phạm hợp đồng trên Hệ thống mạng đấu thầu quốc gia",
            "D": "D: Nhà thầu liên danh vi phạm hợp đồng bị coi là không hoàn thành hợp đồng và bị bên mời thầu đăng tải thông tin nhà thầu liên danh vi phạm hợp đồng trên Hệ thống mạng đấu thầu quốc gia"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 195: trường hợp một hoặc một số thành viên liên danh vi phạm hợp đồng, không còn năng lực để tiếp tục thực hiện hợp đồng, làm ảnh hưởng nghiêm trọng đến tiến độ, chất lượng, hiệu quả của gói thầu thì việc đánh giá uy tín của nhà thầu trong việc thực hiện hợp đồng được xử lý như nào? a: nhà thầu liên danh vi phạm hợp đồng bị coi là không hoàn thành hợp đồng và bị chủ đầu tư đăng tải thông tin nhà thầu liên danh vi phạm hợp đồng trên hệ thống mạng đấu thầu quốc gia b: chỉ một hoặc một số thành viên liên danh vi phạm hợp đồng bị coi là không hoàn thành hợp đồng và bị chủ đầu tư đăng tải thông tin thành viên liên danh vi phạm hợp đồng trên hệ thống mạng đấu thầu quốc gia c: chỉ một hoặc một số thành viên liên danh vi phạm hợp đồng bị coi là không hoàn thành hợp đồng và bị bên mời thầu đăng tải thông tin thành viên liên danh vi phạm hợp đồng trên hệ thống mạng đấu thầu quốc gia d: nhà thầu liên danh vi phạm hợp đồng bị coi là không hoàn thành hợp đồng và bị bên mời thầu đăng tải thông tin nhà thầu liên danh vi phạm hợp đồng trên hệ thống mạng đấu thầu quốc gia"
    },
    {
        "num": "196",
        "question": "Câu 196: Trường hợp phải chấm dứt hợp đồng với nhà thầu vi phạm hợp đồng để thay thế nhà thầu mới thì phần công việc chưa thực hiện được áp dụng hình thức chỉ định thầu cho nhà thầu khác với giá trị được tính như nào?",
        "options": {
            "A": "A: Bằng giá trị ghi trong hợp đồng trừ đi giá trị của phần công việc đã thực hiện, được nghiệm thu trước đó",
            "B": "B: Bằng giá trị ghi trong hợp đồng được cập nhật giá tại thời điểm áp dụng hình thức chỉ định thầu trừ đi giá trị của phần công việc đã thực hiện, được nghiệm thu trước đó",
            "C": "C: Bằng giá trị của phần công việc còn lại được cập nhật giá tại thời điểm áp dụng hình thức chỉ định thầu",
            "D": "D: Bằng giá trị ghi trong hợp đồng trừ đi giá trị của phần công việc đã thực hiện trước đó theo dự toán được duyệt"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 196: trường hợp phải chấm dứt hợp đồng với nhà thầu vi phạm hợp đồng để thay thế nhà thầu mới thì phần công việc chưa thực hiện được áp dụng hình thức chỉ định thầu cho nhà thầu khác với giá trị được tính như nào? a: bằng giá trị ghi trong hợp đồng trừ đi giá trị của phần công việc đã thực hiện, được nghiệm thu trước đó b: bằng giá trị ghi trong hợp đồng được cập nhật giá tại thời điểm áp dụng hình thức chỉ định thầu trừ đi giá trị của phần công việc đã thực hiện, được nghiệm thu trước đó c: bằng giá trị của phần công việc còn lại được cập nhật giá tại thời điểm áp dụng hình thức chỉ định thầu d: bằng giá trị ghi trong hợp đồng trừ đi giá trị của phần công việc đã thực hiện trước đó theo dự toán được duyệt"
    },
    {
        "num": "197",
        "question": "Câu 197: Đối với nhà thầu liên danh, trường hợp trong quá trình thực hiện hợp đồng cần đẩy nhanh tiến độ thực hiện so với hợp đồng đã ký (cần sửa đổi hợp đồng) thì cần thực hiện như thế nào?",
        "options": {
            "A": "A: Các thành viên liên danh thỏa thuận, điều chỉnh về phạm vi công việc, tiến độ được rút ngắn và không phải thông báo cho chủ đầu tư",
            "B": "B: Các thành viên liên danh thỏa thuận, điều chỉnh về phạm vi công việc, tiến độ được rút ngắn và thông báo cho chủ đầu tư",
            "C": "C: Phải được người có thẩm quyền cho phép chủ đầu tư và nhà thầu thỏa thuận, điều chỉnh phạm vi công việc giữa các thành viên liên danh phù hợp với tiến độ hoặc tiến độ được rút ngắn",
            "D": "D: Chủ đầu tư và nhà thầu được thỏa thuận điều chỉnh phạm vi công việc giữa các thành viên liên danh phù hợp với tiến độ hoặc tiến độ được rút ngắn"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 197: đối với nhà thầu liên danh, trường hợp trong quá trình thực hiện hợp đồng cần đẩy nhanh tiến độ thực hiện so với hợp đồng đã ký (cần sửa đổi hợp đồng) thì cần thực hiện như thế nào? a: các thành viên liên danh thỏa thuận, điều chỉnh về phạm vi công việc, tiến độ được rút ngắn và không phải thông báo cho chủ đầu tư b: các thành viên liên danh thỏa thuận, điều chỉnh về phạm vi công việc, tiến độ được rút ngắn và thông báo cho chủ đầu tư c: phải được người có thẩm quyền cho phép chủ đầu tư và nhà thầu thỏa thuận, điều chỉnh phạm vi công việc giữa các thành viên liên danh phù hợp với tiến độ hoặc tiến độ được rút ngắn d: chủ đầu tư và nhà thầu được thỏa thuận điều chỉnh phạm vi công việc giữa các thành viên liên danh phù hợp với tiến độ hoặc tiến độ được rút ngắn"
    },
    {
        "num": "198",
        "question": "Câu 198: Trường hợp nhà thầu có nhân sự (ký kết hợp đồng lao động với nhà thầu tại thời điểm nhân sự thực hiện hành vi vi phạm) bị cơ quan điều tra kết luận có hành vi vi phạm quy định về đấu thầu gây hậu quả nghiêm trọng theo quy định pháp luật về hình sự nhằm mục đích cho nhà thầu trúng thầu nhưng nhân sự của nhà thầu chưa bị Tòa án kết án hoặc nhà thầu chưa bị người có thẩm quyền ra quyết định cấm tham gia hoạt động đấu thầu thì tại thời điểm này nhà thầu có được tham dự thầu hay không?",
        "options": {
            "A": "A: Nhà thầu không được tham dự thầu",
            "B": "B: Hồ sơ dự thầu, hồ sơ đề xuất của nhà thầu sẽ được mở nhưng không được xem xét, đánh giá",
            "C": "C: Hồ sơ dự thầu, hồ sơ đề xuất của nhà thầu không được mở thầu và trả lại theo nguyên trạng",
            "D": "D: Nhà thầu vẫn được tiếp tục tham dự thầu"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 198: trường hợp nhà thầu có nhân sự (ký kết hợp đồng lao động với nhà thầu tại thời điểm nhân sự thực hiện hành vi vi phạm) bị cơ quan điều tra kết luận có hành vi vi phạm quy định về đấu thầu gây hậu quả nghiêm trọng theo quy định pháp luật về hình sự nhằm mục đích cho nhà thầu trúng thầu nhưng nhân sự của nhà thầu chưa bị tòa án kết án hoặc nhà thầu chưa bị người có thẩm quyền ra quyết định cấm tham gia hoạt động đấu thầu thì tại thời điểm này nhà thầu có được tham dự thầu hay không? a: nhà thầu không được tham dự thầu b: hồ sơ dự thầu, hồ sơ đề xuất của nhà thầu sẽ được mở nhưng không được xem xét, đánh giá c: hồ sơ dự thầu, hồ sơ đề xuất của nhà thầu không được mở thầu và trả lại theo nguyên trạng d: nhà thầu vẫn được tiếp tục tham dự thầu"
    },
    {
        "num": "199",
        "question": "Câu 199: Trường hợp nào là một trong những điều kiện để chủ đầu tư chấp thuận đề xuất của nhà thầu trong quá trình thực hiện hợp đồng về việc thay đổi các hàng hóa có phiên bản sản xuất, năm sản xuất mới hơn so với hàng hóa ghi trong hợp đồng?",
        "options": {
            "A": "A: Hàng hóa thay thế có tính năng kỹ thuật, cấu hình, thông số và các yêu cầu kỹ thuật khác tương đương hoặc tốt hơn hàng hóa ghi trong hợp đồng nhưng bắt buộc phải cùng hãng sản xuất và xuất xứ",
            "B": "B: Hàng hóa thay thế có tính năng kỹ thuật, cấu hình, thông số và các yêu cầu kỹ thuật khác tương đương hoặc tốt hơn hàng hóa ghi trong hợp đồng, phải cùng hãng sản xuất nhưng không bắt buộc cùng xuất xứ",
            "C": "C: Hàng hóa thay thế có tính năng kỹ thuật, cấu hình, thông số và các yêu cầu kỹ thuật khác tương đương hoặc tốt hơn hàng hóa ghi trong hợp đồng, phải cùng xuất xứ nhưng không bắt buộc cùng hãng sản xuất",
            "D": "D: Hàng hóa thay thế có tính năng kỹ thuật, cấu hình, thông số và các yêu cầu kỹ thuật khác tương đương hoặc tốt hơn hàng hóa ghi trong hợp đồng nhưng không bắt buộc cùng hãng sản xuất và cùng xuất xứ"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 199: trường hợp nào là một trong những điều kiện để chủ đầu tư chấp thuận đề xuất của nhà thầu trong quá trình thực hiện hợp đồng về việc thay đổi các hàng hóa có phiên bản sản xuất, năm sản xuất mới hơn so với hàng hóa ghi trong hợp đồng? a: hàng hóa thay thế có tính năng kỹ thuật, cấu hình, thông số và các yêu cầu kỹ thuật khác tương đương hoặc tốt hơn hàng hóa ghi trong hợp đồng nhưng bắt buộc phải cùng hãng sản xuất và xuất xứ b: hàng hóa thay thế có tính năng kỹ thuật, cấu hình, thông số và các yêu cầu kỹ thuật khác tương đương hoặc tốt hơn hàng hóa ghi trong hợp đồng, phải cùng hãng sản xuất nhưng không bắt buộc cùng xuất xứ c: hàng hóa thay thế có tính năng kỹ thuật, cấu hình, thông số và các yêu cầu kỹ thuật khác tương đương hoặc tốt hơn hàng hóa ghi trong hợp đồng, phải cùng xuất xứ nhưng không bắt buộc cùng hãng sản xuất d: hàng hóa thay thế có tính năng kỹ thuật, cấu hình, thông số và các yêu cầu kỹ thuật khác tương đương hoặc tốt hơn hàng hóa ghi trong hợp đồng nhưng không bắt buộc cùng hãng sản xuất và cùng xuất xứ"
    },
    {
        "num": "200",
        "question": "Câu 200: Trường hợp gói thầu có tính chất đặc thù và áp dụng hình thức chỉ định thầu hoặc lựa chọn nhà thầu trong trường hợp đặc biệt, nhà thầu nước ngoài có yêu cầu ràng buộc chỉ ký hợp đồng khi không phải đăng ký trên Hệ thống mạng đấu thầu quốc gia thì chủ đầu tư xử lý như thế nào?",
        "options": {
            "A": "A: Không cần yêu cầu nhà thầu nước ngoài đăng ký khi đăng tải kết quả lựa chọn nhà thầu",
            "B": "B: Yêu cầu nhà thầu nước ngoài đăng ký khi đăng tải kết quả lựa chọn nhà thầu",
            "C": "C: Nhà thầu không được chấp nhận và bị loại",
            "D": "D: Hủy thầu"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 200: trường hợp gói thầu có tính chất đặc thù và áp dụng hình thức chỉ định thầu hoặc lựa chọn nhà thầu trong trường hợp đặc biệt, nhà thầu nước ngoài có yêu cầu ràng buộc chỉ ký hợp đồng khi không phải đăng ký trên hệ thống mạng đấu thầu quốc gia thì chủ đầu tư xử lý như thế nào? a: không cần yêu cầu nhà thầu nước ngoài đăng ký khi đăng tải kết quả lựa chọn nhà thầu b: yêu cầu nhà thầu nước ngoài đăng ký khi đăng tải kết quả lựa chọn nhà thầu c: nhà thầu không được chấp nhận và bị loại d: hủy thầu"
    },
    {
        "num": "201",
        "question": "Câu 201: Đối với trường hợp hủy thầu thì phải thực hiện giải pháp nào sau đây?",
        "options": {
            "A": "A: Phải điều chỉnh thời gian bắt đầu tổ chức lựa chọn nhà thầu trong kế hoạch lựa chọn nhà thầu",
            "B": "B: Phải điều chỉnh thời gian thực hiện gói thầu trong kế hoạch lựa chọn nhà thầu",
            "C": "C: Không phải điều chỉnh thời gian bắt đầu tổ chức lựa chọn nhà thầu trong kế hoạch lựa chọn nhà thầu",
            "D": "D: Tất cả các đáp án trên đều không đúng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 201: đối với trường hợp hủy thầu thì phải thực hiện giải pháp nào sau đây? a: phải điều chỉnh thời gian bắt đầu tổ chức lựa chọn nhà thầu trong kế hoạch lựa chọn nhà thầu b: phải điều chỉnh thời gian thực hiện gói thầu trong kế hoạch lựa chọn nhà thầu c: không phải điều chỉnh thời gian bắt đầu tổ chức lựa chọn nhà thầu trong kế hoạch lựa chọn nhà thầu d: tất cả các đáp án trên đều không đúng"
    },
    {
        "num": "202",
        "question": "Câu 202: Hủy thầu được thực hiện trong thời gian nào?",
        "options": {
            "A": "A: Từ ngày có thời điểm đóng thầu đến khi có kết quả lựa chọn nhà thầu",
            "B": "B: Từ ngày phát hành hồ sơ mời sơ tuyển, hồ sơ mời quan tâm, hồ sơ mời thầu, hồ sơ yêu cầu đến trước khi ký kết hợp đồng, thỏa thuận khung đối với mua sắm tập trung",
            "C": "C: Từ ngày có thời điểm đóng thầu đến khi ký kết hợp đồng, thỏa thuận khung đối với mua sắm tập trung",
            "D": "D: Từ ngày phát hành hồ sơ mời sơ tuyển, hồ sơ mời quan tâm, hồ sơ mời thầu, hồ sơ yêu cầu kể cả sau khi đã ký hợp đồng"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 202: hủy thầu được thực hiện trong thời gian nào? a: từ ngày có thời điểm đóng thầu đến khi có kết quả lựa chọn nhà thầu b: từ ngày phát hành hồ sơ mời sơ tuyển, hồ sơ mời quan tâm, hồ sơ mời thầu, hồ sơ yêu cầu đến trước khi ký kết hợp đồng, thỏa thuận khung đối với mua sắm tập trung c: từ ngày có thời điểm đóng thầu đến khi ký kết hợp đồng, thỏa thuận khung đối với mua sắm tập trung d: từ ngày phát hành hồ sơ mời sơ tuyển, hồ sơ mời quan tâm, hồ sơ mời thầu, hồ sơ yêu cầu kể cả sau khi đã ký hợp đồng"
    },
    {
        "num": "203",
        "question": "Câu 203: Đối với gói thầu tổ chức lựa chọn nhà thầu qua mạng, trường hợp trong quá trình đánh giá E-HSDT mà chưa có kết quả lựa chọn nhà thầu, nhà thầu có tên trong biên bản mở thầu bị khóa tài khoản theo quy định của pháp luật về đấu thầu thì chủ đầu tư xử lý như thế nào?",
        "options": {
            "A": "A: Yêu cầu nhà thầu thực hiện các thủ tục để mở khóa tài khoản làm cơ sở xem xét, đánh giá E-HSDT của nhà thầu",
            "B": "B: Tiếp tục xem xét, đánh giá E-HSDT của nhà thầu",
            "C": "C: Không tiếp tục xem xét, đánh giá E-HSDT của nhà thầu",
            "D": "D: Tiếp tục xem xét, đánh giá E-HSDT của nhà thầu và yêu cầu nhà thầu thực hiện các thủ tục để mở khóa tài khoản trước khi phê duyệt kết quả lựa chọn nhà thầu"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 203: đối với gói thầu tổ chức lựa chọn nhà thầu qua mạng, trường hợp trong quá trình đánh giá e-hsdt mà chưa có kết quả lựa chọn nhà thầu, nhà thầu có tên trong biên bản mở thầu bị khóa tài khoản theo quy định của pháp luật về đấu thầu thì chủ đầu tư xử lý như thế nào? a: yêu cầu nhà thầu thực hiện các thủ tục để mở khóa tài khoản làm cơ sở xem xét, đánh giá e-hsdt của nhà thầu b: tiếp tục xem xét, đánh giá e-hsdt của nhà thầu c: không tiếp tục xem xét, đánh giá e-hsdt của nhà thầu d: tiếp tục xem xét, đánh giá e-hsdt của nhà thầu và yêu cầu nhà thầu thực hiện các thủ tục để mở khóa tài khoản trước khi phê duyệt kết quả lựa chọn nhà thầu"
    },
    {
        "num": "204",
        "question": "Câu 204: Đối với gói thầu xây lắp, dịch vụ phi tư vấn, dịch vụ tư vấn áp dụng đấu thầu trước quy định tại Điều 42 của Luật Đấu thầu, trường hợp dự án được phê duyệt có các nội dung dẫn đến tăng giá gói thầu (hoặc tăng dự toán nếu dự toán được phê duyệt sau khi phê duyệt kế hoạch lựa chọn nhà thầu) từ 30% trở lên hoặc thay đổi tiêu chuẩn đánh giá quan trọng về kỹ thuật hoặc thay đổi cấp công trình quy định trong hồ sơ mời thầu đã phát hành thì chủ đầu tư xử lý như thế nào?",
        "options": {
            "A": "A: Tiếp tục đánh giá hồ sơ dự thầu trong trường hợp đã mở thầu",
            "B": "B: Được sửa đổi và phát hành bổ sung hồ sơ mời thầu trong trường hợp chưa mở thầu",
            "C": "C: Được sửa đổi, bổ sung khối lượng công việc, hoàn thiện để ký kết hợp đồng với nhà thầu",
            "D": "D: Hủy thầu"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 204: đối với gói thầu xây lắp, dịch vụ phi tư vấn, dịch vụ tư vấn áp dụng đấu thầu trước quy định tại điều 42 của luật đấu thầu, trường hợp dự án được phê duyệt có các nội dung dẫn đến tăng giá gói thầu (hoặc tăng dự toán nếu dự toán được phê duyệt sau khi phê duyệt kế hoạch lựa chọn nhà thầu) từ 30% trở lên hoặc thay đổi tiêu chuẩn đánh giá quan trọng về kỹ thuật hoặc thay đổi cấp công trình quy định trong hồ sơ mời thầu đã phát hành thì chủ đầu tư xử lý như thế nào? a: tiếp tục đánh giá hồ sơ dự thầu trong trường hợp đã mở thầu b: được sửa đổi và phát hành bổ sung hồ sơ mời thầu trong trường hợp chưa mở thầu c: được sửa đổi, bổ sung khối lượng công việc, hoàn thiện để ký kết hợp đồng với nhà thầu d: hủy thầu"
    },
    {
        "num": "205",
        "question": "Câu 205: Trường hợp nhà thầu trúng thầu không tiến hành hoàn thiện, ký kết hợp đồng hoặc tại thời điểm ký kết hợp đồng, nhà thầu trúng thầu không đáp ứng yêu cầu về năng lực kỹ thuật, tài chính quy định tại khoản 2 Điều 66 của Luật Đấu thầu thì chủ đầu tư xử lý như thế nào trong trường hợp này?",
        "options": {
            "A": "A: Hủy quyết định phê duyệt kết quả lựa chọn nhà thầu trúng thầu",
            "B": "B: Hủy thầu",
            "C": "C: Không công nhận kết quả lựa chọn nhà thầu",
            "D": "D: Đình chỉ cuộc thầu"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 205: trường hợp nhà thầu trúng thầu không tiến hành hoàn thiện, ký kết hợp đồng hoặc tại thời điểm ký kết hợp đồng, nhà thầu trúng thầu không đáp ứng yêu cầu về năng lực kỹ thuật, tài chính quy định tại khoản 2 điều 66 của luật đấu thầu thì chủ đầu tư xử lý như thế nào trong trường hợp này? a: hủy quyết định phê duyệt kết quả lựa chọn nhà thầu trúng thầu b: hủy thầu c: không công nhận kết quả lựa chọn nhà thầu d: đình chỉ cuộc thầu"
    },
    {
        "num": "206",
        "question": "Câu 206: Trường hợp nào sau đây, chủ đầu tư và nhà thầu liên danh được thỏa thuận điều chỉnh phạm vi công việc giữa các thành viên liên danh?",
        "options": {
            "A": "A: Khi một thành viên liên danh không muốn tiếp tục thực hiện phần việc đã cam kết",
            "B": "B: Khi chủ đầu tư thấy một thành viên trong liên danh thực hiện tốt nên muốn điều chuyển toàn bộ phần việc cho thành viên liên danh đó",
            "C": "C: Khi cần đẩy nhanh tiến độ thực hiện hợp đồng hoặc do điều kiện khách quan không phải lỗi của nhà thầu làm ảnh hưởng tiến độ",
            "D": "D: Khi một thành viên liên danh đề nghị chuyển nhượng phần việc để tiết kiệm chi phí"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 206: trường hợp nào sau đây, chủ đầu tư và nhà thầu liên danh được thỏa thuận điều chỉnh phạm vi công việc giữa các thành viên liên danh? a: khi một thành viên liên danh không muốn tiếp tục thực hiện phần việc đã cam kết b: khi chủ đầu tư thấy một thành viên trong liên danh thực hiện tốt nên muốn điều chuyển toàn bộ phần việc cho thành viên liên danh đó c: khi cần đẩy nhanh tiến độ thực hiện hợp đồng hoặc do điều kiện khách quan không phải lỗi của nhà thầu làm ảnh hưởng tiến độ d: khi một thành viên liên danh đề nghị chuyển nhượng phần việc để tiết kiệm chi phí"
    },
    {
        "num": "207",
        "question": "Câu 207: Gói thầu EC có giá dự thầu sau sửa lỗi, hiệu chỉnh sai lệch, trừ đi giá trị giảm giá bằng 85% giá gói thầu thì chủ đầu tư có thể quy định giá trị bảo đảm thực hiện hợp đồng ở mức 15% hay không?",
        "options": {
            "A": "A: Không được quy định",
            "B": "B: Có thể quy định nhưng phải được sự đồng ý của nhà thầu",
            "C": "C: Chủ đầu tư quyết định để ngừa rủi ro cho quá trình thực hiện",
            "D": "D: Có thể quy định nhưng phải được người có thẩm quyền chấp thuận"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 207: gói thầu ec có giá dự thầu sau sửa lỗi, hiệu chỉnh sai lệch, trừ đi giá trị giảm giá bằng 85% giá gói thầu thì chủ đầu tư có thể quy định giá trị bảo đảm thực hiện hợp đồng ở mức 15% hay không? a: không được quy định b: có thể quy định nhưng phải được sự đồng ý của nhà thầu c: chủ đầu tư quyết định để ngừa rủi ro cho quá trình thực hiện d: có thể quy định nhưng phải được người có thẩm quyền chấp thuận"
    },
    {
        "num": "208",
        "question": "Câu 208: Đối với gói thầu hỗn hợp có yêu cầu đặc thù về kỹ thuật chỉ có một số nhà thầu đáp ứng yêu cầu của gói thầu áp dụng bước thương thảo hợp đồng, trường hợp nhà thầu xếp hạng thứ nhất (danh sách xếp hạng có 03 nhà thầu) không tiến hành thương thảo, không ký biên bản thương thảo, thương thảo không thành công thì chủ đầu tư thực hiện bước tiếp theo như thế nào?",
        "options": {
            "A": "A: Mời nhà thầu xếp hạng tiếp theo vào thương thảo hợp đồng",
            "B": "B: Hủy thầu",
            "C": "C: Cho phép các nhà thầu còn lại chào lại giá dự thầu",
            "D": "D: Mời nhà thầu xếp hạng tiếp theo vào hoàn thiện hợp đồng"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 208: đối với gói thầu hỗn hợp có yêu cầu đặc thù về kỹ thuật chỉ có một số nhà thầu đáp ứng yêu cầu của gói thầu áp dụng bước thương thảo hợp đồng, trường hợp nhà thầu xếp hạng thứ nhất (danh sách xếp hạng có 03 nhà thầu) không tiến hành thương thảo, không ký biên bản thương thảo, thương thảo không thành công thì chủ đầu tư thực hiện bước tiếp theo như thế nào? a: mời nhà thầu xếp hạng tiếp theo vào thương thảo hợp đồng b: hủy thầu c: cho phép các nhà thầu còn lại chào lại giá dự thầu d: mời nhà thầu xếp hạng tiếp theo vào hoàn thiện hợp đồng"
    },
    {
        "num": "209",
        "question": "Câu 209: Đối với gói thầu xây lắp áp dụng đấu thầu quốc tế, trường hợp nhà thầu xếp thứ nhất có hồ sơ dự thầu không cân bằng (có đơn giá chào cao hơn đáng kể so với đơn giá tương ứng trong dự toán gói thầu ở các hạng mục công việc có các yêu cầu kỹ thuật đơn giản, dễ thực hiện, hạng mục công việc có khả năng phát sinh khối lượng ngoài khối lượng trong bảng giá dự thầu và có đơn giá chào thấp hơn đáng kể so với đơn giá tương ứng trong dự toán gói thầu ở các hạng mục công việc phức tạp, khó thực hiện) thì chủ đầu tư có thể xử lý thế nào?",
        "options": {
            "A": "A: Yêu cầu nhà thầu làm rõ bằng văn bản về các chi phí cấu thành giá dự thầu",
            "B": "B: Có thể quy định giá trị bảo đảm thực hiện hợp đồng lớn hơn 10% nhưng không quá 30% giá hợp đồng để đề phòng rủi ro",
            "C": "C: Mời nhà thầu chào lại giá",
            "D": "D: Phương án A và B đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 209: đối với gói thầu xây lắp áp dụng đấu thầu quốc tế, trường hợp nhà thầu xếp thứ nhất có hồ sơ dự thầu không cân bằng (có đơn giá chào cao hơn đáng kể so với đơn giá tương ứng trong dự toán gói thầu ở các hạng mục công việc có các yêu cầu kỹ thuật đơn giản, dễ thực hiện, hạng mục công việc có khả năng phát sinh khối lượng ngoài khối lượng trong bảng giá dự thầu và có đơn giá chào thấp hơn đáng kể so với đơn giá tương ứng trong dự toán gói thầu ở các hạng mục công việc phức tạp, khó thực hiện) thì chủ đầu tư có thể xử lý thế nào? a: yêu cầu nhà thầu làm rõ bằng văn bản về các chi phí cấu thành giá dự thầu b: có thể quy định giá trị bảo đảm thực hiện hợp đồng lớn hơn 10% nhưng không quá 30% giá hợp đồng để đề phòng rủi ro c: mời nhà thầu chào lại giá d: phương án a và b đều đúng"
    },
    {
        "num": "210",
        "question": "Câu 210: Trường hợp xí nghiệp X được tách ra khỏi pháp nhân theo quy định của pháp luật về dân sự thì nhà thầu tiếp nhận xí nghiệp X có được kế thừa năng lực, kinh nghiệm của xí nghiệp hay không?",
        "options": {
            "A": "A: Không được kế thừa năng lực, kinh nghiệm của xí nghiệp X",
            "B": "B: Được kế thừa năng lực, kinh nghiệm của xí nghiệp X",
            "C": "C: Chỉ được kế thừa về kinh nghiệm của xí nghiệp X",
            "D": "D: Chỉ được kế thừa về năng lực của xí nghiệp X"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 210: trường hợp xí nghiệp x được tách ra khỏi pháp nhân theo quy định của pháp luật về dân sự thì nhà thầu tiếp nhận xí nghiệp x có được kế thừa năng lực, kinh nghiệm của xí nghiệp hay không? a: không được kế thừa năng lực, kinh nghiệm của xí nghiệp x b: được kế thừa năng lực, kinh nghiệm của xí nghiệp x c: chỉ được kế thừa về kinh nghiệm của xí nghiệp x d: chỉ được kế thừa về năng lực của xí nghiệp x"
    },
    {
        "num": "211",
        "question": "Câu 211: Trong quá trình thực hiện hợp đồng của nhà thầu liên danh A-B, nhà thầu B không còn năng lực để tiếp tục thực hiện hợp đồng, làm ảnh hưởng nghiêm trọng đến tiến độ, chất lượng, hiệu quả của gói thầu. Trong trường hợp này, bảo đảm thực hiện hợp đồng của nhà thầu xử lý như thế nào?",
        "options": {
            "A": "A: Không tịch thu giá trị bảo đảm thực hiện hợp đồng của nhà thầu A-B",
            "B": "B: Tịch thu giá trị bảo đảm thực hiện hợp đồng của tất cả thành viên liên danh trong trường hợp phần công việc còn lại của các thành viên liên danh vi phạm hợp đồng được tách thành gói thầu riêng để lựa chọn nhà thầu",
            "C": "C: Chỉ tịch thu giá trị bảo đảm thực hiện hợp đồng của nhà thầu B nếu nhà thầu A có đủ năng lực, kinh nghiệm đảm nhận phần công việc còn lại của nhà thầu B",
            "D": "D: Phương án B và C đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 211: trong quá trình thực hiện hợp đồng của nhà thầu liên danh a-b, nhà thầu b không còn năng lực để tiếp tục thực hiện hợp đồng, làm ảnh hưởng nghiêm trọng đến tiến độ, chất lượng, hiệu quả của gói thầu. trong trường hợp này, bảo đảm thực hiện hợp đồng của nhà thầu xử lý như thế nào? a: không tịch thu giá trị bảo đảm thực hiện hợp đồng của nhà thầu a-b b: tịch thu giá trị bảo đảm thực hiện hợp đồng của tất cả thành viên liên danh trong trường hợp phần công việc còn lại của các thành viên liên danh vi phạm hợp đồng được tách thành gói thầu riêng để lựa chọn nhà thầu c: chỉ tịch thu giá trị bảo đảm thực hiện hợp đồng của nhà thầu b nếu nhà thầu a có đủ năng lực, kinh nghiệm đảm nhận phần công việc còn lại của nhà thầu b d: phương án b và c đều đúng"
    },
    {
        "num": "212",
        "question": "Câu 212: Đối với gói thầu mua sắm thiết bị y tế, tổ chức đấu thầu rộng rãi qua mạng gói thầu mua sắm thiết bị y tế, trường hợp nhà thầu dự thầu không đề xuất cụ thể ký mã hiệu, nhãn hiệu, xuất xứ, hãng sản xuất thì xử lý như thế nào?",
        "options": {
            "A": "A: Chủ đầu tư yêu cầu nhà thầu bổ sung, làm rõ E-HSDT",
            "B": "B: Chủ đầu tư tiếp tục đánh giá E-HSDT, trường hợp nhà thầu xếp thứ nhất thì yêu cầu nhà thầu bổ sung thông tin để hoàn thiện hợp đồng",
            "C": "C: E-HSDT của nhà thầu bị đánh giá không đáp ứng và bị loại",
            "D": "D: Xin ý kiến người có thẩm quyền để xử lý tình huống trong đấu thầu"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 212: đối với gói thầu mua sắm thiết bị y tế, tổ chức đấu thầu rộng rãi qua mạng gói thầu mua sắm thiết bị y tế, trường hợp nhà thầu dự thầu không đề xuất cụ thể ký mã hiệu, nhãn hiệu, xuất xứ, hãng sản xuất thì xử lý như thế nào? a: chủ đầu tư yêu cầu nhà thầu bổ sung, làm rõ e-hsdt b: chủ đầu tư tiếp tục đánh giá e-hsdt, trường hợp nhà thầu xếp thứ nhất thì yêu cầu nhà thầu bổ sung thông tin để hoàn thiện hợp đồng c: e-hsdt của nhà thầu bị đánh giá không đáp ứng và bị loại d: xin ý kiến người có thẩm quyền để xử lý tình huống trong đấu thầu"
    },
    {
        "num": "213",
        "question": "Câu 213: Nhận định nào sau đây đúng về văn bản điện tử trên Hệ thống mạng đấu thầu quốc gia?",
        "options": {
            "A": "A: Văn bản điện tử trên Hệ thống có giá trị theo quy định của pháp luật về giao dịch điện tử, làm cơ sở đối chiếu, so sánh, xác thực thông tin phục vụ công tác đánh giá, thẩm định, thanh tra, kiểm tra, kiểm toán và giải ngân",
            "B": "B: Thời điểm gửi, nhận văn bản điện tử được xác định căn cứ theo thời gian thực ghi lại trên Hệ thống",
            "C": "C: Khi gửi hồ sơ thanh quyết toán đến Kho bạc Nhà nước, nhà thầu không phải cung cấp thông tin, tài liệu cho Kho bạc Nhà nước đối với các thông tin, tài liệu là văn bản điện tử trên Hệ thống",
            "D": "D: Cả 3 phương án trên đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 213: nhận định nào sau đây đúng về văn bản điện tử trên hệ thống mạng đấu thầu quốc gia? a: văn bản điện tử trên hệ thống có giá trị theo quy định của pháp luật về giao dịch điện tử, làm cơ sở đối chiếu, so sánh, xác thực thông tin phục vụ công tác đánh giá, thẩm định, thanh tra, kiểm tra, kiểm toán và giải ngân b: thời điểm gửi, nhận văn bản điện tử được xác định căn cứ theo thời gian thực ghi lại trên hệ thống c: khi gửi hồ sơ thanh quyết toán đến kho bạc nhà nước, nhà thầu không phải cung cấp thông tin, tài liệu cho kho bạc nhà nước đối với các thông tin, tài liệu là văn bản điện tử trên hệ thống d: cả 3 phương án trên đều đúng"
    },
    {
        "num": "214",
        "question": "Câu 214: Tài khoản nghiệp vụ trên Hệ thống mạng đấu thầu quốc gia là gì?",
        "options": {
            "A": "A: T ài khoản do người sử dụng đăng ký và được phê duyệt trên Hệ thống mạng đấu thầu quốc gia",
            "B": "B: Tài khoản do Trung tâm Đấu thầu qua mạng quốc gia cấp phép theo quy định",
            "C": "C: Tài khoản do Tài khoản tham gia hệ thống tạo ra",
            "D": "D: P hương án A và B đều đúng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 214: tài khoản nghiệp vụ trên hệ thống mạng đấu thầu quốc gia là gì? a: t ài khoản do người sử dụng đăng ký và được phê duyệt trên hệ thống mạng đấu thầu quốc gia b: tài khoản do trung tâm đấu thầu qua mạng quốc gia cấp phép theo quy định c: tài khoản do tài khoản tham gia hệ thống tạo ra d: p hương án a và b đều đúng"
    },
    {
        "num": "215",
        "question": "Câu 215: Nhà thầu có trách nhiệm kê khai thông tin nào trên Hệ thống mạng đấu thầu quốc gia?",
        "options": {
            "A": "A: Thông tin về uy tín của nhà thầu trong việc tham dự thầu",
            "B": "B: Thông tin về vi phạm của nhà thầu",
            "C": "C: Thông tin về năng lực, kinh nghiệm của nhà thầu",
            "D": "D: Cả 3 phương án trên đều đúng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 215: nhà thầu có trách nhiệm kê khai thông tin nào trên hệ thống mạng đấu thầu quốc gia? a: thông tin về uy tín của nhà thầu trong việc tham dự thầu b: thông tin về vi phạm của nhà thầu c: thông tin về năng lực, kinh nghiệm của nhà thầu d: cả 3 phương án trên đều đúng"
    },
    {
        "num": "216",
        "question": "Câu 216: Ai chịu trách nhiệm đăng tải thông tin chủ yếu của hợp đồng trên Hệ thống mạng đấu thầu quốc gia?",
        "options": {
            "A": "A: Bên mời thầu",
            "B": "B: Tổ chuyên gia",
            "C": "C: Tư vấn đấu thầu",
            "D": "D: Chủ đầu tư"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 216: ai chịu trách nhiệm đăng tải thông tin chủ yếu của hợp đồng trên hệ thống mạng đấu thầu quốc gia? a: bên mời thầu b: tổ chuyên gia c: tư vấn đấu thầu d: chủ đầu tư"
    },
    {
        "num": "217",
        "question": "Câu 217: Trong đấu thầu qua mạng, nhà thầu tư vấn đấu thầu bị khoá tài khoản trong vòng 06 tháng khi thực hiện hành vi nào sau đây?",
        "options": {
            "A": "A: Tham gia vào quá trình lập và đánh giá E-HSMT",
            "B": "B: Tham gia vào quá trình thẩm định hồ sơ mời thầu và kết quả lựa chọn nhà thầu",
            "C": "C: Thay chủ đầu tư đăng tải các nội dung thuộc trách nhiệm đăng tải của chủ đầu tư",
            "D": "D: Đăng tải thông tin về năng lực, kinh nghiệm của mình trên Hệ thống mạng đấu thầu quốc gia"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 217: trong đấu thầu qua mạng, nhà thầu tư vấn đấu thầu bị khoá tài khoản trong vòng 06 tháng khi thực hiện hành vi nào sau đây? a: tham gia vào quá trình lập và đánh giá e-hsmt b: tham gia vào quá trình thẩm định hồ sơ mời thầu và kết quả lựa chọn nhà thầu c: thay chủ đầu tư đăng tải các nội dung thuộc trách nhiệm đăng tải của chủ đầu tư d: đăng tải thông tin về năng lực, kinh nghiệm của mình trên hệ thống mạng đấu thầu quốc gia"
    },
    {
        "num": "218",
        "question": "Câu 218: Chủ đầu tư có trách nhiệm đăng tải thông tin chủ yếu của hợp đồng trên Hệ thống đấu thầu qua mạng quốc gia chậm nhất là?",
        "options": {
            "A": "A: 05 ngày làm việc kể từ ngày ký kết hợp đồng",
            "B": "B: 05 ngày làm việc kể từ ngày hợp đồng có hiệu lực",
            "C": "C: 05 ngày kể từ ngày hợp đồng có hiệu lực",
            "D": "D: 05 ngày làm việc kể từ ngày nhà thầu nộp bảo đảm thực hiện hợp đồng"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 218: chủ đầu tư có trách nhiệm đăng tải thông tin chủ yếu của hợp đồng trên hệ thống đấu thầu qua mạng quốc gia chậm nhất là? a: 05 ngày làm việc kể từ ngày ký kết hợp đồng b: 05 ngày làm việc kể từ ngày hợp đồng có hiệu lực c: 05 ngày kể từ ngày hợp đồng có hiệu lực d: 05 ngày làm việc kể từ ngày nhà thầu nộp bảo đảm thực hiện hợp đồng"
    },
    {
        "num": "219",
        "question": "Câu 219: Danh sách nhà thầu có hành vi vi phạm và bị đánh giá về uy tín được đăng tải trên Hệ thống mạng đấu thầu quốc gia như thế nào?",
        "options": {
            "A": "A: Tổ chuyên gia đăng tải trong thời hạn 03 ngày làm việc kể từ ngày nhà thầu có hành vi vi phạm",
            "B": "B: Bên mời thầu đăng tải trong thời hạn 05 ngày làm việc kể từ ngày nhà thầu có hành vi vi phạm",
            "C": "C: Chủ đầu tư đăng tải trong thời hạn 07 ngày làm việc kể từ ngày nhà thầu có hành vi vi phạm",
            "D": "D: Người có thẩm quyền đăng tải trong thời hạn 05 ngày làm việc kể từ ngày nhà thầu có hành vi vi phạm"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 219: danh sách nhà thầu có hành vi vi phạm và bị đánh giá về uy tín được đăng tải trên hệ thống mạng đấu thầu quốc gia như thế nào? a: tổ chuyên gia đăng tải trong thời hạn 03 ngày làm việc kể từ ngày nhà thầu có hành vi vi phạm b: bên mời thầu đăng tải trong thời hạn 05 ngày làm việc kể từ ngày nhà thầu có hành vi vi phạm c: chủ đầu tư đăng tải trong thời hạn 07 ngày làm việc kể từ ngày nhà thầu có hành vi vi phạm d: người có thẩm quyền đăng tải trong thời hạn 05 ngày làm việc kể từ ngày nhà thầu có hành vi vi phạm"
    },
    {
        "num": "220",
        "question": "Câu 220: Chủ thể nào sau đây được gia hạn thời điểm đóng thầu trên Hệ thống mạng đấu thầu quốc gia?",
        "options": {
            "A": "A: Người có thẩm quyền",
            "B": "B: Chủ đầu tư",
            "C": "C: Tổ chuyên gia",
            "D": "D: Tư vấn đấu thầu"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 220: chủ thể nào sau đây được gia hạn thời điểm đóng thầu trên hệ thống mạng đấu thầu quốc gia? a: người có thẩm quyền b: chủ đầu tư c: tổ chuyên gia d: tư vấn đấu thầu"
    },
    {
        "num": "221",
        "question": "Câu 221: Chọn phương án đúng về thời gian áp dụng mua sắm trực tuyến đối với các hạng mục trong danh mục hàng hóa, dịch vụ mua sắm tập trung?",
        "options": {
            "A": "A: Thời gian áp dụng là thời gian thực hiện hợp đồng trong trường hợp không ký thỏa thuận khung nhưng không quá 24 tháng kể từ ngày hợp đồng có hiệu lực hoặc thời gian có hiệu lực của thỏa thuận khung",
            "B": "B: Thời gian áp dụng là 24 tháng kể từ ngày kết quả lựa chọn nhà thầu được đăng tải trên Hệ thống mạng đấu thầu quốc gia trong trường hợp hợp đồng, thỏa thuận khung chưa được công khai",
            "C": "C: Thời gian áp dụng là 24 tháng kể từ ngày kết quả lựa chọn nhà thầu được đăng tải trên Hệ thống mạng đấu thầu quốc gia",
            "D": "D: Phương án A và B đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 221: chọn phương án đúng về thời gian áp dụng mua sắm trực tuyến đối với các hạng mục trong danh mục hàng hóa, dịch vụ mua sắm tập trung? a: thời gian áp dụng là thời gian thực hiện hợp đồng trong trường hợp không ký thỏa thuận khung nhưng không quá 24 tháng kể từ ngày hợp đồng có hiệu lực hoặc thời gian có hiệu lực của thỏa thuận khung b: thời gian áp dụng là 24 tháng kể từ ngày kết quả lựa chọn nhà thầu được đăng tải trên hệ thống mạng đấu thầu quốc gia trong trường hợp hợp đồng, thỏa thuận khung chưa được công khai c: thời gian áp dụng là 24 tháng kể từ ngày kết quả lựa chọn nhà thầu được đăng tải trên hệ thống mạng đấu thầu quốc gia d: phương án a và b đều đúng"
    },
    {
        "num": "222",
        "question": "Câu 222: Công việc nào sau đây phải thực hiện trên Hệ thống mạng đấu thầu quốc gia?",
        "options": {
            "A": "A: Lập E-HSMT",
            "B": "B: Trình phê duyệt E-HSMT, phê duyệt E-HSMT",
            "C": "C: Phê duyệt kết quả lựa chọn nhà thầu",
            "D": "D: Tất cả các phương án trên đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 222: công việc nào sau đây phải thực hiện trên hệ thống mạng đấu thầu quốc gia? a: lập e-hsmt b: trình phê duyệt e-hsmt, phê duyệt e-hsmt c: phê duyệt kết quả lựa chọn nhà thầu d: tất cả các phương án trên đều đúng"
    },
    {
        "num": "223",
        "question": "Câu 223: Đối với đấu thầu qua mạng, việc trả lời yêu cầu làm rõ E-HSMT được thực hiện theo phương án nào?",
        "options": {
            "A": "A: Do tổ chuyên gia thực hiện bằng văn bản",
            "B": "B: Do tổ chuyên gia thực hiện trên Hệ thống mạng đấu thầu quốc gia",
            "C": "C: Do tư vấn đấu thầu thực hiện bằng tài khoản của đơn vị tư vấn trên Hệ thống mạng đấu thầu quốc gia",
            "D": "D: Do Chủ đầu tư thực hiện trên Hệ thống mạng đấu thầu quốc gia"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 223: đối với đấu thầu qua mạng, việc trả lời yêu cầu làm rõ e-hsmt được thực hiện theo phương án nào? a: do tổ chuyên gia thực hiện bằng văn bản b: do tổ chuyên gia thực hiện trên hệ thống mạng đấu thầu quốc gia c: do tư vấn đấu thầu thực hiện bằng tài khoản của đơn vị tư vấn trên hệ thống mạng đấu thầu quốc gia d: do chủ đầu tư thực hiện trên hệ thống mạng đấu thầu quốc gia"
    },
    {
        "num": "224",
        "question": "Câu 224: Đối với gói thầu đấu thầu qua mạng, trường hợp sửa đổi E-HSMT sau khi phát hành, chủ đầu tư phải đăng tải tài liệu nào sau đây trên Hệ thống?",
        "options": {
            "A": "A: Quyết định sửa đổi kèm theo những nội dung sửa đổi E-HSMT",
            "B": "B: E-HSMT đã được sửa đổi",
            "C": "C: Báo cáo thẩm định E-HSMT sửa đổi",
            "D": "D: Phương án A và B đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 224: đối với gói thầu đấu thầu qua mạng, trường hợp sửa đổi e-hsmt sau khi phát hành, chủ đầu tư phải đăng tải tài liệu nào sau đây trên hệ thống? a: quyết định sửa đổi kèm theo những nội dung sửa đổi e-hsmt b: e-hsmt đã được sửa đổi c: báo cáo thẩm định e-hsmt sửa đổi d: phương án a và b đều đúng"
    },
    {
        "num": "225",
        "question": "Câu 225: Nhà thầu không phải đính kèm thư bảo lãnh (hoặc giấy chứng nhận bảo hiểm bảo lãnh) mà chỉ phải cam kết trong đơn dự thầu đối với gói thầu xây lắp khi nào?",
        "options": {
            "A": "A: E-HSMT yêu cầu giá trị bảo đảm dự thầu là 40 triệu đồng",
            "B": "B: E-HSMT yêu cầu giá trị bảo đảm dự thầu là 50 triệu đồng",
            "C": "C: E-HSMT yêu cầu giá trị bảo đảm dự thầu là 60 triệu đồng",
            "D": "D: E-HSMT yêu cầu giá trị bảo đảm dự thầu là 100 triệu đồng"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 225: nhà thầu không phải đính kèm thư bảo lãnh (hoặc giấy chứng nhận bảo hiểm bảo lãnh) mà chỉ phải cam kết trong đơn dự thầu đối với gói thầu xây lắp khi nào? a: e-hsmt yêu cầu giá trị bảo đảm dự thầu là 40 triệu đồng b: e-hsmt yêu cầu giá trị bảo đảm dự thầu là 50 triệu đồng c: e-hsmt yêu cầu giá trị bảo đảm dự thầu là 60 triệu đồng d: e-hsmt yêu cầu giá trị bảo đảm dự thầu là 100 triệu đồng"
    },
    {
        "num": "226",
        "question": "Câu 226: Bản gốc thư bảo lãnh dự thầu, giấy chứng nhận bảo hiểm bảo lãnh trong đấu thầu qua mạng được nộp như thế nào?",
        "options": {
            "A": "A: Gửi qua email đến Tổ trưởng Tổ chuyên gia",
            "B": "B: Gửi cho Chủ đầu tư khi nhà thầu được mời vào đối chiếu tài liệu",
            "C": "C: Gửi bản gốc đến địa chỉ bên mời thầu theo quy định trong E-HSMT",
            "D": "D: Gửi cho Đơn vị tư vấn đấu thầu đánh giá E-HSDT"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 226: bản gốc thư bảo lãnh dự thầu, giấy chứng nhận bảo hiểm bảo lãnh trong đấu thầu qua mạng được nộp như thế nào? a: gửi qua email đến tổ trưởng tổ chuyên gia b: gửi cho chủ đầu tư khi nhà thầu được mời vào đối chiếu tài liệu c: gửi bản gốc đến địa chỉ bên mời thầu theo quy định trong e-hsmt d: gửi cho đơn vị tư vấn đấu thầu đánh giá e-hsdt"
    },
    {
        "num": "227",
        "question": "Câu 227: Đối với đấu thầu qua mạng, quy định nào về việc mở thầu và công khai biên bản mở thầu trên Hệ thống mạng đấu thầu quốc gia là đúng?",
        "options": {
            "A": "A: Hệ thống tự động mở thầu và công khai biên bản mở thầu trong thời hạn không quá 02 giờ kể từ thời điểm đóng thầu.",
            "B": "B: Chủ đầu tư phải mở thầu và công khai biên bản mở thầu trên Hệ thống trong thời hạn không quá 04 giờ kể từ thời điểm đóng thầu.",
            "C": "C: Tổ chuyên gia phải mở thầu và công khai biên bản mở thầu trên Hệ thống trong thời hạn không quá 02 giờ kể từ thời điểm đóng thầu.",
            "D": "D: Chủ đầu tư phải mở thầu và công khai biên bản mở thầu trên Hệ thống trong thời hạn không quá 02 giờ kể từ thời điểm đóng thầu."
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 227: đối với đấu thầu qua mạng, quy định nào về việc mở thầu và công khai biên bản mở thầu trên hệ thống mạng đấu thầu quốc gia là đúng? a: hệ thống tự động mở thầu và công khai biên bản mở thầu trong thời hạn không quá 02 giờ kể từ thời điểm đóng thầu. b: chủ đầu tư phải mở thầu và công khai biên bản mở thầu trên hệ thống trong thời hạn không quá 04 giờ kể từ thời điểm đóng thầu. c: tổ chuyên gia phải mở thầu và công khai biên bản mở thầu trên hệ thống trong thời hạn không quá 02 giờ kể từ thời điểm đóng thầu. d: chủ đầu tư phải mở thầu và công khai biên bản mở thầu trên hệ thống trong thời hạn không quá 02 giờ kể từ thời điểm đóng thầu."
    },
    {
        "num": "228",
        "question": "Câu 228: Đối với gói thầu tổ chức lựa chọn nhà thầu qua mạng, trong quá trình đánh giá EHSDT, Chủ đầu tư nhận thấy nhà thầu có tên trong biên bản mở thầu đang bị khóa tài khoản theo quy định của pháp luật về đấu thầu, E-HSDT của nhà thầu bị đánh giá như thế nào?",
        "options": {
            "A": "A: E-HSDT của nhà thầu được tiếp tục xem xét, đánh giá mà không cần phải mở khóa tài khoản trước khi ký hợp đồng",
            "B": "B: E-HSDT của nhà thầu được tiếp tục xem xét, đánh giá nhưng chỉ được đề nghị trúng thầu khi thực hiện mở khóa tài khoản trước khi ký hợp đồng",
            "C": "C: E-HSDT của nhà thầu không được tiếp tục xem xét, đánh giá",
            "D": "D: Nhà thầu bị cấm tham gia hoạt động đấu thầu do có hành vi gian lận"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 228: đối với gói thầu tổ chức lựa chọn nhà thầu qua mạng, trong quá trình đánh giá ehsdt, chủ đầu tư nhận thấy nhà thầu có tên trong biên bản mở thầu đang bị khóa tài khoản theo quy định của pháp luật về đấu thầu, e-hsdt của nhà thầu bị đánh giá như thế nào? a: e-hsdt của nhà thầu được tiếp tục xem xét, đánh giá mà không cần phải mở khóa tài khoản trước khi ký hợp đồng b: e-hsdt của nhà thầu được tiếp tục xem xét, đánh giá nhưng chỉ được đề nghị trúng thầu khi thực hiện mở khóa tài khoản trước khi ký hợp đồng c: e-hsdt của nhà thầu không được tiếp tục xem xét, đánh giá d: nhà thầu bị cấm tham gia hoạt động đấu thầu do có hành vi gian lận"
    },
    {
        "num": "229",
        "question": "Câu 229: Đối với đấu thầu qua mạng, sau thời điểm đóng thầu, nhận định nào sau đây là đúng?",
        "options": {
            "A": "A: Nhà thầu có thể thay đổi nội dung E-HSDT nếu phát hiện sai sót",
            "B": "B: Nhà thầu có thể tự làm rõ E-HSDT trên Hệ thống",
            "C": "C: Nhà thầu không rút được E-HSDT trên Hệ thống",
            "D": "D: Chủ đầu tư không được phép mở thầu khi chỉ có 01 nhà thầu tham dự"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 229: đối với đấu thầu qua mạng, sau thời điểm đóng thầu, nhận định nào sau đây là đúng? a: nhà thầu có thể thay đổi nội dung e-hsdt nếu phát hiện sai sót b: nhà thầu có thể tự làm rõ e-hsdt trên hệ thống c: nhà thầu không rút được e-hsdt trên hệ thống d: chủ đầu tư không được phép mở thầu khi chỉ có 01 nhà thầu tham dự"
    },
    {
        "num": "230",
        "question": "Câu 230: Đối với đấu thầu qua mạng, trường hợp Hệ thống gặp sự cố thì trường hợp nào được Hệ thống tự động gia hạn thời điểm đóng thầu?",
        "options": {
            "A": "A: Các gói thầu có thời điểm đóng thầu, thời điểm kết thúc chào giá trực tuyến trong thời gian từ khi Hệ thống gặp sự cố cho đến thời điểm sau hoàn thành khắc phục sự cố 02 giờ",
            "B": "B: Các gói thầu có thời điểm đóng thầu, thời điểm kết thúc chào giá trực tuyến, thời điểm đăng tải kết quả lựa chọn nhà thầu trong thời gian từ khi Hệ thống gặp sự cố cho đến thời điểm sau hoàn thành khắc phục sự cố 02 giờ",
            "C": "C: Các gói thầu có thời điểm đóng thầu trong thời gian từ khi Hệ thống gặp sự cố cho đến thời điểm sau hoàn thành khắc phục sự cố 04 giờ",
            "D": "D: Các đáp án trên đều sai"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 230: đối với đấu thầu qua mạng, trường hợp hệ thống gặp sự cố thì trường hợp nào được hệ thống tự động gia hạn thời điểm đóng thầu? a: các gói thầu có thời điểm đóng thầu, thời điểm kết thúc chào giá trực tuyến trong thời gian từ khi hệ thống gặp sự cố cho đến thời điểm sau hoàn thành khắc phục sự cố 02 giờ b: các gói thầu có thời điểm đóng thầu, thời điểm kết thúc chào giá trực tuyến, thời điểm đăng tải kết quả lựa chọn nhà thầu trong thời gian từ khi hệ thống gặp sự cố cho đến thời điểm sau hoàn thành khắc phục sự cố 02 giờ c: các gói thầu có thời điểm đóng thầu trong thời gian từ khi hệ thống gặp sự cố cho đến thời điểm sau hoàn thành khắc phục sự cố 04 giờ d: các đáp án trên đều sai"
    },
    {
        "num": "231",
        "question": "Câu 231: Đối với đấu thầu qua mạng, khi tham dự thầu, nhà thầu….?",
        "options": {
            "A": "A: Chịu trách nhiệm về tính chính xác của các thông tin kê khai trên webform và file tài liệu đính kèm",
            "B": "B: Chỉ nộp một bộ E-HSDT đối với một E-TBMT",
            "C": "C: Chỉ được rút, sửa đổi, nộp lại E-HSDT trước thời điểm đóng thầu",
            "D": "D: Cả 3 đáp án trên đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 231: đối với đấu thầu qua mạng, khi tham dự thầu, nhà thầu….? a: chịu trách nhiệm về tính chính xác của các thông tin kê khai trên webform và file tài liệu đính kèm b: chỉ nộp một bộ e-hsdt đối với một e-tbmt c: chỉ được rút, sửa đổi, nộp lại e-hsdt trước thời điểm đóng thầu d: cả 3 đáp án trên đều đúng"
    },
    {
        "num": "232",
        "question": "Câu 232: Khi nào nhà thầu phải nộp lại E-HSDT đã nộp?",
        "options": {
            "A": "A: Khi Tổ chuyên gia phát hiện E-HSDT bị lỗi kỹ thuật không mở được",
            "B": "B: Khi Hệ thống mạng đấu thầu quốc gia gặp sự cố phải tự động gia hạn",
            "C": "C: Khi E-HSMT được sửa đổi",
            "D": "D: Các phương án trên đều đúng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 232: khi nào nhà thầu phải nộp lại e-hsdt đã nộp? a: khi tổ chuyên gia phát hiện e-hsdt bị lỗi kỹ thuật không mở được b: khi hệ thống mạng đấu thầu quốc gia gặp sự cố phải tự động gia hạn c: khi e-hsmt được sửa đổi d: các phương án trên đều đúng"
    },
    {
        "num": "233",
        "question": "Câu 233: Đối với gói thầu tổ chức đấu thầu rộng rãi qua mạng, trường hợp tại thời điểm đóng thầu mà không có nhà thầu nộp E-HSDT thì chủ đầu tư quyết định theo phương án nào sau đây?",
        "options": {
            "A": "A: Huỷ E-TBMT để mời thầu lại",
            "B": "B: Chuyển sang hình thức đấu thầu rộng rãi không qua mạng",
            "C": "C: Cho phép gia hạn thời điểm đóng thầu tối thiểu 05 ngày làm việc đối với gói thầu xây lắp, hỗn hợp có giá gói thầu không quá 20 tỷ đồng, gói thầu mua sắm hàng hoá, dịch vụ phi tư vấn có giá không quá 10 tỷ đồng",
            "D": "D: Phương án A và C đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 233: đối với gói thầu tổ chức đấu thầu rộng rãi qua mạng, trường hợp tại thời điểm đóng thầu mà không có nhà thầu nộp e-hsdt thì chủ đầu tư quyết định theo phương án nào sau đây? a: huỷ e-tbmt để mời thầu lại b: chuyển sang hình thức đấu thầu rộng rãi không qua mạng c: cho phép gia hạn thời điểm đóng thầu tối thiểu 05 ngày làm việc đối với gói thầu xây lắp, hỗn hợp có giá gói thầu không quá 20 tỷ đồng, gói thầu mua sắm hàng hoá, dịch vụ phi tư vấn có giá không quá 10 tỷ đồng d: phương án a và c đều đúng"
    },
    {
        "num": "234",
        "question": "Câu 234: Khi đánh giá E-HSDT gói thầu xây lắp đấu thầu rộng rãi qua mạng, trường hợp có sự không thống nhất giữa thông tin về hợp đồng tương tự kê khai trên webform và file tài liệu chứng minh các thông tin về hợp đồng đó thì xử lý như nào?",
        "options": {
            "A": "A: Đánh giá nhà thầu không đạt yêu cầu về hợp đồng tương tự",
            "B": "B: Yêu cầu nhà thầu làm rõ E-HSDT trên Hệ thống mạng đấu thầu quốc gia",
            "C": "C: Yêu cầu nhà thầu gửi bổ sung hợp đồng tương tự bằng bản giấy để đánh giá",
            "D": "D: Các phương án trên đều sai"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 234: khi đánh giá e-hsdt gói thầu xây lắp đấu thầu rộng rãi qua mạng, trường hợp có sự không thống nhất giữa thông tin về hợp đồng tương tự kê khai trên webform và file tài liệu chứng minh các thông tin về hợp đồng đó thì xử lý như nào? a: đánh giá nhà thầu không đạt yêu cầu về hợp đồng tương tự b: yêu cầu nhà thầu làm rõ e-hsdt trên hệ thống mạng đấu thầu quốc gia c: yêu cầu nhà thầu gửi bổ sung hợp đồng tương tự bằng bản giấy để đánh giá d: các phương án trên đều sai"
    },
    {
        "num": "235",
        "question": "Câu 235: Đối với đấu thầu qua mạng, việc làm rõ E-HSDT giữa Chủ đầu tư và nhà thầu có EHSDT cần phải làm rõ được thực hiện như thế nào?",
        "options": {
            "A": "A: Chủ đầu tư được làm rõ đối với các nội dung về tư cách hợp lệ, năng lực, kinh nghiệm, không được làm rõ đối với yêu cầu về kỹ thuật, tài chính",
            "B": "B: Chủ đầu tư được làm rõ đối với yêu cầu về kỹ thuật, tài chính, không được làm rõ đối với các nội dung về tư cách hợp lệ, năng lực, kinh nghiệm",
            "C": "C: Chủ đầu tư dành cho nhà thầu tối đa 03 ngày để nhà thầu thực hiện việc làm rõ E-HSDT",
            "D": "D: Chủ đầu tư dành cho nhà thầu tối thiểu 03 ngày làm việc để nhà thầu thực hiện việc làm rõ E-HSDT"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 235: đối với đấu thầu qua mạng, việc làm rõ e-hsdt giữa chủ đầu tư và nhà thầu có ehsdt cần phải làm rõ được thực hiện như thế nào? a: chủ đầu tư được làm rõ đối với các nội dung về tư cách hợp lệ, năng lực, kinh nghiệm, không được làm rõ đối với yêu cầu về kỹ thuật, tài chính b: chủ đầu tư được làm rõ đối với yêu cầu về kỹ thuật, tài chính, không được làm rõ đối với các nội dung về tư cách hợp lệ, năng lực, kinh nghiệm c: chủ đầu tư dành cho nhà thầu tối đa 03 ngày để nhà thầu thực hiện việc làm rõ e-hsdt d: chủ đầu tư dành cho nhà thầu tối thiểu 03 ngày làm việc để nhà thầu thực hiện việc làm rõ e-hsdt"
    },
    {
        "num": "236",
        "question": "Câu 236: File đính kèm nào sau đây của nhà thầu nộp trên Hệ thống mạng đấu thầu quốc gia không được xem xét, đánh giá?",
        "options": {
            "A": "A: Các file mở, đọc được bằng các phần mềm thông dụng như: các phần mềm đọc, soạn thảo văn bản MS Office hoặc Open Office; các phần mềm đọc file PDF; các phần mềm thiết kế thông dụng như AutoCad, Photoshop; phần mềm đọc file ảnh tích hợp sẵn trên Hệ điều hành Windows",
            "B": "B: Các file sử dụng phông chữ thuộc bảng mã Unicode",
            "C": "C: Các file nén mở được bằng các phần mềm giải nén thông dụng như phần mềm giải nén ZIP tích hợp sẵn trên hệ điều hành Windows hoặc phần mềm giải nén Rar hoặc 7Zip",
            "D": "D: Các file bị nhiễm virus, bị lỗi, hỏng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 236: file đính kèm nào sau đây của nhà thầu nộp trên hệ thống mạng đấu thầu quốc gia không được xem xét, đánh giá? a: các file mở, đọc được bằng các phần mềm thông dụng như: các phần mềm đọc, soạn thảo văn bản ms office hoặc open office; các phần mềm đọc file pdf; các phần mềm thiết kế thông dụng như autocad, photoshop; phần mềm đọc file ảnh tích hợp sẵn trên hệ điều hành windows b: các file sử dụng phông chữ thuộc bảng mã unicode c: các file nén mở được bằng các phần mềm giải nén thông dụng như phần mềm giải nén zip tích hợp sẵn trên hệ điều hành windows hoặc phần mềm giải nén rar hoặc 7zip d: các file bị nhiễm virus, bị lỗi, hỏng"
    },
    {
        "num": "237",
        "question": "Câu 237: Đối với đấu thầu qua mạng, nội dung nào sau đây do Hệ thống tự động đánh giá?",
        "options": {
            "A": "A: Bảo đảm dự thầu",
            "B": "B: Thoả thuận liên danh đối với nhà thầu liên danh",
            "C": "C: Doanh thu bình quân 3 năm gần nhất của nhà thầu",
            "D": "D: Các đáp án trên đều đúng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 237: đối với đấu thầu qua mạng, nội dung nào sau đây do hệ thống tự động đánh giá? a: bảo đảm dự thầu b: thoả thuận liên danh đối với nhà thầu liên danh c: doanh thu bình quân 3 năm gần nhất của nhà thầu d: các đáp án trên đều đúng"
    },
    {
        "num": "238",
        "question": "Câu 238: Đối với đấu thầu qua mạng, nội dung đánh giá kết quả hoạt động tài chính nào sau đây là đúng?",
        "options": {
            "A": "A: Đối với số liệu về kết quả hoạt động tài chính từ 2021 trở đi, Hệ thống đánh giá căn cứ thông tin được trích xuất hoặc thông tin do nhà thầu cập nhật",
            "B": "B: Đối với số liệu về kết quả hoạt động tài chính trước năm 2021, hệ thống đánh giá căn cứ thông tin do nhà thầu kê khai",
            "C": "C: Đối với nhà thầu là hộ kinh doanh, không đánh giá tiêu chí kết quả hoạt động tài chính",
            "D": "D: Tất cả phương án trên đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 238: đối với đấu thầu qua mạng, nội dung đánh giá kết quả hoạt động tài chính nào sau đây là đúng? a: đối với số liệu về kết quả hoạt động tài chính từ 2021 trở đi, hệ thống đánh giá căn cứ thông tin được trích xuất hoặc thông tin do nhà thầu cập nhật b: đối với số liệu về kết quả hoạt động tài chính trước năm 2021, hệ thống đánh giá căn cứ thông tin do nhà thầu kê khai c: đối với nhà thầu là hộ kinh doanh, không đánh giá tiêu chí kết quả hoạt động tài chính d: tất cả phương án trên đều đúng"
    },
    {
        "num": "239",
        "question": "Câu 239: Đối với đấu thầu rộng rãi qua mạng, một số nội dung do Hệ thống mạng đấu thầu quốc gia đánh giá \"không đạt\" thì Tổ chuyên gia không thể sửa đổi kết quả đánh giá từ \"không đạt\" thành \"đạt\". Phương án nào sau đây là đúng?",
        "options": {
            "A": "A: Tư cách hợp lệ, nhà thầu không có nhân sự bị tòa án kết án có hành vi vi phạm quy định về đấu thầu gây hậu quả nghiêm trọng, trạng thái bị tạm ngừng, chấm dứt tham gia Hệ thống mạng đấu thầu quốc gia, doanh thu bình quân hằng năm.",
            "B": "B: Tư cách hợp lệ, bảo đảm dự thầu, thực hiện nghĩa vụ kê khai thuế và nộp thuế, kết quả hoạt động tài chính, doanh thu bình quân hằng năm",
            "C": "C: Tư cách hợp lệ, nhà thầu không có nhân sự bị tòa án kết án có hành vi vi phạm quy định về đấu thầu gây hậu quả nghiêm trọng, trạng thái bị tạm ngừng, chấm dứt tham gia Hệ thống mạng đấu thầu quốc gia, thực hiện nghĩa vụ kê khai thuế và nộp thuế, kết quả hoạt động tài chính, doanh thu bình quân hằng năm",
            "D": "D: Tư cách hợp lệ, nhà thầu không có nhân sự bị tòa án kết án có hành vi vi phạm quy định về đấu thầu gây hậu quả nghiêm trọng, lịch sử không hoàn thành hợp đồng do lỗi của nhà thầu, thực hiện nghĩa vụ kê khai thuế và nộp thuế, kết quả hoạt động tài chính, doanh thu bình quân hằng năm"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 239: đối với đấu thầu rộng rãi qua mạng, một số nội dung do hệ thống mạng đấu thầu quốc gia đánh giá \"không đạt\" thì tổ chuyên gia không thể sửa đổi kết quả đánh giá từ \"không đạt\" thành \"đạt\". phương án nào sau đây là đúng? a: tư cách hợp lệ, nhà thầu không có nhân sự bị tòa án kết án có hành vi vi phạm quy định về đấu thầu gây hậu quả nghiêm trọng, trạng thái bị tạm ngừng, chấm dứt tham gia hệ thống mạng đấu thầu quốc gia, doanh thu bình quân hằng năm. b: tư cách hợp lệ, bảo đảm dự thầu, thực hiện nghĩa vụ kê khai thuế và nộp thuế, kết quả hoạt động tài chính, doanh thu bình quân hằng năm c: tư cách hợp lệ, nhà thầu không có nhân sự bị tòa án kết án có hành vi vi phạm quy định về đấu thầu gây hậu quả nghiêm trọng, trạng thái bị tạm ngừng, chấm dứt tham gia hệ thống mạng đấu thầu quốc gia, thực hiện nghĩa vụ kê khai thuế và nộp thuế, kết quả hoạt động tài chính, doanh thu bình quân hằng năm d: tư cách hợp lệ, nhà thầu không có nhân sự bị tòa án kết án có hành vi vi phạm quy định về đấu thầu gây hậu quả nghiêm trọng, lịch sử không hoàn thành hợp đồng do lỗi của nhà thầu, thực hiện nghĩa vụ kê khai thuế và nộp thuế, kết quả hoạt động tài chính, doanh thu bình quân hằng năm"
    },
    {
        "num": "240",
        "question": "Câu 240: Quy trình 02 trong đánh giá E-HSDT được áp dụng đối với gói thầu nào sau đây?",
        "options": {
            "A": "A: Gói thầu mua sắm hàng hóa áp dụng phương thức một giai đoạn một túi hồ sơ, sử dụng phương pháp “giá thấp nhất” và các nhà thầu, E-HSDT đều không có bất kỳ ưu đãi nào",
            "B": "B: Gói thầu dịch vụ phi tư vấn áp dụng phương thức một giai đoạn một túi hồ sơ, sử dụng phương pháp “giá đánh giá” và các nhà thầu, E-HSDT chào ưu đãi như nhau",
            "C": "C: Gói thầu xây lắp áp dụng phương thức một giai đoạn một túi hồ sơ, sử dụng phương pháp “giá thấp nhất” và các nhà thầu, E-HSDT đều không có bất kỳ ưu đãi nào",
            "D": "D: Gói thầu máy đặt, máy mượn áp dụng phương thức một giai đoạn một túi hồ sơ, sử dụng phương pháp “giá thấp nhất” và các nhà thầu, E-HSDT chào ưu đãi như nhau"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 240: quy trình 02 trong đánh giá e-hsdt được áp dụng đối với gói thầu nào sau đây? a: gói thầu mua sắm hàng hóa áp dụng phương thức một giai đoạn một túi hồ sơ, sử dụng phương pháp “giá thấp nhất” và các nhà thầu, e-hsdt đều không có bất kỳ ưu đãi nào b: gói thầu dịch vụ phi tư vấn áp dụng phương thức một giai đoạn một túi hồ sơ, sử dụng phương pháp “giá đánh giá” và các nhà thầu, e-hsdt chào ưu đãi như nhau c: gói thầu xây lắp áp dụng phương thức một giai đoạn một túi hồ sơ, sử dụng phương pháp “giá thấp nhất” và các nhà thầu, e-hsdt đều không có bất kỳ ưu đãi nào d: gói thầu máy đặt, máy mượn áp dụng phương thức một giai đoạn một túi hồ sơ, sử dụng phương pháp “giá thấp nhất” và các nhà thầu, e-hsdt chào ưu đãi như nhau"
    },
    {
        "num": "241",
        "question": "Câu 241: Chủ đầu tư yêu cầu gia hạn hiệu lực hồ sơ dự thầu, bảo đảm dự thầu trong trường hợp nào sau đây?",
        "options": {
            "A": "A: Trước khi hết hạn hiệu lực hồ sơ dự thầu trong trường hợp cần gia hạn để tiếp tục đánh giá hồ sơ dự thầu",
            "B": "B: Trường hợp nhà thầu xếp hạng tiếp theo được mời vào thương thảo hợp đồng nhưng hồ sơ dự thầu của nhà thầu đó hết hiệu lực thì Chủ đầu tư phải yêu cầu nhà thầu gia hạn hiệu lực của hồ sơ dự thầu, bảo đảm dự thầu trước khi thương thảo hợp đồng",
            "C": "C: Trước khi phê duyệt kết quả lựa chọn nhà thầu",
            "D": "D: Phương án A và B đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 241: chủ đầu tư yêu cầu gia hạn hiệu lực hồ sơ dự thầu, bảo đảm dự thầu trong trường hợp nào sau đây? a: trước khi hết hạn hiệu lực hồ sơ dự thầu trong trường hợp cần gia hạn để tiếp tục đánh giá hồ sơ dự thầu b: trường hợp nhà thầu xếp hạng tiếp theo được mời vào thương thảo hợp đồng nhưng hồ sơ dự thầu của nhà thầu đó hết hiệu lực thì chủ đầu tư phải yêu cầu nhà thầu gia hạn hiệu lực của hồ sơ dự thầu, bảo đảm dự thầu trước khi thương thảo hợp đồng c: trước khi phê duyệt kết quả lựa chọn nhà thầu d: phương án a và b đều đúng"
    },
    {
        "num": "242",
        "question": "Câu 242: Trong quá trình đánh giá, Tổ chuyên gia phát hiện nhà thầu tham dự thầu trên Hệ thống mạng đấu thầu quốc gia đính kèm tệp tin có thiết lập mật khẩu thì xử lý thế nào?",
        "options": {
            "A": "A: Yêu cầu nhà thầu nộp lại tệp tin không có thiết lập mật khẩu trên Hệ thống mạng đấu thầu quốc gia để xem xét, đánh giá",
            "B": "B: Yêu cầu nhà thầu cung cấp mật khẩu để xem xét, đánh giá",
            "C": "C: Tệp tin này không được xem xét, đánh giá",
            "D": "D: Phương án A và B đều đúng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 242: trong quá trình đánh giá, tổ chuyên gia phát hiện nhà thầu tham dự thầu trên hệ thống mạng đấu thầu quốc gia đính kèm tệp tin có thiết lập mật khẩu thì xử lý thế nào? a: yêu cầu nhà thầu nộp lại tệp tin không có thiết lập mật khẩu trên hệ thống mạng đấu thầu quốc gia để xem xét, đánh giá b: yêu cầu nhà thầu cung cấp mật khẩu để xem xét, đánh giá c: tệp tin này không được xem xét, đánh giá d: phương án a và b đều đúng"
    },
    {
        "num": "243",
        "question": "Câu 243: Theo quy định tại Thông tư số 79/2025/TTBTC, quy định về thời điểm bắt đầu và kết thúc chào giá trực tuyến theo quy trình rút gọn?",
        "options": {
            "A": "A: Thời điểm bắt đầu và kết thúc phải trong giờ hành chính.",
            "B": "B: Thời điểm bắt đầu không bắt buộc trong giờ hành chính nhưng kết thúc phải trong giờ hành chính.",
            "C": "C: Thời điểm bắt đầu và kết thúc không bắt buộc trong giờ hành chính.",
            "D": "D: Tất cả phương án trên đều sai"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 243: theo quy định tại thông tư số 79/2025/ttbtc, quy định về thời điểm bắt đầu và kết thúc chào giá trực tuyến theo quy trình rút gọn? a: thời điểm bắt đầu và kết thúc phải trong giờ hành chính. b: thời điểm bắt đầu không bắt buộc trong giờ hành chính nhưng kết thúc phải trong giờ hành chính. c: thời điểm bắt đầu và kết thúc không bắt buộc trong giờ hành chính. d: tất cả phương án trên đều sai"
    },
    {
        "num": "244",
        "question": "Câu 244: Đối với gói thầu chào giá trực tuyến rút gọn, nhà thầu xác nhận về việc chấp thuận được trao hợp đồng trong thời gian tối đa bao lâu kể từ ngày chủ đầu tư mời nhà thầu xác nhận trên Hệ thống mạng đấu thầu quốc gia?",
        "options": {
            "A": "A: 03 ngày",
            "B": "B: 03 ngày làm việc",
            "C": "C: 05 ngày",
            "D": "D: 05 ngày làm việc"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 244: đối với gói thầu chào giá trực tuyến rút gọn, nhà thầu xác nhận về việc chấp thuận được trao hợp đồng trong thời gian tối đa bao lâu kể từ ngày chủ đầu tư mời nhà thầu xác nhận trên hệ thống mạng đấu thầu quốc gia? a: 03 ngày b: 03 ngày làm việc c: 05 ngày d: 05 ngày làm việc"
    },
    {
        "num": "245",
        "question": "Câu 245: Gói thầu chào giá trực tuyến rút gọn, trường hợp nhà thầu từ chối hoặc không xác nhận về việc chấp thuận được trao hợp đồng trên Hệ thống mạng đấu thầu quốc gia thì nội dung nào sau đây không đúng?",
        "options": {
            "A": "A: Công khai tên nhà thầu trên Hệ thống mạng đấu thầu quốc gia",
            "B": "B: Khoá tài khoản trong thời hạn 03 tháng kể từ ngày Bộ Tài chính nhận được văn bản đề nghị của chủ đầu tư",
            "C": "C: Khóa chức năng chào giá trực tuyến trong thời hạn 06 tháng kể từ ngày chủ đầu tư công khai tên nhà thầu trên Hệ thống mạng đấu thầu quốc gia",
            "D": "D: Bị đánh giá về uy tín trong việc tham dự thầu"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 245: gói thầu chào giá trực tuyến rút gọn, trường hợp nhà thầu từ chối hoặc không xác nhận về việc chấp thuận được trao hợp đồng trên hệ thống mạng đấu thầu quốc gia thì nội dung nào sau đây không đúng? a: công khai tên nhà thầu trên hệ thống mạng đấu thầu quốc gia b: khoá tài khoản trong thời hạn 03 tháng kể từ ngày bộ tài chính nhận được văn bản đề nghị của chủ đầu tư c: khóa chức năng chào giá trực tuyến trong thời hạn 06 tháng kể từ ngày chủ đầu tư công khai tên nhà thầu trên hệ thống mạng đấu thầu quốc gia d: bị đánh giá về uy tín trong việc tham dự thầu"
    },
    {
        "num": "246",
        "question": "Câu 246: Chào giá trực tuyến theo quy trình thông thường áp dụng đối với gói thầu nào sau đây?",
        "options": {
            "A": "A: Dịch vụ phi tư vấn thông dụng, đơn giản",
            "B": "B: Xây lắp",
            "C": "C: Dịch vụ tư vấn",
            "D": "D: Hỗn hợp"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 246: chào giá trực tuyến theo quy trình thông thường áp dụng đối với gói thầu nào sau đây? a: dịch vụ phi tư vấn thông dụng, đơn giản b: xây lắp c: dịch vụ tư vấn d: hỗn hợp"
    },
    {
        "num": "247",
        "question": "Câu 247: Nhà thầu phải thực hiện xác nhận về việc chấp thuận được trao hợp đồng trên Hệ thống mạng đấu thầu quốc gia đối với các hình thức lựa chọn nhà thầu qua mạng nào?",
        "options": {
            "A": "A: Đấu thầu rộng rãi, chào hàng cạnh tranh, đấu thầu hạn chế.",
            "B": "B: Chào giá trực tuyến theo quy trình thông thường",
            "C": "C: Chào giá trực tuyến theo quy trình rút gọn",
            "D": "D: Các phương án trên đều đúng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 247: nhà thầu phải thực hiện xác nhận về việc chấp thuận được trao hợp đồng trên hệ thống mạng đấu thầu quốc gia đối với các hình thức lựa chọn nhà thầu qua mạng nào? a: đấu thầu rộng rãi, chào hàng cạnh tranh, đấu thầu hạn chế. b: chào giá trực tuyến theo quy trình thông thường c: chào giá trực tuyến theo quy trình rút gọn d: các phương án trên đều đúng"
    },
    {
        "num": "248",
        "question": "Câu 248: Đối với chào giá trực tuyến rút gọn, kể từ lượt chào giá thứ hai, giá chào của nhà thầu không được thấp hơn giá thấp nhất hiển thị trên Hệ thống mạng đấu thầu quốc gia là bao nhiêu %?",
        "options": {
            "A": "A: 80%",
            "B": "B: 85%",
            "C": "C: 90%",
            "D": "D: 95%"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 248: đối với chào giá trực tuyến rút gọn, kể từ lượt chào giá thứ hai, giá chào của nhà thầu không được thấp hơn giá thấp nhất hiển thị trên hệ thống mạng đấu thầu quốc gia là bao nhiêu %? a: 80% b: 85% c: 90% d: 95%"
    },
    {
        "num": "249",
        "question": "Câu 249: Đối với chào giá trực tuyến rút gọn, giá trị bảo đảm dự thầu tối đa là giá trị nào sau đây?",
        "options": {
            "A": "A: 5% giá gói thầu",
            "B": "B: 10% giá gói thầu",
            "C": "C: 1-3% giá gói thầu",
            "D": "D: Không yêu cầu về bảo đảm dự thầu"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 249: đối với chào giá trực tuyến rút gọn, giá trị bảo đảm dự thầu tối đa là giá trị nào sau đây? a: 5% giá gói thầu b: 10% giá gói thầu c: 1-3% giá gói thầu d: không yêu cầu về bảo đảm dự thầu"
    },
    {
        "num": "250",
        "question": "Câu 250: Đối với gói thầu áp dụng chào giá trực tuyến theo quy trình thông thường, trường hợp nhà thầu được mời tham gia chào giá trực tuyến nhưng nhà thầu từ chối tham gia thì xử lý thế nào?",
        "options": {
            "A": "A: Đề xuất về tài chính của nhà thầu sẽ bị đánh giá là không đạt",
            "B": "B: Nhà thầu sẽ bị loại và bị khóa tài khoản trên Hệ thống mạng đấu thầu quốc gia trong vòng 06 tháng",
            "C": "C: Hồ sơ dự thầu của nhà thầu sẽ tiếp tục được đánh giá về tài chính căn cứ theo hồ sơ dự thầu đã nộp trước thời điểm đóng thầu",
            "D": "D: Phương án A và B đều đúng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 250: đối với gói thầu áp dụng chào giá trực tuyến theo quy trình thông thường, trường hợp nhà thầu được mời tham gia chào giá trực tuyến nhưng nhà thầu từ chối tham gia thì xử lý thế nào? a: đề xuất về tài chính của nhà thầu sẽ bị đánh giá là không đạt b: nhà thầu sẽ bị loại và bị khóa tài khoản trên hệ thống mạng đấu thầu quốc gia trong vòng 06 tháng c: hồ sơ dự thầu của nhà thầu sẽ tiếp tục được đánh giá về tài chính căn cứ theo hồ sơ dự thầu đã nộp trước thời điểm đóng thầu d: phương án a và b đều đúng"
    },
    {
        "num": "251",
        "question": "Câu 251: Mua sắm trực tuyến được áp dụng đối với hàng hoá, dịch vụ của gói thầu thuộc dự toán mua sắm với giá gói thầu có hạn mức tối đa là bao nhiêu?",
        "options": {
            "A": "A: 100 triệu đồng",
            "B": "B: 300 triệu đồng",
            "C": "C: 500 triệu đồng",
            "D": "D: 01 tỷ đồng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 251: mua sắm trực tuyến được áp dụng đối với hàng hoá, dịch vụ của gói thầu thuộc dự toán mua sắm với giá gói thầu có hạn mức tối đa là bao nhiêu? a: 100 triệu đồng b: 300 triệu đồng c: 500 triệu đồng d: 01 tỷ đồng"
    },
    {
        "num": "252",
        "question": "Câu 252: Trong mua sắm tập trung áp dụng đấu thầu rộng rãi, hợp đồng điện tử có thể được ký kết giữa các đối tượng nào?",
        "options": {
            "A": "A: Đơn vị mua sắm tập trung và các nhà thầu trúng thầu (trong trường hợp không ký thỏa thuận khung)",
            "B": "B: Đơn vị có nhu cầu mua sắm với các nhà thầu trúng thầu (trong trường hợp đơn vị mua sắm tập trung ký thỏa thuận khung với nhà thầu trúng thầu)",
            "C": "C: Phương án A và B đều đúng",
            "D": "D: Phương án A và B đều sai"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 252: trong mua sắm tập trung áp dụng đấu thầu rộng rãi, hợp đồng điện tử có thể được ký kết giữa các đối tượng nào? a: đơn vị mua sắm tập trung và các nhà thầu trúng thầu (trong trường hợp không ký thỏa thuận khung) b: đơn vị có nhu cầu mua sắm với các nhà thầu trúng thầu (trong trường hợp đơn vị mua sắm tập trung ký thỏa thuận khung với nhà thầu trúng thầu) c: phương án a và b đều đúng d: phương án a và b đều sai"
    },
    {
        "num": "253",
        "question": "Câu 253: Mua sắm trực tuyến được áp dụng đối với gói thầu nào sau đây?",
        "options": {
            "A": "A: Gói thầu mua sắm hàng hóa, dịch vụ thuộc dự toán mua sắm có giá gói thầu không quá 500 triệu đồng; gói thầu mua sắm hàng hóa, dịch vụ thuộc dự án có giá gói thầu không quá 01 tỷ đồng",
            "B": "B: Gói thầu xây lắp thuộc dự toán mua sắm có giá gói thầu không quá 01 tỷ đồng; gói thầu xây lắp thuộc dự án có giá gói thầu không quá 02 tỷ đồng",
            "C": "C: Gói thầu mua sắm hàng hóa, cung cấp dịch vụ phi tư vấn thuộc dự án có giá gói thầu không quá 05 tỷ đồng",
            "D": "D: Phương án B và C đều đúng"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 253: mua sắm trực tuyến được áp dụng đối với gói thầu nào sau đây? a: gói thầu mua sắm hàng hóa, dịch vụ thuộc dự toán mua sắm có giá gói thầu không quá 500 triệu đồng; gói thầu mua sắm hàng hóa, dịch vụ thuộc dự án có giá gói thầu không quá 01 tỷ đồng b: gói thầu xây lắp thuộc dự toán mua sắm có giá gói thầu không quá 01 tỷ đồng; gói thầu xây lắp thuộc dự án có giá gói thầu không quá 02 tỷ đồng c: gói thầu mua sắm hàng hóa, cung cấp dịch vụ phi tư vấn thuộc dự án có giá gói thầu không quá 05 tỷ đồng d: phương án b và c đều đúng"
    },
    {
        "num": "254",
        "question": "Câu 254: Đối với gói thầu áp dụng hình thức chào giá trực tuyến rút gọn, việc thẩm định kết quả lựa chọn nhà thầu được thực hiện như thế nào?",
        "options": {
            "A": "A: Chỉ thẩm định nội dung về giá chào của nhà thầu",
            "B": "B: Bắt buộc thẩm định khi người có thẩm quyền yêu cầu",
            "C": "C: Không phải thẩm định kết quả lựa chọn nhà thầu",
            "D": "D: Phương án A và B đều đúng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 254: đối với gói thầu áp dụng hình thức chào giá trực tuyến rút gọn, việc thẩm định kết quả lựa chọn nhà thầu được thực hiện như thế nào? a: chỉ thẩm định nội dung về giá chào của nhà thầu b: bắt buộc thẩm định khi người có thẩm quyền yêu cầu c: không phải thẩm định kết quả lựa chọn nhà thầu d: phương án a và b đều đúng"
    },
    {
        "num": "255",
        "question": "Câu 255: Khi đánh giá E-HSDT gói thầu xây lắp áp dụng đấu thầu rộng rãi qua mạng, trường hợp có sự không thống nhất giữa thông tin về hợp đồng tương tự kê khai trên webform và file tài liệu chứng minh các thông tin về hợp đồng đó thì phương án nào sau đây là đúng?",
        "options": {
            "A": "A: Đánh giá nhà thầu không đạt yêu cầu về hợp đồng tương tự",
            "B": "B: Yêu cầu nhà thầu làm rõ E-HSDT trên Hệ thống mạng đấu thầu quốc gia",
            "C": "C: Yêu cầu nhà thầu gửi bổ sung hợp đồng tương tự bằng bản giấy để đánh giá",
            "D": "D: Phương án B và C đều đúng"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 255: khi đánh giá e-hsdt gói thầu xây lắp áp dụng đấu thầu rộng rãi qua mạng, trường hợp có sự không thống nhất giữa thông tin về hợp đồng tương tự kê khai trên webform và file tài liệu chứng minh các thông tin về hợp đồng đó thì phương án nào sau đây là đúng? a: đánh giá nhà thầu không đạt yêu cầu về hợp đồng tương tự b: yêu cầu nhà thầu làm rõ e-hsdt trên hệ thống mạng đấu thầu quốc gia c: yêu cầu nhà thầu gửi bổ sung hợp đồng tương tự bằng bản giấy để đánh giá d: phương án b và c đều đúng"
    },
    {
        "num": "256",
        "question": "Câu 256: Nhận định nào sau đây về văn bản điện tử trên Hệ thống mạng đấu thầu quốc gia là đúng?",
        "options": {
            "A": "A: Văn bản điện tử trên Hệ thống có giá trị theo quy định của pháp luật về giao dịch điện tử, làm cơ sở đối chiếu, so sánh, xác thực thông tin phục vụ công tác đánh giá, thẩm định, thanh tra, kiểm tra, kiểm toán và giải ngân",
            "B": "B: Thời điểm gửi, nhận văn bản điện tử được xác định căn cứ theo thời gian thực ghi lại trên Hệ thống",
            "C": "C: Khi gửi hồ sơ thanh quyết toán đến Kho bạc Nhà nước, nhà thầu không phải cung cấp thông tin, tài liệu cho Kho bạc Nhà nước đối với các thông tin, tài liệu là văn bản điện tử trên Hệ thống",
            "D": "D: Các phương án trên đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 256: nhận định nào sau đây về văn bản điện tử trên hệ thống mạng đấu thầu quốc gia là đúng? a: văn bản điện tử trên hệ thống có giá trị theo quy định của pháp luật về giao dịch điện tử, làm cơ sở đối chiếu, so sánh, xác thực thông tin phục vụ công tác đánh giá, thẩm định, thanh tra, kiểm tra, kiểm toán và giải ngân b: thời điểm gửi, nhận văn bản điện tử được xác định căn cứ theo thời gian thực ghi lại trên hệ thống c: khi gửi hồ sơ thanh quyết toán đến kho bạc nhà nước, nhà thầu không phải cung cấp thông tin, tài liệu cho kho bạc nhà nước đối với các thông tin, tài liệu là văn bản điện tử trên hệ thống d: các phương án trên đều đúng"
    },
    {
        "num": "257",
        "question": "Câu 257: Đối với đấu thầu qua mạng, chức năng trả lời làm rõ E-HSDT trên Hệ thống mạng đấu thầu quốc gia được thực hiện bao nhiêu lần đối với mỗi yêu cầu làm rõ?",
        "options": {
            "A": "A: 01 lần",
            "B": "B: 02 lần",
            "C": "C: 03 lần",
            "D": "D: Không giới hạn số lần"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 257: đối với đấu thầu qua mạng, chức năng trả lời làm rõ e-hsdt trên hệ thống mạng đấu thầu quốc gia được thực hiện bao nhiêu lần đối với mỗi yêu cầu làm rõ? a: 01 lần b: 02 lần c: 03 lần d: không giới hạn số lần"
    },
    {
        "num": "258",
        "question": "Câu 258: Đối với đấu thầu qua mạng, nhà thầu liên danh nộp bảo đảm dự thầu theo thể thức nào sau đây?",
        "options": {
            "A": "A: Từng thành viên liên danh có thể sử dụng thể thức bảo lãnh dự thầu khác nhau",
            "B": "B: Các thành viên liên danh bắt buộc phải sử dụng cùng thể thức bảo lãnh dự thầu điện tử",
            "C": "C: Các thành viên liên danh phải sử dụng cùng thể thức: bảo lãnh dự thầu điện tử hoặc bảo lãnh dự thầu bằng giấy",
            "D": "D: Các thành viên liên danh bắt buộc phải sử dụng cùng thể thức bảo lãnh dự thầu bằng giấy"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 258: đối với đấu thầu qua mạng, nhà thầu liên danh nộp bảo đảm dự thầu theo thể thức nào sau đây? a: từng thành viên liên danh có thể sử dụng thể thức bảo lãnh dự thầu khác nhau b: các thành viên liên danh bắt buộc phải sử dụng cùng thể thức bảo lãnh dự thầu điện tử c: các thành viên liên danh phải sử dụng cùng thể thức: bảo lãnh dự thầu điện tử hoặc bảo lãnh dự thầu bằng giấy d: các thành viên liên danh bắt buộc phải sử dụng cùng thể thức bảo lãnh dự thầu bằng giấy"
    },
    {
        "num": "259",
        "question": "Câu 259: Nhận định nào sau đây là đúng?",
        "options": {
            "A": "A: Trong vòng 05 ngày làm việc, kể từ ngày nhận được yêu cầu của chủ đầu tư, nếu nhà thầu từ chối hoặc không nộp bản gốc thư bảo lãnh dự thầu, giấy chứng nhận bảo hiểm bảo lãnh (đối với trường hợp sử dụng bảo lãnh dự thầu bằng văn bản giấy) theo yêu cầu của chủ đầu tư thì nhà thầu sẽ bị xử lý theo đúng cam kết của nhà thầu trong đơn dự thầu",
            "B": "B: Trong vòng 05 ngày làm việc, kể từ ngày nhận được yêu cầu của bên mời thầu, nếu nhà thầu từ chối hoặc không nộp bản gốc thư bảo lãnh dự thầu, giấy chứng nhận bảo hiểm bảo lãnh (đối với trường hợp sử dụng bảo lãnh dự thầu bằng văn bản giấy) theo yêu cầu của bên mời thầu thì nhà thầu sẽ bị xử lý theo đúng cam kết của nhà thầu trong đơn dự thầu",
            "C": "C: Trong vòng 05 ngày làm việc, kể từ ngày nhận được yêu cầu của tổ chuyên gia, nếu nhà thầu từ chối hoặc không nộp bản gốc thư bảo lãnh dự thầu, giấy chứng nhận bảo hiểm bảo lãnh (đối với trường hợp sử dụng bảo lãnh dự thầu bằng văn bản giấy) theo yêu cầu của tổ chuyên gia thì nhà thầu sẽ bị xử lý theo đúng cam kết của nhà thầu trong đơn dự thầu",
            "D": "D: Trong vòng 05 ngày làm việc, kể từ ngày nhận được yêu cầu của tư vấn đấu thầu, nếu nhà thầu từ chối hoặc không nộp bản gốc thư bảo lãnh dự thầu, giấy chứng nhận bảo hiểm bảo lãnh (đối với trường hợp sử dụng bảo lãnh dự thầu bằng văn bản giấy) theo yêu cầu của tư vấn đấu thầu thì nhà thầu sẽ bị xử lý theo đúng cam kết của nhà thầu trong đơn dự thầu"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 259: nhận định nào sau đây là đúng? a: trong vòng 05 ngày làm việc, kể từ ngày nhận được yêu cầu của chủ đầu tư, nếu nhà thầu từ chối hoặc không nộp bản gốc thư bảo lãnh dự thầu, giấy chứng nhận bảo hiểm bảo lãnh (đối với trường hợp sử dụng bảo lãnh dự thầu bằng văn bản giấy) theo yêu cầu của chủ đầu tư thì nhà thầu sẽ bị xử lý theo đúng cam kết của nhà thầu trong đơn dự thầu b: trong vòng 05 ngày làm việc, kể từ ngày nhận được yêu cầu của bên mời thầu, nếu nhà thầu từ chối hoặc không nộp bản gốc thư bảo lãnh dự thầu, giấy chứng nhận bảo hiểm bảo lãnh (đối với trường hợp sử dụng bảo lãnh dự thầu bằng văn bản giấy) theo yêu cầu của bên mời thầu thì nhà thầu sẽ bị xử lý theo đúng cam kết của nhà thầu trong đơn dự thầu c: trong vòng 05 ngày làm việc, kể từ ngày nhận được yêu cầu của tổ chuyên gia, nếu nhà thầu từ chối hoặc không nộp bản gốc thư bảo lãnh dự thầu, giấy chứng nhận bảo hiểm bảo lãnh (đối với trường hợp sử dụng bảo lãnh dự thầu bằng văn bản giấy) theo yêu cầu của tổ chuyên gia thì nhà thầu sẽ bị xử lý theo đúng cam kết của nhà thầu trong đơn dự thầu d: trong vòng 05 ngày làm việc, kể từ ngày nhận được yêu cầu của tư vấn đấu thầu, nếu nhà thầu từ chối hoặc không nộp bản gốc thư bảo lãnh dự thầu, giấy chứng nhận bảo hiểm bảo lãnh (đối với trường hợp sử dụng bảo lãnh dự thầu bằng văn bản giấy) theo yêu cầu của tư vấn đấu thầu thì nhà thầu sẽ bị xử lý theo đúng cam kết của nhà thầu trong đơn dự thầu"
    },
    {
        "num": "260",
        "question": "Câu 260: Gói thầu nào sau đây không phải áp dụng đấu thầu qua mạng trên Hệ thống mạng đấu thầu quốc gia?",
        "options": {
            "A": "A: Gói thầu hỗn hợp theo phương thức 02 giai đoạn",
            "B": "B: Gói thầu đấu thầu rộng rãi quốc tế",
            "C": "C: Gói thầu áp dụng hình thức chỉ định thầu, đặt hàng, giao nhiệm vụ, mua sắm trực tiếp, tự thực hiện, đàm phán giá, lựa chọn nhà thầu trong trường hợp đặc biệt, gói thầu có sự tham gia của cộng đồng",
            "D": "D: Các phương án trên đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 260: gói thầu nào sau đây không phải áp dụng đấu thầu qua mạng trên hệ thống mạng đấu thầu quốc gia? a: gói thầu hỗn hợp theo phương thức 02 giai đoạn b: gói thầu đấu thầu rộng rãi quốc tế c: gói thầu áp dụng hình thức chỉ định thầu, đặt hàng, giao nhiệm vụ, mua sắm trực tiếp, tự thực hiện, đàm phán giá, lựa chọn nhà thầu trong trường hợp đặc biệt, gói thầu có sự tham gia của cộng đồng d: các phương án trên đều đúng"
    },
    {
        "num": "261",
        "question": "Câu 261: Việc hủy E-TBMT có thể được thực hiện tại thời điểm nào?",
        "options": {
            "A": "A: Được thực hiện tại thời điểm đóng thầu trong trường hợp không có nhà thầu tham dự thầu",
            "B": "B: Được thực hiện sau thời điểm mở thầu",
            "C": "C: Được thực hiện trước thời điểm đóng thầu trong trường hợp đã phát hành hồ sơ mời thầu trước ngày 01/7/2025 nhưng đến ngày 4/8/2025 chưa đóng thầu",
            "D": "D: Phương án A và C đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 261: việc hủy e-tbmt có thể được thực hiện tại thời điểm nào? a: được thực hiện tại thời điểm đóng thầu trong trường hợp không có nhà thầu tham dự thầu b: được thực hiện sau thời điểm mở thầu c: được thực hiện trước thời điểm đóng thầu trong trường hợp đã phát hành hồ sơ mời thầu trước ngày 01/7/2025 nhưng đến ngày 4/8/2025 chưa đóng thầu d: phương án a và c đều đúng"
    },
    {
        "num": "262",
        "question": "Câu 262: Khi chủ đầu tư sửa đổi E-HSMT, thay đổi thời điểm đóng thầu (nếu có) trên Hệ thống mạng đấu thầu quốc gia, nhận định nào sau đây đúng?",
        "options": {
            "A": "A: Nhà thầu chịu trách nhiệm theo dõi thông tin trên Hệ thống mạng đấu thầu quốc gia để cập nhật thông tin về việc sửa đổi E-HSMT, thay đổi thời điểm đóng thầu (nếu có) để làm cơ sở chuẩn bị E-HSDT",
            "B": "B: Nhà thầu phải tự chịu trách nhiệm và chịu bất lợi trong quá trình tham dự thầu nếu không theo dõi, cập nhật thông tin sửa đổi E-HSMT, thời điểm đóng thầu trên Hệ thống mạng đấu thầu quốc gia trong quá trình tham dự thầu",
            "C": "C: Hệ thống mạng đấu thầu quốc gia tự động gửi email thông báo về việc sửa đổi E-HSMT, thay đổi thời điểm đóng thầu (nếu có) cho các nhà thầu quan tâm đến gói thầu",
            "D": "D: Các phương án trên đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 262: khi chủ đầu tư sửa đổi e-hsmt, thay đổi thời điểm đóng thầu (nếu có) trên hệ thống mạng đấu thầu quốc gia, nhận định nào sau đây đúng? a: nhà thầu chịu trách nhiệm theo dõi thông tin trên hệ thống mạng đấu thầu quốc gia để cập nhật thông tin về việc sửa đổi e-hsmt, thay đổi thời điểm đóng thầu (nếu có) để làm cơ sở chuẩn bị e-hsdt b: nhà thầu phải tự chịu trách nhiệm và chịu bất lợi trong quá trình tham dự thầu nếu không theo dõi, cập nhật thông tin sửa đổi e-hsmt, thời điểm đóng thầu trên hệ thống mạng đấu thầu quốc gia trong quá trình tham dự thầu c: hệ thống mạng đấu thầu quốc gia tự động gửi email thông báo về việc sửa đổi e-hsmt, thay đổi thời điểm đóng thầu (nếu có) cho các nhà thầu quan tâm đến gói thầu d: các phương án trên đều đúng"
    },
    {
        "num": "263",
        "question": "Câu 263: Trường hợp E-HSMT không đầy đủ thông tin (thiếu thiết kế, bản vẽ và các tài liệu khác) hoặc thông tin không rõ ràng, gây khó khăn cho nhà thầu trong việc chuẩn bị EHSDT thì chủ đầu tư phải làm gì?",
        "options": {
            "A": "A: Phải sửa đổi, bổ sung E-HSMT cho phù hợp và tiến hành đăng tải lại E-HSMT",
            "B": "B: Thực hiện bổ sung, hoàn thiện cho phù hợp và sửa đổi trên Hệ thống",
            "C": "C: Đính kèm thêm các thành phần còn thiếu của E-HSMT trên Hệ thống",
            "D": "D: Hủy thầu"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 263: trường hợp e-hsmt không đầy đủ thông tin (thiếu thiết kế, bản vẽ và các tài liệu khác) hoặc thông tin không rõ ràng, gây khó khăn cho nhà thầu trong việc chuẩn bị ehsdt thì chủ đầu tư phải làm gì? a: phải sửa đổi, bổ sung e-hsmt cho phù hợp và tiến hành đăng tải lại e-hsmt b: thực hiện bổ sung, hoàn thiện cho phù hợp và sửa đổi trên hệ thống c: đính kèm thêm các thành phần còn thiếu của e-hsmt trên hệ thống d: hủy thầu"
    },
    {
        "num": "264",
        "question": "Câu 264: Việc phải ký kết hợp đồng điện tử trên Hệ thống mạng đấu thầu quốc gia bắt buộc áp dụng đối với gói thầu nào sau đây?",
        "options": {
            "A": "A: Gói thầu áp dụng đấu thầu rộng rãi, đấu thầu hạn chế, chào hàng cạnh tranh, chào giá trực tuyến, mua sắm trực tuyến mà việc thanh toán hợp đồng được thực hiện qua Kho bạc nhà nước",
            "B": "B: Gói thầu áp dụng đấu thầu rộng rãi, đấu thầu hạn chế, chào hàng cạnh tranh, chào giá trực tuyến, mua sắm trực tuyến mà việc thanh toán hợp đồng không thực hiện qua Kho bạc nhà nước",
            "C": "C: Tất cả các gói thầu áp dụng đấu thầu qua mạng",
            "D": "D: Tất cả các gói thầu áp dụng đấu thầu qua mạng và không qua mạng"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 264: việc phải ký kết hợp đồng điện tử trên hệ thống mạng đấu thầu quốc gia bắt buộc áp dụng đối với gói thầu nào sau đây? a: gói thầu áp dụng đấu thầu rộng rãi, đấu thầu hạn chế, chào hàng cạnh tranh, chào giá trực tuyến, mua sắm trực tuyến mà việc thanh toán hợp đồng được thực hiện qua kho bạc nhà nước b: gói thầu áp dụng đấu thầu rộng rãi, đấu thầu hạn chế, chào hàng cạnh tranh, chào giá trực tuyến, mua sắm trực tuyến mà việc thanh toán hợp đồng không thực hiện qua kho bạc nhà nước c: tất cả các gói thầu áp dụng đấu thầu qua mạng d: tất cả các gói thầu áp dụng đấu thầu qua mạng và không qua mạng"
    },
    {
        "num": "265",
        "question": "Câu 265: Đối với đấu thầu qua mạng, sau khi đánh giá E-HSDT, tổ trưởng tổ chuyên gia phải thực hiện nội dung gì sau đây trên Hệ thống mạng đấu thầu quốc gia?",
        "options": {
            "A": "A: Đính kèm bản scan báo cáo đánh giá E-HSDT (có chữ ký của tất cả thành viên trong tổ chuyên gia)",
            "B": "B: Đính kèm bản scan báo cáo đánh giá E-HSDT (không cần có chữ ký của tất cả thành viên trong tổ chuyên gia)",
            "C": "C: Đính kèm bản scan báo cáo đánh giá E-HSDT (chỉ cần chữ ký của tổ trưởng tổ chuyên gia)",
            "D": "D: Tất cả các phương án đều sai"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 265: đối với đấu thầu qua mạng, sau khi đánh giá e-hsdt, tổ trưởng tổ chuyên gia phải thực hiện nội dung gì sau đây trên hệ thống mạng đấu thầu quốc gia? a: đính kèm bản scan báo cáo đánh giá e-hsdt (có chữ ký của tất cả thành viên trong tổ chuyên gia) b: đính kèm bản scan báo cáo đánh giá e-hsdt (không cần có chữ ký của tất cả thành viên trong tổ chuyên gia) c: đính kèm bản scan báo cáo đánh giá e-hsdt (chỉ cần chữ ký của tổ trưởng tổ chuyên gia) d: tất cả các phương án đều sai"
    },
    {
        "num": "266",
        "question": "Câu 266: Gói thầu hàng hóa có giá gói thầu 02 tỷ đồng thực hiện chào giá trực tuyến theo quy trình rút gọn, trường hợp chủ đầu tư đăng tải thông báo mời thầu vào 11h00 ngày Thứ 2 (15/9/2025), thời điểm nào sau đây là thời điểm kết thúc chào giá trực tuyến sớm nhất?",
        "options": {
            "A": "A: 11h00 ngày Thứ 6 (19/9/2025)",
            "B": "B: 08h00 ngày Thứ 3 (23/9/2025)",
            "C": "C: 11h00 ngày Thứ 3 (23/9/2025)",
            "D": "D: 08h00 ngày Thứ 4 (24/9/2025)"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 266: gói thầu hàng hóa có giá gói thầu 02 tỷ đồng thực hiện chào giá trực tuyến theo quy trình rút gọn, trường hợp chủ đầu tư đăng tải thông báo mời thầu vào 11h00 ngày thứ 2 (15/9/2025), thời điểm nào sau đây là thời điểm kết thúc chào giá trực tuyến sớm nhất? a: 11h00 ngày thứ 6 (19/9/2025) b: 08h00 ngày thứ 3 (23/9/2025) c: 11h00 ngày thứ 3 (23/9/2025) d: 08h00 ngày thứ 4 (24/9/2025)"
    },
    {
        "num": "267",
        "question": "Câu 267: Đối với đấu thầu qua mạng, nhà thầu đính kèm bản scan thư giảm giá khi tham dự thầu trên Hệ thống mạng đấu thầu quốc gia thì việc đánh giá tệp tin đính kèm này được thực hiện theo phương án nào sau đây?",
        "options": {
            "A": "A: Không được xem xét, đánh giá",
            "B": "B: Được xem xét, đánh giá căn cứ tệp tin đính kèm",
            "C": "C: Được làm rõ trong trường hợp có sự sai khác thông tin về giảm giá giữa tệp tin đính kèm này và thông tin kê khai trong đơn dự thầu",
            "D": "D: Được bổ sung trong trường hợp có sự sai khác thông tin về giảm giá giữa tệp tin đính kèm này và thông tin kê khai trong đơn dự thầu"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 267: đối với đấu thầu qua mạng, nhà thầu đính kèm bản scan thư giảm giá khi tham dự thầu trên hệ thống mạng đấu thầu quốc gia thì việc đánh giá tệp tin đính kèm này được thực hiện theo phương án nào sau đây? a: không được xem xét, đánh giá b: được xem xét, đánh giá căn cứ tệp tin đính kèm c: được làm rõ trong trường hợp có sự sai khác thông tin về giảm giá giữa tệp tin đính kèm này và thông tin kê khai trong đơn dự thầu d: được bổ sung trong trường hợp có sự sai khác thông tin về giảm giá giữa tệp tin đính kèm này và thông tin kê khai trong đơn dự thầu"
    },
    {
        "num": "268",
        "question": "Câu 268: Đối với gói thầu mua sắm hàng hóa có giá gói thầu 15 tỷ đồng thực hiện đấu thầu rộng rãi qua mạng, trường hợp tại thời điểm đóng thầu không có nhà thầu tham dự thầu, chủ đầu tư quyết định xử lý tình huống theo cách gia hạn thời điểm đóng thầu thì thời gian gia hạn tối thiểu là bao nhiêu ngày?",
        "options": {
            "A": "A: 10 ngày",
            "B": "B: 05 ngày làm việc",
            "C": "C: 05 ngày",
            "D": "D: 03 ngày làm việc"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 268: đối với gói thầu mua sắm hàng hóa có giá gói thầu 15 tỷ đồng thực hiện đấu thầu rộng rãi qua mạng, trường hợp tại thời điểm đóng thầu không có nhà thầu tham dự thầu, chủ đầu tư quyết định xử lý tình huống theo cách gia hạn thời điểm đóng thầu thì thời gian gia hạn tối thiểu là bao nhiêu ngày? a: 10 ngày b: 05 ngày làm việc c: 05 ngày d: 03 ngày làm việc"
    },
    {
        "num": "269",
        "question": "Câu 269: Phương thức lựa chọn nhà thầu nào sau đây áp dụng cho đấu thầu qua mạng?",
        "options": {
            "A": "A: 01 giai đoạn, 01 túi hồ sơ",
            "B": "B: 02 giai đoạn, 01 túi hồ sơ",
            "C": "C: 02 giai đoạn, 02 túi hồ sơ",
            "D": "D: Các phương án trên đều đúng"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 269: phương thức lựa chọn nhà thầu nào sau đây áp dụng cho đấu thầu qua mạng? a: 01 giai đoạn, 01 túi hồ sơ b: 02 giai đoạn, 01 túi hồ sơ c: 02 giai đoạn, 02 túi hồ sơ d: các phương án trên đều đúng"
    },
    {
        "num": "270",
        "question": "Câu 270: Đối với dự toán mua sắm, hạn mức áp dụng chào giá trực tuyến theo quy trình thông thường đối với gói thầu mua sắm hàng hóa là?",
        "options": {
            "A": "A: Có giá gói thầu không quá 500 triệu đồng",
            "B": "B: Có giá gói thầu không quá 02 tỷ đồng",
            "C": "C: Có giá gói thầu không quá 05 tỷ đồng",
            "D": "D: Không có quy định về hạn mức áp dụng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 270: đối với dự toán mua sắm, hạn mức áp dụng chào giá trực tuyến theo quy trình thông thường đối với gói thầu mua sắm hàng hóa là? a: có giá gói thầu không quá 500 triệu đồng b: có giá gói thầu không quá 02 tỷ đồng c: có giá gói thầu không quá 05 tỷ đồng d: không có quy định về hạn mức áp dụng"
    },
    {
        "num": "271",
        "question": "Câu 271: Gói thầu hàng hóa có giá gói thầu 01 tỷ đồng thực hiện chào giá trực tuyến theo quy trình rút gọn, trường hợp chủ đầu tư đăng tải thông báo mời thầu vào 11h00 ngày Thứ 2 (15/9/2025), thời điểm nào sau đây là thời điểm kết thúc chào giá trực tuyến sớm nhất?",
        "options": {
            "A": "A: 08h00 ngày thứ 6 (19/9/2025)",
            "B": "B: 08h00 ngày thứ bẩy (20/9/2025)",
            "C": "C: 11h00 ngày thứ 6 (19/9/2025)",
            "D": "D: 08h00 ngày thứ 2 (22/9/2025)"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 271: gói thầu hàng hóa có giá gói thầu 01 tỷ đồng thực hiện chào giá trực tuyến theo quy trình rút gọn, trường hợp chủ đầu tư đăng tải thông báo mời thầu vào 11h00 ngày thứ 2 (15/9/2025), thời điểm nào sau đây là thời điểm kết thúc chào giá trực tuyến sớm nhất? a: 08h00 ngày thứ 6 (19/9/2025) b: 08h00 ngày thứ bẩy (20/9/2025) c: 11h00 ngày thứ 6 (19/9/2025) d: 08h00 ngày thứ 2 (22/9/2025)"
    },
    {
        "num": "272",
        "question": "Câu 272: Đối với đấu thầu qua mạng, thành phần nào sau đây không được coi là một phần của EHSMST, E-HSMT và nhà thầu không phải đáp ứng các yêu cầu này?",
        "options": {
            "A": "A: B ảng dữ liệu được số hóa dưới dạng webform trên Hệ thống mạng đấu thầu quốc gia",
            "B": "B: Tiêu chuẩn đánh giá về tính hợp lệ được đính kèm trên Hệ thống mạng đấu thầu quốc gia",
            "C": "C: Yêu cầu về năng lực, kinh nghiệm được đính kèm trên Hệ thống mạng đấu thầu quốc gia",
            "D": "D: P hương án B và C đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 272: đối với đấu thầu qua mạng, thành phần nào sau đây không được coi là một phần của ehsmst, e-hsmt và nhà thầu không phải đáp ứng các yêu cầu này? a: b ảng dữ liệu được số hóa dưới dạng webform trên hệ thống mạng đấu thầu quốc gia b: tiêu chuẩn đánh giá về tính hợp lệ được đính kèm trên hệ thống mạng đấu thầu quốc gia c: yêu cầu về năng lực, kinh nghiệm được đính kèm trên hệ thống mạng đấu thầu quốc gia d: p hương án b và c đều đúng"
    },
    {
        "num": "273",
        "question": "Câu 273: Yêu cầu nào sau đây là đúng đối với tệp tin (file) đăng tải trên Hệ thống mạng đấu thầu quốc gia?",
        "options": {
            "A": "A: Các file mở, đọc được bằng các phần mềm thông dụng như: các phần mềm đọc, soạn thảo văn bản MS Office hoặc Open Office; các phần mềm đọc file PDF; các phần mềm thiết kế thông dụng như AutoCad, Photoshop; phần mềm đọc file ảnh tích hợp sẵn trên Hệ điều hành Windows. Các file sử dụng phông chữ không thuộc bảng mã Unicode",
            "B": "B: Các file nén mở được bằng các phần mềm giải nén thông dụng như phần mềm giải nén ZIP tích hợp sẵn trên hệ điều hành Windows, MacOS hoặc phần mềm giải nén Rar hoặc 7Zip. Trường hợp sử dụng file nén, các file sau khi giải nén phải có định dạng đúng quy định.",
            "C": "C: Không bị nhiễm virus, không bị lỗi, hỏng và không thiết lập mật khẩu",
            "D": "D: Các phương án trên đều đúng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 273: yêu cầu nào sau đây là đúng đối với tệp tin (file) đăng tải trên hệ thống mạng đấu thầu quốc gia? a: các file mở, đọc được bằng các phần mềm thông dụng như: các phần mềm đọc, soạn thảo văn bản ms office hoặc open office; các phần mềm đọc file pdf; các phần mềm thiết kế thông dụng như autocad, photoshop; phần mềm đọc file ảnh tích hợp sẵn trên hệ điều hành windows. các file sử dụng phông chữ không thuộc bảng mã unicode b: các file nén mở được bằng các phần mềm giải nén thông dụng như phần mềm giải nén zip tích hợp sẵn trên hệ điều hành windows, macos hoặc phần mềm giải nén rar hoặc 7zip. trường hợp sử dụng file nén, các file sau khi giải nén phải có định dạng đúng quy định. c: không bị nhiễm virus, không bị lỗi, hỏng và không thiết lập mật khẩu d: các phương án trên đều đúng"
    },
    {
        "num": "274",
        "question": "Câu 274: Đối với đấu thầu qua mạng, trường hợp file đính kèm trong E-HSMT không thể mở hoặc không đọc được thì chủ đầu tư phải thực hiện hành động nào sau đây?",
        "options": {
            "A": "A: Đăng tải và phát hành lại toàn bộ E-HSMT",
            "B": "B: Sửa đổi E-HSMT và không phải phát hành lại toàn bộ E-HSMT",
            "C": "C: Đề nghị Trung tâm Đấu thầu qua mạng quốc gia sửa đổi E-HSMT trong trường hợp chủ đầu tư không sửa đổi được E-HSMT",
            "D": "D: Các phương án trên đều đúng"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 274: đối với đấu thầu qua mạng, trường hợp file đính kèm trong e-hsmt không thể mở hoặc không đọc được thì chủ đầu tư phải thực hiện hành động nào sau đây? a: đăng tải và phát hành lại toàn bộ e-hsmt b: sửa đổi e-hsmt và không phải phát hành lại toàn bộ e-hsmt c: đề nghị trung tâm đấu thầu qua mạng quốc gia sửa đổi e-hsmt trong trường hợp chủ đầu tư không sửa đổi được e-hsmt d: các phương án trên đều đúng"
    },
    {
        "num": "275",
        "question": "Câu 275: Đối với đấu thầu qua mạng, trường hợp Hệ thống mạng đấu thầu quốc gia gặp sự cố không thể vận hành và phải tự động gia hạn thời điểm đóng thầu của các gói thầu bị ảnh hưởng (có thời điểm đóng thầu trong thời gian từ khi Hệ thống bị sự cố cho đến thời điểm sau hoàn thành khắc phục sự cố 02 giờ) thì việc đánh giá E-HSDT được thực hiện trên cơ sở thời điểm đóng thầu nào sau đây?",
        "options": {
            "A": "A: Thời điểm đóng thầu nêu trong E-TBMT đã được đăng tải trước thời điểm Hệ thống mạng đấu thầu quốc gia gặp sự cố",
            "B": "B: Thời điểm đóng thầu mà Hệ thống mạng đấu thầu quốc gia tự động gia hạn",
            "C": "C: Do Chủ đầu tư quyết định",
            "D": "D: Phương án A và B đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 275: đối với đấu thầu qua mạng, trường hợp hệ thống mạng đấu thầu quốc gia gặp sự cố không thể vận hành và phải tự động gia hạn thời điểm đóng thầu của các gói thầu bị ảnh hưởng (có thời điểm đóng thầu trong thời gian từ khi hệ thống bị sự cố cho đến thời điểm sau hoàn thành khắc phục sự cố 02 giờ) thì việc đánh giá e-hsdt được thực hiện trên cơ sở thời điểm đóng thầu nào sau đây? a: thời điểm đóng thầu nêu trong e-tbmt đã được đăng tải trước thời điểm hệ thống mạng đấu thầu quốc gia gặp sự cố b: thời điểm đóng thầu mà hệ thống mạng đấu thầu quốc gia tự động gia hạn c: do chủ đầu tư quyết định d: phương án a và b đều đúng"
    },
    {
        "num": "276",
        "question": "Câu 276: Loại Chứng thư số nào sau đây được sử dụng trên Hệ thống mạng đấu thầu quốc gia?",
        "options": {
            "A": "A: Chứng thư số chuyên dùng do tất cả tổ chức có chức năng cung cấp dịch vụ chứng thực chữ ký số chuyên dùng cấp",
            "B": "B: Tất cả các loại chứng thư số",
            "C": "C: Chứng thư số công cộng do tổ chức cung cấp dịch vụ chứng thực chữ ký số công cộng cấp hoặc chứng thư số do tổ chức cung cấp dịch vụ chứng thực chữ ký số chuyên dùng Chính phủ cấp",
            "D": "D: Phương án A và C đều đúng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 276: loại chứng thư số nào sau đây được sử dụng trên hệ thống mạng đấu thầu quốc gia? a: chứng thư số chuyên dùng do tất cả tổ chức có chức năng cung cấp dịch vụ chứng thực chữ ký số chuyên dùng cấp b: tất cả các loại chứng thư số c: chứng thư số công cộng do tổ chức cung cấp dịch vụ chứng thực chữ ký số công cộng cấp hoặc chứng thư số do tổ chức cung cấp dịch vụ chứng thực chữ ký số chuyên dùng chính phủ cấp d: phương án a và c đều đúng"
    },
    {
        "num": "277",
        "question": "Câu 277: Đối với đấu thầu qua mạng, trường hợp nhà thầu sử dụng bảo lãnh dự thầu điện tử trên Hệ thống mạng đấu thầu quốc gia, phát biểu nào sau đây là đúng?",
        "options": {
            "A": "A: Giá trị bảo lãnh dự thầu luôn đáp ứng yêu cầu trong E-HSMT",
            "B": "B: Thời gian hiệu lực của bảo lãnh dự thầu luôn đáp ứng yêu cầu trong E-HSMT",
            "C": "C: Đối tượng thụ hưởng bảo lãnh dự thầu luôn đáp ứng yêu cầu trong E-HSMT",
            "D": "D: Các phương án trên đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 277: đối với đấu thầu qua mạng, trường hợp nhà thầu sử dụng bảo lãnh dự thầu điện tử trên hệ thống mạng đấu thầu quốc gia, phát biểu nào sau đây là đúng? a: giá trị bảo lãnh dự thầu luôn đáp ứng yêu cầu trong e-hsmt b: thời gian hiệu lực của bảo lãnh dự thầu luôn đáp ứng yêu cầu trong e-hsmt c: đối tượng thụ hưởng bảo lãnh dự thầu luôn đáp ứng yêu cầu trong e-hsmt d: các phương án trên đều đúng"
    },
    {
        "num": "278",
        "question": "Câu 278: Gói thầu mua sắm hàng hóa có: - Thời điểm đóng thầu theo E-TBMT là: 8h00 ngày 25/9/2025 - Hiệu lực của bảo đảm dự thầu theo yêu cầu của E-HSMT là: 90 ngày - Do lỗi hệ thống nên Hệ thống tự động gia hạn thời điểm đóng thầu mới là: 11h ngày 26/09/2025 Nhà thầu A đã nộp E-HSDT trước thời điểm Hệ thống xảy ra sự cố với hiệu lực của bảo đảm dự thầu là 90 ngày kể từ ngày 25/9/2025; Nhà thầu B nộp E-HSDT sau khi Hệ thống được khắc phục và trước thời điểm đóng thầu mới với hiệu lực của bảo đảm dự thầu là 90 ngày kể từ ngày 26/9/2025. Trong trường hợp này, bảo đảm dự thầu của nhà thầu A và nhà thầu B được đánh giá như thế nào?",
        "options": {
            "A": "A: Bảo đảm dự thầu của nhà thầu A được đánh giá là không hợp lệ; Bảo đảm dự thầu của nhà thầu B được đánh giá là hợp lệ",
            "B": "B: Bảo đảm dự thầu của nhà thầu A và nhà thầu B đều được đánh giá là hợp lệ",
            "C": "C: Bảo đảm dự thầu của nhà thầu A được đánh giá là hợp lệ; Bảo đảm dự thầu của nhà thầu B được đánh giá là không hợp lệ",
            "D": "D: Bảo đảm dự thầu của nhà thầu A và nhà thầu B đều được đánh giá là không hợp lệ"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 278: gói thầu mua sắm hàng hóa có: - thời điểm đóng thầu theo e-tbmt là: 8h00 ngày 25/9/2025 - hiệu lực của bảo đảm dự thầu theo yêu cầu của e-hsmt là: 90 ngày - do lỗi hệ thống nên hệ thống tự động gia hạn thời điểm đóng thầu mới là: 11h ngày 26/09/2025 nhà thầu a đã nộp e-hsdt trước thời điểm hệ thống xảy ra sự cố với hiệu lực của bảo đảm dự thầu là 90 ngày kể từ ngày 25/9/2025; nhà thầu b nộp e-hsdt sau khi hệ thống được khắc phục và trước thời điểm đóng thầu mới với hiệu lực của bảo đảm dự thầu là 90 ngày kể từ ngày 26/9/2025. trong trường hợp này, bảo đảm dự thầu của nhà thầu a và nhà thầu b được đánh giá như thế nào? a: bảo đảm dự thầu của nhà thầu a được đánh giá là không hợp lệ; bảo đảm dự thầu của nhà thầu b được đánh giá là hợp lệ b: bảo đảm dự thầu của nhà thầu a và nhà thầu b đều được đánh giá là hợp lệ c: bảo đảm dự thầu của nhà thầu a được đánh giá là hợp lệ; bảo đảm dự thầu của nhà thầu b được đánh giá là không hợp lệ d: bảo đảm dự thầu của nhà thầu a và nhà thầu b đều được đánh giá là không hợp lệ"
    },
    {
        "num": "279",
        "question": "Câu 279: So sánh điều kiện xét duyệt trúng thầu giữa phương pháp giá cố định và phương pháp dựa trên kỹ thuật đối với gói thầu dịch vụ tư vấn, điểm chung quyết định để nhà thầu được xếp hạng thứ nhất là gì?",
        "options": {
            "A": "A: Có giá dự thầu thấp nhất",
            "B": "B: Có điểm tổng hợp cao nhất",
            "C": "C: Có điểm kỹ thuật cao nhất",
            "D": "D: Có giá đề nghị trúng thầu thấp nhất"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 279: so sánh điều kiện xét duyệt trúng thầu giữa phương pháp giá cố định và phương pháp dựa trên kỹ thuật đối với gói thầu dịch vụ tư vấn, điểm chung quyết định để nhà thầu được xếp hạng thứ nhất là gì? a: có giá dự thầu thấp nhất b: có điểm tổng hợp cao nhất c: có điểm kỹ thuật cao nhất d: có giá đề nghị trúng thầu thấp nhất"
    },
    {
        "num": "280",
        "question": "Câu 280: Phương pháp kết hợp giữa kỹ thuật và giá được áp dụng cho gói thầu tư vấn có đặc điểm nào trong các phương án sau đây?",
        "options": {
            "A": "A: Gói thầu tư vấn đơn giản, chi phí thấp",
            "B": "B: Gói thầu tư vấn có yêu cầu kỹ thuật rất cao, chi phí cố định",
            "C": "C: Gói thầu tư vấn chú trọng tới cả chất lượng và chi phí thực hiện",
            "D": "D: Gói thầu tư vấn có quy trình thực hiện đã được tiêu chuẩn hoá"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 280: phương pháp kết hợp giữa kỹ thuật và giá được áp dụng cho gói thầu tư vấn có đặc điểm nào trong các phương án sau đây? a: gói thầu tư vấn đơn giản, chi phí thấp b: gói thầu tư vấn có yêu cầu kỹ thuật rất cao, chi phí cố định c: gói thầu tư vấn chú trọng tới cả chất lượng và chi phí thực hiện d: gói thầu tư vấn có quy trình thực hiện đã được tiêu chuẩn hoá"
    },
    {
        "num": "281",
        "question": "Câu 281: Khi sử dụng phương pháp chấm điểm để xây dựng tiêu chuẩn đánh giá về kỹ thuật, mức điểm yêu cầu tối thiểu về kỹ thuật được quy định là bao nhiêu?",
        "options": {
            "A": "A: Không thấp hơn 60% tổng số điểm kỹ thuật",
            "B": "B: Không thấp hơn 70% tổng số điểm kỹ thuật",
            "C": "C: Không thấp hơn 80% tổng số điểm kỹ thuật",
            "D": "D: Không thấp hơn 90% tổng số điểm kỹ thuật"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 281: khi sử dụng phương pháp chấm điểm để xây dựng tiêu chuẩn đánh giá về kỹ thuật, mức điểm yêu cầu tối thiểu về kỹ thuật được quy định là bao nhiêu? a: không thấp hơn 60% tổng số điểm kỹ thuật b: không thấp hơn 70% tổng số điểm kỹ thuật c: không thấp hơn 80% tổng số điểm kỹ thuật d: không thấp hơn 90% tổng số điểm kỹ thuật"
    },
    {
        "num": "282",
        "question": "Câu 282: Đối với gói thầu mua sắm hàng hóa, xây lắp, phi tư vấn, hỗn hợp, phương pháp giá đánh giá được áp dụng cho các hình thức lựa chọn nhà thầu nào?",
        "options": {
            "A": "A: Chỉ áp dụng với đấu thầu rộng rãi",
            "B": "B: Chỉ định thầu và mua sắm trực tiếp",
            "C": "C: Đấu thầu rộng rãi, đấu thầu hạn chế, chào hàng cạnh tranh",
            "D": "D: Tất cả hình thức lựa chọn nhà thầu"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 282: đối với gói thầu mua sắm hàng hóa, xây lắp, phi tư vấn, hỗn hợp, phương pháp giá đánh giá được áp dụng cho các hình thức lựa chọn nhà thầu nào? a: chỉ áp dụng với đấu thầu rộng rãi b: chỉ định thầu và mua sắm trực tiếp c: đấu thầu rộng rãi, đấu thầu hạn chế, chào hàng cạnh tranh d: tất cả hình thức lựa chọn nhà thầu"
    },
    {
        "num": "283",
        "question": "Câu 283: Điều kiện nào sau đây là bắt buộc đối với nhà thầu xây lắp nhưng không được đề cập trong điều kiện xét duyệt trúng thầu đối với nhà thầu tư vấn là tổ chức?",
        "options": {
            "A": "A: Có hồ sơ dự thầu hợp lệ",
            "B": "B: Có giá đề nghị trúng thầu không vượt giá gói thầu",
            "C": "C: Có đề xuất kỹ thuật đáp ứng yêu cầu",
            "D": "D: Có giá trị phần sai lệch thiếu không quá 10% giá dự thầu"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 283: điều kiện nào sau đây là bắt buộc đối với nhà thầu xây lắp nhưng không được đề cập trong điều kiện xét duyệt trúng thầu đối với nhà thầu tư vấn là tổ chức? a: có hồ sơ dự thầu hợp lệ b: có giá đề nghị trúng thầu không vượt giá gói thầu c: có đề xuất kỹ thuật đáp ứng yêu cầu d: có giá trị phần sai lệch thiếu không quá 10% giá dự thầu"
    },
    {
        "num": "284",
        "question": "Câu 284: Khi sửa đổi hợp đồng làm thay đổi thời gian thực hiện nhưng không vượt thời gian thực hiện dự án, ai có quyền quyết định sửa đổi hợp đồng?",
        "options": {
            "A": "A: Người có thẩm quyền",
            "B": "B: Chủ đầu tư",
            "C": "C: Cơ quan quản lý cấp trên của chủ đầu tư",
            "D": "D: Bên mời thầu"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 284: khi sửa đổi hợp đồng làm thay đổi thời gian thực hiện nhưng không vượt thời gian thực hiện dự án, ai có quyền quyết định sửa đổi hợp đồng? a: người có thẩm quyền b: chủ đầu tư c: cơ quan quản lý cấp trên của chủ đầu tư d: bên mời thầu"
    },
    {
        "num": "285",
        "question": "Câu 285: Thời gian có hiệu lực của bảo đảm thực hiện hợp đồng được tính từ khi nào đến khi nào?",
        "options": {
            "A": "A: Từ ngày ký hợp đồng đến ngày thanh toán cuối cùng",
            "B": "B: Từ ngày hợp đồng có hiệu lực đến ngày các bên hoàn thành nghĩa vụ hoặc chuyển sang thực hiện nghĩa vụ bảo hành đối với trường hợp có quy định về bảo hành",
            "C": "C: Từ ngày nộp hồ sơ dự thầu đến ngày hoàn thành nghĩa vụ theo hợp đồng",
            "D": "D: Từ ngày thông báo trúng thầu đến ngày hết thời hạn bảo hành"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 285: thời gian có hiệu lực của bảo đảm thực hiện hợp đồng được tính từ khi nào đến khi nào? a: từ ngày ký hợp đồng đến ngày thanh toán cuối cùng b: từ ngày hợp đồng có hiệu lực đến ngày các bên hoàn thành nghĩa vụ hoặc chuyển sang thực hiện nghĩa vụ bảo hành đối với trường hợp có quy định về bảo hành c: từ ngày nộp hồ sơ dự thầu đến ngày hoàn thành nghĩa vụ theo hợp đồng d: từ ngày thông báo trúng thầu đến ngày hết thời hạn bảo hành"
    },
    {
        "num": "286",
        "question": "Câu 286: Hợp đồng theo thời gian có thể áp dụng trong trường hợp nào?",
        "options": {
            "A": "A: Trong tình trạng khẩn cấp",
            "B": "B: Sửa chữa, bảo trì công trình, máy móc, thiết bị",
            "C": "C: Dịch vụ tư vấn khi khó xác định được phạm vi và thời gian thực hiện dịch vụ",
            "D": "D: Tất cả phương án trên đều đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 286: hợp đồng theo thời gian có thể áp dụng trong trường hợp nào? a: trong tình trạng khẩn cấp b: sửa chữa, bảo trì công trình, máy móc, thiết bị c: dịch vụ tư vấn khi khó xác định được phạm vi và thời gian thực hiện dịch vụ d: tất cả phương án trên đều đúng"
    },
    {
        "num": "287",
        "question": "Câu 287: Giá trị bảo đảm thực hiện hợp đồng được xác định dựa trên cơ sở nào?",
        "options": {
            "A": "A: Giá gói thầu",
            "B": "B: Giá hợp đồng",
            "C": "C: Giá dự thầu của nhà thầu",
            "D": "D: Tổng mức đầu tư của dự án"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 287: giá trị bảo đảm thực hiện hợp đồng được xác định dựa trên cơ sở nào? a: giá gói thầu b: giá hợp đồng c: giá dự thầu của nhà thầu d: tổng mức đầu tư của dự án"
    },
    {
        "num": "288",
        "question": "Câu 288: Trường hợp nào sau đây chủ đầu tư được tự quyết định sửa đổi hợp đồng mà không cần người có thẩm quyền cho phép?",
        "options": {
            "A": "A: Sửa đổi hợp đồng làm vượt giá gói thầu đã duyệt và vượt tổng mức đầu tư của dự án",
            "B": "B: Sửa đổi hợp đồng làm thay đổi thời gian thực hiện hợp đồng nhưng không làm vượt thời gian thực hiện dự án hoặc vượt giá gói thầu (bao gồm dự phòng) được duyệt nhưng không làm vượt tổng mức đầu tư",
            "C": "C: Sửa đổi hợp đồng làm thay đổi thời gian thực hiện hợp đồng và vượt thời gian thực hiện dự án",
            "D": "D: Sửa đổi hợp đồng làm thay đổi thiết kế cơ sở dẫn đến phải điều chỉnh chủ trương đầu tư"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 288: trường hợp nào sau đây chủ đầu tư được tự quyết định sửa đổi hợp đồng mà không cần người có thẩm quyền cho phép? a: sửa đổi hợp đồng làm vượt giá gói thầu đã duyệt và vượt tổng mức đầu tư của dự án b: sửa đổi hợp đồng làm thay đổi thời gian thực hiện hợp đồng nhưng không làm vượt thời gian thực hiện dự án hoặc vượt giá gói thầu (bao gồm dự phòng) được duyệt nhưng không làm vượt tổng mức đầu tư c: sửa đổi hợp đồng làm thay đổi thời gian thực hiện hợp đồng và vượt thời gian thực hiện dự án d: sửa đổi hợp đồng làm thay đổi thiết kế cơ sở dẫn đến phải điều chỉnh chủ trương đầu tư"
    },
    {
        "num": "289",
        "question": "Câu 289: Các bên không phải ký kết văn bản sửa đổi hợp đồng khi thay đổi giá hợp đồng nếu đáp ứng đủ điều kiện nào sau đây?",
        "options": {
            "A": "A: Không vượt giá gói thầu, nhưng có thể vượt thời gian thực hiện gói thầu ghi trong hợp đồng",
            "B": "B: Không vượt giá gói thầu, không vượt thời gian thực hiện gói thầu ghi trong hợp đồng và phương pháp, công thức, hạng mục và các nội dung cần thiết để điều chỉnh đã quy định trong hợp đồng",
            "C": "C: Không vượt thời gian thực hiện gói thầu ghi trong hợp đồng nhưng có thể vượt giá gói thầu",
            "D": "D: Khi thay đổi thời gian thực hiện hợp đồng nhưng không làm vượt thời gian thực hiện dự án hoặc vượt giá gói thầu (bao gồm dự phòng) được duyệt nhưng không làm vượt tổng mức đầu tư"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 289: các bên không phải ký kết văn bản sửa đổi hợp đồng khi thay đổi giá hợp đồng nếu đáp ứng đủ điều kiện nào sau đây? a: không vượt giá gói thầu, nhưng có thể vượt thời gian thực hiện gói thầu ghi trong hợp đồng b: không vượt giá gói thầu, không vượt thời gian thực hiện gói thầu ghi trong hợp đồng và phương pháp, công thức, hạng mục và các nội dung cần thiết để điều chỉnh đã quy định trong hợp đồng c: không vượt thời gian thực hiện gói thầu ghi trong hợp đồng nhưng có thể vượt giá gói thầu d: khi thay đổi thời gian thực hiện hợp đồng nhưng không làm vượt thời gian thực hiện dự án hoặc vượt giá gói thầu (bao gồm dự phòng) được duyệt nhưng không làm vượt tổng mức đầu tư"
    },
    {
        "num": "290",
        "question": "Câu 290: Đâu là điểm khác biệt chính giữa hợp đồng theo đơn giá cố định và hợp đồng theo đơn giá điều chỉnh?",
        "options": {
            "A": "A: Hợp đồng theo đơn giá cố định áp dụng cho gói thầu có thời gian thực hiện dài, hợp đồng theo đơn giá điều chỉnh áp dụng cho gói thầu có thời gian thực hiện ngắn",
            "B": "B: Đơn giá trong hợp đồng đơn giá cố định không thay đổi, còn đơn giá trong hợp đồng đơn giá điều chỉnh có thể thay đổi",
            "C": "C: Hợp đồng theo đơn giá cố định không có chi phí dự phòng, còn hợp đồng theo đơn giá điều chỉnh có chi phí dự phòng",
            "D": "D: Hợp đồng theo đơn giá cố định chỉ áp dụng cho gói thầu dịch vụ tư vấn, hợp đồng theo đơn giá điều chỉnh áp dụng cho gói thầu xây lắp"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 290: đâu là điểm khác biệt chính giữa hợp đồng theo đơn giá cố định và hợp đồng theo đơn giá điều chỉnh? a: hợp đồng theo đơn giá cố định áp dụng cho gói thầu có thời gian thực hiện dài, hợp đồng theo đơn giá điều chỉnh áp dụng cho gói thầu có thời gian thực hiện ngắn b: đơn giá trong hợp đồng đơn giá cố định không thay đổi, còn đơn giá trong hợp đồng đơn giá điều chỉnh có thể thay đổi c: hợp đồng theo đơn giá cố định không có chi phí dự phòng, còn hợp đồng theo đơn giá điều chỉnh có chi phí dự phòng d: hợp đồng theo đơn giá cố định chỉ áp dụng cho gói thầu dịch vụ tư vấn, hợp đồng theo đơn giá điều chỉnh áp dụng cho gói thầu xây lắp"
    },
    {
        "num": "291",
        "question": "Câu 291: So sánh hai tình huống sửa đổi hợp đồng: (1) Vượt giá gói thầu 10% nhưng không vượt tổng mức đầu tư; (2) Vượt giá gói thầu 2% và làm tổng mức đầu tư tăng 1%, thẩm quyền phê duyệt có gì khác nhau?",
        "options": {
            "A": "A: Cả 2 tình huống đều do chủ đầu tư quyết định",
            "B": "B: Tình huống (1) do chủ đầu tư quyết định, tình huống (2) phải trình người có thẩm quyền xem xét, quyết định",
            "C": "C: Cả 2 tình huống đều do người có thẩm quyền quyết định",
            "D": "D: Tình huống (1) phải trình người có thẩm quyền cho phép, tình huống (2) do Chủ tịch Uỷ ban nhân dân tỉnh quyết định"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 291: so sánh hai tình huống sửa đổi hợp đồng: (1) vượt giá gói thầu 10% nhưng không vượt tổng mức đầu tư; (2) vượt giá gói thầu 2% và làm tổng mức đầu tư tăng 1%, thẩm quyền phê duyệt có gì khác nhau? a: cả 2 tình huống đều do chủ đầu tư quyết định b: tình huống (1) do chủ đầu tư quyết định, tình huống (2) phải trình người có thẩm quyền xem xét, quyết định c: cả 2 tình huống đều do người có thẩm quyền quyết định d: tình huống (1) phải trình người có thẩm quyền cho phép, tình huống (2) do chủ tịch uỷ ban nhân dân tỉnh quyết định"
    },
    {
        "num": "292",
        "question": "Câu 292: Loại hợp đồng nào được áp dụng khi tại thời điểm lựa chọn nhà thầu chưa đủ cơ sở xác định phạm vi công việc, nhu cầu cần thiết về các yếu tố, chi phí đầu vào để thực hiện các công việc dự kiến của hợp đồng?",
        "options": {
            "A": "A: Hợp đồng trọn gói",
            "B": "B: Hợp đồng theo chi phí cộng phí",
            "C": "C: Hợp đồng theo đơn giá cố định",
            "D": "D: Hợp đồng theo kết quả đầu ra"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 292: loại hợp đồng nào được áp dụng khi tại thời điểm lựa chọn nhà thầu chưa đủ cơ sở xác định phạm vi công việc, nhu cầu cần thiết về các yếu tố, chi phí đầu vào để thực hiện các công việc dự kiến của hợp đồng? a: hợp đồng trọn gói b: hợp đồng theo chi phí cộng phí c: hợp đồng theo đơn giá cố định d: hợp đồng theo kết quả đầu ra"
    },
    {
        "num": "293",
        "question": "Câu 293: Gói thầu xây lắp A được phê duyệt KHLCNT với thời gian thực hiện gói thầu là 120 ngày. Trong quá trình thực hiện Hợp đồng, do có phát sinh dẫn tới thời gian thực hiện gói thầu bị kéo dài thành 180 ngày. Trong trường hợp này, chủ đầu tư xử lý như thế nào?",
        "options": {
            "A": "A: Báo cáo người có thẩm quyền trước khi điều chỉnh thời gian thực hiện gói thầu trong kế hoạch lựa chọn nhà thầu đã được phê duyệt",
            "B": "B: Chủ đầu tư thực hiện điều chỉnh thời gian thực hiện gói thầu trong kế hoạch lựa chọn nhà thầu đã được phê duyệt mà không cần báo cáo người có thẩm quyền",
            "C": "C: Chủ đầu tư không cần điều chỉnh kế hoạch lựa chọn nhà thầu",
            "D": "D: Các phương án trên đều sai"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 293: gói thầu xây lắp a được phê duyệt khlcnt với thời gian thực hiện gói thầu là 120 ngày. trong quá trình thực hiện hợp đồng, do có phát sinh dẫn tới thời gian thực hiện gói thầu bị kéo dài thành 180 ngày. trong trường hợp này, chủ đầu tư xử lý như thế nào? a: báo cáo người có thẩm quyền trước khi điều chỉnh thời gian thực hiện gói thầu trong kế hoạch lựa chọn nhà thầu đã được phê duyệt b: chủ đầu tư thực hiện điều chỉnh thời gian thực hiện gói thầu trong kế hoạch lựa chọn nhà thầu đã được phê duyệt mà không cần báo cáo người có thẩm quyền c: chủ đầu tư không cần điều chỉnh kế hoạch lựa chọn nhà thầu d: các phương án trên đều sai"
    },
    {
        "num": "294",
        "question": "Câu 294: Gói thầu áp dụng hình thức chào giá trực tuyến rút gọn, việc phê duyệt kết quả lựa chọn nhà thầu thực hiện như thế nào?",
        "options": {
            "A": "A: Trên cơ sở đề nghị của tổ chuyên gia",
            "B": "B: Trên cơ sở đề nghị của tổ thẩm định",
            "C": "C: Trên cơ sở chấp thuận được trao hợp đồng của nhà thầu",
            "D": "D: Phương án A và B đều đúng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 294: gói thầu áp dụng hình thức chào giá trực tuyến rút gọn, việc phê duyệt kết quả lựa chọn nhà thầu thực hiện như thế nào? a: trên cơ sở đề nghị của tổ chuyên gia b: trên cơ sở đề nghị của tổ thẩm định c: trên cơ sở chấp thuận được trao hợp đồng của nhà thầu d: phương án a và b đều đúng"
    },
    {
        "num": "295",
        "question": "Câu 295: Việc xét duyệt trúng thầu đối với gói thầu áp dụng hình thức chào giá trực tuyến theo quy trình rút gọn thực hiện như thế nào?",
        "options": {
            "A": "A: Căn cứ vào giá dự thầu trong đơn dự thầu của nhà thầu",
            "B": "B: Căn cứ vào giá gói thầu trong kế hoạch lựa chọn nhà thầu được phê duyệt",
            "C": "C: Căn cứ vào giá dự thầu tại thời điểm kết thúc chào giá trực tuyến của nhà thầu xếp thứ nhất",
            "D": "D: Các phương án trên đều sai"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 295: việc xét duyệt trúng thầu đối với gói thầu áp dụng hình thức chào giá trực tuyến theo quy trình rút gọn thực hiện như thế nào? a: căn cứ vào giá dự thầu trong đơn dự thầu của nhà thầu b: căn cứ vào giá gói thầu trong kế hoạch lựa chọn nhà thầu được phê duyệt c: căn cứ vào giá dự thầu tại thời điểm kết thúc chào giá trực tuyến của nhà thầu xếp thứ nhất d: các phương án trên đều sai"
    },
    {
        "num": "296",
        "question": "Câu 296: Nhận định nào sau đây là đúng?",
        "options": {
            "A": "A: Việc áp dụng mua sắm trực tuyến không cần phê duyệt trong kế hoạch lựa chọn nhà thầu và được áp dụng đối với hàng hóa, dịch vụ tư vấn của gói thầu thuộc dự toán mua sắm có giá gói thầu không quá 500 triệu đồng",
            "B": "B: Việc áp dụng mua sắm trực tuyến phải được phê duyệt trong kế hoạch lựa chọn nhà thầu và được áp dụng đối với gói thầu mua sắm hàng hóa, gói thầu dịch vụ tư vấn thuộc dự toán mua sắm có giá gói thầu không quá 500 triệu đồng",
            "C": "C: Mua sắm trực tuyến phải được phê duyệt trong kế hoạch lựa chọn nhà thầu và được áp dụng đối với gói thầu mua sắm hàng hóa, gói thầu dịch vụ tư vấn thuộc dự toán có giá gói thầu không quá 01 tỷ đồng",
            "D": "D: Các phương án trên đều sai"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 296: nhận định nào sau đây là đúng? a: việc áp dụng mua sắm trực tuyến không cần phê duyệt trong kế hoạch lựa chọn nhà thầu và được áp dụng đối với hàng hóa, dịch vụ tư vấn của gói thầu thuộc dự toán mua sắm có giá gói thầu không quá 500 triệu đồng b: việc áp dụng mua sắm trực tuyến phải được phê duyệt trong kế hoạch lựa chọn nhà thầu và được áp dụng đối với gói thầu mua sắm hàng hóa, gói thầu dịch vụ tư vấn thuộc dự toán mua sắm có giá gói thầu không quá 500 triệu đồng c: mua sắm trực tuyến phải được phê duyệt trong kế hoạch lựa chọn nhà thầu và được áp dụng đối với gói thầu mua sắm hàng hóa, gói thầu dịch vụ tư vấn thuộc dự toán có giá gói thầu không quá 01 tỷ đồng d: các phương án trên đều sai"
    },
    {
        "num": "297",
        "question": "Câu 297: Trường hợp gói thầu có giá gói thầu dưới 500 triệu đồng đối với dự toán mua sắm thì chủ đầu tư được quyết định cho phép nhà thầu nào sau đây được tham dự thầu?",
        "options": {
            "A": "A: Nhà thầu có từ 50% lao động trở lên là người khuyết tật, thương binh, dân tộc thiểu số có hợp đồng lao động với thời gian thực hiện hợp đồng từ 03 tháng trở lên và đến thời điểm đóng thầu hợp đồng vẫn còn hiệu lực",
            "B": "B: Nhà thầu có từ 25% lao động trở lên là người khuyết tật, thương binh, dân tộc thiểu số có hợp đồng lao động với thời gian thực hiện hợp đồng từ 03 tháng trở lên và đến thời điểm đóng thầu hợp đồng vẫn còn hiệu lực",
            "C": "C: Nhà thầu có từ 50% lao động trở lên là người khuyết tật, thương binh, dân tộc thiểu số có hợp đồng lao động với thời gian thực hiện hợp đồng dưới 03 tháng và đến thời điểm đóng thầu hợp đồng vẫn còn hiệu lực",
            "D": "D: Nhà thầu có từ 25% lao động trở lên là người khuyết tật, thương binh, dân tộc thiểu số có hợp đồng lao động với thời gian thực hiện hợp đồng dưới 03 tháng và đến thời điểm đóng thầu hợp đồng vẫn còn hiệu lực"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 297: trường hợp gói thầu có giá gói thầu dưới 500 triệu đồng đối với dự toán mua sắm thì chủ đầu tư được quyết định cho phép nhà thầu nào sau đây được tham dự thầu? a: nhà thầu có từ 50% lao động trở lên là người khuyết tật, thương binh, dân tộc thiểu số có hợp đồng lao động với thời gian thực hiện hợp đồng từ 03 tháng trở lên và đến thời điểm đóng thầu hợp đồng vẫn còn hiệu lực b: nhà thầu có từ 25% lao động trở lên là người khuyết tật, thương binh, dân tộc thiểu số có hợp đồng lao động với thời gian thực hiện hợp đồng từ 03 tháng trở lên và đến thời điểm đóng thầu hợp đồng vẫn còn hiệu lực c: nhà thầu có từ 50% lao động trở lên là người khuyết tật, thương binh, dân tộc thiểu số có hợp đồng lao động với thời gian thực hiện hợp đồng dưới 03 tháng và đến thời điểm đóng thầu hợp đồng vẫn còn hiệu lực d: nhà thầu có từ 25% lao động trở lên là người khuyết tật, thương binh, dân tộc thiểu số có hợp đồng lao động với thời gian thực hiện hợp đồng dưới 03 tháng và đến thời điểm đóng thầu hợp đồng vẫn còn hiệu lực"
    },
    {
        "num": "298",
        "question": "Câu 298: Trường hợp nào sau đây nhà thầu bị coi là không đáp ứng tư cách hợp lệ khi tham dự thầu theo quy định tại khoản 1 Điều 5 của Luật Đấu thầu?",
        "options": {
            "A": "A: Nhà thầu A sử dụng tài khoản tham gia Hệ thống của chi nhánh B để tham dự thầu",
            "B": "B: Nhà thầu A sử dụng tài khoản tham gia Hệ thống của chính đơn vị mình để tham dự thầu",
            "C": "C: Nhà thầu A sử dụng tài khoản tham gia Hệ thống của công ty con hạch toán phụ thuộc C để tham dự thầu",
            "D": "D: Đáp án A và C là đúng"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 298: trường hợp nào sau đây nhà thầu bị coi là không đáp ứng tư cách hợp lệ khi tham dự thầu theo quy định tại khoản 1 điều 5 của luật đấu thầu? a: nhà thầu a sử dụng tài khoản tham gia hệ thống của chi nhánh b để tham dự thầu b: nhà thầu a sử dụng tài khoản tham gia hệ thống của chính đơn vị mình để tham dự thầu c: nhà thầu a sử dụng tài khoản tham gia hệ thống của công ty con hạch toán phụ thuộc c để tham dự thầu d: đáp án a và c là đúng"
    },
    {
        "num": "299",
        "question": "Câu 299: E-HSMT gói thầu mua sắm hàng hóa có yêu cầu cung cấp hàng mẫu, trong trường hợp này hàng mẫu được nhà thầu gửi đến chủ đầu tư theo cách thức nào sau đây là phù hợp?",
        "options": {
            "A": "A: Nhà thầu có thể nộp bổ sung hàng mẫu trong thời hạn 05 ngày làm việc sau thời điểm đóng thầu",
            "B": "B: Nhà thầu phải nộp hàng mẫu ngay sau khi nộp thành công E-HSDT trên Hệ thống mạng đấu thầu quốc gia",
            "C": "C: Nhà thầu nộp hàng mẫu trong thời hạn 05 ngày sau khi nộp thành công E-HSDT trên Hệ thống mạng đấu thầu quốc gia",
            "D": "D: Các phương án trên đều sai."
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 299: e-hsmt gói thầu mua sắm hàng hóa có yêu cầu cung cấp hàng mẫu, trong trường hợp này hàng mẫu được nhà thầu gửi đến chủ đầu tư theo cách thức nào sau đây là phù hợp? a: nhà thầu có thể nộp bổ sung hàng mẫu trong thời hạn 05 ngày làm việc sau thời điểm đóng thầu b: nhà thầu phải nộp hàng mẫu ngay sau khi nộp thành công e-hsdt trên hệ thống mạng đấu thầu quốc gia c: nhà thầu nộp hàng mẫu trong thời hạn 05 ngày sau khi nộp thành công e-hsdt trên hệ thống mạng đấu thầu quốc gia d: các phương án trên đều sai."
    },
    {
        "num": "300",
        "question": "Câu 300: Đối với đấu thầu không qua mạng, biên bản mở thầu bắt buộc phải có chữ ký của các chủ thể nào sau đây?",
        "options": {
            "A": "A: Chủ đầu tư, tổ chuyên gia và các nhà thầu tham dự lễ mở thầu",
            "B": "B: Chủ đầu tư, tổ chuyên gia và các nhà thầu tham dự thầu",
            "C": "C: Chủ đầu tư và các nhà thầu tham dự lễ mở thầu",
            "D": "D: Các phương án trên đều đúng"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 300: đối với đấu thầu không qua mạng, biên bản mở thầu bắt buộc phải có chữ ký của các chủ thể nào sau đây? a: chủ đầu tư, tổ chuyên gia và các nhà thầu tham dự lễ mở thầu b: chủ đầu tư, tổ chuyên gia và các nhà thầu tham dự thầu c: chủ đầu tư và các nhà thầu tham dự lễ mở thầu d: các phương án trên đều đúng"
    },
    {
        "num": "301",
        "question": "Câu 301: Đối với đấu thầu qua mạng, nội dung nào sau đây là đúng?",
        "options": {
            "A": "A: Việc đánh giá HSDT được thực hiện trên bản chụp",
            "B": "B: Nhà thầu phải chịu trách nhiệm về tính thống nhất giữa bản gốc và bản chụp",
            "C": "C: Trường hợp có sự sai khác giữa bản gốc và bản chụp nhưng không làm thay đổi thứ tự xếp hạng nhà thầu thì căn cứ vào bản gốc để đánh giá",
            "D": "D: Các phương án trên đều sai"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 301: đối với đấu thầu qua mạng, nội dung nào sau đây là đúng? a: việc đánh giá hsdt được thực hiện trên bản chụp b: nhà thầu phải chịu trách nhiệm về tính thống nhất giữa bản gốc và bản chụp c: trường hợp có sự sai khác giữa bản gốc và bản chụp nhưng không làm thay đổi thứ tự xếp hạng nhà thầu thì căn cứ vào bản gốc để đánh giá d: các phương án trên đều sai"
    },
    {
        "num": "302",
        "question": "Câu 302: Đối với nhà thầu liên danh, việc ký kết văn bản hợp đồng được thực hiện như thế nào?",
        "options": {
            "A": "A: Các thành viên liên danh có thể ủy quyền cho thành viên đứng đầu liên danh ký, đóng dấu (nếu có)",
            "B": "B: Tất cả thành viên tham gia liên danh phải trực tiếp ký, đóng dấu (nếu có)",
            "C": "C: Các thành viên liên danh có thể ủy quyền cho bất kỳ thành viên nào trong liên danh ký, đóng dấu (nếu có)",
            "D": "D: Bất kỳ thành viên nào trong liên danh cũng có thể đại diện ký, đóng dấu (nếu có)"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 302: đối với nhà thầu liên danh, việc ký kết văn bản hợp đồng được thực hiện như thế nào? a: các thành viên liên danh có thể ủy quyền cho thành viên đứng đầu liên danh ký, đóng dấu (nếu có) b: tất cả thành viên tham gia liên danh phải trực tiếp ký, đóng dấu (nếu có) c: các thành viên liên danh có thể ủy quyền cho bất kỳ thành viên nào trong liên danh ký, đóng dấu (nếu có) d: bất kỳ thành viên nào trong liên danh cũng có thể đại diện ký, đóng dấu (nếu có)"
    },
    {
        "num": "303",
        "question": "Câu 303: Nhà thầu thực hiện gói thầu xây lắp theo hình thức lựa chọn nhà thầu nào thì không phải thực hiện bảo đảm thực hiện hợp đồng?",
        "options": {
            "A": "A: Đấu thầu rộng rãi",
            "B": "B: Tự thực hiện",
            "C": "C: Đấu thầu hạn chế",
            "D": "D: Chào hàng cạnh tranh"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 303: nhà thầu thực hiện gói thầu xây lắp theo hình thức lựa chọn nhà thầu nào thì không phải thực hiện bảo đảm thực hiện hợp đồng? a: đấu thầu rộng rãi b: tự thực hiện c: đấu thầu hạn chế d: chào hàng cạnh tranh"
    },
    {
        "num": "304",
        "question": "Câu 304: Chào giá trực tuyến theo quy trình thông thường được thực hiện ở bước nào trong quá trình lựa chọn nhà thầu?",
        "options": {
            "A": "A: Bước chuẩn bị lựa chọn nhà thầu",
            "B": "B: Bước đánh giá về tài chính",
            "C": "C: Bước thương thảo hợp đồng",
            "D": "D: Bước đánh giá hồ sơ đề xuất kỹ thuật"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 304: chào giá trực tuyến theo quy trình thông thường được thực hiện ở bước nào trong quá trình lựa chọn nhà thầu? a: bước chuẩn bị lựa chọn nhà thầu b: bước đánh giá về tài chính c: bước thương thảo hợp đồng d: bước đánh giá hồ sơ đề xuất kỹ thuật"
    },
    {
        "num": "305",
        "question": "Câu 305: Trong quá trình chào giá trực tuyến, thông tin nào của nhà thầu không được công khai trên Hệ thống mạng đấu thầu quốc gia?",
        "options": {
            "A": "A: Mức giá chào",
            "B": "B: Tên nhà thầu",
            "C": "C: Các yếu tố khác ngoài giá (nếu có)",
            "D": "D: Thời gian còn lại của phiên chào giá"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 305: trong quá trình chào giá trực tuyến, thông tin nào của nhà thầu không được công khai trên hệ thống mạng đấu thầu quốc gia? a: mức giá chào b: tên nhà thầu c: các yếu tố khác ngoài giá (nếu có) d: thời gian còn lại của phiên chào giá"
    },
    {
        "num": "306",
        "question": "Câu 306: Mua sắm trực tuyến có cần được phê duyệt trong kế hoạch lựa chọn nhà thầu không?",
        "options": {
            "A": "A: Không phải phê duyệt trong kế hoạch lựa chọn nhà thầu",
            "B": "B: Phải được phê duyệt trong kế hoạch lựa chọn nhà thầu",
            "C": "C: Chỉ phải phê duyệt trong kế hoạch lựa chọn nhà thầu khi giá gói thầu lớn hơn 500 triệu đồng",
            "D": "D: Chỉ phải phê duyệt trong kế hoạch lựa chọn nhà thầu đối với các gói thầu thuộc dự án đầu tư"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 306: mua sắm trực tuyến có cần được phê duyệt trong kế hoạch lựa chọn nhà thầu không? a: không phải phê duyệt trong kế hoạch lựa chọn nhà thầu b: phải được phê duyệt trong kế hoạch lựa chọn nhà thầu c: chỉ phải phê duyệt trong kế hoạch lựa chọn nhà thầu khi giá gói thầu lớn hơn 500 triệu đồng d: chỉ phải phê duyệt trong kế hoạch lựa chọn nhà thầu đối với các gói thầu thuộc dự án đầu tư"
    },
    {
        "num": "307",
        "question": "Câu 307: Khi có yêu cầu đặt hàng trong mua sắm trực tuyến, Hệ thống mạng đấu thầu quốc gia sẽ tự động gửi thông báo cho ai?",
        "options": {
            "A": "A: Nhà thầu đã trúng thầu thông qua hình thức mua sắm tập trung hoặc không tập trung trên Hệ thống mạng đấu thầu quốc gia",
            "B": "B: Nhà thầu đã trúng thầu trong mua sắm tập trung trước đó",
            "C": "C: Chủ đầu tư",
            "D": "D: Đơn vị mua sắm tập trung"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 307: khi có yêu cầu đặt hàng trong mua sắm trực tuyến, hệ thống mạng đấu thầu quốc gia sẽ tự động gửi thông báo cho ai? a: nhà thầu đã trúng thầu thông qua hình thức mua sắm tập trung hoặc không tập trung trên hệ thống mạng đấu thầu quốc gia b: nhà thầu đã trúng thầu trong mua sắm tập trung trước đó c: chủ đầu tư d: đơn vị mua sắm tập trung"
    },
    {
        "num": "308",
        "question": "Câu 308: Sau khi nhận được yêu cầu đặt hàng qua hình thức mua sắm trực tuyến, nhà thầu có bao nhiêu thời gian để xác nhận hoặc từ chối đơn hàng?",
        "options": {
            "A": "A: 24 giờ",
            "B": "B: 03 ngày làm việc",
            "C": "C: 05 ngày",
            "D": "D: 05 ngày làm việc"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 308: sau khi nhận được yêu cầu đặt hàng qua hình thức mua sắm trực tuyến, nhà thầu có bao nhiêu thời gian để xác nhận hoặc từ chối đơn hàng? a: 24 giờ b: 03 ngày làm việc c: 05 ngày d: 05 ngày làm việc"
    },
    {
        "num": "309",
        "question": "Câu 309: Sau khi kết thúc chào giá trực tuyến, nếu có nhiều nhà thầu cùng chào giá thấp nhất bằng nhau, nhà thầu nào sẽ được xếp hạng thứ nhất?",
        "options": {
            "A": "A: Nhà thầu có năng lực tài chính tốt nhất",
            "B": "B: Nhà thầu chào giá đầu tiên thấp nhất",
            "C": "C: Nhà thầu nộp hồ sơ dự thầu sớm nhất",
            "D": "D: Yêu cầu các nhà thầu này chào lại giá"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 309: sau khi kết thúc chào giá trực tuyến, nếu có nhiều nhà thầu cùng chào giá thấp nhất bằng nhau, nhà thầu nào sẽ được xếp hạng thứ nhất? a: nhà thầu có năng lực tài chính tốt nhất b: nhà thầu chào giá đầu tiên thấp nhất c: nhà thầu nộp hồ sơ dự thầu sớm nhất d: yêu cầu các nhà thầu này chào lại giá"
    },
    {
        "num": "310",
        "question": "Câu 310: Chủ đầu tư phải gửi thông báo mời tham gia chào giá trực tuyến theo quy trình thông thường đến các nhà thầu đáp ứng yêu cầu kỹ thuật trong thời hạn tối thiểu bao lâu trước thời điểm bắt đầu chào giá?",
        "options": {
            "A": "A: 24 giờ",
            "B": "B: 03 ngày làm việc",
            "C": "C: 05 ngày",
            "D": "D: 05 ngày làm việc"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 310: chủ đầu tư phải gửi thông báo mời tham gia chào giá trực tuyến theo quy trình thông thường đến các nhà thầu đáp ứng yêu cầu kỹ thuật trong thời hạn tối thiểu bao lâu trước thời điểm bắt đầu chào giá? a: 24 giờ b: 03 ngày làm việc c: 05 ngày d: 05 ngày làm việc"
    },
    {
        "num": "311",
        "question": "Câu 311: Đối với đấu thầu rộng rãi không qua mạng, nếu sau khi đóng thầu, nhà thầu tự phát hiện hồ sơ dự thầu thiếu tài liệu chứng minh năng lực, kinh nghiệm thì nhà thầu nên làm gì?",
        "options": {
            "A": "A: Trường hợp chủ đầu tư có yêu cầu bổ sung, làm rõ nhà thầu mới được bổ sung tài liệu chứng minh năng lực, kinh nghiệm",
            "B": "B: Được phép gửi tài liệu đến chủ đầu tư để làm rõ về năng lực, kinh nghiệm",
            "C": "C: Không được bổ sung tài liệu chứng minh năng lực, kinh nghiệm còn thiếu",
            "D": "D: Rút hồ sơ dự thầu để nộp lại"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 311: đối với đấu thầu rộng rãi không qua mạng, nếu sau khi đóng thầu, nhà thầu tự phát hiện hồ sơ dự thầu thiếu tài liệu chứng minh năng lực, kinh nghiệm thì nhà thầu nên làm gì? a: trường hợp chủ đầu tư có yêu cầu bổ sung, làm rõ nhà thầu mới được bổ sung tài liệu chứng minh năng lực, kinh nghiệm b: được phép gửi tài liệu đến chủ đầu tư để làm rõ về năng lực, kinh nghiệm c: không được bổ sung tài liệu chứng minh năng lực, kinh nghiệm còn thiếu d: rút hồ sơ dự thầu để nộp lại"
    },
    {
        "num": "312",
        "question": "Câu 312: Trường hợp nào nhà thầu được quyền từ chối hoàn thiện hợp đồng mà không bị đánh giá về uy tín khi tham dự thầu, không bị tịch thu bảo đảm dự thầu?",
        "options": {
            "A": "A: Nhà thầu được quyền từ chối hoàn thiện hợp đồng trong mọi trường hợp",
            "B": "B: Khi chủ đầu tư đưa ra các yêu cầu khi hoàn thiện hợp đồng không phù hợp với nội dung hồ sơ mời thầu, hồ sơ dự thầu",
            "C": "C: Khi nhà thầu đề nghị điều chỉnh đơn giá hạng mục mà nhà thầu đã chào theo yêu cầu của hồ sơ mời thầu nhưng chủ đầu tư không chấp nhận",
            "D": "D: Phương án B và C đều đúng"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 312: trường hợp nào nhà thầu được quyền từ chối hoàn thiện hợp đồng mà không bị đánh giá về uy tín khi tham dự thầu, không bị tịch thu bảo đảm dự thầu? a: nhà thầu được quyền từ chối hoàn thiện hợp đồng trong mọi trường hợp b: khi chủ đầu tư đưa ra các yêu cầu khi hoàn thiện hợp đồng không phù hợp với nội dung hồ sơ mời thầu, hồ sơ dự thầu c: khi nhà thầu đề nghị điều chỉnh đơn giá hạng mục mà nhà thầu đã chào theo yêu cầu của hồ sơ mời thầu nhưng chủ đầu tư không chấp nhận d: phương án b và c đều đúng"
    },
    {
        "num": "313",
        "question": "Câu 313: Đối với đấu thầu không qua mạng, trường hợp hồ sơ dự thầu của nhà thầu có sai lệch thiếu sau khi hiệu chỉnh sai lệch vẫn được xếp hạng thứ nhất và hồ sơ dự thầu của nhà thầu này không có đơn giá của phần sai lệch thiếu, đơn giá nào sẽ được ưu tiên áp dụng đầu tiên để đề nghị trúng thầu?",
        "options": {
            "A": "A: Đơn giá trong dự toán gói thầu",
            "B": "B: Đơn giá tương ứng có giá trị thấp nhất trong các hồ sơ dự thầu khác vượt qua bước đánh giá về kỹ thuật",
            "C": "C: Đơn giá hình thành giá gói thầu",
            "D": "D: Đơn giá tương ứng có giá trị cao nhất trong các hồ sơ dự thầu khác vượt qua bước đánh giá về kỹ thuật"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 313: đối với đấu thầu không qua mạng, trường hợp hồ sơ dự thầu của nhà thầu có sai lệch thiếu sau khi hiệu chỉnh sai lệch vẫn được xếp hạng thứ nhất và hồ sơ dự thầu của nhà thầu này không có đơn giá của phần sai lệch thiếu, đơn giá nào sẽ được ưu tiên áp dụng đầu tiên để đề nghị trúng thầu? a: đơn giá trong dự toán gói thầu b: đơn giá tương ứng có giá trị thấp nhất trong các hồ sơ dự thầu khác vượt qua bước đánh giá về kỹ thuật c: đơn giá hình thành giá gói thầu d: đơn giá tương ứng có giá trị cao nhất trong các hồ sơ dự thầu khác vượt qua bước đánh giá về kỹ thuật"
    },
    {
        "num": "314",
        "question": "Câu 314: Đối với gói thầu bảo hiểm, nhà thầu tham dự thầu có được xuất trình giấy chứng nhận bảo hiểm bảo lãnh do chính mình phát hành không?",
        "options": {
            "A": "A: 02 ngày làm việc kể từ ngày được yêu cầu",
            "B": "B: 03 ngày làm việc kể từ ngày được yêu cầu",
            "C": "C: 05 ngày làm việc kể từ ngày được yêu cầu",
            "D": "D: 07 ngày làm việc kể từ ngày được yêu cầu"
        },
        "answer": "A",
        "explanation": "Câu 315: Trường hợp sau khi có quyết định phê duyệt kết quả lựa chọn nhà thầu, nhà thầu không trúng thầu có yêu cầu giải thích về lý do cụ thể không trúng thầu, chủ đầu tư phải trả lời trong thời hạn bao lâu? ",
        "fullText": "câu 314: đối với gói thầu bảo hiểm, nhà thầu tham dự thầu có được xuất trình giấy chứng nhận bảo hiểm bảo lãnh do chính mình phát hành không? a: được dùng giấy chứng nhận bảo hiểm bảo lãnh do chính mình phát hành nếu nhà thầu là doanh nghiệp bảo hiểm uy tín b: không được dùng giấy chứng nhận bảo hiểm bảo lãnh do chính mình phát hành nếu giá trị bảo lãnh từ 50 triệu đồng trở lên, được dùng nếu giá trị bảo lãnh nhỏ hơn 50 triệu đồng c: chỉ được dùng giấy chứng nhận bảo hiểm bảo lãnh do chính mình phát hành nếu giá trị bảo lãnh nhỏ hơn 50 triệu đồng d: tất cả phương án đều sai câu 315: trường hợp sau khi có quyết định phê duyệt kết quả lựa chọn nhà thầu, nhà thầu không trúng thầu có yêu cầu giải thích về lý do cụ thể không trúng thầu, chủ đầu tư phải trả lời trong thời hạn bao lâu? a: 02 ngày làm việc kể từ ngày được yêu cầu b: 03 ngày làm việc kể từ ngày được yêu cầu c: 05 ngày làm việc kể từ ngày được yêu cầu d: 07 ngày làm việc kể từ ngày được yêu cầu"
    },
    {
        "num": "316",
        "question": "Câu 316: Đối với gói thầu đấu thầu trước, nhà thầu có phải thực hiện biện pháp bảo đảm dự thầu không?",
        "options": {
            "A": "A: Không phải thực hiện nhưng phải có cam kết trong đơn dự thầu",
            "B": "B: Bắt buộc phải thực hiện",
            "C": "C: Tuỳ thuộc vào quyết định của chủ đầu tư",
            "D": "D: Chỉ phải thực hiện đối với gói thầu có giá trị bảo đảm dự thầu trên 50 triệu đồng"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 316: đối với gói thầu đấu thầu trước, nhà thầu có phải thực hiện biện pháp bảo đảm dự thầu không? a: không phải thực hiện nhưng phải có cam kết trong đơn dự thầu b: bắt buộc phải thực hiện c: tuỳ thuộc vào quyết định của chủ đầu tư d: chỉ phải thực hiện đối với gói thầu có giá trị bảo đảm dự thầu trên 50 triệu đồng"
    },
    {
        "num": "317",
        "question": "Câu 317: Trường hợp các nhà thầu chào hàng hóa có cùng ký mã hiệu (nếu có), hãng sản xuất, năm sản xuất, xuất xứ Việt Nam nhưng có nhà thầu kê khai, có nhà thầu không kê khai hàng hóa này thuộc đối tượng ưu đãi thì chủ đầu tư xử lý thế nào?",
        "options": {
            "A": "A: Không tính ưu đãi của tất cả các nhà thầu tham dự",
            "B": "B: Quyết định cho các nhà thầu không kê khai được làm rõ để có cơ sở đánh giá ưu đãi",
            "C": "C: Chỉ xét ưu đãi cho các nhà thầu đã kê khai",
            "D": "D: Tính ưu đãi cho tất cả nhà nhà thầu tham dự mà không cần làm rõ với nhà thầu không kê khai"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 317: trường hợp các nhà thầu chào hàng hóa có cùng ký mã hiệu (nếu có), hãng sản xuất, năm sản xuất, xuất xứ việt nam nhưng có nhà thầu kê khai, có nhà thầu không kê khai hàng hóa này thuộc đối tượng ưu đãi thì chủ đầu tư xử lý thế nào? a: không tính ưu đãi của tất cả các nhà thầu tham dự b: quyết định cho các nhà thầu không kê khai được làm rõ để có cơ sở đánh giá ưu đãi c: chỉ xét ưu đãi cho các nhà thầu đã kê khai d: tính ưu đãi cho tất cả nhà nhà thầu tham dự mà không cần làm rõ với nhà thầu không kê khai"
    },
    {
        "num": "318",
        "question": "Câu 318: Đối với đấu thầu qua mạng, sau khi đánh giá E-HSDT, tổ trưởng tổ chuyên gia đính kèm bản scan báo cáo đánh giá E-HSDT lên Hệ thống mạng đấu thầu quốc gia với yêu cầu nào sau đây?",
        "options": {
            "A": "A: Báo cáo đánh giá E-HSDT có chữ ký của tất cả thành viên trong tổ chuyên gia",
            "B": "B: Báo cáo đánh giá E-HSDT chỉ cần có chữ ký của tổ trưởng tổ chuyên gia",
            "C": "C: Báo cáo đánh giá E-HSDT (đăng tải báo cáo đánh giá tổng hợp, không cần kèm theo các phiếu chấm của thành viên trong tổ chuyên gia)",
            "D": "D: Phương án B và C đều đúng"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 318: đối với đấu thầu qua mạng, sau khi đánh giá e-hsdt, tổ trưởng tổ chuyên gia đính kèm bản scan báo cáo đánh giá e-hsdt lên hệ thống mạng đấu thầu quốc gia với yêu cầu nào sau đây? a: báo cáo đánh giá e-hsdt có chữ ký của tất cả thành viên trong tổ chuyên gia b: báo cáo đánh giá e-hsdt chỉ cần có chữ ký của tổ trưởng tổ chuyên gia c: báo cáo đánh giá e-hsdt (đăng tải báo cáo đánh giá tổng hợp, không cần kèm theo các phiếu chấm của thành viên trong tổ chuyên gia) d: phương án b và c đều đúng"
    },
    {
        "num": "319",
        "question": "Câu 319: Hiện nay, Việt Nam đã mở cửa thị trường mua sắm chính phủ (đấu thầu) trong những hiệp định nào?",
        "options": {
            "A": "A: Chỉ Hiệp định Đối tác Toàn diện và Tiến bộ Xuyên Thái Bình Dương (CPTPP)",
            "B": "B: Hiệp định CPTPP và Hiệp định thương mại tự do giữa Cộng hòa xã hội chủ nghĩa Việt Nam và Liên minh Châu Âu (EVFTA)",
            "C": "C: Hiệp định CPTPP, Hiệp định EVFTA và Hiệp định Thương mại Tự do giữa Việt Nam và Liên hiệp Vương quốc Anh và Bắc Ailen (UKVFTA)",
            "D": "D: Tất cả các hiệp định mà Việt Nam là thành viên"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 319: hiện nay, việt nam đã mở cửa thị trường mua sắm chính phủ (đấu thầu) trong những hiệp định nào? a: chỉ hiệp định đối tác toàn diện và tiến bộ xuyên thái bình dương (cptpp) b: hiệp định cptpp và hiệp định thương mại tự do giữa cộng hòa xã hội chủ nghĩa việt nam và liên minh châu âu (evfta) c: hiệp định cptpp, hiệp định evfta và hiệp định thương mại tự do giữa việt nam và liên hiệp vương quốc anh và bắc ailen (ukvfta) d: tất cả các hiệp định mà việt nam là thành viên"
    },
    {
        "num": "320",
        "question": "Câu 320: Số lượng các nước thành viên Hiệp định Đối tác Toàn diện và Tiến bộ Xuyên Thái Bình Dương (CPTPP) ký kết hiệp định ban đầu là bao nhiêu nước?",
        "options": {
            "A": "A: 8 nước",
            "B": "B: 9 nước",
            "C": "C: 11 nước",
            "D": "D: 12 nước"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 320: số lượng các nước thành viên hiệp định đối tác toàn diện và tiến bộ xuyên thái bình dương (cptpp) ký kết hiệp định ban đầu là bao nhiêu nước? a: 8 nước b: 9 nước c: 11 nước d: 12 nước"
    },
    {
        "num": "321",
        "question": "Câu 321: Trong các hiệp định dưới đây, hiệp định nào không có quy định về các trường hợp chỉ định thầu?",
        "options": {
            "A": "A: Hiệp định Đối tác Toàn diện và Tiến bộ Xuyên Thái Bình Dương (CPTPP)",
            "B": "B: Hiệp định thương mại tự do giữa Cộng hòa xã hội chủ nghĩa Việt Nam và Liên minh Châu Âu (EVFTA)",
            "C": "C: Hiệp định EVFTA và Hiệp định Thương mại Tự do giữa Việt Nam và Liên hiệp Vương quốc Anh và Bắc Ailen (UKVFTA)",
            "D": "D: Hiệp định Đối tác Kinh tế Toàn diện Khu vực (RCEP)"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 321: trong các hiệp định dưới đây, hiệp định nào không có quy định về các trường hợp chỉ định thầu? a: hiệp định đối tác toàn diện và tiến bộ xuyên thái bình dương (cptpp) b: hiệp định thương mại tự do giữa cộng hòa xã hội chủ nghĩa việt nam và liên minh châu âu (evfta) c: hiệp định evfta và hiệp định thương mại tự do giữa việt nam và liên hiệp vương quốc anh và bắc ailen (ukvfta) d: hiệp định đối tác kinh tế toàn diện khu vực (rcep)"
    },
    {
        "num": "322",
        "question": "Câu 322: Hoạt động nào sau đây không thuộc phạm vi điều chỉnh của Nghị định số 95/2020/NĐCP?",
        "options": {
            "A": "A: Mua sắm thiết bị văn phòng",
            "B": "B: Thuê dịch vụ tư vấn",
            "C": "C: Thuê quyền sử dụng đất",
            "D": "D: Mua sắm vật tư y tế"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 322: hoạt động nào sau đây không thuộc phạm vi điều chỉnh của nghị định số 95/2020/nđcp? a: mua sắm thiết bị văn phòng b: thuê dịch vụ tư vấn c: thuê quyền sử dụng đất d: mua sắm vật tư y tế"
    },
    {
        "num": "323",
        "question": "Câu 323: Theo các hiệp định mà Việt Nam có mở cửa thị trường mua sắm chính phủ (đấu thầu), nhà thầu nước ngoài được tham gia đấu thầu tại Việt Nam trong trường hợp nào?",
        "options": {
            "A": "A: Tất cả các gói thầu",
            "B": "B: Chỉ gói thầu ODA",
            "C": "C: Gói thầu thuộc phạm vi điều chỉnh của hiệp định",
            "D": "D: Gói thầu có giá trị lớn, phức tạp"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 323: theo các hiệp định mà việt nam có mở cửa thị trường mua sắm chính phủ (đấu thầu), nhà thầu nước ngoài được tham gia đấu thầu tại việt nam trong trường hợp nào? a: tất cả các gói thầu b: chỉ gói thầu oda c: gói thầu thuộc phạm vi điều chỉnh của hiệp định d: gói thầu có giá trị lớn, phức tạp"
    },
    {
        "num": "324",
        "question": "Câu 324: Theo quy định tại Nghị định số 95/2020/NĐCP, đấu thầu nội khối là?",
        "options": {
            "A": "A: Đấu thầu mà chỉ có nhà thầu nội khối được tham dự",
            "B": "B: Đấu thầu cho các dự án trong khối CPTPP",
            "C": "C: Đấu thầu giữa các nước thành viên EVFTA, UKVFTA",
            "D": "D: Đấu thầu trong nước"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 324: theo quy định tại nghị định số 95/2020/nđcp, đấu thầu nội khối là? a: đấu thầu mà chỉ có nhà thầu nội khối được tham dự b: đấu thầu cho các dự án trong khối cptpp c: đấu thầu giữa các nước thành viên evfta, ukvfta d: đấu thầu trong nước"
    },
    {
        "num": "325",
        "question": "Câu 325: Theo quy định tại Nghị định số 09/2022/NĐCP, cơ quan mua sắm phải tổ chức đấu thầu nội khối, trừ trường hợp nào?",
        "options": {
            "A": "A: Không có nhà thầu trong nước tham gia",
            "B": "B: Giá gói thầu quá lớn",
            "C": "C: Người có thẩm quyền xét thấy cần tổ chức đấu thầu quốc tế để mang lại hiệu quả cao hơn cho dự án, gói thầu",
            "D": "D: Hàng hóa thuộc gói thầu quá phức tạp mà nhà thầu trong nước không đáp ứng được"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 325: theo quy định tại nghị định số 09/2022/nđcp, cơ quan mua sắm phải tổ chức đấu thầu nội khối, trừ trường hợp nào? a: không có nhà thầu trong nước tham gia b: giá gói thầu quá lớn c: người có thẩm quyền xét thấy cần tổ chức đấu thầu quốc tế để mang lại hiệu quả cao hơn cho dự án, gói thầu d: hàng hóa thuộc gói thầu quá phức tạp mà nhà thầu trong nước không đáp ứng được"
    },
    {
        "num": "326",
        "question": "Câu 326: Theo Thông tư số 21/2022/TT-BKHĐT, khi nào được đưa ra yêu cầu về nhân sự chủ chốt trong gói thầu dịch vụ phi tư vấn?",
        "options": {
            "A": "A: Trong mọi trường hợp",
            "B": "B: Khi giá gói thầu lớn",
            "C": "C: Chỉ khi dịch vụ có yếu tố đặc thù, phức tạp cần thiết phải có nhân sự có hiểu biết, nhiều kinh nghiệm đảm nhận",
            "D": "D: Khi có yêu cầu của nhà thầu"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 326: theo thông tư số 21/2022/tt-bkhđt, khi nào được đưa ra yêu cầu về nhân sự chủ chốt trong gói thầu dịch vụ phi tư vấn? a: trong mọi trường hợp b: khi giá gói thầu lớn c: chỉ khi dịch vụ có yếu tố đặc thù, phức tạp cần thiết phải có nhân sự có hiểu biết, nhiều kinh nghiệm đảm nhận d: khi có yêu cầu của nhà thầu"
    },
    {
        "num": "327",
        "question": "Câu 327: Hiệp định thương mại tự do giữa Cộng hòa xã hội chủ nghĩa Việt Nam và Liên minh Châu Âu (EVFTA) có hiệu lực từ ngày nào?",
        "options": {
            "A": "A: 01/7/2020",
            "B": "B: 01/8/2020",
            "C": "C: 01/9/2020",
            "D": "D: 01/10/2020"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 327: hiệp định thương mại tự do giữa cộng hòa xã hội chủ nghĩa việt nam và liên minh châu âu (evfta) có hiệu lực từ ngày nào? a: 01/7/2020 b: 01/8/2020 c: 01/9/2020 d: 01/10/2020"
    },
    {
        "num": "328",
        "question": "Câu 328: Trường hợp tổ chức lựa chọn nhà thầu đối với gói thầu mua sắm hàng hóa thuộc phạm vi điều chỉnh của Hiệp định UKVFTA tại thời điểm tháng 9/2025, cơ quan mua sắm lập hồ sơ mời thầu theo Mẫu hồ sơ mời thầu ban hành kèm theo Thông tư nào?",
        "options": {
            "A": "A: Thông tư số 09/2020/TT-BKHĐT",
            "B": "B: Thông tư số 12/2022/TT-BKHĐT",
            "C": "C: Thông tư số 15/2022/TT-BKHĐT",
            "D": "D: Thông tư số 20/2022/TT-BKHĐT"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 328: trường hợp tổ chức lựa chọn nhà thầu đối với gói thầu mua sắm hàng hóa thuộc phạm vi điều chỉnh của hiệp định ukvfta tại thời điểm tháng 9/2025, cơ quan mua sắm lập hồ sơ mời thầu theo mẫu hồ sơ mời thầu ban hành kèm theo thông tư nào? a: thông tư số 09/2020/tt-bkhđt b: thông tư số 12/2022/tt-bkhđt c: thông tư số 15/2022/tt-bkhđt d: thông tư số 20/2022/tt-bkhđt"
    },
    {
        "num": "329",
        "question": "Câu 329: Việc đấu thầu thuốc theo quy định của Hiệp định thương mại tự do giữa Cộng hòa xã hội chủ nghĩa Việt Nam và Liên minh Châu Âu (EVFTA) được Chính phủ giao cơ quan, tổ chức nào hướng dẫn?",
        "options": {
            "A": "A: Bộ Tư pháp",
            "B": "B: Bộ Y tế",
            "C": "C: Bộ Tài chính",
            "D": "D: Bộ Công Thương"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 329: việc đấu thầu thuốc theo quy định của hiệp định thương mại tự do giữa cộng hòa xã hội chủ nghĩa việt nam và liên minh châu âu (evfta) được chính phủ giao cơ quan, tổ chức nào hướng dẫn? a: bộ tư pháp b: bộ y tế c: bộ tài chính d: bộ công thương"
    },
    {
        "num": "330",
        "question": "Câu 330: Việt Nam chính thức trở thành thành viên của Hiệp định mua sắm chính phủ của WTO (GPA) từ năm nào?",
        "options": {
            "A": "A: 2018",
            "B": "B: 2019",
            "C": "C: 2020",
            "D": "D: Việt Nam chưa phải là thành viên của GPA"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 330: việt nam chính thức trở thành thành viên của hiệp định mua sắm chính phủ của wto (gpa) từ năm nào? a: 2018 b: 2019 c: 2020 d: việt nam chưa phải là thành viên của gpa"
    },
    {
        "num": "331",
        "question": "Câu 331: Theo quy định tại Nghị định số 95/2020/NĐ-CP (được sửa đổi, bổ sung tại Nghị định số 09/2022/NĐ-CP, Nghị định số 17/2025/NĐCP), khái niệm Nước thành viên không bao gồm:",
        "options": {
            "A": "A: Nước thành viên Hiệp định Đối tác Toàn diện và Tiến bộ Xuyên Thái Bình Dương (CPTPP)",
            "B": "B: Nước thành viên EU",
            "C": "C: Vương quốc Anh và Bắc Ai-len",
            "D": "D: Các nước ASEAN chưa gia nhập Hiệp định CPTPP"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 331: theo quy định tại nghị định số 95/2020/nđ-cp (được sửa đổi, bổ sung tại nghị định số 09/2022/nđ-cp, nghị định số 17/2025/nđcp), khái niệm nước thành viên không bao gồm: a: nước thành viên hiệp định đối tác toàn diện và tiến bộ xuyên thái bình dương (cptpp) b: nước thành viên eu c: vương quốc anh và bắc ai-len d: các nước asean chưa gia nhập hiệp định cptpp"
    },
    {
        "num": "332",
        "question": "Câu 332: Đối với gói thầu thuộc phạm vi điều chỉnh của Hiệp định Đối tác Toàn diện và Tiến bộ Xuyên Thái Bình Dương (CPTPP), ngôn ngữ sử dụng trong đấu thầu nội khối là:",
        "options": {
            "A": "A: Chỉ tiếng Việt",
            "B": "B: Chỉ tiếng Anh",
            "C": "C: Tiếng Việt; hoặc tiếng Việt và tiếng Anh",
            "D": "D: Bất kỳ ngôn ngữ nào của các nước thành viên"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 332: đối với gói thầu thuộc phạm vi điều chỉnh của hiệp định đối tác toàn diện và tiến bộ xuyên thái bình dương (cptpp), ngôn ngữ sử dụng trong đấu thầu nội khối là: a: chỉ tiếng việt b: chỉ tiếng anh c: tiếng việt; hoặc tiếng việt và tiếng anh d: bất kỳ ngôn ngữ nào của các nước thành viên"
    },
    {
        "num": "333",
        "question": "Câu 333: Theo quy định tại Thông tư số 21/2022/TTBKHĐT, hồ sơ mời thầu gói thầu dịch vụ phi tư vấn không được đưa ra yêu cầu nào sau đây:",
        "options": {
            "A": "A: Yêu cầu về năng lực",
            "B": "B: Yêu cầu về kinh nghiệm",
            "C": "C: Yêu cầu nhà thầu phải có kinh nghiệm cung cấp dịch vụ trong lãnh thổ của một quốc gia cụ thể",
            "D": "D: Yêu cầu về chất lượng dịch vụ"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 333: theo quy định tại thông tư số 21/2022/ttbkhđt, hồ sơ mời thầu gói thầu dịch vụ phi tư vấn không được đưa ra yêu cầu nào sau đây: a: yêu cầu về năng lực b: yêu cầu về kinh nghiệm c: yêu cầu nhà thầu phải có kinh nghiệm cung cấp dịch vụ trong lãnh thổ của một quốc gia cụ thể d: yêu cầu về chất lượng dịch vụ"
    },
    {
        "num": "334",
        "question": "Câu 334: Trong Hiệp định Đối tác Toàn diện và Tiến bộ Xuyên Thái Bình Dương (CPTPP), việc áp dụng biện pháp ưu đãi trong nước:",
        "options": {
            "A": "A: Được phép áp dụng vĩnh viễn",
            "B": "B: Không bao giờ được phép áp dụng",
            "C": "C: Được phép áp dụng trong thời gian chuyển tiếp",
            "D": "D: Tùy quy mô, tính chất từng gói thầu"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 334: trong hiệp định đối tác toàn diện và tiến bộ xuyên thái bình dương (cptpp), việc áp dụng biện pháp ưu đãi trong nước: a: được phép áp dụng vĩnh viễn b: không bao giờ được phép áp dụng c: được phép áp dụng trong thời gian chuyển tiếp d: tùy quy mô, tính chất từng gói thầu"
    },
    {
        "num": "335",
        "question": "Câu 335: Đối với gói thầu thuộc phạm vi điều chỉnh của Hiệp định Đối tác Toàn diện và Tiến bộ xuyên Thái Bình Dương (CPTPP), Nghị định số 95/2020/NĐ-CP quy định những hình thức lựa chọn nhà thầu nào?",
        "options": {
            "A": "A: Đấu thầu hạn chế và chỉ định thầu",
            "B": "B: Chỉ có chỉ định thầu",
            "C": "C: Đấu thầu rộng rãi và chỉ định thầu",
            "D": "D: Chỉ có đấu thầu rộng rãi"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 335: đối với gói thầu thuộc phạm vi điều chỉnh của hiệp định đối tác toàn diện và tiến bộ xuyên thái bình dương (cptpp), nghị định số 95/2020/nđ-cp quy định những hình thức lựa chọn nhà thầu nào? a: đấu thầu hạn chế và chỉ định thầu b: chỉ có chỉ định thầu c: đấu thầu rộng rãi và chỉ định thầu d: chỉ có đấu thầu rộng rãi"
    },
    {
        "num": "336",
        "question": "Câu 336: Hiệp định Đối tác Toàn diện và Tiến bộ Xuyên Thái Bình Dương (CPTPP) có cho phép áp dụng đấu thầu qua mạng không?",
        "options": {
            "A": "A: Không cho phép",
            "B": "B: Bắt buộc phải áp dụng",
            "C": "C: Khuyến khích áp dụng",
            "D": "D: Tùy quy mô, tính chất từng gói thầu"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 336: hiệp định đối tác toàn diện và tiến bộ xuyên thái bình dương (cptpp) có cho phép áp dụng đấu thầu qua mạng không? a: không cho phép b: bắt buộc phải áp dụng c: khuyến khích áp dụng d: tùy quy mô, tính chất từng gói thầu"
    },
    {
        "num": "337",
        "question": "Câu 337: Gói thầu mua thuốc là gói thầu nào?",
        "options": {
            "A": "A: Gói thầu mua sắm hàng hóa",
            "B": "B: Gói thầu cung cấp dịch vụ phi tư vấn",
            "C": "C: Gói thầu hỗn hợp",
            "D": "D: Gói thầu xây lắp"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 337: gói thầu mua thuốc là gói thầu nào? a: gói thầu mua sắm hàng hóa b: gói thầu cung cấp dịch vụ phi tư vấn c: gói thầu hỗn hợp d: gói thầu xây lắp"
    },
    {
        "num": "338",
        "question": "Câu 338: Đàm phán giá được áp dụng trong trường hợp nào sau đây?",
        "options": {
            "A": "A: Mua vật tư tiêu hao",
            "B": "B: Mua thuốc, thiết bị y tế, vật tư xét nghiệm chỉ có 01 hoặc 02 hãng sản xuất",
            "C": "C: Mua hàng hóa chỉ có 01 hãng sản xuất",
            "D": "D: Mua hàng hóa chỉ có 01 hoặc 02 hãng sản xuất"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 338: đàm phán giá được áp dụng trong trường hợp nào sau đây? a: mua vật tư tiêu hao b: mua thuốc, thiết bị y tế, vật tư xét nghiệm chỉ có 01 hoặc 02 hãng sản xuất c: mua hàng hóa chỉ có 01 hãng sản xuất d: mua hàng hóa chỉ có 01 hoặc 02 hãng sản xuất"
    },
    {
        "num": "339",
        "question": "Câu 339: Thời gian có hiệu lực thi hành của Luật số 90/2025/QH15?",
        "options": {
            "A": "A: Từ ngày 01 tháng 7 năm 2025",
            "B": "B: Từ ngày 04 tháng 8 năm 2025",
            "C": "C: Từ ngày 08 tháng 8 năm 2025",
            "D": "D: Tất cả các đáp án trên đều sai"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 339: thời gian có hiệu lực thi hành của luật số 90/2025/qh15? a: từ ngày 01 tháng 7 năm 2025 b: từ ngày 04 tháng 8 năm 2025 c: từ ngày 08 tháng 8 năm 2025 d: tất cả các đáp án trên đều sai"
    },
    {
        "num": "340",
        "question": "Câu 340: Thông tư số 80/2025/TT-BTC quy định chi tiết mẫu hồ sơ yêu cầu, báo cáo đánh giá, báo cáo thẩm định, kiểm tra, báo cáo tình hình thực hiện hoạt động đấu thầu có hiệu lực từ thời điểm nào?",
        "options": {
            "A": "A: Ngày 08/8/2025",
            "B": "B: Ngày 04/8/2025",
            "C": "C: Ngày 01/8/2025",
            "D": "D: Ngày 01/7/2025"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 340: thông tư số 80/2025/tt-btc quy định chi tiết mẫu hồ sơ yêu cầu, báo cáo đánh giá, báo cáo thẩm định, kiểm tra, báo cáo tình hình thực hiện hoạt động đấu thầu có hiệu lực từ thời điểm nào? a: ngày 08/8/2025 b: ngày 04/8/2025 c: ngày 01/8/2025 d: ngày 01/7/2025"
    },
    {
        "num": "341",
        "question": "Câu 341: Nhận định nào sau đây về việc sử dụng hợp đồng điện tử đối với gói thầu sử dụng vốn ngân sách nhà nước là đúng?",
        "options": {
            "A": "A: Bắt buộc sử dụng hợp đồng điện tử đối với tất cả gói thầu tổ chức lựa chọn nhà thầu qua mạng và không qua mạng theo hình thức đấu thầu rộng rãi, đấu thầu hạn chế, chào hàng cạnh tranh, chào giá trực tuyến, mua sắm trực tuyến mà việc thanh toán hợp đồng được thực hiện qua Kho bạc nhà nước",
            "B": "B: Bắt buộc sử dụng hợp đồng điện tử đối với gói thầu áp dụng hình thức đặt hàng, chỉ định thầu, mua sắm trực tiếp, đàm phán giá, lựa chọn nhà thầu trong trường hợp đặc biệt, gói thầu có sự tham gia của cộng đồng, lựa chọn tư vấn cá nhân theo quy trình rút gọn",
            "C": "C: Bắt buộc sử dụng hợp đồng điện tử đối với các gói thầu mà việc thanh toán hợp đồng không được thực hiện qua Kho bạc nhà nước",
            "D": "D: Bắt buộc sử dụng hợp đồng điện tử đối với tất cả gói thầu tổ chức lựa chọn nhà thầu trên Hệ thống mạng đấu thầu Quốc gia theo hình thức đấu thầu rộng rãi, đấu thầu hạn chế, chào hàng cạnh tranh, chào giá trực tuyến, mua sắm trực tuyến mà việc thanh toán hợp đồng được thực hiện qua Kho bạc nhà nước Đáp án: D Giải thích: Đáp án đúng là: D Lý giải: Dựa trên các quy định về lựa chọn nhà thầu qua mạng và kết nối hệ thống, việc bắt buộc sử dụng hợp đồng điện tử (ký số trên Hệ thống mạng đấu thầu quốc gia) cần hội tụ đủ 02 điều kiện sau: 1. Hình thức lựa chọn: Gói thầu phải được tổ chức lựa chọn trên Hệ thống mạng đấu thầu quốc gia (đấu thầu qua mạng). Các hình thức áp dụng bao gồm: Đấu thầu rộng rãi, đấu thầu hạn chế, chào hàng cạnh tranh, chào giá trực tuyến và mua sắm trực tuyến. 2. Nguồn thanh toán: Việc thanh toán hợp đồng phải được thực hiện qua Kho bạc Nhà nước. Quy định này nhằm phục vụ việc chia sẻ thông tin về hợp đồng và kiểm soát chi giữa Hệ thống mạng đấu thầu quốc gia và Hệ thống của Kho bạc Nhà nước,,. Phân tích các phương án sai: • A sai: Vì bao gồm cả gói thầu \"không qua mạng\". Hợp đồng điện tử trên Hệ thống chỉ áp dụng cho quy trình đấu thầu qua mạng. • B sai: Vì đây là các hình thức (như chỉ định thầu, đặt hàng...) thường không bắt buộc đấu thầu qua mạng theo lộ trình hoặc tính chất đặc thù, do đó chưa bắt buộc áp dụng hợp đồng điện tử ngay lập tức như nhóm đấu thầu cạnh tranh qua mạng. • C sai: Vì quy định bắt buộc này gắn liền với việc kiểm soát chi qua \"Kho bạc Nhà nước\"."
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 341: nhận định nào sau đây về việc sử dụng hợp đồng điện tử đối với gói thầu sử dụng vốn ngân sách nhà nước là đúng? a: bắt buộc sử dụng hợp đồng điện tử đối với tất cả gói thầu tổ chức lựa chọn nhà thầu qua mạng và không qua mạng theo hình thức đấu thầu rộng rãi, đấu thầu hạn chế, chào hàng cạnh tranh, chào giá trực tuyến, mua sắm trực tuyến mà việc thanh toán hợp đồng được thực hiện qua kho bạc nhà nước b: bắt buộc sử dụng hợp đồng điện tử đối với gói thầu áp dụng hình thức đặt hàng, chỉ định thầu, mua sắm trực tiếp, đàm phán giá, lựa chọn nhà thầu trong trường hợp đặc biệt, gói thầu có sự tham gia của cộng đồng, lựa chọn tư vấn cá nhân theo quy trình rút gọn c: bắt buộc sử dụng hợp đồng điện tử đối với các gói thầu mà việc thanh toán hợp đồng không được thực hiện qua kho bạc nhà nước d: bắt buộc sử dụng hợp đồng điện tử đối với tất cả gói thầu tổ chức lựa chọn nhà thầu trên hệ thống mạng đấu thầu quốc gia theo hình thức đấu thầu rộng rãi, đấu thầu hạn chế, chào hàng cạnh tranh, chào giá trực tuyến, mua sắm trực tuyến mà việc thanh toán hợp đồng được thực hiện qua kho bạc nhà nước đáp án: d giải thích: đáp án đúng là: d lý giải: dựa trên các quy định về lựa chọn nhà thầu qua mạng và kết nối hệ thống, việc bắt buộc sử dụng hợp đồng điện tử (ký số trên hệ thống mạng đấu thầu quốc gia) cần hội tụ đủ 02 điều kiện sau: 1. hình thức lựa chọn: gói thầu phải được tổ chức lựa chọn trên hệ thống mạng đấu thầu quốc gia (đấu thầu qua mạng). các hình thức áp dụng bao gồm: đấu thầu rộng rãi, đấu thầu hạn chế, chào hàng cạnh tranh, chào giá trực tuyến và mua sắm trực tuyến. 2. nguồn thanh toán: việc thanh toán hợp đồng phải được thực hiện qua kho bạc nhà nước. quy định này nhằm phục vụ việc chia sẻ thông tin về hợp đồng và kiểm soát chi giữa hệ thống mạng đấu thầu quốc gia và hệ thống của kho bạc nhà nước,,. phân tích các phương án sai: • a sai: vì bao gồm cả gói thầu \"không qua mạng\". hợp đồng điện tử trên hệ thống chỉ áp dụng cho quy trình đấu thầu qua mạng. • b sai: vì đây là các hình thức (như chỉ định thầu, đặt hàng...) thường không bắt buộc đấu thầu qua mạng theo lộ trình hoặc tính chất đặc thù, do đó chưa bắt buộc áp dụng hợp đồng điện tử ngay lập tức như nhóm đấu thầu cạnh tranh qua mạng. • c sai: vì quy định bắt buộc này gắn liền với việc kiểm soát chi qua \"kho bạc nhà nước\"."
    },
    {
        "num": "342",
        "question": "Câu 342: Đối với gói thầu đã áp dụng sơ tuyển, trường hợp năng lực và kinh nghiệm của nhà thầu vượt qua bước sơ tuyển khi nộp E-HSDT có sự thay đổi so với khi tham dự sơ tuyển, thì nhà thầu cần phải?",
        "options": {
            "A": "A: Cập nhật lại năng lực và kinh nghiệm của mình khi tham dự thầu",
            "B": "B: Chỉ phải đính kèm hồ sơ năng lực và kinh nghiệm của mình khi tham dự thầu",
            "C": "C: Không phải cập nhật năng lực và kinh nghiệm của mình khi tham dự thầu nhưng phải đính kèm hồ sơ năng lực và kinh nghiệm",
            "D": "D: Phương án A và C đúng Đáp án A Lý giải: Theo quy định tại các Mẫu hồ sơ mời thầu qua mạng (E- HSMT) cho xây lắp, mua sắm hàng hóa và dịch vụ phi tư vấn: • Đối với gói thầu đã áp dụng sơ tuyển, nếu có sự thay đổi về năng lực và kinh nghiệm của nhà thầu tại thời điểm nộp E- HSDT so với khi tham dự sơ tuyển, nhà thầu bắt buộc phải cập nhật lại năng lực và kinh nghiệm của mình,,. • Quy định này nhằm đảm bảo tại thời điểm tham dự thầu chính thức, nhà thầu vẫn duy trì đủ năng lực để thực hiện gói thầu theo yêu cầu. Phạm Văn Bình Theo dõi Ủng hộ tác giả"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 342: đối với gói thầu đã áp dụng sơ tuyển, trường hợp năng lực và kinh nghiệm của nhà thầu vượt qua bước sơ tuyển khi nộp e-hsdt có sự thay đổi so với khi tham dự sơ tuyển, thì nhà thầu cần phải? a: cập nhật lại năng lực và kinh nghiệm của mình khi tham dự thầu b: chỉ phải đính kèm hồ sơ năng lực và kinh nghiệm của mình khi tham dự thầu c: không phải cập nhật năng lực và kinh nghiệm của mình khi tham dự thầu nhưng phải đính kèm hồ sơ năng lực và kinh nghiệm d: phương án a và c đúng đáp án a lý giải: theo quy định tại các mẫu hồ sơ mời thầu qua mạng (e- hsmt) cho xây lắp, mua sắm hàng hóa và dịch vụ phi tư vấn: • đối với gói thầu đã áp dụng sơ tuyển, nếu có sự thay đổi về năng lực và kinh nghiệm của nhà thầu tại thời điểm nộp e- hsdt so với khi tham dự sơ tuyển, nhà thầu bắt buộc phải cập nhật lại năng lực và kinh nghiệm của mình,,. • quy định này nhằm đảm bảo tại thời điểm tham dự thầu chính thức, nhà thầu vẫn duy trì đủ năng lực để thực hiện gói thầu theo yêu cầu. phạm văn bình theo dõi ủng hộ tác giả"
    },
    {
        "num": "343",
        "question": "Câu 343: Đối với đấu thầu qua mạng, nội dung nào sau đây là đúng khi đánh giá E-HSDT?",
        "options": {
            "A": "A: Quy trình 02 áp dụng đối với gói thầu mua sắm hàng hóa, dịch vụ phi tư vấn, máy đặt, máy mượn theo phương thức một giai đoạn một túi hồ sơ, sử dụng phương pháp “giá thấp nhất” và các nhà thầu, E-HSDT đều không có bất kỳ ưu đãi nào",
            "B": "B: Hệ thống tự động xếp hạng nhà thầu theo giá dự thầu sau khi trừ đi giá trị giảm giá (nếu có) thấp nhất (không phải phê duyệt danh sách xếp hạng nhà thầu) đối với gói thầu áp dụng quy trình 02",
            "C": "C: Trường hợp có từ 02 nhà thầu trở lên cùng xếp thứ nhất thì không đánh giá theo quy trình 02 mà phải đánh giá theo quy trình 01",
            "D": "D: Cả 3 đáp án đều đúng Đáp án: D Lý giải: Dựa trên các quy định về quy trình đánh giá E-HSDT trên Hệ thống mạng đấu thầu quốc gia (cụ thể tại các Mẫu E-HSMT ban hành kèm theo Thông tư hướng dẫn): 1. Về đối tượng và điều kiện áp dụng (Phương án A đúng): ◦ Quy trình 02 (thường gọi là quy trình đánh giá ngược: Xếp hạng giá trước -> Đánh giá sau) được áp dụng cho gói thầu Mua sắm hàng hóa và Dịch vụ phi tư vấn (bao gồm cả máy đặt, máy mượn) theo phương thức một giai đoạn một túi hồ sơ. ◦ Điều kiện tiên quyết: Phải áp dụng phương pháp \"Giá thấp nhất\" và các nhà thầu/E-HSDT không có bất kỳ ưu đãi nào (để Hệ thống có thể tự động so sánh giá thuần túy),. 2. Về cơ chế xếp hạng (Phương án B đúng): ◦ Do áp dụng phương pháp giá thấp nhất và không có ưu đãi, Hệ thống mạng đấu thầu quốc gia sẽ tự động xếp hạng nhà thầu dựa trên giá dự thầu (sau khi trừ giảm giá). ◦ Vì Hệ thống tự động thực hiện dựa trên thuật toán cố định nên không cần phải phê duyệt danh sách xếp hạng nhà thầu,. 3. Về trường hợp ngoại lệ (Phương án C đúng): ◦ Quy trình 02 chỉ áp dụng khi xác định được duy nhất 01 nhà thầu xếp hạng thứ nhất để tiến hành đánh giá các bước tiếp theo (Năng lực, Kinh nghiệm, Kỹ thuật). ◦ Nếu có từ 02 nhà thầu trở lên cùng xếp thứ nhất (cùng giá thấp nhất), Hệ thống không thể tự động chọn người để đánh giá trước. Khi đó, Tổ chuyên gia phải chuyển sang đánh giá theo Quy trình 01 (Đánh giá Tính hợp lệ -> Năng lực kinh nghiệm -> Kỹ thuật -> Tài chính) để phân loại,. Do cả 3 nhận định trên đều phù hợp với quy định về Quy trình 02 trong đấu thầu qua mạng, đáp án D là chính xác"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 343: đối với đấu thầu qua mạng, nội dung nào sau đây là đúng khi đánh giá e-hsdt? a: quy trình 02 áp dụng đối với gói thầu mua sắm hàng hóa, dịch vụ phi tư vấn, máy đặt, máy mượn theo phương thức một giai đoạn một túi hồ sơ, sử dụng phương pháp “giá thấp nhất” và các nhà thầu, e-hsdt đều không có bất kỳ ưu đãi nào b: hệ thống tự động xếp hạng nhà thầu theo giá dự thầu sau khi trừ đi giá trị giảm giá (nếu có) thấp nhất (không phải phê duyệt danh sách xếp hạng nhà thầu) đối với gói thầu áp dụng quy trình 02 c: trường hợp có từ 02 nhà thầu trở lên cùng xếp thứ nhất thì không đánh giá theo quy trình 02 mà phải đánh giá theo quy trình 01 d: cả 3 đáp án đều đúng đáp án: d lý giải: dựa trên các quy định về quy trình đánh giá e-hsdt trên hệ thống mạng đấu thầu quốc gia (cụ thể tại các mẫu e-hsmt ban hành kèm theo thông tư hướng dẫn): 1. về đối tượng và điều kiện áp dụng (phương án a đúng): ◦ quy trình 02 (thường gọi là quy trình đánh giá ngược: xếp hạng giá trước -> đánh giá sau) được áp dụng cho gói thầu mua sắm hàng hóa và dịch vụ phi tư vấn (bao gồm cả máy đặt, máy mượn) theo phương thức một giai đoạn một túi hồ sơ. ◦ điều kiện tiên quyết: phải áp dụng phương pháp \"giá thấp nhất\" và các nhà thầu/e-hsdt không có bất kỳ ưu đãi nào (để hệ thống có thể tự động so sánh giá thuần túy),. 2. về cơ chế xếp hạng (phương án b đúng): ◦ do áp dụng phương pháp giá thấp nhất và không có ưu đãi, hệ thống mạng đấu thầu quốc gia sẽ tự động xếp hạng nhà thầu dựa trên giá dự thầu (sau khi trừ giảm giá). ◦ vì hệ thống tự động thực hiện dựa trên thuật toán cố định nên không cần phải phê duyệt danh sách xếp hạng nhà thầu,. 3. về trường hợp ngoại lệ (phương án c đúng): ◦ quy trình 02 chỉ áp dụng khi xác định được duy nhất 01 nhà thầu xếp hạng thứ nhất để tiến hành đánh giá các bước tiếp theo (năng lực, kinh nghiệm, kỹ thuật). ◦ nếu có từ 02 nhà thầu trở lên cùng xếp thứ nhất (cùng giá thấp nhất), hệ thống không thể tự động chọn người để đánh giá trước. khi đó, tổ chuyên gia phải chuyển sang đánh giá theo quy trình 01 (đánh giá tính hợp lệ -> năng lực kinh nghiệm -> kỹ thuật -> tài chính) để phân loại,. do cả 3 nhận định trên đều phù hợp với quy định về quy trình 02 trong đấu thầu qua mạng, đáp án d là chính xác"
    },
    {
        "num": "344",
        "question": "Câu 344: Việc đánh giá E-HSDT gói thầu mua sắm hàng hóa theo quy trình 02 được thực hiện theo trình tự nào sau đây?",
        "options": {
            "A": "A: Đánh giá E-HSDT của tất cả nhà thầu tham dự thầu về: tính hợp lệ của E-HSDT; năng lực và kinh nghiệm; kỹ thuật. Trường hợp nhà thầu không đáp ứng bước trước thì không tiếp tục đánh giá bước tiếp theo",
            "B": "B: Đánh giá E-HSDT của nhà thầu xếp hạng thứ nhất về: tính hợp lệ của E-HSDT; năng lực và kinh nghiệm; kỹ thuật. Trường hợp nhà thầu xếp hạng thứ nhất không đáp ứng thì đánh giá đối với nhà thầu xếp hạng tiếp theo",
            "C": "C: Đánh giá E-HSDT của nhà thầu xếp hạng thứ nhất về: tính hợp lệ của E-HSDT; kỹ thuật; tài chính; năng lực và kinh nghiệm. Trường hợp nhà thầu xếp hạng thứ nhất không đáp ứng thì đánh giá đối với nhà thầu xếp hạng tiếp theo",
            "D": "D: Đánh giá E-HSDT của tất cả nhà thầu tham dự thầu về: tính hợp lệ của E-HSDT; kỹ thuật; tài chính; năng lực và kinh nghiệm. Trường hợp nhà thầu không đáp ứng bước trước thì không tiếp tục đánh giá bước tiếp theo Đáp án: B • Giải thích: Quy trình 02 ưu tiên tốc độ. Hệ thống xếp hạng giá xong, Tổ chuyên gia chỉ cần đánh giá nhà thầu xếp hạng thứ nhất (giá thấp nhất). Nếu ông này đạt hết (hợp lệ, năng lực, kỹ thuật) thì trúng luôn, không cần chấm mấy ông kia. Nếu trượt mới chấm ông tiếp theo. Dựa trên quy định về đánh giá E-HSDT theo Quy trình 02 (thường gọi là quy trình đánh giá ngược) áp dụng cho gói thầu mua sắm hàng hóa/phi tư vấn theo phương thức một giai đoạn một túi hồ sơ, sử dụng phương pháp \"giá thấp nhất\" và không có ưu đãi: Phạm Văn Bình Theo dõi Ủng hộ tác giả 1. Xếp hạng trước: Hệ thống mạng đấu thầu quốc gia sẽ tự động xếp hạng nhà thầu dựa trên giá dự thầu (thấp nhất xếp thứ nhất) ngay sau khi mở thầu,. 2. Đánh giá sau: Tổ chuyên gia chỉ tiến hành đánh giá E- HSDT của nhà thầu xếp hạng thứ nhất. Trình tự đánh giá tuân thủ: Tính hợp lệ -> Năng lực và kinh nghiệm -> Kỹ thuật. 3. Nguyên tắc \"Cuốn chiếu\": Nếu nhà thầu xếp hạng thứ nhất đáp ứng tất cả các bước, họ sẽ được mời vào đối chiếu tài liệu. Nếu không đáp ứng ở bất kỳ bước nào, tổ chuyên gia sẽ chuyển sang đánh giá nhà thầu xếp hạng tiếp theo,. Phân tích các phương án sai: • A sai: Vì Quy trình 02 không đánh giá tất cả các nhà thầu, chỉ đánh giá nhà thầu xếp hạng thứ nhất (đây là đặc điểm của Quy trình 01). • C, D sai: Vì trình tự đánh giá sai và Quy trình 02 không áp dụng đánh giá tài chính sau cùng (do giá đã được dùng để xếp hạng ngay từ đầu)."
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 344: việc đánh giá e-hsdt gói thầu mua sắm hàng hóa theo quy trình 02 được thực hiện theo trình tự nào sau đây? a: đánh giá e-hsdt của tất cả nhà thầu tham dự thầu về: tính hợp lệ của e-hsdt; năng lực và kinh nghiệm; kỹ thuật. trường hợp nhà thầu không đáp ứng bước trước thì không tiếp tục đánh giá bước tiếp theo b: đánh giá e-hsdt của nhà thầu xếp hạng thứ nhất về: tính hợp lệ của e-hsdt; năng lực và kinh nghiệm; kỹ thuật. trường hợp nhà thầu xếp hạng thứ nhất không đáp ứng thì đánh giá đối với nhà thầu xếp hạng tiếp theo c: đánh giá e-hsdt của nhà thầu xếp hạng thứ nhất về: tính hợp lệ của e-hsdt; kỹ thuật; tài chính; năng lực và kinh nghiệm. trường hợp nhà thầu xếp hạng thứ nhất không đáp ứng thì đánh giá đối với nhà thầu xếp hạng tiếp theo d: đánh giá e-hsdt của tất cả nhà thầu tham dự thầu về: tính hợp lệ của e-hsdt; kỹ thuật; tài chính; năng lực và kinh nghiệm. trường hợp nhà thầu không đáp ứng bước trước thì không tiếp tục đánh giá bước tiếp theo đáp án: b • giải thích: quy trình 02 ưu tiên tốc độ. hệ thống xếp hạng giá xong, tổ chuyên gia chỉ cần đánh giá nhà thầu xếp hạng thứ nhất (giá thấp nhất). nếu ông này đạt hết (hợp lệ, năng lực, kỹ thuật) thì trúng luôn, không cần chấm mấy ông kia. nếu trượt mới chấm ông tiếp theo. dựa trên quy định về đánh giá e-hsdt theo quy trình 02 (thường gọi là quy trình đánh giá ngược) áp dụng cho gói thầu mua sắm hàng hóa/phi tư vấn theo phương thức một giai đoạn một túi hồ sơ, sử dụng phương pháp \"giá thấp nhất\" và không có ưu đãi: phạm văn bình theo dõi ủng hộ tác giả 1. xếp hạng trước: hệ thống mạng đấu thầu quốc gia sẽ tự động xếp hạng nhà thầu dựa trên giá dự thầu (thấp nhất xếp thứ nhất) ngay sau khi mở thầu,. 2. đánh giá sau: tổ chuyên gia chỉ tiến hành đánh giá e- hsdt của nhà thầu xếp hạng thứ nhất. trình tự đánh giá tuân thủ: tính hợp lệ -> năng lực và kinh nghiệm -> kỹ thuật. 3. nguyên tắc \"cuốn chiếu\": nếu nhà thầu xếp hạng thứ nhất đáp ứng tất cả các bước, họ sẽ được mời vào đối chiếu tài liệu. nếu không đáp ứng ở bất kỳ bước nào, tổ chuyên gia sẽ chuyển sang đánh giá nhà thầu xếp hạng tiếp theo,. phân tích các phương án sai: • a sai: vì quy trình 02 không đánh giá tất cả các nhà thầu, chỉ đánh giá nhà thầu xếp hạng thứ nhất (đây là đặc điểm của quy trình 01). • c, d sai: vì trình tự đánh giá sai và quy trình 02 không áp dụng đánh giá tài chính sau cùng (do giá đã được dùng để xếp hạng ngay từ đầu)."
    },
    {
        "num": "345",
        "question": "Câu 345: Gói thầu phi tư vấn có giá gói thầu 2 tỷ đồng thực hiện đấu thầu rộng rãi qua mạng đóng thầu ngày 11/11/2025 (Thứ 3), Chủ đầu tư tiếp nhận nội dung yêu cầu làm rõ của nhà thầu ngày 04/11/2025. Chủ đầu tư phải trả lời yêu cầu làm rõ E-HSMT trên Hệ thống chậm nhất ngày nào dưới đây để đảm bảo không phải gia hạn thời điểm đóng thầu?",
        "options": {
            "A": "A: Thứ tư ngày 05/11/2025",
            "B": "B: Thứ năm ngày 06/11/2025",
            "C": "C: Thứ sáu ngày 07/11/2025",
            "D": "D: Thứ 7 ngày 08/11/2025 Đáp án C Giải thích: Căn cứ quy định về làm rõ hồ sơ mời thầu (E- HSMT) đối với gói thầu đấu thầu rộng rãi trong nước qua mạng (quy định tại Nghị định 24/2024/NĐ-CP và các Mẫu E- HSMT): 1. Quy định: Chủ đầu tư phải đăng tải văn bản làm rõ E- HSMT trên Hệ thống mạng đấu thầu quốc gia trong thời gian tối thiểu 02 ngày làm việc trước ngày có thời điểm đóng thầu,. 2. Tính toán thời gian: ◦ Thời điểm đóng thầu: Thứ 3, ngày 11/11/2025. ◦ 01 ngày làm việc trước đóng thầu: Thứ 2, ngày 10/11/2025. ◦ 02 ngày làm việc trước đóng thầu: Thứ 6, ngày 07/11/2025 (Do Thứ 7 ngày 08/11 và Chủ nhật ngày 09/11 là ngày nghỉ). Do đó, để đảm bảo thời hạn tối thiểu 02 ngày làm việc mà không phải gia hạn thời điểm đóng thầu, Chủ đầu tư phải trả lời chậm nhất vào Thứ sáu ngày 07/11/2025."
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 345: gói thầu phi tư vấn có giá gói thầu 2 tỷ đồng thực hiện đấu thầu rộng rãi qua mạng đóng thầu ngày 11/11/2025 (thứ 3), chủ đầu tư tiếp nhận nội dung yêu cầu làm rõ của nhà thầu ngày 04/11/2025. chủ đầu tư phải trả lời yêu cầu làm rõ e-hsmt trên hệ thống chậm nhất ngày nào dưới đây để đảm bảo không phải gia hạn thời điểm đóng thầu? a: thứ tư ngày 05/11/2025 b: thứ năm ngày 06/11/2025 c: thứ sáu ngày 07/11/2025 d: thứ 7 ngày 08/11/2025 đáp án c giải thích: căn cứ quy định về làm rõ hồ sơ mời thầu (e- hsmt) đối với gói thầu đấu thầu rộng rãi trong nước qua mạng (quy định tại nghị định 24/2024/nđ-cp và các mẫu e- hsmt): 1. quy định: chủ đầu tư phải đăng tải văn bản làm rõ e- hsmt trên hệ thống mạng đấu thầu quốc gia trong thời gian tối thiểu 02 ngày làm việc trước ngày có thời điểm đóng thầu,. 2. tính toán thời gian: ◦ thời điểm đóng thầu: thứ 3, ngày 11/11/2025. ◦ 01 ngày làm việc trước đóng thầu: thứ 2, ngày 10/11/2025. ◦ 02 ngày làm việc trước đóng thầu: thứ 6, ngày 07/11/2025 (do thứ 7 ngày 08/11 và chủ nhật ngày 09/11 là ngày nghỉ). do đó, để đảm bảo thời hạn tối thiểu 02 ngày làm việc mà không phải gia hạn thời điểm đóng thầu, chủ đầu tư phải trả lời chậm nhất vào thứ sáu ngày 07/11/2025."
    },
    {
        "num": "346",
        "question": "Câu 346: Sau khi có quyết định phê duyệt kết quả lựa chọn nhà thầu, nhận định nào sau đây không đúng?",
        "options": {
            "A": "A: Chủ đầu tư đăng tải kết quả lựa chọn nhà thầu trên Hệ thống trong vòng 05 ngày làm việc kể từ ngày phê duyệt kết quả lựa chọn nhà thầu.",
            "B": "B: Nhà thầu gửi đề nghị trên Hệ thống hoặc gặp trực tiếp Chủ đầu tư yêu cầu giải thích lý do cụ thể nhà thầu không trúng thầu.",
            "C": "C: Chủ đầu tư có trách nhiệm trả lời yêu cầu giải thích lý do cụ thể nhà thầu không trúng thầu của nhà thầu trong thời hạn 02 ngày làm việc kể từ ngày nhận được yêu cầu của nhà thầu Đáp án: D Lý giải: Theo quy định về Thẩm định, phê duyệt và công khai kết quả lựa chọn nhà thầu (cụ thể tại Khoản 5 Điều 33 Nghị định 214), sau khi có quyết định phê duyệt kết quả lựa chọn nhà thầu, Chủ đầu tư có trách nhiệm gửi văn bản thông báo kết quả cho các nhà thầu tham dự thầu trong thời hạn 05 ngày Phạm Văn Bình Theo dõi Ủng hộ tác giả",
            "D": "D: Chủ đầu tư gửi văn bản thông báo kết quả lựa chọn nhà thầu cho các nhà thầu tham dự thầu trong thời hạn 03 ngày làm việc kể từ ngày phê duyệt kết quả lựa chọn nhà thầu làm việc kể từ ngày phê duyệt, chứ không phải 03 ngày làm việc. Các phương án còn lại đều đúng: • A đúng: Chủ đầu tư phải đăng tải thông tin kết quả lựa chọn nhà thầu trên Hệ thống trong vòng 05 ngày làm việc kể từ ngày phê duyệt, . • B và C đúng: Nhà thầu có quyền yêu cầu giải thích lý do không trúng thầu và Chủ đầu tư có trách nhiệm trả lời yêu cầu này trong thời hạn 02 ngày làm việc"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 346: sau khi có quyết định phê duyệt kết quả lựa chọn nhà thầu, nhận định nào sau đây không đúng? a: chủ đầu tư đăng tải kết quả lựa chọn nhà thầu trên hệ thống trong vòng 05 ngày làm việc kể từ ngày phê duyệt kết quả lựa chọn nhà thầu. b: nhà thầu gửi đề nghị trên hệ thống hoặc gặp trực tiếp chủ đầu tư yêu cầu giải thích lý do cụ thể nhà thầu không trúng thầu. c: chủ đầu tư có trách nhiệm trả lời yêu cầu giải thích lý do cụ thể nhà thầu không trúng thầu của nhà thầu trong thời hạn 02 ngày làm việc kể từ ngày nhận được yêu cầu của nhà thầu đáp án: d lý giải: theo quy định về thẩm định, phê duyệt và công khai kết quả lựa chọn nhà thầu (cụ thể tại khoản 5 điều 33 nghị định 214), sau khi có quyết định phê duyệt kết quả lựa chọn nhà thầu, chủ đầu tư có trách nhiệm gửi văn bản thông báo kết quả cho các nhà thầu tham dự thầu trong thời hạn 05 ngày phạm văn bình theo dõi ủng hộ tác giả d: chủ đầu tư gửi văn bản thông báo kết quả lựa chọn nhà thầu cho các nhà thầu tham dự thầu trong thời hạn 03 ngày làm việc kể từ ngày phê duyệt kết quả lựa chọn nhà thầu làm việc kể từ ngày phê duyệt, chứ không phải 03 ngày làm việc. các phương án còn lại đều đúng: • a đúng: chủ đầu tư phải đăng tải thông tin kết quả lựa chọn nhà thầu trên hệ thống trong vòng 05 ngày làm việc kể từ ngày phê duyệt, . • b và c đúng: nhà thầu có quyền yêu cầu giải thích lý do không trúng thầu và chủ đầu tư có trách nhiệm trả lời yêu cầu này trong thời hạn 02 ngày làm việc"
    },
    {
        "num": "347",
        "question": "Câu 347: Đối với đấu thầu qua mạng, nhận định nào sau đây về thông báo chấp thuận E-HSDT và trao hợp đồng là đúng?",
        "options": {
            "A": "A: Chủ đầu tư gửi thông báo chấp thuận E-HSDT và trao hợp đồng (sau khi đăng tải kết quả lựa chọn nhà thầu) trên Hệ thống cho nhà thầu trúng thầu; thông báo bao gồm cả yêu cầu về biện pháp bảo đảm thực hiện hợp đồng, thời gian hoàn thiện, ký kết hợp đồng.",
            "B": "B: Thông báo chấp thuận E-HSDT và trao hợp đồng là một phần của hồ sơ hợp đồng",
            "C": "C: Thời hạn nêu trong thông báo chấp thuận E-HSDT và trao hợp đồng được tính kể từ ngày Chủ đầu tư gửi thông báo chấp thuận cho nhà thầu trúng thầu trên Hệ thống.",
            "D": "D: Tất cả các phương án trên đều đúng Đáp án: D Căn cứ vào quy định tại các Mẫu E-HSMT (như Mẫu số 3A, 4A, 5A...), quy trình thông báo chấp thuận E-HSDT và trao hợp đồng trong đấu thầu qua mạng được quy định thống nhất như sau: 1. Quy trình gửi (Phương án A đúng): Sau khi đăng tải thông báo kết quả lựa chọn nhà thầu, Chủ đầu tư gửi thông báo này qua Hệ thống mạng đấu thầu quốc gia. Nội dung bắt buộc phải có yêu cầu về biện pháp bảo đảm thực hiện hợp đồng, thời gian hoàn thiện và ký kết hợp đồng,,. 2. Tính pháp lý (Phương án B đúng): Thông báo chấp thuận E-HSDT và trao hợp đồng được quy định rõ là một phần không thể tách rời của hồ sơ hợp đồng,,. 3. Mốc thời gian (Phương án C đúng): Thời hạn thực hiện các yêu cầu (như nộp bảo đảm, ký hợp đồng) được tính kể từ ngày Chủ đầu tư gửi thông báo này cho nhà thầu trúng thầu trên Hệ thống,,. Vì cả 3 nhận định trên đều chính xác theo quy định hiện hành, đáp án D là đáp án đúng."
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 347: đối với đấu thầu qua mạng, nhận định nào sau đây về thông báo chấp thuận e-hsdt và trao hợp đồng là đúng? a: chủ đầu tư gửi thông báo chấp thuận e-hsdt và trao hợp đồng (sau khi đăng tải kết quả lựa chọn nhà thầu) trên hệ thống cho nhà thầu trúng thầu; thông báo bao gồm cả yêu cầu về biện pháp bảo đảm thực hiện hợp đồng, thời gian hoàn thiện, ký kết hợp đồng. b: thông báo chấp thuận e-hsdt và trao hợp đồng là một phần của hồ sơ hợp đồng c: thời hạn nêu trong thông báo chấp thuận e-hsdt và trao hợp đồng được tính kể từ ngày chủ đầu tư gửi thông báo chấp thuận cho nhà thầu trúng thầu trên hệ thống. d: tất cả các phương án trên đều đúng đáp án: d căn cứ vào quy định tại các mẫu e-hsmt (như mẫu số 3a, 4a, 5a...), quy trình thông báo chấp thuận e-hsdt và trao hợp đồng trong đấu thầu qua mạng được quy định thống nhất như sau: 1. quy trình gửi (phương án a đúng): sau khi đăng tải thông báo kết quả lựa chọn nhà thầu, chủ đầu tư gửi thông báo này qua hệ thống mạng đấu thầu quốc gia. nội dung bắt buộc phải có yêu cầu về biện pháp bảo đảm thực hiện hợp đồng, thời gian hoàn thiện và ký kết hợp đồng,,. 2. tính pháp lý (phương án b đúng): thông báo chấp thuận e-hsdt và trao hợp đồng được quy định rõ là một phần không thể tách rời của hồ sơ hợp đồng,,. 3. mốc thời gian (phương án c đúng): thời hạn thực hiện các yêu cầu (như nộp bảo đảm, ký hợp đồng) được tính kể từ ngày chủ đầu tư gửi thông báo này cho nhà thầu trúng thầu trên hệ thống,,. vì cả 3 nhận định trên đều chính xác theo quy định hiện hành, đáp án d là đáp án đúng."
    },
    {
        "num": "348",
        "question": "Câu 348: Trong chào giá trực tuyến rút gọn, nhận định nào sau đây về giá trần là đúng?",
        "options": {
            "A": "A: Đối với loại hợp đồng trọn gói, loại hợp đồng theo đơn giá cố định hoặc đơn giá điều chỉnh, giá trần là giá gói thầu trong kế hoạch lựa chọn nhà thầu được duyệt bao gồm phần chi phí dự phòng hoặc dự toán gói thầu bao gồm phần chi phí dự phòng trong trường hợp dự toán duyệt sau khi phê duyệt kế hoạch lựa chọn nhà thầu.",
            "B": "B: Đối với loại hợp đồng trọn gói, giá trần là giá gói thầu trong kế hoạch lựa chọn nhà thầu được duyệt hoặc dự toán gói thầu trong trường hợp dự toán duyệt sau khi phê duyệt kế hoạch lựa chọn nhà thầu",
            "C": "C: Đối với loại hợp đồng theo đơn giá cố định hoặc đơn giá điều chỉnh, giá trần là giá gói thầu trong kế hoạch lựa chọn nhà thầu được duyệt chưa bao gồm phần chi phí dự phòng hoặc dự toán gói thầu chưa bao gồm chi phí dự phòng của gói thầu trong trường hợp dự toán duyệt sau khi phê duyệt kế hoạch lựa chọn nhà thầu",
            "D": "D: Cả phương án B và C đều đúng Đáp án: D Giải thích: 1. Quy định về \"Giá trần\" trong Chào giá trực tuyến (CGTT) rút gọn: ◦ Theo Khoản 5 Điều 100 Nghị định 214/2025/NĐ-CP: \"Đối với chào giá trực tuyến theo quy trình rút gọn, giá chào không được cao hơn giá gói thầu.\". ◦ Nghị định quy định rất rõ ràng ngưỡng trần là \"Giá gói thầu\", không phân biệt loại hợp đồng là trọn gói hay đơn giá tại điều khoản này. 2. Định nghĩa về \"Giá gói thầu\": ◦ Theo Khoản 2 Điều 39 Luật Đấu thầu 2023: \"Giá gói thầu là giá trị của gói thầu được phê duyệt trong kế hoạch lựa chọn nhà thầu. Giá gói thầu bao gồm toàn bộ chi phí để thực hiện gói thầu, kể cả chi phí dự phòng, phí, lệ phí và thuế.\". Phạm Văn Bình Theo dõi Ủng hộ tác giả ◦ Theo Khoản 1 Điều 16 Nghị định 214/2025/NĐ-CP: \"Giá gói thầu được tính đúng, tính đủ toàn bộ chi phí để thực hiện gói thầu, kể cả chi phí dự phòng...\". Kết luận logic: • Vì (1) Giá trần = Giá gói thầu. • Và (2) Giá gói thầu = Luôn bao gồm chi phí dự phòng (bất kể loại hợp đồng). • => Giá trần trong CGTT rút gọn luôn bao gồm chi phí dự phòng. Tại sao nhận định trong phương án C (và D) lại sai? Lý giải trong phương án D (\"Hợp đồng đơn giá thì giá trần chưa bao gồm dự phòng\") là sự nhầm lẫn với nguyên tắc \"đánh giá, so sánh, xếp hạng nhà thầu\" thông thường. • Khi xếp hạng thủ công (không phải CGTT rút gọn), đúng là đối với hợp đồng đơn giá, người ta thường bóc tách chi phí dự phòng ra để so sánh \"mặt bằng giá\". • Tuy nhiên, đối với Chào giá trực tuyến rút gọn, Hệ thống mạng đấu thầu quốc gia thiết lập ngưỡng chặn trên (giá trần) là con số tổng (Giá gói thầu) để kiểm soát ngân sách tối đa được duyệt, không đi sâu vào bóc tách dự phòng tại bước chặn giá này."
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 348: trong chào giá trực tuyến rút gọn, nhận định nào sau đây về giá trần là đúng? a: đối với loại hợp đồng trọn gói, loại hợp đồng theo đơn giá cố định hoặc đơn giá điều chỉnh, giá trần là giá gói thầu trong kế hoạch lựa chọn nhà thầu được duyệt bao gồm phần chi phí dự phòng hoặc dự toán gói thầu bao gồm phần chi phí dự phòng trong trường hợp dự toán duyệt sau khi phê duyệt kế hoạch lựa chọn nhà thầu. b: đối với loại hợp đồng trọn gói, giá trần là giá gói thầu trong kế hoạch lựa chọn nhà thầu được duyệt hoặc dự toán gói thầu trong trường hợp dự toán duyệt sau khi phê duyệt kế hoạch lựa chọn nhà thầu c: đối với loại hợp đồng theo đơn giá cố định hoặc đơn giá điều chỉnh, giá trần là giá gói thầu trong kế hoạch lựa chọn nhà thầu được duyệt chưa bao gồm phần chi phí dự phòng hoặc dự toán gói thầu chưa bao gồm chi phí dự phòng của gói thầu trong trường hợp dự toán duyệt sau khi phê duyệt kế hoạch lựa chọn nhà thầu d: cả phương án b và c đều đúng đáp án: d giải thích: 1. quy định về \"giá trần\" trong chào giá trực tuyến (cgtt) rút gọn: ◦ theo khoản 5 điều 100 nghị định 214/2025/nđ-cp: \"đối với chào giá trực tuyến theo quy trình rút gọn, giá chào không được cao hơn giá gói thầu.\". ◦ nghị định quy định rất rõ ràng ngưỡng trần là \"giá gói thầu\", không phân biệt loại hợp đồng là trọn gói hay đơn giá tại điều khoản này. 2. định nghĩa về \"giá gói thầu\": ◦ theo khoản 2 điều 39 luật đấu thầu 2023: \"giá gói thầu là giá trị của gói thầu được phê duyệt trong kế hoạch lựa chọn nhà thầu. giá gói thầu bao gồm toàn bộ chi phí để thực hiện gói thầu, kể cả chi phí dự phòng, phí, lệ phí và thuế.\". phạm văn bình theo dõi ủng hộ tác giả ◦ theo khoản 1 điều 16 nghị định 214/2025/nđ-cp: \"giá gói thầu được tính đúng, tính đủ toàn bộ chi phí để thực hiện gói thầu, kể cả chi phí dự phòng...\". kết luận logic: • vì (1) giá trần = giá gói thầu. • và (2) giá gói thầu = luôn bao gồm chi phí dự phòng (bất kể loại hợp đồng). • => giá trần trong cgtt rút gọn luôn bao gồm chi phí dự phòng. tại sao nhận định trong phương án c (và d) lại sai? lý giải trong phương án d (\"hợp đồng đơn giá thì giá trần chưa bao gồm dự phòng\") là sự nhầm lẫn với nguyên tắc \"đánh giá, so sánh, xếp hạng nhà thầu\" thông thường. • khi xếp hạng thủ công (không phải cgtt rút gọn), đúng là đối với hợp đồng đơn giá, người ta thường bóc tách chi phí dự phòng ra để so sánh \"mặt bằng giá\". • tuy nhiên, đối với chào giá trực tuyến rút gọn, hệ thống mạng đấu thầu quốc gia thiết lập ngưỡng chặn trên (giá trần) là con số tổng (giá gói thầu) để kiểm soát ngân sách tối đa được duyệt, không đi sâu vào bóc tách dự phòng tại bước chặn giá này."
    },
    {
        "num": "349",
        "question": "Câu 349: Trong chào giá trực tuyến rút gọn, bước giá được tính như thế nào?",
        "options": {
            "A": "A: Giá trị trong khoảng từ 0,1% đến 0,3% giá trần",
            "B": "B: Giá trị trong khoảng từ 0,5% đến 0.8% giá trần",
            "C": "C: Giá trị trong khoảng từ 01% đến 02% giá trần",
            "D": "D: Giá trị trong khoảng từ 01% đến 03% giá trần Đáp án: A • Giải thích: Bước giá là khoảng cách tối thiểu giữa các lần chào giá. Đối với quy trình rút gọn (nhanh), bước giá thường được quy định trong khoảng từ 0,1% đến 0,3% để thúc đẩy cạnh tranh giá."
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 349: trong chào giá trực tuyến rút gọn, bước giá được tính như thế nào? a: giá trị trong khoảng từ 0,1% đến 0,3% giá trần b: giá trị trong khoảng từ 0,5% đến 0.8% giá trần c: giá trị trong khoảng từ 01% đến 02% giá trần d: giá trị trong khoảng từ 01% đến 03% giá trần đáp án: a • giải thích: bước giá là khoảng cách tối thiểu giữa các lần chào giá. đối với quy trình rút gọn (nhanh), bước giá thường được quy định trong khoảng từ 0,1% đến 0,3% để thúc đẩy cạnh tranh giá."
    },
    {
        "num": "350",
        "question": "Câu 350: Trường hợp gặp sự cố dẫn đến Hệ thống mạng đấu thầu quốc gia không thể vận hành và việc khắc phục sự cố dự kiến diễn ra trong thời gian dài, cơ quan nào có trách nhiệm thông báo về cách thức lựa chọn nhà thầu?",
        "options": {
            "A": "A: Bộ Tài chính",
            "B": "B: Cục Quản lý đấu thầu",
            "C": "C: Trung tâm Đấu thầu qua mạng quốc gia",
            "D": "D: Tất cả các phương án trên đều đúng Đáp án: A Lý giải: Căn cứ theo khoản 28 Điều 140 Nghị định 214/2025/NĐ-CP: • Trường hợp gặp sự cố dẫn đến Hệ thống mạng đấu thầu quốc gia không thể vận hành và việc khắc phục dự kiến diễn ra trong thời gian dài, Bộ Tài chính có trách nhiệm thông báo trên Hệ thống về cách thức tổ chức lựa chọn nhà thầu trong thời gian gặp sự cố và xử lý sự cố, bao gồm cả việc tổ chức lựa chọn nhà thầu không qua mạng"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 350: trường hợp gặp sự cố dẫn đến hệ thống mạng đấu thầu quốc gia không thể vận hành và việc khắc phục sự cố dự kiến diễn ra trong thời gian dài, cơ quan nào có trách nhiệm thông báo về cách thức lựa chọn nhà thầu? a: bộ tài chính b: cục quản lý đấu thầu c: trung tâm đấu thầu qua mạng quốc gia d: tất cả các phương án trên đều đúng đáp án: a lý giải: căn cứ theo khoản 28 điều 140 nghị định 214/2025/nđ-cp: • trường hợp gặp sự cố dẫn đến hệ thống mạng đấu thầu quốc gia không thể vận hành và việc khắc phục dự kiến diễn ra trong thời gian dài, bộ tài chính có trách nhiệm thông báo trên hệ thống về cách thức tổ chức lựa chọn nhà thầu trong thời gian gặp sự cố và xử lý sự cố, bao gồm cả việc tổ chức lựa chọn nhà thầu không qua mạng"
    },
    {
        "num": "351",
        "question": "Câu 351: Trường hợp gặp sự cố dẫn đến Hệ thống mạng đấu thầu quốc gia không thể vận hành và việc khắc phục sự cố dự kiến diễn ra trong thời gian dài, Bộ Tài chính thông báo ở đâu?",
        "options": {
            "A": "A: Cổng thông tin điện tử của Chính phủ",
            "B": "B: Cổng thông tin điện tử của Bộ Tài chính",
            "C": "C: Hệ thống mạng đấu thầu quốc gia",
            "D": "D: Tất cả phương án trên đều đúng Đáp án: C Lý giải: Căn cứ theo khoản 28 Điều 140 Nghị định 214/2025/NĐ-CP: • Trường hợp gặp sự cố dẫn đến Hệ thống mạng đấu thầu quốc gia không thể vận hành và việc khắc phục dự kiến diễn ra trong thời gian dài, Bộ Tài chính có trách nhiệm thông báo trên Hệ thống mạng đấu thầu quốc gia về cách thức tổ chức lựa chọn nhà thầu trong thời gian gặp sự cố. Phạm Văn Bình Theo dõi Ủng hộ tác giả Mặc dù tình huống là hệ thống gặp sự cố, nhưng quy định pháp lý vẫn yêu cầu thông báo chính thức được đăng tải trên kênh này (có thể hiểu là khi hệ thống được khôi phục hoặc qua giao diện thông báo khẩn cấp của Hệ thống)."
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 351: trường hợp gặp sự cố dẫn đến hệ thống mạng đấu thầu quốc gia không thể vận hành và việc khắc phục sự cố dự kiến diễn ra trong thời gian dài, bộ tài chính thông báo ở đâu? a: cổng thông tin điện tử của chính phủ b: cổng thông tin điện tử của bộ tài chính c: hệ thống mạng đấu thầu quốc gia d: tất cả phương án trên đều đúng đáp án: c lý giải: căn cứ theo khoản 28 điều 140 nghị định 214/2025/nđ-cp: • trường hợp gặp sự cố dẫn đến hệ thống mạng đấu thầu quốc gia không thể vận hành và việc khắc phục dự kiến diễn ra trong thời gian dài, bộ tài chính có trách nhiệm thông báo trên hệ thống mạng đấu thầu quốc gia về cách thức tổ chức lựa chọn nhà thầu trong thời gian gặp sự cố. phạm văn bình theo dõi ủng hộ tác giả mặc dù tình huống là hệ thống gặp sự cố, nhưng quy định pháp lý vẫn yêu cầu thông báo chính thức được đăng tải trên kênh này (có thể hiểu là khi hệ thống được khôi phục hoặc qua giao diện thông báo khẩn cấp của hệ thống)."
    },
    {
        "num": "352",
        "question": "Câu 352: Đối với gói thầu mua sắm hàng hóa, trường hợp cần yêu cầu về hàng mẫu để đánh giá về kỹ thuật thì nhận định nào sau đây là đúng?",
        "options": {
            "A": "A: Nhà thầu có thể nộp bổ sung hàng mẫu trong thời hạn 05 ngày làm việc sau thời điểm đóng thầu",
            "B": "B: Chủ đầu tư phải bảo đảm việc yêu cầu cung cấp hàng mẫu không dẫn đến làm tăng chi phí của gói thầu, hạn chế sự tham gia của nhà thầu hoặc nhằm tạo lợi thế cho một hoặc một số nhà thầu gây ra sự cạnh tranh không bình đẳng",
            "C": "C: Phương án A và B đều sai",
            "D": "D: Phương án A và B đều đúng Đáp án: D • Giải thích: Hàng mẫu là vật chất nên không nộp qua mạng được, nhà thầu được nộp bổ sung sau khi đóng thầu. Tuy nhiên, Chủ đầu tư không được lạm dụng yêu cầu này để gây khó khăn hay hạn chế nhà thầu (ví dụ hàng mẫu quá đắt đỏ, không cần thiết). Cả hai nhận định A và B đều đúng theo quy định về đấu thầu qua mạng 1. Về thời hạn nộp (Phương án A đúng): • ◦ Đối với gói thầu mua sắm hàng hóa áp dụng đấu thầu qua mạng, trường hợp E-HSMT có yêu cầu cung cấp hàng mẫu, nhà thầu có thể nộp bổ sung hàng mẫu trong thời hạn 05 ngày làm việc sau thời điểm đóng thầu,. 2. Về trách nhiệm của Chủ đầu tư (Phương án B đúng): • ◦ Khi xây dựng yêu cầu kỹ thuật (bao gồm yêu cầu về hàng mẫu), Chủ đầu tư phải tuân thủ nguyên tắc không được đưa ra các điều kiện làm hạn chế sự tham gia của nhà thầu hoặc tạo lợi thế cho một hoặc một số nhà thầu gây ra sự cạnh tranh không bình đẳng,. Việc yêu cầu hàng mẫu phải thực sự cần thiết để tránh làm tăng chi phí không đáng có cho gói thầu và nhà thầu."
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 352: đối với gói thầu mua sắm hàng hóa, trường hợp cần yêu cầu về hàng mẫu để đánh giá về kỹ thuật thì nhận định nào sau đây là đúng? a: nhà thầu có thể nộp bổ sung hàng mẫu trong thời hạn 05 ngày làm việc sau thời điểm đóng thầu b: chủ đầu tư phải bảo đảm việc yêu cầu cung cấp hàng mẫu không dẫn đến làm tăng chi phí của gói thầu, hạn chế sự tham gia của nhà thầu hoặc nhằm tạo lợi thế cho một hoặc một số nhà thầu gây ra sự cạnh tranh không bình đẳng c: phương án a và b đều sai d: phương án a và b đều đúng đáp án: d • giải thích: hàng mẫu là vật chất nên không nộp qua mạng được, nhà thầu được nộp bổ sung sau khi đóng thầu. tuy nhiên, chủ đầu tư không được lạm dụng yêu cầu này để gây khó khăn hay hạn chế nhà thầu (ví dụ hàng mẫu quá đắt đỏ, không cần thiết). cả hai nhận định a và b đều đúng theo quy định về đấu thầu qua mạng 1. về thời hạn nộp (phương án a đúng): • ◦ đối với gói thầu mua sắm hàng hóa áp dụng đấu thầu qua mạng, trường hợp e-hsmt có yêu cầu cung cấp hàng mẫu, nhà thầu có thể nộp bổ sung hàng mẫu trong thời hạn 05 ngày làm việc sau thời điểm đóng thầu,. 2. về trách nhiệm của chủ đầu tư (phương án b đúng): • ◦ khi xây dựng yêu cầu kỹ thuật (bao gồm yêu cầu về hàng mẫu), chủ đầu tư phải tuân thủ nguyên tắc không được đưa ra các điều kiện làm hạn chế sự tham gia của nhà thầu hoặc tạo lợi thế cho một hoặc một số nhà thầu gây ra sự cạnh tranh không bình đẳng,. việc yêu cầu hàng mẫu phải thực sự cần thiết để tránh làm tăng chi phí không đáng có cho gói thầu và nhà thầu."
    },
    {
        "num": "353",
        "question": "Câu 353: Đối với gói thầu mua sắm hàng hóa, dịch vụ có giá trị dưới 500 triệu đồng áp dụng lựa chọn nhà thầu theo hình thức mua sắm trực tuyến, việc ký kết hợp đồng được thực hiện như thế nào?",
        "options": {
            "A": "A: Bắt buộc ký hợp đồng điện tử trên Hệ thống mạng đấu thầu quốc gia",
            "B": "B: Không bắt buộc ký hợp đồng điện tử, chủ đầu tư quyết định hình thức ký kết",
            "C": "C: Ký hợp đồng điện tử trên Hệ thống khi việc thanh toán hợp đồng được thực hiện qua Kho bạc nhà nước",
            "D": "D: Không ký hợp đồng điện tử đối với gói thầu có giá trị nhỏ hơn 500 triệu đồng Đáp án: C • Giải thích: Đối với mua sắm trực tuyến (một hình thức qua mạng), nếu thanh toán qua Kho bạc thì bắt buộc phải ký hợp đồng điện tử để kiểm soát chi. Điều kiện bắt buộc: Việc bắt buộc ký kết hợp đồng điện tử trên Hệ thống mạng đấu thầu quốc gia đối với các gói thầu thực hiện qua mạng (bao gồm đấu thầu rộng rãi, chào hàng cạnh tranh, mua sắm trực tuyến...) được áp dụng khi việc thanh toán hợp đồng đó được thực hiện qua Kho bạc Nhà nước. 2. Mục đích: Quy định này nhằm đảm bảo sự đồng bộ dữ liệu giữa Hệ thống mạng đấu thầu quốc gia và Hệ thống của Kho bạc Nhà nước để phục vụ công tác kiểm soát chi và giải ngân vốn ngân sách. Do đó, dù gói thầu mua sắm trực tuyến dưới 500 triệu đồng được thực hiện trên Hệ thống, nhưng điều kiện quyết định việc bắt buộc ký hợp đồng điện tử hay không phụ thuộc vào nguồn thanh toán có qua Kho bạc Nhà nước hay không. Phạm Văn Bình Theo dõi Ủng hộ tác giả"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 353: đối với gói thầu mua sắm hàng hóa, dịch vụ có giá trị dưới 500 triệu đồng áp dụng lựa chọn nhà thầu theo hình thức mua sắm trực tuyến, việc ký kết hợp đồng được thực hiện như thế nào? a: bắt buộc ký hợp đồng điện tử trên hệ thống mạng đấu thầu quốc gia b: không bắt buộc ký hợp đồng điện tử, chủ đầu tư quyết định hình thức ký kết c: ký hợp đồng điện tử trên hệ thống khi việc thanh toán hợp đồng được thực hiện qua kho bạc nhà nước d: không ký hợp đồng điện tử đối với gói thầu có giá trị nhỏ hơn 500 triệu đồng đáp án: c • giải thích: đối với mua sắm trực tuyến (một hình thức qua mạng), nếu thanh toán qua kho bạc thì bắt buộc phải ký hợp đồng điện tử để kiểm soát chi. điều kiện bắt buộc: việc bắt buộc ký kết hợp đồng điện tử trên hệ thống mạng đấu thầu quốc gia đối với các gói thầu thực hiện qua mạng (bao gồm đấu thầu rộng rãi, chào hàng cạnh tranh, mua sắm trực tuyến...) được áp dụng khi việc thanh toán hợp đồng đó được thực hiện qua kho bạc nhà nước. 2. mục đích: quy định này nhằm đảm bảo sự đồng bộ dữ liệu giữa hệ thống mạng đấu thầu quốc gia và hệ thống của kho bạc nhà nước để phục vụ công tác kiểm soát chi và giải ngân vốn ngân sách. do đó, dù gói thầu mua sắm trực tuyến dưới 500 triệu đồng được thực hiện trên hệ thống, nhưng điều kiện quyết định việc bắt buộc ký hợp đồng điện tử hay không phụ thuộc vào nguồn thanh toán có qua kho bạc nhà nước hay không. phạm văn bình theo dõi ủng hộ tác giả"
    },
    {
        "num": "354",
        "question": "Câu 354: Nhận định nào sau đây là không phù hợp đối với gói thầu mua sắm hàng hoá áp dụng chào giá trực tuyến theo quy trình rút gọn?",
        "options": {
            "A": "A: Chủ đầu tư được nêu yêu cầu cụ thể về xuất xứ, ký mã hiệu, nhãn hiệu, hãng sản xuất, thông số kỹ thuật của hàng hóa và các yêu cầu khác (nếu có) như: lắp đặt, đào tạo, bảo hành...",
            "B": "B: Chủ đầu tư cần nghiên cứu để đưa ra khoảng thời gian phù hợp giữa ngày giao hàng sớm nhất và ngày giao hàng muộn nhất",
            "C": "C: Nhà thầu sẽ không đề xuất ngày giao hàng cụ thể mà chỉ cam kết tuân thủ theo yêu cầu của chủ đầu tư tại E-TBMT",
            "D": "D: Trong quá trình chào giá, mức giá do các nhà thầu chào và tên nhà thầu được công khai trên Hệ thống mạng đấu thầu quốc gia Đáp án: D Lý giải: Căn cứ vào Khoản 1 Điều 100 Nghị định 214/2025/NĐ-CP quy định về nguyên tắc chào giá trực tuyến: • Trong quá trình chào giá, Hệ thống mạng đấu thầu quốc gia tự động công khai mức giá và các yếu tố khác ngoài giá (nếu có), trừ tên nhà thầu. • Việc ẩn tên nhà thầu nhằm đảm bảo tính khách quan và hạn chế thông thầu trong thời gian thực hiện chào giá. Phân tích các phương án khác: • A đúng: Đối với chào giá trực tuyến rút gọn, Chủ đầu tư được phép nêu yêu cầu cụ thể về xuất xứ, ký mã hiệu, nhãn hiệu, hãng sản xuất. • B và C đúng: Do quy trình rút gọn yêu cầu kỹ thuật và thương mại đã được xác định cứng (cụ thể nhãn hiệu, thời gian), nhà thầu tham gia chỉ cần cam kết đáp ứng theo yêu cầu trong thông báo mời thầu."
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 354: nhận định nào sau đây là không phù hợp đối với gói thầu mua sắm hàng hoá áp dụng chào giá trực tuyến theo quy trình rút gọn? a: chủ đầu tư được nêu yêu cầu cụ thể về xuất xứ, ký mã hiệu, nhãn hiệu, hãng sản xuất, thông số kỹ thuật của hàng hóa và các yêu cầu khác (nếu có) như: lắp đặt, đào tạo, bảo hành... b: chủ đầu tư cần nghiên cứu để đưa ra khoảng thời gian phù hợp giữa ngày giao hàng sớm nhất và ngày giao hàng muộn nhất c: nhà thầu sẽ không đề xuất ngày giao hàng cụ thể mà chỉ cam kết tuân thủ theo yêu cầu của chủ đầu tư tại e-tbmt d: trong quá trình chào giá, mức giá do các nhà thầu chào và tên nhà thầu được công khai trên hệ thống mạng đấu thầu quốc gia đáp án: d lý giải: căn cứ vào khoản 1 điều 100 nghị định 214/2025/nđ-cp quy định về nguyên tắc chào giá trực tuyến: • trong quá trình chào giá, hệ thống mạng đấu thầu quốc gia tự động công khai mức giá và các yếu tố khác ngoài giá (nếu có), trừ tên nhà thầu. • việc ẩn tên nhà thầu nhằm đảm bảo tính khách quan và hạn chế thông thầu trong thời gian thực hiện chào giá. phân tích các phương án khác: • a đúng: đối với chào giá trực tuyến rút gọn, chủ đầu tư được phép nêu yêu cầu cụ thể về xuất xứ, ký mã hiệu, nhãn hiệu, hãng sản xuất. • b và c đúng: do quy trình rút gọn yêu cầu kỹ thuật và thương mại đã được xác định cứng (cụ thể nhãn hiệu, thời gian), nhà thầu tham gia chỉ cần cam kết đáp ứng theo yêu cầu trong thông báo mời thầu."
    },
    {
        "num": "355",
        "question": "Câu 355: Đối với gói thầu áp dụng theo phương thức một giai đoạn một túi hồ sơ, căn cứ vào E-HSDT của các nhà thầu đã nộp trên Hệ thống và phương pháp đánh giá E-HSDT quy định trong E-HSMT, tổ chuyên gia được chọn quy trình 02 để đánh giá E-HSDT trong trường hợp nào sau đây?",
        "options": {
            "A": "A: Gói thầu mua sắm hàng hóa, dịch vụ phi tư vấn, máy đặt, máy mượn theo phương thức một giai đoạn một túi hồ sơ, sử dụng phương pháp “giá thấp nhất” và các nhà thầu, E-HSDT đều không có bất kỳ ưu đãi nào",
            "B": "B: Gói thầu mua sắm hàng hóa, dịch vụ tư vấn theo phương thức một giai đoạn một túi hồ sơ, sử dụng phương pháp “giá thấp nhất” và các nhà thầu, E-HSDT đều không có bất kỳ ưu đãi nào",
            "C": "C: Gói thầu xây lắp theo phương thức một giai đoạn một túi hồ sơ, sử dụng phương pháp “giá thấp nhất”",
            "D": "D: Cả 3 phương án đều sai Đáp án: A • Giải thích: Quy trình 02 (đánh giá cuốn chiếu từ nhà thầu thấp nhất) chỉ áp dụng cho các gói thầu đơn giản: Hàng hóa/Phi tư vấn, 1 giai đoạn 1 túi hồ sơ, Giá thấp nhất và KHÔNG có ưu đãi (vì nếu có ưu đãi thì giá thấp nhất chưa chắc đã là giá đánh giá thấp nhất). Căn cứ vào quy định về quy trình đánh giá E-HSDT (cụ thể tại các Mẫu E-HSMT và hướng dẫn thi hành): 1. Đối tượng áp dụng: Quy trình 02 (thường gọi là quy trình đánh giá ngược: Xếp hạng giá trước -> Đánh giá sau) chỉ áp dụng cho các gói thầu Mua sắm hàng hóa và Dịch vụ phi tư vấn (bao gồm cả máy đặt, máy mượn),. 2. Điều kiện tiên quyết: ◦ Phải áp dụng phương pháp \"Giá thấp nhất\" (để giá là yếu tố duy nhất xếp hạng sơ bộ). ◦ Các nhà thầu/E-HSDT không có bất kỳ ưu đãi nào. Nếu có ưu đãi, Hệ thống không thể tự động xếp hạng chính xác theo giá thấp nhất ngay lập tức mà cần tính toán thủ công, do đó không áp dụng được Quy trình 02,. Phân tích các phương án sai: • B sai: Vì bao gồm gói thầu Dịch vụ tư vấn. Tư vấn thường chú trọng kỹ thuật và quy trình đánh giá khác biệt. • C sai: Vì bao gồm gói thầu Xây lắp. Gói thầu xây lắp thường phức tạp và cần đánh giá kỹ thuật/năng lực trước (Quy trình 01) Phạm Văn Bình Theo dõi Ủng hộ tác giả"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 355: đối với gói thầu áp dụng theo phương thức một giai đoạn một túi hồ sơ, căn cứ vào e-hsdt của các nhà thầu đã nộp trên hệ thống và phương pháp đánh giá e-hsdt quy định trong e-hsmt, tổ chuyên gia được chọn quy trình 02 để đánh giá e-hsdt trong trường hợp nào sau đây? a: gói thầu mua sắm hàng hóa, dịch vụ phi tư vấn, máy đặt, máy mượn theo phương thức một giai đoạn một túi hồ sơ, sử dụng phương pháp “giá thấp nhất” và các nhà thầu, e-hsdt đều không có bất kỳ ưu đãi nào b: gói thầu mua sắm hàng hóa, dịch vụ tư vấn theo phương thức một giai đoạn một túi hồ sơ, sử dụng phương pháp “giá thấp nhất” và các nhà thầu, e-hsdt đều không có bất kỳ ưu đãi nào c: gói thầu xây lắp theo phương thức một giai đoạn một túi hồ sơ, sử dụng phương pháp “giá thấp nhất” d: cả 3 phương án đều sai đáp án: a • giải thích: quy trình 02 (đánh giá cuốn chiếu từ nhà thầu thấp nhất) chỉ áp dụng cho các gói thầu đơn giản: hàng hóa/phi tư vấn, 1 giai đoạn 1 túi hồ sơ, giá thấp nhất và không có ưu đãi (vì nếu có ưu đãi thì giá thấp nhất chưa chắc đã là giá đánh giá thấp nhất). căn cứ vào quy định về quy trình đánh giá e-hsdt (cụ thể tại các mẫu e-hsmt và hướng dẫn thi hành): 1. đối tượng áp dụng: quy trình 02 (thường gọi là quy trình đánh giá ngược: xếp hạng giá trước -> đánh giá sau) chỉ áp dụng cho các gói thầu mua sắm hàng hóa và dịch vụ phi tư vấn (bao gồm cả máy đặt, máy mượn),. 2. điều kiện tiên quyết: ◦ phải áp dụng phương pháp \"giá thấp nhất\" (để giá là yếu tố duy nhất xếp hạng sơ bộ). ◦ các nhà thầu/e-hsdt không có bất kỳ ưu đãi nào. nếu có ưu đãi, hệ thống không thể tự động xếp hạng chính xác theo giá thấp nhất ngay lập tức mà cần tính toán thủ công, do đó không áp dụng được quy trình 02,. phân tích các phương án sai: • b sai: vì bao gồm gói thầu dịch vụ tư vấn. tư vấn thường chú trọng kỹ thuật và quy trình đánh giá khác biệt. • c sai: vì bao gồm gói thầu xây lắp. gói thầu xây lắp thường phức tạp và cần đánh giá kỹ thuật/năng lực trước (quy trình 01) phạm văn bình theo dõi ủng hộ tác giả"
    },
    {
        "num": "356",
        "question": "Câu 356: Khi xây dựng hồ sơ yêu cầu đối với hình thức chỉ định thầu, chủ đầu tư quy định nhà thầu chuẩn bị 01 bản gốc và tối đa bao nhiêu bản chụp hồ sơ đề xuất?",
        "options": {
            "A": "A: 01 bản chụp",
            "B": "B: 02 bản chụp",
            "C": "C: 03 bản chụp",
            "D": "D: 04 bản chụp Đáp án: C. 03 bản chụp Lý giải: Căn cứ vào Mục 10 (Quy cách của HSĐX và chữ ký trong HSĐX) thuộc Chương I - Chỉ dẫn nhà thầu trong Mẫu số 1B (Hồ sơ yêu cầu gói thầu mua sắm hàng hóa) ban hành kèm theo Thông tư số 80/2025/TT-BTC: • Tại hướng dẫn điền trong ngoặc vuông [...] của mẫu quy định: \"Nhà thầu phải chuẩn bị một bản gốc và ___ bản chụp HSĐX [Ghi số lượng yêu cầu nhưng không quá 03 bản]...\". • Như vậy, theo quy định mới nhất tại Thông tư 80/2025/TT- BTC, khi xây dựng hồ sơ yêu cầu cho hình thức chỉ định thầu, Chủ đầu tư được yêu cầu nhà thầu nộp tối đa 03 bản chụp (thay vì 02 bản như các quy định/thói quen cũ hoặc ở một số tài liệu khác)."
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 356: khi xây dựng hồ sơ yêu cầu đối với hình thức chỉ định thầu, chủ đầu tư quy định nhà thầu chuẩn bị 01 bản gốc và tối đa bao nhiêu bản chụp hồ sơ đề xuất? a: 01 bản chụp b: 02 bản chụp c: 03 bản chụp d: 04 bản chụp đáp án: c. 03 bản chụp lý giải: căn cứ vào mục 10 (quy cách của hsđx và chữ ký trong hsđx) thuộc chương i - chỉ dẫn nhà thầu trong mẫu số 1b (hồ sơ yêu cầu gói thầu mua sắm hàng hóa) ban hành kèm theo thông tư số 80/2025/tt-btc: • tại hướng dẫn điền trong ngoặc vuông [...] của mẫu quy định: \"nhà thầu phải chuẩn bị một bản gốc và ___ bản chụp hsđx [ghi số lượng yêu cầu nhưng không quá 03 bản]...\". • như vậy, theo quy định mới nhất tại thông tư 80/2025/tt- btc, khi xây dựng hồ sơ yêu cầu cho hình thức chỉ định thầu, chủ đầu tư được yêu cầu nhà thầu nộp tối đa 03 bản chụp (thay vì 02 bản như các quy định/thói quen cũ hoặc ở một số tài liệu khác)."
    },
    {
        "num": "357",
        "question": "Câu 357: Trong chào giá trực tuyến theo quy trình rút gọn gói thầu hàng hóa, phát biểu nào sau đây không đúng?",
        "options": {
            "A": "A: Đối với lần chào giá đầu tiên nhà thầu nhập các trọng số là đơn giá của hàng hóa nhà thầu dự kiến xác định sẽ chào",
            "B": "B: Nhà thầu không được thay đổi trọng số của từng hạng mục hàng hóa trong quá trình chào giá",
            "C": "C: Nhà thầu cần nghiên cứu công thức tính thành tiền và đơn giá dự thầu từ các trọng số để đề xuất các trọng số cho phù hợp",
            "D": "D: Nhà thầu phải điền các trọng số về đơn giá (N1, N2,...) của từng hạng mục Đáp án: B Giải thích: Trong chào giá trực tuyến, nhà thầu nhập đơn giá (trọng số) lần đầu. Các lần sau chỉ chào giảm tổng giá, hệ thống tự động giảm đơn giá các hạng mục theo tỷ lệ tương ứng. Nhà thầu KHÔNG được thay đổi tỷ lệ/trọng số này giữa chừng để đảm bảo kết cấu giá dự thầu không bị xáo trộn."
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 357: trong chào giá trực tuyến theo quy trình rút gọn gói thầu hàng hóa, phát biểu nào sau đây không đúng? a: đối với lần chào giá đầu tiên nhà thầu nhập các trọng số là đơn giá của hàng hóa nhà thầu dự kiến xác định sẽ chào b: nhà thầu không được thay đổi trọng số của từng hạng mục hàng hóa trong quá trình chào giá c: nhà thầu cần nghiên cứu công thức tính thành tiền và đơn giá dự thầu từ các trọng số để đề xuất các trọng số cho phù hợp d: nhà thầu phải điền các trọng số về đơn giá (n1, n2,...) của từng hạng mục đáp án: b giải thích: trong chào giá trực tuyến, nhà thầu nhập đơn giá (trọng số) lần đầu. các lần sau chỉ chào giảm tổng giá, hệ thống tự động giảm đơn giá các hạng mục theo tỷ lệ tương ứng. nhà thầu không được thay đổi tỷ lệ/trọng số này giữa chừng để đảm bảo kết cấu giá dự thầu không bị xáo trộn."
    },
    {
        "num": "358",
        "question": "Câu 358: Trong chào giá trực tuyến theo quy trình rút gọn, khi nhập trọng số trong lần chào giá đầu tiên, nhà thầu cần làm gì?",
        "options": {
            "A": "A: Nhập ngẫu nhiên các giá trị trọng số",
            "B": "B: Nhập trọng số bằng giá trị khối lượng từng hạng mục",
            "C": "C: Nhập trọng số là đơn giá dự kiến chào cho từng hạng mục",
            "D": "D: Không cần nhập trọng số, hệ thống sẽ tự động tính Đáp án: C Lý giải: Trong quy trình chào giá trực tuyến (đặc biệt là quy trình rút gọn) trên Hệ thống mạng đấu thầu quốc gia: 1. Lần chào giá đầu tiên: Nhà thầu bắt buộc phải nhập đơn giá cụ thể cho từng hạng mục hàng hóa. Hệ thống sẽ sử dụng các đơn giá này để xác định tỷ trọng (trọng số) về giá trị của từng hạng mục so với tổng giá gói thầu. 2. Các lần chào giá tiếp theo: Nhà thầu thường chỉ cần nhập tổng giá gói thầu (giảm giá). Hệ thống sẽ căn cứ vào trọng số cố định (được xác lập từ đơn giá nhập ở lần đầu tiên) để tự động phân bổ và tính toán lại đơn giá cho từng hạng mục, đảm bảo cơ cấu giá không bị thay đổi méo mó,. Do đó, hành động \"nhập trọng số\" ở đây được hiểu là việc nhập đơn giá dự kiến để thiết lập tỷ lệ cho hệ thống tính toán."
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 358: trong chào giá trực tuyến theo quy trình rút gọn, khi nhập trọng số trong lần chào giá đầu tiên, nhà thầu cần làm gì? a: nhập ngẫu nhiên các giá trị trọng số b: nhập trọng số bằng giá trị khối lượng từng hạng mục c: nhập trọng số là đơn giá dự kiến chào cho từng hạng mục d: không cần nhập trọng số, hệ thống sẽ tự động tính đáp án: c lý giải: trong quy trình chào giá trực tuyến (đặc biệt là quy trình rút gọn) trên hệ thống mạng đấu thầu quốc gia: 1. lần chào giá đầu tiên: nhà thầu bắt buộc phải nhập đơn giá cụ thể cho từng hạng mục hàng hóa. hệ thống sẽ sử dụng các đơn giá này để xác định tỷ trọng (trọng số) về giá trị của từng hạng mục so với tổng giá gói thầu. 2. các lần chào giá tiếp theo: nhà thầu thường chỉ cần nhập tổng giá gói thầu (giảm giá). hệ thống sẽ căn cứ vào trọng số cố định (được xác lập từ đơn giá nhập ở lần đầu tiên) để tự động phân bổ và tính toán lại đơn giá cho từng hạng mục, đảm bảo cơ cấu giá không bị thay đổi méo mó,. do đó, hành động \"nhập trọng số\" ở đây được hiểu là việc nhập đơn giá dự kiến để thiết lập tỷ lệ cho hệ thống tính toán."
    },
    {
        "num": "359",
        "question": "Câu 359: Khi đánh giá E-HSDT đối với gói thầu mua sắm hàng hóa, trường hợp có sự sai khác giữa thông tin kê khai về ký mã hiệu, nhãn hiệu, xuất xứ, hãng sản xuất trong bảng đề xuất về hàng hóa của nhà thầu (Mẫu số 10B chương IV) so với tài liệu đính kèm thì Tổ chuyên gia đánh giá như thế nào?",
        "options": {
            "A": "A: Đánh giá theo thông tin trong tài liệu đính kèm trong trường hợp sau khi làm rõ E-HSDT thông tin trong tài liệu đính kèm là chính xác",
            "B": "B: Đánh giá theo thông tin trong Mẫu số 10B nhà thầu kê khai, trừ trường hợp ký mã hiệu (nếu có), nhãn hiệu, hãng sản xuất kê khai tại Mẫu số 10B không tồn tại trên thị trường.",
            "C": "C: Loại nhà thầu E-HSDT của nhà thầu do có sự sai khác giữa thông tin kê khai và tài liệu đính kèm.",
            "D": "D: Phương án A và B đều đúng Đáp án: B Lý giải: Căn cứ vào quy định tại Mục 15.8 Chương I (Chỉ dẫn nhà thầu) của các Mẫu E-HSMT gói thầu mua sắm hàng hóa (Mẫu số 4A và 4B ban hành kèm theo Thông tư quy định): • Khi có sự sai khác giữa thông tin kê khai trong Mẫu số 10B (Webform nhập liệu trên Hệ thống) so với tài liệu đính kèm Phạm Văn Bình Theo dõi Ủng hộ tác giả thì thông tin trong Mẫu số 10B là cơ sở để xem xét, đánh giá,. • Ngoại lệ duy nhất không căn cứ vào Mẫu 10B là trường hợp ký mã hiệu, nhãn hiệu, hãng sản xuất mà nhà thầu kê khai tại Mẫu này không tồn tại trên thị trường,."
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 359: khi đánh giá e-hsdt đối với gói thầu mua sắm hàng hóa, trường hợp có sự sai khác giữa thông tin kê khai về ký mã hiệu, nhãn hiệu, xuất xứ, hãng sản xuất trong bảng đề xuất về hàng hóa của nhà thầu (mẫu số 10b chương iv) so với tài liệu đính kèm thì tổ chuyên gia đánh giá như thế nào? a: đánh giá theo thông tin trong tài liệu đính kèm trong trường hợp sau khi làm rõ e-hsdt thông tin trong tài liệu đính kèm là chính xác b: đánh giá theo thông tin trong mẫu số 10b nhà thầu kê khai, trừ trường hợp ký mã hiệu (nếu có), nhãn hiệu, hãng sản xuất kê khai tại mẫu số 10b không tồn tại trên thị trường. c: loại nhà thầu e-hsdt của nhà thầu do có sự sai khác giữa thông tin kê khai và tài liệu đính kèm. d: phương án a và b đều đúng đáp án: b lý giải: căn cứ vào quy định tại mục 15.8 chương i (chỉ dẫn nhà thầu) của các mẫu e-hsmt gói thầu mua sắm hàng hóa (mẫu số 4a và 4b ban hành kèm theo thông tư quy định): • khi có sự sai khác giữa thông tin kê khai trong mẫu số 10b (webform nhập liệu trên hệ thống) so với tài liệu đính kèm phạm văn bình theo dõi ủng hộ tác giả thì thông tin trong mẫu số 10b là cơ sở để xem xét, đánh giá,. • ngoại lệ duy nhất không căn cứ vào mẫu 10b là trường hợp ký mã hiệu, nhãn hiệu, hãng sản xuất mà nhà thầu kê khai tại mẫu này không tồn tại trên thị trường,."
    },
    {
        "num": "360",
        "question": "Câu 360: Đối với đấu thầu qua mạng, khi tham dự gói thầu mua sắm hàng hóa, trong bảng đề xuất về hàng hóa (Mẫu số 10B chương IV), nhà thầu A chào “theo catalog đính kèm” thay vì kê khai thông tin theo Mẫu số 10B. Tổ chuyên gia đánh giá nội dung này trong E-HSDT của nhà thầu như thế nào là phù hợp?",
        "options": {
            "A": "A: Tổ chuyên gia đánh giá nội dung này theo Catalog nhà thầu A đính kèm. Nội dung này được tiếp tục đánh giá khi Catalog không tham chiếu đến nhiều hơn 01 ký mã hiệu, nhãn hiệu, hãng sản xuất...cho một loại hàng hóa",
            "B": "B: Báo cáo chủ đầu tư yêu cầu nhà thầu A làm rõ nội dung này nếu Catalog tham chiếu đến nhiều hơn 01 ký mã hiệu, nhãn hiệu, hãng sản xuất...cho một loại hàng hóa để làm cơ sở đánh giá",
            "C": "C: E-HSDT của nhà thầu A không được xem xét, đánh giá",
            "D": "D: Phương án A và B đều đúng Đáp án: C Lý giải: Căn cứ vào Ghi chú tại Mẫu số 10B (Đề xuất về hàng hóa của nhà thầu) trong các Mẫu E-HSMT mua sắm hàng hóa (Mẫu 4A và 4B ban hành kèm theo Thông tư 06/2024/TT- BKHĐT, nay là các quy định tương ứng được tích hợp trong Thông tư mới): • Nhà thầu bắt buộc phải tự điền và đề xuất cụ thể các thông tin về: Ký mã hiệu, Nhãn hiệu, Xuất xứ, Hãng sản xuất tại các cột tương ứng trên Webform Mẫu số 10B,. • Quy định nêu rõ ví dụ: Nếu nhà thầu kê khai trong Mẫu này các nội dung như \"theo đề xuất kỹ thuật\", \"theo E-HSDT\", \"theo tài liệu đính kèm\"... (tương tự như \"theo catalog đính kèm\") thì E-HSDT của nhà thầu sẽ không được xem xét, đánh giá,. Quy định này nhằm đảm bảo tính minh bạch và thống nhất dữ liệu để Hệ thống có thể hỗ trợ đánh giá, tránh việc nhà thầu chào thầu không rõ ràng hoặc thay đổi đề xuất sau thời điểm đóng thầu."
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 360: đối với đấu thầu qua mạng, khi tham dự gói thầu mua sắm hàng hóa, trong bảng đề xuất về hàng hóa (mẫu số 10b chương iv), nhà thầu a chào “theo catalog đính kèm” thay vì kê khai thông tin theo mẫu số 10b. tổ chuyên gia đánh giá nội dung này trong e-hsdt của nhà thầu như thế nào là phù hợp? a: tổ chuyên gia đánh giá nội dung này theo catalog nhà thầu a đính kèm. nội dung này được tiếp tục đánh giá khi catalog không tham chiếu đến nhiều hơn 01 ký mã hiệu, nhãn hiệu, hãng sản xuất...cho một loại hàng hóa b: báo cáo chủ đầu tư yêu cầu nhà thầu a làm rõ nội dung này nếu catalog tham chiếu đến nhiều hơn 01 ký mã hiệu, nhãn hiệu, hãng sản xuất...cho một loại hàng hóa để làm cơ sở đánh giá c: e-hsdt của nhà thầu a không được xem xét, đánh giá d: phương án a và b đều đúng đáp án: c lý giải: căn cứ vào ghi chú tại mẫu số 10b (đề xuất về hàng hóa của nhà thầu) trong các mẫu e-hsmt mua sắm hàng hóa (mẫu 4a và 4b ban hành kèm theo thông tư 06/2024/tt- bkhđt, nay là các quy định tương ứng được tích hợp trong thông tư mới): • nhà thầu bắt buộc phải tự điền và đề xuất cụ thể các thông tin về: ký mã hiệu, nhãn hiệu, xuất xứ, hãng sản xuất tại các cột tương ứng trên webform mẫu số 10b,. • quy định nêu rõ ví dụ: nếu nhà thầu kê khai trong mẫu này các nội dung như \"theo đề xuất kỹ thuật\", \"theo e-hsdt\", \"theo tài liệu đính kèm\"... (tương tự như \"theo catalog đính kèm\") thì e-hsdt của nhà thầu sẽ không được xem xét, đánh giá,. quy định này nhằm đảm bảo tính minh bạch và thống nhất dữ liệu để hệ thống có thể hỗ trợ đánh giá, tránh việc nhà thầu chào thầu không rõ ràng hoặc thay đổi đề xuất sau thời điểm đóng thầu."
    },
    {
        "num": "361",
        "question": "Câu 361: Đối với đấu thầu qua mạng, khi tham dự gói thầu mua sắm hàng hóa, trong bảng đề xuất về hàng hóa (Mẫu số 10B chương IV), nhà thầu A chào \"không có\" đối với nội dung ký, mã hiệu. Tuy nhiên, trong quá trình đánh giá, Tổ chuyên gia phát hiện hãng sản xuất có ký, mã hiệu của hàng hóa này. Tổ chuyên gia đánh giá như thế nào trong tình huống này?",
        "options": {
            "A": "A: Báo cáo chủ đầu tư yêu cầu nhà thầu A làm rõ nội dung này trên Hệ thống",
            "B": "B: E-HSDT không được xem xét, đánh giá",
            "C": "C: Tiếp tục xem xét, đánh giá nếu tài liệu đính kèm của nhà thầu đầy đủ thông tin",
            "D": "D: Cả 3 phương án đều sai Đáp án: B Lý giải: Căn cứ vào Ghi chú tại Mẫu số 10B (Đề xuất về hàng hóa của nhà thầu) trong các Mẫu E-HSMT gói thầu mua sắm hàng hóa (Mẫu 4A và Mẫu 4B ban hành kèm theo Thông tư số 79/2025/TT-BTC): • Quy định nêu rõ: \"Trường hợp hàng hóa không có ký mã hiệu thì nhà thầu ghi “không có” vào cột số (3). Trường hợp hãng sản xuất có ký mã hiệu nhưng nhà thầu ghi “không có” thì E-HSDT của nhà thầu không được xem xét, đánh giá\",. Đây là quy định nhằm đảm bảo tính chính xác và minh bạch của hàng hóa dự thầu, tránh việc nhà thầu cố tình ẩn thông tin để thay đổi hàng hóa sau này."
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 361: đối với đấu thầu qua mạng, khi tham dự gói thầu mua sắm hàng hóa, trong bảng đề xuất về hàng hóa (mẫu số 10b chương iv), nhà thầu a chào \"không có\" đối với nội dung ký, mã hiệu. tuy nhiên, trong quá trình đánh giá, tổ chuyên gia phát hiện hãng sản xuất có ký, mã hiệu của hàng hóa này. tổ chuyên gia đánh giá như thế nào trong tình huống này? a: báo cáo chủ đầu tư yêu cầu nhà thầu a làm rõ nội dung này trên hệ thống b: e-hsdt không được xem xét, đánh giá c: tiếp tục xem xét, đánh giá nếu tài liệu đính kèm của nhà thầu đầy đủ thông tin d: cả 3 phương án đều sai đáp án: b lý giải: căn cứ vào ghi chú tại mẫu số 10b (đề xuất về hàng hóa của nhà thầu) trong các mẫu e-hsmt gói thầu mua sắm hàng hóa (mẫu 4a và mẫu 4b ban hành kèm theo thông tư số 79/2025/tt-btc): • quy định nêu rõ: \"trường hợp hàng hóa không có ký mã hiệu thì nhà thầu ghi “không có” vào cột số (3). trường hợp hãng sản xuất có ký mã hiệu nhưng nhà thầu ghi “không có” thì e-hsdt của nhà thầu không được xem xét, đánh giá\",. đây là quy định nhằm đảm bảo tính chính xác và minh bạch của hàng hóa dự thầu, tránh việc nhà thầu cố tình ẩn thông tin để thay đổi hàng hóa sau này."
    },
    {
        "num": "362",
        "question": "Câu 362: Trường hợp gói thầu đủ điều kiện áp dụng hình thức chỉ định thầu theo quy định tại khoản 1 Điều 78 của Nghị định số 214/2025/NĐ-CP nhưng chủ đầu tư quyết định áp dụng hình thức đấu thầu rộng rãi để lựa chọn nhà thầu thì thời gian chuẩn bị hồ sơ dự thầu là?",
        "options": {
            "A": "A: Tối thiểu là 18 ngày kể từ ngày đầu tiên hồ sơ mời thầu được phát hành đến ngày có thời điểm đóng thầu",
            "B": "B: Tối thiểu là 09 ngày làm việc kể từ ngày đầu tiên hồ sơ mời thầu được phát hành đến ngày có thời điểm đóng thầu",
            "C": "C: Tối thiểu là 09 ngày kể từ ngày đầu tiên hồ sơ mời thầu được phát hành đến ngày có thời điểm đóng thầu Đáp án: C Lý giải: Căn cứ vào điểm a khoản 2 Điều 28 Nghị định 214/2025/NĐ-CP (và điểm d khoản 1 Điều 45 Luật Đấu thầu số 22/2023/QH15): Phạm Văn Bình Theo dõi Ủng hộ tác giả",
            "D": "D: Tối thiểu là 18 ngày làm việc kể từ ngày đầu tiên hồ sơ mời thầu được phát hành đến ngày có thời điểm đóng thầu • Thông thường, thời gian chuẩn bị hồ sơ dự thầu tối thiểu là 18 ngày đối với đấu thầu trong nước. • Tuy nhiên, đối với trường hợp gói thầu đủ điều kiện áp dụng hình thức chỉ định thầu (theo quy định tại khoản 1 Điều 78 Nghị định này) nhưng chủ đầu tư lại quyết định áp dụng hình thức đấu thầu rộng rãi, pháp luật cho phép rút ngắn thời gian chuẩn bị hồ sơ dự thầu xuống tối thiểu là 09 ngày kể từ ngày đầu tiên hồ sơ mời thầu được phát hành đến ngày có thời điểm đóng thầu,. Quy định này nhằm khuyến khích chủ đầu tư tổ chức đấu thầu rộng rãi để tăng tính cạnh tranh thay vì chỉ định thầu, đồng thời vẫn bảo đảm tiến độ nhanh chóng cho các gói thầu vốn dĩ có tính chất cấp bách hoặc đặc thù."
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 362: trường hợp gói thầu đủ điều kiện áp dụng hình thức chỉ định thầu theo quy định tại khoản 1 điều 78 của nghị định số 214/2025/nđ-cp nhưng chủ đầu tư quyết định áp dụng hình thức đấu thầu rộng rãi để lựa chọn nhà thầu thì thời gian chuẩn bị hồ sơ dự thầu là? a: tối thiểu là 18 ngày kể từ ngày đầu tiên hồ sơ mời thầu được phát hành đến ngày có thời điểm đóng thầu b: tối thiểu là 09 ngày làm việc kể từ ngày đầu tiên hồ sơ mời thầu được phát hành đến ngày có thời điểm đóng thầu c: tối thiểu là 09 ngày kể từ ngày đầu tiên hồ sơ mời thầu được phát hành đến ngày có thời điểm đóng thầu đáp án: c lý giải: căn cứ vào điểm a khoản 2 điều 28 nghị định 214/2025/nđ-cp (và điểm d khoản 1 điều 45 luật đấu thầu số 22/2023/qh15): phạm văn bình theo dõi ủng hộ tác giả d: tối thiểu là 18 ngày làm việc kể từ ngày đầu tiên hồ sơ mời thầu được phát hành đến ngày có thời điểm đóng thầu • thông thường, thời gian chuẩn bị hồ sơ dự thầu tối thiểu là 18 ngày đối với đấu thầu trong nước. • tuy nhiên, đối với trường hợp gói thầu đủ điều kiện áp dụng hình thức chỉ định thầu (theo quy định tại khoản 1 điều 78 nghị định này) nhưng chủ đầu tư lại quyết định áp dụng hình thức đấu thầu rộng rãi, pháp luật cho phép rút ngắn thời gian chuẩn bị hồ sơ dự thầu xuống tối thiểu là 09 ngày kể từ ngày đầu tiên hồ sơ mời thầu được phát hành đến ngày có thời điểm đóng thầu,. quy định này nhằm khuyến khích chủ đầu tư tổ chức đấu thầu rộng rãi để tăng tính cạnh tranh thay vì chỉ định thầu, đồng thời vẫn bảo đảm tiến độ nhanh chóng cho các gói thầu vốn dĩ có tính chất cấp bách hoặc đặc thù."
    },
    {
        "num": "363",
        "question": "Câu 363: Đối với đấu thầu không qua mạng, trường hợp nhà thầu có thư giảm giá, việc hiệu chỉnh sai lệch được thực hiện trên cơ sở nào?",
        "options": {
            "A": "A: Giá dự thầu của nhà thầu sau khi trừ đi giá trị giảm giá",
            "B": "B: Giá đề nghị trúng thầu",
            "C": "C: Giá gói thầu",
            "D": "D: Giá dự thầu của nhà thầu chưa trừ đi giá trị giảm giá Đáp án: D Lý giải: Căn cứ theo khoản 3 Điều 31 Nghị định 214/2025/NĐ-CP: • \"Trường hợp nhà thầu có thư giảm giá, việc sửa lỗi và hiệu chỉnh sai lệch được thực hiện trên cơ sở giá dự thầu chưa trừ đi giá trị giảm giá\". • Tỷ lệ phần trăm (%) của sai lệch thiếu cũng được xác định trên cơ sở so với giá dự thầu ghi trong đơn dự thầu (chưa trừ giảm giá)."
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 363: đối với đấu thầu không qua mạng, trường hợp nhà thầu có thư giảm giá, việc hiệu chỉnh sai lệch được thực hiện trên cơ sở nào? a: giá dự thầu của nhà thầu sau khi trừ đi giá trị giảm giá b: giá đề nghị trúng thầu c: giá gói thầu d: giá dự thầu của nhà thầu chưa trừ đi giá trị giảm giá đáp án: d lý giải: căn cứ theo khoản 3 điều 31 nghị định 214/2025/nđ-cp: • \"trường hợp nhà thầu có thư giảm giá, việc sửa lỗi và hiệu chỉnh sai lệch được thực hiện trên cơ sở giá dự thầu chưa trừ đi giá trị giảm giá\". • tỷ lệ phần trăm (%) của sai lệch thiếu cũng được xác định trên cơ sở so với giá dự thầu ghi trong đơn dự thầu (chưa trừ giảm giá)."
    },
    {
        "num": "364",
        "question": "Câu 364: Đối với gói thầu mua sắm hàng hóa tổ chức đấu thầu rộng rãi qua mạng, trường hợp nhà thầu là liên danh thì nhà thầu chứng minh khả năng thực hiện nghĩa vụ bảo hành như thế nào?",
        "options": {
            "A": "A: Từng thành viên liên danh phải cam kết có năng lực thực hiện nghĩa vụ bảo hành theo yêu cầu của E-HSMT và có hợp đồng nguyên tắc với đơn vị có đủ khả năng thực hiện nghĩa vụ bảo hành theo yêu cầu của E-HSMT",
            "B": "B: Từng thành viên liên danh phải cam kết có năng lực tự thực hiện nghĩa vụ bảo hành theo yêu cầu của E-HSMT hoặc có hợp đồng nguyên tắc với đơn vị có đủ khả năng thực hiện nghĩa vụ bảo hành theo yêu cầu của E-HSMT",
            "C": "C: Nhà thầu liên danh có cam kết có năng lực thực hiện nghĩa vụ bảo hành theo yêu cầu của E-HSMT và có hợp đồng nguyên tắc với đơn vị có đủ khả năng thực hiện nghĩa vụ bảo hành theo yêu cầu của E-HSMT",
            "D": "D: Nhà thầu liên danh có cam kết có năng lực tự thực hiện nghĩa vụ bảo hành theo yêu cầu của E-HSMT hoặc có hợp đồng nguyên tắc với đơn vị có đủ khả năng thực hiện nghĩa vụ bảo hành theo yêu cầu của E-HSMT Đáp án: D Lý giải: Căn cứ vào các Mẫu E-HSMT mua sắm hàng hóa (ví dụ: Bảng tiêu chuẩn đánh giá về năng lực và kinh nghiệm tại Mẫu số 4A và 4B ban hành kèm theo Thông tư quy định): 1. Đối tượng đánh giá: Đối với tiêu chí \"Khả năng bảo hành, bảo trì...\", yêu cầu áp dụng cho \"Tổng các thành viên liên danh\" (tức là tính cho cả Nhà thầu liên danh), chứ không bắt buộc \"Từng thành viên liên danh\" phải đáp ứng riêng lẻ,. 2. Cách thức chứng minh: Nhà thầu chứng minh bằng một trong các cách sau (nghĩa là HOẶC, không phải VÀ): ◦ Cam kết có năng lực tự thực hiện. ◦ Hoặc ký hợp đồng nguyên tắc với đơn vị có đủ khả năng thực hiện,. Do đó, phương án D (Nhà thầu liên danh... hoặc...) là chính xác nhất."
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 364: đối với gói thầu mua sắm hàng hóa tổ chức đấu thầu rộng rãi qua mạng, trường hợp nhà thầu là liên danh thì nhà thầu chứng minh khả năng thực hiện nghĩa vụ bảo hành như thế nào? a: từng thành viên liên danh phải cam kết có năng lực thực hiện nghĩa vụ bảo hành theo yêu cầu của e-hsmt và có hợp đồng nguyên tắc với đơn vị có đủ khả năng thực hiện nghĩa vụ bảo hành theo yêu cầu của e-hsmt b: từng thành viên liên danh phải cam kết có năng lực tự thực hiện nghĩa vụ bảo hành theo yêu cầu của e-hsmt hoặc có hợp đồng nguyên tắc với đơn vị có đủ khả năng thực hiện nghĩa vụ bảo hành theo yêu cầu của e-hsmt c: nhà thầu liên danh có cam kết có năng lực thực hiện nghĩa vụ bảo hành theo yêu cầu của e-hsmt và có hợp đồng nguyên tắc với đơn vị có đủ khả năng thực hiện nghĩa vụ bảo hành theo yêu cầu của e-hsmt d: nhà thầu liên danh có cam kết có năng lực tự thực hiện nghĩa vụ bảo hành theo yêu cầu của e-hsmt hoặc có hợp đồng nguyên tắc với đơn vị có đủ khả năng thực hiện nghĩa vụ bảo hành theo yêu cầu của e-hsmt đáp án: d lý giải: căn cứ vào các mẫu e-hsmt mua sắm hàng hóa (ví dụ: bảng tiêu chuẩn đánh giá về năng lực và kinh nghiệm tại mẫu số 4a và 4b ban hành kèm theo thông tư quy định): 1. đối tượng đánh giá: đối với tiêu chí \"khả năng bảo hành, bảo trì...\", yêu cầu áp dụng cho \"tổng các thành viên liên danh\" (tức là tính cho cả nhà thầu liên danh), chứ không bắt buộc \"từng thành viên liên danh\" phải đáp ứng riêng lẻ,. 2. cách thức chứng minh: nhà thầu chứng minh bằng một trong các cách sau (nghĩa là hoặc, không phải và): ◦ cam kết có năng lực tự thực hiện. ◦ hoặc ký hợp đồng nguyên tắc với đơn vị có đủ khả năng thực hiện,. do đó, phương án d (nhà thầu liên danh... hoặc...) là chính xác nhất."
    },
    {
        "num": "365",
        "question": "Câu 365: Nội dung nào là không phù hợp quy định đối với yêu cầu về nhân sự chủ chốt của gói thầu mua sắm hàng hóa?",
        "options": {
            "A": "A: Không được yêu cầu về huy động nhân sự chủ chốt đối với phần công việc cung cấp hàng hóa",
            "B": "B: Chỉ được yêu cầu về huy động nhân sự chủ chốt đối với các dịch vụ liên quan có yếu tố đặc thù, phức tạp cần thiết phải có nhân sự có hiểu biết, nhiều kinh nghiệm đảm nhận Đáp án: C Giải thích: Đối với mua sắm hàng hóa thông thường, KHÔNG được yêu cầu nhân sự chủ chốt (vì mua cái máy về dùng thì không cần biết ai lái xe chở đến). Chỉ được yêu cầu nhân sự đối với dịch vụ đi kèm phức tạp (lắp đặt, đào tạo). Do Phạm Văn Bình Theo dõi Ủng hộ tác giả",
            "C": "C: Được yêu cầu về huy động nhân sự chủ chốt đối với phần công việc cung cấp hàng hóa mà hàng hóa đó có tính đặc thù cần sự khẳng định của nhà sản xuất, nhà cung cấp để đảm bảo tính khả thi trong việc cung cấp hàng hóa",
            "D": "D: Không được nêu yêu cầu huy động về nhân sự chủ chốt đối với hàng hóa thông dụng, sẵn có trên thị trường, không đòi hỏi nhân sự thực hiện các dịch vụ liên quan phải có trình độ cao đó, ý C cho phép yêu cầu nhân sự cho phần \"cung cấp hàng hóa\" là sai quy định. Căn cứ vào Mục 2.2 Chương III (Tiêu chuẩn đánh giá về năng lực và kinh nghiệm) của các Mẫu E-HSMT mua sắm hàng hóa (Mẫu số 4A và 4B): 1. Quy định cấm: E-HSMT không được yêu cầu về huy động nhân sự chủ chốt đối với phần công việc cung cấp hàng hóa,. 2. Phạm vi cho phép: Chỉ được yêu cầu về nhân sự chủ chốt đối với các dịch vụ liên quan (như lắp đặt, đào tạo, chuyển giao công nghệ...) có yếu tố đặc thù, phức tạp cần thiết phải có nhân sự có hiểu biết, nhiều kinh nghiệm đảm nhận,. Do đó, nhận định C cho rằng \"Được yêu cầu... đối với phần công việc cung cấp hàng hóa\" là không phù hợp với quy định hiện hành. Việc cần sự khẳng định của nhà sản xuất để đảm bảo tính khả thi thường liên quan đến yêu cầu về \"Giấy phép bán hàng\" hoặc tài liệu chứng minh khả năng cung cấp, chứ không phải yêu cầu về nhân sự chủ chốt của nhà thầu."
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 365: nội dung nào là không phù hợp quy định đối với yêu cầu về nhân sự chủ chốt của gói thầu mua sắm hàng hóa? a: không được yêu cầu về huy động nhân sự chủ chốt đối với phần công việc cung cấp hàng hóa b: chỉ được yêu cầu về huy động nhân sự chủ chốt đối với các dịch vụ liên quan có yếu tố đặc thù, phức tạp cần thiết phải có nhân sự có hiểu biết, nhiều kinh nghiệm đảm nhận đáp án: c giải thích: đối với mua sắm hàng hóa thông thường, không được yêu cầu nhân sự chủ chốt (vì mua cái máy về dùng thì không cần biết ai lái xe chở đến). chỉ được yêu cầu nhân sự đối với dịch vụ đi kèm phức tạp (lắp đặt, đào tạo). do phạm văn bình theo dõi ủng hộ tác giả c: được yêu cầu về huy động nhân sự chủ chốt đối với phần công việc cung cấp hàng hóa mà hàng hóa đó có tính đặc thù cần sự khẳng định của nhà sản xuất, nhà cung cấp để đảm bảo tính khả thi trong việc cung cấp hàng hóa d: không được nêu yêu cầu huy động về nhân sự chủ chốt đối với hàng hóa thông dụng, sẵn có trên thị trường, không đòi hỏi nhân sự thực hiện các dịch vụ liên quan phải có trình độ cao đó, ý c cho phép yêu cầu nhân sự cho phần \"cung cấp hàng hóa\" là sai quy định. căn cứ vào mục 2.2 chương iii (tiêu chuẩn đánh giá về năng lực và kinh nghiệm) của các mẫu e-hsmt mua sắm hàng hóa (mẫu số 4a và 4b): 1. quy định cấm: e-hsmt không được yêu cầu về huy động nhân sự chủ chốt đối với phần công việc cung cấp hàng hóa,. 2. phạm vi cho phép: chỉ được yêu cầu về nhân sự chủ chốt đối với các dịch vụ liên quan (như lắp đặt, đào tạo, chuyển giao công nghệ...) có yếu tố đặc thù, phức tạp cần thiết phải có nhân sự có hiểu biết, nhiều kinh nghiệm đảm nhận,. do đó, nhận định c cho rằng \"được yêu cầu... đối với phần công việc cung cấp hàng hóa\" là không phù hợp với quy định hiện hành. việc cần sự khẳng định của nhà sản xuất để đảm bảo tính khả thi thường liên quan đến yêu cầu về \"giấy phép bán hàng\" hoặc tài liệu chứng minh khả năng cung cấp, chứ không phải yêu cầu về nhân sự chủ chốt của nhà thầu."
    },
    {
        "num": "366",
        "question": "Câu 366: Quy định nào dưới đây không đúng về kế hoạch lựa chọn nhà thầu?",
        "options": {
            "A": "A: Kế hoạch lựa chọn nhà thầu được lập cho toàn bộ dự án, dự toán mua sắm. Trường hợp chưa đủ điều kiện lập kế hoạch lựa chọn nhà thầu cho toàn bộ dự án, dự toán mua sắm thì lập kế hoạch lựa chọn nhà thầu cho một hoặc một số gói thầu để thực hiện trước",
            "B": "B: Kế hoạch lựa chọn nhà thầu có thể được lập đồng thời với quá trình lập dự án, dự toán mua sắm hoặc trước khi có quyết định phê duyệt dự án đối với gói thầu cần thực hiện trước khi có quyết định phê duyệt dự án",
            "C": "C: Trường hợp gói thầu có thời gian thực hiện dài hơn 01 năm, giá gói thầu trong kế hoạch lựa chọn nhà thầu được ghi rõ theo chu kỳ 01 năm hoặc trên cơ sở toàn bộ thời gian thực hiện gói thầu",
            "D": "D: Kế hoạch lựa chọn nhà thầu phải ghi rõ số lượng gói thầu và nội dung của từng gói thầu Đáp án C Lý giải: Căn cứ theo khoản 2 Điều 37 Luật Đấu thầu số 22/2023/QH15 quy định về nguyên tắc lập kế hoạch lựa chọn nhà thầu: • \"Trường hợp gói thầu có thời gian thực hiện dài hơn 01 năm, kế hoạch lựa chọn nhà thầu phải nêu rõ thời gian thực hiện gói thầu, giá gói thầu trên cơ sở toàn bộ thời gian thực hiện gói thầu\". • Luật quy định bắt buộc giá gói thầu phải tính cho toàn bộ thời gian, không cho phép lựa chọn ghi theo chu kỳ 01 năm như phương án C nêu. Các phương án còn lại đều đúng theo quy định: • Phương án A đúng: Theo khoản 1 Điều 37 Luật Đấu thầu. • Phương án B đúng: Theo khoản 5 Điều 37 Luật Đấu thầu. • Phương án D đúng: Theo khoản 3 Điều 37 Luật Đấu thầu."
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 366: quy định nào dưới đây không đúng về kế hoạch lựa chọn nhà thầu? a: kế hoạch lựa chọn nhà thầu được lập cho toàn bộ dự án, dự toán mua sắm. trường hợp chưa đủ điều kiện lập kế hoạch lựa chọn nhà thầu cho toàn bộ dự án, dự toán mua sắm thì lập kế hoạch lựa chọn nhà thầu cho một hoặc một số gói thầu để thực hiện trước b: kế hoạch lựa chọn nhà thầu có thể được lập đồng thời với quá trình lập dự án, dự toán mua sắm hoặc trước khi có quyết định phê duyệt dự án đối với gói thầu cần thực hiện trước khi có quyết định phê duyệt dự án c: trường hợp gói thầu có thời gian thực hiện dài hơn 01 năm, giá gói thầu trong kế hoạch lựa chọn nhà thầu được ghi rõ theo chu kỳ 01 năm hoặc trên cơ sở toàn bộ thời gian thực hiện gói thầu d: kế hoạch lựa chọn nhà thầu phải ghi rõ số lượng gói thầu và nội dung của từng gói thầu đáp án c lý giải: căn cứ theo khoản 2 điều 37 luật đấu thầu số 22/2023/qh15 quy định về nguyên tắc lập kế hoạch lựa chọn nhà thầu: • \"trường hợp gói thầu có thời gian thực hiện dài hơn 01 năm, kế hoạch lựa chọn nhà thầu phải nêu rõ thời gian thực hiện gói thầu, giá gói thầu trên cơ sở toàn bộ thời gian thực hiện gói thầu\". • luật quy định bắt buộc giá gói thầu phải tính cho toàn bộ thời gian, không cho phép lựa chọn ghi theo chu kỳ 01 năm như phương án c nêu. các phương án còn lại đều đúng theo quy định: • phương án a đúng: theo khoản 1 điều 37 luật đấu thầu. • phương án b đúng: theo khoản 5 điều 37 luật đấu thầu. • phương án d đúng: theo khoản 3 điều 37 luật đấu thầu."
    },
    {
        "num": "367",
        "question": "Câu 367: Trường hợp Hệ thống chưa trích xuất tự động thông tin về nghĩa vụ nộp thuế của nhà thầu thì nhà thầu nộp tài liệu nào để chứng minh nghĩa vụ nộp thuế?",
        "options": {
            "A": "A: Phải bao gồm Tờ khai thuế (thông báo nộp tiền của cơ quan thuế đối với hộ kinh doanh) và giấy nộp tiền có xác nhận của cơ quan thuế được in từ Hệ thống thuế điện tử",
            "B": "B: Phải bao gồm Tờ khai thuế (thông báo nộp tiền của cơ quan thuế đối với hộ kinh doanh) và xác nhận của cơ quan thuế về việc thực hiện nghĩa vụ thuế",
            "C": "C: Phải bao gồm Tờ khai thuế (thông báo nộp tiền của cơ quan thuế đối với hộ kinh doanh), giấy nộp tiền có xác nhận của cơ quan thuế được in từ Hệ thống thuế điện tử và xác nhận của cơ quan thuế về việc thực hiện nghĩa vụ thuế.",
            "D": "D: Phương án A hoặc B đúng Đáp án D Lý giải: Căn cứ vào Ghi chú số (3) trong Bảng tiêu chuẩn đánh giá về năng lực và kinh nghiệm tại các Mẫu E-HSMT (ví dụ: Mẫu số 3A, 3B cho xây lắp, Mẫu số 4A, 4B cho hàng hóa...) ban hành kèm theo Thông tư 79/2025/TT-BTC: Trường hợp Hệ thống chưa trích xuất tự động thông tin về nghĩa vụ nộp thuế, nhà thầu nộp tài liệu theo một trong hai cách sau: Phạm Văn Bình Theo dõi Ủng hộ tác giả 1. Tờ khai thuế (hoặc thông báo nộp tiền đối với hộ kinh doanh) và Giấy nộp tiền có xác nhận của cơ quan thuế được in từ Hệ thống thuế điện tử,,. 2. Hoặc: Tờ khai thuế (hoặc thông báo nộp tiền đối với hộ kinh doanh) và xác nhận của cơ quan thuế về việc thực hiện nghĩa vụ thuế,,. Do quy định cho phép chọn một trong hai cách trên, nên phương án D (A hoặc B đúng) là chính xác."
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 367: trường hợp hệ thống chưa trích xuất tự động thông tin về nghĩa vụ nộp thuế của nhà thầu thì nhà thầu nộp tài liệu nào để chứng minh nghĩa vụ nộp thuế? a: phải bao gồm tờ khai thuế (thông báo nộp tiền của cơ quan thuế đối với hộ kinh doanh) và giấy nộp tiền có xác nhận của cơ quan thuế được in từ hệ thống thuế điện tử b: phải bao gồm tờ khai thuế (thông báo nộp tiền của cơ quan thuế đối với hộ kinh doanh) và xác nhận của cơ quan thuế về việc thực hiện nghĩa vụ thuế c: phải bao gồm tờ khai thuế (thông báo nộp tiền của cơ quan thuế đối với hộ kinh doanh), giấy nộp tiền có xác nhận của cơ quan thuế được in từ hệ thống thuế điện tử và xác nhận của cơ quan thuế về việc thực hiện nghĩa vụ thuế. d: phương án a hoặc b đúng đáp án d lý giải: căn cứ vào ghi chú số (3) trong bảng tiêu chuẩn đánh giá về năng lực và kinh nghiệm tại các mẫu e-hsmt (ví dụ: mẫu số 3a, 3b cho xây lắp, mẫu số 4a, 4b cho hàng hóa...) ban hành kèm theo thông tư 79/2025/tt-btc: trường hợp hệ thống chưa trích xuất tự động thông tin về nghĩa vụ nộp thuế, nhà thầu nộp tài liệu theo một trong hai cách sau: phạm văn bình theo dõi ủng hộ tác giả 1. tờ khai thuế (hoặc thông báo nộp tiền đối với hộ kinh doanh) và giấy nộp tiền có xác nhận của cơ quan thuế được in từ hệ thống thuế điện tử,,. 2. hoặc: tờ khai thuế (hoặc thông báo nộp tiền đối với hộ kinh doanh) và xác nhận của cơ quan thuế về việc thực hiện nghĩa vụ thuế,,. do quy định cho phép chọn một trong hai cách trên, nên phương án d (a hoặc b đúng) là chính xác."
    },
    {
        "num": "368",
        "question": "Câu 368: Việc phê duyệt dự toán đối với phần công việc tùy chọn mua thêm được áp dụng tại thời điểm nào?",
        "options": {
            "A": "A: Trước khi phê duyệt kế hoạch lựa chọn nhà thầu, chủ đầu tư phê duyệt dự toán đối với khối lượng mua thêm",
            "B": "B: Trước khi phê duyệt kế hoạch lựa chọn nhà thầu, chủ đầu tư trình cấp có thẩm quyền phê duyệt dự toán đối với khối lượng mua thêm",
            "C": "C: Trong quá trình thực hiện hợp đồng, trường hợp sử dụng khối lượng tùy chọn mua thêm, trước khi thực hiện chủ đầu tư phê duyệt dự toán cho khối lượng mua thêm",
            "D": "D: Không phải phê duyệt dự toán tùy chọn mua thêm Đáp án: C Lý giải: Căn cứ vào khoản 8 Điều 39 Luật Đấu thầu số 22/2023/QH15, quy định về tùy chọn mua thêm: 1. Tính chất tùy chọn: Tùy chọn mua thêm là khả năng mua bổ sung ngoài khối lượng nêu trong hợp đồng và không bao gồm trong giá gói thầu ghi trong kế hoạch lựa chọn nhà thầu (theo điểm c khoản 2 Điều 39 Luật Đấu thầu),. 2. Thời điểm áp dụng: Tùy chọn mua thêm chỉ được thực hiện trong thời gian có hiệu lực của hợp đồng. 3. Điều kiện thực hiện: Một trong các điều kiện bắt buộc để thực hiện tùy chọn mua thêm là phải \"có dự toán được phê duyệt đối với khối lượng mua thêm\". Do đó, việc phê duyệt dự toán này diễn ra trong quá trình thực hiện hợp đồng, khi có nhu cầu sử dụng tùy chọn và phải được phê duyệt trước khi thực hiện việc mua thêm"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 368: việc phê duyệt dự toán đối với phần công việc tùy chọn mua thêm được áp dụng tại thời điểm nào? a: trước khi phê duyệt kế hoạch lựa chọn nhà thầu, chủ đầu tư phê duyệt dự toán đối với khối lượng mua thêm b: trước khi phê duyệt kế hoạch lựa chọn nhà thầu, chủ đầu tư trình cấp có thẩm quyền phê duyệt dự toán đối với khối lượng mua thêm c: trong quá trình thực hiện hợp đồng, trường hợp sử dụng khối lượng tùy chọn mua thêm, trước khi thực hiện chủ đầu tư phê duyệt dự toán cho khối lượng mua thêm d: không phải phê duyệt dự toán tùy chọn mua thêm đáp án: c lý giải: căn cứ vào khoản 8 điều 39 luật đấu thầu số 22/2023/qh15, quy định về tùy chọn mua thêm: 1. tính chất tùy chọn: tùy chọn mua thêm là khả năng mua bổ sung ngoài khối lượng nêu trong hợp đồng và không bao gồm trong giá gói thầu ghi trong kế hoạch lựa chọn nhà thầu (theo điểm c khoản 2 điều 39 luật đấu thầu),. 2. thời điểm áp dụng: tùy chọn mua thêm chỉ được thực hiện trong thời gian có hiệu lực của hợp đồng. 3. điều kiện thực hiện: một trong các điều kiện bắt buộc để thực hiện tùy chọn mua thêm là phải \"có dự toán được phê duyệt đối với khối lượng mua thêm\". do đó, việc phê duyệt dự toán này diễn ra trong quá trình thực hiện hợp đồng, khi có nhu cầu sử dụng tùy chọn và phải được phê duyệt trước khi thực hiện việc mua thêm"
    },
    {
        "num": "369",
        "question": "Câu 369: Ban Quản lý dự án đầu tư xây dựng tỉnh tổ chức đấu thầu rộng rãi qua mạng đối với gói thầu xây lắp . Nhà thầu A được xếp hạng nhất tại gói thầu này, tuy nhiên, do trong E-HSDT, nhà thầu A đề xuất 01 nhân sự chủ chốt đã huy động cho hợp đồng khác có thời gian làm việc trùng với thời gian thực hiện gói thầu này. Trong trường hợp này, tổ chuyên gia đánh giá về nhân sự chủ chốt của nhà thầu A như thế nào?",
        "options": {
            "A": "A: Nhà thầu A bị loại và không được xem xét trúng thầu",
            "B": "B: Chủ đầu tư cho phép nhà thầu bổ sung, thay thế tối đa hai lần. Trường hợp nhà thầu không có nhân sự thay thế đáp ứng yêu cầu của E-HSMT thì nhà thầu A bị loại và bị đánh giá về uy tín khi tham dự thầu",
            "C": "C: Tiếp tục đánh giá theo cam kết của nhà thầu trong đơn dự thầu và xét duyệt trúng thầu đối với nhà thầu A",
            "D": "D: Nhà thầu A bị loại và bị đánh giá là gian lận trong kê khai về nhân sự chủ chốt Đáp án: B Lý giải: Căn cứ vào khoản 2 Điều 29 Nghị định 214/2025/NĐ-CP và các Mẫu E-HSMT xây lắp (ví dụ: Mục 2.2 Chương III Mẫu số 3A): 1. Quy trình đánh giá: Đối với gói thầu xây lắp đấu thầu trong nước, tổ chuyên gia đánh giá nhân sự chủ chốt dựa trên cam kết trong đơn dự thầu. Chỉ khi nhà thầu được xếp hạng thứ nhất, tổ chuyên gia mới đánh giá chi tiết hồ sơ nhân sự theo tài liệu đính kèm,. 2. Xử lý khi nhân sự không đáp ứng: Trường hợp nhân sự đề xuất đã bị huy động cho gói thầu khác có thời gian trùng lắp (không chứng minh được khả năng huy động), Chủ đầu tư cho phép nhà thầu bổ sung, thay thế,. 3. Giới hạn và hậu quả: Nhà thầu được bổ sung, thay thế tối đa 02 lần đối với từng vị trí. Nếu sau khi thay thế vẫn không đáp ứng, nhà thầu sẽ bị loại và bị đánh giá về uy tín khi tham dự thầu (theo quy định tại Điều 20 Nghị định 214/2025/NĐ- CP),. Phạm Văn Bình Theo dõi Ủng hộ tác giả Lưu ý: Nhà thầu chỉ bị coi là gian lận (Phương án D) nếu cố ý kê khai không trung thực (ví dụ: làm giả bằng cấp) nhằm làm sai lệch kết quả lựa chọn nhà thầu,. Việc nhân sự đang bận ở gói thầu khác thường được coi là vấn đề về khả năng huy động, không mặc định là gian lận trừ khi có bằng chứng cố ý lừa dối."
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 369: ban quản lý dự án đầu tư xây dựng tỉnh tổ chức đấu thầu rộng rãi qua mạng đối với gói thầu xây lắp . nhà thầu a được xếp hạng nhất tại gói thầu này, tuy nhiên, do trong e-hsdt, nhà thầu a đề xuất 01 nhân sự chủ chốt đã huy động cho hợp đồng khác có thời gian làm việc trùng với thời gian thực hiện gói thầu này. trong trường hợp này, tổ chuyên gia đánh giá về nhân sự chủ chốt của nhà thầu a như thế nào? a: nhà thầu a bị loại và không được xem xét trúng thầu b: chủ đầu tư cho phép nhà thầu bổ sung, thay thế tối đa hai lần. trường hợp nhà thầu không có nhân sự thay thế đáp ứng yêu cầu của e-hsmt thì nhà thầu a bị loại và bị đánh giá về uy tín khi tham dự thầu c: tiếp tục đánh giá theo cam kết của nhà thầu trong đơn dự thầu và xét duyệt trúng thầu đối với nhà thầu a d: nhà thầu a bị loại và bị đánh giá là gian lận trong kê khai về nhân sự chủ chốt đáp án: b lý giải: căn cứ vào khoản 2 điều 29 nghị định 214/2025/nđ-cp và các mẫu e-hsmt xây lắp (ví dụ: mục 2.2 chương iii mẫu số 3a): 1. quy trình đánh giá: đối với gói thầu xây lắp đấu thầu trong nước, tổ chuyên gia đánh giá nhân sự chủ chốt dựa trên cam kết trong đơn dự thầu. chỉ khi nhà thầu được xếp hạng thứ nhất, tổ chuyên gia mới đánh giá chi tiết hồ sơ nhân sự theo tài liệu đính kèm,. 2. xử lý khi nhân sự không đáp ứng: trường hợp nhân sự đề xuất đã bị huy động cho gói thầu khác có thời gian trùng lắp (không chứng minh được khả năng huy động), chủ đầu tư cho phép nhà thầu bổ sung, thay thế,. 3. giới hạn và hậu quả: nhà thầu được bổ sung, thay thế tối đa 02 lần đối với từng vị trí. nếu sau khi thay thế vẫn không đáp ứng, nhà thầu sẽ bị loại và bị đánh giá về uy tín khi tham dự thầu (theo quy định tại điều 20 nghị định 214/2025/nđ- cp),. phạm văn bình theo dõi ủng hộ tác giả lưu ý: nhà thầu chỉ bị coi là gian lận (phương án d) nếu cố ý kê khai không trung thực (ví dụ: làm giả bằng cấp) nhằm làm sai lệch kết quả lựa chọn nhà thầu,. việc nhân sự đang bận ở gói thầu khác thường được coi là vấn đề về khả năng huy động, không mặc định là gian lận trừ khi có bằng chứng cố ý lừa dối."
    },
    {
        "num": "370",
        "question": "Câu 370: Tại Mục 2.1 Chương III E-HSMT gói thầu xây lắp quy định nội dung sau: Trong thời gian từ 01/01/2022 đến thời điểm đóng thầu (năm 2025), nhà thầu đã hoàn thành toàn bộ hoặc hoàn thành phần lớn 01 công trình cấp II, có giá trị là 10 tỷ đồng với tư cách là nhà thầu chính (độc lập hoặc thành viên liên danh), nhà thầu quản lý hoặc nhà thầu phụ. Trường hợp nào sau đây nhà thầu được đánh giá là không đáp ứng yêu cầu về kinh nghiệm thực hiện hợp đồng tương tự?",
        "options": {
            "A": "A: Nhà thầu đã hoàn thành toàn bộ 02 công trình cấp III có giá trị lần lượt là 9 tỷ đồng và 11 tỷ đồng; các hợp đồng được ký kết năm 2022, hoàn thành năm 2025 (trước thời điểm đóng thầu)",
            "B": "B: Nhà thầu đã hoàn thành toàn bộ 01 công trình cấp II có giá trị là 10 tỷ đồng, hợp đồng được ký kết năm 2018, hoàn thành năm 2022",
            "C": "C: Nhà thầu đã hoàn thành toàn bộ 01 công trình cấp II có giá trị là 10 tỷ đồng, hợp đồng được ký kết năm 2022, hoàn thành năm 2025 (trước thời điểm đóng thầu)",
            "D": "D: Tất cả phương án trên đều đáp ứng yêu cầu về kinh nghiệm thực hiện hợp đồng tương tự Đáp án: A Lý giải: Căn cứ vào Ghi chú số (13) tại Mẫu số 3A (hoặc Mẫu 3B) ban hành kèm theo Thông tư số 79/2025/TT-BTC (trước đây là Thông tư 06/2024/TT-BKHĐT) quy định về cách đánh giá hợp đồng tương tự: 1. Quy tắc quy đổi cấp công trình: ◦ Nhà thầu được phép sử dụng 02 công trình có cấp thấp hơn liền kề (Cấp III thấp hơn liền kề Cấp II) để chứng minh cho 01 công trình đang xét (Cấp II). ◦ Điều kiện về giá trị: Giá trị hoàn thành của mỗi công trình cấp thấp hơn liền kề phải bằng hoặc lớn hơn 50% giá trị của công trình đang xét (Công trình A thuộc gói thầu),. ◦ Trong E-HSMT, giá trị yêu cầu (V = 10 tỷ đồng) thông thường được xác định bằng khoảng 50% giá trị công trình đang xét,. ◦ Như vậy, để quy đổi, mỗi công trình cấp III phải có giá trị V (tức là 10 tỷ đồng). 2. Phân tích tình huống: ◦ Yêu cầu của E-HSMT: 01 công trình cấp II, giá trị 10 tỷ đồng. ◦ Phương án A: Nhà thầu đề xuất 02 công trình cấp III với giá trị 9 tỷ đồng và 11 tỷ đồng. ▪ Công trình 9 tỷ đồng < 10 tỷ đồng (không đạt yêu cầu về giá trị tối thiểu để quy đổi). ▪ Do đó, phương án A không đáp ứng yêu cầu. 3. Các phương án khác: ◦ B và C đều đáp ứng: Nhà thầu có 01 công trình Cấp II, giá trị 10 tỷ đồng (đúng yêu cầu). Thời gian hoàn thành (nghiệm thu) vào năm 2022 và 2025 đều nằm trong khoảng thời gian quy định (từ 01/01/2022 đến thời điểm đóng thầu),. Lưu ý: Thời điểm xác định hoàn thành căn cứ vào thời điểm nghiệm thu, không căn cứ vào thời điểm ký hợp đồng (năm 2018 hay 2022 đều không ảnh hưởng nếu đã nghiệm thu trong hạn)"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 370: tại mục 2.1 chương iii e-hsmt gói thầu xây lắp quy định nội dung sau: trong thời gian từ 01/01/2022 đến thời điểm đóng thầu (năm 2025), nhà thầu đã hoàn thành toàn bộ hoặc hoàn thành phần lớn 01 công trình cấp ii, có giá trị là 10 tỷ đồng với tư cách là nhà thầu chính (độc lập hoặc thành viên liên danh), nhà thầu quản lý hoặc nhà thầu phụ. trường hợp nào sau đây nhà thầu được đánh giá là không đáp ứng yêu cầu về kinh nghiệm thực hiện hợp đồng tương tự? a: nhà thầu đã hoàn thành toàn bộ 02 công trình cấp iii có giá trị lần lượt là 9 tỷ đồng và 11 tỷ đồng; các hợp đồng được ký kết năm 2022, hoàn thành năm 2025 (trước thời điểm đóng thầu) b: nhà thầu đã hoàn thành toàn bộ 01 công trình cấp ii có giá trị là 10 tỷ đồng, hợp đồng được ký kết năm 2018, hoàn thành năm 2022 c: nhà thầu đã hoàn thành toàn bộ 01 công trình cấp ii có giá trị là 10 tỷ đồng, hợp đồng được ký kết năm 2022, hoàn thành năm 2025 (trước thời điểm đóng thầu) d: tất cả phương án trên đều đáp ứng yêu cầu về kinh nghiệm thực hiện hợp đồng tương tự đáp án: a lý giải: căn cứ vào ghi chú số (13) tại mẫu số 3a (hoặc mẫu 3b) ban hành kèm theo thông tư số 79/2025/tt-btc (trước đây là thông tư 06/2024/tt-bkhđt) quy định về cách đánh giá hợp đồng tương tự: 1. quy tắc quy đổi cấp công trình: ◦ nhà thầu được phép sử dụng 02 công trình có cấp thấp hơn liền kề (cấp iii thấp hơn liền kề cấp ii) để chứng minh cho 01 công trình đang xét (cấp ii). ◦ điều kiện về giá trị: giá trị hoàn thành của mỗi công trình cấp thấp hơn liền kề phải bằng hoặc lớn hơn 50% giá trị của công trình đang xét (công trình a thuộc gói thầu),. ◦ trong e-hsmt, giá trị yêu cầu (v = 10 tỷ đồng) thông thường được xác định bằng khoảng 50% giá trị công trình đang xét,. ◦ như vậy, để quy đổi, mỗi công trình cấp iii phải có giá trị v (tức là 10 tỷ đồng). 2. phân tích tình huống: ◦ yêu cầu của e-hsmt: 01 công trình cấp ii, giá trị 10 tỷ đồng. ◦ phương án a: nhà thầu đề xuất 02 công trình cấp iii với giá trị 9 tỷ đồng và 11 tỷ đồng. ▪ công trình 9 tỷ đồng < 10 tỷ đồng (không đạt yêu cầu về giá trị tối thiểu để quy đổi). ▪ do đó, phương án a không đáp ứng yêu cầu. 3. các phương án khác: ◦ b và c đều đáp ứng: nhà thầu có 01 công trình cấp ii, giá trị 10 tỷ đồng (đúng yêu cầu). thời gian hoàn thành (nghiệm thu) vào năm 2022 và 2025 đều nằm trong khoảng thời gian quy định (từ 01/01/2022 đến thời điểm đóng thầu),. lưu ý: thời điểm xác định hoàn thành căn cứ vào thời điểm nghiệm thu, không căn cứ vào thời điểm ký hợp đồng (năm 2018 hay 2022 đều không ảnh hưởng nếu đã nghiệm thu trong hạn)"
    },
    {
        "num": "371",
        "question": "Câu 371: Nhà thầu đã thực hiện công tác lập hồ sơ thiết kế kỹ thuật cho dự án đầu tư xây dựng công trình được phép thực hiện công việc nào?",
        "options": {
            "A": "A: Lập hồ sơ mời thầu cho các gói thầu xây lắp, mua sắm hàng hóa thuộc dự án",
            "B": "B: Lập kế hoạch lựa chọn nhà thầu",
            "C": "C: Cung cấp dịch vụ tư vấn giám sát thi công công trình của dự án Đáp án: D. Tất cả các phương án trên đều đúng Lý giải: Phạm Văn Bình Theo dõi Ủng hộ tác giả",
            "D": "D: Tất cả các phương án trên đều đúng Căn cứ theo khoản 5 Điều 4 Nghị định số 214/2025/NĐ-CP, pháp luật về đấu thầu cho phép nhà thầu tư vấn có thể tham gia cung cấp một hoặc nhiều dịch vụ tư vấn cho cùng một dự án, gói thầu. Cụ thể, nhà thầu đã lập hồ sơ thiết kế kỹ thuật (điểm e) được phép thực hiện các công việc sau: 1. Lập hồ sơ mời thầu (điểm g khoản 5 Điều 4). 2. Lập kế hoạch lựa chọn nhà thầu (điểm g khoản 5 Điều 4). 3. Tư vấn giám sát (điểm h khoản 5 Điều 4). Quy định này cho phép tận dụng sự hiểu biết xuyên suốt của nhà thầu tư vấn về dự án từ khâu thiết kế đến khâu giám sát và chuẩn bị đấu thầu."
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 371: nhà thầu đã thực hiện công tác lập hồ sơ thiết kế kỹ thuật cho dự án đầu tư xây dựng công trình được phép thực hiện công việc nào? a: lập hồ sơ mời thầu cho các gói thầu xây lắp, mua sắm hàng hóa thuộc dự án b: lập kế hoạch lựa chọn nhà thầu c: cung cấp dịch vụ tư vấn giám sát thi công công trình của dự án đáp án: d. tất cả các phương án trên đều đúng lý giải: phạm văn bình theo dõi ủng hộ tác giả d: tất cả các phương án trên đều đúng căn cứ theo khoản 5 điều 4 nghị định số 214/2025/nđ-cp, pháp luật về đấu thầu cho phép nhà thầu tư vấn có thể tham gia cung cấp một hoặc nhiều dịch vụ tư vấn cho cùng một dự án, gói thầu. cụ thể, nhà thầu đã lập hồ sơ thiết kế kỹ thuật (điểm e) được phép thực hiện các công việc sau: 1. lập hồ sơ mời thầu (điểm g khoản 5 điều 4). 2. lập kế hoạch lựa chọn nhà thầu (điểm g khoản 5 điều 4). 3. tư vấn giám sát (điểm h khoản 5 điều 4). quy định này cho phép tận dụng sự hiểu biết xuyên suốt của nhà thầu tư vấn về dự án từ khâu thiết kế đến khâu giám sát và chuẩn bị đấu thầu."
    },
    {
        "num": "372",
        "question": "Câu 372: Nội dung nào sau đây không thuộc trách nhiệm của chủ đầu tư?",
        "options": {
            "A": "A: Lập báo cáo đánh giá hồ sơ dự thầu",
            "B": "B: Thương thảo hợp đồng",
            "C": "C: Phê duyệt hồ sơ mời thầu",
            "D": "D: Yêu cầu nhà thầu làm rõ hồ sơ dự thầu Đáp án: A. Lập báo cáo đánh giá hồ sơ dự thầu Lý giải: Căn cứ theo Luật Đấu thầu và Nghị định số 214/2025/NĐ-CP: 1. Lập báo cáo đánh giá hồ sơ dự thầu: Đây là trách nhiệm của Tổ chuyên gia. Tổ chuyên gia có nhiệm vụ đánh giá hồ sơ và lập báo cáo đánh giá để trình Chủ đầu tư xem xét, phê duyệt,. 2. Các nội dung còn lại đều là trách nhiệm của Chủ đầu tư (Điều 78 Luật Đấu thầu): ◦ Phê duyệt hồ sơ mời thầu: Chủ đầu tư có trách nhiệm phê duyệt hồ sơ mời thầu. ◦ Yêu cầu làm rõ: Chủ đầu tư có trách nhiệm yêu cầu nhà thầu làm rõ hồ sơ dự thầu trong quá trình đánh giá. ◦ Thương thảo hợp đồng: Chủ đầu tư chịu trách nhiệm thương thảo (nếu có) và hoàn thiện hợp đồng với nhà thầu."
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 372: nội dung nào sau đây không thuộc trách nhiệm của chủ đầu tư? a: lập báo cáo đánh giá hồ sơ dự thầu b: thương thảo hợp đồng c: phê duyệt hồ sơ mời thầu d: yêu cầu nhà thầu làm rõ hồ sơ dự thầu đáp án: a. lập báo cáo đánh giá hồ sơ dự thầu lý giải: căn cứ theo luật đấu thầu và nghị định số 214/2025/nđ-cp: 1. lập báo cáo đánh giá hồ sơ dự thầu: đây là trách nhiệm của tổ chuyên gia. tổ chuyên gia có nhiệm vụ đánh giá hồ sơ và lập báo cáo đánh giá để trình chủ đầu tư xem xét, phê duyệt,. 2. các nội dung còn lại đều là trách nhiệm của chủ đầu tư (điều 78 luật đấu thầu): ◦ phê duyệt hồ sơ mời thầu: chủ đầu tư có trách nhiệm phê duyệt hồ sơ mời thầu. ◦ yêu cầu làm rõ: chủ đầu tư có trách nhiệm yêu cầu nhà thầu làm rõ hồ sơ dự thầu trong quá trình đánh giá. ◦ thương thảo hợp đồng: chủ đầu tư chịu trách nhiệm thương thảo (nếu có) và hoàn thiện hợp đồng với nhà thầu."
    },
    {
        "num": "373",
        "question": "Câu 373: Nhà thầu tư vấn lập hồ sơ mời thầu gói thầu xây lắp được phép tham dự thầu gói thầu nào?",
        "options": {
            "A": "A: Tư vấn đánh giá hồ sơ dự thầu gói thầu xây lắp mà mình đã lập hồ sơ mời thầu",
            "B": "B: Tư vấn thẩm định kết quả lựa chọn nhà thầu gói thầu xây lắp mà mình đã lập hồ sơ mời thầu",
            "C": "C: Tư vấn giám sát thi công gói thầu xây lắp mà mình đã lập hồ sơ mời thầu",
            "D": "D: Tất cả các phương án trên đều đúng Đáp án: D. Tất cả các phương án trên đều đúng Lý giải: Căn cứ theo khoản 5 Điều 4 Nghị định số 214/2025/NĐ-CP quy định về bảo đảm cạnh tranh trong đấu thầu: Nhà thầu tư vấn có thể tham gia cung cấp một hoặc nhiều dịch vụ tư vấn cho cùng một dự án, gói thầu (miễn là độc lập với nhà thầu thi công/xây lắp), bao gồm các công việc: 1. Đánh giá hồ sơ dự thầu (điểm g khoản 5). 2. Thẩm định kết quả lựa chọn nhà thầu (điểm g khoản 5) - Lưu ý: Luật chỉ cấm \"đồng thời tham gia đánh giá HSDT và thẩm định kết quả LCNT\" (khoản 6c Điều 16 Luật Đấu thầu), không cấm việc lập HSMT và thẩm định kết quả LCNT. 3. Tư vấn giám sát (điểm h khoản 5). Do đó, nhà thầu tư vấn đã lập hồ sơ mời thầu được phép tham dự thầu để thực hiện các công việc tư vấn khác nêu trên cho cùng gói thầu đó. Phạm Văn Bình Theo dõi Ủng hộ tác giả"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 373: nhà thầu tư vấn lập hồ sơ mời thầu gói thầu xây lắp được phép tham dự thầu gói thầu nào? a: tư vấn đánh giá hồ sơ dự thầu gói thầu xây lắp mà mình đã lập hồ sơ mời thầu b: tư vấn thẩm định kết quả lựa chọn nhà thầu gói thầu xây lắp mà mình đã lập hồ sơ mời thầu c: tư vấn giám sát thi công gói thầu xây lắp mà mình đã lập hồ sơ mời thầu d: tất cả các phương án trên đều đúng đáp án: d. tất cả các phương án trên đều đúng lý giải: căn cứ theo khoản 5 điều 4 nghị định số 214/2025/nđ-cp quy định về bảo đảm cạnh tranh trong đấu thầu: nhà thầu tư vấn có thể tham gia cung cấp một hoặc nhiều dịch vụ tư vấn cho cùng một dự án, gói thầu (miễn là độc lập với nhà thầu thi công/xây lắp), bao gồm các công việc: 1. đánh giá hồ sơ dự thầu (điểm g khoản 5). 2. thẩm định kết quả lựa chọn nhà thầu (điểm g khoản 5) - lưu ý: luật chỉ cấm \"đồng thời tham gia đánh giá hsdt và thẩm định kết quả lcnt\" (khoản 6c điều 16 luật đấu thầu), không cấm việc lập hsmt và thẩm định kết quả lcnt. 3. tư vấn giám sát (điểm h khoản 5). do đó, nhà thầu tư vấn đã lập hồ sơ mời thầu được phép tham dự thầu để thực hiện các công việc tư vấn khác nêu trên cho cùng gói thầu đó. phạm văn bình theo dõi ủng hộ tác giả"
    },
    {
        "num": "374",
        "question": "Câu 374: Khi tham dự thầu gói thầu mua sắm hàng hóa, trong hồ sơ dự thầu của nhà thầu tuyên bố giá dự thầu không bao gồm thuế, phí, lệ phí thì được đánh giá như thế nào?",
        "options": {
            "A": "A: Hồ sơ dự thầu của nhà thầu không được tiếp tục xem xét, đánh giá",
            "B": "B: Hồ sơ dự thầu của nhà thầu được tiếp tục xem xét, đánh giá và giá dự thầu của nhà thầu được hiểu là đã bao gồm toàn bộ thuế, phí, lệ phí",
            "C": "C: Tiến hành hiệu chỉnh sai lệch về thuế, phí, lệ phí của nhà thầu theo quy định",
            "D": "D: Hồ sơ dự thầu của nhà thầu được tiếp tục xem xét, đánh giá và giá dự thầu của nhà thầu được hiểu là không bao gồm thuế, phí, lệ phí Đáp án: A Lý giải: Căn cứ vào Mục 13.4 Chương I (Chỉ dẫn nhà thầu) của các Mẫu E-HSMT mua sắm hàng hóa (Mẫu số 4A và 4B ban hành kèm theo Thông tư 79/2025/TT-BTC): • Quy định nêu rõ: \"Giá dự thầu của nhà thầu phải bao gồm toàn bộ các khoản thuế, phí, lệ phí (nếu có)... Trường hợp nhà thầu tuyên bố giá dự thầu không bao gồm thuế, phí, lệ phí (nếu có) thì E-HSDT của nhà thầu sẽ bị loại\",. • Do đó, hồ sơ dự thầu sẽ không được tiếp tục xem xét, đánh giá."
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 374: khi tham dự thầu gói thầu mua sắm hàng hóa, trong hồ sơ dự thầu của nhà thầu tuyên bố giá dự thầu không bao gồm thuế, phí, lệ phí thì được đánh giá như thế nào? a: hồ sơ dự thầu của nhà thầu không được tiếp tục xem xét, đánh giá b: hồ sơ dự thầu của nhà thầu được tiếp tục xem xét, đánh giá và giá dự thầu của nhà thầu được hiểu là đã bao gồm toàn bộ thuế, phí, lệ phí c: tiến hành hiệu chỉnh sai lệch về thuế, phí, lệ phí của nhà thầu theo quy định d: hồ sơ dự thầu của nhà thầu được tiếp tục xem xét, đánh giá và giá dự thầu của nhà thầu được hiểu là không bao gồm thuế, phí, lệ phí đáp án: a lý giải: căn cứ vào mục 13.4 chương i (chỉ dẫn nhà thầu) của các mẫu e-hsmt mua sắm hàng hóa (mẫu số 4a và 4b ban hành kèm theo thông tư 79/2025/tt-btc): • quy định nêu rõ: \"giá dự thầu của nhà thầu phải bao gồm toàn bộ các khoản thuế, phí, lệ phí (nếu có)... trường hợp nhà thầu tuyên bố giá dự thầu không bao gồm thuế, phí, lệ phí (nếu có) thì e-hsdt của nhà thầu sẽ bị loại\",. • do đó, hồ sơ dự thầu sẽ không được tiếp tục xem xét, đánh giá."
    },
    {
        "num": "375",
        "question": "Câu 375: Yêu cầu về nguồn lực tài chính được áp dụng đối với gói thầu nào?",
        "options": {
            "A": "A: Tất cả các gói thầu",
            "B": "B: Chỉ áp dụng đối với gói thầu phi tư vấn, mua sắm hàng hóa",
            "C": "C: Chỉ áp dụng đối với gói thầu phi tư vấn, mua sắm hàng hóa, xây lắp",
            "D": "D: Tất cả các phương án trên đều sai Đáp án: D. Tất cả các phương án trên đều sai Lý giải: Căn cứ vào các Mẫu E-HSMT ban hành kèm theo Thông tư số 79/2025/TT-BTC và các quy định tại Nghị định số 214/2025/NĐ-CP: 1. Đối với gói thầu xây lắp: Trong Bảng tiêu chuẩn đánh giá về năng lực và kinh nghiệm (Mẫu số 3A, 3B), có mục yêu cầu cụ thể về \"Nguồn lực tài chính cho gói thầu\" (thường là Mục 3.3), yêu cầu nhà thầu chứng minh khả năng tiếp cận nguồn vốn (tiền mặt, cam kết tín dụng...) để thực hiện gói thầu,,. 2. Đối với gói thầu mua sắm hàng hóa và dịch vụ phi tư vấn: Trong các Mẫu E-HSMT tương ứng (Mẫu số 4A, 4B cho hàng hóa; Mẫu số 5A, 5B cho phi tư vấn), Bảng tiêu chuẩn đánh giá về năng lực tài chính chỉ bao gồm các tiêu chí: \"Kết quả hoạt động tài chính\" (Giá trị tài sản ròng) và \"Doanh thu bình quân hằng năm\",,,. Các mẫu này không có dòng yêu cầu về \"Nguồn lực tài chính\" (khả năng thanh khoản) như gói thầu xây lắp. Do đó, yêu cầu về \"nguồn lực tài chính\" theo các mẫu hồ sơ mới nhất hiện chỉ áp dụng đối với gói thầu xây lắp (không áp dụng mặc định cho hàng hóa và phi tư vấn như các quy định cũ). Vì vậy, các phương án A, B, C đều không chính xác."
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 375: yêu cầu về nguồn lực tài chính được áp dụng đối với gói thầu nào? a: tất cả các gói thầu b: chỉ áp dụng đối với gói thầu phi tư vấn, mua sắm hàng hóa c: chỉ áp dụng đối với gói thầu phi tư vấn, mua sắm hàng hóa, xây lắp d: tất cả các phương án trên đều sai đáp án: d. tất cả các phương án trên đều sai lý giải: căn cứ vào các mẫu e-hsmt ban hành kèm theo thông tư số 79/2025/tt-btc và các quy định tại nghị định số 214/2025/nđ-cp: 1. đối với gói thầu xây lắp: trong bảng tiêu chuẩn đánh giá về năng lực và kinh nghiệm (mẫu số 3a, 3b), có mục yêu cầu cụ thể về \"nguồn lực tài chính cho gói thầu\" (thường là mục 3.3), yêu cầu nhà thầu chứng minh khả năng tiếp cận nguồn vốn (tiền mặt, cam kết tín dụng...) để thực hiện gói thầu,,. 2. đối với gói thầu mua sắm hàng hóa và dịch vụ phi tư vấn: trong các mẫu e-hsmt tương ứng (mẫu số 4a, 4b cho hàng hóa; mẫu số 5a, 5b cho phi tư vấn), bảng tiêu chuẩn đánh giá về năng lực tài chính chỉ bao gồm các tiêu chí: \"kết quả hoạt động tài chính\" (giá trị tài sản ròng) và \"doanh thu bình quân hằng năm\",,,. các mẫu này không có dòng yêu cầu về \"nguồn lực tài chính\" (khả năng thanh khoản) như gói thầu xây lắp. do đó, yêu cầu về \"nguồn lực tài chính\" theo các mẫu hồ sơ mới nhất hiện chỉ áp dụng đối với gói thầu xây lắp (không áp dụng mặc định cho hàng hóa và phi tư vấn như các quy định cũ). vì vậy, các phương án a, b, c đều không chính xác."
    },
    {
        "num": "376",
        "question": "Câu 376: Nhà thầu không thực hiện gia hạn hiệu lực hồ sơ dự thầu theo đề nghị của chủ đầu tư thì xử lý như thế nào?",
        "options": {
            "A": "A: Không được hoàn trả giá trị bảo đảm dự thầu",
            "B": "B: Bị đánh giá về uy tín trong tham dự thầu và đăng tải trên hệ thống mạng đấu thầu quốc gia",
            "C": "C: Được hoàn trả bảo đảm dự thầu cho nhà thầu",
            "D": "D: Phương án A và B đều đúng Đáp án: C Lý giải: Căn cứ vào khoản 6 Điều 14 Luật Đấu thầu số 22/2023/QH15: • Trong trường hợp gia hạn thời gian có hiệu lực của hồ sơ dự thầu sau thời điểm đóng thầu, nếu nhà thầu từ chối gia hạn thì hồ sơ dự thầu sẽ không còn giá trị và bị loại. Phạm Văn Bình Theo dõi Ủng hộ tác giả • Tuy nhiên, chủ đầu tư, bên mời thầu phải hoàn trả hoặc giải tỏa bảo đảm dự thầu cho nhà thầu trong thời hạn 14 ngày kể từ ngày nhận được văn bản từ chối gia hạn,. Việc từ chối gia hạn là quyền của nhà thầu và không bị coi là hành vi vi phạm, do đó nhà thầu không bị tịch thu bảo đảm dự thầu hay bị đánh giá về uy tín."
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 376: nhà thầu không thực hiện gia hạn hiệu lực hồ sơ dự thầu theo đề nghị của chủ đầu tư thì xử lý như thế nào? a: không được hoàn trả giá trị bảo đảm dự thầu b: bị đánh giá về uy tín trong tham dự thầu và đăng tải trên hệ thống mạng đấu thầu quốc gia c: được hoàn trả bảo đảm dự thầu cho nhà thầu d: phương án a và b đều đúng đáp án: c lý giải: căn cứ vào khoản 6 điều 14 luật đấu thầu số 22/2023/qh15: • trong trường hợp gia hạn thời gian có hiệu lực của hồ sơ dự thầu sau thời điểm đóng thầu, nếu nhà thầu từ chối gia hạn thì hồ sơ dự thầu sẽ không còn giá trị và bị loại. phạm văn bình theo dõi ủng hộ tác giả • tuy nhiên, chủ đầu tư, bên mời thầu phải hoàn trả hoặc giải tỏa bảo đảm dự thầu cho nhà thầu trong thời hạn 14 ngày kể từ ngày nhận được văn bản từ chối gia hạn,. việc từ chối gia hạn là quyền của nhà thầu và không bị coi là hành vi vi phạm, do đó nhà thầu không bị tịch thu bảo đảm dự thầu hay bị đánh giá về uy tín."
    },
    {
        "num": "377",
        "question": "Câu 377: Chủ đầu tư dự kiến lựa chọn gói thầu xây lắp theo hình thức chỉ định thầu theo quy trình thông thường. Nhà thầu dự kiến được mời nhận hồ sơ yêu cầu phải?",
        "options": {
            "A": "A: Được đánh giá về năng lực và kinh nghiệm",
            "B": "B: Hạch toán tài chính độc lập",
            "C": "C: Độc lập về pháp lý và độc lập về tài chính với chủ đầu tư sai). 2. Về đánh giá năng lực, kinh nghiệm: Quy định nêu rõ chủ đầu tư xác định nhà thầu dự kiến mời nhận hồ sơ yêu cầu dựa trên thông tin sơ bộ và \"không phải đánh giá về năng lực và kinh nghiệm của nhà thầu dự kiến được mời nhận hồ sơ yêu cầu khi xác định nhà thầu này\". Việc đánh giá chi tiết năng lực, kinh nghiệm sẽ được thực hiện sau khi nhà thầu nộp Hồ sơ đề xuất. Do đó, Phương án A là sai tại thời điểm \"xác định và mời\" nhà thầu. Vì A và C sai nên D cũng sai",
            "D": "D: Các phương án trên đều đúng Đáp án: B. Hạch toán tài chính độc lập Lý giải: Căn cứ vào điểm b khoản 3 Điều 79 Nghị định số 214/2025/NĐ-CP quy định về quy trình chỉ định thầu thông thường: 1. Về tư cách hợp lệ: Nhà thầu được dự kiến chỉ định thầu phải đáp ứng tư cách hợp lệ quy định tại các điểm a, b, c, d, e, g và i khoản 1 Điều 5 của Luật Đấu thầu. ◦ Trong đó, điểm b khoản 1 Điều 5 Luật Đấu thầu quy định điều kiện là: \"Hạch toán tài chính độc lập\". ◦ Lưu ý: Danh sách các điểm được dẫn chiếu tại Nghị định 214/2025/NĐ-CP (a, b, c, d, e, g, i) không bao gồm điểm đ (Bảo đảm cạnh tranh trong đấu thầu). Do đó, nhà thầu được chỉ định thầu không bắt buộc phải độc lập về pháp lý và tài chính với chủ đầu tư như trong đấu thầu rộng rãi (Phương án"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 377: chủ đầu tư dự kiến lựa chọn gói thầu xây lắp theo hình thức chỉ định thầu theo quy trình thông thường. nhà thầu dự kiến được mời nhận hồ sơ yêu cầu phải? a: được đánh giá về năng lực và kinh nghiệm b: hạch toán tài chính độc lập c: độc lập về pháp lý và độc lập về tài chính với chủ đầu tư sai). 2. về đánh giá năng lực, kinh nghiệm: quy định nêu rõ chủ đầu tư xác định nhà thầu dự kiến mời nhận hồ sơ yêu cầu dựa trên thông tin sơ bộ và \"không phải đánh giá về năng lực và kinh nghiệm của nhà thầu dự kiến được mời nhận hồ sơ yêu cầu khi xác định nhà thầu này\". việc đánh giá chi tiết năng lực, kinh nghiệm sẽ được thực hiện sau khi nhà thầu nộp hồ sơ đề xuất. do đó, phương án a là sai tại thời điểm \"xác định và mời\" nhà thầu. vì a và c sai nên d cũng sai d: các phương án trên đều đúng đáp án: b. hạch toán tài chính độc lập lý giải: căn cứ vào điểm b khoản 3 điều 79 nghị định số 214/2025/nđ-cp quy định về quy trình chỉ định thầu thông thường: 1. về tư cách hợp lệ: nhà thầu được dự kiến chỉ định thầu phải đáp ứng tư cách hợp lệ quy định tại các điểm a, b, c, d, e, g và i khoản 1 điều 5 của luật đấu thầu. ◦ trong đó, điểm b khoản 1 điều 5 luật đấu thầu quy định điều kiện là: \"hạch toán tài chính độc lập\". ◦ lưu ý: danh sách các điểm được dẫn chiếu tại nghị định 214/2025/nđ-cp (a, b, c, d, e, g, i) không bao gồm điểm đ (bảo đảm cạnh tranh trong đấu thầu). do đó, nhà thầu được chỉ định thầu không bắt buộc phải độc lập về pháp lý và tài chính với chủ đầu tư như trong đấu thầu rộng rãi (phương án"
    },
    {
        "num": "378",
        "question": "Câu 378: Doanh nghiệp nhà nước A thực hiện dự án đầu tư có tổng mức đầu tư 1000 tỷ đồng, trong đó vốn từ ngân sách nhà nước là 100 tỷ đồng, vốn tự có của doanh nghiệp là 900 tỷ đồng. Việc lựa chọn nhà thầu của dự án này có phải tuân thủ theo quy định của Luật Đấu thầu?",
        "options": {
            "A": "A: Không phải thực hiện theo quy định của Luật Đấu thầu vì vốn ngân sách nhà nước thấp hơn 30% tổng mức đầu tư",
            "B": "B: Doanh nghiệp nhà nước A được tự quyết định việc lựa chọn nhà thầu trên cơ sở bảo đảm công bằng, minh bạch, hiệu quả và trách nhiệm giải trình",
            "C": "C: Bắt buộc phải thực hiện theo Luật Đấu thầu",
            "D": "D: Phương án A và B đều đúng Đáp án: C Lý giải: Căn cứ vào khoản 1 Điều 2 Luật Đấu thầu số 22/2023/QH15 (được sửa đổi, bổ sung bởi Luật số 90/2025/QH15) và quy định về các trường hợp được tự quyết định tại điểm d khoản 7 Điều 3 Luật Đấu thầu: 1. Nguyên tắc chung: Luật Đấu thầu áp dụng đối với hoạt động lựa chọn nhà thầu sử dụng vốn ngân sách nhà nước,,. 2. Đối với Doanh nghiệp nhà nước: Doanh nghiệp nhà nước chỉ được tự quyết định việc lựa chọn nhà thầu (không bắt buộc theo Luật Đấu thầu) trong trường hợp không sử dụng vốn ngân sách nhà nước,,,. Phạm Văn Bình Theo dõi Ủng hộ tác giả 3. Áp dụng vào tình huống: Dự án của Doanh nghiệp nhà nước A có sử dụng 100 tỷ đồng vốn ngân sách nhà nước. Do đó, dự án này thuộc đối tượng bắt buộc phải tuân thủ quy định của Luật Đấu thầu, không phụ thuộc vào tỷ lệ vốn là bao nhiêu phần trăm (quy định về tỷ lệ 30% vốn nhà nước là quy định của Luật Đấu thầu 2013 đã hết hiệu lực)."
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 378: doanh nghiệp nhà nước a thực hiện dự án đầu tư có tổng mức đầu tư 1000 tỷ đồng, trong đó vốn từ ngân sách nhà nước là 100 tỷ đồng, vốn tự có của doanh nghiệp là 900 tỷ đồng. việc lựa chọn nhà thầu của dự án này có phải tuân thủ theo quy định của luật đấu thầu? a: không phải thực hiện theo quy định của luật đấu thầu vì vốn ngân sách nhà nước thấp hơn 30% tổng mức đầu tư b: doanh nghiệp nhà nước a được tự quyết định việc lựa chọn nhà thầu trên cơ sở bảo đảm công bằng, minh bạch, hiệu quả và trách nhiệm giải trình c: bắt buộc phải thực hiện theo luật đấu thầu d: phương án a và b đều đúng đáp án: c lý giải: căn cứ vào khoản 1 điều 2 luật đấu thầu số 22/2023/qh15 (được sửa đổi, bổ sung bởi luật số 90/2025/qh15) và quy định về các trường hợp được tự quyết định tại điểm d khoản 7 điều 3 luật đấu thầu: 1. nguyên tắc chung: luật đấu thầu áp dụng đối với hoạt động lựa chọn nhà thầu sử dụng vốn ngân sách nhà nước,,. 2. đối với doanh nghiệp nhà nước: doanh nghiệp nhà nước chỉ được tự quyết định việc lựa chọn nhà thầu (không bắt buộc theo luật đấu thầu) trong trường hợp không sử dụng vốn ngân sách nhà nước,,,. phạm văn bình theo dõi ủng hộ tác giả 3. áp dụng vào tình huống: dự án của doanh nghiệp nhà nước a có sử dụng 100 tỷ đồng vốn ngân sách nhà nước. do đó, dự án này thuộc đối tượng bắt buộc phải tuân thủ quy định của luật đấu thầu, không phụ thuộc vào tỷ lệ vốn là bao nhiêu phần trăm (quy định về tỷ lệ 30% vốn nhà nước là quy định của luật đấu thầu 2013 đã hết hiệu lực)."
    },
    {
        "num": "379",
        "question": "Câu 379: Công ty B do Doanh nghiệp nhà nước A nắm giữ 100% vốn điều lệ, Công ty B thực hiện dự án có tổng mức đầu tư 500 tỷ đồng, trong đó vốn từ ngân sách nhà nước là 100 tỷ đồng, 400 tỷ đồng là vốn tự có của Công ty B. Hỏi việc lựa chọn nhà thầu của dự án này có phải thực hiện theo quy định của Luật Đấu thầu hay không?",
        "options": {
            "A": "A: Không phải thực hiện theo quy định của Luật Đấu thầu vì vốn ngân sách nhà nước thấp hơn 30% tổng mức đầu tư",
            "B": "B: Không phải thực hiện theo quy định của Luật Đấu thầu nhưng phải thực hiện theo quy chế mua sắm của Doanh nghiệp nhà nước A",
            "C": "C: Công ty B được tự quyết định việc lựa chọn nhà thầu trên cơ sở bảo đảm công bằng, minh bạch, hiệu quả và trách nhiệm giải trình",
            "D": "D: Bắt buộc phải thực hiện theo Luật Đấu thầu Đáp án: D Lý giải: Căn cứ vào khoản 1 Điều 2 Luật Đấu thầu số 22/2023/QH15 (được sửa đổi bởi Luật số 90/2025/QH15) và điểm d khoản 7 Điều 3 Luật Đấu thầu (được sửa đổi bởi Luật số 90/2025/QH15): 1. Đối tượng áp dụng: Luật Đấu thầu áp dụng đối với hoạt động lựa chọn nhà thầu sử dụng vốn ngân sách nhà nước. 2. Quyền tự quyết (Ngoại lệ): Doanh nghiệp nhà nước chỉ được quyền tự quyết định việc lựa chọn nhà thầu (không bắt buộc theo Luật Đấu thầu) trong trường hợp không sử dụng vốn ngân sách nhà nước,. 3. Áp dụng vào tình huống: Dự án của Công ty B có sử dụng 100 tỷ đồng vốn ngân sách nhà nước. Do đó, dự án này không thuộc trường hợp ngoại lệ được tự quyết định mà bắt buộc phải tuân thủ quy định của Luật Đấu thầu, bất kể tỷ lệ vốn nhà nước là bao nhiêu (quy định về tỷ lệ 30% vốn nhà nước của Luật cũ đã không còn hiệu lực)"
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 379: công ty b do doanh nghiệp nhà nước a nắm giữ 100% vốn điều lệ, công ty b thực hiện dự án có tổng mức đầu tư 500 tỷ đồng, trong đó vốn từ ngân sách nhà nước là 100 tỷ đồng, 400 tỷ đồng là vốn tự có của công ty b. hỏi việc lựa chọn nhà thầu của dự án này có phải thực hiện theo quy định của luật đấu thầu hay không? a: không phải thực hiện theo quy định của luật đấu thầu vì vốn ngân sách nhà nước thấp hơn 30% tổng mức đầu tư b: không phải thực hiện theo quy định của luật đấu thầu nhưng phải thực hiện theo quy chế mua sắm của doanh nghiệp nhà nước a c: công ty b được tự quyết định việc lựa chọn nhà thầu trên cơ sở bảo đảm công bằng, minh bạch, hiệu quả và trách nhiệm giải trình d: bắt buộc phải thực hiện theo luật đấu thầu đáp án: d lý giải: căn cứ vào khoản 1 điều 2 luật đấu thầu số 22/2023/qh15 (được sửa đổi bởi luật số 90/2025/qh15) và điểm d khoản 7 điều 3 luật đấu thầu (được sửa đổi bởi luật số 90/2025/qh15): 1. đối tượng áp dụng: luật đấu thầu áp dụng đối với hoạt động lựa chọn nhà thầu sử dụng vốn ngân sách nhà nước. 2. quyền tự quyết (ngoại lệ): doanh nghiệp nhà nước chỉ được quyền tự quyết định việc lựa chọn nhà thầu (không bắt buộc theo luật đấu thầu) trong trường hợp không sử dụng vốn ngân sách nhà nước,. 3. áp dụng vào tình huống: dự án của công ty b có sử dụng 100 tỷ đồng vốn ngân sách nhà nước. do đó, dự án này không thuộc trường hợp ngoại lệ được tự quyết định mà bắt buộc phải tuân thủ quy định của luật đấu thầu, bất kể tỷ lệ vốn nhà nước là bao nhiêu (quy định về tỷ lệ 30% vốn nhà nước của luật cũ đã không còn hiệu lực)"
    },
    {
        "num": "380",
        "question": "Câu 380: Chủ đầu tư A đang lập E-HSMT cho gói thầu dịch vụ tư vấn, tiêu chuẩn đánh giá về kỹ thuật sử dụng phương pháp kết hợp giữa kỹ thuật và giá (thang điểm 100), điểm yêu cầu tối thiểu về kỹ thuật là 70 điểm, trong đó quy định điểm tối đa đối với từng nội dung như sau: - Kinh nghiệm và năng lực của nhà thầu: 5 điểm - Uy tín của nhà thầu: 5 điểm - Giải pháp và phương pháp luận: 30 điểm - Nhân sự chủ chốt: 60 Quy định nào sau đây về mức điểm yêu cầu tối thiểu về kỹ thuật đối với từng nội dung là phù hợp?",
        "options": {
            "A": "A: Kinh nghiệm và năng lực của nhà thầu: 3 điểm; uy tín của nhà thầu: 3 điểm; giải pháp và phương pháp luận: 18 điểm; nhân sự chủ chốt: 36 điểm",
            "B": "B: Kinh nghiệm và năng lực của nhà thầu: 3.5 điểm; uy tín của nhà thầu: 3,5 điểm; giải pháp và phương pháp luận: 21 điểm; nhân sự chủ chốt: 42 điểm",
            "C": "C: Kinh nghiệm và năng lực của nhà thầu: 3 điểm; uy tín của nhà thầu: 0 điểm; giải pháp và phương pháp luận: 18 điểm; nhân sự chủ chốt: 36 điểm",
            "D": "D: Kinh nghiệm và năng lực của nhà thầu: 3.5 điểm; uy tín của nhà thầu: 0 điểm; giải pháp và phương pháp luận: 21 điểm; nhân sự chủ chốt: 42 điểm Đáp án: C Lý giải: Căn cứ vào Mục 2.2 Chương III (Tiêu chuẩn đánh giá về kỹ thuật) của Mẫu số 6A E-HSMT tư vấn (ban hành kèm theo Thông tư quy định chi tiết, ví dụ Thông tư 06/2024/TT-BKHĐT hoặc các quy định tương ứng trong văn bản hiện hành): 1. Quy định về mức điểm tối thiểu bắt buộc: ◦ Đối với các tiêu chuẩn Giải pháp và phương pháp luận và Nhân sự chủ chốt (và Chuyển giao công nghệ nếu có), mức điểm yêu cầu tối thiểu không được quy định thấp hơn 60% điểm tối đa của tiêu chuẩn đó (hoặc 70% đối với gói thầu kỹ thuật cao),. ◦ Áp dụng vào tình huống: ▪ Giải pháp và phương pháp luận (Max 30 điểm): Tối thiểu = điểm. ▪ Nhân sự chủ chốt (Max 60 điểm): Tối thiểu = điểm. 2. Quy định về Uy tín và Kinh nghiệm: Phạm Văn Bình Theo dõi Ủng hộ tác giả ◦ Quy định không bắt buộc phải thiết lập mức điểm tối thiểu đối với tiêu chuẩn Kinh nghiệm và năng lực (có thể quy định hoặc không),. ◦ Đối với Uy tín của nhà thầu: Đây là tiêu chí đánh giá dựa trên lịch sử đấu thầu và thực hiện hợp đồng (thường chiếm 5% tổng điểm). Nếu nhà thầu bị đánh giá uy tín thấp (ví dụ có hành vi vi phạm), nhà thầu sẽ bị trừ điểm hoặc nhận 0 điểm ở mục này. Tuy nhiên, quy định không bắt buộc phải đặt \"điểm sàn\" (điểm tối thiểu) cho mục Uy tín để loại nhà thầu ngay tại bước này. Nhà thầu có thể bị 0 điểm uy tín nhưng nếu các phần khác tốt và tổng điểm kỹ thuật 70 điểm thì vẫn có thể đạt,. Do đó, mức điểm tối thiểu cho Uy tín là 0 điểm là phù hợp. Kết luận: Phương án C (Giải pháp: 18; Nhân sự: 36; Uy tín: 0) là phương án tuân thủ đúng các tỷ lệ tối thiểu bắt buộc theo quy định."
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 380: chủ đầu tư a đang lập e-hsmt cho gói thầu dịch vụ tư vấn, tiêu chuẩn đánh giá về kỹ thuật sử dụng phương pháp kết hợp giữa kỹ thuật và giá (thang điểm 100), điểm yêu cầu tối thiểu về kỹ thuật là 70 điểm, trong đó quy định điểm tối đa đối với từng nội dung như sau: - kinh nghiệm và năng lực của nhà thầu: 5 điểm - uy tín của nhà thầu: 5 điểm - giải pháp và phương pháp luận: 30 điểm - nhân sự chủ chốt: 60 quy định nào sau đây về mức điểm yêu cầu tối thiểu về kỹ thuật đối với từng nội dung là phù hợp? a: kinh nghiệm và năng lực của nhà thầu: 3 điểm; uy tín của nhà thầu: 3 điểm; giải pháp và phương pháp luận: 18 điểm; nhân sự chủ chốt: 36 điểm b: kinh nghiệm và năng lực của nhà thầu: 3.5 điểm; uy tín của nhà thầu: 3,5 điểm; giải pháp và phương pháp luận: 21 điểm; nhân sự chủ chốt: 42 điểm c: kinh nghiệm và năng lực của nhà thầu: 3 điểm; uy tín của nhà thầu: 0 điểm; giải pháp và phương pháp luận: 18 điểm; nhân sự chủ chốt: 36 điểm d: kinh nghiệm và năng lực của nhà thầu: 3.5 điểm; uy tín của nhà thầu: 0 điểm; giải pháp và phương pháp luận: 21 điểm; nhân sự chủ chốt: 42 điểm đáp án: c lý giải: căn cứ vào mục 2.2 chương iii (tiêu chuẩn đánh giá về kỹ thuật) của mẫu số 6a e-hsmt tư vấn (ban hành kèm theo thông tư quy định chi tiết, ví dụ thông tư 06/2024/tt-bkhđt hoặc các quy định tương ứng trong văn bản hiện hành): 1. quy định về mức điểm tối thiểu bắt buộc: ◦ đối với các tiêu chuẩn giải pháp và phương pháp luận và nhân sự chủ chốt (và chuyển giao công nghệ nếu có), mức điểm yêu cầu tối thiểu không được quy định thấp hơn 60% điểm tối đa của tiêu chuẩn đó (hoặc 70% đối với gói thầu kỹ thuật cao),. ◦ áp dụng vào tình huống: ▪ giải pháp và phương pháp luận (max 30 điểm): tối thiểu = điểm. ▪ nhân sự chủ chốt (max 60 điểm): tối thiểu = điểm. 2. quy định về uy tín và kinh nghiệm: phạm văn bình theo dõi ủng hộ tác giả ◦ quy định không bắt buộc phải thiết lập mức điểm tối thiểu đối với tiêu chuẩn kinh nghiệm và năng lực (có thể quy định hoặc không),. ◦ đối với uy tín của nhà thầu: đây là tiêu chí đánh giá dựa trên lịch sử đấu thầu và thực hiện hợp đồng (thường chiếm 5% tổng điểm). nếu nhà thầu bị đánh giá uy tín thấp (ví dụ có hành vi vi phạm), nhà thầu sẽ bị trừ điểm hoặc nhận 0 điểm ở mục này. tuy nhiên, quy định không bắt buộc phải đặt \"điểm sàn\" (điểm tối thiểu) cho mục uy tín để loại nhà thầu ngay tại bước này. nhà thầu có thể bị 0 điểm uy tín nhưng nếu các phần khác tốt và tổng điểm kỹ thuật 70 điểm thì vẫn có thể đạt,. do đó, mức điểm tối thiểu cho uy tín là 0 điểm là phù hợp. kết luận: phương án c (giải pháp: 18; nhân sự: 36; uy tín: 0) là phương án tuân thủ đúng các tỷ lệ tối thiểu bắt buộc theo quy định."
    },
    {
        "num": "381",
        "question": "Câu 381: Giá gói thầu được cập nhật trong thời hạn bao nhiêu ngày trước ngày mở thầu nếu cần thiết?",
        "options": {
            "A": "A: 28 ngày",
            "B": "B: 18 ngày",
            "C": "C: 7 ngày",
            "D": "D: 7 ngày làm việc Đáp án: A Lý giải: Căn cứ vào khoản 1 Điều 18 Nghị định số 214/2025/NĐ-CP và điểm a khoản 2 Điều 39 Luật Đấu thầu: • Quy định nêu rõ: \"Giá gói thầu được cập nhật trong thời hạn 28 ngày trước ngày mở thầu nếu cần thiết\",. • Việc cập nhật này nhằm đảm bảo giá gói thầu phản ánh đúng mặt bằng giá thị trường tại thời điểm gần đóng thầu, giúp việc so sánh và xét duyệt trúng thầu chính xác hơn."
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 381: giá gói thầu được cập nhật trong thời hạn bao nhiêu ngày trước ngày mở thầu nếu cần thiết? a: 28 ngày b: 18 ngày c: 7 ngày d: 7 ngày làm việc đáp án: a lý giải: căn cứ vào khoản 1 điều 18 nghị định số 214/2025/nđ-cp và điểm a khoản 2 điều 39 luật đấu thầu: • quy định nêu rõ: \"giá gói thầu được cập nhật trong thời hạn 28 ngày trước ngày mở thầu nếu cần thiết\",. • việc cập nhật này nhằm đảm bảo giá gói thầu phản ánh đúng mặt bằng giá thị trường tại thời điểm gần đóng thầu, giúp việc so sánh và xét duyệt trúng thầu chính xác hơn."
    },
    {
        "num": "382",
        "question": "Câu 382: Hồ sơ mời sơ tuyển được phát hành như thế nào, thời gian chuẩn bị hồ sơ dự sơ tuyển tối thiểu là bao nhiêu ngày?",
        "options": {
            "A": "A: Phát hành miễn phí trên Hệ thống mạng đấu thầu quốc gia, thời gian chuẩn bị tối thiểu là 7 ngày làm việc",
            "B": "B: Phát hành trên Hệ thống mạng đấu thầu quốc gia với giá 110.000 đồng/hồ sơ, thời gian chuẩn bị tối thiểu là 9 ngày làm việc",
            "C": "C: Phát hành miễn phí trên Hệ thống mạng đấu thầu quốc gia, thời gian chuẩn bị tối thiểu là 9 ngày làm việc",
            "D": "D: Phát hành miễn phí trên Hệ thống mạng đấu thầu quốc gia, thời gian chuẩn bị tối thiểu là 9 ngày Đáp án: D Lý giải: Căn cứ vào điểm d khoản 1 Điều 25 Nghị định 214/2025/NĐ-CP và khoản 1 Điều 45 Luật Đấu thầu: 1. Hình thức phát hành: Hồ sơ mời sơ tuyển được phát hành miễn phí trên Hệ thống mạng đấu thầu quốc gia,. 2. Thời gian chuẩn bị: Thời gian chuẩn bị hồ sơ dự sơ tuyển tối thiểu là 09 ngày đối với đấu thầu trong nước (18 ngày đối với đấu thầu quốc tế) kể từ ngày đầu tiên hồ sơ mời sơ tuyển được phát hành đến ngày có thời điểm đóng thầu,. Lưu ý: Luật quy định là \"09 ngày\" (ngày dương lịch), không phải \"09 ngày làm việc\" như phương án C."
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 382: hồ sơ mời sơ tuyển được phát hành như thế nào, thời gian chuẩn bị hồ sơ dự sơ tuyển tối thiểu là bao nhiêu ngày? a: phát hành miễn phí trên hệ thống mạng đấu thầu quốc gia, thời gian chuẩn bị tối thiểu là 7 ngày làm việc b: phát hành trên hệ thống mạng đấu thầu quốc gia với giá 110.000 đồng/hồ sơ, thời gian chuẩn bị tối thiểu là 9 ngày làm việc c: phát hành miễn phí trên hệ thống mạng đấu thầu quốc gia, thời gian chuẩn bị tối thiểu là 9 ngày làm việc d: phát hành miễn phí trên hệ thống mạng đấu thầu quốc gia, thời gian chuẩn bị tối thiểu là 9 ngày đáp án: d lý giải: căn cứ vào điểm d khoản 1 điều 25 nghị định 214/2025/nđ-cp và khoản 1 điều 45 luật đấu thầu: 1. hình thức phát hành: hồ sơ mời sơ tuyển được phát hành miễn phí trên hệ thống mạng đấu thầu quốc gia,. 2. thời gian chuẩn bị: thời gian chuẩn bị hồ sơ dự sơ tuyển tối thiểu là 09 ngày đối với đấu thầu trong nước (18 ngày đối với đấu thầu quốc tế) kể từ ngày đầu tiên hồ sơ mời sơ tuyển được phát hành đến ngày có thời điểm đóng thầu,. lưu ý: luật quy định là \"09 ngày\" (ngày dương lịch), không phải \"09 ngày làm việc\" như phương án c."
    },
    {
        "num": "383",
        "question": "Câu 383: Chào giá trực tuyến theo quy trình rút gọn được áp dụng trong trường hợp nào?",
        "options": {
            "A": "A: Gói thầu mua sắm hàng hóa phải mua của hãng sản xuất cụ thể để bảo đảm tính tương thích về công nghệ, bản quyền với các trang thiết bị, máy móc, phần mềm, dịch vụ sẵn có có giá gói thầu là 20 tỷ đồng",
            "B": "B: Gói thầu cung cấp dịch vụ phi tư vấn phải mua của hãng sản xuất cụ thể để bảo đảm tính tương thích về công nghệ, bản quyền với các trang thiết bị, máy móc, phần mềm, dịch vụ sẵn có có giá gói thầu là 10 tỷ đồng Đáp án: D Lý giải: Căn cứ theo khoản 3 Điều 99 Nghị định số 214/2025/NĐ- CP quy định về các trường hợp áp dụng chào giá trực tuyến theo quy trình rút gọn: Phạm Văn Bình Theo dõi Ủng hộ tác giả",
            "C": "C: Gói thầu mua sắm hàng hóa có giá gói thầu không quá 05 tỷ đồng đối với dự án",
            "D": "D: Tất cả các phương án trên đều đúng 1. Theo hạn mức (Phương án C): Áp dụng cho gói thầu mua sắm hàng hóa, cung cấp dịch vụ phi tư vấn, xây lắp có giá gói thầu không quá 05 tỷ đồng đối với dự án (hoặc không quá 02 tỷ đồng đối với dự toán mua sắm). 2. Theo tính chất đặc thù (Phương án A và B): Áp dụng cho gói thầu mua sắm hàng hóa, cung cấp dịch vụ phi tư vấn phải mua của hãng sản xuất cụ thể để bảo đảm tính tương thích về công nghệ, bản quyền... và có nhiều nhà thầu có khả năng cung cấp. Đối với trường hợp này, Nghị định không quy định giới hạn về giá gói thầu (không bị khống chế mức 5 tỷ hay 2 tỷ). Do đó, các gói thầu 10 tỷ hay 20 tỷ đồng nếu đáp ứng điều kiện về tính tương thích và có nhiều nhà cung cấp thì vẫn được áp dụng. Vì cả 3 trường hợp nêu trong A, B, C đều phù hợp với quy định, nên đáp án D là chính xác."
        },
        "answer": "D",
        "explanation": "",
        "fullText": "câu 383: chào giá trực tuyến theo quy trình rút gọn được áp dụng trong trường hợp nào? a: gói thầu mua sắm hàng hóa phải mua của hãng sản xuất cụ thể để bảo đảm tính tương thích về công nghệ, bản quyền với các trang thiết bị, máy móc, phần mềm, dịch vụ sẵn có có giá gói thầu là 20 tỷ đồng b: gói thầu cung cấp dịch vụ phi tư vấn phải mua của hãng sản xuất cụ thể để bảo đảm tính tương thích về công nghệ, bản quyền với các trang thiết bị, máy móc, phần mềm, dịch vụ sẵn có có giá gói thầu là 10 tỷ đồng đáp án: d lý giải: căn cứ theo khoản 3 điều 99 nghị định số 214/2025/nđ- cp quy định về các trường hợp áp dụng chào giá trực tuyến theo quy trình rút gọn: phạm văn bình theo dõi ủng hộ tác giả c: gói thầu mua sắm hàng hóa có giá gói thầu không quá 05 tỷ đồng đối với dự án d: tất cả các phương án trên đều đúng 1. theo hạn mức (phương án c): áp dụng cho gói thầu mua sắm hàng hóa, cung cấp dịch vụ phi tư vấn, xây lắp có giá gói thầu không quá 05 tỷ đồng đối với dự án (hoặc không quá 02 tỷ đồng đối với dự toán mua sắm). 2. theo tính chất đặc thù (phương án a và b): áp dụng cho gói thầu mua sắm hàng hóa, cung cấp dịch vụ phi tư vấn phải mua của hãng sản xuất cụ thể để bảo đảm tính tương thích về công nghệ, bản quyền... và có nhiều nhà thầu có khả năng cung cấp. đối với trường hợp này, nghị định không quy định giới hạn về giá gói thầu (không bị khống chế mức 5 tỷ hay 2 tỷ). do đó, các gói thầu 10 tỷ hay 20 tỷ đồng nếu đáp ứng điều kiện về tính tương thích và có nhiều nhà cung cấp thì vẫn được áp dụng. vì cả 3 trường hợp nêu trong a, b, c đều phù hợp với quy định, nên đáp án d là chính xác."
    },
    {
        "num": "384",
        "question": "Câu 384: Đối với gói thầu dịch vụ xây dựng thuộc phạm vi điều chỉnh của Hiệp định CPTPP và tổ chức đấu thầu quốc tế, cơ quan mua sắm có thể áp dụng ưu đãi đối với nhà thầu nội khối nào?",
        "options": {
            "A": "A: Nhà thầu liên danh trong đó có thành viên liên danh là nhà thầu Nhật Bản và thành viên này đảm nhận từ 50% trở lên giá trị công việc của gói thầu",
            "B": "B: Nhà thầu liên danh trong đó có thành viên liên danh là nhà thầu nội khối và thành viên này đảm nhận từ 25% trở lên giá trị công việc của gói thầu",
            "C": "C: Nhà thầu liên danh trong đó có thành viên liên danh là nhà thầu Hoa Kỳ và thành viên này đảm nhận từ 50% trở lên giá trị công việc của gói thầu",
            "D": "D: Nhà thầu liên danh trong đó có thành viên liên danh là nhà thầu nội khối và thành viên này đảm nhận từ 40% trở lên giá trị công việc của gói thầu Đáp án: A Lý giải: Căn cứ vào điểm b khoản 2 Điều 17 Nghị định số 95/2020/NĐ-CP quy định về ưu đãi đối với nhà thầu nội khối khi đấu thầu quốc tế gói thầu thuộc phạm vi điều chỉnh của Hiệp định CPTPP: 1. Đối tượng ưu đãi: Đối với gói thầu dịch vụ xây dựng, đối tượng được hưởng ưu đãi khi tham gia đấu thầu quốc tế bao gồm: ◦ Nhà thầu nội khối tham dự thầu với tư cách độc lập hoặc liên danh với nhà thầu nội khối khác. ◦ Nhà thầu liên danh trong đó có thành viên liên danh là nhà thầu nội khối và thành viên này đảm nhận từ 50% trở lên giá trị công việc của gói thầu. 2. Phân tích các phương án: ◦ Phương án A: Nhật Bản là một Nước thành viên của Hiệp định CPTPP (nhà thầu nội khối). Tỷ lệ đảm nhận 50% trở lên là đúng quy định tại Điều 17. Do đó, A là đáp án đúng. ◦ Phương án B: Tỷ lệ 25% áp dụng cho ưu đãi đối với nhà thầu trong nước (Việt Nam) theo quy định tại Điều 16, không áp dụng cho quy định chung về ưu đãi nhà thầu nội khối (cần 50%) theo Điều 17. ◦ Phương án C: Hoa Kỳ không phải là thành viên của Hiệp định CPTPP, do đó nhà thầu Hoa Kỳ không được coi là nhà thầu nội khối. ◦ Phương án D: Tỷ lệ 40% không đúng với quy định (phải là 50%). Phạm Văn Bình Theo dõi Ủng hộ tác giả"
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 384: đối với gói thầu dịch vụ xây dựng thuộc phạm vi điều chỉnh của hiệp định cptpp và tổ chức đấu thầu quốc tế, cơ quan mua sắm có thể áp dụng ưu đãi đối với nhà thầu nội khối nào? a: nhà thầu liên danh trong đó có thành viên liên danh là nhà thầu nhật bản và thành viên này đảm nhận từ 50% trở lên giá trị công việc của gói thầu b: nhà thầu liên danh trong đó có thành viên liên danh là nhà thầu nội khối và thành viên này đảm nhận từ 25% trở lên giá trị công việc của gói thầu c: nhà thầu liên danh trong đó có thành viên liên danh là nhà thầu hoa kỳ và thành viên này đảm nhận từ 50% trở lên giá trị công việc của gói thầu d: nhà thầu liên danh trong đó có thành viên liên danh là nhà thầu nội khối và thành viên này đảm nhận từ 40% trở lên giá trị công việc của gói thầu đáp án: a lý giải: căn cứ vào điểm b khoản 2 điều 17 nghị định số 95/2020/nđ-cp quy định về ưu đãi đối với nhà thầu nội khối khi đấu thầu quốc tế gói thầu thuộc phạm vi điều chỉnh của hiệp định cptpp: 1. đối tượng ưu đãi: đối với gói thầu dịch vụ xây dựng, đối tượng được hưởng ưu đãi khi tham gia đấu thầu quốc tế bao gồm: ◦ nhà thầu nội khối tham dự thầu với tư cách độc lập hoặc liên danh với nhà thầu nội khối khác. ◦ nhà thầu liên danh trong đó có thành viên liên danh là nhà thầu nội khối và thành viên này đảm nhận từ 50% trở lên giá trị công việc của gói thầu. 2. phân tích các phương án: ◦ phương án a: nhật bản là một nước thành viên của hiệp định cptpp (nhà thầu nội khối). tỷ lệ đảm nhận 50% trở lên là đúng quy định tại điều 17. do đó, a là đáp án đúng. ◦ phương án b: tỷ lệ 25% áp dụng cho ưu đãi đối với nhà thầu trong nước (việt nam) theo quy định tại điều 16, không áp dụng cho quy định chung về ưu đãi nhà thầu nội khối (cần 50%) theo điều 17. ◦ phương án c: hoa kỳ không phải là thành viên của hiệp định cptpp, do đó nhà thầu hoa kỳ không được coi là nhà thầu nội khối. ◦ phương án d: tỷ lệ 40% không đúng với quy định (phải là 50%). phạm văn bình theo dõi ủng hộ tác giả"
    },
    {
        "num": "385",
        "question": "Câu 385: Một trong các nguyên tắc lập kế hoạch lựa chọn nhà thầu theo quy định tại Nghị định số 95/2020/NĐ-CP là?",
        "options": {
            "A": "A: Không ghi rõ số lượng gói thầu",
            "B": "B: Không được chia nhỏ gói thầu để tránh áp dụng Nghị định này",
            "C": "C: Phải ghi toàn bộ phương thức lựa chọn nhà thầu là đấu thầu qua mạng",
            "D": "D: Ghi thời gian bắt đầu tổ chức lựa chọn nhà thầu là ngày cụ thể trong năm Đáp án: B Lý giải: Căn cứ vào khoản 4 Điều 26 Nghị định số 95/2020/NĐ- CP quy định về nguyên tắc lập kế hoạch lựa chọn nhà thầu đối với các gói thầu thuộc phạm vi điều chỉnh của Hiệp định CPTPP: • \"Không được chia nhỏ gói thầu để tránh áp dụng Nghị định này\". Phân tích các phương án sai: • Phương án A sai: Kế hoạch lựa chọn nhà thầu phải ghi rõ số lượng gói thầu và nội dung của từng gói thầu (khoản 2 Điều 26). • Phương án D sai: Thời gian bắt đầu tổ chức lựa chọn nhà thầu được ghi rõ theo tháng hoặc quý trong năm, không yêu cầu ghi ngày cụ thể (khoản 6 Điều 29)"
        },
        "answer": "B",
        "explanation": "",
        "fullText": "câu 385: một trong các nguyên tắc lập kế hoạch lựa chọn nhà thầu theo quy định tại nghị định số 95/2020/nđ-cp là? a: không ghi rõ số lượng gói thầu b: không được chia nhỏ gói thầu để tránh áp dụng nghị định này c: phải ghi toàn bộ phương thức lựa chọn nhà thầu là đấu thầu qua mạng d: ghi thời gian bắt đầu tổ chức lựa chọn nhà thầu là ngày cụ thể trong năm đáp án: b lý giải: căn cứ vào khoản 4 điều 26 nghị định số 95/2020/nđ- cp quy định về nguyên tắc lập kế hoạch lựa chọn nhà thầu đối với các gói thầu thuộc phạm vi điều chỉnh của hiệp định cptpp: • \"không được chia nhỏ gói thầu để tránh áp dụng nghị định này\". phân tích các phương án sai: • phương án a sai: kế hoạch lựa chọn nhà thầu phải ghi rõ số lượng gói thầu và nội dung của từng gói thầu (khoản 2 điều 26). • phương án d sai: thời gian bắt đầu tổ chức lựa chọn nhà thầu được ghi rõ theo tháng hoặc quý trong năm, không yêu cầu ghi ngày cụ thể (khoản 6 điều 29)"
    },
    {
        "num": "386",
        "question": "Câu 386: Đối với gói thầu chỉ thuộc phạm vi điều chỉnh của Hiệp định CPTPP, thời điểm chấm dứt áp dụng ưu đãi trong nước là?",
        "options": {
            "A": "A: 14 tháng 01 năm 2038",
            "B": "B: 01 tháng 8 năm 2038",
            "C": "C: 14 tháng 01 năm 2044",
            "D": "D: 01 tháng 8 năm 2044 Đáp án: C Lý giải: Căn cứ vào khoản 4 Điều 15 Nghị định số 95/2020/NĐ-CP quy định về biện pháp trong thời kỳ chuyển đổi của Hiệp định CPTPP: • \"Kể từ ngày 14 tháng 01 năm 2044 trở đi, cơ quan mua sắm không được áp dụng các biện pháp ưu đãi trong nước đối với gói thầu thuộc phạm vi điều chỉnh của Nghị định này\". • Trước thời điểm này, Việt Nam được phép áp dụng các biện pháp ưu đãi trong nước theo lộ trình giảm dần (ví dụ: giai đoạn từ 2029 đến hết 13/01/2044, tổng giá trị ưu đãi không vượt quá 30% tổng giá hợp đồng)."
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 386: đối với gói thầu chỉ thuộc phạm vi điều chỉnh của hiệp định cptpp, thời điểm chấm dứt áp dụng ưu đãi trong nước là? a: 14 tháng 01 năm 2038 b: 01 tháng 8 năm 2038 c: 14 tháng 01 năm 2044 d: 01 tháng 8 năm 2044 đáp án: c lý giải: căn cứ vào khoản 4 điều 15 nghị định số 95/2020/nđ-cp quy định về biện pháp trong thời kỳ chuyển đổi của hiệp định cptpp: • \"kể từ ngày 14 tháng 01 năm 2044 trở đi, cơ quan mua sắm không được áp dụng các biện pháp ưu đãi trong nước đối với gói thầu thuộc phạm vi điều chỉnh của nghị định này\". • trước thời điểm này, việt nam được phép áp dụng các biện pháp ưu đãi trong nước theo lộ trình giảm dần (ví dụ: giai đoạn từ 2029 đến hết 13/01/2044, tổng giá trị ưu đãi không vượt quá 30% tổng giá hợp đồng)."
    },
    {
        "num": "387",
        "question": "Câu 387: Một nhà thầu EU tham gia đấu thầu quốc tế gói thầu mua sắm hàng hóa thuộc Hiệp định EVFTA có chi phí sản xuất hàng hóa tại nước thành viên là 45%, gói thầu có áp dụng ưu đãi đối với hàng hóa từ các nước thành viên. Nhà thầu này có được hưởng ưu đãi không?",
        "options": {
            "A": "A: Không được hưởng ưu đãi vì chi phí sản xuất hàng hóa tại các nước thành viên dưới 50%",
            "B": "B: Được hưởng ưu đãi vì có chi phí sản xuất hàng hóa tại nước thành viên",
            "C": "C: Được hưởng ưu đãi vì tổng chi phí tại nước thành viên là 45%",
            "D": "D: Không đủ thông tin để xác định tính chất phức tạp của gói thầu Đáp án: A Lý giải: Căn cứ vào quy định về ưu đãi đối với hàng hóa, nhà thầu nội khối khi đấu thầu quốc tế (được quy định tại khoản 2 Điều 17 Nghị định số 95/2020/NĐ-CP hướng dẫn Hiệp định CPTPP và được áp dụng tương tự theo nguyên tắc ưu đãi của Hiệp định EVFTA trong các văn bản hướng dẫn liên quan): 1. Điều kiện hưởng ưu đãi: Đối với gói thầu mua sắm hàng hóa tổ chức đấu thầu quốc tế, nhà thầu được hưởng ưu đãi khi cung cấp hàng hóa có chi phí sản xuất tại các Nước thành viên chiếm tỷ lệ từ 50% trở lên. 2. Áp dụng vào tình huống: Nhà thầu có chi phí sản xuất hàng hóa tại nước thành viên là 45%. ◦ Vì 45% < 50%, nên hàng hóa này không đáp ứng điều kiện về tỷ lệ chi phí sản xuất nội khối để được hưởng ưu đãi. Do đó, phương án A là chính xác."
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 387: một nhà thầu eu tham gia đấu thầu quốc tế gói thầu mua sắm hàng hóa thuộc hiệp định evfta có chi phí sản xuất hàng hóa tại nước thành viên là 45%, gói thầu có áp dụng ưu đãi đối với hàng hóa từ các nước thành viên. nhà thầu này có được hưởng ưu đãi không? a: không được hưởng ưu đãi vì chi phí sản xuất hàng hóa tại các nước thành viên dưới 50% b: được hưởng ưu đãi vì có chi phí sản xuất hàng hóa tại nước thành viên c: được hưởng ưu đãi vì tổng chi phí tại nước thành viên là 45% d: không đủ thông tin để xác định tính chất phức tạp của gói thầu đáp án: a lý giải: căn cứ vào quy định về ưu đãi đối với hàng hóa, nhà thầu nội khối khi đấu thầu quốc tế (được quy định tại khoản 2 điều 17 nghị định số 95/2020/nđ-cp hướng dẫn hiệp định cptpp và được áp dụng tương tự theo nguyên tắc ưu đãi của hiệp định evfta trong các văn bản hướng dẫn liên quan): 1. điều kiện hưởng ưu đãi: đối với gói thầu mua sắm hàng hóa tổ chức đấu thầu quốc tế, nhà thầu được hưởng ưu đãi khi cung cấp hàng hóa có chi phí sản xuất tại các nước thành viên chiếm tỷ lệ từ 50% trở lên. 2. áp dụng vào tình huống: nhà thầu có chi phí sản xuất hàng hóa tại nước thành viên là 45%. ◦ vì 45% < 50%, nên hàng hóa này không đáp ứng điều kiện về tỷ lệ chi phí sản xuất nội khối để được hưởng ưu đãi. do đó, phương án a là chính xác."
    },
    {
        "num": "388",
        "question": "Câu 388: Gói thầu thuộc phạm vi điều chỉnh của Hiệp định CPTPP mua sắm hàng hóa thông dụng, sẵn có trên thị trường với đặc tính kỹ thuật được tiêu chuẩn hóa, tương đương nhau về chất lượng và có giá gói thầu không quá 10 tỷ đồng thì thời gian chuẩn bị hồ sơ dự thầu tối thiểu là?",
        "options": {
            "A": "A: 10 ngày",
            "B": "B: 15 ngày",
            "C": "C: 20 ngày",
            "D": "D: 25 ngày Đáp án: A Lý giải: Căn cứ vào khoản 4 Điều 13 Nghị định số 95/2020/NĐ-CP quy định về thời gian trong quá trình lựa chọn nhà thầu đối với gói thầu thuộc phạm vi điều chỉnh của Hiệp định CPTPP: Thời gian chuẩn bị hồ sơ dự thầu tối thiểu là 10 ngày nếu thuộc trường hợp: \"Gói thầu mua sắm hàng hóa thông dụng, sẵn có trên thị trường với đặc tính kỹ thuật được tiêu chuẩn hóa, tương đương nhau về chất lượng và có giá gói thầu không quá 10 tỷ đồng\""
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 388: gói thầu thuộc phạm vi điều chỉnh của hiệp định cptpp mua sắm hàng hóa thông dụng, sẵn có trên thị trường với đặc tính kỹ thuật được tiêu chuẩn hóa, tương đương nhau về chất lượng và có giá gói thầu không quá 10 tỷ đồng thì thời gian chuẩn bị hồ sơ dự thầu tối thiểu là? a: 10 ngày b: 15 ngày c: 20 ngày d: 25 ngày đáp án: a lý giải: căn cứ vào khoản 4 điều 13 nghị định số 95/2020/nđ-cp quy định về thời gian trong quá trình lựa chọn nhà thầu đối với gói thầu thuộc phạm vi điều chỉnh của hiệp định cptpp: thời gian chuẩn bị hồ sơ dự thầu tối thiểu là 10 ngày nếu thuộc trường hợp: \"gói thầu mua sắm hàng hóa thông dụng, sẵn có trên thị trường với đặc tính kỹ thuật được tiêu chuẩn hóa, tương đương nhau về chất lượng và có giá gói thầu không quá 10 tỷ đồng\""
    },
    {
        "num": "389",
        "question": "Câu 389: Đối với gói thầu thuộc phạm vi điều chỉnh của Hiệp định EVFTA tổ chức đấu thầu quốc tế, có áp dụng ưu đãi đối với hàng hóa, nhà thầu nội khối, một trong các nguyên tắc ưu đãi là?",
        "options": {
            "A": "A: Sau khi tính ưu đãi, nếu các hồ sơ dự thầu xếp hạng ngang nhau thì ưu tiên cho nhà thầu sử dụng nhiều lao động nội khối hơn (tính trên giá trị tiền lương, tiền công chi trả)",
            "B": "B: Sau khi tính ưu đãi, nếu các hồ sơ dự thầu xếp hạng ngang nhau thì ưu tiên cho nhà thầu có đề xuất chi phí nội khối thấp hơn.",
            "C": "C: Nhà thầu được hưởng tất cả các ưu đãi thuộc đối tượng áp dụng",
            "D": "D: Sau khi tính ưu đãi, nếu các hồ sơ dự thầu xếp hạng ngang nhau thì ưu tiên cho nhà thầu có đề xuất chi phí nội khối ít chênh lệch nhất so với yêu cầu của hồ sơ mời thầu Đáp án: A. Sau khi tính ưu đãi, nếu các hồ sơ dự thầu xếp hạng ngang nhau thì ưu tiên cho nhà thầu sử dụng nhiều lao động nội khối hơn (tính trên giá trị tiền lương, tiền công chi trả) Lý giải: Căn cứ vào điểm c khoản 3 Điều 17 Nghị định số 95/2020/NĐ-CP (quy định về ưu đãi đối với hàng hóa, nhà thầu nội khối khi đấu thầu quốc tế cho các gói thầu thuộc phạm vi điều chỉnh của Hiệp định CPTPP và được áp dụng tương tự cho EVFTA trong các nguyên tắc đấu thầu nội khối/quốc tế theo các văn bản hướng dẫn liên quan): • \"Trường hợp sau khi tính ưu đãi, nếu các hồ sơ dự thầu, hồ sơ đề xuất xếp hạng ngang nhau thì ưu tiên cho nhà thầu có đề xuất chi phí nội khối cao hơn hoặc sử dụng nhiều lao động Phạm Văn Bình Theo dõi Ủng hộ tác giả nội khối hơn (tính trên giá trị tiền lương, tiền công chi trả)\". Phân tích các phương án sai: • B sai: Phải là ưu tiên cho nhà thầu có đề xuất chi phí nội khối cao hơn (để khuyến khích sử dụng nguồn lực trong khối), không phải thấp hơn. • C sai: Theo điểm a khoản 3 Điều 17, nếu nhà thầu thuộc đối tượng được áp dụng nhiều hơn một loại ưu đãi thì khi tính ưu đãi chỉ được hưởng một loại ưu đãi cao nhất. • D sai: Không có quy định về tiêu chí \"ít chênh lệch nhất\"."
        },
        "answer": "A",
        "explanation": "",
        "fullText": "câu 389: đối với gói thầu thuộc phạm vi điều chỉnh của hiệp định evfta tổ chức đấu thầu quốc tế, có áp dụng ưu đãi đối với hàng hóa, nhà thầu nội khối, một trong các nguyên tắc ưu đãi là? a: sau khi tính ưu đãi, nếu các hồ sơ dự thầu xếp hạng ngang nhau thì ưu tiên cho nhà thầu sử dụng nhiều lao động nội khối hơn (tính trên giá trị tiền lương, tiền công chi trả) b: sau khi tính ưu đãi, nếu các hồ sơ dự thầu xếp hạng ngang nhau thì ưu tiên cho nhà thầu có đề xuất chi phí nội khối thấp hơn. c: nhà thầu được hưởng tất cả các ưu đãi thuộc đối tượng áp dụng d: sau khi tính ưu đãi, nếu các hồ sơ dự thầu xếp hạng ngang nhau thì ưu tiên cho nhà thầu có đề xuất chi phí nội khối ít chênh lệch nhất so với yêu cầu của hồ sơ mời thầu đáp án: a. sau khi tính ưu đãi, nếu các hồ sơ dự thầu xếp hạng ngang nhau thì ưu tiên cho nhà thầu sử dụng nhiều lao động nội khối hơn (tính trên giá trị tiền lương, tiền công chi trả) lý giải: căn cứ vào điểm c khoản 3 điều 17 nghị định số 95/2020/nđ-cp (quy định về ưu đãi đối với hàng hóa, nhà thầu nội khối khi đấu thầu quốc tế cho các gói thầu thuộc phạm vi điều chỉnh của hiệp định cptpp và được áp dụng tương tự cho evfta trong các nguyên tắc đấu thầu nội khối/quốc tế theo các văn bản hướng dẫn liên quan): • \"trường hợp sau khi tính ưu đãi, nếu các hồ sơ dự thầu, hồ sơ đề xuất xếp hạng ngang nhau thì ưu tiên cho nhà thầu có đề xuất chi phí nội khối cao hơn hoặc sử dụng nhiều lao động phạm văn bình theo dõi ủng hộ tác giả nội khối hơn (tính trên giá trị tiền lương, tiền công chi trả)\". phân tích các phương án sai: • b sai: phải là ưu tiên cho nhà thầu có đề xuất chi phí nội khối cao hơn (để khuyến khích sử dụng nguồn lực trong khối), không phải thấp hơn. • c sai: theo điểm a khoản 3 điều 17, nếu nhà thầu thuộc đối tượng được áp dụng nhiều hơn một loại ưu đãi thì khi tính ưu đãi chỉ được hưởng một loại ưu đãi cao nhất. • d sai: không có quy định về tiêu chí \"ít chênh lệch nhất\"."
    },
    {
        "num": "390",
        "question": "Câu 390: Đối với gói thầu mua sắm hàng hóa áp dụng đấu thầu rộng rãi, trong hồ sơ dự thầu nhà thầu không đề xuất cụ thể ký mã hiệu, nhãn hiệu, xuất xứ, hãng sản xuất thì xử lý như thế nào?",
        "options": {
            "A": "A: Chủ đầu tư yêu cầu nhà thầu làm rõ các thông tin này để làm cơ sở đánh giá trên cơ sở không được thay đổi giá dự thầu",
            "B": "B: Tổ chuyên gia căn cứ theo cataloge, đề xuất kỹ thuật kèm theo để làm cơ sở đánh giá",
            "C": "C: Hồ sơ dự thầu của nhà thầu không được xem xét, đánh giá",
            "D": "D: Tiếp tục đánh giá hồ sơ dự thầu, trường hơp nhà thầu trúng thầu thì yêu cầu nhà thầu bổ sung, làm rõ các thông tin này"
        },
        "answer": "C",
        "explanation": "",
        "fullText": "câu 390: đối với gói thầu mua sắm hàng hóa áp dụng đấu thầu rộng rãi, trong hồ sơ dự thầu nhà thầu không đề xuất cụ thể ký mã hiệu, nhãn hiệu, xuất xứ, hãng sản xuất thì xử lý như thế nào? a: chủ đầu tư yêu cầu nhà thầu làm rõ các thông tin này để làm cơ sở đánh giá trên cơ sở không được thay đổi giá dự thầu b: tổ chuyên gia căn cứ theo cataloge, đề xuất kỹ thuật kèm theo để làm cơ sở đánh giá c: hồ sơ dự thầu của nhà thầu không được xem xét, đánh giá d: tiếp tục đánh giá hồ sơ dự thầu, trường hơp nhà thầu trúng thầu thì yêu cầu nhà thầu bổ sung, làm rõ các thông tin này"
    }
];