import "./Sidebar.css";

const shortWeekdays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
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

interface SidebarProps {
  currentMonth: number;
  year: number;
  onPrev: () => void;
  onNext: () => void;
}

export default function Sidebar({
  currentMonth,
  year,
  onPrev,
  onNext,
}: SidebarProps) {
  // Logic to generate the mini-calendar numbers
  const daysInMonth = new Date(year, currentMonth + 1, 0).getDate();
  let firstDay = new Date(year, currentMonth, 1).getDay();
  firstDay = firstDay === 0 ? 6 : firstDay - 1;

  const blanks = Array.from({ length: firstDay }, (_, i) => i);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <aside className="custom-sidebar">
      {/* NEW: Scrollable wrapper */}
      <div className="sidebar-scroll-area">
        {/* 1. MINI CALENDAR */}
        <div className="mini-calendar">
          <div className="mini-header">
            <h3>
              {months[currentMonth]} {year}
            </h3>
            <div className="mini-arrows">
              <button onClick={onPrev}>&lt;</button>
              <button onClick={onNext}>&gt;</button>
            </div>
          </div>
          <div className="mini-grid-headers">
            {shortWeekdays.map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
          <div className="mini-grid">
            {blanks.map((b) => (
              <span key={`blank-${b}`} className="faded"></span>
            ))}
            {days.map((d) => (
              <span
                key={d}
                className={`mini-day ${d === 18 ? "active-day" : ""}`}
              >
                {d}
              </span>
            ))}
          </div>
        </div>

        {/* 2. MY CALENDARS */}
        <div className="sidebar-section">
          <div className="section-header">
            <h4>My Calendars</h4>
            <span className="icon">v</span>
          </div>
          <ul className="custom-checkbox-list">
            <li>
              <label>
                <input type="checkbox" defaultChecked />
                <span className="checkmark"></span>
                Tamil Months
              </label>
            </li>
            <li>
              <label>
                <input type="checkbox" defaultChecked />
                <span className="checkmark"></span>
                Nakshatra
              </label>
            </li>
            <li>
              <label>
                <input type="checkbox" />
                <span className="checkmark"></span>
                Tithi
              </label>
            </li>
          </ul>
        </div>

        {/* 3. FAVORITES */}
        <div className="sidebar-section">
          <div className="section-header">
            <h4>Favorites</h4>
            <span className="icon">&gt;</span>
          </div>
        </div>

        {/* 4. CATEGORIES */}
        <div className="sidebar-section">
          <div className="section-header">
            <h4>Categories</h4>
            <span className="icon">v</span>
          </div>
          <ul className="category-list">
            <li>
              <span className="dot work"></span> Govt Holidays
            </li>
            <li>
              <span className="dot personal"></span> Personal
            </li>
            <li>
              <span className="dot education"></span> Festivals
            </li>
          </ul>
        </div>
      </div>
    </aside>
  );
}
