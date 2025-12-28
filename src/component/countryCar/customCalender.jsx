// CustomCalendar.js
import React from 'react';
import { addMonths, startOfMonth, endOfMonth, eachDayOfInterval, format } from 'date-fns';

const CustomCalendar = ({ month, year, onDateSelect }) => {
  const firstDayOfMonth = startOfMonth(new Date(year, month));
  const lastDayOfMonth = endOfMonth(firstDayOfMonth);
  const days = eachDayOfInterval({ start: firstDayOfMonth, end: lastDayOfMonth });

  // Create an array for the days of the week (Sunday to Saturday)
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="custom-calendar">
      <div className="calendar-header">
        <h2>{format(firstDayOfMonth, 'MMMM yyyy')}</h2>
      </div>
      <div className="weekdays">
        {weekDays.map((day) => (
          <div key={day} className="weekday">{day}</div>
        ))}
      </div>
      <div className="days-grid">
        {days.map((day) => (
          <button
            key={day}
            className="day"
            onClick={() => onDateSelect(day)}
          >
            {format(day, 'd')}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CustomCalendar;