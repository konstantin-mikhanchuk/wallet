import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #F4F5F6;
`;

export const AuthHeader = styled.header`
  width: 100%;
  height: 64px;
  background-color: #FFFFFF;
  display: flex;
  align-items: center;
  padding: 0 120px;

  @media (max-width: 768px) {
    padding: 0 16px;
  }
`;

export const LogoImg = styled.img`
  width: 144px;
  height: 19px;
  object-fit: contain;
`;

export const CenterContainer = styled.main`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`;

export const AuthCard = styled.div`
  width: 100%;
  max-width: 379px;
  background-color: #FFFFFF;
  border-radius: 30px;
  padding: 32px;
  box-shadow: 0px 20px 67px -12px rgba(0, 0, 0, 0.13);
`;

export const AuthTitle = styled.h1`
  font-size: 24px;
  font-weight: 700;
  line-height: 29px;
  text-align: center;
  color: #000000;
  margin-bottom: 24px;
`;

export const AuthForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const InputWrapper = styled.div`
  position: relative;
  width: 100%;
`;

export const AuthInput = styled.input`
  width: 100%;
  height: 39px;
  padding: 0 12px;
  border-radius: 6px;
  font-size: 12px;
  color: #000000;
  outline: none;
  transition: all 0.2s ease;
  background-color: ${(props) => {
    if (props.$hasError) return '#FFEBEB';
    if (props.$isFilled) return '#F1EBFD';
    return '#FFFFFF';
  }};
  border: 0.5px solid
    ${(props) => {
      if (props.$hasError) return '#F25050';
      if (props.$isFilled) return '#7334EA';
      return '#999999';
    }};

  &::placeholder {
    color: #999999;
  }

  &:focus {
    border-color: ${(props) => (props.$hasError ? '#F25050' : '#7334EA')};
  }
`;

export const ErrorAsterisk = styled.span`
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #F25050;
  font-size: 14px;
  font-weight: 600;
  pointer-events: none;
`;

export const ErrorText = styled.p`
  font-size: 12px;
  line-height: 16px;
  color: #F25050;
  text-align: center;
  margin-top: 4px;
`;

export const SubmitButton = styled.button`
  width: 100%;
  height: 39px;
  margin-top: 12px;
  background-color: ${(props) => (props.disabled ? '#999999' : '#7334EA')};
  color: #FFFFFF;
  border: none;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  cursor: ${(props) => (props.disabled ? 'not-allowed' : 'pointer')};
  transition: background-color 0.2s ease;

  &:hover {
    background-color: ${(props) => (props.disabled ? '#999999' : '#5e24cc')};
  }
`;

export const FooterText = styled.div`
  margin-top: 24px;
  text-align: center;
  font-size: 12px;
  line-height: 18px;
  color: #999999;
`;

export const FooterLink = styled(Link)`
  display: inline-block;
  color: #999999;
  text-decoration: underline;
  margin-top: 2px;

  &:hover {
    color: #7334EA;
  }
`;