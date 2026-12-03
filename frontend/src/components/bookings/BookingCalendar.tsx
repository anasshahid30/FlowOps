"use client";

import React, { useState, useMemo } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Clock,
  Plus,
} from "lucide-react";
import { ResolvedBooking, BookingStatus } from "@/data/booking-data";

interface BookingCalendarProps {
  bookings: ResolvedBooking[];
  onSelectBooking: (booking: ResolvedBooking) => void;
  onDateClick: (dateStr: string) => void;
}

const statusColorMap: Record<
  BookingStatus,
  { bg: string; text: string; dot: string; border: string }
> = {
  Pending: {
    bg: "bg-amber/10",
    text: "text-amber-dark",
    dot: "bg-amber",
    border: "border-amber/20",
  },
  Confirmed: {
    bg: "bg-periwinkle/10",
    text: "text-indigo",
    dot: "bg-periwinkle",
    border: "border-periwinkle/20",
  },
  "In Progress": {
    bg: "bg-sky-50",
    text: "text-sky-700",
    dot: "bg-sky-500",
    border: "border-sky-200",
  },
  Completed: {
    bg: "bg-emerald/10",
    text: "text-emerald",
    dot: "bg-emerald",
    border: "border-emerald/20",
  },
  Cancelled: {
    bg: "bg-coral/10",
    text: "text-coral",
    dot: "bg-coral",
    border: "border-coral/20",
  },
};

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function BookingCalendar({
  bookings,
  onSelectBooking,
  onDateClick,
}: BookingCalendarProps) {
  // Default to October 2026 (matching system date 2026-10-21)
  const [currentDate, setCurrentDate] = useState(() => new Date(2026, 9, 1));
  const [selectedMobileDate, setSelectedMobileDate] = useState<string>("2026-10-21");

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthName = currentDate.toLocaleString("en-US", { month: "long" });

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date(2026, 9, 1));
    setSelectedMobileDate("2026-10-21");
  };

  // Group bookings by date "YYYY-MM-DD"
  const bookingsByDate = useMemo(() => {
    const map = new Map<string, ResolvedBooking[]>();
    for (const b of bookings) {
      const list = map.get(b.date) || [];
      list.push(b);
      map.set(b.date, list);
    }
    // Sort each day's bookings by time
    map.forEach((list) => {
      list.sort((a, b) => a.time.localeCompare(b.time));
    });
    return map;
  }, [bookings]);

  // Generate calendar days
  const calendarDays = useMemo(() => {
    const firstDayIndex = new Date(year, month, 1).getDay();
    const daysInCurrentMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const days: {
      dateStr: string;
      dayNum: number;
      isCurrentMonth: boolean;
      isToday: boolean;
      bookings: ResolvedBooking[];
    }[] = [];

    // Prev month padding
    for (let i = firstDayIndex - 1; i >= 0; i--) {
      const d = daysInPrevMonth - i;
      const prevM = month === 0 ? 12 : month;
      const prevY = month === 0 ? year - 1 : year;
      const dateStr = `${prevY}-${String(prevM).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      days.push({
        dateStr,
        dayNum: d,
        isCurrentMonth: false,
        isToday: dateStr === "2026-10-21",
        bookings: bookingsByDate.get(dateStr) || [],
      });
    }

    // Current month days
    for (let d = 1; d <= daysInCurrentMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      days.push({
        dateStr,
        dayNum: d,
        isCurrentMonth: true,
        isToday: dateStr === "2026-10-21",
        bookings: bookingsByDate.get(dateStr) || [],
      });
    }

    // Next month padding to complete 35 or 42 cells
    const remaining = (7 - (days.length % 7)) % 7;
    for (let d = 1; d <= remaining; d++) {
      const nextM = month === 11 ? 1 : month + 2;
      const nextY = month === 11 ? year + 1 : year;
      const dateStr = `${nextY}-${String(nextM).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      days.push({
        dateStr,
        dayNum: d,
        isCurrentMonth: false,
        isToday: dateStr === "2026-10-21",
        bookings: bookingsByDate.get(dateStr) || [],
      });
    }

    return days;
  }, [year, month, bookingsByDate]);

  // Selected date bookings for mobile view
  const mobileBookings = bookingsByDate.get(selectedMobileDate) || [];

  return (
    <div className="bg-surface rounded-[var(--radius-lg)] border border-border overflow-hidden shadow-sm">
      {/* Calendar Header */}
      <div className="p-4 sm:p-5 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-lavender flex items-center justify-center text-indigo flex-shrink-0">
            <CalendarIcon size={20} />
          </div>
          <div>
            <h3
              className="text-ink text-lg font-bold tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {monthName} {year}
            </h3>
            <p className="text-slate text-xs mt-0.5">
              Click any date to schedule a new booking or select a booking to view details
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={goToToday}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-ivory text-ink hover:bg-lavender/60 hover:text-indigo border border-border transition-colors"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Today (Oct 21)
          </button>
          <div className="flex items-center rounded-lg border border-border bg-ivory p-0.5">
            <button
              onClick={prevMonth}
              className="p-1.5 rounded-md text-slate hover:text-ink hover:bg-white transition-colors"
              title="Previous Month"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={nextMonth}
              className="p-1.5 rounded-md text-slate hover:text-ink hover:bg-white transition-colors"
              title="Next Month"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Weekday Labels (Desktop & Tablet) */}
      <div className="grid grid-cols-7 border-b border-border bg-ivory/60 text-center py-2.5">
        {WEEKDAYS.map((day, idx) => (
          <div
            key={day}
            className={`text-xs font-semibold uppercase tracking-wider ${
              idx === 0 || idx === 6 ? "text-slate/70" : "text-slate"
            }`}
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid (Desktop & Tablet) */}
      <div className="hidden sm:grid grid-cols-7 auto-rows-fr divide-x divide-y divide-border/60 bg-border/20">
        {calendarDays.map((day) => {
          return (
            <div
              key={day.dateStr}
              onClick={() => onDateClick(day.dateStr)}
              className={`min-h-[110px] p-2 bg-white flex flex-col justify-between group transition-colors cursor-pointer hover:bg-lavender/10 ${
                !day.isCurrentMonth ? "bg-ivory/30 text-slate/40" : ""
              } ${day.isToday ? "ring-1.5 ring-indigo/40 ring-inset" : ""}`}
            >
              {/* Day Header */}
              <div className="flex items-center justify-between mb-1.5">
                <span
                  className={`text-xs font-semibold inline-flex items-center justify-center w-6 h-6 rounded-full transition-colors ${
                    day.isToday
                      ? "bg-indigo text-white shadow-sm"
                      : day.isCurrentMonth
                      ? "text-ink group-hover:text-indigo"
                      : "text-slate/50"
                  }`}
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {day.dayNum}
                </span>

                {day.isCurrentMonth && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDateClick(day.dateStr);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-0.5 rounded text-slate hover:text-indigo hover:bg-lavender transition-all"
                    title={`Schedule on ${day.dateStr}`}
                  >
                    <Plus size={13} />
                  </button>
                )}
              </div>

              {/* Day Bookings List */}
              <div className="flex-1 space-y-1 overflow-y-auto max-h-[85px] no-scrollbar">
                {day.bookings.slice(0, 3).map((booking) => {
                  const style = statusColorMap[booking.status];
                  return (
                    <button
                      key={booking.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectBooking(booking);
                      }}
                      className={`w-full text-left px-1.5 py-1 rounded text-[11px] font-medium leading-tight truncate border flex items-center gap-1.5 transition-transform hover:scale-[1.02] shadow-[0_1px_2px_rgba(0,0,0,0.03)] ${style.bg} ${style.text} ${style.border}`}
                      title={`${booking.time} - ${booking.customerName} (${booking.serviceName})`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${style.dot}`} />
                      <span className="font-semibold text-[10px] tabular-nums flex-shrink-0">
                        {booking.time}
                      </span>
                      <span className="truncate">{booking.customerName}</span>
                    </button>
                  );
                })}

                {day.bookings.length > 3 && (
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectBooking(day.bookings[3]);
                    }}
                    className="text-[10px] font-semibold text-indigo px-1 py-0.5 rounded hover:bg-lavender/50 text-center"
                  >
                    +{day.bookings.length - 3} more
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile Calendar & Agenda Layout */}
      <div className="sm:hidden p-4 space-y-4">
        {/* Compact Date Grid */}
        <div className="grid grid-cols-7 gap-1 text-center">
          {WEEKDAYS.map((d) => (
            <div key={d} className="text-[10px] font-bold text-slate py-1">
              {d.charAt(0)}
            </div>
          ))}
          {calendarDays.map((day) => {
            const isSelected = selectedMobileDate === day.dateStr;
            const hasBookings = day.bookings.length > 0;
            return (
              <button
                key={day.dateStr}
                onClick={() => setSelectedMobileDate(day.dateStr)}
                className={`h-9 rounded-lg flex flex-col items-center justify-center relative transition-all ${
                  isSelected
                    ? "bg-indigo text-white font-bold shadow-sm"
                    : day.isToday
                    ? "bg-lavender text-indigo font-bold"
                    : day.isCurrentMonth
                    ? "text-ink hover:bg-ivory"
                    : "text-slate/30"
                }`}
              >
                <span className="text-xs leading-none">{day.dayNum}</span>
                {hasBookings && (
                  <span
                    className={`w-1 h-1 rounded-full mt-0.5 ${
                      isSelected ? "bg-white" : "bg-electric"
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Date Bookings list on Mobile */}
        <div className="border-t border-border pt-4">
          <div className="flex items-center justify-between mb-3">
            <h4
              className="text-xs font-bold text-ink uppercase tracking-wider"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Appointments on {selectedMobileDate}
            </h4>
            <button
              onClick={() => onDateClick(selectedMobileDate)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo hover:text-indigo-dark"
            >
              <Plus size={14} /> New
            </button>
          </div>

          {mobileBookings.length === 0 ? (
            <div className="py-6 text-center bg-ivory/50 rounded-xl border border-dashed border-border">
              <p className="text-xs text-slate">No appointments scheduled for this date.</p>
              <button
                onClick={() => onDateClick(selectedMobileDate)}
                className="mt-2 text-xs font-semibold text-indigo hover:underline"
              >
                + Schedule Booking
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {mobileBookings.map((b) => {
                const style = statusColorMap[b.status];
                return (
                  <div
                    key={b.id}
                    onClick={() => onSelectBooking(b)}
                    className="p-3 rounded-xl border border-border bg-white flex items-center justify-between gap-3 shadow-sm hover:border-periwinkle transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${style.bg} ${style.text}`}
                        >
                          {b.status}
                        </span>
                        <span className="text-xs text-slate flex items-center gap-1">
                          <Clock size={11} /> {b.time}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-ink mt-1 truncate">
                        {b.customerName}
                      </p>
                      <p className="text-xs text-slate truncate">{b.serviceName}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-xs font-bold text-ink">
                        PKR {b.estimatedAmount.toLocaleString()}
                      </p>
                      <span className="text-[11px] text-indigo font-medium hover:underline">
                        Details →
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
