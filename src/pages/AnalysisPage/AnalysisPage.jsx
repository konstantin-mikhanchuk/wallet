import { useState, useMemo } from 'react';
import { Header } from '../../components/Header/Header';
import { Calendar } from '../../components/Calendar/Calendar';
import { useExpenses } from '../../context/ExpensesContext';
import * as S from './AnalysisPage.styled';

const CATEGORY_BARS = [
  { id: 'Еда', label: 'Еда', color: '#D9B6FF' },
  { id: 'Транспорт', label: 'Транспорт', color: '#FFB53D' },
  { id: 'Жилье', label: 'Жилье', color: '#6EE4FE' },
  { id: 'Развлечения', label: 'Развлечения', color: '#B0AEFF' },
  { id: 'Образование', label: 'Образование', color: '#BCEC30' },
  { id: 'Другое', label: 'Другое', color: '#FFB9B8' },
];

const GENITIVE_MONTHS = [
  'января',
  'февраля',
  'марта',
  'апреля',
  'мая',
  'июня',
  'июля',
  'августа',
  'сентября',
  'октября',
  'ноября',
  'декабря',
];

function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatHumanDate(isoDate) {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-');
  const monthName = GENITIVE_MONTHS[Number(month) - 1];
  return `${Number(day)} ${monthName} ${year}`;
}

function formatMoney(num) {
  return `${Number(num).toLocaleString('ru-RU')} ₽`;
}

export function AnalysisPage() {
  const { expenses } = useExpenses()
  const [startDate, setStartDate] = useState(() => getTodayIso());
  const [endDate, setEndDate] = useState(() => getTodayIso());

  const handleSelectRange = (newStart, newEnd) => {
    setStartDate(newStart);
    setEndDate(newEnd);
  };
  const { totalSum, categoryStats, maxCategorySum } = useMemo(() => {
    const filtered = expenses.filter(
      (item) => item.date >= startDate && item.date <= endDate
    );

    const total = filtered.reduce((acc, item) => acc + item.amount, 0);

    const stats = CATEGORY_BARS.map((cat) => {
      const sum = filtered
        .filter((item) => item.category === cat.id)
        .reduce((acc, item) => acc + item.amount, 0);

      return { ...cat, sum };
    });

    const maxSum = Math.max(...stats.map((s) => s.sum), 0);

    return {
      totalSum: total,
      categoryStats: stats,
      maxCategorySum: maxSum,
    };
  }, [expenses, startDate, endDate]);

  const periodLabel =
    startDate === endDate
      ? formatHumanDate(startDate)
      : `${formatHumanDate(startDate)} — ${formatHumanDate(endDate)}`;

  return (
    <S.PageWrapper>
      <Header />

      <S.MainContainer>
        <S.PageTitle>Анализ расходов</S.PageTitle>

        <S.ContentGrid>
          <Calendar
            startDate={startDate}
            endDate={endDate}
            onSelectRange={handleSelectRange}
            expenses={expenses}
          />
          <S.ChartCard>
            <S.SummaryHeader>
              <S.TotalAmount>{formatMoney(totalSum)}</S.TotalAmount>
              <S.PeriodSubtitle>
                Расходы за <span>{periodLabel}</span>
              </S.PeriodSubtitle>
            </S.SummaryHeader>

            <S.BarsContainer>
              {categoryStats.map((cat) => {
                const percent =
                  maxCategorySum > 0
                    ? Math.round((cat.sum / maxCategorySum) * 100)
                    : 0;

                return (
                  <S.BarColumn key={cat.id}>
                    <S.BarValue>{formatMoney(cat.sum)}</S.BarValue>
                    <S.BarFill $percent={percent} $color={cat.color} />
                    <S.BarLabel>{cat.label}</S.BarLabel>
                  </S.BarColumn>
                );
              })}
            </S.BarsContainer>
          </S.ChartCard>
        </S.ContentGrid>
      </S.MainContainer>
    </S.PageWrapper>
  );

}








