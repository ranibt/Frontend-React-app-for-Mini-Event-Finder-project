import React from "react";
import EventDetails from "./EventDetails";

export default function EventList({ events }) {
  if (!events.length) {
    return (
      <p className="text-center text-gray-500 mt-10">
        😕 No events found. Try another search!
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
      {events.map((event) => (
        <EventDetails key={event.id} event={event} />
      ))}
    </div>
  );
}

