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

export function PlatoonConvoyIcon(props) {
  return (
    <IconFrame {...props}>
      <path d="M6 30h7l3-7h8l3 7h5" {...stroke} />
      <circle cx="14" cy="33" r="2.2" {...stroke} />
      <circle cx="28" cy="33" r="2.2" {...stroke} />
      <path d="M30 26h6l2 4h4" {...stroke} />
      <circle cx="40" cy="33" r="2.2" {...stroke} />
    </IconFrame>
  );
}

export function PlatoonGapIcon(props) {
  return (
    <IconFrame {...props}>
      <path d="M8 30h6l2-6h6" {...stroke} />
      <circle cx="14" cy="33" r="2.2" {...stroke} />
      <path d="M28 24h6l2 6h4" {...stroke} />
      <circle cx="36" cy="33" r="2.2" {...stroke} />
      <path d="M18 18h12M18 18l3 3M30 18l-3 3" {...stroke} />
    </IconFrame>
  );
}

export function PlatoonJoinLeaveIcon(props) {
  return (
    <IconFrame {...props}>
      <path d="M10 16h12M16 10v12" {...stroke} />
      <path d="M28 32h10M34 26v12" {...stroke} />
      <path d="M14 34c8-2 12-8 20-10" {...stroke} />
    </IconFrame>
  );
}

export function PlatoonDispatchIcon(props) {
  return (
    <IconFrame {...props}>
      <rect x="8" y="12" width="32" height="22" rx="3" {...stroke} />
      <path d="M14 34h20M20 28h8M14 20h6M14 24h10" {...stroke} />
    </IconFrame>
  );
}

export function PlatoonDriverIcon(props) {
  return (
    <IconFrame {...props}>
      <circle cx="24" cy="16" r="5" {...stroke} />
      <path d="M12 36c1.5-6 5-9 12-9s10.5 3 12 9" {...stroke} />
      <path d="M18 24h12" {...stroke} />
    </IconFrame>
  );
}

export function PlatoonExceptionIcon(props) {
  return (
    <IconFrame {...props}>
      <path d="M24 10l14 24H10L24 10z" {...stroke} />
      <path d="M24 20v7M24 31h.01" {...stroke} />
    </IconFrame>
  );
}

export function PlatoonCorridorIcon(props) {
  return (
    <IconFrame {...props}>
      <path d="M8 36h32M10 28h28M14 20h20" {...stroke} />
      <path d="M24 12v24" {...stroke} />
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

export function PlatoonChallenge1(props) {
  return <ChallengeIcon src="/images/casestudies/platoon-icon1.svg" {...props} />;
}

export function PlatoonChallenge2(props) {
  return <ChallengeIcon src="/images/casestudies/platoon-icon2.svg" {...props} />;
}

export function PlatoonChallenge3(props) {
  return <ChallengeIcon src="/images/casestudies/platoon-icon3.svg" {...props} />;
}

export function PlatoonChallenge4(props) {
  return <ChallengeIcon src="/images/casestudies/platoon-icon4.svg" {...props} />;
}

export function PlatoonChallenge5(props) {
  return <ChallengeIcon src="/images/casestudies/platoon-icon5.svg" {...props} />;
}

export function PlatoonChallenge6(props) {
  return <ChallengeIcon src="/images/casestudies/platoon-icon6.svg" {...props} />;
}
