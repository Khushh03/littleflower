import { useState } from "react"

const C = {
    bg: "#CAE6EA",
    navy: "#1D3557",
    navyLight: "#2B4B7A",
    orange: "#EB5E42",
    orangeLight: "#F07B65",
    blue: "#4DA6E8",
    blueLight: "#AED6F5",
    white: "#FFFFFF",
    textMuted: "#4A6070",
}

const featuredCase = {
    name: "Meera Singh",
    age: 5,
    type: "Eye Surgery",
    urgency: "Critical",
    location: "Hyderabad",
    hospital: "LV Prasad Eye Institute",
    description:
        "Little Meera was born with congenital cataracts in both eyes. Doctors say surgery must happen before she turns 6 — or the damage to her vision becomes permanent. Her parents are daily-wage workers who cannot afford the procedure. Every rupee donated gives Meera a chance to see the world clearly for the first time.",
    goal: 85000,
    raised: 52400,
    deadline: "12 days",
    donors: 214,
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=900&q=85&fit=crop&crop=top",
}

export default function NewCase() {
    const [donated, setDonated] = useState(false)
    const [selected, setSelected] = useState<number | null>(1000)
    const [custom, setCustom] = useState("")
    const [customFocus, setCustomFocus] = useState(false)

    const quickAmounts = [500, 1000, 2500, 5000]
    const pct = Math.min(
        100,
        Math.round((featuredCase.raised / featuredCase.goal) * 100),
    )
    const finalAmount = customFocus && custom ? Number(custom) : selected

    const handleDonate = () => {
        setDonated(true)
        setTimeout(() => setDonated(false), 3000)
    }

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800;900&family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%,100% { opacity:1; transform:scale(1); }
          50%      { opacity:0.4; transform:scale(0.85); }
        }
        @keyframes fillBar {
          from { width: 0%; }
          to   { width: ${pct}%; }
        }
        @keyframes thankYou {
          0%   { opacity:0; transform: scale(0.8); }
          60%  { transform: scale(1.05); }
          100% { opacity:1; transform: scale(1); }
        }

        .featured-section {
          background: ${C.bg};
          padding: 56px 24px 64px;
          font-family: 'DM Sans', sans-serif;
          animation: fadeUp 0.6s ease both;
        }

        .featured-wrap {
          max-width: 1160px;
          margin: 0 auto;
        }

        /* Section eyebrow */
        .eyebrow {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 20px;
        }
        .eyebrow-tag {
          background: ${C.orange};
          color: ${C.white};
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 800;
          font-size: 12px;
          letter-spacing: 3px;
          padding: 5px 16px;
        }
        .eyebrow-timer {
          display: flex;
          align-items: center;
          gap: 7px;
          font-size: 13px;
          color: ${C.textMuted};
          font-weight: 600;
        }
        .pulse-dot {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: ${C.orange};
          animation: pulse 1.4s ease infinite;
          flex-shrink: 0;
        }

        /* Main banner */
        .banner {
          display: grid;
          grid-template-columns: 1fr 1fr;
          border: 3px solid ${C.navy};
          box-shadow: 12px 12px 0 ${C.navy};
          overflow: hidden;
          background: ${C.white};
        }

        /* Image side */
        .img-side {
          position: relative;
          min-height: 560px;
        }
        .img-side img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 20%;
          display: block;
          min-height: 560px;
        }
        .img-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            120deg,
            rgba(26,42,94,0.0) 30%,
            rgba(26,42,94,0.72) 100%
          );
        }
        .img-label {
          position: absolute;
          top: 24px;
          left: 24px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .badge {
          display: inline-block;
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 800;
          font-size: 12px;
          letter-spacing: 2.5px;
          padding: 5px 14px;
        }
        .badge-orange { background: ${C.orange}; color: ${C.white}; }
        .badge-blue   { background: ${C.blue};   color: ${C.white}; }

        /* Detail side */
        .detail-side {
          padding: 44px 44px 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 28px;
          background: ${C.white};
        }

        .case-title {
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 900;
          font-size: clamp(38px, 4vw, 58px);
          color: ${C.navy};
          line-height: 1;
          letter-spacing: 1px;
        }
        .case-title span { color: ${C.orange}; }

        .case-desc {
          font-size: 15px;
          line-height: 1.8;
          color: #333;
          border-left: 4px solid ${C.orange};
          padding-left: 16px;
        }

        /* Progress */
        .progress-block {}
        .progress-numbers {
          display: flex;
          align-items: baseline;
          gap: 10px;
          margin-bottom: 10px;
        }
        .raised-amt {
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 900;
          font-size: 42px;
          color: ${C.orange};
          line-height: 1;
        }
        .goal-txt {
          font-size: 14px;
          color: ${C.textMuted};
          font-weight: 600;
        }
        .pct-badge {
          margin-left: auto;
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 800;
          font-size: 22px;
          color: ${C.navy};
        }
        .bar-track {
          background: #b0c8c2;
          height: 12px;
          overflow: hidden;
          position: relative;
        }
        .bar-fill {
          height: 100%;
          background: linear-gradient(90deg, ${C.orange}, ${C.orangeLight});
          animation: fillBar 1.4s cubic-bezier(0.22,1,0.36,1) both;
          animation-delay: 0.3s;
        }
        .progress-meta {
          display: flex;
          justify-content: space-between;
          margin-top: 7px;
          font-size: 12px;
          color: ${C.textMuted};
          font-weight: 600;
        }

        /* Amount picker */
        .amount-label {
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 800;
          font-size: 13px;
          letter-spacing: 2px;
          color: ${C.navy};
          margin-bottom: 10px;
        }
        .amount-row {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        .quick-btn {
          padding: 9px 18px;
          border: 2.5px solid ${C.navy};
          background: transparent;
          color: ${C.navy};
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 700;
          font-size: 16px;
          letter-spacing: 0.5px;
          cursor: pointer;
          transition: all 0.15s ease;
        }
        .quick-btn:hover, .quick-btn.active {
          background: ${C.orange};
          border-color: ${C.orange};
          color: ${C.white};
        }
        .custom-input {
          padding: 9px 12px;
          border: 2.5px solid ${C.navy};
          background: transparent;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 600;
          color: ${C.navy};
          width: 100px;
          transition: border 0.2s;
        }
        .custom-input.focused { border-color: ${C.orange}; }
        .custom-input:focus { outline: none; }
        .custom-input::placeholder { color: #aaa; }

        /* Donate CTA */
        .donate-btn {
          width: 100%;
          padding: 17px 0;
          background: ${C.navy};
          color: ${C.white};
          border: none;
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 900;
          font-size: 22px;
          letter-spacing: 4px;
          cursor: pointer;
          box-shadow: 5px 5px 0 ${C.orange};
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }
        .donate-btn:hover {
          background: ${C.orange};
          box-shadow: 5px 5px 0 ${C.navy};
          transform: translate(-2px,-2px);
        }
        .donate-btn.success {
          background: #1e9e5c;
          box-shadow: 5px 5px 0 ${C.navy};
          animation: thankYou 0.4s ease both;
        }
        .secure-note {
          text-align: center;
          font-size: 12px;
          color: ${C.textMuted};
          margin-top: 10px;
        }

        /* Footer strip */
        .footer-strip {
          margin-top: 14px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
        }
        .footer-strip span {
          font-size: 13px;
          color: ${C.textMuted};
          font-weight: 500;
        }
        .footer-strip a {
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 700;
          font-size: 14px;
          letter-spacing: 1px;
          color: ${C.navy};
          text-decoration: none;
          border-bottom: 2.5px solid ${C.orange};
          padding-bottom: 1px;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .banner { grid-template-columns: 1fr; }
          .img-side, .img-side img { min-height: 320px; }
          .img-overlay {
            background: linear-gradient(to top, rgba(26,42,94,0.75) 0%, transparent 60%);
          }
          .detail-side { padding: 28px 24px 32px; }
          .case-title { font-size: 36px; }
          .raised-amt { font-size: 34px; }
        }
      `}</style>

            <section className="featured-section">
                <div className="featured-wrap">
                    {/* Eyebrow */}
                    <div className="eyebrow">
                        <span className="eyebrow-tag">✦ CASE OF THE WEEK</span>
                        <span className="eyebrow-timer">
                            <span className="pulse-dot" />
                            {featuredCase.deadline} remaining to help
                        </span>
                    </div>

                    {/* Banner */}
                    <div className="banner">
                        {/* Left — Image */}
                        <div className="img-side">
                            <img
                                src={featuredCase.image}
                                alt={featuredCase.name}
                            />
                            <div className="img-overlay" />
                            <div className="img-label">
                                <span className="badge badge-orange">
                                    {featuredCase.urgency.toUpperCase()}
                                </span>
                                <span className="badge badge-blue">
                                    {featuredCase.type.toUpperCase()}
                                </span>
                            </div>
                        </div>

                        {/* Right — Details */}
                        <div className="detail-side">
                            {/* Title */}
                            <div>
                                <div className="case-title">
                                    HELP{" "}
                                    <span>
                                        {featuredCase.name
                                            .split(" ")[0]
                                            .toUpperCase()}
                                    </span>
                                    <br />
                                    SEE THE WORLD
                                </div>
                            </div>

                            {/* Description */}
                            <p className="case-desc">
                                {featuredCase.description}
                            </p>

                            {/* Progress bar */}
                            <div className="progress-block">
                                <div className="progress-numbers">
                                    <span className="raised-amt">
                                        ₹{featuredCase.raised.toLocaleString()}
                                    </span>
                                    <span className="goal-txt">
                                        of ₹{featuredCase.goal.toLocaleString()}{" "}
                                        goal
                                    </span>
                                    <span className="pct-badge">{pct}%</span>
                                </div>
                                <div className="bar-track">
                                    <div
                                        className="bar-fill"
                                        style={{ width: `${pct}%` }}
                                    />
                                </div>
                                <div className="progress-meta">
                                    <span>
                                        🤝 {featuredCase.donors} donors so far
                                    </span>
                                    <span>⏰ {featuredCase.deadline} left</span>
                                </div>
                            </div>

                            {/* Amount picker */}
                            <div>
                                <div className="amount-label">
                                    SELECT AMOUNT (₹)
                                </div>
                                <div className="amount-row">
                                    {quickAmounts.map((amt) => (
                                        <button
                                            key={amt}
                                            className={`quick-btn${selected === amt && !customFocus ? " active" : ""}`}
                                            onClick={() => {
                                                setSelected(amt)
                                                setCustomFocus(false)
                                                setCustom("")
                                            }}
                                        >
                                            ₹{amt.toLocaleString()}
                                        </button>
                                    ))}
                                    <input
                                        className={`custom-input${customFocus ? " focused" : ""}`}
                                        type="number"
                                        placeholder="Other"
                                        value={custom}
                                        onFocus={() => {
                                            setCustomFocus(true)
                                            setSelected(null)
                                        }}
                                        onBlur={() => {
                                            if (!custom) setCustomFocus(false)
                                        }}
                                        onChange={(e) =>
                                            setCustom(e.target.value)
                                        }
                                    />
                                </div>
                            </div>

                            {/* Donate button */}
                            <div>
                                <button
                                    className={`donate-btn${donated ? " success" : ""}`}
                                    onClick={handleDonate}
                                >
                                    {donated
                                        ? "✓ THANK YOU FOR YOUR DONATION!"
                                        : `DONATE ₹${finalAmount ? Number(finalAmount).toLocaleString() : "–"} NOW →`}
                                </button>
                                <div className="secure-note">
                                    🔒 Secure payment · 80G Tax exemption · 100%
                                    to treatment
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer strip */}
                    <div className="footer-strip">
                        <span>🔍 All cases verified by our medical team</span>
                        <a href="#">VIEW ALL CASES →</a>
                    </div>
                </div>
            </section>
        </>
    )
}
