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