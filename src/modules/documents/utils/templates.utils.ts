import { dateLabel, formatNumber } from '@/lib/format'
import type { Doc, Kind, Schedule } from '@/modules/documents/types/documents.types'
import { total } from '@/modules/documents/utils/pricing.utils'
export function scheduleFor(kind: Kind, date: string): Schedule {
  const end = new Date(date + 'T12:00:00Z')
  end.setUTCDate(end.getUTCDate() + (kind === 'Báo giá' ? 14 : kind === 'Hợp đồng thiết kế' || kind === 'Hợp đồng mua bán' ? 29 : 364))
  return {
    start: date,
    end: end.toISOString().slice(0, 10),
    advance: 50,
    warranty: 90,
    review: 5,
    paymentDays: 5,
  }
}

const COMMON_TERMS = `
Bảo mật và xử lý dữ liệu
Mỗi bên giới hạn quyền tiếp cận thông tin kinh doanh, tài khoản và dữ liệu cá nhân cho người cần thực hiện hợp đồng. Bên A chỉ xử lý dữ liệu theo chỉ dẫn hợp pháp của Bên B và thông báo ngay khi phát hiện truy cập trái phép. Bên B chịu trách nhiệm về quyền thu thập, cung cấp và đăng tải nội dung của mình.

Thay đổi, vi phạm và chấm dứt
Mọi thay đổi về phạm vi, phí hoặc thời hạn đều cần được hai bên xác nhận bằng văn bản trước khi thực hiện. Khi một bên vi phạm, bên kia thông báo nội dung cần khắc phục. Sau 10 ngày kể từ khi nhận thông báo mà vi phạm vẫn tiếp diễn, bên bị vi phạm có quyền chấm dứt bằng văn bản. Hai bên đối soát phần đã thực hiện và hoàn trả khoản thu vượt giá trị đó trong 10 ngày.

Giải quyết tranh chấp và hiệu lực
Hai bên ưu tiên thương lượng. Nếu không đạt thỏa thuận, mỗi bên có quyền yêu cầu Tòa án có thẩm quyền giải quyết theo pháp luật Việt Nam. Hợp đồng có hiệu lực từ ngày hai bên ký. Các nghĩa vụ thanh toán, bảo mật và bàn giao còn tồn tại tiếp tục được thực hiện sau khi kết thúc hợp đồng.`

