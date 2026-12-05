"use client";

import { useMemo } from "react";
import { useLanguage } from "@/components/language";
import { LegalLayout } from "@/components/legal-layout";
import { SHOW_GPLX_A1 } from "@/lib/features";

const APP_LIST_VI = SHOW_GPLX_A1
  ? "Kuro Anime Live Wallpapers 4K và Ôn Thi GPLX A1"
  : "Kuro Anime Live Wallpapers 4K";

const APP_LIST_EN = SHOW_GPLX_A1
  ? "Kuro Anime Live Wallpapers 4K and Ôn Thi GPLX A1"
  : "Kuro Anime Live Wallpapers 4K";

type PrivacySubsection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

type PrivacySection = {
  title: string;
  paragraphs?: string[];
  paragraphsAfter?: string[];
  bullets?: string[];
  subsections?: PrivacySubsection[];
  links?: { label: string; href: string }[];
};

const sections: Record<"vi" | "en", PrivacySection[]> = {
  vi: [
    {
      title: "1. Giới thiệu",
      paragraphs: [
        `Chào mừng bạn đến với các ứng dụng được phát triển và phát hành bởi JollyD App, bao gồm ${APP_LIST_VI}.`,
        "Chúng tôi phát triển các ứng dụng di động nhằm hỗ trợ cá nhân hóa thiết bị, học tập, tra cứu thông tin, nâng cao kiến thức và phục vụ những nhu cầu thiết thực trong cuộc sống hằng ngày.",
        "Chính sách quyền riêng tư này giải thích cách chúng tôi thu thập, sử dụng, lưu trữ, chia sẻ và bảo vệ thông tin khi bạn sử dụng các ứng dụng do JollyD App phát triển (liên hệ hỗ trợ: damtiendat24072000@gmail.com).",
        `Chính sách áp dụng cho tất cả các ứng dụng thuộc JollyD App có liên kết hoặc dẫn chiếu đến trang này, bao gồm ${APP_LIST_VI}. Tùy theo chức năng và công nghệ được tích hợp, mỗi ứng dụng có thể có những hoạt động xử lý dữ liệu khác nhau.`
      ]
    },
    {
      title: "2. Thông tin chúng tôi thu thập",
      paragraphs: [
        "Tùy thuộc vào chức năng của từng ứng dụng, chúng tôi có thể xử lý một hoặc nhiều loại thông tin sau:"
      ],
      subsections: [
        {
          title: "2.1. Thông tin do người dùng cung cấp",
          paragraphs: [
            "Một số ứng dụng có thể không yêu cầu người dùng đăng ký tài khoản hoặc cung cấp thông tin cá nhân.",
            "Đối với những ứng dụng có chức năng tài khoản, liên hệ hoặc phản hồi, chúng tôi có thể xử lý thông tin mà người dùng chủ động cung cấp, chẳng hạn như:"
          ],
          bullets: [
            "Họ tên hoặc tên hiển thị.",
            "Địa chỉ email.",
            "Nội dung phản hồi, câu hỏi hoặc yêu cầu hỗ trợ.",
            "Thông tin khác cần thiết để cung cấp chức năng tương ứng."
          ]
        },
        {
          title: "2.2. Dữ liệu sử dụng ứng dụng",
          paragraphs: [
            "Các mục yêu thích đã đánh dấu, từ khóa tìm kiếm gần đây và tùy chọn của bạn (chẳng hạn như chỉ tải xuống qua Wi-Fi) được lưu trữ cục bộ trên thiết bị bằng Android Room và DataStore. Để hiểu lưu lượng truy cập tổng thể của ứng dụng, cải thiện việc tuyển chọn hình nền và nhịp độ hiển thị quảng cáo, chúng tôi cũng sử dụng Google Analytics for Firebase để thu thập các sự kiện sử dụng tổng hợp, không định danh trực tiếp (pseudonymous) như lượt xem màn hình, lựa chọn tab, lượt xem/áp dụng hình nền, kết quả quyết định hiển thị quảng cáo và số lượng kết quả tìm kiếm đã ẩn danh. Chúng tôi KHÔNG BAO GIỜ gửi từ khóa tìm kiếm gốc, địa chỉ email hoặc danh tính cá nhân của bạn tới hệ thống phân tích."
          ]
        },
        {
          title: "2.3. Dữ liệu thiết bị và dữ liệu kỹ thuật",
          paragraphs: [
            "Khi bạn duyệt hình nền, nhận bản cập nhật cấu hình từ xa hoặc xem quảng cáo, Google AdMob, Google User Messaging Platform (UMP), Google Analytics for Firebase, Firebase Remote Config và các mạng phân phối nội dung (CDN) HTTPS của chúng tôi có thể nhận một số thông tin kỹ thuật giới hạn bao gồm mẫu thiết bị, phiên bản hệ điều hành Android, ngôn ngữ, độ phân giải màn hình, phiên bản ứng dụng, mã định danh phiên bản ứng dụng / Firebase Installation (app-instance / Firebase Installation identifiers), quốc gia/khu vực gần đúng suy ra từ địa chỉ IP và mã nhận dạng quảng cáo có thể đặt lại theo lựa chọn đồng ý của bạn."
          ]
        },
        {
          title: "2.4. Quyền thiết bị và tính năng hình nền",
          paragraphs: [
            "Đối với các ứng dụng hình nền và cá nhân hóa như Kuro Anime Live Wallpapers 4K, ứng dụng sử dụng các quyền hệ thống cần thiết để cung cấp tính năng cốt lõi:",
            "Ứng dụng không truy cập, quét, đọc hay thu thập ảnh cá nhân, thư viện ảnh riêng tư hoặc tệp cá nhân trên thiết bị của bạn."
          ],
          bullets: [
            "Đặt hình nền (Set Wallpaper / dịch vụ hình nền động): Cho phép áp dụng hình nền tĩnh 4K hoặc hình nền video động lên màn hình chính và/hoặc màn hình khóa theo thao tác của bạn.",
            "Kết nối mạng để tải nội dung: Tải hình ảnh và video hình nền từ máy chủ ngoài khi bạn xem trước hoặc cài đặt hình nền.",
            "Lưu trữ nội dung (nếu bạn chủ động chọn tải về): Chỉ lưu tệp hình nền do ứng dụng cung cấp vào bộ nhớ thiết bị theo yêu cầu của bạn."
          ]
        }
      ],
      paragraphsAfter: [
        "Chúng tôi chỉ xử lý các thông tin cần thiết cho mục đích đã thông báo.",
        "Dữ liệu sử dụng ứng dụng có thể được lưu trực tiếp trên thiết bị hoặc trên hệ thống máy chủ, tùy thiết kế của từng ứng dụng.",
        "Việc thu thập dữ liệu thiết bị và dữ liệu kỹ thuật phụ thuộc vào chức năng, cấu hình và nhà cung cấp dịch vụ được sử dụng trong từng ứng dụng."
      ]
    },
    {
      title: "3. Mục đích sử dụng dữ liệu",
      paragraphs: [
        "Chúng tôi sử dụng lượng dữ liệu giới hạn nêu trên để:"
      ],
      bullets: [
        "Phân phối, lưu bộ nhớ đệm và hiển thị hình nền độ phân giải cao 4K, Live, 3D Spatial, Double và Matching phù hợp với màn hình thiết bị của bạn.",
        "Đo lường lưu lượng ứng dụng tổng hợp, mức độ tương tác màn hình và hiệu năng tính năng thông qua Google Analytics for Firebase nhằm cải thiện độ ổn định, tốc độ tải và chất lượng tuyển chọn nội dung.",
        "Quản lý từ xa các cờ tính năng không mang tính cá nhân (feature flags) và giới hạn tần suất quảng cáo thông qua Firebase Remote Config để giữ ứng dụng an toàn theo chính sách và phản hồi nhanh mà không cần cập nhật phiên bản ứng dụng.",
        "Ghi nhớ mục yêu thích cục bộ, lịch sử tìm kiếm và cài đặt tải xuống/áp dụng hình nền trên thiết bị của bạn.",
        "Xem xét và phản hồi email hỗ trợ, yêu cầu hình nền và các thắc mắc liên quan đến bản quyền/ghi nguồn tác giả.",
        "Hiển thị quảng cáo phù hợp hoặc quảng cáo không cá nhân hóa theo lựa chọn đồng ý tại khu vực của bạn nhằm duy trì ứng dụng miễn phí."
      ]
    },
    {
      title: "4. Quảng cáo và dịch vụ của bên thứ ba",
      paragraphs: [
        "Để hỗ trợ việc phát triển liên tục, băng thông máy chủ và theo dõi chất lượng ứng dụng, Kuro Anime Live Wallpapers 4K tích hợp các dịch vụ sau của Google:"
      ],
      bullets: [
        "Google AdMob: Hiển thị quảng cáo biểu ngữ (banner), quảng cáo tự nhiên (native), quảng cáo xen kẽ (interstitial) và quảng cáo có thưởng (rewarded). AdMob có thể sử dụng mã nhận dạng quảng cáo có thể đặt lại, vị trí gần đúng suy ra từ IP và tín hiệu tương tác quảng cáo để cung cấp quảng cáo cá nhân hóa hoặc không cá nhân hóa theo lựa chọn đồng ý của bạn.",
        "Google User Messaging Platform (UMP): Quản lý các hộp thoại xin đồng ý quyền riêng tư theo GDPR/EEA/UK và các quy định khu vực áp dụng, đồng thời ghi nhận tùy chọn đồng ý quảng cáo của bạn (Google Consent Mode v2).",
        "Google Analytics for Firebase: Thu thập các chỉ số sử dụng tổng hợp, không định danh trực tiếp (như lượt xem màn hình, lựa chọn tab, lượt xem/áp dụng hình nền và chẩn đoán nhịp độ quảng cáo; không bao giờ thu thập từ khóa tìm kiếm gốc hoặc thông tin định danh cá nhân) để đo lường lưu lượng và cải thiện hiệu năng ứng dụng.",
        "Firebase Remote Config: Cung cấp các tham số cấu hình từ xa không mang tính cá nhân (chẳng hạn như bật/tắt tính năng và giới hạn thời gian chờ/tần suất quảng cáo) để điều chỉnh hoạt động của ứng dụng một cách an toàn qua mạng."
      ],
      paragraphsAfter: [
        "Các dịch vụ Google và Firebase này xử lý dữ liệu theo Chính sách quyền riêng tư của Google (https://policies.google.com/privacy) và tài liệu Quyền riêng tư và bảo mật của Firebase (https://firebase.google.com/support/privacy)."
      ],
      links: [
        {
          label: "Chính sách quyền riêng tư của Google",
          href: "https://policies.google.com/privacy?hl=vi"
        },
        {
          label: "Quyền riêng tư và bảo mật của Firebase",
          href: "https://firebase.google.com/support/privacy"
        },
        {
          label: "Google Mobile Ads",
          href: "https://developers.google.com/admob/android/privacy/play-data-disclosure"
        }
      ]
    },
    {
      title: "5. Nội dung và dịch vụ từ bên ngoài",
      paragraphs: [
        "Một số ứng dụng có thể sử dụng nội dung được cung cấp từ máy chủ, website hoặc dịch vụ bên ngoài, ví dụ như hình ảnh, video, tài liệu và dữ liệu tham khảo.",
        "Khi thiết bị kết nối để tải những nội dung này, máy chủ bên ngoài có thể nhận địa chỉ IP và thông tin kỹ thuật cần thiết để xử lý yêu cầu.",
        "Các website và dịch vụ bên ngoài có thể có chính sách quyền riêng tư riêng. Chúng tôi khuyến nghị người dùng tham khảo chính sách của các nhà cung cấp đó khi sử dụng dịch vụ."
      ]
    },
    {
      title: "6. Lưu trữ và thời gian lưu giữ dữ liệu",
      paragraphs: [
        "Mục yêu thích, cài đặt cục bộ, lịch sử tìm kiếm và bộ nhớ đệm ảnh/video tạm thời được lưu trữ cục bộ trên thiết bị của bạn bằng Android Room và DataStore. Bạn có thể xóa hình thu nhỏ đã lưu đệm và các tệp video hình nền động tạm thời bất cứ lúc nào thông qua Cài đặt → Xóa bộ nhớ đệm (Settings → Clear Cache), hoặc xóa toàn bộ dữ liệu cục bộ bằng cách xóa dữ liệu ứng dụng trong cài đặt thiết bị hay gỡ cài đặt ứng dụng.",
        "Các email hỗ trợ gửi cho chúng tôi chỉ được lưu giữ trong khoảng thời gian cần thiết để xử lý yêu cầu của bạn hoặc tuân thủ nghĩa vụ pháp lý. Dữ liệu quảng cáo, sự đồng ý, phân tích và cấu hình từ xa được xử lý bởi Google AdMob, Google User Messaging Platform (UMP), Google Analytics for Firebase và Firebase Remote Config tuân theo lịch trình lưu giữ tiêu chuẩn của Google."
      ]
    },
    {
      title: "7. Sao lưu và đồng bộ dữ liệu",
      paragraphs: [
        "Tùy cấu hình ứng dụng và thiết bị, dữ liệu có thể được hệ điều hành Android sao lưu hoặc khôi phục thông qua các dịch vụ sao lưu của hệ thống.",
        "Việc sao lưu có thể phụ thuộc vào:"
      ],
      bullets: [
        "Cài đặt sao lưu của thiết bị.",
        "Tài khoản và dịch vụ hệ thống mà người dùng sử dụng.",
        "Khả năng hỗ trợ sao lưu của từng ứng dụng."
      ],
      paragraphsAfter: [
        "Việc xóa dữ liệu trong ứng dụng không nhất thiết đồng nghĩa với việc mọi bản sao lưu hoặc dữ liệu do bên thứ ba lưu giữ cũng được xóa ngay lập tức.",
        "Tham khảo thông tin sao lưu Android:"
      ],
      links: [
        {
          label: "Sao lưu tự động Android",
          href: "https://developer.android.com/identity/data/autobackup"
        }
      ]
    },
    {
      title: "8. Chia sẻ và chuyển giao dữ liệu",
      paragraphs: [
        "Chúng tôi không bán, cho thuê hoặc trao đổi thông tin cá nhân của bạn cho bên thứ ba. Dữ liệu kỹ thuật giới hạn, phân tích tổng hợp, cấu hình và quảng cáo chỉ được chia sẻ với Google AdMob, Google User Messaging Platform (UMP), Google Analytics for Firebase và Firebase Remote Config nhằm đúng mục đích quản lý sự đồng ý quảng cáo, hiển thị quảng cáo, đo lường mức độ sử dụng ứng dụng tổng hợp và phân phối cấu hình từ xa; đồng thời các yêu cầu HTTPS tiêu chuẩn được gửi tới mạng phân phối nội dung (CDN) bên ngoài để tải danh mục và tệp hình nền, hoặc khi pháp luật hiện hành yêu cầu.",
        "Vì các nhà cung cấp hạ tầng quảng cáo, Firebase và CDN của chúng tôi hoạt động trên phạm vi toàn cầu, dữ liệu kỹ thuật có thể được xử lý trên các máy chủ đặt ngoài quốc gia cư trú của bạn dưới các biện pháp bảo vệ dữ liệu phù hợp."
      ]
    },
    {
      title: "9. Quyền và lựa chọn của người dùng",
      paragraphs: [
        "Theo quy định pháp luật áp dụng, người dùng có thể thực hiện các quyền liên quan đến dữ liệu cá nhân, bao gồm:"
      ],
      bullets: [
        "Được biết về hoạt động xử lý dữ liệu.",
        "Yêu cầu truy cập hoặc chỉnh sửa thông tin.",
        "Yêu cầu xóa dữ liệu trong trường hợp phù hợp.",
        "Yêu cầu hạn chế hoặc phản đối việc xử lý khi có căn cứ.",
        "Rút lại sự đồng ý khi việc xử lý dựa trên sự đồng ý.",
        "Gửi phản ánh hoặc khiếu nại liên quan đến quyền riêng tư."
      ],
      paragraphsAfter: [
        "Đối với dữ liệu được lưu trực tiếp trên thiết bị, người dùng có thể sử dụng chức năng xóa dữ liệu trong ứng dụng hoặc cài đặt Android nếu ứng dụng hỗ trợ.",
        "Đối với dữ liệu do nhà cung cấp bên thứ ba xử lý, người dùng có thể cần thực hiện yêu cầu thông qua cơ chế quản lý dữ liệu của nhà cung cấp tương ứng.",
        "Để gửi yêu cầu liên quan đến dữ liệu cá nhân, vui lòng liên hệ email được cung cấp tại mục 12."
      ]
    },
    {
      title: "10. Bảo mật thông tin",
      paragraphs: [
        "Chúng tôi áp dụng các biện pháp kỹ thuật và tổ chức phù hợp nhằm bảo vệ thông tin khỏi nguy cơ truy cập, sử dụng, thay đổi, tiết lộ hoặc phá hủy trái phép.",
        "Các biện pháp bảo vệ có thể bao gồm:"
      ],
      bullets: [
        "Cơ chế phân quyền và bảo vệ dữ liệu của hệ điều hành.",
        "Kết nối được mã hóa khi sử dụng các dịch vụ hỗ trợ.",
        "Giới hạn quyền truy cập dữ liệu cần thiết.",
        "Cập nhật và khắc phục lỗi bảo mật khi phát hiện."
      ],
      paragraphsAfter: [
        "Tuy nhiên, không có phương thức lưu trữ hoặc truyền tải dữ liệu nào có thể đảm bảo an toàn tuyệt đối."
      ]
    },
    {
      title: "11. Quyền riêng tư của trẻ em",
      paragraphs: [
        "Các ứng dụng của chúng tôi không hướng đến trẻ em dưới 13 tuổi và chúng tôi không cố ý thu thập dữ liệu cá nhân từ trẻ em dưới 13 tuổi.",
        "Nếu bạn là phụ huynh hoặc người giám hộ và phát hiện trẻ em dưới 13 tuổi đã cung cấp dữ liệu cá nhân cho chúng tôi, vui lòng liên hệ qua email tại mục 12 để chúng tôi xem xét và xóa thông tin kịp thời."
      ]
    },
    {
      title: "12. Liên hệ",
      paragraphs: [
        "Nếu bạn có câu hỏi, yêu cầu hỗ trợ hoặc vấn đề liên quan đến chính sách quyền riêng tư, vui lòng liên hệ:",
        "Email: damtiendat24072000@gmail.com"
      ]
    },
    {
      title: "13. Thay đổi chính sách",
      paragraphs: [
        "Chính sách quyền riêng tư có thể được cập nhật khi:"
      ],
      bullets: [
        "Chúng tôi phát hành ứng dụng mới.",
        "Chức năng hoặc công nghệ của ứng dụng thay đổi.",
        "Có sự thay đổi về nhà cung cấp dịch vụ hoặc SDK.",
        "Quy định pháp luật hoặc yêu cầu của nền tảng phân phối thay đổi."
      ],
      paragraphsAfter: [
        "Phiên bản mới sẽ được đăng tải trên trang này cùng ngày cập nhật.",
        "Người dùng nên kiểm tra chính sách định kỳ để nắm được những thay đổi liên quan đến quyền riêng tư."
      ]
    }
  ],
  en: [
    {
      title: "1. Introduction",
      paragraphs: [
        `Welcome to the applications developed and published by JollyD App, including ${APP_LIST_EN}.`,
        "We develop mobile applications for device personalization, learning, information lookup, knowledge building, and practical everyday needs.",
        "This Privacy Policy explains how we collect, use, store, share, and protect information when you use applications developed by JollyD App (contact: damtiendat24072000@gmail.com).",
        `This policy applies to all JollyD App applications that link to or reference it, including ${APP_LIST_EN}. Each application may process data differently depending on its features and integrated technologies.`
      ]
    },
    {
      title: "2. Information we collect",
      paragraphs: [
        "Depending on the features of an application, we may process one or more of the following types of information:"
      ],
      subsections: [
        {
          title: "2.1. Information you provide",
          paragraphs: [
            "Some applications may not require users to register an account or provide personal information.",
            "For applications with account, contact, or feedback features, we may process information you choose to provide, such as:"
          ],
          bullets: [
            "Your name or display name.",
            "Your email address.",
            "Feedback, questions, or support requests.",
            "Other information needed to provide the relevant feature."
          ]
        },
        {
          title: "2.2. App usage data",
          paragraphs: [
            "Your bookmarked favorites, recent search terms, and preferences (such as Wi-Fi-only downloads) are stored locally on your device using Android Room and DataStore storage. To understand overall app traffic and improve wallpaper curation and ad pacing, we also use Google Analytics for Firebase to collect aggregated, pseudonymous usage events such as screen views, tab selections, wallpaper views/applies, ad decision outcomes, and anonymized search result counts. We NEVER send your raw search queries, email address, or personal identity to analytics."
          ]
        },
        {
          title: "2.3. Device and technical data",
          paragraphs: [
            "When you browse wallpapers, receive remote configuration updates, or view advertisements, Google AdMob, Google’s User Messaging Platform (UMP), Google Analytics for Firebase, Firebase Remote Config, and our HTTPS content delivery networks (CDNs) may receive limited technical details including device model, Android OS version, language, screen resolution, app version, app-instance / Firebase Installation identifiers, IP-derived approximate country/region, and resettable advertising identifiers in accordance with your consent choices."
          ]
        },
        {
          title: "2.4. Device permissions and wallpaper features",
          paragraphs: [
            "For personalization and wallpaper apps such as Kuro Anime Live Wallpapers 4K, the application uses only the system permissions required to deliver its core wallpaper functionality:",
            "The application does not access, scan, read, or collect your personal photos, private media library, or private device files."
          ],
          bullets: [
            "Set Wallpaper (SET_WALLPAPER / Live Wallpaper service): Used solely to apply 4K static or live video wallpapers to your Home screen and/or Lock screen when you choose to set one.",
            "Network access to load wallpapers: Downloads wallpaper images and videos from external servers when you browse, preview, or apply wallpapers.",
            "Device storage (if you choose to save a wallpaper): Stores only the wallpaper media provided by the app when explicitly initiated by you."
          ]
        }
      ],
      paragraphsAfter: [
        "We process only the information necessary for the purposes described.",
        "App usage data may be stored directly on your device or on a server system, depending on the design of each application.",
        "Collection of device and technical data depends on the features and configuration of each application and the service providers it uses."
      ]
    },
    {
      title: "3. How we use data",
      paragraphs: [
        "We use the limited data described above to:"
      ],
      bullets: [
        "Deliver, cache, and render high-resolution 4K, Live, 3D Spatial, Double, and Matching wallpapers tailored to your device screen.",
        "Measure aggregated app traffic, screen engagement, and feature performance via Google Analytics for Firebase so we can improve stability, loading speed, and content curation.",
        "Remotely manage non-personal feature flags and ad frequency limits via Firebase Remote Config to keep the app policy-safe and responsive without requiring an app update.",
        "Remember your local favorites, search history, and download/installer settings on your device.",
        "Review and respond to support emails, wallpaper requests, and copyright/attribution inquiries.",
        "Display relevant or non-personalized advertisements in accordance with your regional consent preferences to keep the app free to use."
      ]
    },
    {
      title: "4. Advertising and third-party services",
      paragraphs: [
        "To support ongoing development, server bandwidth, and app quality monitoring, Kuro Anime Live Wallpapers 4K integrates the following Google services:"
      ],
      bullets: [
        "Google AdMob: Serves banner, native, interstitial, and rewarded advertisements. AdMob may use resettable advertising identifiers, IP-derived approximate location, and ad interaction signals to deliver personalized or non-personalized ads in accordance with your consent choices.",
        "Google User Messaging Platform (UMP): Manages GDPR/EEA/UK and applicable regional privacy consent prompts and records your ad consent preferences (Google Consent Mode v2).",
        "Google Analytics for Firebase: Collects aggregated, pseudonymous usage metrics (such as screen views, tab selections, wallpaper views/applies, and ad pacing diagnostics; never raw search queries or personally identifiable information) to measure traffic and improve app performance.",
        "Firebase Remote Config: Delivers non-personal remote configuration parameters (such as feature toggles and ad cooldown/frequency caps) to adjust app behavior safely over the air."
      ],
      paragraphsAfter: [
        "These Google and Firebase services process data under Google’s Privacy Policy (https://policies.google.com/privacy) and Firebase Privacy and Security documentation (https://firebase.google.com/support/privacy)."
      ],
      links: [
        {
          label: "Google Privacy Policy",
          href: "https://policies.google.com/privacy"
        },
        {
          label: "Firebase Privacy and Security",
          href: "https://firebase.google.com/support/privacy"
        },
        {
          label: "Google Mobile Ads",
          href: "https://developers.google.com/admob/android/privacy/play-data-disclosure"
        }
      ]
    },
    {
      title: "5. External content and services",
      paragraphs: [
        "Some applications may use content provided by external servers, websites, or services, such as images, videos, documents, and reference data.",
        "When your device connects to download this content, the external server may receive your IP address and the technical information needed to process the request.",
        "External websites and services may have their own privacy policies. We recommend reviewing those providers’ policies when you use their services."
      ]
    },
    {
      title: "6. Data storage and retention",
      paragraphs: [
        "Favorites, local settings, search history, and temporary image/video caches are stored locally on your device using Android Room and DataStore storage. You can remove cached thumbnails and temporary live video files at any time via Settings → Clear Cache, or erase all local app data by clearing app storage or uninstalling the application.",
        "Support emails sent to us are retained only as long as needed to address your request or comply with legal obligations. Advertising, consent, analytics, and remote configuration data processed by Google AdMob, Google’s User Messaging Platform (UMP), Google Analytics for Firebase, and Firebase Remote Config follows Google’s standard retention schedules."
      ]
    },
    {
      title: "7. Data backup and synchronization",
      paragraphs: [
        "Depending on the application and device settings, Android may back up or restore data through system backup services.",
        "Backup availability may depend on:"
      ],
      bullets: [
        "Your device’s backup settings.",
        "The system account and services you use.",
        "Whether the application supports backup."
      ],
      paragraphsAfter: [
        "Deleting data in an application does not necessarily mean that every backup or data held by a third party is deleted immediately.",
        "For more information about Android backup:"
      ],
      links: [
        {
          label: "Android Auto Backup",
          href: "https://developer.android.com/identity/data/autobackup"
        }
      ]
    },
    {
      title: "8. Data sharing and transfers",
      paragraphs: [
        "We do not sell, rent, or trade your personal information to third parties. Limited technical, aggregated analytics, configuration, and advertising data is shared only with Google AdMob, Google’s User Messaging Platform (UMP), Google Analytics for Firebase, and Firebase Remote Config strictly to manage ad consent, serve advertisements, measure aggregated app usage, and deliver remote configuration, while standard HTTPS requests are sent to external content delivery networks (CDNs) to fetch wallpaper catalogs and media, or when required by applicable law.",
        "Because our advertising, Firebase, and CDN infrastructure providers operate globally, technical data may be processed on servers located outside your country of residence under appropriate data protection safeguards."
      ]
    },
    {
      title: "9. Your rights and choices",
      paragraphs: [
        "Under applicable law, you may exercise rights relating to your personal data, including:"
      ],
      bullets: [
        "The right to know about data processing.",
        "The right to request access to or correction of information.",
        "The right to request deletion where appropriate.",
        "The right to request restriction of or object to processing where grounds apply.",
        "The right to withdraw consent where processing is based on consent.",
        "The right to submit feedback or a complaint about privacy."
      ],
      paragraphsAfter: [
        "For data stored directly on your device, you may use an in-app data deletion feature or Android settings if the application supports it.",
        "For data processed by a third-party provider, you may need to submit your request through that provider’s data management process.",
        "To submit a request relating to personal data, please contact us using the email in Section 12."
      ]
    },
    {
      title: "10. Information security",
      paragraphs: [
        "We use appropriate technical and organizational measures to protect information against unauthorized access, use, alteration, disclosure, or destruction.",
        "Safeguards may include:"
      ],
      bullets: [
        "Operating system access controls and data protections.",
        "Encrypted connections when supported services are used.",
        "Limiting access to the data needed.",
        "Applying updates and addressing security issues when identified."
      ],
      paragraphsAfter: [
        "However, no method of storing or transmitting data can guarantee absolute security."
      ]
    },
    {
      title: "11. Children’s privacy",
      paragraphs: [
        "Our applications are not directed to children under 13, and we do not knowingly collect personal data from children under 13.",
        "If you are a parent or guardian and believe that a child under 13 has provided personal data to us, please contact us using the email in Section 12 so we can review and promptly remove the information."
      ]
    },
    {
      title: "12. Contact us",
      paragraphs: [
        "If you have questions, need support, or have concerns about this Privacy Policy, please contact:",
        "Email: damtiendat24072000@gmail.com"
      ]
    },
    {
      title: "13. Changes to this policy",
      paragraphs: [
        "This Privacy Policy may be updated when:"
      ],
      bullets: [
        "We release a new application.",
        "An application’s features or technology change.",
        "Our service providers or SDKs change.",
        "Applicable laws or distribution platform requirements change."
      ],
      paragraphsAfter: [
        "The updated version will be posted on this page with its revision date.",
        "We recommend checking this policy periodically for privacy-related changes."
      ]
    }
  ]
};

