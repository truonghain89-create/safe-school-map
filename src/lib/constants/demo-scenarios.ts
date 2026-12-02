/**
 * SAFE SCHOOL MAP – CỔNG TRƯỜNG AN TOÀN
 * Nguồn dữ liệu duy nhất (Single Source of Truth) cho 6 tình huống DEMO mô phỏng
 * Dùng chung cho Bản đồ tương tác (/ban-do) và Trang Thống kê (/thong-ke).
 * LƯU Ý: Đây là dữ liệu mô phỏng phục vụ trình diễn, KHÔNG phải kết quả khảo sát thực tế.
 */

import type { HotspotSeverity, IssueType, ProcessingStatus, PublicHotspot } from '@/types';
import { BIEN_HOA_SCHOOLS_DATA } from './schools-bien-hoa';

export const DEMO_DISCLAIMER =
  'Đây là tình huống mô phỏng phục vụ trình diễn, không phải phản ánh hoặc sự cố thực tế đã được xác minh.';

export interface DemoScenarioItem {
  demo_code: string;
  hotspot_id: string;
  school_id: string;
  hotspot_name: string;
  issue_type: IssueType;
  description: string;
  /** Tọa độ mô phỏng trên tuyến đường tiếp giáp cổng trường (không trùng tâm khuôn viên trường) */
  public_lat: number;
  public_lng: number;
  severity: HotspotSeverity;
  processing_status: ProcessingStatus;
  time_window: string;
  days_ago: number;
}

export const DEMO_SCENARIOS: DemoScenarioItem[] = [
  {
    demo_code: 'DEMO-01',
    hotspot_id: '00000000-0000-0000-0000-00000000d001',
    school_id: 'school-hs-ngo-quyen', // Trường THPT Ngô Quyền – P. Trung Dũng
    hotspot_name: 'Ùn tắc giao thông giờ tan học trên đường 30 Tháng 4',
    issue_type: 'traffic_jam',
    description:
      'Mô phỏng tình trạng mật độ xe máy và ô tô phụ huynh tăng cao cục bộ vào khung giờ tan học chiều, gây ùn ứ nhẹ trước khu vực cổng trường.',
    public_lat: 10.95395,
    public_lng: 106.82580,
    severity: 'high_risk',
    processing_status: 'in_progress',
    time_window: '16:45 - 17:30',
    days_ago: 2,
  },
  {
    demo_code: 'DEMO-02',
    hotspot_id: '00000000-0000-0000-0000-00000000d002',
    school_id: 'school-hs-luong-the-vinh', // Trường THPT Chuyên Lương Thế Vinh – P. Tân Hiệp
    hotspot_name: 'Dừng đỗ xe 2 hàng đón học sinh trên đường Lê Quý Đôn',
    issue_type: 'illegal_parking',
    description:
      'Mô phỏng tình huống phương tiện dừng đỗ sát lòng đường vào đầu giờ sáng, thu hẹp làn xe lưu thông qua khu vực cổng trường.',
    public_lat: 10.95755,
    public_lng: 106.86315,
    severity: 'attention_needed',
    processing_status: 'unprocessed',
    time_window: '06:45 - 07:15',
    days_ago: 4,
  },
  {
    demo_code: 'DEMO-03',
    hotspot_id: '00000000-0000-0000-0000-00000000d003',
    school_id: 'school-ml-song-ngu-lac-hong', // Trường Song ngữ Lạc Hồng – P. Bửu Long
    hotspot_name: 'Học sinh gặp khó khăn khi sang đường giờ cao điểm',
    issue_type: 'unsafe_crossing',
    description:
      'Mô phỏng tình huống học sinh đi bộ qua tuyến đường Huỳnh Văn Nghệ vào giờ tan học trưa khi lưu lượng phương tiện di chuyển nhanh.',
    public_lat: 10.95572,
    public_lng: 106.80105,
    severity: 'high_risk',
    processing_status: 'in_progress',
    time_window: '11:00 - 12:00',
    days_ago: 6,
  },
  {
    demo_code: 'DEMO-04',
    hotspot_id: '00000000-0000-0000-0000-00000000d004',
    school_id: 'school-uni-dntu', // Trường ĐH Công nghệ Đồng Nai – P. Trảng Dài
    hotspot_name: 'Khuất tầm nhìn tại khúc cua tiếp giáp cổng trên đường Nguyễn Khuyến',
    issue_type: 'blind_spot',
    description:
      'Mô phỏng tình huống xe cỡ lớn dừng gần điểm rẽ ra vào cổng trường, làm giảm tầm quan sát của người điều khiển xe máy.',
    public_lat: 10.98430,
    public_lng: 106.86950,
    severity: 'attention_needed',
    processing_status: 'unprocessed',
    time_window: '06:30 - 07:30',
    days_ago: 9,
  },
  {
    demo_code: 'DEMO-05',
    hotspot_id: '00000000-0000-0000-0000-00000000d005',
    school_id: 'school-hs-le-hong-phong', // Trường THPT Lê Hồng Phong – P. Long Bình
    hotspot_name: 'Nguy cơ xung đột giữa xe máy và người đi bộ tại điểm quay đầu',
    issue_type: 'collision_risk',
    description:
      'Mô phỏng tình huống giao cắt giữa dòng học sinh rời cổng trường và phương tiện quay đầu giờ tan tầm chiều.',
    public_lat: 10.96835,
    public_lng: 106.87982,
    severity: 'high_risk',
    processing_status: 'resolved',
    time_window: '16:30 - 17:30',
    days_ago: 12,
  },
  {
    demo_code: 'DEMO-06',
    hotspot_id: '00000000-0000-0000-0000-00000000d006',
    school_id: '00000000-0000-0000-0000-000000000001', // Trường THPT Tam Hiệp – P. Tam Hiệp
    hotspot_name: 'Thiếu không gian chờ đón học sinh an toàn dọc vỉa hè',
    issue_type: 'other',
    description:
      'Mô phỏng tình huống vỉa hè hẹp khiến học sinh phải đứng sát mép đường Phạm Văn Thuận trong lúc chờ phụ huynh đón.',
    public_lat: 10.94128,
    public_lng: 106.86168,
    severity: 'attention_needed',
    processing_status: 'in_progress',
    time_window: '11:15 - 12:15',
    days_ago: 15,
  },
];

