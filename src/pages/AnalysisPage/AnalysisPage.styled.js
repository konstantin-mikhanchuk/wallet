import styled from 'styled-components';

export const PageWrapper = styled.div`
  min-height: 100vh;
  background-color: #F4F5F6;
  display: flex;
  flex-direction: column;
`;

export const MainContainer = styled.main`
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  padding: 36px 120px 60px;

  @media (max-width: 1024px) {
    padding: 24px;
  }
`;

export const PageTitle = styled.h1`
  font-size: 32px;
  font-weight: 700;
  color: #000000;
  margin-bottom: 32px;
`;

export const ContentGrid = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 32px;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`;

export const ChartCard = styled.section`
  flex: 1;
  background-color: #FFFFFF;
  border-radius: 30px;
  padding: 32px;
  box-shadow: 0px 20px 67px -12px rgba(0, 0, 0, 0.13);
  height: 540px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  @media (max-width: 1024px) {
    width: 100%;
    height: auto;
    min-height: 460px;
  }
`;

export const SummaryHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const TotalAmount = styled.div`
  font-size: 24px;
  font-weight: 700;
  color: #000000;
`;

export const PeriodSubtitle = styled.p`
  font-size: 12px;
  color: #999999;

  span {
    font-weight: 600;
    color: #999999;
  }
`;

export const BarsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 32px;
  align-items: flex-end;
  height: 395px;
  padding-top: 8px;

  @media (max-width: 768px) {
    gap: 12px;
  }
`;

export const BarColumn = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  height: 100%;
  gap: 12px;
`;

export const BarValue = styled.span`
  font-size: 16px;
  font-weight: 600;
  color: #000000;
  white-space: nowrap;

  @media (max-width: 768px) {
    font-size: 12px;
  }
`;

export const BarFill = styled.div`
  width: 100%;
  max-width: 94px;
  height: ${(props) =>
    props.$percent > 0 ? `${props.$percent}%` : '4px'};
  background-color: ${(props) => props.$color};
  border-radius: 12px;
  transition: height 0.3s ease;
`;

export const BarLabel = styled.span`
  font-size: 12px;
  color: #000000;
  text-align: center;
`;