export default function Privacy() {
  const { lang } = useLanguage();
  const vi = lang === "vi";
  const content = sections[vi ? "vi" : "en"];

  const tocItems = useMemo(
    () =>
      content.map((section, idx) => ({
        id: `privacy-${idx + 1}`,
        label: section.title,
      })),
    [content]
  );

  return (
    <LegalLayout
      eyebrow="LEGAL / PHÁP LÝ"
      title={
        vi ? (
          <>
            Chính sách <em>quyền riêng tư.</em>
          </>
        ) : (
          <>
            Privacy <em>policy.</em>
          </>
        )
      }
      intro={
        vi
          ? "JollyD App – Developer · Ngày cập nhật: 05/12/2026"
          : "JollyD App – Developer · Last updated: December 5, 2026"
      }
      tocLabel={vi ? "MỤC LỤC" : "ON THIS PAGE"}
      tocItems={tocItems}
    >
      {content.map((section, idx) => (
        <section
          key={section.title}
          id={`privacy-${idx + 1}`}
          className="legal-section"
        >
          <h2>{section.title}</h2>
          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {section.bullets && (
            <ul>
              {section.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          {section.subsections?.map((subsection) => (
            <div key={subsection.title} className="legal-subsection">
              <h3>{subsection.title}</h3>
              {subsection.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {subsection.bullets && (
                <ul>
                  {subsection.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          {section.paragraphsAfter?.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {section.links?.map((link) => (
            <p key={link.href}>
              <a href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            </p>
          ))}
        </section>
      ))}
      <p className="legal-closing">
        <strong>
          {vi
            ? "Chúng tôi tôn trọng quyền riêng tư và cam kết minh bạch về cách dữ liệu được xử lý trong các ứng dụng của mình."
            : "We respect your privacy and are committed to being transparent about how data is handled in our applications."}
        </strong>
      </p>
    </LegalLayout>
  );
}
