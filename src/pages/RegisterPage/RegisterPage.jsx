import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import * as S from "../LoginPage/AuthPage.styled";

export function RegisterPage() {
  const [name, setName] = useState("");
  const [loginInput, setLoginInput] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleNameChange = (e) => {
    setName(e.target.value);
    if (error) setError("");
  };

  const handleLoginChange = (e) => {
    setLoginInput(e.target.value);
    if (error) setError("");
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    if (error) setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!name.trim() || !loginInput.trim() || !password.trim()) {
      setError(
        "Упс! Введенные вами данные некорректны.\n" +
          "Введите данные корректно и повторите попытку.",
      );
      return;
    }

    try {
      register({
        name: name.trim(),
        login: loginInput.trim(),
        password,
      });
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  const hasError = Boolean(error);

  return (
    <S.PageWrapper>
      <S.AuthHeader>
        <S.LogoImg src="/logo.png" alt="Skypro.Wallet" />
      </S.AuthHeader>

      <S.CenterContainer>
        <S.AuthCard>
          <S.AuthTitle>Регистрация</S.AuthTitle>

          <S.AuthForm onSubmit={handleSubmit}>
            <S.InputWrapper>
              <S.AuthInput
                type="text"
                placeholder="Имя"
                value={name}
                onChange={handleNameChange}
                $isFilled={name.trim().length > 0}
                $hasError={hasError}
              />
              {hasError && <S.ErrorAsterisk>*</S.ErrorAsterisk>}
            </S.InputWrapper>
            <S.InputWrapper>
              <S.AuthInput
                type="text"
                placeholder="Эл. почта"
                value={loginInput}
                onChange={handleLoginChange}
                $isFilled={loginInput.trim().length > 0}
                $hasError={hasError}
              />
              {hasError && <S.ErrorAsterisk>*</S.ErrorAsterisk>}
            </S.InputWrapper>
            <S.InputWrapper>
              <S.AuthInput
                type="password"
                placeholder="Пароль"
                value={password}
                onChange={handlePasswordChange}
                $isFilled={password.trim().length > 0}
                $hasError={hasError}
              />
              {hasError && <S.ErrorAsterisk>*</S.ErrorAsterisk>}
            </S.InputWrapper>
            {hasError && (
              <S.ErrorText style={{ whiteSpace: "pre-line" }}>
                {error}
              </S.ErrorText>
            )}
            <S.SubmitButton type="submit" disabled={hasError}>
              Зарегистрироваться
            </S.SubmitButton>
          </S.AuthForm>

          <S.FooterText>
            <p>Уже есть аккаунт?</p>
            <S.FooterLink to="/login">Войдите здесь</S.FooterLink>
          </S.FooterText>
        </S.AuthCard>
      </S.CenterContainer>
    </S.PageWrapper>
  );
}