const SCHOOL_LOOKUP = new Map(BIEN_HOA_SCHOOLS_DATA.map((s) => [s.id, s]));

/** Tạo mốc thời gian ISO khớp đúng khung giờ mô phỏng (theo giờ VN UTC+7) để biểu đồ thời gian trong ngày đồng bộ 1-1 */
function buildOccurredAtForWindow(daysAgo: number, timeWindow: string): string {
  const match = timeWindow.match(/(\d{1,2}):(\d{2})/);
  const vnHour = match ? Number(match[1]) : 7;
  const vnMinute = match ? Number(match[2]) : 0;

  const d = new Date(Date.now() - daysAgo * 86400000);
  // Quy đổi sang UTC (VN = UTC+7)
  d.setUTCHours(vnHour - 7, vnMinute, 0, 0);
  return d.toISOString();
}

/** Chuyển đổi DEMO_SCENARIOS sang định dạng PublicHotspot dùng chung cho Bản đồ & Danh sách */
export function getDemoPublicHotspots(): PublicHotspot[] {
  return DEMO_SCENARIOS.map((item) => {
    const school = SCHOOL_LOOKUP.get(item.school_id);
    const occurredAt = buildOccurredAtForWindow(item.days_ago, item.time_window);
    const publishedAt = new Date(new Date(occurredAt).getTime() + 12 * 3600000).toISOString();

    return {
      hotspot_id: item.hotspot_id,
      school_id: item.school_id,
      school_name: school?.name || 'Trường học tại Biên Hòa (cũ)',
      school_address: school?.address || 'Khu vực TP. Biên Hòa (cũ), Đồng Nai',
      hotspot_name: item.hotspot_name,
      public_lat: item.public_lat,
      public_lng: item.public_lng,
      severity: item.severity,
      processing_status: item.processing_status,
      publication_status: 'published',
      published_at: publishedAt,
      verified_report_count: 1,
      is_demo: true,
      first_occurred_at: occurredAt,
      latest_occurred_at: occurredAt,
      time_window: item.time_window,
      issue_type: item.issue_type,
      demo_description: item.description,
      demo_code: item.demo_code,
    };
  });
}

/** Dữ liệu Reports mô phỏng tương ứng 1-1 với DEMO_SCENARIOS cho Trang Thống kê */
export function getDemoReportsForStats() {
  return DEMO_SCENARIOS.map((item) => {
    const occurredAt = buildOccurredAtForWindow(item.days_ago, item.time_window);
    const reviewedAt = new Date(new Date(occurredAt).getTime() + 12 * 3600000).toISOString();
    return {
      id: item.hotspot_id,
      school_id: item.school_id,
      issue_type: item.issue_type,
      occurred_at: occurredAt,
      reviewed_at: reviewedAt,
      time_window: item.time_window,
      verification_status: 'verified',
      is_demo: true,
      is_hidden: false,
    };
  });
}
