import React from 'react';
import Link from 'next/link';
import {
  Shield,
  MapPin,
  Map,
  ArrowRight,
  Compass,
  AlertTriangle,
  School,
  CheckCircle2,
  Lock,
  Layers,
  Inbox,
  Clock,
  Users,
  Building2,
  HeartHandshake,
  FileSearch,
  EyeOff,
  Sparkles,
  Activity,
  SlidersHorizontal,
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Card, CardContent } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import { AnimatedStudentHero } from '@/components/hero/AnimatedStudentHero';
import { TAM_HIEP_SCHOOL_GEO } from '@/lib/constants/geo';

export default function HomePage() {
  return (
    <div className="pb-20">
      {/* =========================================================================
          SECTION 1: HERO SECTION (Split Layout with Emil Kowalski Staggered Entrance)
         ========================================================================= */}
      <section className="relative overflow-hidden bg-navy-950 text-white pt-16 sm:pt-20 lg:pt-24 xl:pt-28 pb-16 sm:pb-20 lg:pb-24 px-4 sm:px-6 lg:px-8">
        {/* Subtle structural grid background */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-14 items-center">
            {/* Cột trái (6 cols): Thông điệp & CTAs với Staggered Sequence */}
            <div className="lg:col-span-6 xl:col-span-6 space-y-6 sm:space-y-7 text-center lg:text-left z-10">
              {/* Badge Định vị (Stagger 1: 0ms) */}
              <div className="animate-hero-1 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/15 border border-blue-400/25 text-blue-300 text-xs font-semibold tracking-wide hover:border-blue-400/50 transition-colors">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Nền tảng Đa trường học – An toàn Giao thông Cổng trường</span>
              </div>

              {/* Tiêu đề chính (Stagger 2: 120ms) */}
              <h1 className="animate-hero-2 text-3xl sm:text-4xl lg:text-5xl xl:text-[52px] font-extrabold tracking-tight leading-[1.15] text-white">
                CỔNG TRƯỜNG AN TOÀN <br />
                <span className="text-sky-400">
                  Bắt đầu từ những dữ liệu nhỏ
                </span>
              </h1>

              {/* Giới thiệu nền tảng (Stagger 3: 240ms) */}
              <p className="animate-hero-3 text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-xl mx-auto lg:mx-0">
                SAFE SCHOOL MAP hướng đến hỗ trợ theo dõi, tiếp nhận, xác minh và tổng hợp thông tin an toàn giao thông khu vực cổng trường trên phạm vi thành phố Đồng Nai. Trong giai đoạn triển khai ban đầu, dự án tập trung nghiên cứu và khảo sát tại khu vực Biên Hòa (cũ).
              </p>

              {/* Khung hành động chính CTAs (Stagger 4: 360ms) */}
              <div className="animate-hero-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <Button
                  href="/ban-do"
                  variant="primary"
                  size="lg"
                  leftIcon={<Map className="w-5 h-5 text-blue-200" />}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  className="w-full sm:w-auto font-bold shadow-lg shadow-blue-600/30 text-sm sm:text-base"
                >
                  Khám phá bản đồ
                </Button>

                <Button
                  href="/gui-phan-anh"
                  variant="secondary"
                  size="lg"
                  leftIcon={<AlertTriangle className="w-4 h-4 text-amber-500" />}
                  className="w-full sm:w-auto font-bold bg-white text-navy-950 hover:bg-slate-100 border-white/20 text-sm sm:text-base"
                >
                  Gửi phản ánh
                </Button>
              </div>

              {/* Thông tin phạm vi địa lý & định hướng */}
              <div className="animate-hero-4 pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs text-slate-300">
                <div className="flex items-center gap-2 p-2 px-3 rounded-xl bg-slate-900/90 border border-slate-800 transition-all duration-micro hover:border-slate-700 hover:scale-[1.02]">
                  <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span>Định hướng phát triển: <strong className="text-white">TP. Đồng Nai (ĐVHC mới)</strong></span>
                </div>
                <div className="flex items-center gap-2 p-2 px-3 rounded-xl bg-slate-900/90 border border-slate-800 transition-all duration-micro hover:border-slate-700 hover:scale-[1.02]">
                  <School className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Triển khai ban đầu: <strong className="text-white">Khu vực TP. Biên Hòa (cũ)</strong></span>
                </div>
              </div>
            </div>

            {/* Cột phải (6 cols): Hoạt cảnh 2D minh họa Học sinh tham gia giao thông an toàn */}
            <div className="animate-hero-visual lg:col-span-6 xl:col-span-6 relative w-full flex items-center justify-center lg:justify-end min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] xl:min-h-[620px]">
              <AnimatedStudentHero />
            </div>
          </div>
        </div>

        {/* Soft bottom edge transition into the light canvas */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-navy-950/80 to-transparent pointer-events-none" />
      </section>

      {/* =========================================================================
          SECTION 2: TRUST & PRIVACY INVARIANTS (3 Clean Elevated Cards, Separated from Hero)
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Trục 1: Quyền riêng tư */}
          <div className="block-elevated rounded-2xl p-6 sm:p-8 flex flex-col justify-between h-full group relative overflow-hidden">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold shadow-xs transition-transform duration-micro group-hover:scale-110 border border-blue-100">
                <EyeOff className="w-6 h-6 text-blue-600" />
              </div>
              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-navy-950 group-hover:text-blue-600 transition-colors">
                  Không bắt buộc tên / SĐT
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Người dân hoàn toàn có thể gửi phản ánh ẩn danh. Không có bất kỳ rào cản tài khoản nào đối với cộng đồng khi chia sẻ thông tin an toàn.
                </p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-blue-600">Bảo mật thông tin</span>
              <div className="h-1 w-12 rounded-full bg-blue-500/80 transition-all duration-ui group-hover:w-20" />
            </div>
          </div>

          {/* Trục 2: Bảo mật hình ảnh */}
          <div className="block-elevated rounded-2xl p-6 sm:p-8 flex flex-col justify-between h-full group relative overflow-hidden">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold shadow-xs transition-transform duration-micro group-hover:scale-110 border border-emerald-100">
                <Lock className="w-6 h-6 text-emerald-600" />
              </div>
              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-navy-950 group-hover:text-emerald-600 transition-colors">
                  Ảnh gốc lưu trữ riêng tư
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Hình ảnh gốc được bảo vệ nghiêm ngặt trong phân vùng riêng tư. Hệ thống làm mờ nhận diện và loại bỏ hoàn toàn siêu dữ liệu EXIF trước khi xử lý.
                </p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-emerald-600">Quyền riêng tư</span>
              <div className="h-1 w-12 rounded-full bg-emerald-500/80 transition-all duration-ui group-hover:w-20" />
            </div>
          </div>

          {/* Trục 3: Thẩm định trách nhiệm */}
          <div className="block-elevated rounded-2xl p-6 sm:p-8 flex flex-col justify-between h-full group relative overflow-hidden">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold shadow-xs transition-transform duration-micro group-hover:scale-110 border border-purple-100">
                <CheckCircle2 className="w-6 h-6 text-purple-600" />
              </div>
              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-navy-950 group-hover:text-purple-600 transition-colors">
                  Xác minh bởi nhà trường
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Mọi phản ánh đều được Ban Giám hiệu và Ban ATGT nhà trường thẩm định thủ công, ngăn chặn báo cáo sai lệch gây hoang mang.
                </p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-purple-600">Trách nhiệm thẩm định</span>
              <div className="h-1 w-12 rounded-full bg-purple-500/80 transition-all duration-ui group-hover:w-20" />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: PHẠM VI ĐỊA LÝ & LỘ TRÌNH MỞ RỘNG (Flat Split Layout, No Nested Cards)
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <ScrollReveal>
          <div className="bg-navy-950 text-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-slate-800 shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 text-sky-400 text-xs font-bold uppercase tracking-wider">
                  <School className="w-4 h-4" />
                  <span>Phạm vi địa lý &amp; Định hướng phát triển</span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-[1.2]">
                  Triển khai ban đầu tại Biên Hòa (cũ), hướng tới TP. Đồng Nai
                </h2>

                <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                  SAFE SCHOOL MAP được thiết kế cho mạng lưới nhiều trường học trên địa bàn thành phố Đồng Nai theo đơn vị hành chính mới. Trong giai đoạn đầu, dự án tập trung khảo sát và thu thập dữ liệu tại khu vực Biên Hòa (cũ) để làm nền tảng hoàn thiện quy trình trước khi mở rộng. Trường THPT Tam Hiệp là địa điểm khảo sát đầu tiên phục vụ thử nghiệm mô hình.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-slate-800/80 text-xs">
                  <div className="border-l-2 border-sky-400 pl-3.5 space-y-1">
                    <span className="text-[11px] text-slate-400 block font-semibold uppercase tracking-wide">Định hướng phát triển</span>
                    <span className="font-bold text-white text-sm block">TP. Đồng Nai (ĐVHC mới)</span>
                    <span className="text-[11px] text-slate-400 block">Hướng tới phục vụ đa trường học trên toàn địa bàn thành phố</span>
                  </div>

                  <div className="border-l-2 border-emerald-400 pl-3.5 space-y-1">
                    <span className="text-[11px] text-slate-400 block font-semibold uppercase tracking-wide">Phạm vi triển khai ban đầu</span>
                    <span className="font-bold text-white text-sm block">Khu vực Biên Hòa (cũ)</span>
                    <span className="text-[11px] text-slate-400 block">Nghiên cứu và tổng hợp dữ liệu trường học tại 30 phường/xã</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-slate-900/70 rounded-2xl p-6 border border-slate-800 space-y-4">
                <span className="text-xs font-bold text-sky-400 uppercase tracking-wider block">
                  Phân định 3 phạm vi dự án
                </span>
                <ul className="text-xs text-slate-300 divide-y divide-slate-800">
                  <li className="py-3 first:pt-0 flex items-start gap-2.5">
                    <Compass className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong className="text-white">Định hướng phát triển:</strong> Thành phố Đồng Nai theo đơn vị hành chính mới.</span>
                  </li>
                  <li className="py-3 flex items-start gap-2.5">
                    <Layers className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <span><strong className="text-white">Triển khai ban đầu:</strong> Khu vực thành phố Biên Hòa trước sắp xếp hành chính (Biên Hòa cũ).</span>
                  </li>
                  <li className="py-3 last:pb-0 flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong className="text-white">Khảo sát ban đầu:</strong> Trường THPT Tam Hiệp (địa điểm thử nghiệm quy trình đầu tiên).</span>
                  </li>
                </ul>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">Xem mạng lưới trường học</span>
                  <Button
                    href="/ban-do"
                    variant="outline"
                    size="sm"
                    leftIcon={<Map className="w-3.5 h-3.5 text-sky-400" />}
                    className="text-xs text-white border-slate-700 bg-slate-800 hover:bg-slate-700 transition-colors"
                  >
                    Mở bản đồ số
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* =========================================================================
          SECTION 4: SỐ LIỆU TỔNG QUAN & NGUYÊN TẮC TRUNG THỰC DỮ LIỆU
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <ScrollReveal>
          <SectionHeading
            title="Dữ liệu an toàn giao thông học đường"
            subtitle="Số liệu được tổng hợp trực tiếp từ cơ sở dữ liệu đã qua xác minh. Dữ liệu DEMO được tách riêng và không trộn vào thống kê thực."
          />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-10 sm:mt-12">
            {/* Card 1: Tổng số phản ánh */}
            <div className="block-elevated rounded-2xl p-6 sm:p-7 text-center flex flex-col items-center justify-between h-full space-y-3 relative group overflow-hidden">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mx-auto transition-transform duration-micro group-hover:scale-110 border border-blue-100 shadow-xs">
                <Inbox className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-semibold text-slate-500 block uppercase tracking-wider">
                  Tổng số phản ánh
                </span>
                <div className="text-2xl sm:text-3xl font-extrabold text-navy-950">
                  Chưa có
                </div>
              </div>
              <span className="text-[11px] text-slate-400 block pt-1 border-t border-slate-100 w-full">
                Dữ liệu từ người dân gửi
              </span>
            </div>

            {/* Card 2: Điểm cần chú ý đã công khai */}
            <div className="block-elevated rounded-2xl p-6 sm:p-7 text-center flex flex-col items-center justify-between h-full space-y-3 relative group overflow-hidden">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mx-auto transition-transform duration-micro group-hover:scale-110 border border-amber-100 shadow-xs">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-semibold text-slate-500 block uppercase tracking-wider">
                  Điểm cần chú ý (Hotspots)
                </span>
                <div className="text-2xl sm:text-3xl font-extrabold text-amber-600">
                  Chưa có
                </div>
              </div>
              <span className="text-[11px] text-slate-400 block pt-1 border-t border-slate-100 w-full">
                Đủ 5 điều kiện phê duyệt
              </span>
            </div>

            {/* Card 3: Điểm đã xử lý */}
            <div className="block-elevated rounded-2xl p-6 sm:p-7 text-center flex flex-col items-center justify-between h-full space-y-3 relative group overflow-hidden">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto transition-transform duration-micro group-hover:scale-110 border border-emerald-100 shadow-xs">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-semibold text-slate-500 block uppercase tracking-wider">
                  Điểm đã xử lý
                </span>
                <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600">
                  Chưa có
                </div>
              </div>
              <span className="text-[11px] text-slate-400 block pt-1 border-t border-slate-100 w-full">
                Sau can thiệp phân luồng
              </span>
            </div>

            {/* Card 4: Khu vực đang theo dõi */}
            <div className="block-elevated rounded-2xl p-6 sm:p-7 text-center flex flex-col items-center justify-between h-full space-y-3 relative group overflow-hidden">
              <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center mx-auto transition-transform duration-micro group-hover:scale-110 border border-purple-100 shadow-xs">
                <School className="w-5 h-5 text-purple-600" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-semibold text-slate-500 block uppercase tracking-wider">
                  Phạm vi triển khai ban đầu
                </span>
                <div className="text-xl sm:text-2xl font-extrabold text-navy-950">
                  Biên Hòa (cũ)
                </div>
              </div>
              <span className="text-[11px] text-blue-600 font-semibold block pt-1 border-t border-slate-100 w-full">
                Định hướng: TP. Đồng Nai
              </span>
            </div>
          </div>

          <div className="mt-8 sm:mt-10 text-center">
            <p className="text-xs text-slate-500 bg-slate-100/90 py-2 px-5 rounded-full inline-block border border-slate-200 shadow-2xs">
              * Nguyên tắc trung thực dữ liệu: Website không dùng số liệu giả mạo để lấp đầy giao diện khi hệ thống chưa tiếp nhận phản ánh thực tế.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* =========================================================================
          SECTION 5: QUY TRÌNH TIẾP NHẬN & XỬ LÝ 5 BƯỚC (Connected Timeline / Stepper)
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <ScrollReveal>
          <SectionHeading
            title="Năm bước tiếp nhận và xử lý minh bạch"
            subtitle="Mọi thông tin phản ánh đều tuân thủ quy trình kiểm soát chất lượng nhiều tầng trước khi được phép xuất hiện trên bản đồ công khai."
          />

          <div className="relative mt-10 sm:mt-14">
            {/* Đường nối ngang trên Desktop */}
            <div className="hidden lg:block absolute top-5 left-[10%] right-[10%] h-0.5 bg-slate-200 pointer-events-none" />

            <ol className="relative space-y-5 lg:space-y-0 lg:grid lg:grid-cols-5 lg:gap-6">
              {[
                {
                  step: 1,
                  role: 'Cộng đồng',
                  title: 'Gửi phản ánh',
                  desc: 'Học sinh, phụ huynh và người dân gửi ghi nhận về ùn tắc, dừng đỗ sai hoặc điểm khuất tầm nhìn quanh cổng trường.',
                  accent: 'bg-blue-600 text-white',
                },
                {
                  step: 2,
                  role: 'Hệ thống',
                  title: 'Tiếp nhận thông tin',
                  desc: 'Hệ thống lưu trữ trong vùng riêng tư, mã hóa mã tra cứu bảo mật và gắn trạng thái “Chờ xác minh”.',
                  accent: 'bg-navy-950 text-white',
                },
                {
                  step: 3,
                  role: 'Người xác minh',
                  title: 'Xác minh phản ánh',
                  desc: 'Cán bộ nhà trường đối chiếu thông tin, kiểm tra hiện trường thực địa. Từ chối bắt buộc phải ghi rõ lý do.',
                  accent: 'bg-amber-600 text-white',
                },
                {
                  step: 4,
                  role: 'Tổng hợp',
                  title: 'Tổng hợp Hotspot',
                  desc: 'Gom các phản ánh tương tự vào điểm cần chú ý (Hotspot), đánh giá mức độ nguy cơ thủ công (không dùng AI tự động).',
                  accent: 'bg-slate-700 text-white',
                },
                {
                  step: 5,
                  role: 'Ban Giám Hiệu',
                  title: 'Công khai & Xử lý',
                  desc: 'Người phê duyệt duyệt đủ 5 điều kiện để công khai lên bản đồ; phối hợp lực lượng can thiệp và cập nhật tiến độ.',
                  accent: 'bg-emerald-600 text-white',
                },
              ].map((item, idx, arr) => (
                <li
                  key={item.step}
                  className="relative flex items-start gap-4 lg:flex-col lg:items-center lg:text-center lg:gap-0 group"
                >
                  {/* Cột trái trên mobile: Node tròn + đường nối dọc */}
                  <div className="flex flex-col items-center shrink-0 lg:block">
                    <div
                      className={`w-9 h-9 lg:w-10 lg:h-10 rounded-full ${item.accent} font-bold text-sm flex items-center justify-center ring-4 ring-slate-50 shadow-xs transition-transform duration-micro group-hover:-translate-y-0.5 z-10`}
                    >
                      {item.step}
                    </div>
                    {idx < arr.length - 1 && (
                      <div className="w-0.5 h-8 bg-slate-200 mt-2 lg:hidden" />
                    )}
                  </div>

                  <div className="lg:mt-4 space-y-1 pb-2 lg:pb-0">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                      {item.role}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-navy-950 group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </ScrollReveal>
      </section>

      {/* =========================================================================
          SECTION 6: GIÁ TRỊ VÀ LỢI ÍCH 3 NHÓM ĐỐI TƯỢNG (Diverse Cards)
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <ScrollReveal>
          <div className="bg-slate-100/90 rounded-3xl p-6 sm:p-10 lg:p-14 border border-slate-200">
            <SectionHeading
              badge={<Badge variant="primary">Giá trị xã hội</Badge>}
              title="Lợi ích thiết thực cho các bên liên quan"
              subtitle="Dự án hướng đến việc giải quyết những bất cập giao thông bằng dữ liệu tin cậy và giải pháp thực tế."
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-10 sm:mt-12">
              {/* Nhóm 1: Học sinh & Phụ huynh */}
              <div className="block-elevated rounded-2xl p-6 sm:p-8 flex flex-col justify-between h-full space-y-4 bg-white relative group overflow-hidden">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center transition-transform duration-micro group-hover:scale-110 border border-blue-100 shadow-xs">
                    <Users className="w-6 h-6" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-navy-950 group-hover:text-blue-600 transition-colors">
                    Đối với Học sinh & Phụ huynh
                  </h3>
                  <ul className="text-xs sm:text-sm text-slate-600 space-y-2.5 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>Chủ động nhận biết các điểm giao thông tiềm ẩn rủi ro quanh cổng trường để phòng tránh.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>Có kênh thuận tiện gửi phản ánh ẩn danh, không lo bị lộ danh tính hay số điện thoại.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>Dễ dàng tra cứu tiến độ xử lý của nhà trường thông qua mã bảo mật được cấp.</span>
                    </li>
                  </ul>
                </div>
                <div className="h-1 w-10 rounded-full bg-blue-500/80 transition-all duration-ui group-hover:w-full" />
              </div>

              {/* Nhóm 2: Nhà trường */}
              <div className="block-elevated rounded-2xl p-6 sm:p-8 flex flex-col justify-between h-full space-y-4 bg-white relative group overflow-hidden">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center transition-transform duration-micro group-hover:scale-110 border border-emerald-100 shadow-xs">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-navy-950 group-hover:text-emerald-600 transition-colors">
                    Đối với Nhà trường
                  </h3>
                  <ul className="text-xs sm:text-sm text-slate-600 space-y-2.5 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>Có dữ liệu tập trung, khoa học thay vì thông tin phản ánh rời rạc, cảm tính.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>Chủ động điều phối đoàn viên, cờ đỏ hỗ trợ phân luồng đúng khung giờ cao điểm.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>Có căn cứ dữ liệu rõ ràng để kiến nghị cơ quan quản lý đô thị sơn vạch kẻ hoặc cắm biển cảnh báo.</span>
                    </li>
                  </ul>
                </div>
                <div className="h-1 w-10 rounded-full bg-emerald-500/80 transition-all duration-ui group-hover:w-full" />
              </div>

              {/* Nhóm 3: Cộng đồng */}
              <div className="block-elevated rounded-2xl p-6 sm:p-8 flex flex-col justify-between h-full space-y-4 bg-white relative group overflow-hidden">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center transition-transform duration-micro group-hover:scale-110 border border-amber-100 shadow-xs">
                    <HeartHandshake className="w-6 h-6" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-navy-950 group-hover:text-amber-600 transition-colors">
                    Đối với Cộng đồng & Đô thị
                  </h3>
                  <ul className="text-xs sm:text-sm text-slate-600 space-y-2.5 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>Giảm thiểu tình trạng ùn tắc cục bộ trên các tuyến đường trục như đường Phạm Văn Thuận.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>Hình thành văn hóa dừng đón con trật tự, văn minh của cộng đồng phụ huynh.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>Thúc đẩy mô hình công nghệ phục vụ đời sống dân sinh (Civic Tech) đáng tin cậy.</span>
                    </li>
                  </ul>
                </div>
                <div className="h-1 w-10 rounded-full bg-amber-500/80 transition-all duration-ui group-hover:w-full" />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* =========================================================================
          SECTION 7: KÊU GỌI HÀNH ĐỘNG CUỐI TRANG (Closing CTA Scroll Reveal)
         ========================================================================= */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <ScrollReveal>
          <div className="relative rounded-3xl bg-gradient-to-b from-navy-900 to-navy-950 p-8 sm:p-12 lg:p-16 text-center text-white space-y-6 sm:space-y-7 shadow-2xl shadow-blue-950/50 overflow-hidden border border-slate-700/80 ring-1 ring-blue-500/20 card-sheen">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-5 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-300 text-xs font-semibold tracking-wide shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-blue-300" />
                <span>Cùng chung tay vì học sinh</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-snug sm:leading-tight text-white">
                Mỗi phản ánh có thể góp phần tạo nên một hành trình đến trường an toàn hơn.
              </h2>

              <p className="text-xs sm:text-sm lg:text-base text-slate-300 leading-relaxed max-w-xl mx-auto">
                Bạn quan sát thấy điểm nghẽn giao thông hoặc hành vi dừng đỗ không an toàn tại khu vực cổng trường? Hãy gửi phản ánh để chung tay cùng nhà trường bảo vệ học sinh.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 sm:pt-6">
                <Button
                  href="/gui-phan-anh"
                  variant="primary"
                  size="lg"
                  leftIcon={<AlertTriangle className="w-5 h-5 text-amber-300 shrink-0" />}
                  className="w-full sm:w-auto min-w-[210px] px-8 py-4 font-bold shadow-xl shadow-blue-600/35 text-sm sm:text-base rounded-xl border border-blue-400/40 bg-blue-600 hover:bg-blue-500"
                >
                  Gửi phản ánh ngay
                </Button>

                <Button
                  href="/ban-do"
                  variant="glass"
                  size="lg"
                  leftIcon={<Map className="w-5 h-5 text-blue-300 shrink-0" />}
                  className="w-full sm:w-auto min-w-[210px] px-8 py-4 font-bold text-sm sm:text-base rounded-xl border border-white/30 hover:border-white/50 bg-white/10 hover:bg-white/15 backdrop-blur-sm shadow-md"
                >
                  Xem bản đồ tương tác
                </Button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
