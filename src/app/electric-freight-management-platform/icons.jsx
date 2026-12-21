const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

function IconFrame({ children, className = "" }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width="48"
      height="48"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function FreightRouteIcon({ className }) {
  return (
    <IconFrame className={className}>
      <path d="M8 34h6l4-10h12l6 10h4" {...stroke} />
      <circle cx="16" cy="36" r="3" {...stroke} />
      <circle cx="34" cy="36" r="3" {...stroke} />
      <path d="M10 24h8M8 18h10" {...stroke} />
    </IconFrame>
  );
}

export function FreightChargeIcon({ className }) {
  return (
    <IconFrame className={className}>
      <rect x="10" y="16" width="22" height="16" rx="3" {...stroke} />
      <path d="M32 22h4v8h-4M20 16v-4M18 24l4 4 6-8" {...stroke} />
    </IconFrame>
  );
}

export function FreightScheduleIcon({ className }) {
  return (
    <IconFrame className={className}>
      <rect x="10" y="12" width="28" height="24" rx="3" {...stroke} />
      <path d="M10 20h28M18 8v8M30 8v8M18 28h6" {...stroke} />
    </IconFrame>
  );
}

export function FreightVisibilityIcon({ className }) {
  return (
    <IconFrame className={className}>
      <circle cx="22" cy="24" r="8" {...stroke} />
      <path d="M30 32l8 8M22 20v4l3 2" {...stroke} />
    </IconFrame>
  );
}

export function FreightYardIcon({ className }) {
  return (
    <IconFrame className={className}>
      <path d="M8 36V20l8-8h16l8 8v16" {...stroke} />
      <path d="M18 36v-8h12v8M8 28h32" {...stroke} />
    </IconFrame>
  );
}

export function FreightAnalyticsIcon({ className }) {
  return (
    <IconFrame className={className}>
      <path d="M10 36V28M20 36V18M30 36V24M40 36V14" {...stroke} />
      <path d="M8 36h32" {...stroke} />
    </IconFrame>
  );
}

function ChallengeIcon({ src, className }) {
  return (
    <img
      src={src}
      alt=""
      width={64}
      height={64}
      className={`mx-auto h-16 w-16 ${className || ""}`}
    />
  );
}

export function FreightChallenge1(props) {
  return <ChallengeIcon src="/images/casestudies/empower-icon1.svg" {...props} />;
}

export function FreightChallenge2(props) {
  return <ChallengeIcon src="/images/casestudies/empower-icon2.svg" {...props} />;
}

export function FreightChallenge3(props) {
  return <ChallengeIcon src="/images/casestudies/empower-icon3.svg" {...props} />;
}

export function FreightChallenge4(props) {
  return <ChallengeIcon src="/images/casestudies/empower-icon4.svg" {...props} />;
}

export function FreightChallenge5(props) {
  return <ChallengeIcon src="/images/casestudies/empower-icon5.svg" {...props} />;
}

export function FreightChallenge6(props) {
  return <ChallengeIcon src="/images/casestudies/empower-icon6.svg" {...props} />;
}
