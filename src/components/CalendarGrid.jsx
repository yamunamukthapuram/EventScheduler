import React from "react";
import { format, isSameMonth } from "date-fns";

export default function CalendarGrid({ matrix, current, events, openAddModal }) {
  return (
    <div className="grid grid-cols-7 gap-1 border border-bordergray rounded-lg overflow-hidden text-beige text-sm">
      {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map((d) => (
        <div key={d} className="py-2 text-center font-medium bg-darkcard border-b border-bordergray">
          {d}
        </div>
      ))}
      {matrix.map((week, i) =>
        week.map((day, idx) => {
          const dayEvents = events.filter((e) => e.date === format(day, "yyyy-MM-dd"));
          const isCurrentMonth = isSameMonth(day, current);
          return (
            <div
              key={`${i}-${idx}`}
              className={`h-20 p-2 border-t border-l border-bordergray hover:bg-[#1A1A1A] cursor-pointer transition ${
                !isCurrentMonth ? "opacity-40" : ""
              }`}
              onClick={() => openAddModal(format(day, "yyyy-MM-dd"))}
            >
              <div className="text-xs font-medium">{day.getDate()}</div>
              {dayEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="text-[11px] mt-1 px-1 py-0.5 rounded bg-[#2A2A2A] text-beige truncate"
                >
                  {ev.title}
                </div>
              ))}
            </div>
          );
        })
      )}
    </div>
  );
}
