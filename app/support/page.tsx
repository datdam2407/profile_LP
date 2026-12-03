"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Bug,
  Check,
  ChevronDown,
  Copy,
  HelpCircle,
  Mail,
  MessageCircle,
  ShieldAlert,
} from "lucide-react";
import { useLanguage } from "@/components/language";

const SUPPORT_EMAIL = "damtiendat24072000@gmail.com";

type TopicId = "questions" | "bug" | "feedback" | "privacy";

interface TopicOption {
  id: TopicId;
  index: string;
  icon: typeof HelpCircle;
  titleVi: string;
  titleEn: string;
  descVi: string;
  descEn: string;
  subjectVi: string;
  subjectEn: string;
}

const TOPICS: TopicOption[] = [
  {
    id: "questions",
    index: "01",
    icon: HelpCircle,
    titleVi: "Câu hỏi về ứng dụng",
    titleEn: "App questions",
    descVi:
      "Cần trợ giúp về tính năng hoặc cách bắt đầu? Hãy gửi tên ứng dụng và mô tả ngắn câu hỏi.",
    descEn:
      "Need help understanding a feature or getting started? Email us with the app name and a short description.",
    subjectVi: "[JollyD App] Câu hỏi về ứng dụng",
    subjectEn: "[JollyD App] App question",
  },
  {
    id: "bug",
    index: "02",
    icon: Bug,
    titleVi: "Báo cáo lỗi",
    titleEn: "Report a bug",
    descVi:
      "Mô tả sự cố, thao tác dẫn đến lỗi, phiên bản ứng dụng và thiết bị. Không gửi mật khẩu hoặc thông tin nhạy cảm.",
    descEn:
      "Tell us what happened, what you expected, your app version, and device model. Avoid sending passwords or sensitive information.",
    subjectVi: "[JollyD App] Báo cáo lỗi",
    subjectEn: "[JollyD App] Bug report",
  },
  {
    id: "feedback",
    index: "03",
    icon: MessageCircle,
    titleVi: "Góp ý & ý tưởng",
    titleEn: "Feedback & ideas",
    descVi:
      "Bạn có ý tưởng giúp ứng dụng tốt hơn? Chúng tôi luôn trân trọng những đề xuất thiết thực.",
    descEn:
      "Have an idea that could make an app better? We welcome thoughtful suggestions.",
    subjectVi: "[JollyD App] Góp ý & ý tưởng",
    subjectEn: "[JollyD App] Feedback & idea",
  },
  {
    id: "privacy",
    index: "04",
    icon: ShieldAlert,
    titleVi: "Quyền riêng tư & xóa dữ liệu",
    titleEn: "Privacy & data request",
    descVi:
      "Gửi yêu cầu liên quan đến dữ liệu cá nhân, bản quyền nội dung (DMCA) hoặc xóa tài khoản.",
    descEn:
      "Submit inquiries regarding personal data, content copyright (DMCA), or account deletion.",
    subjectVi: "[JollyD App] Yêu cầu xóa tài khoản / quyền riêng tư",
    subjectEn: "[JollyD App] Privacy or account deletion request",
  },
];

