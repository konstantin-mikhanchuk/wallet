import { useExpenses } from '../../context/ExpensesContext';
import { TrashIcon } from '../Icons/CategoryIcons';
import * as S from './ExpenseTable.styled';

function formatDate(isoDate) {
    if(!isoDate) return "";
    const [year, month, day] = isoDate.split("-");
    return `${day}.${month}.${year}`;
}

function formatAmount(num) {
  return `${Number(num).toLocaleString('ru-RU')} ₽`;
}

export function ExpenseTable() {
  const { expenses, removeExpense } = useExpenses();

  return (
    <S.TableCard>
      <S.CardTitle>Таблица расходов</S.CardTitle>

      <S.TableHeader>
        <span>Описание</span>
        <span>Категория</span>
        <span>Дата</span>
        <span>Сумма</span>
        <span />
      </S.TableHeader>
      {expenses.length === 0 ? (
        <S.EmptyState>
          Пока нет ни одного расхода. Добавьте первую трату в форме справа!
        </S.EmptyState>
      ) : (
        <S.TableBody>
          {expenses.map((item) => (
            <S.TableRow key={item.id}>
              <S.CellText title={item.description}>
                {item.description}
              </S.CellText>
              <S.CellText>{item.category}</S.CellText>
              <S.CellText>{formatDate(item.date)}</S.CellText>
              <S.CellText>{formatAmount(item.amount)}</S.CellText>

              <S.DeleteButton
                type="button"
                title="Удалить расход"
                onClick={() => removeExpense(item.id)}
              >
                <TrashIcon />
              </S.DeleteButton>
            </S.TableRow>
          ))}
        </S.TableBody>
      )}
    </S.TableCard>
  );
}