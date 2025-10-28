import React from "react";
import { FaChevronLeft, FaChevronRight, FaCalendarPlus } from "react-icons/fa";

export default function Navbar({ monthLabel, onPrev, onNext, onOpenAdd }) {
  return (
    <div className="flex justify-between items-center mb-4 text-beige">
      <h1 className="text-2xl font-bold">Event Calendar</h1>
      <div className="flex items-center gap-3">
        <button onClick={onPrev} className="p-2 bg-[#2A2A2A] rounded hover:bg-[#3A3A3A] transition">
          <FaChevronLeft />
        </button>
        <span className="text-lg font-medium">{monthLabel}</span>
        <button onClick={onNext} className="p-2 bg-[#2A2A2A] rounded hover:bg-[#3A3A3A] transition">
          <FaChevronRight />
        </button>
        <button
          onClick={onOpenAdd}
          className="ml-4 px-3 py-2 rounded bg-beige text-darkbg flex items-center gap-2 font-semibold hover:bg-[#d8cbb8] transition"
        >
          <FaCalendarPlus /> Add Event
        </button>
      </div>
    </div>
  );
}
