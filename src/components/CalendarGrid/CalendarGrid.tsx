import "./CalendarGrid.css";

const weekdays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

interface CalendarGridProps {
  currentMonth: number;
  year: number;
  data: Record<string, any>;
}

export default function CalendarGrid({
  currentMonth,
  year,
  data,
}: CalendarGridProps) {
  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month: number, year: number) => {
    let day = new Date(year, month, 1).getDay();
    return day === 0 ? 6 : day - 1;
  };

  const daysInMonth = getDaysInMonth(currentMonth, year);
  const firstDay = getFirstDayOfMonth(currentMonth, year);

  const blanks = Array.from({ length: firstDay }, (_, i) => i);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <div className="modern-grid">
      {weekdays.map((day) => (
        <div key={day} className="grid-header">
          {day}
        </div>
      ))}

      {blanks.map((blank) => (
        <div key={`blank-${blank}`} className="grid-cell empty"></div>
      ))}

      {days.map((day) => {
        const dateString = `${year}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
        const dayData = data[dateString];

        // Example logic for highlighting today
        const isToday =
          day === new Date().getDate() &&
          currentMonth === new Date().getMonth() &&
          year === new Date().getFullYear();

        return (
          <div
            key={day}
            className={`grid-cell ${isToday ? "active-today" : ""}`}
          >
            <div className="date-number">{day}</div>

            {dayData && (
              <div className="card-details">
                <div className="tamil-date-badge">
                  {dayData.tamil_month} {dayData.tamil_date}
                </div>
                <div className="nakshatra-text">{dayData.nakshatra}</div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
