import React from "react";

export type SignCode = "P.104" | "W.207a" | "R.301d";

export function TrafficSignSvg({
  code,
  size = 76,
}: {
  code: SignCode;
  size?: number;
}) {
  if (code === "P.104") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Biển báo P.104 - Cấm xe mô tô"
      >
        <circle cx="50" cy="50" r="46" fill="#FFFFFF" stroke="#D12626" strokeWidth="8" />
        {/* Stylized black motorcycle silhouette */}
        <g fill="#161A22">
          {/* Rear wheel */}
          <circle cx="31.5" cy="61.5" r="9.5" stroke="#161A22" strokeWidth="3.5" fill="none" />
          <circle cx="31.5" cy="61.5" r="2.2" />
          {/* Front wheel */}
          <circle cx="68.5" cy="61.5" r="9.5" stroke="#161A22" strokeWidth="3.5" fill="none" />
          <circle cx="68.5" cy="61.5" r="2.2" />
          {/* Frame, engine & body */}
          <path d="M31 58L42 46H56L62 55H46L39 61H31V58Z" />
          {/* Front fork & handlebars */}
          <path
            d="M55 37H62.5L68.5 61.5"
            stroke="#161A22"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Headlight */}
          <rect x="61.5" y="40.5" width="6.5" height="4.5" rx="2" />
          {/* Rider silhouette */}
          <circle cx="48.5" cy="31.5" r="5.2" />
          <path d="M44.5 38.5C45.2 37.3 46.8 36.8 48.2 37.4L56.5 40.5C57.6 41 58 42.3 57.3 43.3C56.7 44.2 55.4 44.5 54.4 44L49.5 42L47.5 48.5L53.5 52.5C54.6 53.2 54.9 54.6 54.2 55.7L51 61H46.8L49.2 55.5L41.8 50.8C40.4 49.9 39.8 48.1 40.5 46.6L44.5 38.5Z" />
        </g>
        {/* Prohibition diagonal slash */}
        <line
          x1="21"
          y1="21"
          x2="79"
          y2="79"
          stroke="#D12626"
          strokeWidth="7.5"
          strokeLinecap="butt"
        />
      </svg>
    );
  }

  if (code === "W.207a") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Biển báo W.207a - Giao nhau với đường không ưu tiên"
      >
        <path
          d="M45.2 13.4C47.3 9.7 52.7 9.7 54.8 13.4L91.8 78.6C93.9 82.3 91.2 87 86.9 87H13.1C8.8 87 6.1 82.3 8.2 78.6L45.2 13.4Z"
          fill="#F5C300"
          stroke="#D12626"
          strokeWidth="7.5"
          strokeLinejoin="round"
        />
        {/* Priority vertical road arrow intersecting thinner horizontal non-priority road */}
        <path
          d="M50 32L58 45H54V56H67V63H54V76H46V63H33V56H46V45H42L50 32Z"
          fill="#161A22"
        />
      </svg>
    );
  }

  // R.301d — Mandatory right turn only (blue circle, white right-turning arrow)
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Biển báo R.301d - Các xe chỉ được rẽ phải"
    >
      <circle cx="50" cy="50" r="46" fill="#0F5AB8" />
      <circle cx="50" cy="50" r="42" stroke="#FFFFFF" strokeWidth="2.5" strokeOpacity="0.92" />
      {/* Vertical stem turning 90 degrees right with crisp arrowhead */}
      <path
        d="M35 76V46C35 41.58 38.58 38 43 38H59V28L76 43L59 58V48H45V76H35Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
