import { useState } from "react"; // 1. Import useState
import "./Sidebar.css";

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
  // 2. Add state for the toggles (default to true so they start open)
  const [isCalendarsOpen, setIsCalendarsOpen] = useState(true);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(true);

  const daysInMonth = new Date(year, currentMonth + 1, 0).getDate();
  let firstDay = new Date(year, currentMonth, 1).getDay();
  firstDay = firstDay === 0 ? 6 : firstDay - 1;

  const blanks = Array.from({ length: firstDay }, (_, i) => i);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <aside className="custom-sidebar">
      <div className="sidebar-scroll-area">
        {/* 1. MINI CALENDAR (Unchanged) */}
        <div className="mini-calendar">
          <div className="mini-header">
            <h3>
              {months[currentMonth]} {year}
            </h3>
            <div className="mini-arrows">
              <button onClick={onPrev} className="icon-btn">
                <Icon direction="left" size={16} />
              </button>
              <button onClick={onNext} className="icon-btn">
                <Icon direction="right" size={16} />
              </button>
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
          {/* Make the header clickable and toggle the state */}
          <div
            className="section-header"
            onClick={() => setIsCalendarsOpen(!isCalendarsOpen)}
          >
            <h4>My Calendars</h4>
            <span className="icon-wrap">
              {/* Change icon direction based on state */}
              <Icon direction={isCalendarsOpen ? "up" : "down"} size={14} />
            </span>
          </div>
          {/* Wrap the list in an animated container */}
          <div
            className={`collapsible-content ${isCalendarsOpen ? "open" : ""}`}
          >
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
            </ul>
          </div>
        </div>

        {/* 3. CATEGORIES */}
        <div className="sidebar-section">
          <div
            className="section-header"
            onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
          >
            <h4>Categories</h4>
            <span className="icon-wrap">
              <Icon direction={isCategoriesOpen ? "up" : "down"} size={14} />
            </span>
          </div>
          <div
            className={`collapsible-content ${isCategoriesOpen ? "open" : ""}`}
          >
            <ul className="category-list">
              <li>
                <span className="dot work"></span> Govt Holidays
              </li>
              <li>
                <span className="dot personal"></span> Personal
              </li>
            </ul>
          </div>
        </div>
      </div>
    </aside>
  );
}
