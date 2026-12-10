import styled from 'styled-components';

export const TableCard = styled.section`
  flex: 1;
  background-color: #FFFFFF;
  border-radius: 30px;
  padding: 32px 0;
  box-shadow: 0px 20px 67px -12px rgba(0, 0, 0, 0.13);
  min-height: 618px;
  display: flex;
  flex-direction: column;
`;

export const CardTitle = styled.h2`
  font-size: 24px;
  font-weight: 700;
  color: #000000;
  margin-bottom: 24px;
  padding: 0 32px;
`;

export const TableHeader = styled.div`
  display: grid;
  grid-template-columns: 1.5fr 1.2fr 1fr 1fr 24px;
  gap: 12px;
  padding: 0 32px 6px;
  border-bottom: 0.5px solid #999999;
  font-size: 12px;
  color: #999999;
`;

export const TableBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 16px;
  max-height: 480px;
  overflow-y: auto;
  padding: 0 32px;
`;

export const TableRow = styled.div`
  display: grid;
  grid-template-columns: 1.5fr 1.2fr 1fr 1fr 24px;
  gap: 12px;
  align-items: center;
  padding: 0;
  font-size: 12px;
  color: #000000;
  transition: color 0.15s ease;

  &:hover {
    color: #7334EA;
  }
`;

export const CellText = styled.span`
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const DeleteButton = styled.button`
  background: none;
  border: none;
  color: #999999;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  transition: color 0.2s ease;

  &:hover {
    color: #F25050;
  }
`;

export const EmptyState = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: #999999;
  font-size: 14px;
  padding: 40px 32px;
`;
