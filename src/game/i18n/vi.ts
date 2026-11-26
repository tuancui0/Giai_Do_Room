/* Bản dịch tiếng Việt — áp dụng chồng lên dữ liệu tiếng Anh (xem i18n/index.ts). */
import { caesar, CIPHER_SHIFT } from '../data/puzzles';

// Câu đố mật mã được thiết kế lại cho tiếng Việt: bản rõ không dấu, đáp án là THAN (than hồng).
export const VI_CIPHER_PLAIN = 'N CAT GIU BI MAT TRONG TU NAY. O KHOA CHI NHAN THU VAN CON RUC DO SAU KHI NGON LUA DA TAT.';
export const VI_CIPHER_TEXT = caesar(VI_CIPHER_PLAIN, CIPHER_SHIFT);

const L1 = 'Elias — nếu anh đang đọc những dòng này, thì ngôi nhà vẫn còn giữ anh lại. Em hiểu anh mà. Anh sẽ ngồi trong phòng em và vặn ngược chiếc đồng hồ.';
const L2 = 'Em chưa bao giờ sợ đám cháy. Em sợ cái cách anh nhìn cái tủ điện, như thể nó là bản án dành cho anh.';
const L3 = 'Anh không cẩu thả. Anh chỉ mệt, và kiêu hãnh, và cố giữ để chúng ta không mất ngôi nhà. Chỉ có vậy thôi.';
const L4 = 'Hãy để chiếc đồng hồ đứng yên. Mở cửa ra đi. Em sẽ ở trong mọi căn phòng mà anh nhớ đến bằng sự dịu dàng. — N.';

const MATTRESS = { label: 'Sờ xuống dưới đệm' };

