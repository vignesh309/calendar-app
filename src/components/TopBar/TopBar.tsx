import "./TopBar.css";

// A simple, reusable SVG component for your icons
const Icon = ({
  direction = "down",
  size = 18,
}: {
  direction?: "up" | "down" | "left" | "right";
  size?: number;
}) => {
  const paths = {
    up: "m18 15-6-6-6 6",
    down: "m6 9 6 6 6-6",
    left: "m15 18-6-6 6-6",
    right: "m9 18 6-6-6-6",
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[direction]} />
    </svg>
  );
};

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

interface TopBarProps {
  currentMonth: number;
  year: number;
  onPrev: () => void;
  onNext: () => void;
}

export default function TopBar({
  currentMonth,
  year,
  onPrev,
  onNext,
}: TopBarProps) {
  return (
    <header className="top-bar">
      <div className="top-bar-left">
        {/* The key forces React to re-trigger the CSS animation every time the month/year changes */}
        <h1 key={`${currentMonth}-${year}`} className="month-slide-animation">
          {months[currentMonth]} {year}
        </h1>
        <button className="today-btn">Today</button>
        <div className="main-nav-arrows">
          <button
            onClick={onPrev}
            disabled={currentMonth === 0}
            className="icon-btn"
          >
            <Icon direction="left" size={18} />
          </button>
          <button
            onClick={onNext}
            disabled={currentMonth === 11}
            className="icon-btn"
          >
            <Icon direction="right" size={18} />
          </button>
        </div>
      </div>
      <div className="top-bar-right">
        <div className="view-toggle">
          <button className="active">Month</button>
          <button>Week</button>
          <button>Day</button>
        </div>
        <button className="join-btn">Sync</button>
      </div>
    </header>
  );
}
