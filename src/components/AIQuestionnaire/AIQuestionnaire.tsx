"use client";

import { useState } from "react";

type Option = {
  id: string;
  label: string;
};

type Question = {
  id: string;
  prompt: string;
  subtitle: string;
  options: Option[];
};

const QUESTION_1: Question = {
  id: "q1",
  prompt: "Do you think AI can drive better outcomes in your business?",
  subtitle: "Your idea → Opportunity & Success Matrix",
  options: [
    { id: "A", label: "Not sure where it would fit for us" },
    { id: "B", label: "Yes, but we haven't pinned down where" },
    { id: "C", label: "Yes, we've mapped a few high-value use cases" },
    { id: "D", label: "Yes, it's already delivering, and we want to scale it" },
  ],
};

const QUESTION_2: Question = {
  id: "q2",
  prompt: "Where would AI make the biggest difference for you?",
  subtitle: "Interest driver — the same one the report personalises on",
  options: [
    { id: "A", label: "Cutting operational costs" },
    { id: "B", label: "Driving revenue growth" },
    { id: "C", label: "Improving customer experience" },
    { id: "D", label: "Staying ahead of competitors" },
  ],
};

const QUESTION_3: Question = {
  id: "q3",
  prompt: "What's holding AI back in your business?",
  subtitle: 'Ties to the SEO hook: "missing governance and dirty data"',
  options: [
    { id: "A", label: "Our data isn't ready" },
    { id: "B", label: "No clear rules or governance" },
    { id: "C", label: "Not enough in-house skills" },
    { id: "D", label: "Pilots never make it to production" },
    { id: "E", label: "Nothing, we're scaling" },
  ],
};

const RESULT_URL = "https://aipulse.seasiainfotech.com/";
// Email collection is paused. Restore this when the email step is needed again.
// const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function optionLabel(question: Question, optionId: string) {
  return question.options.find((option) => option.id === optionId)?.label ?? "";
}

/**
 * Reuses the anonymous client id already set by the site's Google Tag Manager
 * (`_ga` cookie). Does not mint a second visitor id.
 */
function getAnonymousUserId() {
  if (typeof document === "undefined") return "";
  const match = document.cookie.match(/(?:^|;\s*)_ga=([^;]+)/);
  if (!match) return "";
  const parts = decodeURIComponent(match[1]).split(".");
  if (parts.length >= 4) return `${parts[2]}.${parts[3]}`;
  return decodeURIComponent(match[1]);
}

function HexMark() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 max-w-none"
      width="412"
      height="245"
      viewBox="0 0 412 245"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g opacity="0.72" clipPath="url(#clip0_593_9854)">
        <g filter="url(#filter0_d_593_9854)">
          <circle cx="296" cy="30" r="4" fill="#B7DCFF" />
        </g>
        <g filter="url(#filter1_d_593_9854)">
          <path
            d="M204.225 -69.3256L286.795 -2.76664L273.146 108.399L176.926 153.005L94.3555 86.4458L108.005 -24.7194L204.225 -69.3256Z"
            fill="#2F83FF"
            fillOpacity="0.333333"
            shapeRendering="crispEdges"
          />
          <path
            d="M285.735 -2.33702L272.221 107.724L177.07 151.835L95.4161 86.0152L108.93 -24.0459L204.081 -68.1566L285.735 -2.33702Z"
            stroke="#70B5FF"
            strokeWidth="2"
            shapeRendering="crispEdges"
          />
        </g>
        <rect
          x="338"
          y="-52"
          width="0.999999"
          height="326"
          transform="rotate(-60 338 -52)"
          fill="#6DA9FF"
          fillOpacity="0.219608"
        />
        <rect
          x="55"
          y="-52"
          width="0.999999"
          height="326"
          transform="rotate(60 55 -52)"
          fill="#6DA9FF"
          fillOpacity="0.219608"
        />
        <rect x="196" y="-133" width="1" height="326" fill="#6DA9FF" fillOpacity="0.219608" />
        <path
          d="M251.06 -1.21191V61.2109L197 92.4229L142.94 61.2109V-1.21191L197 -32.4238L251.06 -1.21191Z"
          stroke="#63A4FF"
          strokeOpacity="0.321569"
        />
        <path
          d="M287.433 -22.2119V82.2109L197 134.423L106.567 82.2109V-22.2119L197 -74.4238L287.433 -22.2119Z"
          stroke="#63A4FF"
          strokeOpacity="0.239216"
        />
        <path
          d="M326.404 -44.7119V104.711L197 179.423L67.5967 104.711V-44.7119L197 -119.424L326.404 -44.7119Z"
          stroke="#63A4FF"
          strokeOpacity="0.160784"
        />
        <g filter="url(#filter2_f_593_9854)">
          <circle cx="197" cy="30" r="180" fill="#287CFF" fillOpacity="0.0941176" />
        </g>
      </g>
      <defs>
        <filter
          id="filter0_d_593_9854"
          x="282"
          y="16"
          width="28"
          height="28"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset />
          <feGaussianBlur stdDeviation="5" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.352941 0 0 0 0 0.647059 0 0 0 0 1 0 0 0 1 0"
          />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_593_9854" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_593_9854" result="shape" />
        </filter>
        <filter
          id="filter1_d_593_9854"
          x="70.3516"
          y="-93.3242"
          width="240.445"
          height="270.328"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset />
          <feGaussianBlur stdDeviation="12" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.172549 0 0 0 0 0.486275 0 0 0 0 1 0 0 0 0.533333 0"
          />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_593_9854" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_593_9854" result="shape" />
        </filter>
        <filter
          id="filter2_f_593_9854"
          x="-33"
          y="-200"
          width="460"
          height="460"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feGaussianBlur stdDeviation="25" result="effect1_foregroundBlur_593_9854" />
        </filter>
        <clipPath id="clip0_593_9854">
          <rect width="430" height="430" fill="white" transform="translate(-18 -185)" />
        </clipPath>
      </defs>
    </svg>
  );
}

