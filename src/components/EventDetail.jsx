import React from "react";

export default function EventDetails({ event }) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-5 border hover:shadow-xl transition w-full">
      <h3 className="text-2xl font-semibold text-blue-700 mb-1">
        {event.title}
      </h3>
      <p className="text-gray-700 mb-2">{event.description}</p>
      <p className="text-sm text-gray-600">📍 {distance && <p>📏 {distance} km away</p>}
      {event.location}</p>
      <p className="text-sm text-gray-600">📅 {event.date}</p>
      <p className="text-sm text-gray-600 mb-1">
        👥 {event.currentParticipants}/{event.maxParticipants}
      </p>
      {event.distance && (
        <p className="text-sm text-gray-500 italic">
          📏 {event.distance} km away
        </p>
      )}
    </div>
  );
}


