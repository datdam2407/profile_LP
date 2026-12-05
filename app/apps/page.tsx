"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Check, Clock } from "lucide-react";
import { useLanguage } from "@/components/language";
import { SignCode, TrafficSignSvg } from "@/components/traffic-signs";
import { SHOW_GPLX_A1 } from "@/lib/features";

const SIGN_SPECIMENS: { code: SignCode; vi: string; en: string }[] = [
  { code: "P.104", vi: "Cấm xe mô tô", en: "No motorcycles" },
  { code: "W.207a", vi: "Giao đường không ưu tiên", en: "Priority intersection" },
  { code: "R.301d", vi: "Chỉ được rẽ phải", en: "Right turn only" },
];

export default function Apps() {
  const { lang } = useLanguage();
  const vi = lang === "vi";

  return (
    <main className="shell inner-page apps-page">
      <header className="page-masthead">
        <div className="eyebrow">
          <span className="eyebrow-idx">01</span>
          {vi ? "SẢN PHẨM CỦA CHÚNG TÔI" : "OUR PRODUCTS"}
        </div>
        <h1>
          {vi ? (
            <>
              Ứng dụng tạo ra <em>vì người dùng.</em>
            </>
          ) : (
            <>
              Apps built around <em>people.</em>
            </>
          )}
        </h1>
        <p className="page-intro">
          {vi
            ? "Khám phá những trải nghiệm di động thiết thực, được thiết kế cho việc học tập, cá nhân hóa thiết bị và các công việc hằng ngày."
            : "Explore practical mobile experiences designed for learning, personalization, and everyday tasks."}
        </p>
      </header>

      <div className="magazine-spreads">
        {/* Spread 01 — Ôn Thi GPLX A1 (Copy left, Visual right) */}
        {SHOW_GPLX_A1 && (
          <article id="gplx-a1" className="app-spread">
            <div className="spread-copy">
              <div className="spread-head">
                <span className="spread-num">01 / EDUCATION</span>
                <span className="app-tag">Android · Education</span>
              </div>

              <div className="spread-title-row">
                <div className="app-monogram">A1</div>
                <div>
                  <div className="eyebrow-inline">{vi ? "HỌC TẬP" : "LEARNING"}</div>
                  <h2>Ôn Thi GPLX A1</h2>
                </div>
              </div>

              <p className="spread-desc">
                {vi
                  ? "Ứng dụng đồng hành giúp người học ôn tập lý thuyết thi giấy phép lái xe A1, luyện câu hỏi và theo dõi tiến độ học."
                  : "A learning companion for reviewing A1 motorcycle driving theory, practicing questions, and tracking study progress."}
              </p>

              <ul className="feature-checklist">
                {(vi
                  ? [
                      "Ôn tập lý thuyết có hệ thống",
                      "Luyện câu hỏi và theo dõi tiến độ",
                      "Thiết kế cho các buổi học tập trung",
                    ]
                  : [
                      "Structured theory review",
                      "Practice questions and learning progress",
                      "Designed for focused study sessions",
                    ]
                ).map((item) => (
                  <li key={item}>
                    <Check size={15} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="release-status">
                <Clock size={14} aria-hidden="true" />
                <span>
                  {vi ? "Liên kết Google Play sẽ được cập nhật" : "Google Play link coming soon"}
                </span>
              </div>
            </div>

            <div className="spread-visual">
              <div className="specimen-frame">
                <div className="specimen-head">
                  <span className="specimen-code">QCVN 41:2019 · A1</span>
                  <span className="specimen-badge">
                    {vi ? "Bộ biển báo mẫu" : "Road sign study set"}
                  </span>
                </div>

                <div className="specimen-signs">
                  {SIGN_SPECIMENS.map((sign) => (
                    <div key={sign.code} className="specimen-sign-tile">
                      <TrafficSignSvg code={sign.code} size={72} />
                      <span className="specimen-sign-code">{sign.code}</span>
                      <span className="specimen-sign-name">{vi ? sign.vi : sign.en}</span>
                    </div>
                  ))}
                </div>

                <div className="specimen-caption">
                  <strong>
                    {vi ? "Tập trung vào kiến thức trọng tâm" : "Built for focused study sessions"}
                  </strong>
                  <p>
                    {vi
                      ? "Ôn luyện hệ thống biển báo Việt Nam, giải thích ngắn gọn và theo dõi tiến độ từng buổi học."
                      : "Review Vietnamese traffic signs with concise rule explanations and clear progress tracking."}
                  </p>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Kuro Anime Live Wallpapers 4K */}
        <article id="kuro-4k" className={`app-spread${SHOW_GPLX_A1 ? " is-reversed" : ""}`}>
          <div className="spread-copy">
            <div className="spread-head">
              <span className="spread-num">{SHOW_GPLX_A1 ? "02" : "01"} / PERSONALIZATION</span>
              <span className="app-tag is-testing">Android · Closed Testing</span>
            </div>

            <div className="spread-title-row">
              <div className="app-monogram is-accent">4K</div>
              <div>
                <div className="eyebrow-inline">{vi ? "CÁ NHÂN HÓA" : "PERSONALIZATION"}</div>
                <h2>Kuro Anime Live Wallpapers 4K</h2>
              </div>
            </div>

            <p className="spread-desc">
              {vi
                ? "Ứng dụng cá nhân hóa màn hình điện thoại với bộ sưu tập hình nền anime 4K tĩnh và hình nền video động sắc nét."
                : "A personalization app featuring crisp 4K static anime wallpapers and smooth live video wallpapers for Android devices."}
            </p>

            <ul className="feature-checklist">
              {(vi
                ? [
                    "Hình nền anime tĩnh 4K & hình nền động mượt mà",
                    "Đặt nhanh cho Màn hình chính & Màn hình khóa",
                    "Chỉ dùng quyền đặt hình nền, không truy cập ảnh cá nhân",
                  ]
                : [
                    "4K static anime & live video wallpapers",
                    "One-tap Home and Lock screen wallpaper setup",
                    "Uses Set Wallpaper only without accessing personal photos",
                  ]
              ).map((item) => (
                <li key={item}>
                  <Check size={15} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="release-status is-testing-status">
              <span className="status-dot" aria-hidden="true" />
              <span>
                {vi
                  ? "Đang ở giai đoạn thử nghiệm kín trên Google Play"
                  : "Currently in Closed Testing on Google Play"}
              </span>
            </div>
          </div>

          <div className="spread-visual">
            <div className="kuro-testing-frame">
              <div className="testing-frame-top">
                <span className="specimen-code">CLOSED TESTING · ANDROID</span>
                <span className="testing-pill">
                  {vi ? "Ảnh chụp thực tế" : "Real device capture"}
                </span>
              </div>

              <div className="testing-frame-body">
                <div className="testing-shot-wrap">
                  <Image
                    src="/assets/aistudio/Screenshot_20261115_214619_94057a80.png"
                    alt="Kuro Anime Live Wallpapers 4K Android lock screen preview"
                    width={196}
                    height={415}
                    priority
                    className="testing-shot-img"
                  />
                </div>
                <div className="testing-shot-meta">
                  <strong>
                    {vi ? "Xem trước giao diện thực tế" : "Live lock-screen preview"}
                  </strong>
                  <p>
                    {vi
                      ? "Đang ở giai đoạn thử nghiệm kín trên Google Play. Liên kết cửa hàng sẽ được cập nhật khi phát hành công khai."
                      : "Currently in Closed Testing on Google Play. Store listing link will be added upon public release."}
                  </p>
                  <div className="testing-specs">
                    <div>
                      <span>{vi ? "Định dạng" : "Format"}</span>
                      <b>4K Static &amp; Live</b>
                    </div>
                    <div>
                      <span>{vi ? "Quyền truy cập" : "Permissions"}</span>
                      <b>SET_WALLPAPER</b>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>

      <div className="notice">
        {vi
          ? "Thông tin mô tả, hình ảnh, tình trạng phát hành và liên kết cửa hàng được cập nhật đồng bộ với hồ sơ phát hành trên Google Play Console."
          : "App descriptions, availability, screenshots, and store links are kept synchronized with our published and testing releases on Google Play Console."}
      </div>

      <p className="apps-support-cta">
        <Link href="/support" className="text-link">
          {vi ? "Cần hỗ trợ? Liên hệ chúng tôi" : "Need help? Contact support"}{" "}
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </p>
    </main>
  );
}