export const VI = {
  items: {
    'brass-key': { name: 'Chìa khóa đồng nhỏ', text: 'Nó được dán bên trong nắp sau đồng hồ. Tay cầm đã mòn nhẵn vì ngón cái. Nó vừa với một thứ gì đó nhỏ.' },
    pages: { name: 'Những trang nhật ký bị xé', text: 'Năm trang giấy rời, nét chữ tròn và cẩn thận. Không theo thứ tự. Chúng thuộc về cuốn nhật ký.' },
    'photo-a': { name: 'Tấm ảnh (nửa trái)', text: 'Một cô bé đội vương miện giấy đang thổi nến. Tấm ảnh bị xé thẳng xuống giữa.' },
    'photo-b': { name: 'Tấm ảnh (nửa phải)', text: 'Bờ vai một người đàn ông và ống tay áo khoác xám. Bị xé dọc chính giữa. Mép rách trông như sẽ khớp với một nửa khác.' },
    photo: { name: 'Tấm ảnh sinh nhật', text: 'Đã liền lại. Một cô bé đội vương miện giấy, sau lưng là một người đàn ông mặc áo khoác xám, đang cười với ai đó ngoài khung hình. Mặt sau: “N. — 17. E. hứa sẽ sửa đèn trước bữa tiệc.”' },
    'observation-key': { name: 'Chìa khóa gắn thẻ “QS.”', text: 'Một chiếc chìa dài trên tấm thẻ đỏ. Thẻ ghi QS. bằng nét chữ của bạn. Bạn không biết vì sao mình biết điều đó.' },
    tape: { name: 'Cuộn băng', text: 'Một cuộn băng từ khổ một phần tư inch. Nhãn: “cho E. — mặt A: bài hát. mặt B: đừng.”' },
  },

  clues: {
    'c-voice': { title: 'Giọng nói trong loa', text: '“Ký ức của bạn chính là lý do bạn không thể rời đi.” Giọng một người đàn ông, rất gần, mệt mỏi. Nó phát ra từ một chiếc loa mà bạn không tìm thấy.' },
    'diary-last': { title: 'Nhật ký — trang cuối còn dính lại', text: 'Chuông báo khói đánh thức mình. Mình nhìn chiếc đồng hồ cạnh giường, nó chỉ đúng hai giờ. Từ hôm bố làm rơi, nó luôn chạy chậm mười bốn phút, và chẳng ai sửa cả, nên thật ra lúc đó đã muộn hơn thế. Mình ngửi thấy mùi khét. Mình sẽ ra cửa.' },
    'coat-tag': { title: 'Chiếc áo khoác xám', text: 'Một chiếc áo khoác dạ xám của đàn ông, quá rộng so với căn phòng này. Trong lớp lót có khâu một mác tên bằng chữ in hoa: E. WARD.' },
    'phone-1': { title: 'Tin nhắn — số lạ', text: '“Ngày trước. Rồi mới đến tháng. Cô ấy luôn viết ngày tháng như vậy.”' },
    'phone-2': { title: 'Tin nhắn — số lạ', text: '“Mỗi trang bạn xếp lại đúng thứ tự là một đêm bạn đã từng sống.”' },
    'phone-3': { title: 'Tin nhắn — số lạ', text: '“Hắn đã nói dối cô ấy. Bạn vẫn nghĩ ‘hắn’ là người khác.”' },
    'phone-4': { title: 'Tin nhắn — số lạ', text: '“Số máy bạn cứ thấy không tồn tại vì chính bạn đã hủy nó. Đó là số của bạn.”' },
    d1: { title: 'Trang nhật ký — “cơn bão”', text: 'Cơn bão đổ vào nhà ngày 9 tháng 10. Mất điện suốt hai ngày liền. E. thắp hết số nến trong nhà và nói nỗi sợ chỉ là dây điện chập trong đầu thôi.' },
    d2: { title: 'Trang nhật ký — “cuộn dây”', text: 'Điện có lại đúng hôm cơn bão chịu buông tha chúng mình — hai ngày sau khi nó ập tới. Ngay chiều hôm đó E. mang về một cuộn dây điện và không chịu nói để làm gì.' },
    d3: { title: 'Trang nhật ký — “người thợ điện”', text: 'Ngày hôm sau hôm có cuộn dây, một thợ điện tới. E. bảo ông ấy đã xuống sửa tủ điện đàng hoàng. E. bảo giờ nó là đồ tốt nhất cả phố. Mình không thấy ông ấy ra về.' },
    d4: { title: 'Trang nhật ký — “tiếng vo ve”', text: 'Ngày hôm sau hôm thợ điện tới, E. bảo mọi thứ ổn rồi và bảo mình đừng hỏi nữa. Đến đêm, tường phòng mình bắt đầu vo ve, rất trầm, như một hơi thở bị nín lại.' },
    d5: { title: 'Trang nhật ký — “quá nửa đêm”', text: 'Đã quá nửa đêm, vậy là sang ngày mới rồi. Tiếng vo ve còn to hơn cả cơn bão. Mình đã thu một lời nhắn cho E. vào máy ghi âm của anh ấy. Mong anh ấy nghe trước khi đi ngủ.' },
    'diary-date': { title: 'Cuốn nhật ký đã ghép lại', text: 'Theo đúng thứ tự, các trang đi từ cơn bão (ngày 9 tháng 10) đến một đêm bắt đầu sau nửa đêm — năm ngày sau đó. Cuốn nhật ký kết thúc vào ngày 14 tháng 10.' },
    'c-receipt': { title: 'Hóa đơn — Cửa hàng ngũ kim Harlow', text: '11/10. 1 cuộn dây đồng 2,5 mm². 1 cầu chì sứ 30 A. Trả tiền mặt. Ký tên: E. Ward.' },
    'c-wallet': { title: 'Chiếc ví dưới tấm lót bàn', text: 'Một bằng lái xe: ELIAS WARD. Ảnh đã bị cào nát bằng chìa khóa. Gấp phía sau là một tấm ảnh học sinh: “Nora Ward — lớp 12.”' },
    'c-cipher': { title: 'Lá thư mật mã của em gái', text: 'Dòng chữ thường ở đầu thư: “Lùi mỗi chữ cái lại bằng số phút trên chiếc đồng hồ đã dừng.” Bên dưới là một khối chữ vô nghĩa.' },
    'c-notes': { title: 'Ghi chú trên bảng ghim', text: 'Nét chữ con gái trên các tấm thẻ: “Trò chơi cầu thang: 2, 6, 12, 20, 30 … Anh luôn bỏ cuộc trước hai số tiếp theo.” Có người viết thêm bên dưới, ấn bút rất mạnh: “Két sắt cần hai số tiếp theo.”' },
    'c-inspect': { title: 'Biên bản kiểm tra điện — 3 tháng 8', text: 'Nguồn điện: 230 V. Tải đo được của từng mạch — HÀNH LANG (đèn): 1150 W. PHÒNG NGỦ: 2300 W. BẾP: 3450 W. MÁY SƯỞI tầng hầm: 4600 W. Mỗi mạch phải dùng cầu chì đúng bằng dòng định mức (tải ÷ điện áp), tuyệt đối không cao hơn. Cầu dao số 3 đang hỏng: phải cách ly. Khuyến nghị: thay tủ điện. Chủ nhà trả lời: từ chối. Ký tên — E. Ward.' },
    'c-elec': { title: 'Thư — Công ty điện Harlow, 12 tháng 10', text: 'Gửi chủ nhà. Hôm nay chúng tôi đã đến và từ chối nhận việc. Chúng tôi không hề động vào tủ điện của ông. Lời khuyên của chúng tôi vẫn vậy: hãy thay nó. Đừng lắp cầu chì lớn hơn để khỏi bị nhảy — nhà cháy là vì thế đấy.' },
    'c-cam-symbols': { title: 'Vỏ camera', text: 'Mỗi vỏ camera có một ký hiệu được khắc vào. CAM 1 — □. CAM 2 — △. CAM 3 — ◯. CAM 4 — ✕.' },
    'c-feeds': { title: 'Đoạn ghi hình — 14 tháng 10', text: 'CAM 1, hành lang phòng ngủ: 02:03:41. CAM 2, phòng làm việc: 01:52:09. CAM 3, chính căn phòng này: 02:09:27. CAM 4, cầu thang xuống hầm: 02:13:18. Cùng một bóng người mặc áo khoác xám trong mọi khung hình.' },
    'c-tape-b': { title: 'Băng — mặt B', text: 'Giọng của chính bạn, thu nhiều tháng sau đó, lè nhè: “Đừng cố nhớ nữa. Ký ức của mày chính là lý do mày không thể rời đi. Cứ nói đi nói lại cho đến khi nó thành sự thật.”' },
    'c-reflection': { title: 'Tấm kính một chiều', text: 'Bóng phản chiếu trong tấm kính quan sát đang mặc áo khoác xám. Bạn không mặc áo khoác.' },
    'c-stairs': { title: 'Cầu thang xuống hầm', text: 'Bạn vô thức đếm từng bậc khi bước xuống. Mười một.' },
    'c-rules': { title: 'Tấm biển đồng trên tủ điện', text: 'Khắc bằng đúng kiểu chữ in hoa như trên mác áo: 1. KHÔNG BAO GIỜ BẬT CÁI ĐANG HỎNG. 2. ĐÚNG BA CÁI BẬT. 3. MỘT VÀ HAI KHÔNG BAO GIỜ CÙNG BẬT. 4. NẾU BẬT BỐN THÌ PHẢI BẬT NĂM. 5. SÁU CHỈ BẬT KHI MỘT ĐANG TẮT. 6. TỔNG SỐ CỦA CÁC CẦU DAO ĐANG BẬT BẰNG SỐ BẬC CẦU THANG.' },
    'letter-1': { title: 'Mảnh thư I', text: L1 },
    'letter-2': { title: 'Mảnh thư II', text: L2 },
    'letter-3': { title: 'Mảnh thư III', text: L3 },
    'letter-4': { title: 'Mảnh thư IV', text: L4 },
    'm-inspect': { title: 'Ký ức — chữ ký', stamp: 'Tháng Tám', text: 'Một thanh tra ngồi ở bàn bếp, đẩy tờ giấy về phía bạn. “Nó sẽ cháy nếu anh lắp cầu chì quá cỡ cho cái máy sưởi đó.” Bạn ký cam kết sẽ thay tủ điện. Bạn chưa bao giờ định làm thế.' },
    'm-rewire': { title: 'Ký ức — lời nói dối', stamp: 'Ngày người thợ điện bỏ về', text: 'Người thợ điện từ chối rồi lái xe đi. Đêm đó bạn tự đi lại dây tủ điện và nói với Nora rằng có thợ đã sửa đàng hoàng. Nói vậy dễ hơn là thừa nhận bạn không đủ sức để sai.' },
    'm-fuse': { title: 'Ký ức — con số ba mươi', stamp: 'Đêm hôm trước', text: 'Máy sưởi cứ nhảy cầu dao. Bạn lấy cầu chì ba mươi ampe từ túi áo khoác và ấn nó vào ổ dành cho loại hai mươi. Nó thôi nhảy. Bạn đi ngủ, hài lòng.' },
    'm-tape': { title: 'Ký ức — giọng cô ấy', stamp: '01:40', text: 'Giọng Nora trong máy ghi âm của bạn: “Elias, tường đang vo ve. Anh xuống xem đi. Làm ơn.” Bạn đã nghe. Bạn bực vì con bé vẫn không tin tay nghề của mình.' },
    'm-route': { title: 'Ký ức — quãng đường', stamp: '01:52 – 02:13', text: 'Phòng làm việc. Cửa phòng cô ấy — bạn đứng ngoài và không gõ cửa. Căn phòng đầy màn hình mà bạn dựng lên cho yên tâm. Rồi đến cầu thang xuống hầm, mười một bậc.' },
    'm-fire': { title: 'Ký ức — chiếc đồng hồ', stamp: '02:14', text: 'Hai giờ mười bốn phút. Mạch máy sưởi chập trong một tia sáng trắng. Chuông báo. Đồng hồ của cô ấy dừng lại. Bạn ở dưới hầm. Cô ấy ở trên lầu.' },
  },

  puzzles: {
    p1: {
      title: 'Chiếc đồng hồ chạy ngược', kind: 'Thời gian · Suy luận',
      prompt: 'Kim đồng hồ quay ngược cho đến khi bạn chạm vào. Một dòng chữ khắc trên viền: “Hãy chỉnh ta về lúc nó thật sự xảy ra.”',
      nudges: { '2:0': 'Chiếc đồng hồ đồng ý với bạn. Vấn đề là ở đó — nó chưa bao giờ biết mình sai.' },
      wrong: ['Kim khớp vào vị trí, rồi lại trôi ngược.', 'Đâu đó sau bức tường, một chiếc đồng hồ khác tích một tiếng. Chưa phải.', 'Viền đồng hồ vẫn đóng. Dòng chữ khắc dường như nhiều vết hơn lúc nãy.'],
      hints: ['Trang cuối còn dính lại của cuốn nhật ký có nhắc đến chiếc đồng hồ này.', 'Cô ấy đọc giờ trên chiếc đồng hồ này — nhưng cũng nói nó luôn sai thế nào.', 'Đồng hồ chỉ 2:00 và chạy chậm mười bốn phút. Hãy chỉnh về giờ thật.'],
      reveal: 'Kim khóa lại ở 2:14 và thôi quay. Nắp sau đồng hồ bật mở: một chiếc chìa khóa đồng nhỏ được dán ở đó.\n\nVà một mùi bạn biết từ đâu đó: bụi nóng, nhựa chảy. Hai giờ mười bốn phút. Lúc ấy bạn còn thức. Bạn không ở trong căn phòng này.',
    },
    p2: {
      title: 'Những trang bị xé', kind: 'Trình tự',
      prompt: 'Năm trang giấy bị xé khỏi cuốn nhật ký. Hãy xếp chúng lại theo thứ tự đã được viết. Cuốn nhật ký chỉ nhận lại khi các ngày nối tiếp nhau.',
      wrong: ['Gáy sách không nhận. Có những ngày không chịu nối tiếp nhau.', 'Sợi chỉ bị vướng. Hãy đọc xem mỗi trang nhắc đến trang nào trước nó.'],
      hints: ['Chỉ có một trang ghi ngày thật. Mọi trang khác đều là “ngày hôm sau” của một chuyện gì đó.', 'Cơn bão đến trước. Mỗi trang còn lại đều nêu sự việc mà nó đi sau.', 'Cơn bão → cuộn dây → người thợ điện → tiếng vo ve → quá nửa đêm.'],
      reveal: 'Các trang trượt về chỗ cũ và cuốn nhật ký tự khép lại vì sức nặng của chính nó. Bão ngày 9 tháng 10. Hai ngày. Hôm sau. Hôm sau nữa. Quá nửa đêm.\n\nĐêm cuối cùng của cuốn nhật ký là ngày 14 tháng 10.\n\nNó không giống nét chữ của bạn. Bạn tự nhủ nét chữ thì có thể thay đổi.',
    },
    p3: {
      title: 'Bàn phím số', kind: 'Mã số · Đối chiếu',
      prompt: 'Một bàn phím bốn chữ số trên cánh cửa thép. Các phím đều mòn, nhưng phím này không mòn hơn phím kia. Có người đã gõ một ngày tháng ở đây rất nhiều lần.',
      nudges: { '1014': 'Ổ khóa cân nhắc. Nó muốn ngày tháng theo cách cô ấy viết.', '0214': 'Giờ không phải là ngày. Ổ khóa muốn ngày.', '0910': 'Đó là lúc mọi chuyện bắt đầu. Cánh cửa muốn lúc nó kết thúc.' },
      wrong: ['Một tiếng tách khô khốc. Đèn đỏ nháy một lần rồi tắt.', 'Cánh cửa không nhúc nhích. Bàn phím ấm, như thể vừa có người dùng.'],
      hints: ['Cánh cửa nhớ đêm cuối cùng của cuốn nhật ký.', 'Ghép lại cuốn nhật ký để biết nó kết thúc vào ngày nào. Chiếc điện thoại cho bạn biết cô ấy viết ngày tháng ra sao.', 'Ngày trước, tháng sau: ngày 14 của tháng thứ 10.'],
      reveal: 'Mười bốn. Mười. Chốt cửa rút lại với một âm thanh như tiếng thở ra.\n\nBạn nhận ra căn phòng mình tỉnh dậy là phòng của một cô gái. Một chiếc vương miện giấy trên kệ. Những ngôi sao dạ quang. Bạn là một người đàn ông trưởng thành. Bạn không biết mình đã ngủ trên giường của ai.',
    },
    p4: {
      title: 'Mật mã của em gái', kind: 'Mật mã',
      prompt: 'Tủ hồ sơ có một ổ khóa bốn vòng chữ cái. Lá thư mật mã trên bàn được viết cho người sẽ mở nó.',
      config: { text: VI_CIPHER_TEXT, instruction: '“Lùi mỗi chữ cái lại bằng số phút trên chiếc đồng hồ đã dừng.”', letters: 4 },
      solution: ['THAN', 'HONG'],
      nudges: { KHOI: 'Khói không rực đỏ. Đọc lại dòng cuối.', CHAY: 'Cháy là chuyện đã qua. Ổ khóa hỏi thứ còn lại sau ngọn lửa.', SANG: 'Không phải ánh sáng của ngọn đèn. Thứ này âm ỉ, đỏ, và còn nóng.' },
      wrong: ['Các vòng chữ kẹt cứng.', 'Không gì cả. Ổ khóa lạnh hơn cả căn phòng.'],
      hints: ['Số bước dịch nằm trên chiếc đồng hồ bạn đã chỉnh ở phòng đầu tiên.', 'Lùi lại 14. Rồi đọc xem ổ khóa “chỉ nhận” thứ gì.', 'Thứ gì vẫn rực đỏ sau khi ngọn lửa đã tắt? Than hồng — bốn chữ cái: THAN.'],
      reveal: 'T-H-A-N. Ngăn kéo trượt ra. Bên trong: một biên bản kiểm tra điện, một lá thư của thợ điện, và nửa tấm ảnh.\n\nBiên bản có chữ ký của chủ ngôi nhà. E. Ward. Cùng cái tên trên chiếc áo khoác. Bạn thấy một thanh tra ngồi ở bàn bếp, đẩy tờ giấy về phía bạn, và chính bạn đang cầm bút.',
    },
    p5: {
      title: 'Hai sự thật', kind: 'Suy luận · Liên phòng',
      prompt: 'Mọi thứ trên chiếc bàn này đều tự nhận là thật. Hãy tìm hai lời khai không thể cùng đúng.',
      config: {
        options: [
          { text: 'Nhật ký: cơn bão đổ vào ngày 9 tháng 10.' },
          { text: 'Nhật ký: một thợ điện đã đến và sửa tủ điện đàng hoàng.' },
          { text: 'Hóa đơn: dây điện và một cầu chì 30 A được E. Ward mua ngày 11 tháng 10.' },
          { text: 'Công ty điện Harlow: “Chúng tôi đã từ chối. Chúng tôi không hề động vào tủ điện của ông.”' },
          { text: 'Biên bản kiểm tra: cầu dao số 3 đang hỏng; chủ nhà từ chối thay tủ điện mới.' },
          { text: 'Nhật ký: hai ngày sau cơn bão, E. mang về một cuộn dây điện.' },
        ],
      },
      wrong: ['Hai điều đó có thể cùng tồn tại. Hãy tìm điều mà cả ngôi nhà được dựng lên trên nó.', 'Cả hai điều đó đều có thể đúng cùng lúc.'],
      hints: ['Chỉ những lời khai bạn đã tìm thấy mới xuất hiện ở đây. Hãy mang theo các trang nhật ký và tài liệu trong tủ.', 'Ai đã động vào tủ điện vào ngày 12?', 'Nhật ký nói một thợ điện đã sửa. Người thợ điện lại nói khác.'],
      reveal: 'Không ai sửa tủ điện cả. Có người đã nói với cô ấy rằng một thợ điện đã làm đàng hoàng.\n\nCuốn nhật ký không phải của bạn. Nó là của cô ấy — N. — và “E.” là người đã nói dối cô ấy. Chiếc áo khoác trong phòng cô ấy ghi E. WARD. Bằng lái dưới tấm lót bàn ghi ELIAS WARD.\n\nKhi bạn gỡ đống giấy khỏi tường, lớp vữa phía sau rỗng. Một két sắt.',
    },
    p6: {
      title: 'Trò chơi cầu thang', kind: 'Quy luật',
      prompt: 'Một két sắt âm tường nhỏ với vòng số bốn chữ số. Khắc bên cạnh, bằng nét chữ của cô gái: “anh chưa bao giờ đi đến cuối.”',
      nudges: { '4242': 'Nửa đầu đúng chỗ. Nửa sau thì không.', '4250': 'Khoảng cách giữa các số tăng dần. Chúng không giữ nguyên.', '4254': 'Khoảng cách giữa các số tăng dần. Chúng không giữ nguyên.' },
      wrong: ['Vòng số quay tự do rồi dừng ở chỗ chẳng có gì.', 'Một tiếng cạch nhẹ. Không phải số đúng.'],
      hints: ['Bảng ghim chứa trò chơi. Hãy xem mỗi số tăng thêm bao nhiêu.', 'Các khoảng cách là 4, 6, 8, 10… hoặc coi mỗi số là n × (n + 1).', 'Hai số tiếp theo là 42 và 56.'],
      reveal: 'Cửa két mở ra: một chiếc chìa khóa gắn thẻ QS. và một cuộn băng dán nhãn “cho E. — mặt A: bài hát. mặt B: đừng.”\n\nBạn nhớ mình từng ngồi trên cầu thang với một cô bé, đếm số. Lần nào con bé cũng dừng ở ba mươi rồi bật cười. Bạn chưa bao giờ đếm nốt cho nó.',
    },
    p7: {
      title: 'Mặt A: Bài hát', kind: 'Âm thanh · Trí nhớ',
      prompt: 'Cuộn băng phát một giai điệu ngân nga bằng bốn nốt, từ trầm đến bổng. Chiếc máy sẽ không phát mặt B cho đến khi có người ngân lại được nó.',
      wrong: ['Băng rít lên và giai điệu tuột mất. Hãy nghe lại.', 'Sai nốt. Cuộn băng tự tua lại.'],
      hints: ['Nhấn “Phát băng”. Mỗi nốt sẽ làm sáng một phím khi phát. Hãy nhìn và nghe.', 'Có sáu nốt. Phím xếp từ âm trầm nhất (trái) đến bổng nhất (phải).', 'Phím thứ hai, thứ tư, thứ nhất, thứ ba, thứ ba, thứ tư.'],
      reveal: 'Cuộn băng lật sang mặt B, và giọng một cô gái tràn ngập căn phòng:\n“Elias, tường đang vo ve. Anh xuống xem đi. Làm ơn.”\n\nRồi một giọng khác, thu sau đó rất lâu, lè nhè và rất gần. Giọng của bạn.\n“Đừng cố nhớ nữa. Ký ức của mày chính là lý do mày không thể rời đi.”\n\nGiọng nói trong loa chưa bao giờ là của ai khác. Sau lưng bạn, các màn hình chập chờn bật sáng.',
    },
    p8: {
      title: 'Các đoạn ghi hình', kind: 'Hình ảnh · Trình tự',
      prompt: 'Thiết bị đầu cuối yêu cầu một mã lộ trình bốn chữ số: số hiệu camera theo đúng thứ tự bóng người đi qua.',
      config: { feeds: [{ place: 'Hành lang phòng ngủ' }, { place: 'Phòng làm việc' }, { place: 'Phòng quan sát' }, { place: 'Cầu thang xuống hầm' }] },
      nudges: { '1234': 'Camera được đánh số theo chỗ chúng được treo, không phải theo lúc anh ta đi qua.', '4312': 'Ngược rồi. Anh ta đi về phía tầng hầm, không phải rời khỏi nó.' },
      wrong: ['LỘ TRÌNH BỊ TỪ CHỐI. Bóng người trên màn hình nghiêng đầu.', 'LỘ TRÌNH BỊ TỪ CHỐI.'],
      hints: ['Mỗi đoạn ghi hình có một mốc thời gian. Thứ tự là theo thời gian, không phải theo số camera.', '01:52 là sớm nhất. Đó là camera nào?', 'Phòng làm việc (2), hành lang phòng ngủ (1), phòng quan sát (3), cầu thang hầm (4).'],
      reveal: 'LỘ TRÌNH ĐƯỢC CHẤP NHẬN. Các đoạn ghi hình cùng phát. Một người đàn ông mặc áo khoác xám đi qua phòng làm việc, đứng ngoài cửa phòng một cô gái mà không gõ, ngồi xuống chính chiếc ghế này nhìn những màn hình này, rồi đi xuống cầu thang tầng hầm.\n\nChẳng có ai theo dõi bạn cả. Người trong mọi camera chính là người đang theo dõi.',
    },
    p9: {
      title: 'Nhận dạng', kind: 'Suy luận · Liên phòng',
      prompt: 'NHẬN DẠNG NGƯỜI TRONG CAM 4.  Yêu cầu nhập tên.',
      config: { placeholder: 'TÊN' },
      nudges: { NORA: 'Nora ở trên lầu. Người trên cầu thang hầm đang mặc áo khoác đàn ông.', 'NORA WARD': 'Nora ở trên lầu. Người trên cầu thang hầm đang mặc áo khoác đàn ông.', 'E WARD': 'CHỮ VIẾT TẮT KHÔNG ĐỦ. YÊU CẦU TÊN.', WARD: 'HỌ KHÔNG ĐỦ. YÊU CẦU TÊN.', E: 'CHỮ VIẾT TẮT KHÔNG ĐỦ.' },
      wrong: ['KHÔNG CÓ HỒ SƠ.', 'KHÔNG CÓ HỒ SƠ. Con trỏ nhấp nháy, kiên nhẫn.'],
      hints: ['Người đó đang mặc gì? Bạn đã từng thấy chiếc áo khoác đó.', 'Chiếc áo khoác trong phòng cô gái có mác tên. Phòng làm việc giấu một cái tên đầy đủ.', 'Bằng lái dưới tấm lót bàn: ELIAS WARD.'],
      reveal: 'ĐÃ XÁC NHẬN DANH TÍNH: ELIAS WARD.\nCHÀO MỪNG VỀ NHÀ.\n\nBóng phản chiếu trong tấm kính thôi chậm nhịp. Giờ nó chỉ là bạn. Cửa tầng hầm mở khóa với một âm thanh nặng nề, chậm rãi, như thể nó đã chờ bạn tự nói ra tên mình.',
    },
    p10: {
      title: 'Tủ điện', kind: 'Logic',
      prompt: 'Sáu cầu dao, tất cả đều đang tắt. Tấm biển đồng bắt vít phía trên liệt kê các quy tắc. Hãy bật đúng những cái cần bật.',
      wrong: ['Đèn chập chờn rồi tắt ngúm. Tủ điện kêu tích tích khi nguội đi.', 'Một tiếng thịch trầm vọng qua sàn. Không phải như thế.'],
      hints: ['Quy tắc 1 nói về một cầu dao có tên trong biên bản kiểm tra. Quy tắc 6 nói về thứ bạn đã đếm khi đi xuống.', 'Cầu dao 3 phải tắt. Cầu thang có mười một bậc: ba cầu dao có tổng số hiệu bằng 11.', 'Bật 2, 4 và 5.'],
      reveal: 'Hai, bốn, năm. Từng bóng đèn dưới hầm lần lượt sáng lên, vàng và yếu ớt.\n\nNhững quy tắc này là nét chữ của bạn. Bạn viết chúng sau này. Bạn biến ngôi nhà thành một bài kiểm tra mà mình có thể vượt qua, bởi vì điều có thật thì không thể vượt qua.',
    },
    p11: {
      title: 'Bảng cầu chì', kind: 'Kéo thả · Tính toán',
      prompt: 'Bốn ổ cầu chì trống, bốn mạch có dán nhãn. Một hộp cầu chì đặt bên cạnh. Hãy lắp cho mỗi mạch đúng cầu chì định mức của nó. Không được cao hơn.',
      config: { labels: { HALL: 'HÀNH LANG', BEDROOM: 'PHÒNG NGỦ', KITCHEN: 'BẾP', HEATER: 'MÁY SƯỞI' } },
      nudges: { has30: 'Bạn cầm cái ba mươi lâu hơn một chút. Tay bạn biết chiếc cầu chì này.' },
      wrong: ['Một sợi dây chì sáng trắng lên và bạn giật tay lại.', 'Bảng điện kêu sai nhịp. Có cái gì đó định mức quá thấp, hoặc quá cao.'],
      hints: ['Biên bản kiểm tra có điện áp và tải của từng mạch.', 'Dòng điện = tải ÷ điện áp. 1150 W ÷ 230 V = 5 A.', 'Hành lang 5, Phòng ngủ 10, Bếp 15, Máy sưởi 20. Cái 30 không thuộc về đâu cả.'],
      reveal: 'Hai mươi ampe trong ổ máy sưởi. Bảng điện lắng xuống thành một tiếng vo ve đều đặn.\n\nChiếc cầu chì ba mươi ampe nằm lại trong hộp. Bạn nhớ nó trong túi áo khoác. Bạn nhớ cái ổ của máy sưởi và tiếng tách thỏa mãn khi ấn nó vào. Nó thôi nhảy. Mục đích chỉ có vậy. Toàn bộ mục đích chỉ có vậy.',
    },
    p12: {
      title: 'Đường quay về', kind: 'Liên phòng · Trình tự',
      prompt: 'Bốn cần gạt trên bức tường cuối, mỗi cái có một ký hiệu được khắc. Một tấm biển cuối cùng: “ĐI LẠI MỘT LẦN NỮA.”',
      wrong: ['Các cần gạt cùng bật ngược lên. Ngôi nhà thở ra.', 'Sai. Đâu đó trên lầu, một cánh cửa khẽ đóng lại.'],
      hints: ['“Đi lại một lần nữa”: lộ trình bạn đã thấy trên camera.', 'Mỗi camera có một ký hiệu khắc trên vỏ. Hãy xếp các ký hiệu theo thứ tự lộ trình.', 'Phòng làm việc △, hành lang phòng ngủ □, phòng quan sát ◯, cầu thang hầm ✕.'],
      reveal: 'Phòng làm việc. Cửa phòng cô ấy. Những màn hình. Cầu thang.\n\nVới cần gạt cuối cùng, một cánh cửa ở cuối tầng hầm mở ra. Phía sau là một cầu thang đi lên — điều lẽ ra không thể có. Trên cùng là một căn phòng thoang thoảng mùi khói và nến sinh nhật.',
    },
    p13: {
      title: 'Tái hiện', kind: 'Tổng hợp nhiều phòng',
      prompt: 'Sáu ký ức, được trả lại cho bạn qua từng câu đố. Hãy xếp chúng theo thứ tự đã xảy ra. Không gì mở ra cho đến khi bạn kể lại nó một cách trung thực.',
      wrong: ['Các ký ức không chịu nằm theo hình dạng đó. Có một ký ức đến trước cả nguyên nhân của nó.', 'Không. Bạn vẫn đang kể theo cách dễ chịu.'],
      hints: ['Mỗi ký ức đều có thời điểm. Có cái ghi giờ, có cái ghi “đêm hôm trước” hay “ngày người thợ điện bỏ về”.', 'Tháng Tám đến trước. Người thợ điện từ chối vào ngày 12; cầu chì được lắp vào đêm trước vụ cháy.', 'Biên bản kiểm tra → lời nói dối → con số ba mươi → giọng cô ấy → quãng đường → chiếc đồng hồ.'],
      reveal: 'Bạn đã ký vào tờ giấy. Bạn đã nói dối về người thợ điện. Bạn đã ấn cái cầu chì ba mươi vào. Cô ấy nhờ bạn xuống xem. Bạn đi ngang qua cửa phòng cô ấy. Lúc 2:14, mạch máy sưởi chập và ngọn lửa bùng lên trong bức tường phòng cô ấy.\n\nĐó không phải ngôi nhà của người lạ. Không phải câu đố của người lạ. Mọi ổ khóa trong ngôi nhà này đều là một ký ức chính bạn đã khóa lại, và bạn vừa mở cái cuối cùng.\n\nCánh cửa trước mặt bạn giờ đã mở khóa. Nó vẫn luôn mở được từ phía này.',
    },
  },

  rooms: {
    r1: {
      title: 'Tỉnh giấc', subtitle: 'Một phòng ngủ nhỏ',
      enter: { 'r1-made': 'Có ai đó đã dọn giường trong lúc bạn đi vắng.', 'r1-stars': 'Những ngôi sao dạ quang trên trần đã bị sắp xếp lại. Chúng ghép thành E-L-I-A-S.' },
      hotspots: {
        window: { name: 'Cửa sổ bị đóng ván', states: [
          { text: 'Giữa các tấm ván, một bóng người đứng ngoài sân, nhìn về phía ngôi nhà. Nó có dáng đứng của bạn. Khi bạn chớp mắt, khoảng sân trống trơn.' },
          { text: 'Ánh sáng xám giữa các tấm ván đã ngả cam ở rìa — không giống hoàng hôn, mà giống ánh lửa từ trong tường hắt ra.' },
          { text: 'Bị đóng ván từ bên ngoài. Ánh sáng xám mỏng lọt qua khe. Không chim chóc, không gió, không tiếng xe. Ngoài kia không có gì phát ra âm thanh.' },
        ] },
        clock: { name: 'Đồng hồ treo tường', states: [
          { text: 'Kim đồng hồ dừng ở 2:14 và không nhúc nhích. Tiếng tích tắc bạn vẫn nghe thấy đến từ một nơi nào khác trong nhà.' },
          { text: 'Một chiếc đồng hồ nhựa rẻ tiền. Kim quay ngược, đều đặn, như đang tháo gỡ một thứ gì đó. Có chữ khắc trên viền.', actions: [{ label: 'Nắm lấy kim đồng hồ' }] },
        ] },
        bed: { name: 'Chiếc giường hẹp', states: [
          { text: 'Ga giường phẳng phiu và xám bụi. Đã rất lâu rồi không ai ngủ ở đây — chắc chắn không phải bạn, đêm qua.', actions: [MATTRESS] },
          { text: 'Ga giường còn ấm, như thể có người vừa dậy. Vết lõm trên gối rất nhỏ.', actions: [MATTRESS] },
          { text: 'Một chiếc giường đơn hẹp. Vết lõm trên gối quá nhỏ để là của bạn. Tấm đệm hơi gồ lên ở một bên.', actions: [MATTRESS] },
        ] },
        nightstand: { name: 'Ngăn kéo tủ đầu giường', uses: { 'brass-key': { effect: { message: 'Ngăn kéo mở ra. Năm trang giấy bị xé, gấp lại với nhau.' } } }, states: [
          { text: 'Ngăn kéo trống trơn, chỉ còn một vòng bụi nơi từng có thứ gì tròn đặt ở đó.' },
          { text: 'Một tủ đầu giường với một ngăn kéo nhỏ. Bị khóa. Lỗ khóa tí hon, viền đồng.' },
        ] },
        diary: { name: 'Cuốn nhật ký', states: [
          { text: 'Cuốn nhật ký đã liền lại. Bìa trong ghi “N.” bằng nét chữ tròn. Các trang ghi ngày theo cách của cô ấy: ngày trước.', actions: [{ label: 'Đọc bản ghép lại' }, { label: 'Đọc trang cuối' }] },
          { text: 'Những mẩu giấy rách bên trong bìa khớp với các trang bạn đang cầm.', actions: [{ label: 'Đặt các trang về chỗ cũ' }, { label: 'Đọc trang cuối' }] },
          { text: 'Một cuốn nhật ký bìa vải. Hầu hết các trang đã bị xé mất. Chỉ trang cuối là còn dính lại.', actions: [{ label: 'Đọc trang cuối' }] },
        ] },
        phone: { name: 'Điện thoại', states: [
          { text: 'Không có sóng. Không có biểu tượng pin. Chuỗi tin nhắn từ số máy không thể có đã dài thêm.', actions: [{ label: 'Đọc tin nhắn mới nhất' }] },
          { text: 'Không có sóng. Không có biểu tượng pin. Một tin nhắn mới đang chờ.', actions: [{ label: 'Đọc tin nhắn mới nhất' }] },
          { text: 'Không có sóng. Không có biểu tượng pin. Một tin nhắn mới đang chờ.', actions: [{ label: 'Đọc tin nhắn mới nhất' }] },
          { text: 'Không sóng, không pin, không đồng hồ. Một chuỗi tin nhắn từ một số máy có quá nhiều chữ số.', actions: [{ label: 'Đọc tin nhắn' }] },
        ] },
        frame: { name: 'Khung ảnh', states: [
          { text: 'Khung ảnh giờ đã treo đúng chiều. Sau tấm kính, nơi lẽ ra là nửa phải tấm ảnh, chỉ còn bìa các-tông.' },
          { text: 'Một khung ảnh treo quay mặt vào tường.', actions: [{ label: 'Lật nó lại', effect: { message: 'Nửa tấm ảnh trượt ra: một cô bé đội vương miện giấy.' } }] },
        ] },
        coat: { name: 'Áo khoác trên ghế', states: [
          { text: 'Áo khoác của bạn. Nó vẫn còn mùi khói. Bạn để nó trên ghế của cô ấy vào đêm hôm sau, và chưa bao giờ lấy lại.', actions: [{ label: 'Đọc mác áo' }] },
          { text: 'Một chiếc áo khoác dạ xám của đàn ông vắt trên một chiếc ghế trẻ con. Nó quá rộng so với căn phòng này.', actions: [{ label: 'Kiểm tra lớp lót' }] },
        ] },
        door1: { name: 'Cửa thép', states: [
          { text: 'Cánh cửa thép mở ra một hành lang tối.', actions: [{ label: 'Đi ra hành lang' }] },
          { text: 'Cánh cửa duy nhất. Bằng thép, mới hơn căn phòng, cài then từ bên ngoài. Một bàn phím bốn chữ số, đèn tín hiệu tối om.', actions: [{ label: 'Dùng bàn phím' }] },
        ] },
      },
    },
    r2: {
      title: 'Phòng làm việc bị lãng quên', subtitle: 'Giấy tờ, và những gì đã ký',
      enter: { 'r2-first': 'Giấy tờ ở khắp nơi. Có ai đó đã lục tung căn phòng này để tìm một thứ — hoặc giấu nó ở đây.', 'r2-chairs': 'Mọi chiếc ghế trong phòng làm việc đều đã bị xoay về phía cửa.' },
      hotspots: {
        back2: { name: 'Hành lang', states: [{ text: 'Hành lang dẫn về phòng của cô gái.', actions: [{ label: 'Quay lại phòng ngủ' }] }] },
        cabinet: { name: 'Tủ hồ sơ', states: [
          { text: 'Ngăn trên cùng đang mở. Biên bản kiểm tra và lá thư của thợ điện giờ đã nằm trong tập hồ sơ.', actions: [{ label: 'Đọc lại biên bản kiểm tra' }, { label: 'Đọc lại thư của thợ điện' }] },
          { text: 'Một tủ hồ sơ màu xám. Ngăn trên cùng có ổ khóa số: bốn vòng chữ cái.', actions: [{ label: 'Xoay các vòng chữ' }] },
        ] },
        lamp: { name: 'Đèn bàn', states: [{ text: 'Một chiếc đèn bàn chập chờn theo nhịp riêng của nó. Lớp nỉ dưới đế đèn bị cộm, như có gì đó gấp bên dưới.', actions: [{ label: 'Nghiêng chiếc đèn' }] }] },
        desk: { name: 'Bàn làm việc', states: [
          { text: 'Giấy tờ nằm thành hai chồng: những gì bạn được kể, và những gì đã xảy ra.', actions: [{ label: 'Đọc hóa đơn' }, { label: 'Xem trong ví' }] },
          { text: 'Giấy tờ khắp nơi. Với tài liệu từ chiếc tủ trong tay, vài tờ giấy này bắt đầu không khớp với nhau.', actions: [{ label: 'Bày các lời khai ra' }, { label: 'Đọc hóa đơn' }, { label: 'Nhấc tấm lót bàn' }] },
          { text: 'Một chiếc bàn nặng ngập trong hóa đơn. Một tờ hóa đơn ngũ kim nằm trên cùng. Tấm lót bàn bằng da hơi vênh lên ở một góc.', actions: [{ label: 'Đọc hóa đơn' }, { label: 'Nhấc tấm lót bàn' }] },
        ] },
        cipher: { name: 'Lá thư mật mã', states: [
          { text: 'Lá thư mật mã. Giờ bạn đọc được nó mà không cần chìa — mắt bạn tự dịch chữ.', actions: [{ label: 'Đọc lá thư' }] },
          { text: 'Một lá thư đánh máy toàn chữ vô nghĩa, với một câu bình thường ở trên cùng.', actions: [{ label: 'Đọc lá thư' }, { label: 'Giải mật mã' }] },
        ] },
        board: { name: 'Bảng ghim', states: [
          { text: 'Bạn đã gỡ các tấm thẻ xuống. Sau bảng ghim, lớp vữa rỗng quanh một cánh cửa thép nhỏ.', actions: [{ label: 'Đọc thẻ trò chơi cầu thang' }] },
          { text: 'Một bảng ghim đầy thẻ và ảnh. Trong mọi tấm ảnh, có một khuôn mặt bị cắt mất bằng kéo.', actions: [{ label: 'Đọc các tấm thẻ' }] },
        ] },
        safe: { name: 'Két sắt âm tường', states: [
          { text: 'Két sắt mở toang và trống rỗng. Mặt trong cửa két có dán một miếng dán trẻ con: ngôi sao vàng.' },
          { text: 'Một két sắt âm tường nhỏ với vòng số bốn chữ số. Khắc bên cạnh bằng nét chữ của cô gái: “anh chưa bao giờ đi đến cuối.”', actions: [{ label: 'Xoay vòng số' }] },
        ] },
        door2: { name: 'Cửa ghi QS.', uses: { 'observation-key': { effect: { message: 'Chiếc chìa xoay nặng nề. Ánh xanh từ các màn hình tràn ra.' } } }, states: [
          { text: 'Cửa phòng quan sát đang mở. Các màn hình kêu ù ù.', actions: [{ label: 'Vào phòng quan sát' }] },
          { text: 'Một cánh cửa hẹp in chữ QS. Bị khóa. Lỗ khóa dài, kiểu cũ.' },
        ] },
      },
    },
    r3: {
      title: 'Phòng quan sát', subtitle: 'Ai theo dõi kẻ theo dõi',
      enter: { 'r3-first': 'Có người đã ngồi trên chiếc ghế này rất, rất lâu.', 'r3-late': 'Cả bốn màn hình giờ cùng chiếu một cảnh: phòng của cô gái, và một bóng người nhỏ ngồi trên giường, chờ đợi.' },
      hotspots: {
        back3: { name: 'Phòng làm việc', states: [{ text: 'Quay về phía phòng làm việc.', actions: [{ label: 'Trở lại phòng làm việc' }] }] },
        monitors: { name: 'Dàn màn hình', states: [
          { text: 'Bốn khung hình: hành lang, phòng làm việc, căn phòng này, cầu thang. Giờ trống không. Trong khung CAM 3, chiếc ghế bên cạnh bạn đang chậm rãi xoay.', actions: [{ label: 'Ghi lại các mốc thời gian' }] },
          { text: 'Bốn màn hình đang chạy. Mỗi cái chiếu một căn phòng trong nhà vào đêm 14 tháng 10, dừng hình ở một người đàn ông mặc áo khoác xám. Thiết bị đầu cuối bên dưới đòi một mã lộ trình.', actions: [{ label: 'Xem kỹ các đoạn ghi hình' }] },
          { text: 'Bốn màn hình tối đen. Bóng của bạn trong mỗi cái lại hơi khác nhau: già hơn một chút, mệt hơn một chút. Chúng như đang chờ chiếc máy ghi âm.' },
        ] },
        cameras: { name: 'Giá treo camera', states: [{ text: 'Bốn chiếc camera nhỏ trên một giá treo, đều chĩa vào các màn hình, như thể ngôi nhà đang tự nhìn mình theo dõi.', actions: [{ label: 'Nhìn kỹ các vỏ camera' }] }] },
        reel: { name: 'Máy ghi âm', states: [
          { text: 'Cuộn băng đã chạy hết. Cuộn thu vẫn chậm rãi quay, chẳng có gì trên đó.', actions: [{ label: 'Phát lại mặt B' }] },
          { text: 'Một chiếc máy ghi âm băng cối. Những trục quay trống vừa đúng cỡ cuộn băng bạn đang mang.', actions: [{ label: 'Lắp băng, phát mặt A' }] },
          { text: 'Một chiếc máy ghi âm băng cối. Chưa lắp băng. Nhãn trên nắp: “Máy của E. — KHÔNG ĐƯỢC ĐỘNG VÀO (N., nói em đấy)”.' },
        ] },
        mixer: { name: 'Bàn trộn âm', states: [{ text: 'Một bàn trộn âm nhỏ. Một tấm mặt chỉ được giữ bằng một con vít, và có thứ gì đó màu nhạt lộ ra ở khe hở.', actions: [{ label: 'Cạy tấm mặt ra' }] }] },
        terminal: { name: 'Thiết bị đầu cuối', states: [
          { text: 'ĐÃ XÁC NHẬN DANH TÍNH: ELIAS WARD. CHÀO MỪNG VỀ NHÀ.' },
          { text: 'Con trỏ nhấp nháy dưới một dòng duy nhất: NHẬN DẠNG NGƯỜI TRONG CAM 4.', actions: [{ label: 'Trả lời thiết bị' }] },
          { text: 'MÃ LỘ TRÌNH: _ _ _ _', actions: [{ label: 'Nhập lộ trình' }] },
          { text: 'Một thiết bị đầu cuối. Đèn nguồn sáng nhưng màn hình đen. Dây cáp chạy về phía chiếc máy ghi âm.' },
        ] },
        glass: { name: 'Tấm kính một chiều', states: [
          { text: 'Chỉ là bóng của bạn, đúng nhịp rồi. Trông bạn già hơn bạn tưởng.' },
          { text: 'Trong tấm kính tối, bóng của bạn mặc áo khoác xám. Bạn không mặc áo khoác.', actions: [{ label: 'Tiếp tục nhìn' }] },
          { text: 'Một tấm kính một chiều. Bóng của bạn cử động chậm hơn bạn một nhịp.' },
        ] },
        door3: { name: 'Cửa xuống hầm', states: [
          { text: 'Cửa tầng hầm đang mở. Hơi lạnh và mùi khói cũ bốc lên theo cầu thang.', actions: [{ label: 'Đi xuống tầng hầm' }] },
          { text: 'Một cánh cửa hầm nặng nề. Phía này không có tay nắm, chỉ có một lưới loa. Nó bị khóa từ một nơi bạn không với tới.' },
        ] },
      },
    },
    r4: {
      title: 'Tầng hầm', subtitle: 'Nơi mọi chuyện bắt đầu',
      enter: { 'r4-first': 'Tối om. Không khí có vị khói cũ.', 'r4-heat': 'Máy sưởi giờ đã ấm, dù chẳng có gì bật nó lên.' },
      hotspots: {
        stairs: { name: 'Cầu thang xuống hầm', states: [{ text: 'Cầu thang dẫn ngược lên phòng quan sát.', actions: [{ label: 'Đếm số bậc' }, { label: 'Leo lên lại' }] }] },
        plaque: { name: 'Tấm biển đồng', states: [{ text: 'Một tấm biển đồng bắt vít phía trên tủ cầu dao, khắc sáu quy tắc.', actions: [{ label: 'Đọc các quy tắc' }] }] },
        panel: { name: 'Tủ cầu dao', states: [
          { text: 'Cầu dao 2, 4 và 5 đang bật. Tủ điện kêu ù ù đều đặn, như một thứ gì đó đang ngủ.' },
          { text: 'Một tủ điện với sáu cầu dao, tất cả đều tắt. Mới hơn ngôi nhà, và lắp ẩu — chỉ có đầu nối xoắn và băng dính ở chỗ lẽ ra phải là cầu đấu.', actions: [{ label: 'Bật tắt cầu dao' }] },
        ] },
        fusebox: { name: 'Bảng cầu chì', states: [
          { text: 'Bốn cầu chì đã lắp. Trong chiếc hộp trên kệ, cầu chì ba mươi ampe nằm trơ trọi.' },
          { text: 'Một bảng cầu chì với bốn ổ trống dán nhãn HÀNH LANG, PHÒNG NGỦ, BẾP, MÁY SƯỞI. Một hộp cầu chì sứ đặt trên kệ bên cạnh.', actions: [{ label: 'Lắp cầu chì' }] },
          { text: 'Một bảng cầu chì. Quá tối để đọc nhãn, và nó chết cho đến khi tủ điện bên cạnh có điện.' },
        ] },
        heater: { name: 'Máy sưởi treo tường', states: [
          { text: 'Một chiếc máy sưởi treo tường, cháy đen. Phía trên, vết cháy leo lên tường thành một hình cao và hẹp, xuyên qua trần nhà — về phía căn phòng bên trên. Phòng của cô ấy.', actions: [{ label: 'Thò tay ra sau máy sưởi' }] },
          { text: 'Một thứ gì đó to và bằng kim loại sát tường. Trong bóng tối này, bạn không muốn thò tay ra phía sau nó.' },
        ] },
        levers: { name: 'Bốn cần gạt', states: [
          { text: 'Cả bốn cần gạt đều đã kéo xuống. Ở cuối tầng hầm, một cánh cửa mở ra một cầu thang lẽ ra không thể tồn tại.' },
          { text: 'Bốn cần gạt, mỗi cái có một ký hiệu khắc: ◯ ✕ △ □. Tấm biển phía trên: ĐI LẠI MỘT LẦN NỮA.', actions: [{ label: 'Kéo các cần gạt' }] },
          { text: 'Bốn cần gạt khắc ký hiệu. Chúng không nhúc nhích. Mạch điện phía sau đã chết.' },
        ] },
        door4: { name: 'Cánh cửa bí mật', states: [{ text: 'Một cầu thang đi lên, một cách không thể. Nó có mùi khói và nến sinh nhật.', actions: [{ label: 'Leo về phía những ngọn nến' }] }] },
      },
    },
    r5: {
      title: 'Ký ức cuối cùng', subtitle: 'Sinh nhật của cô ấy',
      enter: { 'r5-first': '“Chúc mừng sinh nhật,” chẳng ai nói, rất khẽ.' },
      hotspots: {
        mirror5: { name: 'Tấm gương', states: [
          { text: 'Sau vai bạn trong gương là một cô bé đội vương miện giấy. Khi bạn quay lại, không có ai. Khi bạn nhìn lại vào gương, cô bé đang mỉm cười.' },
          { text: 'Trong gương, căn phòng này cháy đen — cái bàn, bức tường, trần nhà. Khi bạn nhìn khỏi gương, mọi thứ lại nguyên vẹn.' },
        ] },
        clock5: { name: 'Chiếc đồng hồ', states: [{ text: 'Cũng chiếc đồng hồ rẻ tiền trong phòng cô ấy, chỉ 2:14. Nó không còn quay ngược nữa. Nó không chạy chút nào.' }] },
        table: { name: 'Bàn tiệc sinh nhật', states: [
          { text: 'Sáu ký ức nằm ngửa theo thứ tự giữa những chiếc đĩa, như bằng chứng. Như một lời thú tội.' },
          { text: 'Một chiếc bàn dài bày cho tiệc sinh nhật: đĩa giấy, một chiếc bánh với mười bảy ngọn nến chưa thắp. Sáu tấm thẻ úp mặt nằm giữa các đĩa.', actions: [{ label: 'Lật các tấm thẻ' }] },
        ] },
        envelope: { name: 'Phong bì', states: [
          { text: `Cả bốn mảnh đều khớp. Lá thư của Nora, nguyên vẹn:\n\n${[L1, L2, L3, L4].join('\n\n')}` },
          { text: 'Một phong bì gửi “E.” bằng nét chữ tròn. Nó trống rỗng. Lá thư đã bị xé ra, và các mảnh được giấu đâu đó trong nhà — mỗi căn phòng bạn đi qua có một mảnh.' },
        ] },
        door5: { name: 'Cửa chính', states: [
          { text: 'Cửa chính. Ánh sáng ban ngày thật dưới khe cửa, và tiếng xe ngoài đường.', actions: [{ label: 'Đứng trước cửa' }] },
          { text: 'Cửa chính. Nó không nhúc nhích. Chiếc bàn sau lưng bạn đang chờ.' },
        ] },
      },
    },
  },

  intro: [
    'Bạn tỉnh dậy trên một chiếc giường quá nhỏ so với mình.',
    'Bạn không nhớ mình đã nằm xuống. Bạn không nhớ tên mình.',
    'Trên tường, một chiếc đồng hồ đang chạy ngược.',
    'Trên tủ đầu giường là một cuốn nhật ký bị xé mất trang, và một chiếc điện thoại liên tục nhận tin nhắn từ một số máy không tồn tại.',
    'Cánh cửa duy nhất bị khóa.',
    'Rồi một giọng nói, từ một chiếc loa bạn không tìm thấy:',
    '“Ký ức của bạn chính là lý do bạn không thể rời đi.”',
  ],

  recipes: [{ message: 'Hai mép rách khớp vào nhau. Một cô bé đội vương miện giấy, và sau lưng là một người đàn ông mặc áo khoác xám, đang cười với ai đó ngoài khung hình. Mặt sau: “N. — 17.”' }],

  threads: [
    { title: 'Một cái tên', insight: 'Chiếc áo khoác trong phòng cô ấy và bằng lái trong phòng làm việc mang cùng một cái tên: E. Ward. Elias Ward.' },
    { title: 'Một lời nói dối dễ chịu', insight: 'Nhật ký nói một thợ điện đã sửa tủ điện. Người thợ điện nói họ chưa hề động vào. Có ai đó đã nói với Nora điều cô ấy muốn nghe.' },
    { title: 'Bất chấp lời khuyên', insight: 'Biên bản kiểm tra dặn không bao giờ lắp cầu chì vượt định mức. Một ngày trước khi thợ điện đến, E. Ward vẫn mua một cầu chì 30 A.' },
    { title: 'Giọng nói', insight: 'Giọng trong loa và giọng ở mặt B là cùng một giọng. Của bạn. Chính bạn đã bảo mình quên đi.' },
    { title: 'Kẻ theo dõi', insight: 'Người trong mọi camera mặc chiếc áo khoác xám trong phòng cô ấy. Chẳng ai theo dõi bạn cả. Chính bạn đang theo dõi.' },
    { title: 'Chiếc cầu dao hỏng', insight: '“Cái đang hỏng” trên tấm biển chính là cầu dao số 3 trong biên bản kiểm tra. Bạn biết chính xác phần nào của ngôi nhà đang chết dần.' },
    { title: 'Trên lầu, dưới hầm', insight: 'Cô ấy đi ra cửa khi chuông báo vang lên. Bạn đang ở mười một bậc thang bên dưới sàn phòng cô ấy.' },
  ],

  endings: {
    denial: {
      title: 'Căn phòng im lặng', tag: 'KẾT THÚC I — CHỐI BỎ',
      body: [
        'Bạn gỡ chiếc đồng hồ khỏi tường và vặn ngược kim. Qua 2:14. Qua ngày 13, ngày 12, qua cơn bão.',
        'Từng ký ức lặng lẽ rời đi, như những vị khách về sớm khỏi một bữa tiệc.',
        'Giọng nói trong loa dịu dàng với bạn. Đó là giọng của bạn. Vẫn luôn là thế.',
        '“Ký ức của mày chính là lý do mày không thể rời đi,” nó nói. “Vậy thì đừng đi.”',
        'Bạn tỉnh dậy trên một chiếc giường quá nhỏ so với mình. Trên tường, một chiếc đồng hồ đang chạy ngược.',
      ],
    },
    acceptance: {
      title: 'Ánh sáng ban ngày', tag: 'KẾT THÚC II — CHẤP NHẬN',
      body: [
        'Bạn mở cửa.',
        'Phía sau bạn không có ngôi nhà nào. Chỉ có một phòng bệnh, một ô cửa sổ với bầu trời thật, và một cô y tá đánh rơi khay đồ khi bạn nói to tên mình.',
        'Bạn đã ở đây rất lâu rồi. Họ bảo đó là tai nạn. Bạn bảo họ không hẳn là vậy, và họ để bạn nói.',
        'Bạn nhớ tất cả: tờ giấy, lời nói dối, chiếc cầu chì, giọng cô ấy trong cuộn băng, cánh cửa bạn đã không gõ.',
        'Nó không nhẹ đi. Chỉ là bạn mạnh hơn để mang nó.',
        'Đâu đó trong một ngôi nhà không còn tồn tại, một chiếc đồng hồ chỉ 2:14, và đứng yên ở đó.',
      ],
    },
    release: {
      title: 'Mọi căn phòng bạn nhớ bằng sự dịu dàng', tag: 'KẾT THÚC III — GIẢI THOÁT',
      body: [
        'Bạn đọc lá thư của cô ấy thêm một lần nữa, đứng trước cánh cửa. Rồi bạn thắp mười bảy ngọn nến.',
        '“Anh không cẩu thả,” cô ấy viết. “Anh chỉ mệt, và kiêu hãnh, và cố giữ để chúng ta không mất ngôi nhà.”',
        'Đó không phải sự tha thứ từ cô ấy. Cô ấy không còn có thể cho bạn điều đó nữa. Đó là sự cho phép để bạn tự tha thứ cho mình.',
        'Bạn mở cửa. Ánh sáng ban ngày. Một ô cửa sổ bệnh viện. Tên của chính bạn, được nói to lên lần đầu tiên sau nhiều tháng.',
        'Những tuần sau đó, bạn ngủ mà không còn giọng nói kia. Mỗi khi nghĩ về ngôi nhà, bạn nghĩ đến một cô bé ngồi trên cầu thang, đếm số — 2, 6, 12, 20, 30 —',
        '— và lần này bạn đếm nốt cho cô ấy. 42. 56.',
      ],
    },
  },

  credits: [
    ['Ý tưởng, thiết kế & cốt truyện', 'Nhóm THE SILENT ROOM'],
    ['Công nghệ', 'React · TypeScript · Zustand · Framer Motion'],
    ['Âm thanh', 'Tổng hợp theo thời gian thực bằng Web Audio API — không dùng file mẫu'],
    ['Phông chữ', 'Cormorant Garamond · IBM Plex Mono'],
    ['Cảm ơn', 'tất cả những ai từng mắc kẹt trong một căn phòng do chính mình tạo ra'],
  ],
};
