import "./TopBar.css";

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
        <h1>
          {months[currentMonth]} {year}
        </h1>
        <button className="today-btn">Today</button>
        <div className="main-nav-arrows">
          <button onClick={onPrev} disabled={currentMonth === 0}>
            &lt;
          </button>
          <button onClick={onNext} disabled={currentMonth === 11}>
            &gt;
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
