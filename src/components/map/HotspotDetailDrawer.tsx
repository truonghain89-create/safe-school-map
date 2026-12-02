'use client';

import React, { useState, useRef, useEffect } from 'react';
import { SeverityBadge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import {
  X,
  MapPin,
  Calendar,
  Clock,
  ShieldAlert,
  Compass,
  FileCheck2,
  Timer,
  GripHorizontal,
} from 'lucide-react';
import type { PublicHotspot } from '@/types';
import { PROCESSING_STATUS_LABELS, ISSUE_TYPE_LABELS } from '@/types';
import { DEMO_DISCLAIMER } from '@/lib/constants/demo-scenarios';

interface HotspotDetailDrawerProps {
  hotspot: PublicHotspot | null;
  onClose: () => void;
  onFlyTo: (lat: number, lng: number) => void;
}

/**
 * Định dạng mốc thời gian ISO hoặc Date thành chuỗi tiếng Việt chuẩn
 * Nếu giá trị null/undefined hoặc không hợp lệ -> trả về null để ẩn trường
 */
function formatDateTime(dateStr?: string | null): string | null {
  if (!dateStr) return null;
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return null;

  // Nếu chỉ có ngày (dạng YYYY-MM-DD)
  if (dateStr.length === 10) {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  }

  // Đầy đủ ngày giờ
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  return `${hours}:${minutes} ngày ${day}/${month}/${year}`;
}

export function HotspotDetailDrawer({
  hotspot,
  onClose,
  onFlyTo,
}: HotspotDetailDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
    minX: 0,
    maxX: 0,
    minY: 0,
    maxY: 0,
  });

  useEffect(() => {
    setOffset({ x: 0, y: 0 });
  }, [hotspot?.hotspot_id]);

  if (!hotspot) return null;

  const statusMeta = PROCESSING_STATUS_LABELS[hotspot.processing_status];

  // Khuyến nghị an toàn theo mức độ nguy cơ
  const getSafetyRecommendation = () => {
    if (hotspot.processing_status === 'resolved') {
      return 'Khu vực này đã được các đơn vị liên quan xử lý can thiệp và cải thiện hạ tầng an toàn. Người tham gia giao thông tiếp tục duy trì tốc độ an toàn theo quy định.';
    }

    switch (hotspot.severity) {
      case 'high_risk':
        return 'Người tham gia giao thông qua khu vực này cần chủ động giảm tốc độ, quan sát kỹ các lối rẽ. Tuyệt đối không dừng đỗ lấn chiếm lòng đường trước cổng trường. Học sinh cần sang đường tại đúng vạch kẻ có sự hướng dẫn của lực lượng hỗ trợ.';
      case 'attention_needed':
        return 'Khu vực có mật độ phương tiện đông đúc vào các khung giờ cao điểm tan học và vào lớp. Phụ huynh đưa đón con em nên di chuyển vào vị trí đón trả theo sơ đồ nhà trường.';
      case 'surveyed_safe':
      default:
        return 'Vị trí này đã được khảo sát thực địa hiện trường, tình hình giao thông trật tự ổn định, tiếp tục duy trì văn hóa giao thông an toàn.';
    }
  };

  // Các mốc thời gian đã được định dạng (null nếu không có dữ liệu thực)
  const occurredTime = formatDateTime(hotspot.latest_occurred_at || hotspot.first_occurred_at);
  const verifiedTime = formatDateTime(hotspot.latest_verified_at);
  const surveyDate = formatDateTime(hotspot.latest_survey_date);
  const publishedTime = formatDateTime(hotspot.published_at);
  const updatedTime = formatDateTime(hotspot.updated_at);
  const validFromTime = formatDateTime(hotspot.valid_from);
  const validUntilTime = formatDateTime(hotspot.valid_until);

  // Kiểm tra xem có ít nhất một mốc thời gian để hiển thị mục timeline không
  const hasTimelineData =
    occurredTime ||
    verifiedTime ||
    surveyDate ||
    publishedTime ||
    updatedTime ||
    hotspot.time_window ||
    validFromTime ||
    validUntilTime;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    const el = drawerRef.current;
    const parent = el?.offsetParent as HTMLElement | null;
    if (!el || !parent) return;

    const pRect = parent.getBoundingClientRect();
    const dRect = el.getBoundingClientRect();
    const margin = 8;

    // Giới hạn phạm vi kéo nằm gọn bên trong khung bản đồ
    const minX = offset.x + (pRect.left + margin - dRect.left);
    const maxX = offset.x + (pRect.right - margin - dRect.right);
    const minY = offset.y + (pRect.top + margin - dRect.top);
    const maxY = offset.y + (pRect.bottom - margin - dRect.bottom);

    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      originX: offset.x,
      originY: offset.y,
      minX: Math.min(minX, maxX),
      maxX: Math.max(minX, maxX),
      minY: Math.min(minY, maxY),
      maxY: Math.max(minY, maxY),
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const nextX = dragRef.current.originX + (e.clientX - dragRef.current.startX);
    const nextY = dragRef.current.originY + (e.clientY - dragRef.current.startY);
    setOffset({
      x: Math.max(dragRef.current.minX, Math.min(dragRef.current.maxX, nextX)),
      y: Math.max(dragRef.current.minY, Math.min(dragRef.current.maxY, nextY)),
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  return (
    <div
      ref={drawerRef}
      style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      className="absolute bottom-2 left-2 right-2 sm:bottom-auto sm:top-16 sm:left-3 sm:right-auto sm:w-[340px] z-30 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200 shadow-lg p-3 sm:p-3.5 space-y-2 sm:space-y-2.5 max-h-[42vh] sm:max-h-[68vh] overflow-y-auto"
    >
      {/* Drag Handle + Header bar */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2 cursor-grab active:cursor-grabbing touch-none select-none"
        title="Kéo để di chuyển bảng trong bản đồ"
      >
        <div className="flex items-center gap-1.5 flex-wrap">
          <GripHorizontal className="w-4 h-4 text-slate-400 shrink-0" />
          {hotspot.is_demo ? (
            <span className="px-2 py-0.5 rounded-full bg-navy-950 text-amber-300 font-bold text-[10px] tracking-wide uppercase">
              DEMO MÔ PHỎNG {hotspot.demo_code ? `• ${hotspot.demo_code}` : ''}
            </span>
          ) : (
            <SeverityBadge severity={hotspot.severity} />
          )}
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${statusMeta.color}`}
          >
            {statusMeta.label}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors shrink-0"
          aria-label="Đóng bảng chi tiết"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Main Info */}
      <div className="space-y-1">
        <h3 className="text-sm font-bold text-navy-950 leading-snug">
          {hotspot.hotspot_name}
        </h3>
        <p className="text-xs text-slate-700 font-medium flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
          <span>{hotspot.school_name}</span>
        </p>
        <p className="text-[11px] text-slate-500 pl-5 line-clamp-1">{hotspot.school_address}</p>
      </div>

      {hotspot.is_demo ? (
        /* ================= CHẾ ĐỘ DEMO: NGẮN GỌN, RÕ RÀNG, KHÔNG GÂY NHẦM VỚI SỰ CỐ THẬT ================= */
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            {hotspot.issue_type && (
              <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-800 border border-blue-200 font-semibold">
                {ISSUE_TYPE_LABELS[hotspot.issue_type]}
              </span>
            )}
            {hotspot.time_window && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200 font-medium">
                <Timer className="w-3 h-3 text-slate-500" />
                {hotspot.time_window}
              </span>
            )}
          </div>

          {hotspot.demo_description && (
            <p className="text-xs text-slate-600 leading-relaxed">
              {hotspot.demo_description}
            </p>
          )}

          <div className="p-2.5 rounded-xl bg-amber-50/80 border border-amber-200 text-[11px] text-amber-900 leading-relaxed">
            <strong>Lưu ý:</strong> {DEMO_DISCLAIMER}
          </div>
        </div>
      ) : (
        /* ================= ĐIỂM NGUY CƠ THỰC TẾ: KHUYẾN NGHỊ TRƯỚC, THÔNG TIN KỸ THUẬT GỌN ================= */
        <div className="space-y-2.5">
          {/* Khuyến nghị an toàn lên đầu để phụ huynh/học sinh đọc ngay */}
          <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/80 space-y-1">
            <span className="text-[11px] font-bold text-amber-950 flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              Khuyến nghị an toàn:
            </span>
            <p className="text-[11px] text-slate-700 leading-relaxed">
              {getSafetyRecommendation()}
            </p>
          </div>

          {/* Tóm tắt gọn không lồng nhiều hộp */}
          <div className="text-[11px] text-slate-600 divide-y divide-slate-100 border-t border-b border-slate-100 py-1">
            <div className="py-1.5 flex items-center justify-between">
              <span>Phản ánh đã xác minh:</span>
              <strong className="text-navy-950">{hotspot.verified_report_count} phản ánh</strong>
            </div>
            {hotspot.time_window && (
              <div className="py-1.5 flex items-center justify-between">
                <span className="flex items-center gap-1"><Timer className="w-3 h-3 text-slate-400" /> Khung giờ cao điểm:</span>
                <strong className="text-navy-950">{hotspot.time_window}</strong>
              </div>
            )}
            {hasTimelineData && (occurredTime || verifiedTime || surveyDate) && (
              <div className="py-1.5 flex items-center justify-between">
                <span className="flex items-center gap-1">
                  {surveyDate ? <Calendar className="w-3 h-3 text-emerald-500" /> : verifiedTime ? <FileCheck2 className="w-3 h-3 text-blue-500" /> : <Clock className="w-3 h-3 text-amber-500" />}
                  {surveyDate ? 'Khảo sát:' : verifiedTime ? 'Xác minh:' : 'Ghi nhận:'}
                </span>
                <span className="font-medium text-slate-800">{surveyDate || verifiedTime || occurredTime}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Action footer */}
      <div className="pt-1 flex items-center justify-between gap-2">
        <span className="text-[10px] font-mono text-slate-400">
          {hotspot.public_lat.toFixed(4)}°N, {hotspot.public_lng.toFixed(4)}°E
        </span>
        <Button
          type="button"
          size="sm"
          className="text-xs"
          onClick={() => onFlyTo(hotspot.public_lat, hotspot.public_lng)}
        >
          <Compass className="w-3.5 h-3.5 mr-1" />
          Đưa tới vị trí
        </Button>
      </div>
    </div>
  );
}
