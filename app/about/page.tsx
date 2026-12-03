"use client";

import { HeartHandshake, Lightbulb, RefreshCw } from "lucide-react";
import { useLanguage } from "@/components/language";

export default function About() {
  const { lang } = useLanguage();
  const vi = lang === "vi";

  const values = [
    {
      index: "01",
      icon: Lightbulb,
      title: vi ? "Có mục đích" : "Purposeful",
      desc: vi
        ? "Tập trung vào nhu cầu rõ ràng và tính năng mang lại giá trị thực tế."
        : "We focus on clear use cases and features that bring genuine value.",
    },
    {
      index: "02",
      icon: HeartHandshake,
      title: vi ? "Lấy người dùng làm trọng tâm" : "User-first",
      desc: vi
        ? "Tôn trọng thời gian, quyền riêng tư và nhu cầu riêng của người dùng."
        : "We aim to respect users’ time, privacy, and individual needs.",
    },
    {
      index: "03",
      icon: RefreshCw,
      title: vi ? "Không ngừng cải tiến" : "Always improving",
      desc: vi
        ? "Lắng nghe phản hồi, sửa lỗi và hoàn thiện sản phẩm theo thời gian."
        : "We listen, fix issues, and refine our products over time.",
    },
  ];

  return (
    <main className="shell inner-page">
      <header className="page-masthead">
        <div className="eyebrow">{vi ? "VỀ JollyD APP" : "ABOUT JollyD APP"}</div>
        <h1>
          {vi ? (
            <>
              Công nghệ vì <em>mục tiêu tốt đẹp.</em>
            </>
          ) : (
            <>
              Technology with <em>a human purpose.</em>
            </>
          )}
        </h1>
        <p className="page-intro">
          {vi
            ? "JollyD App là thương hiệu phát triển ứng dụng độc lập, tập trung tạo ra các ứng dụng di động hữu ích, dễ tiếp cận và được thiết kế có chủ đích."
            : "JollyD App is an independent developer brand focused on creating useful, accessible, and thoughtfully designed mobile applications."}
        </p>
      </header>

      <section className="about-panel">
        <div className="eyebrow">{vi ? "SỨ MỆNH" : "OUR MISSION"}</div>
        <h2>
          {vi
            ? "Tạo ra sản phẩm hữu ích. Thiết kế đơn giản. Không ngừng hoàn thiện."
            : "Make useful things. Make them clear. Keep making them better."}
        </h2>
        <p>
          {vi
            ? "Chúng tôi tin rằng phần mềm nên giải quyết vấn đề thực tế mà không tạo thêm sự phức tạp. Mỗi sản phẩm bắt đầu từ nhu cầu của người dùng và phát triển qua quá trình học hỏi, tiếp nhận phản hồi và cải tiến liên tục."
            : "We believe software should solve real problems without adding unnecessary complexity. Every product starts with a practical user need and grows through learning, feedback, and continuous improvement."}
        </p>
      </section>

      <div className="value-grid">
        {values.map((v) => (
          <article key={v.index} className="value-card">
            <div className="value-card-top">
              <span className="value-icon">
                <v.icon size={18} aria-hidden="true" />
              </span>
              <span className="value-index">{v.index}</span>
            </div>
            <h3>{v.title}</h3>
            <p>{v.desc}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
