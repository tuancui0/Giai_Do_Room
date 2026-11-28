/* Bản dịch tiếng Việt — áp dụng chồng lên dữ liệu tiếng Anh (xem i18n/index.ts). */

const L1 = 'Elias — nếu anh đang đọc những dòng này, thì ngôi nhà vẫn còn giữ anh lại. Em hiểu anh mà. Anh sẽ ngồi trong phòng em và vặn ngược chiếc đồng hồ.';
const L2 = 'Em chưa bao giờ sợ đám cháy. Em sợ cái cách anh nhìn cái tủ điện, như thể nó là bản án dành cho anh.';
const L3 = 'Anh không cẩu thả. Anh chỉ mệt, và kiêu hãnh, và cố giữ để chúng ta không mất ngôi nhà. Chỉ có vậy thôi.';
const L4 = 'Hãy để chiếc đồng hồ đứng yên. Mở cửa ra đi. Em sẽ ở trong mọi căn phòng mà anh nhớ đến bằng sự dịu dàng. — N.';

const MATTRESS = { label: 'Sờ xuống dưới đệm' };
const RECEIPT = { label: 'Đọc hóa đơn' };
const BLOTTER = { label: 'Nhìn dưới tấm lót bàn' };

export const VI = {
  items: {
    'brass-key': { name: 'Chìa khóa đồng nhỏ', text: 'Được dán bên trong đồng hồ. Nó vừa với một ổ khóa nhỏ.' },
    'photo-pieces': { name: 'Tấm ảnh bị cắt vụn', text: 'Chín mảnh vuông của cùng một tấm ảnh. Chúng thuộc về một khung ảnh.' },
    'door-dial': { name: 'Vòng đồng', text: 'Một vòng đồng có khía — phần còn thiếu của một ổ khóa.' },
    'plan-pieces': { name: 'Các mảnh sơ đồ', text: 'Sáu mảnh sơ đồ mặt bằng của ngôi nhà này.' },
    'observation-key': { name: 'Chìa khóa gắn thẻ “QS.”', text: 'Một chiếc chìa dài trên tấm thẻ đỏ. Chữ trên thẻ là nét chữ của bạn.' },
  },

  clues: {
    'c-voice': { title: 'Giọng nói trong loa', text: '“Ký ức của bạn chính là lý do bạn không thể rời đi.” Giọng một người đàn ông, rất gần, mệt mỏi. Nó phát ra từ một chiếc loa mà bạn không tìm thấy.' },
    'diary-last': { title: 'Nhật ký — trang cuối còn dính lại', text: 'Chuông báo khói đánh thức mình. Mình nhìn chiếc đồng hồ cạnh giường, nó chỉ đúng hai giờ. Từ hôm bố làm rơi, nó luôn chạy chậm mười bốn phút, và chẳng ai sửa cả, nên thật ra lúc đó đã muộn hơn thế. Mình ngửi thấy mùi khét. Mình sẽ ra cửa.' },
    'coat-tag': { title: 'Chiếc áo khoác xám', text: 'Một chiếc áo khoác dạ xám của đàn ông, quá rộng so với căn phòng này. Trong lớp lót có khâu một mác tên bằng chữ in hoa: E. WARD.' },
    'phone-1': { title: 'Tin nhắn — số lạ', text: '“Không ai đến mở cửa cho bạn đâu. Bạn phải tự sửa lấy. Bạn vẫn luôn như thế.”' },
    'phone-2': { title: 'Tin nhắn — số lạ', text: '“Mỗi ổ khóa bạn mở là một đêm bạn đã từng sống.”' },
    'phone-3': { title: 'Tin nhắn — số lạ', text: '“Hắn đã nói dối cô ấy. Bạn vẫn nghĩ ‘hắn’ là người khác.”' },
    'phone-4': { title: 'Tin nhắn — số lạ', text: '“Số máy bạn cứ thấy không tồn tại vì chính bạn đã hủy nó. Đó là số của bạn.”' },
    'c-receipt': { title: 'Hóa đơn — Cửa hàng ngũ kim Harlow', text: '11/10. 1 cuộn dây đồng 2,5 mm². 1 cầu chì sứ 30 A. Trả tiền mặt. Ký tên: E. Ward.' },
    'c-wallet': { title: 'Chiếc ví dưới tấm lót bàn', text: 'Một bằng lái xe: ELIAS WARD. Ảnh đã bị cào nát bằng chìa khóa. Gấp phía sau là một tấm ảnh học sinh: “Nora Ward — lớp 12.”' },
    'c-elec': { title: 'Thư — Công ty điện Harlow, 12 tháng 10', text: 'Gửi chủ nhà. Hôm nay chúng tôi đã đến và từ chối nhận việc. Chúng tôi không hề động vào tủ điện của ông. Lời khuyên của chúng tôi vẫn vậy: hãy thay nó. Đừng lắp cầu chì lớn hơn để khỏi bị nhảy — nhà cháy là vì thế đấy.' },
    'c-tape-b': { title: 'Băng — mặt B', text: 'Giọng của chính bạn, thu nhiều tháng sau đó, lè nhè: “Đừng cố nhớ nữa. Ký ức của mày chính là lý do mày không thể rời đi. Cứ nói đi nói lại cho đến khi nó thành sự thật.”' },
    'c-reflection': { title: 'Tấm kính một chiều', text: 'Bóng phản chiếu trong tấm kính quan sát đang mặc áo khoác xám. Bạn không mặc áo khoác.' },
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
      title: 'Chiếc đồng hồ chạy ngược', kind: 'Canh thời điểm',
      prompt: 'Dừng từng kim đồng hồ đang quay đúng vào vạch đỏ của nó.',
      controls: 'Bấm DỪNG (hoặc phím Space) khi kim đang quay che lên vạch đỏ. Kim phút trước, rồi đến kim giờ.',
      wrong: ['Trượt rồi. Kim lướt qua vạch và tiếp tục quay.', 'Sớm quá — hoặc muộn quá. Hãy nhìn kim, đừng nhìn nút.'],
      hints: ['Xem kim quay hết một vòng trước khi bấm. Nó quay đều.', 'Bấm sớm hơn một chút trước khi kim tới vạch — tay bạn chậm hơn bạn nghĩ.', 'Chỉ cần lo kim đang quay. Khi nó dừng đúng vạch, kim tiếp theo mới bắt đầu.'],
      reveal: 'Kim khóa lại ở 2:14 và thôi quay. Nắp sau đồng hồ bật mở: một chiếc chìa khóa đồng nhỏ được dán ở đó.\n\nVà một mùi bạn biết từ đâu đó: bụi nóng, nhựa chảy. Hai giờ mười bốn phút. Lúc ấy bạn còn thức. Bạn không ở trong căn phòng này.',
    },
    p2: {
      title: 'Tấm ảnh bị cắt', kind: 'Không gian · Trượt ô',
      prompt: 'Ghép lại tấm ảnh. Hình nhỏ bên cạnh cho thấy nó phải trông như thế nào.',
      controls: 'Chạm vào một ô nằm cạnh khoảng trống để trượt nó vào.',
      hints: ['Hoàn thành hàng trên cùng trước, sau đó đừng động vào nó nữa.', 'Tiếp theo là cột bên trái. Bốn ô cuối có thể xoay vòng quanh khoảng trống.', 'Xoay khối 2×2 cuối cùng quanh khoảng trống cho đến khi khớp.'],
      reveal: 'Tấm ảnh đã nguyên vẹn: một cô bé đội vương miện giấy đang thổi nến, và sau lưng là một người đàn ông mặc áo khoác xám.\n\nBạn biết khuôn mặt cô bé. Bạn không nhớ ra tên. Dán sau khung ảnh là một vòng đồng có khía — phần còn thiếu của một ổ khóa.',
    },
    p3: {
      title: 'Ổ khóa vòng xoay', kind: 'Không gian · Xoay',
      prompt: 'Xoay các vòng cho đến khi hình vẽ khớp thành một lỗ khóa liền mạch.',
      controls: 'Bấm nút của một vòng để xoay nó. Có vòng kéo theo cả vòng bên cạnh — hãy để ý vòng nào cùng chuyển động.',
      hints: ['Nút vòng trong chỉ xoay đúng vòng trong. Để nó lại sau cùng.', 'Chỉnh vòng ngoài trước, rồi vòng giữa, cuối cùng là vòng trong.', 'Bấm nút vòng ngoài đến khi vòng ngoài thẳng; nút vòng giữa đến khi vòng giữa thẳng; rồi đến vòng trong.'],
      reveal: 'Các vòng khớp thành một lỗ khóa và chốt cửa rút lại với một âm thanh như tiếng thở ra.\n\nBạn nhận ra căn phòng mình tỉnh dậy là phòng của một cô gái. Một chiếc vương miện giấy trên kệ. Những ngôi sao dạ quang. Bạn là một người đàn ông trưởng thành. Bạn không biết mình đã ngủ trên giường của ai.',
    },
    p4: {
      title: 'Những sợi chỉ đỏ', kind: 'Góc nhìn',
      prompt: 'Những sợi chỉ đỏ trên bảng chỉ có nghĩa khi nhìn từ một chỗ duy nhất. Hãy tìm chỗ đó.',
      controls: 'Kéo trên khung hình (hoặc dùng phím mũi tên) để đổi chỗ đứng. Mảnh ở gần dịch nhanh, mảnh ở xa dịch chậm.',
      hints: ['Di chuyển chậm và quan sát: khi bạn lại gần đúng chỗ, mọi mảnh cùng trượt về một điểm.', 'Chỗ đúng nằm phía trên, bên phải so với chỗ bạn bắt đầu.', 'Dừng lại khi các mảnh tạo thành một con mắt.'],
      reveal: 'Từ đúng chỗ này, các sợi chỉ thôi rối rắm: chúng vẽ thành một con mắt đang nhìn xuống chiếc bàn.\n\nTrong ngăn kéo bàn, ai đó đã cắt sơ đồ ngôi nhà này thành từng mảnh.',
    },
    p5: {
      title: 'Sơ đồ ngôi nhà', kind: 'Không gian · Ghép hình',
      prompt: 'Ghép lại sơ đồ: mọi mảnh đúng chỗ, đúng chiều.',
      controls: 'Kéo một mảnh lên bảng, hoặc chạm vào mảnh rồi chạm vào ô. Chạm vào mảnh đã đặt để xoay nó.',
      hints: ['Chấm đỏ đánh dấu cửa chính. Nó nằm ở cạnh dưới.', 'Các mảnh góc có tường ở hai cạnh ngoài.', 'Những đường kẻ đi qua giữa hai mảnh phải nối được với nhau.'],
      reveal: 'Năm căn phòng. Một phòng ngủ, một phòng làm việc, một phòng đầy màn hình, một tầng hầm, và một phòng nữa không hề có cửa trên sơ đồ.\n\nMặt sau là một biên bản kiểm tra điện, có chữ ký của chủ nhà: E. Ward — cùng cái tên khâu trong chiếc áo khoác. Và bằng bút chì, một ô vuông vẽ ngay sau bảng ghim.',
    },
    p6: {
      title: 'Cái bóng', kind: 'Góc nhìn · 3D',
      prompt: 'Xoay bức tượng dây thép cho đến khi bóng của nó lấp đầy đường viền trên tường.',
      controls: 'Kéo trên bức tượng để xoay: kéo ngang để quay, kéo dọc để nghiêng.',
      hints: ['Chỉnh từng hướng một. Trước tiên kéo ngang cho đến khi bóng rộng bằng đường viền.', 'Sau đó kéo dọc cho đến khi nó cao bằng.', 'Đường viền là hình một chiếc chìa khóa.'],
      reveal: 'Cái bóng biến thành một chiếc chìa khóa, và két sắt sau bảng ghim bật mở: một chiếc chìa dài gắn thẻ QS., và một lá thư của thợ điện. “Chúng tôi đã từ chối. Chúng tôi không hề động vào tủ điện của ông.”\n\nVậy mà có người đã nói với cô ấy rằng tủ điện đã được thợ sửa đàng hoàng. Một người mặc áo khoác xám.',
    },
    p7: {
      title: 'Tia sáng', kind: 'Không gian · Ánh sáng',
      prompt: 'Dẫn tia sáng từ ngọn đèn đến cảm biến màu đỏ.',
      controls: 'Chạm vào một chiếc gương để lật nó giữa ╱ và ╲. Tia sáng cập nhật ngay lập tức.',
      hints: ['Đi theo tia sáng từ ngọn đèn. Chỉnh chiếc gương đầu tiên nó chạm vào, rồi đến chiếc tiếp theo.', 'Tia sáng phải đi xuống hai lần mới tới được hàng dưới cùng.', 'Mọi chiếc gương mà tia sáng chạm vào trên đường đi đều phải là ╲.'],
      reveal: 'Cảm biến bắt được ánh sáng và chiếc máy ghi âm tự chạy. Giọng một cô gái tràn ngập căn phòng:\n“Elias, tường đang vo ve. Anh xuống xem đi. Làm ơn.”\n\nRồi một giọng khác, thu sau đó rất lâu. Giọng của bạn.\n“Đừng cố nhớ nữa. Ký ức của mày chính là lý do mày không thể rời đi.”\n\nGiọng nói trong loa chưa bao giờ là của ai khác.',
    },
    p8: {
      title: 'Những màn hình', kind: 'Logic · Công tắc',
      prompt: 'Bật sáng tất cả màn hình.',
      controls: 'Chạm vào một màn hình sẽ đảo nó VÀ các màn hình ngay trên, dưới, trái, phải của nó.',
      hints: ['Chạm cùng một màn hình hai lần là hủy tác dụng. Mỗi màn hình cần chạm nhiều nhất một lần.', 'Làm từng hàng: sửa hàng trên cùng bằng cách chạm các màn hình ở hàng ngay dưới nó.', 'Thử bốn màn hình xếp hình bậc thang: hàng 1 cột 2, hàng 2 cột 3, hàng 3 cột 2, hàng 4 cột 3.'],
      reveal: 'Cả mười sáu màn hình bật sáng. Màn nào cũng chiếu cùng một đêm, từ những camera khác nhau: một người đàn ông mặc áo khoác xám đi qua phòng làm việc, đứng ngoài cửa phòng một cô gái mà không gõ, ngồi trên chính chiếc ghế này nhìn những màn hình này, rồi đi xuống cầu thang tầng hầm.\n\nChẳng có ai theo dõi bạn cả. Người trong mọi camera chính là người đang theo dõi.',
    },
    p9: {
      title: 'Hành lang', kind: 'Lẩn trốn · Hành động',
      prompt: 'Đến được cửa hầm mà không bước vào tầm nhìn của camera nào.',
      controls: 'Đi từng ô một (phím mũi tên, vuốt hoặc bàn điều khiển). Sau mỗi bước, mỗi camera xoay một góc vuông theo chiều kim đồng hồ. Mũi tên mờ cho biết lượt sau nó sẽ nhìn về đâu.',
      wrong: ['Bị phát hiện. Đèn đỏ của camera dừng lại trên người bạn, và bạn trở về điểm xuất phát.', 'Bị phát hiện. Hãy nhìn hướng nó sắp quay tới, đừng nhìn hướng nó đang nhìn.'],
      hints: ['Đứng chờ cũng là một nước đi: nút giữa của bàn điều khiển để camera xoay mà bạn không di chuyển.', 'Trước mỗi bước, hãy xem các mũi tên mờ: một ô là an toàn nếu sau khi xoay, không camera nào nhìn vào nó.', 'Một đường đi an toàn bắt đầu: xuống, xuống, phải, xuống, xuống, phải…'],
      reveal: 'Bạn đến được cửa hầm. Trong tấm kính tối của nó, bóng phản chiếu của bạn mặc áo khoác xám, và khi bạn giơ tay lên, nó cũng giơ tay.\n\nChiếc loa cạnh cửa kêu tách một tiếng. “Chào mừng về nhà, Elias.”\n\nCái tên vừa vặn y như chiếc áo khoác.',
    },
    p10: {
      title: 'Dây điện', kind: 'Không gian · Xoay',
      prompt: 'Nối nguồn điện tới cả ba bóng đèn.',
      controls: 'Chạm vào một ô để xoay nó một góc vuông. Dây sáng là dây đang có điện.',
      hints: ['Bắt đầu từ nguồn điện và đi theo dây sáng. Chỉ xoay ô tối đầu tiên nằm cạnh nó.', 'Ô thẳng có hai vị trí; ô góc có bốn.', 'Không phải ô nào cũng thuộc mạch — có những ô chỉ để đánh lạc hướng.'],
      reveal: 'Từng bóng đèn dưới hầm lần lượt sáng lên, vàng và yếu ớt.\n\nĐường dây này là tay bạn đi. Bạn nhận ra những chỗ làm tắt, băng dính ở chỗ lẽ ra phải là cầu đấu. Bạn làm việc này vào ban đêm, một mình, vì bạn không đủ sức để sai.',
    },
    p11: {
      title: 'Những chiếc thùng', kind: 'Hành động · Đẩy thùng',
      prompt: 'Đẩy mọi chiếc thùng vào ô được đánh dấu.',
      controls: 'Di chuyển bằng phím mũi tên, vuốt hoặc bàn điều khiển. Bạn chỉ đẩy được thùng, không kéo được. Hoàn tác thoải mái.',
      hints: ['Thùng bị đẩy vào góc sẽ kẹt mãi mãi — hãy dùng Hoàn tác.', 'Đứng sau thùng trước khi đẩy: phía bên kia phải còn một ô trống.', 'Đẩy chiếc thùng bên trái thẳng lên trước.'],
      reveal: 'Dưới chiếc thùng cuối cùng là một hộp cầu chì. Có một chiếc lớn hơn hẳn những chiếc còn lại: ba mươi ampe.\n\nBạn nhớ nó trong túi áo khoác. Bạn nhớ cái ổ của máy sưởi vốn dành cho loại hai mươi, và tiếng tách thỏa mãn khi ấn nó vào. Nó thôi nhảy. Mục đích chỉ có vậy. Toàn bộ mục đích chỉ có vậy.',
    },
    p12: {
      title: 'Khóa bi', kind: 'Hành động · Lăn bi',
      prompt: 'Lăn viên bi thép vào lỗ.',
      controls: 'Nghiêng bằng phím mũi tên, vuốt hoặc bàn điều khiển. Viên bi chỉ dừng lại khi chạm tường.',
      hints: ['Hãy nghĩ xem viên bi có thể DỪNG ở đâu. Nó cần thứ gì đó để chặn lại.', 'Đi ngược từ cái lỗ: từ những ô nào thì một lần lăn sẽ kết thúc ở lỗ?', 'Phải, lên, phải, xuống, trái, xuống.'],
      reveal: 'Viên bi rơi vào lỗ đánh cạch, và một cánh cửa ở cuối tầng hầm mở ra.\n\nPhía sau là một cầu thang đi lên — điều lẽ ra không thể có. Trên cùng là một căn phòng thoang thoảng mùi khói và nến sinh nhật.',
    },
    p13: {
      title: 'Chiếc hộp sinh nhật', kind: 'Không gian · Trọng lực',
      prompt: 'Xoay chiếc hộp để ngọn lửa rơi vào chiếc bánh.',
      controls: 'Xoay hộp sang trái hoặc phải (phím Q / E, phím mũi tên hoặc các nút). Ngọn lửa luôn rơi thẳng xuống.',
      hints: ['Sau mỗi lần xoay, ngọn lửa rơi xa hết mức có thể. Hãy tính chỗ nó sẽ dừng trước khi xoay.', 'Đôi khi phải xoay cùng một chiều hai lần mới vòng qua được bức tường.', 'Phải, trái, rồi phải bốn lần, rồi trái.'],
      reveal: 'Ngọn lửa chạm vào chiếc bánh và cả mười bảy ngọn nến cùng bừng sáng.\n\nBạn đã ký biên bản kiểm tra mà không hề định giữ lời. Bạn đã nói dối cô ấy về người thợ điện. Bạn đã ấn chiếc cầu chì ba mươi vào. Cô ấy nhờ bạn xuống xem. Bạn đi ngang qua cửa phòng cô ấy. Lúc 2:14, mạch máy sưởi chập và ngọn lửa bùng lên trong bức tường phòng cô ấy.\n\nMọi ổ khóa trong ngôi nhà này đều là một ký ức chính bạn đã khóa lại, và bạn vừa mở cái cuối cùng. Cửa chính giờ đã mở khóa. Nó vẫn luôn mở được từ phía này.',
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
          { text: 'Bị đóng ván từ bên ngoài. Không chim chóc, không gió, không tiếng xe. Ngoài kia không có gì phát ra âm thanh.' },
        ] },
        clock: { name: 'Đồng hồ treo tường', states: [
          { text: 'Kim đồng hồ dừng ở 2:14 và không nhúc nhích.' },
          { text: 'Một chiếc đồng hồ rẻ tiền. Cả hai kim đều quay ngược. Trên mặt số có khắc hai vạch đỏ.', actions: [{ label: 'Dừng kim đồng hồ' }] },
        ] },
        bed: { name: 'Chiếc giường hẹp', states: [
          { text: 'Ga giường còn ấm, như thể có người vừa dậy. Vết lõm trên gối rất nhỏ.', actions: [MATTRESS] },
          { text: 'Một chiếc giường đơn hẹp. Vết lõm trên gối quá nhỏ để là của bạn. Tấm đệm hơi gồ lên ở một bên.', actions: [MATTRESS] },
        ] },
        nightstand: { name: 'Ngăn kéo tủ đầu giường', uses: { 'brass-key': { effect: { message: 'Ngăn kéo mở ra. Bên trong: một tấm ảnh bị cắt thành chín mảnh vuông.' } } }, states: [
          { text: 'Ngăn kéo giờ đã trống.' },
          { text: 'Một ngăn kéo nhỏ với lỗ khóa đồng tí hon. Bị khóa.' },
        ] },
        diary: { name: 'Cuốn nhật ký', states: [{ text: 'Một cuốn nhật ký đã bị xé gần hết các trang. Còn một trang dính lại.', actions: [{ label: 'Đọc trang cuối' }] }] },
        phone: { name: 'Điện thoại', states: [
          { text: 'Không có sóng. Chuỗi tin nhắn từ số máy không thể có đã dài thêm.', actions: [{ label: 'Đọc tin nhắn mới nhất' }] },
          { text: 'Không có sóng. Một tin nhắn mới đang chờ.', actions: [{ label: 'Đọc tin nhắn mới nhất' }] },
          { text: 'Không có sóng. Một tin nhắn mới đang chờ.', actions: [{ label: 'Đọc tin nhắn mới nhất' }] },
          { text: 'Không sóng, không pin. Một tin nhắn từ một số máy có quá nhiều chữ số.', actions: [{ label: 'Đọc tin nhắn' }] },
        ] },
        frame: { name: 'Khung ảnh', states: [
          { text: 'Tấm ảnh đã nguyên vẹn: một cô bé đội vương miện giấy, và một người đàn ông mặc áo khoác xám sau lưng cô.' },
          { text: 'Một khung ảnh trống. Chín mảnh ảnh trong ngăn kéo sẽ vừa khít bên trong.', actions: [{ label: 'Ghép lại tấm ảnh' }] },
          { text: 'Một khung ảnh trống. Thứ từng ở trong đó đã bị cắt ra và mang đi.' },
        ] },
        coat: { name: 'Áo khoác trên ghế', states: [
          { text: 'Áo khoác của bạn. Nó vẫn còn mùi khói.', actions: [{ label: 'Đọc mác áo' }] },
          { text: 'Một chiếc áo khoác dạ xám của đàn ông vắt trên một chiếc ghế trẻ con. Nó quá rộng so với căn phòng này.', actions: [{ label: 'Kiểm tra lớp lót' }] },
        ] },
        door1: { name: 'Cửa thép', uses: { 'door-dial': { effect: { message: 'Vòng đồng vừa khít với hốc trống. Giờ trên cửa có ba vòng xoay được.' } } }, states: [
          { text: 'Cánh cửa thép mở ra một hành lang tối.', actions: [{ label: 'Đi ra hành lang' }] },
          { text: 'Ba vòng đồng trên cửa, mỗi vòng khắc một phần của lỗ khóa.', actions: [{ label: 'Xoay các vòng' }] },
          { text: 'Cánh cửa duy nhất. Bằng thép, cài then từ bên ngoài. Chỗ lẽ ra là tay nắm chỉ có một hốc tròn, thiếu mất một vòng.' },
        ] },
      },
    },
    r2: {
      title: 'Phòng làm việc bị lãng quên', subtitle: 'Giấy tờ, và những gì đã ký',
      enter: { 'r2-first': 'Giấy tờ ở khắp nơi. Có ai đó đã lục tung căn phòng này để tìm một thứ — hoặc giấu nó ở đây.', 'r2-chairs': 'Mọi chiếc ghế trong phòng làm việc đều đã bị xoay về phía cửa.' },
      hotspots: {
        back2: { name: 'Hành lang', states: [{ text: 'Hành lang dẫn về phòng của cô gái.', actions: [{ label: 'Quay lại phòng ngủ' }] }] },
        board: { name: 'Bảng ghim', states: [
          { text: 'Những sợi chỉ đỏ vẽ thành một con mắt nhìn xuống chiếc bàn — nhưng chỉ khi đứng đúng chỗ bạn đã đứng.' },
          { text: 'Một bảng ghim chằng chịt chỉ đỏ, ghim ở những độ sâu khác nhau. Trông như một mớ hỗn độn. Có lẽ không phải vậy, nếu nhìn từ đúng chỗ.', actions: [{ label: 'Tìm đúng chỗ đứng' }] },
        ] },
        desk: { name: 'Bàn làm việc', states: [
          { text: 'Sơ đồ ngôi nhà nằm nguyên vẹn trên bàn.', actions: [RECEIPT, BLOTTER] },
          { text: 'Một chiếc bàn nặng. Có đủ chỗ để bày các mảnh sơ đồ ra.', actions: [{ label: 'Ghép sơ đồ ngôi nhà' }, RECEIPT, BLOTTER] },
          { text: 'Một chiếc bàn nặng ngập trong hóa đơn. Ngăn kéo bị kẹt cứng.', actions: [RECEIPT, BLOTTER] },
        ] },
        lamp: { name: 'Đèn bàn', states: [{ text: 'Một chiếc đèn bàn chập chờn theo nhịp riêng. Lớp nỉ dưới đế đèn bị cộm.', actions: [{ label: 'Nghiêng chiếc đèn' }] }] },
        safe: { name: 'Két sắt bí mật', states: [
          { text: 'Két sắt mở toang và trống rỗng.' },
          { text: 'Sau bảng ghim, đúng như sơ đồ chỉ: một két sắt. Trên cửa két là một bức tượng dây thép uốn cong trong ánh đèn bàn, và trên tường có vẽ đường viền hình chiếc chìa khóa.', actions: [{ label: 'Xoay bức tượng' }] },
        ] },
        door2: { name: 'Cửa ghi QS.', uses: { 'observation-key': { effect: { message: 'Chiếc chìa xoay nặng nề. Ánh xanh từ các màn hình tràn ra.' } } }, states: [
          { text: 'Cửa phòng quan sát đang mở.', actions: [{ label: 'Vào phòng quan sát' }] },
          { text: 'Một cánh cửa hẹp in chữ QS. Bị khóa. Lỗ khóa dài, kiểu cũ.' },
        ] },
      },
    },
    r3: {
      title: 'Phòng quan sát', subtitle: 'Ai theo dõi kẻ theo dõi',
      enter: { 'r3-first': 'Có người đã ngồi trên chiếc ghế này rất, rất lâu.', 'r3-late': 'Tất cả màn hình giờ cùng chiếu một cảnh: phòng của cô gái, và một bóng người nhỏ ngồi trên giường, chờ đợi.' },
      hotspots: {
        back3: { name: 'Phòng làm việc', states: [{ text: 'Quay về phía phòng làm việc.', actions: [{ label: 'Trở lại phòng làm việc' }] }] },
        cameras: { name: 'Cảm biến ánh sáng', states: [
          { text: 'Cảm biến đỏ đang sáng, được tia sáng nuôi.' },
          { text: 'Một ngọn đèn, một dãy gương nghiêng và một cảm biến màu đỏ. Mọi thứ trong phòng đều chết cho đến khi ánh sáng chạm tới cảm biến.', actions: [{ label: 'Chỉnh các tấm gương' }] },
        ] },
        monitors: { name: 'Dàn màn hình', states: [
          { text: 'Mười sáu màn hình, một đêm, một người đàn ông mặc áo khoác xám.' },
          { text: 'Một bức tường mười sáu màn hình nhỏ, cái bật cái tắt. Chúng được nối với nhau theo một cách lạ lùng.', actions: [{ label: 'Bật các màn hình' }] },
          { text: 'Một bức tường màn hình đã chết. Bóng của bạn trong mỗi cái lại hơi khác nhau.' },
        ] },
        reel: { name: 'Máy ghi âm', states: [
          { text: 'Cuộn băng đã chạy hết. Cuộn thu vẫn tiếp tục quay.', actions: [{ label: 'Phát lại mặt B' }] },
          { text: 'Một chiếc máy ghi âm băng cối, băng đã lắp sẵn. Nó không có điện.' },
        ] },
        mixer: { name: 'Bàn trộn âm', states: [{ text: 'Một bàn trộn âm nhỏ. Một tấm mặt chỉ còn treo trên một con vít; có thứ gì đó màu nhạt lộ ra ở khe hở.', actions: [{ label: 'Cạy tấm mặt ra' }] }] },
        glass: { name: 'Tấm kính một chiều', states: [
          { text: 'Chỉ là bóng của bạn, đúng nhịp rồi.' },
          { text: 'Trong tấm kính tối, bóng của bạn mặc áo khoác xám. Bạn không mặc áo khoác.', actions: [{ label: 'Tiếp tục nhìn' }] },
          { text: 'Một tấm kính một chiều. Bóng của bạn cử động chậm hơn bạn một nhịp.' },
        ] },
        door3: { name: 'Hành lang camera', states: [
          { text: 'Cửa hầm cuối hành lang đang mở. Hơi lạnh bốc lên theo cầu thang.', actions: [{ label: 'Đi xuống tầng hầm' }] },
          { text: 'Một hành lang dẫn tới cửa hầm, có hai camera xoay canh gác.', actions: [{ label: 'Lẻn qua hành lang' }] },
          { text: 'Một hành lang tối. Không có màn hình thì bạn không thấy nó dẫn tới đâu.' },
        ] },
      },
    },
    r4: {
      title: 'Tầng hầm', subtitle: 'Nơi mọi chuyện bắt đầu',
      enter: { 'r4-first': 'Tối om. Không khí có vị khói cũ.', 'r4-heat': 'Máy sưởi giờ đã ấm, dù chẳng có gì bật nó lên.' },
      hotspots: {
        stairs: { name: 'Cầu thang xuống hầm', states: [{ text: 'Mười một bậc thang dẫn lên.', actions: [{ label: 'Leo lên lại' }] }] },
        panel: { name: 'Bảng dây điện', states: [
          { text: 'Bảng điện kêu ù ù đều đặn, như một thứ gì đó đang ngủ.' },
          { text: 'Một bảng điện mở toang gồm những ô dây vuông, ô nào cũng bị vặn sai hướng. Ba bóng đèn tắt ngấm treo bên dưới.', actions: [{ label: 'Xoay các ô dây' }] },
        ] },
        crates: { name: 'Những chiếc thùng', states: [
          { text: 'Các thùng đã nằm đúng vạch. Hộp cầu chì đang mở.' },
          { text: 'Những chiếc thùng nặng, và các vạch sơn trên sàn đánh dấu chỗ của chúng.', actions: [{ label: 'Đẩy các thùng' }] },
          { text: 'Những hình khối trong bóng tối. Quá tối để di chuyển thứ gì cho an toàn.' },
        ] },
        heater: { name: 'Máy sưởi treo tường', states: [
          { text: 'Một chiếc máy sưởi cháy đen. Vết cháy leo lên tường thành một hình cao và xuyên qua trần — về phía phòng cô ấy.', actions: [{ label: 'Thò tay ra sau máy sưởi' }] },
          { text: 'Một thứ gì đó to và bằng kim loại sát tường. Trong bóng tối này, bạn không muốn thò tay ra phía sau nó.' },
        ] },
        balllock: { name: 'Khóa bi', states: [
          { text: 'Viên bi thép nằm trong lỗ. Ổ khóa đã mở.' },
          { text: 'Một ổ khóa với viên bi thép lăn trong một khay phẳng. Nghiêng khay đến khi bi rơi vào lỗ.', actions: [{ label: 'Nghiêng khóa bi' }] },
          { text: 'Một ổ khóa trên bức tường cuối. Các thùng chất đống chắn phía trước.' },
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
          { text: 'Trong gương, căn phòng này cháy đen. Khi bạn nhìn khỏi gương, mọi thứ lại nguyên vẹn.' },
        ] },
        clock5: { name: 'Chiếc đồng hồ', states: [{ text: 'Cũng chiếc đồng hồ trong phòng cô ấy, chỉ 2:14. Nó không chạy chút nào.' }] },
        table: { name: 'Chiếc hộp sinh nhật', states: [
          { text: 'Mười bảy ngọn nến, tất cả đều đã thắp.' },
          { text: 'Một chiếc bánh với mười bảy ngọn nến chưa thắp, đặt trong một chiếc hộp kính. Một ngọn lửa nhỏ chập chờn ở góc hộp.', actions: [{ label: 'Xoay chiếc hộp' }] },
        ] },
        envelope: { name: 'Phong bì', states: [
          { text: `Cả bốn mảnh đều khớp. Lá thư của Nora, nguyên vẹn:\n\n${[L1, L2, L3, L4].join('\n\n')}` },
          { text: 'Một phong bì gửi “E.”. Nó trống rỗng. Lá thư đã bị xé làm bốn mảnh và giấu đi — mỗi căn phòng bạn đi qua có một mảnh.' },
        ] },
        door5: { name: 'Cửa chính', states: [
          { text: 'Cửa chính. Ánh sáng ban ngày thật dưới khe cửa, và tiếng xe ngoài đường.', actions: [{ label: 'Đứng trước cửa' }] },
          { text: 'Cửa chính. Nó không nhúc nhích. Chiếc hộp trên bàn đang chờ.' },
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
        'Những tuần sau đó, bạn ngủ mà không còn giọng nói kia. Mỗi khi nghĩ về ngôi nhà, bạn nghĩ đến một cô bé đội vương miện giấy, cúi xuống bên chiếc bánh —',
        '— và lần này bạn có mặt khi cô ấy thổi tắt những ngọn nến.',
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
