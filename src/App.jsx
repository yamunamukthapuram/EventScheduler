import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import CalendarGrid from "./components/CalendarGrid";
import EventModal from "./components/EventModal";
import { format, addMonths, subMonths } from "date-fns";
import { getMonthMatrix } from "./utils/dateUtils";
import { loadEvents, saveEvents } from "./utils/storage";

export default function App() {
  const [current, setCurrent] = useState(new Date());
  const [matrix, setMatrix] = useState([]);
  const [events, setEvents] = useState(loadEvents());
  const [showModal, setShowModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");

  useEffect(() => {
    setMatrix(getMonthMatrix(current));
  }, [current]);

  useEffect(() => {
    saveEvents(events);
  }, [events]);

  function openAddModal(date) {
    setSelectedDate(date);
    setShowModal(true);
  }

  return (
    <div className="min-h-screen bg-darkbg text-beige flex justify-center py-10">
      <div className="w-full max-w-4xl bg-darkcard p-6 rounded-xl border border-bordergray shadow-lg">
        <Navbar
          monthLabel={format(current, "MMMM yyyy")}
          onPrev={() => setCurrent(subMonths(current, 1))}
          onNext={() => setCurrent(addMonths(current, 1))}
          onOpenAdd={() => openAddModal(format(new Date(), "yyyy-MM-dd"))}
        />
        <CalendarGrid matrix={matrix} current={current} events={events} openAddModal={openAddModal} />
        <EventModal
          visible={showModal}
          onClose={() => setShowModal(false)}
          date={selectedDate}
          events={events}
          setEvents={setEvents}
        />
      </div>
    </div>
  );
}
