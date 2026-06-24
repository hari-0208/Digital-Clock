import { useEffect, useState } from 'react';

export const DigitalClock = () => {
  const [currentTime,setCurrentTime] = useState(new Date());

  const hours = currentTime.getHours();
  const minutes = currentTime.getMinutes();
  const seconds = currentTime.getSeconds();

  // Component Load start
  useEffect(() => {
    // Evert One second
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Single digit add lead zero
  const formatTimeWithLeadZero = (num) =>{
    return num < 10? `0${num}` : num;
  }

  //  12 hours format
  const formatHour = (hour) => {
    return hour === 0 ? 12: hour > 12 ? hour - 12 : hour ;
  }

  // AM / PM
  const getAmPm = (hour) => {
    return hour >= 12 ? "PM" : "AM";
  }

  // Date
   const formatDate = (date) => {
    const option = {
      weekday : "long", year : "numeric", month : "long", day : "numeric"
    }
    return date.toLocaleDateString(undefined, option);
   }
  return (
    <>
      <div className="digital-clock">
        <h1>Digital Clock</h1>

        <div className="time">
          {formatTimeWithLeadZero(formatHour(hours))} :
           {formatTimeWithLeadZero(minutes)} : 
           {formatTimeWithLeadZero(seconds)} {" "}
           {getAmPm(hours)}
        </div>

        <div className="date">
          {formatDate(currentTime)}
        </div>
      </div>
    </>
  );
}
