import React, { useState } from "react";

export default function EventModal({ visible, onClose, date, events, setEvents }) {
  const [title, setTitle] = useState("");

  if (!visible) return null;

  function submit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    setEvents([...events, { id: Date.now(), title, date }]);
    setTitle("");
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
      <form
        onSubmit={submit}
        className="bg-darkcard border border-bordergray text-beige p-6 rounded-lg w-80 shadow-xl"
      >
        <h2 className="text-lg font-semibold mb-3">Add Event</h2>
        <input
          type="text"
          className="w-full bg-darkbg border border-bordergray text-beige rounded px-2 py-1 mb-2 focus:outline-none"
          placeholder="Event Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          className="w-full bg-darkbg border border-bordergray text-beige rounded px-2 py-1 mb-3 focus:outline-none"
          value={date}
          readOnly
        />
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-3 py-1 rounded bg-[#2A2A2A] hover:bg-[#3A3A3A] transition">
            Cancel
          </button>
          <button type="submit" className="px-3 py-1 rounded bg-beige text-darkbg hover:bg-[#d8cbb8] transition">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}
