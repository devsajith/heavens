"use client";

import { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from "lucide-react";

interface DateRangeCalendarProps {
  checkIn: string; // "YYYY-MM-DD"
  checkOut: string; // "YYYY-MM-DD"
  onSelectDates: (checkIn: string, checkOut: string) => void;
  className?: string;
}

export default function DateRangeCalendar({
  checkIn,
  checkOut,
  onSelectDates,
  className = "",
}: DateRangeCalendarProps) {
  // Today's date reference
  const today = useMemo(() => new Date(), []);
  const todayStr = useMemo(() => {
    const y = today.getFullYear();
    const m = String(today.getMonth() + 1).padStart(2, "0");
    const d = String(today.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }, [today]);

  // Current month being viewed
  const [viewDate, setViewDate] = useState(() => {
    if (checkIn) {
      const [y, m] = checkIn.split("-").map(Number);
      return new Date(y, m - 1, 1);
    }
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });

  // selectionMode: "in" or "out"
  const [selectionMode, setSelectionMode] = useState<"in" | "out">("in");

  const currentYear = viewDate.getFullYear();
  const currentMonth = viewDate.getMonth(); // 0 to 11

  const monthNames = [
    "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
    "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"
  ];

  const prevMonth = () => {
    const prev = new Date(currentYear, currentMonth - 1, 1);
    const thisMonthStart = new Date(today.getFullYear(), today.getMonth(), 1);
    if (prev >= thisMonthStart) {
      setViewDate(prev);
    }
  };

  const nextMonth = () => {
    setViewDate(new Date(currentYear, currentMonth + 1, 1));
  };

  const isPrevDisabled = useMemo(() => {
    const prev = new Date(currentYear, currentMonth - 1, 1);
    const thisMonthStart = new Date(today.getFullYear(), today.getMonth(), 1);
    return prev < thisMonthStart;
  }, [currentYear, currentMonth, today]);

  // Days in month calculation
  const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay(); // 0 is Sunday
  const totalDaysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  // Helper to format Date to YYYY-MM-DD
  const formatYMD = (year: number, month: number, day: number) => {
    const m = String(month + 1).padStart(2, "0");
    const d = String(day).padStart(2, "0");
    return `${year}-${m}-${d}`;
  };

  const handleDayClick = (dayNumber: number) => {
    const clickedDateStr = formatYMD(currentYear, currentMonth, dayNumber);
    if (clickedDateStr < todayStr) return; // Cannot select past dates

    if (selectionMode === "in") {
      // User selected check-in date
      if (checkOut && clickedDateStr >= checkOut) {
        // Automatically set check-out to the next day
        const d = new Date(currentYear, currentMonth, dayNumber + 1);
        const nextDayStr = formatYMD(d.getFullYear(), d.getMonth(), d.getDate());
        onSelectDates(clickedDateStr, nextDayStr);
      } else {
        onSelectDates(clickedDateStr, checkOut);
      }
      // Switch focus to selecting check-out
      setSelectionMode("out");
    } else {
      // User is selecting check-out date
      if (!checkIn || clickedDateStr <= checkIn) {
        // If clicked date is before or equal to checkIn, set as new check-in
        const d = new Date(currentYear, currentMonth, dayNumber + 1);
        const nextDayStr = formatYMD(d.getFullYear(), d.getMonth(), d.getDate());
        onSelectDates(clickedDateStr, nextDayStr);
        setSelectionMode("out");
      } else {
        onSelectDates(checkIn, clickedDateStr);
        setSelectionMode("in");
      }
    }
  };

  const formatDisplay = (dStr: string) => {
    if (!dStr) return "Select date";
    try {
      const [y, m, d] = dStr.split("-").map(Number);
      const date = new Date(y, m - 1, d);
      return date.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });
    } catch {
      return dStr;
    }
  };

  return (
    <div className={`bg-white rounded-2xl border border-stone-200/90 p-4 sm:p-5 shadow-xs ${className}`}>
      {/* Date Summary Tabs */}
      <div className="grid grid-cols-2 gap-2.5 mb-3.5">
        <button
          type="button"
          onClick={() => setSelectionMode("in")}
          className={`py-2 px-3 rounded-xl border text-left transition cursor-pointer flex flex-col ${
            selectionMode === "in"
              ? "border-[#00a896] bg-[#00a896]/10 text-stone-900 shadow-2xs"
              : "border-stone-200 bg-stone-50/70 hover:bg-stone-100 text-stone-600"
          }`}
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1">
            <CalendarIcon className="w-3 h-3 text-[#00a896]" />
            <span>Check-in Date</span>
          </span>
          <span className="text-xs sm:text-sm font-extrabold text-[#12231b] mt-0.5">
            {formatDisplay(checkIn)}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setSelectionMode("out")}
          className={`py-2 px-3 rounded-xl border text-left transition cursor-pointer flex flex-col ${
            selectionMode === "out"
              ? "border-[#00a896] bg-[#00a896]/10 text-stone-900 shadow-2xs"
              : "border-stone-200 bg-stone-50/70 hover:bg-stone-100 text-stone-600"
          }`}
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1">
            <CalendarIcon className="w-3 h-3 text-[#00a896]" />
            <span>Check-out Date</span>
          </span>
          <span className="text-xs sm:text-sm font-extrabold text-[#12231b] mt-0.5">
            {formatDisplay(checkOut)}
          </span>
        </button>
      </div>

      {/* Calendar Month Navigation Header matching image */}
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-stone-100">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={prevMonth}
            disabled={isPrevDisabled}
            aria-label="Previous month"
            className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-600 disabled:opacity-20 disabled:pointer-events-none transition cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex flex-col select-none text-left leading-tight">
            <span className="font-extrabold text-sm text-stone-900 tracking-wider">
              {monthNames[currentMonth]}
            </span>
            <span className="font-bold text-xs text-stone-700">
              {currentYear}
            </span>
          </div>
          <button
            type="button"
            onClick={nextMonth}
            aria-label="Next month"
            className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-600 transition cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Dynamic Instruction */}
        <div className="text-right shrink min-w-0 pl-2">
          <span className="text-[10px] sm:text-xs font-bold text-[#00a896] block truncate">
            {selectionMode === "in" ? "Select Check-in" : "Select Check-out"}
          </span>
          <span className="text-[9px] sm:text-[10px] text-stone-500 block font-medium">
            {selectionMode === "in" ? "Step 1 of 2" : "Step 2 of 2"}
          </span>
        </div>
      </div>

      {/* Days of Week Row: S M T W T F S */}
      <div className="grid grid-cols-7 gap-1 text-center mb-1.5 text-xs font-bold text-stone-700 select-none">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <div key={i} className="py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Calendar Days Matrix */}
      <div className="grid grid-cols-7 gap-1 text-center">
        {/* Empty leading cells before month starts */}
        {Array.from({ length: firstDayOfWeek }).map((_, i) => (
          <div key={`empty-${i}`} className="aspect-square" />
        ))}

        {/* Month Day Cells */}
        {Array.from({ length: totalDaysInMonth }).map((_, i) => {
          const day = i + 1;
          const dateStr = formatYMD(currentYear, currentMonth, day);
          const isPast = dateStr < todayStr;
          const isCheckIn = dateStr === checkIn;
          const isCheckOut = dateStr === checkOut;
          const isInRange = checkIn && checkOut && dateStr > checkIn && dateStr < checkOut;

          let btnClass = "text-stone-800 hover:bg-stone-100";
          if (isPast) {
            btnClass = "text-stone-300 cursor-not-allowed hover:bg-transparent pointer-events-none";
          } else if (isCheckIn || isCheckOut) {
            // Soft green pill matching user reference screenshot
            btnClass = "bg-[#dcfce7] text-[#166534] font-extrabold shadow-2xs ring-1 ring-[#00a896]";
          } else if (isInRange) {
            btnClass = "bg-[#f0fdf4] text-[#15803d] font-semibold";
          }

          return (
            <button
              key={`day-${day}`}
              type="button"
              disabled={isPast}
              onClick={() => handleDayClick(day)}
              className={`aspect-square w-full rounded-xl text-xs sm:text-sm font-medium transition-all duration-150 flex items-center justify-center cursor-pointer select-none active:scale-95 touch-manipulation min-h-[36px] sm:min-h-[40px] ${btnClass}`}
              title={dateStr}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
