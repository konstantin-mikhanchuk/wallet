import styled from 'styled-components';

export const FormCard = styled.aside`
  width: 100%;
  max-width: 379px;
  background-color: #FFFFFF;
  border-radius: 30px;
  padding: 32px;
  box-shadow: 0px 20px 67px -12px rgba(0, 0, 0, 0.13);
  height: fit-content;

  @media (max-width: 1024px) {
    max-width: 100%;
  }
`;

export const FormTitle = styled.h2`
  font-size: 24px;
  font-weight: 700;
  color: #000000;
  margin-bottom: 24px;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const Label = styled.label`
  font-size: 16px;
  font-weight: 600;
  color: #000000;
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const RequiredStar = styled.span`
  color: #F25050;
  font-weight: 600;
`;

export const Input = styled.input`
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

export const CategoriesList = styled.div`
  display: flex; 
  flex-wrap: wrap;
  gap: 6px;
`;

export const CategoryPill = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 8px 20px;
  border-radius: 30px;
  border: 0.5px solid
    ${(props) => (props.$isSelected ? '#7334EA' : 'transparent')};
  background-color: ${(props) => (props.$isSelected ? '#F1EBFD' : '#F4F5F6')};
  color: ${(props) => (props.$isSelected ? '#7334EA' : '#000000')};
  font-size: 12px;
  font-weight: 400;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: #F1EBFD;
    color: #7334EA;
  }
`;

export const ErrorText = styled.p`
  font-size: 12px;
  color: #F25050;
  text-align: center;
`;

export const SubmitButton = styled.button`
  width: 100%;
  height: 39px;
  margin-top: 4px;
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