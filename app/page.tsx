"use client";

import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/language";
import { HeroPhone } from "@/components/hero-phone";
import { SHOW_GPLX_A1 } from "@/lib/features";

export default function Home() {
  const { lang } = useLanguage();
  const vi = lang === "vi";

  return (
    <main>
      <section className="hero shell">
        <div className="hero-copy">
          <div className="editorial-kicker">
            <span className="kicker-num">01</span>
            <span className="kicker-rule" aria-hidden="true" />
            <span>
              {vi ? "NHÀ PHÁT TRIỂN ỨNG DỤNG ĐỘC LẬP" : "INDEPENDENT APP DEVELOPER STUDIO"}
            </span>
          </div>

          <h1>
            {vi ? (
              <>
                Công nghệ hữu ích.
                <br />
                <em>Thiết kế có chủ đích.</em>
              </>
            ) : (
              <>
                Useful technology.
                <br />
                <em>Thoughtfully made.</em>
              </>
            )}
          </h1>

          <p className="hero-lead">
            {vi
              ? "JollyD App phát triển những ứng dụng di động trực quan, thiết thực, giúp việc học tập, cá nhân hóa thiết bị và các công việc hằng ngày trở nên đơn giản hơn."
              : "JollyD App builds focused, intuitive mobile apps that make learning, personalization, and everyday tasks feel simpler."}
          </p>

          <div className="hero-actions">
            <Link className="button button-primary" href="/apps">
              {vi ? "Khám phá ứng dụng" : "Explore our apps"}{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link className="button button-ghost" href="/about">
              {vi ? "Về JollyD App" : "Meet the studio"}
            </Link>
          </div>

          <div className="hero-proof">
            <span>
              <ShieldCheck size={15} aria-hidden="true" />
              {vi ? "Lấy người dùng làm trọng tâm" : "User-first approach"}
            </span>
            <span>
              <Sparkles size={15} aria-hidden="true" />
              {vi ? "Không ngừng cải tiến" : "Continuous improvement"}
            </span>
          </div>

          <div className="hero-colophon">
            <span className="colophon-idx">{SHOW_GPLX_A1 ? "02 / APPS" : "01 / APP"}</span>
            <span className="colophon-sep" aria-hidden="true">·</span>
            <span>
              {SHOW_GPLX_A1
                ? vi
                  ? "Thử tương tác Kuro 4K & Ôn Thi GPLX A1 bên cạnh"
                  : "Try Kuro 4K & Ôn Thi GPLX A1 live in the preview"
                : vi
                  ? "Thử tương tác Kuro Anime 4K trực tiếp bên cạnh"
                  : "Try Kuro Anime 4K live in the preview"}
            </span>
          </div>
        </div>

        <div className="hero-visual">
          <HeroPhone />
        </div>
      </section>

      <section className="section shell">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-idx">02</span>
              {vi ? "SẢN PHẨM TIÊU BIỂU" : "SELECTED PRODUCTS"}
            </div>
            <h2>
              {vi ? (
                <>
                  Công cụ nhỏ. <em>Giá trị thật.</em>
                </>
              ) : (
                <>
                  Small tools. <em>Real value.</em>
                </>
              )}
            </h2>
          </div>
          <Link className="text-link" href="/apps">
            {vi ? "Xem tất cả ứng dụng" : "View all apps"}{" "}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className={`app-grid${SHOW_GPLX_A1 ? "" : " is-single"}`}>
          {SHOW_GPLX_A1 && (
            <Link href="/apps#gplx-a1" className="app-card">
              <div className="app-card-top">
                <div className="app-monogram">A1</div>
                <span className="app-tag">{vi ? "Sản phẩm đầu tiên" : "First release"}</span>
              </div>
              <div className="card-meta">01 · EDUCATION · ANDROID</div>
              <h3>Ôn Thi GPLX A1</h3>
              <p>
                {vi
                  ? "Ứng dụng hỗ trợ học và ôn luyện lý thuyết thi giấy phép lái xe A1, luyện tập câu hỏi và theo dõi tiến độ học tập."
                  : "A learning companion to review A1 motorcycle driving theory, practice questions, and track study progress."}
              </p>
              <div className="card-link">
                {vi ? "Khám phá ứng dụng" : "Discover app"}{" "}
                <ArrowUpRight size={15} aria-hidden="true" />
              </div>
            </Link>
          )}

          <Link href="/apps#kuro-4k" className="app-card">
            <div className="app-card-top">
              <div className="app-monogram is-accent">4K</div>
              <span className="app-tag is-testing">
                {vi ? "Thử nghiệm kín" : "Closed Testing"}
              </span>
            </div>
            <div className="card-meta">
              {SHOW_GPLX_A1 ? "02" : "01"} · PERSONALIZATION · ANDROID
            </div>
            <h3>Kuro Anime Live Wallpapers 4K</h3>
            <p>
              {vi
                ? "Kho hình nền anime tĩnh và hình nền động 4K sắc nét, cho phép cài đặt nhanh cho màn hình chính và màn hình khóa."
                : "4K static and live anime wallpapers with one-tap Home and Lock screen setup, smooth playback, and lightweight browsing."}
            </p>
            <div className="card-link">
              {vi ? "Khám phá ứng dụng" : "Discover app"}{" "}
              <ArrowUpRight size={15} aria-hidden="true" />
            </div>
          </Link>
        </div>
      </section>

      <section className="statement">
        <div className="shell statement-inner">
          <div className="eyebrow eyebrow-center">
            <span className="eyebrow-idx">03</span>
            {vi ? "QUAN ĐIỂM CỦA CHÚNG TÔI" : "OUR POINT OF VIEW"}
          </div>
          <h2>
            {vi ? (
              <>
                Phần mềm tốt nên <em>rõ ràng, dễ dùng và hữu ích.</em>
              </>
            ) : (
              <>
                Good software should feel <em>clear, calm, and useful.</em>
              </>
            )}
          </h2>
          <p>
            {vi
              ? "Chúng tôi tin rằng trải nghiệm số tốt sẽ loại bỏ những rào cản không cần thiết, tôn trọng thời gian và ngày càng hoàn thiện."
              : "We believe the best digital experiences remove friction, respect people’s time, and keep getting better."}
          </p>
          <Link href="/about" className="text-link">
            {vi ? "Tìm hiểu cách chúng tôi làm việc" : "More about our approach"}{" "}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="shell contact-strip">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-idx">04</span>
            {vi ? "BẠN CẦN HỖ TRỢ?" : "HAVE A QUESTION?"}
          </div>
          <h2>{vi ? "JollyD App luôn sẵn sàng lắng nghe." : "We’re here to help."}</h2>
          <p>
            {vi
              ? "Gửi câu hỏi, báo lỗi hoặc chia sẻ ý tưởng với chúng tôi."
              : "Need support or want to share an idea? We’d love to hear from you."}
          </p>
        </div>
        <Link className="button button-primary" href="/support">
          {vi ? "Liên hệ hỗ trợ" : "Contact support"}{" "}
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}