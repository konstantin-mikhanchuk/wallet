import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import * as S from "./AuthPage.styled";

export function LoginPage() {
  const [loginInput, setLoginInput] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLoginChange = (e) => {
    setLoginInput(e.target.value);
    if (error) setError(false);
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    if (error) setError(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!loginInput.trim() || !password.trim()) {
      setError(true);
      return;
    }

    try {
      login({ login: loginInput.trim(), password });
      navigate("/");
    } catch {
      setError(true);
    }
  };

  return (
    <S.PageWrapper>
      <S.AuthHeader>
        <S.LogoImg src="/logo.png" alt="Skypro.Wallet" />
      </S.AuthHeader>
      <S.CenterContainer>
        <S.AuthCard>
          <S.AuthTitle>Вход</S.AuthTitle>
          <S.AuthForm onSubmit={handleSubmit}>
            <S.InputWrapper>
              <S.AuthInput
                type="text"
                placeholder="Эл. почта"
                value={loginInput}
                onChange={handleLoginChange}
                $isFilled={loginInput.trim().length > 0}
                $hasError={error}
              />
              {error && <S.ErrorAsterisk>*</S.ErrorAsterisk>}
            </S.InputWrapper>
            <S.InputWrapper>
              <S.AuthInput
              type="password"
              placeholder="Пароль"
              value={password}
              onChange={handlePasswordChange}
              $isFilled={password.trim().length > 0}
              $hasError={error}
            />
            {error && <S.ErrorAsterisk>*</S.ErrorAsterisk>}
            </S.InputWrapper>
            {error && (
              <S.ErrorText>
                Упс! Введенные вами данные некорректны.
                <br />
                Введите данные корректно и повторите попытку.
              </S.ErrorText>
            )}
            <S.SubmitButton type="submit" disabled={error}>Войти</S.SubmitButton>
          </S.AuthForm>
          <S.FooterText>
            <p>Нужно зарегистрироваться?</p>
            <S.FooterLink to="/register">Регистрируйтесь здесь</S.FooterLink>
          </S.FooterText>
        </S.AuthCard>
      </S.CenterContainer>
    </S.PageWrapper>
  );
}
