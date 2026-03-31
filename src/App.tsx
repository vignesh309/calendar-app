import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar/Sidebar";
import TopBar from "./components/TopBar/TopBar";
import CalendarGrid from "./components/CalendarGrid/CalendarGrid";
import "./App.css";

type TamilData = Record<string, any>;

function App() {
  const [currentMonth, setCurrentMonth] = useState(0);
  const [data, setData] = useState<TamilData>({});
  const [loading, setLoading] = useState(true);
  const year = 2026;

  useEffect(() => {
    // If testing locally on your laptop, use your company API URL here.
    // If built and running on the company PC, '/api/events' works perfectly!
    const apiUrl = "/api/events";

    fetch(apiUrl)
      .then((response) => response.json())
      .then((fetchedEvents) => {
        setData(fetchedEvents[0] || {});
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, []);

  const handlePrevMonth = () => {
    if (currentMonth > 0) setCurrentMonth(currentMonth - 1);
  };

  const handleNextMonth = () => {
    if (currentMonth < 11) setCurrentMonth(currentMonth + 1);
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <h2>Loading Modern Calendar...</h2>
      </div>
    );
  }

  return (
    <div className="modern-app-layout">
      {/* Load the Left Sidebar */}
      <Sidebar
        currentMonth={currentMonth}
        year={year}
        onPrev={handlePrevMonth}
        onNext={handleNextMonth}
      />

      <main className="main-content">
        {/* Load the Top Navigation */}
        <TopBar
          currentMonth={currentMonth}
          year={year}
          onPrev={handlePrevMonth}
          onNext={handleNextMonth}
        />

        {/* Load the Calendar Grid */}
        <CalendarGrid currentMonth={currentMonth} year={year} data={data} />
      </main>
    </div>
  );
}

export default App;
