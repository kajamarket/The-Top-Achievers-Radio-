import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';
import { BRAND, DAYS_OF_WEEK, SCHEDULE } from '../data/radioData';

export const SchedulePage: React.FC = () => {
  const todayIdx = (new Date().getDay() + 6) % 7;
  const [selectedDay, setSelectedDay] = useState<string>(DAYS_OF_WEEK[todayIdx] || 'Monday');

  const slots =
    selectedDay === 'All'
      ? SCHEDULE
      : SCHEDULE.filter((slot) => slot.day === selectedDay);

  return (
    <div className="bg-[#e9e9ec] py-12 md:py-16 px-5 md:px-8">
      <Seo
        title="Schedule"
        description={`Full weekly broadcast schedule for ${BRAND.name} (${BRAND.stationTimezone}).`}
        path="/schedule/"
        type="website"
        breadcrumbs={[{ name: 'Schedule', path: '/schedule/' }]}
      />

      <div className="max-w-[1080px] mx-auto bg-white border border-[#17181c]/10 rounded-[6px] p-7 sm:p-12 md:p-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#17181c]/46 mb-2">
              Weekly Broadcast Guide
            </p>
            <h1 className="text-[34px] md:text-[44px] font-extrabold tracking-[-0.035em] leading-[1.04] text-[#17181c]">
              Station Schedule
            </h1>
          </div>
          <span className="font-mono text-[11px] text-[#17181c]/55">
            All times in {BRAND.stationTimezone}
          </span>
        </div>

        {/* Interactive Day Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter schedule by day"
          className="flex items-center gap-1.5 overflow-x-auto shelf-scroll pb-4 mb-6 border-b border-[#17181c]/10"
        >
          {DAYS_OF_WEEK.map((day) => {
            const active = selectedDay === day;
            return (
              <button
                key={day}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDay(day)}
                className={`px-3.5 py-2 rounded-[3px] font-mono text-[10px] uppercase tracking-[0.09em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#17181c] text-white'
                    : 'bg-[#f4f4f6] text-[#17181c]/70 hover:text-[#17181c]'
                }`}
              >
                {day.slice(0, 3)}
              </button>
            );
          })}
          <button
            type="button"
            role="tab"
            aria-selected={selectedDay === 'All'}
            onClick={() => setSelectedDay('All')}
            className={`px-3.5 py-2 rounded-[3px] font-mono text-[10px] uppercase tracking-[0.09em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              selectedDay === 'All'
                ? 'bg-[#17181c] text-white'
                : 'bg-[#f4f4f6] text-[#17181c]/70 hover:text-[#17181c]'
            }`}
          >
            All Days
          </button>
        </div>

        {/* Schedule Table */}
        <div className="divide-y divide-[#17181c]/10">
          {slots.map((slot) => (
            <div
              key={slot.id}
              className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-center"
            >
              <div className="sm:col-span-3 flex items-center gap-3">
                <span className="font-mono text-[12px] font-medium text-[#17181c] tabular-nums">
                  {slot.timeRange}
                </span>
                {selectedDay === 'All' && (
                  <span className="font-mono text-[10px] uppercase text-[#17181c]/46">
                    {slot.day.slice(0, 3)}
                  </span>
                )}
              </div>

              <div className="sm:col-span-5">
                <Link
                  to={`/show/${slot.showSlug}/`}
                  className="text-[16px] font-extrabold tracking-[-0.015em] text-[#17181c] hover:opacity-70 transition-opacity"
                >
                  {slot.showTitle}
                </Link>
              </div>

              <div className="sm:col-span-2 text-[13px] text-[#17181c]/65">
                {slot.host}
              </div>

              <div className="sm:col-span-2 sm:text-right font-mono text-[10px] uppercase tracking-[0.06em] text-[#17181c]/50">
                <Link
                  to={`/show/${slot.showSlug}/`}
                  className="hover:text-[#17181c] transition-colors"
                >
                  Show →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
