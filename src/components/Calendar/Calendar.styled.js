import styled from 'styled-components';

export const CalendarCard = styled.aside`
  width: 100%;
  max-width: 379px;
  background-color: #FFFFFF;
  border-radius: 30px;
  padding: 32px 0 24px;
  box-shadow: 0px 20px 67px -12px rgba(0, 0, 0, 0.13);
  height: 540px;
  display: flex;
  flex-direction: column;

  @media (max-width: 1024px) {
    max-width: 100%;
  }
`;

export const Title = styled.h2`
  font-size: 24px;
  font-weight: 700;
  color: #000000;
  padding: 0 32px;
  margin-bottom: 24px;
`;

export const WeekDaysRow = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  text-align: center;
  padding: 0 32px 8px;
  border-bottom: 0.5px solid #999999;
  font-size: 12px;
  color: #999999;
`;

export const MonthsScrollArea = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 20px 20px 0 32px;
  display: flex;
  flex-direction: column;
  gap: 24px;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
    margin-top: 12px;
    margin-bottom: 12px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #D9D9D9;
    border-radius: 3px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background-color: #B3B3B3;
  }

  &::-webkit-scrollbar-button {
    display: none;
    width: 0;
    height: 0;
  }
`;

export const MonthBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const MonthTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #000000;
`;

export const DaysGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 6px;
  justify-items: center;
`;

export const DayCell = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  font-size: 12px;
  font-weight: ${(props) => (props.$isSelected ? '600' : '400')};
  cursor: pointer;
  transition: all 0.15s ease;

  background-color: ${(props) =>
    props.$isSelected ? '#F1EBFD' : '#F4F5F6'};
  color: ${(props) => (props.$isSelected ? '#7334EA' : '#000000')};

  &:hover {
    background-color: #F1EBFD;
    color: #7334EA;
  }
`;

export const EmptyCell = styled.div`
  width: 40px;
  height: 40px;
`;