export default function Support() {
  const { lang } = useLanguage();
  const vi = lang === "vi";

  const [selectedTopicId, setSelectedTopicId] = useState<TopicId>("questions");
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeTopic =
    TOPICS.find((t) => t.id === selectedTopicId) ?? TOPICS[0];
  const mailSubject = vi ? activeTopic.subjectVi : activeTopic.subjectEn;
  const mailtoHref = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(mailSubject)}`;

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(SUPPORT_EMAIL);
      } else {
        const temp = document.createElement("textarea");
        temp.value = SUPPORT_EMAIL;
        temp.setAttribute("readonly", "");
        temp.style.position = "absolute";
        temp.style.left = "-9999px";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const faqs = [
    {
      q: vi
        ? "Tôi nên cung cấp thông tin gì khi yêu cầu hỗ trợ?"
        : "What information should I include in a support request?",
      a: vi
        ? "Hãy cung cấp tên ứng dụng, phiên bản, thiết bị, phiên bản Android và các bước tái hiện lỗi. Không gửi mật khẩu hoặc thông tin thanh toán."
        : "Include the app name, app version, device model, Android version, and steps to reproduce the issue. Do not include passwords or payment details.",
    },
    {
      q: vi
        ? "Tôi có thể tìm bản cập nhật ứng dụng ở đâu?"
        : "Where can I find app updates?",
      a: vi
        ? "Khi ứng dụng được phát hành, Google Play sẽ hiển thị phiên bản mới nhất và thông tin cập nhật."
        : "When an app is published, its Google Play listing will provide the latest available version and update information.",
    },
    {
      q: vi
        ? "Làm cách nào để yêu cầu xóa tài khoản?"
        : "How do I request account deletion?",
      a: vi ? (
        <>
          Nếu ứng dụng có chức năng tạo tài khoản, hãy xem hướng dẫn tại trang{" "}
          <Link href="/delete-account">Xóa tài khoản</Link>.
        </>
      ) : (
        <>
          If the app supports account creation, use the instructions on our{" "}
          <Link href="/delete-account">Account Deletion</Link> page.
        </>
      ),
    },
  ];

  return (
    <main className="shell inner-page">
      <header className="page-masthead">
        <div className="eyebrow">
          {vi ? "TRUNG TÂM HỖ TRỢ" : "SUPPORT CENTER"}
        </div>
        <h1>
          {vi ? (
            <>
              Chúng tôi có thể <em>giúp gì?</em>
            </>
          ) : (
            <>
              How can we <em>help?</em>
            </>
          )}
        </h1>
        <p className="page-intro">
          {vi
            ? "Tìm hướng dẫn sử dụng, báo cáo sự cố hoặc chia sẻ ý tưởng. Chọn một chủ đề bên dưới để tự động điền tiêu đề email hỗ trợ."
            : "Find help with our apps, report a problem, or share an idea. Choose a topic below to prefill your support email subject."}
        </p>
      </header>

      <section aria-label={vi ? "Chọn chủ đề hỗ trợ" : "Select support topic"}>
        <div className="support-topic-label">
          {vi ? "01 · CHỌN CHỦ ĐỀ HỖ TRỢ" : "01 · SELECT A TOPIC"}
        </div>
        <div className="support-grid">
          {TOPICS.map((topic) => {
            const isSelected = topic.id === selectedTopicId;
            const Icon = topic.icon;
            return (
              <button
                key={topic.id}
                type="button"
                className={`support-topic-card ${isSelected ? "is-selected" : ""}`}
                aria-pressed={isSelected}
                onClick={() => setSelectedTopicId(topic.id)}
              >
                <div className="topic-card-top">
                  <span className="value-icon">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <span className="value-index">{topic.index}</span>
                </div>
                <h3>{vi ? topic.titleVi : topic.titleEn}</h3>
                <p>{vi ? topic.descVi : topic.descEn}</p>
              </button>
            );
          })}
        </div>
      </section>

      <section className="contact-panel" aria-label={vi ? "Gửi email hỗ trợ" : "Send support email"}>
        <div className="contact-panel-info">
          <div className="eyebrow">{vi ? "EMAIL HỖ TRỢ" : "EMAIL SUPPORT"}</div>
          <h2>{vi ? "Kết nối với chúng tôi." : "Talk to a real person."}</h2>
          <p className="contact-panel-sub">
            {vi ? "Tiêu đề email được điền sẵn:" : "Prefilled email subject:"}
          </p>
          <div className="subject-preview">{mailSubject}</div>
        </div>

        <div className="contact-panel-actions">
          <a className="button button-primary" href={mailtoHref}>
            <Mail size={16} aria-hidden="true" />
            <span>{vi ? "Mở ứng dụng email" : "Compose email"}</span>
          </a>

          <button
            type="button"
            className={`button button-ghost copy-email-btn ${copied ? "is-copied" : ""}`}
            onClick={handleCopyEmail}
          >
            {copied ? (
              <>
                <Check size={15} aria-hidden="true" />
                <span>{vi ? "Đã sao chép email" : "Email copied"}</span>
              </>
            ) : (
              <>
                <Copy size={15} aria-hidden="true" />
                <span>{SUPPORT_EMAIL}</span>
              </>
            )}
          </button>
        </div>
      </section>

      <section className="faq-section" aria-labelledby="faq-heading">
        <div className="eyebrow">
          <span className="eyebrow-idx">02</span>
          {vi ? "GIẢI ĐÁP NHANH" : "QUICK ANSWERS"}
        </div>
        <h2 id="faq-heading" className="faq-title">
          {vi ? "Câu hỏi thường gặp" : "Frequently asked questions"}
        </h2>

        <div className="faq-accordion">
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            const panelId = `faq-panel-${idx}`;
            const btnId = `faq-btn-${idx}`;
            return (
              <div
                key={item.q}
                className={`faq-item ${isOpen ? "is-open" : ""}`}
              >
                <h3 className="faq-q">
                  <button
                    id={btnId}
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span className="faq-idx">0{idx + 1}</span>
                    <span className="faq-question-text">{item.q}</span>
                    <ChevronDown
                      size={17}
                      className="faq-chevron"
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className="faq-panel"
                  hidden={!isOpen}
                >
                  <p>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}