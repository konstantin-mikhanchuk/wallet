import { useState } from "react";
import { useExpenses } from "../../context/ExpensesContext";
import { CATEGORIES } from "../Icons/CategoryIcons";
import * as S from "./ExpenseForm.styled";

function parseRussianDate(dateStr) {
  const regex = /^(\d{2})\.(\d{2})\.(\d{4})$/;
  const match = dateStr.trim().match(regex);
  if (!match) return null;

  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);

  if (month < 1 || month > 12 || day < 1 || day > 31) return null;

  const dateObj = new Date(year, month - 1, day);
  if (
    dateObj.getFullYear() !== year ||
    dateObj.getMonth() !== month - 1 ||
    dateObj.getDate() !== day
  ) {
    return null;
  }

  const mStr = String(month).padStart(2, '0');
  const dStr = String(day).padStart(2, '0');
  return `${year}-${mStr}-${dStr}`;
}

export function ExpenseForm() {
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [amount, setAmount] = useState("");
  const [errors, setErrors] = useState({
    description: false,
    category: false,
    date: false,
    amount: false,
  });

  const { addExpense } = useExpenses();

  const hasAnyError = Object.values(errors).some(Boolean);

  const clearFieldError = (fieldName) => {
    if (errors[fieldName]) {
      setErrors((prev) => ({ ...prev, [fieldName]: false }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const parsedIsoDate = parseRussianDate(date);
    const cleanAmount = String(amount).replace(',', '.').trim();
    const numericAmount = Number(cleanAmount);

    const newErrors = {
      description: !description.trim(),
      category: !category,
      date: !parsedIsoDate,
      amount:
        !String(amount).trim() ||
        Number.isNaN(numericAmount) ||
        numericAmount <= 0,
    };

    if (Object.values(newErrors).some(Boolean)) {
      setErrors(newErrors);
      return;
    }

    addExpense({
      description: description.trim(),
      category,
      date: parsedIsoDate,
      amount: numericAmount,
    });

    setDescription("");
    setCategory("");
    setDate("");
    setAmount("");
    setErrors({
      description: false,
      category: false,
      date: false,
      amount: false,
    });
  };

  return (
    <S.FormCard>
      <S.FormTitle>Новый расход</S.FormTitle>

      <S.Form onSubmit={handleSubmit}>
        <S.FieldGroup>
          <S.Label htmlFor="expense-desc">Описание
            {errors.description && (
              <S.RequiredStar>*</S.RequiredStar>
            )}
          </S.Label>
          <S.Input
            id="expense-desc"
            type="text"
            placeholder="Введите описание"
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              clearFieldError('description');
            }}
            $isFilled={description.trim().length > 0}
            $hasError={errors.description} 
          />
        </S.FieldGroup>
        <S.FieldGroup>
          <S.Label>Категория
            {errors.category && <S.RequiredStar>*</S.RequiredStar>}
          </S.Label>
          <S.CategoriesList>
            {CATEGORIES.map(({ id, label, Icon }) => (
              <S.CategoryPill
                key={id}
                type="button"
                $isSelected={category === id}
                onClick={() => {
                  setCategory(id);
                  clearFieldError('category');
                }}
              >
                <Icon />
                <span>{label}</span>
              </S.CategoryPill>
            ))}
          </S.CategoriesList>
        </S.FieldGroup>
        <S.FieldGroup>
          <S.Label htmlFor="expense-date">Дата
            {errors.date && <S.RequiredStar>*</S.RequiredStar>}
          </S.Label>
          <S.Input
            id="expense-date"
            type="text"
            placeholder="Введите дату"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              clearFieldError('date');
            }}
            $isFilled={date.trim().length > 0}
            $hasError={errors.date}
          />
        </S.FieldGroup>
        <S.FieldGroup>
          <S.Label htmlFor="expense-amount">Сумма
            {errors.amount && <S.RequiredStar>*</S.RequiredStar>}
          </S.Label>
          <S.Input
            id="expense-amount"
            type="text"
            placeholder="Введите сумму"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              clearFieldError('amount');
            }}
            $isFilled={String(amount).trim().length > 0}
            $hasError={errors.amount}
          />
        </S.FieldGroup>

        <S.SubmitButton type="submit" disabled={hasAnyError}>
          Добавить новый расход
        </S.SubmitButton>
      </S.Form>
    </S.FormCard>
  );
}
