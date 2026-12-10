import { Header } from '../../components/Header/Header';
import { ExpenseTable } from '../../components/ExpenseTable/ExpenseTable';
import { ExpenseForm } from '../../components/ExpenseForm/ExpenseForm';
import * as S from './MainPage.styled';

export function MainPage() {
  return (
    <S.PageWrapper>
      <Header />

      <S.MainContainer>
        <S.PageTitle>Мои расходы</S.PageTitle>

        <S.ContentGrid>
          <ExpenseTable />
          <ExpenseForm />
        </S.ContentGrid>
      </S.MainContainer>
    </S.PageWrapper>
  );
}