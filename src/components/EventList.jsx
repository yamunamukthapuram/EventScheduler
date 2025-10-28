import React from "react";
import { format } from "date-fns";

const EventList = ({ events }) => (
  <div className="mt-6 w-[80%] max-w-4xl bg-[#242424] rounded-xl p-4 shadow-lg">
    <h3 className="text-lg font-semibold mb-2">All Events</h3>
    {events.length === 0 ? (
      <p className="text-gray-400">No events added yet.</p>
    ) : (
      <ul className="space-y-1">
        {events.map((event, i) => (
          <li
            key={i}
            className="bg-[#3B3B3B] px-3 py-2 rounded-md flex justify-between items-center"
          >
            <span>{event.title}</span>
            <span className="text-sm text-[#BFAF8F]">
              {format(new Date(event.date), "MMM d, yyyy")}
            </span>
          </li>
        ))}
      </ul>
    )}
  </div>
);

export default EventList;
