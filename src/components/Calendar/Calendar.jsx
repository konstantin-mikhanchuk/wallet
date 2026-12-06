import { useMemo } from "react";
import * as S from "./Calendar.styled";

const WEEK_DAYS = ["пн", "вт", "ср", "чт", "пт", "сб", "вс"];

const MONTH_NAMES = [
  "Январь",
  "Февраль",
  "Март",
  "Апрель",
  "Май",
  "Июнь",
  "Июль",
  "Август",
  "Сентябрь",
  "Октябрь",
  "Ноябрь",
  "Декабрь",
];

function toIsoDate(year, monthIndex, day) {
  const m = String(monthIndex + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

function buildMonthData(year, monthIndex) {
  const firstDay = new Date(year, monthIndex, 1);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < startOffset; i += 1) {
    cells.push(null);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push({
      day,
      iso: toIsoDate(year, monthIndex, day),
    });
  }
  return {
    key: `${year}-${monthIndex}`,
    title: `${MONTH_NAMES[monthIndex]} ${year}`,
    cells,
  };
}

export function Calendar({ startDate, endDate, onSelectRange, expenses = [] }) {
  const months = useMemo(() => {
    const currentYear = new Date().getFullYear();
    const yearsSet = new Set([currentYear]);
    expenses.forEach((item) => {
      if (item.date) {
        const year = Number(item.date.split('-')[0]);
        if (!Number.isNaN(year)) {
          yearsSet.add(year);
        }
      }
    });

    const sortedYears = Array.from(yearsSet).sort((a, b) => a - b);

    const list = [];
    sortedYears.forEach((year) => {
      for (let m = 0; m < 12; m += 1) {
        list.push(buildMonthData(year, m));
      }
    });
    return list;
  }, [expenses]);

  const handleDayClick = (clickedIso) => {
    if (!startDate || (startDate && endDate && startDate !== endDate)) {
      onSelectRange(clickedIso, clickedIso);
      return;
    }
    if (clickedIso < startDate) {
      onSelectRange(clickedIso, startDate);
    } else {
      onSelectRange(startDate, clickedIso);
    }
  };

  const isDateSelected = (iso) => {
    if (!startDate) return false;
    const end = endDate || startDate;
    return iso >= startDate && iso <= end;
  };

  return (
    <S.CalendarCard>
      <S.Title>Период</S.Title>

      <S.WeekDaysRow>
        {WEEK_DAYS.map((dayName) => (
          <span key={dayName}>{dayName}</span>
        ))}
      </S.WeekDaysRow>

      <S.MonthsScrollArea>
        {months.map((month) => (
          <S.MonthBlock key={month.key}>
            <S.MonthTitle>{month.title}</S.MonthTitle>

            <S.DaysGrid>
              {month.cells.map((cell, index) => {
                if (!cell) {
                  return <S.EmptyCell key={`empty-${index}`} />;
                }

                return (
                  <S.DayCell
                    key={cell.iso}
                    type="button"
                    $isSelected={isDateSelected(cell.iso)}
                    onClick={() => handleDayClick(cell.iso)}
                  >
                    {cell.day}
                  </S.DayCell>
                );
              })}
            </S.DaysGrid>
          </S.MonthBlock>
        ))}
      </S.MonthsScrollArea>
    </S.CalendarCard>
  );
}