export const DOCUMENT_TEMPLATES: Record<Kind, string> = {
  'Báo giá': `Phạm vi cung cấp
{{benA}} kính gửi {{benB}} báo giá cho các hạng mục và số lượng ghi trong bảng trên. Tên miền, dịch vụ bên thứ ba và yêu cầu bổ sung chỉ được tính phí khi có hạng mục tương ứng hoặc được khách hàng chấp thuận riêng.

Giá và thanh toán dự kiến
Tổng giá trị là {{gia}}, đã tính khoản thuế thể hiện trong bảng. Dự kiến tạm ứng {{tyLe}}% ({{tamUng}}) khi đặt hàng và thanh toán {{conLai}} sau nghiệm thu.

Hiệu lực và xác nhận
Báo giá áp dụng từ {{batDau}} đến hết {{ketThuc}}. Để đặt dịch vụ, khách hàng xác nhận mã báo giá, hạng mục và thông tin xuất hóa đơn. Bên cung cấp gửi hợp đồng hoặc xác nhận đơn hàng kèm lịch triển khai trước khi bắt đầu.`,
  'Hợp đồng thiết kế':
    `Sản phẩm và phạm vi thiết kế
Bên A thiết kế, xây dựng và bàn giao website cho Bên B theo bảng hạng mục. Hai bên dùng danh sách chức năng và giao diện được Bên B xác nhận làm cơ sở triển khai và nghiệm thu. Tên miền, hosting, nội dung và giấy phép bên thứ ba được cung cấp khi có ghi trong bảng.

Tiến độ và phối hợp
Thời gian triển khai từ {{batDau}} đến hết {{ketThuc}}. Bên B cung cấp nội dung, nhận diện thương hiệu và quyền truy cập cần thiết vào ngày bắt đầu. Bên A gửi bản giao diện để Bên B duyệt trước khi lập trình. Nếu thiếu đầu vào ảnh hưởng tiến độ, Bên A thông báo và đề xuất lịch điều chỉnh để Bên B xác nhận.

Giá trị và lịch thanh toán
Giá trị hợp đồng là {{gia}}. Bên B tạm ứng {{tyLe}}% tương ứng {{tamUng}} trong {{hanTra}} ngày kể từ ngày ký và thanh toán {{conLai}} trong {{hanTra}} ngày kể từ ngày nghiệm thu. Hai bên ghi nhận từng khoản bằng chứng từ thanh toán.

Kiểm thử và nghiệm thu
Bên A gửi đường dẫn kiểm thử và danh sách chức năng đã hoàn thành. Trong {{nghiemThu}} ngày kể từ khi nhận, Bên B xác nhận nghiệm thu hoặc gửi danh sách lỗi đối chiếu với phạm vi đã duyệt. Bên A sửa lỗi thuộc phạm vi và gửi lại để Bên B kiểm tra. Hai bên lập xác nhận nghiệm thu bằng văn bản.

Bàn giao và quyền khai thác
Khi nghiệm thu, Bên A bàn giao tài khoản quản trị và hướng dẫn vận hành. Sau khi thanh toán đủ, Bên B được khai thác và chỉnh sửa phần thiết kế riêng của mình. Mã nguồn được bàn giao khi có ghi trong bảng hạng mục. Thư viện, nền tảng và tài nguyên có sẵn tiếp tục áp dụng điều kiện cấp phép tương ứng.

Bảo hành
Bên A sửa miễn phí lỗi khiến chức năng hoạt động sai so với phạm vi nghiệm thu trong {{baoHanh}} ngày kể từ ngày nghiệm thu. Bên B gửi mô tả và các bước tái hiện lỗi. Yêu cầu tính năng mới, sự cố do tự sửa mã hoặc do nhà cung cấp bên ngoài được báo chi phí trước khi xử lý.
` + COMMON_TERMS,
  'Hợp đồng mua bán':
    `Đối tượng mua bán
Bên A bán và Bên B mua các hạng mục trong bảng trên theo số lượng, mô tả và đơn giá đã ghi. Đối với website, bộ bàn giao gồm bản triển khai, tài khoản quản trị và hướng dẫn vận hành. Tên miền, mã nguồn và giấy phép của bên thứ ba thuộc phạm vi bàn giao khi được liệt kê trong bảng.

Giá và thanh toán
Tổng giá mua là {{gia}}. Bên B thanh toán trước {{tyLe}}%, tương ứng {{tamUng}}, trong {{hanTra}} ngày kể từ ngày ký. Số tiền còn lại là {{conLai}}, đến hạn trong {{hanTra}} ngày kể từ ngày hai bên ký biên bản nghiệm thu.

Thời hạn và phương thức bàn giao
Bên A thực hiện bàn giao từ ngày {{batDau}} đến hết ngày {{ketThuc}}. Hai bên lập biên bản ghi từng hạng mục, số lượng, tình trạng và ngày tiếp nhận. Đối với tài khoản và tệp điện tử, Bên A gửi qua kênh bảo mật cho người đại diện Bên B. Bên B đổi thông tin xác thực sau khi nhận.

Kiểm tra và nghiệm thu
Trong {{nghiemThu}} ngày kể từ khi nhận đủ hạng mục, Bên B đối chiếu với danh mục mua bán, ký nghiệm thu hoặc thông báo bằng văn bản phần còn thiếu, sai quy cách hoặc lỗi vận hành. Bên A bổ sung hoặc sửa lỗi và gửi lại để hai bên xác nhận.

Quyền đối với sản phẩm
Bên A bảo đảm có quyền cung cấp các hạng mục đã bán. Sau khi Bên B thanh toán đủ, Bên A hoàn tất việc chuyển giao quyền quản trị và các quyền tài sản được liệt kê trong danh mục mua bán. Thành phần do bên thứ ba cấp phép tiếp tục được sử dụng theo giấy phép đi kèm.

Bảo hành sau bàn giao
Trong {{baoHanh}} ngày kể từ ngày nghiệm thu, Bên A tiếp nhận và sửa miễn phí các lỗi của sản phẩm so với mô tả trong bảng. Bên B cung cấp thông tin để tái hiện lỗi. Các yêu cầu nâng cấp và chi phí phát sinh cần được Bên B chấp thuận trước khi thực hiện.
` + COMMON_TERMS,
  'Hợp đồng thuê':
    `Dịch vụ cho thuê và kích hoạt
Bên A cho Bên B thuê một website theo cấu hình và hạng mục trong bảng dịch vụ, duy trì môi trường lưu trữ và cấp tài khoản quản trị nội dung khi kích hoạt. Bên A quản lý hạ tầng, nền tảng và bản cập nhật. Bên B quản lý nội dung và hoạt động kinh doanh trên website.

Kỳ thuê và tiền thuê
Kỳ thuê bắt đầu ngày {{batDau}} và kết thúc hết ngày {{ketThuc}}. Tiền thuê trọn kỳ là {{gia}}. Bên B thanh toán một lần trong {{hanTra}} ngày kể từ ngày bắt đầu kỳ thuê. Phí mở rộng dung lượng, tên miền hoặc dịch vụ bổ sung chỉ phát sinh sau khi Bên B xác nhận báo giá riêng.

Vận hành, sao lưu và hỗ trợ
Bên A theo dõi hoạt động của website, sao lưu dữ liệu hằng tuần và lưu bản sao trong 30 ngày. Bên B thông báo sự cố kèm thời điểm và mô tả ảnh hưởng. Bên A phản hồi trong một ngày làm việc, thông báo tiến độ khôi phục và báo trước các đợt bảo trì có kế hoạch qua đầu mối của Bên B.

Quyền quản trị và sử dụng
Bên B được tạo tài khoản cho nhân sự vận hành và chịu trách nhiệm phân quyền. Bên B giữ quyền đối với nội dung và dữ liệu do mình cung cấp. Bên A giữ quyền đối với nền tảng cho thuê. Việc chuyển giao mã nguồn hoặc cho bên thứ ba thuê lại cần có thỏa thuận riêng.

Gia hạn và trả dữ liệu
Việc gia hạn cần được hai bên xác nhận bằng văn bản trước khi hết kỳ thuê. Khi dịch vụ kết thúc, Bên A ngừng truy cập công khai và dành 15 ngày để Bên B yêu cầu xuất dữ liệu nội dung, khách hàng và đơn hàng hiện có. Bên A bàn giao qua kênh bảo mật và xóa dữ liệu sản xuất sau thời hạn này, trừ phần phải lưu theo pháp luật. Bản sao lưu hết hạn theo chu kỳ 30 ngày.
` + COMMON_TERMS,
  'Hợp đồng sử dụng':
    `Phạm vi cấp quyền
Bên A cấp cho Bên B quyền sử dụng không độc quyền các chức năng website ghi trong bảng hạng mục để phục vụ hoạt động của Bên B. Quyền sử dụng bao gồm tài khoản quản trị và quyền tạo người dùng nội bộ theo cấu hình dịch vụ.

Thời hạn và phí sử dụng
Quyền sử dụng có thời hạn từ {{batDau}} đến hết {{ketThuc}}. Phí cấp quyền cho toàn bộ thời hạn là {{gia}}, thanh toán một lần trong {{hanTra}} ngày kể từ ngày bắt đầu sử dụng. Mở rộng số lượng người dùng hoặc bổ sung chức năng được thực hiện sau khi hai bên xác nhận phạm vi và phí.

Kích hoạt và hỗ trợ tài khoản
Bên A cấp thông tin đăng nhập và hướng dẫn sử dụng khi bắt đầu thời hạn. Bên B thay mật khẩu khi tiếp nhận, thu hồi tài khoản của người nghỉ việc và báo ngay khi nghi ngờ lộ thông tin. Bên A tiếp nhận yêu cầu khôi phục truy cập, xác minh người yêu cầu và phản hồi trong một ngày làm việc.

Sở hữu trí tuệ và giới hạn khai thác
Bên A giữ quyền đối với phần mềm, mã nguồn và tài liệu nền tảng. Bên B giữ quyền đối với dữ liệu và nội dung của mình. Bên B chỉ cấp tài khoản cho người dùng được phép và phải có sự đồng ý bằng văn bản của Bên A trước khi phân phối, cấp lại quyền hoặc cung cấp nền tảng cho đơn vị khác.

Kết thúc quyền sử dụng
Hai bên xác nhận bằng văn bản nếu tiếp tục cấp quyền cho kỳ mới. Bên B có thể yêu cầu xuất dữ liệu của mình trước khi hết hạn hoặc trong 15 ngày sau khi kết thúc. Bên A khóa tài khoản vận hành khi hết hạn, bàn giao bản xuất theo yêu cầu và xóa dữ liệu của Bên B sau thời hạn nhận yêu cầu, trừ phần phải lưu theo pháp luật.
` + COMMON_TERMS,
}

export function renderTerms(d: Doc) {
  if (!d.schedule) return d.terms
  const s = d.schedule,
    price = total(d)
  const advance = Math.round((price * s.advance) / 100)
  const amount = (n: number) => formatNumber(n) + ' đồng'
  const values: Record<string, string> = {
    benA: d.supplier,
    benB: d.client,
    batDau: dateLabel(s.start),
    ketThuc: dateLabel(s.end),
    gia: amount(price),
    tamUng: amount(advance),
    conLai: amount(price - advance),
    tyLe: String(s.advance),
    hanTra: String(s.paymentDays),
    nghiemThu: String(s.review),
    baoHanh: String(s.warranty),
  }
  return d.terms.replace(/\{\{(\w+)\}\}/g, (token, key: string) => values[key] ?? token)
}