function CheckIcon() {
  return (
    <span className="pointer-events-none inline-flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full bg-[#3b82f6] text-white">
      <svg viewBox="0 0 16 16" className="h-3 w-3" aria-hidden="true">
        <path
          d="M3.5 8.2 6.4 11l6.1-6.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default function AIQuestionnaire() {
  const [step, setStep] = useState(1);
  const [firstAnswer, setFirstAnswer] = useState("");
  const [secondAnswer, setSecondAnswer] = useState("");
  // const [email, setEmail] = useState("");
  // const [emailError, setEmailError] = useState("");

  const secondQuestion =
    firstAnswer === "C" || firstAnswer === "D" ? QUESTION_2 : QUESTION_3;
  const activeQuestion = step === 1 ? QUESTION_1 : secondQuestion;
  const selectedAnswer = step === 1 ? firstAnswer : secondAnswer;

  function selectOption(optionId: string) {
    if (step === 1) {
      if (optionId !== firstAnswer) setSecondAnswer("");
      setFirstAnswer(optionId);
      return;
    }
    setSecondAnswer(optionId);
  }

  function openResults() {
    const answers = [
      {
        question: QUESTION_1.prompt,
        answer: optionLabel(QUESTION_1, firstAnswer),
      },
      {
        question: secondQuestion.prompt,
        answer: optionLabel(secondQuestion, secondAnswer),
      },
    ];
    const params = new URLSearchParams({
      anonymousUserId: getAnonymousUserId(),
      question1: answers[0].question,
      answer1: answers[0].answer,
      question2: answers[1].question,
      answer2: answers[1].answer,
    });
    // params.set("email", email);
    window.open(`${RESULT_URL}?${params.toString()}`, "_blank", "noopener,noreferrer");
  }

  function continueFromQuestion() {
    if (!selectedAnswer) return;
    if (step === 1) {
      setStep(2);
      return;
    }
    openResults();
  }

  // Email step is not required for now.
  // function submitEmail(event: FormEvent<HTMLFormElement>) {
  //   event.preventDefault();
  //   const trimmed = email.trim();
  //   if (!trimmed) {
  //     setEmailError("Email is required.");
  //     return;
  //   }
  //   if (!EMAIL_PATTERN.test(trimmed)) {
  //     setEmailError("Enter a valid email address.");
  //     return;
  //   }
  //   setEmailError("");
  //   openResults();
  // }

  return (
    <section
      aria-label="Enterprise AI readiness assessment"
      className="ai-readiness relative w-full overflow-hidden bg-[#07111f] bg-cover bg-center bg-no-repeat text-white"
      style={{
        backgroundColor: "#040D1F",
        color: "#ffffff",
      }}
    >
      <style>{`
        .ai-readiness-grid { grid-template-columns: minmax(0, 1fr); }
        .ai-glow {
          position: absolute;
          z-index: 0;
          border-radius: 50%;
          pointer-events: none;
        }
        .ai-glow-left {
          width: 560px;
          height: 560px;
          left: 10%;
          bottom: -180px;
          background: radial-gradient(circle, rgba(28, 92, 186, 0.7) 0%, rgba(16, 58, 130, 0.35) 38%, rgba(4, 13, 31, 0) 70%);
          filter: blur(140px);
        }
        .ai-glow-right {
          width: 920px;
          height: 920px;
          right: -120px;
          top: -160px;
          background: radial-gradient(circle, rgba(42, 118, 214, 0.62) 0%, rgba(18, 64, 140, 0.32) 42%, rgba(4, 13, 31, 0) 70%);
          filter: blur(140px);
        }
        @media (min-width: 1024px) {
          .ai-readiness-grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
          .ai-glow-left {
            width: 720px;
            height: 720px;
            left: 22%;
            bottom: -400px;
          }
          .ai-glow-right {
            width: 620px;
            height: 620px;
            right: -100px;
            top: -80px;
          }
        }
      `}</style>
      <div className="ai-glow ai-glow-left" aria-hidden="true" />
      <div className="ai-glow ai-glow-right" aria-hidden="true" />
      <HexMark />
      <div className="container relative z-10 mx-auto">
        <div className="ai-readiness-grid mx-auto grid w-full items-center gap-10 px-5 py-14 sm:px-8 lg:gap-14 lg:px-10 lg:py-20">
          <div>
          <h2 className="mt-5 text-[34px] max-w-[80%] font-semibold leading-[1.12] tracking-[-0.02em] text-white sm:text-[42px] lg:text-[46px]">
            Benchmark Your Enterprise AI Readiness
          </h2>
          <p className="mt-4 max-w-[48ch] text-[15px] leading-[1.65] text-[#A8B5CC]">
            <strong className="text-white">80% of AI projects fail</strong> due to absent governance and dirty data—not
            weak models. Check your architecture across nine critical dimensions
            with our rapid enterprise AI readiness assessment. Discover hidden
            bottlenecks and measure key risks in under five minutes.
          </p>
          <dl className="mt-8 grid max-w-md grid-cols-3">
            <div className="pr-4">
              <dt className="text-[30px] font-semibold leading-none text-white sm:text-[32px]">9</dt>
              <dd className="mt-2 text-[12px] leading-snug text-slate-400">critical dimensions</dd>
            </div>
            <div className="border-x border-white/15 px-4">
              <dt className="text-[30px] font-semibold leading-none text-white sm:text-[32px]">4</dt>
              <dd className="mt-2 text-[12px] leading-snug text-slate-400">maturity stages</dd>
            </div>
            <div className="pl-4">
              <dt className="text-[30px] font-semibold leading-none text-white sm:text-[32px]">&lt;5 min</dt>
              <dd className="mt-2 text-[12px] leading-snug text-slate-400">to get your score</dd>
            </div>
          </dl>
          <p className="mt-6 flex items-center gap-2 leading-5 text-slate-400" style={{fontSize: "15px"}}>
            <span className="mt-0.5 text-sky-400" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="28" height="28" rx="14" fill="#183764"/>
              <rect x="0.5" y="0.5" width="27" height="27" rx="13.5" stroke="#4B8DFF" strokeOpacity="0.333333"/>
              <path d="M21 7L11.375 21L7 14.6364" stroke="#79B0FF" stroke-width="2"/>
            </svg>

            </span>
            Your answers stay private in your browser session until you request your score and roadmap.
          </p>
        </div>

        <div
          className="rounded-[20px] border border-white/10 bg-[#0c1b33] px-5 py-6 shadow-[0_20px_60px_rgba(0,0,0,0.28)] sm:px-7 sm:py-7"
          style={{ backgroundColor: "#0c1b33" }}
        >
          <p className="flex items-center gap-2 leading-5  text-[#68A6FF] sm:text-sm" style={{fontSize: "20px"}}>
            <span className=" text-[#68A6FF]" aria-hidden="true">
            <svg width="27" height="31" viewBox="0 0 27 31" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M27 15.0883H23.652C23.062 15.087 22.4878 15.279 22.0173 15.635C21.5468 15.9909 21.2058 16.4912 21.0465 17.0593L17.874 28.3453C17.8536 28.4154 17.8109 28.4769 17.7525 28.5208C17.6941 28.5646 17.623 28.5883 17.55 28.5883C17.477 28.5883 17.4059 28.5646 17.3475 28.5208C17.2891 28.4769 17.2464 28.4154 17.226 28.3453L9.774 1.83126C9.75355 1.76115 9.71092 1.69957 9.6525 1.65576C9.59408 1.61194 9.52303 1.58826 9.45 1.58826C9.37698 1.58826 9.30592 1.61194 9.2475 1.65576C9.18908 1.69957 9.14645 1.76115 9.126 1.83126L5.9535 13.1173C5.79483 13.6831 5.45586 14.1818 4.98807 14.5375C4.52027 14.8932 3.94918 15.0866 3.3615 15.0883H0" stroke="#68A6FF" stroke-width="3.17647"/>
</svg>

            </span>
            <span className="font-semibold tracking-[0.04em] text-[#68A6FF]">FIND OUT</span>
            <span className="text-white">· How AI-ready is your enterprise?</span>
          </p>

          {/* Email step is commented out for now.
            <form onSubmit={submitEmail} className="mt-6" noValidate>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-slate-400">Almost there</p>
              <h3 className="mt-2 text-xl font-semibold leading-snug text-white sm:text-[22px]">
                Enter your email to continue.
              </h3>
              <label htmlFor="ai-questionnaire-email" className="mt-5 block text-sm text-slate-300">
                Email address
              </label>
              <input
                id="ai-questionnaire-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (emailError) setEmailError("");
                }}
                placeholder="name@company.com"
                className="mt-2 w-full rounded-xl border border-white/15 bg-[#10243f] px-4 py-3 text-base text-white outline-none placeholder:text-slate-500 focus:border-[#3b82f6]"
                aria-invalid={emailError ? true : undefined}
                aria-describedby={emailError ? "ai-questionnaire-email-error" : undefined}
              />
              {emailError ? (
                <p id="ai-questionnaire-email-error" className="mt-2 text-sm text-red-300">
                  {emailError}
                </p>
              ) : null}
              <div className="mt-6 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#3b82f6] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2f6fe0]"
                >
                  Submit
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </form>
          */}
          <>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="text-center">
                  <p className={`text-[11px] font-semibold tracking-[0.16em] ${step === 1 ? "text-[#68A6FF]" : "text-slate-500"}`}>
                    STEP 1
                  </p>
                  <div className={`mt-2 h-0.75 rounded-full ${step >= 1 ? "bg-[#3b82f6]" : "bg-white/15"}`} />
                </div>
                <div className="text-center">
                  <p className={`text-[11px] font-semibold tracking-[0.16em] ${step === 2 ? "text-[#68A6FF]" : "text-slate-500"}`}>
                    STEP 2
                  </p>
                  <div className={`mt-2 h-0.75 rounded-full ${step >= 2 ? "bg-[#3b82f6]" : "bg-white/15"}`} />
                </div>
              </div>

              <h3 className="mx-auto mt-6 text-center !text-[18px] !leading-normal !font-semibold leading-snug text-white sm:!text-[20px]">
                {activeQuestion.prompt}
              </h3>
              <p className="mt-1.5 text-center italic leading-5" style={{ color: "#3b82f6"}}>
                {activeQuestion.subtitle}
              </p>

              <div role="radiogroup" aria-label={activeQuestion.prompt} className="mt-5 space-y-2.5">
                {activeQuestion.options.map((option) => {
                  const selected = selectedAnswer === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => selectOption(option.id)}
                      className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-[14px] leading-5 transition sm:text-[15px] ${
                        selected
                          ? "border-[#3b82f6] bg-[#16356a] text-white"
                          : "border-white/15 bg-[#10243f] text-slate-200 hover:border-white/30"
                      }`}
                      style={{
                        backgroundColor: selected ? "#16356a" : "#10243f",
                        borderColor: selected ? "#3b82f6" : "rgba(255,255,255,0.16)",
                      }}
                    >
                      <span
                        className={`pointer-events-none inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-[12px] font-semibold ${
                          selected
                            ? "border-[#3b82f6] bg-[#3b82f6] text-white"
                            : "border-white/25 bg-transparent text-slate-300"
                        }`}
                      >
                        {option.id}
                      </span>
                      <span className="pointer-events-none flex-1">{option.label}</span>
                      {selected ? <CheckIcon /> : null}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center justify-between gap-4">
                <p className="flex items-center gap-2 text-slate-400" style={{fontSize: "13px"}}>
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400" aria-hidden="true" />
                  No wrong answers.
                </p>
                <button
                  type="button"
                  onClick={continueFromQuestion}
                  disabled={!selectedAnswer}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#3b82f6] py-1.5 pl-5 pr-1.5 text-[14px] font-semibold text-white transition hover:bg-[#2f6fe0] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {step === 2 ? "Submit" : "Next"}
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/20" aria-hidden="true">
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5">
                      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </button>
              </div>
          </>
        </div>
        </div>
      </div>
    </section>
  );
}
