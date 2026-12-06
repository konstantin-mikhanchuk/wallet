import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import * as S from './Header.styled';

export function Header() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <S.HeaderWrapper>
      <S.LogoImg
        src="/logo.png"
        alt="Skypro.Wallet"
        onClick={() => navigate('/')}
      />
      <S.NavMenu>
        <S.NavItem to="/" end>
          Мои расходы
        </S.NavItem>
        <S.NavItem to="/analysis">Анализ расходов</S.NavItem>
      </S.NavMenu>

      <S.LogoutButton type="button" onClick={handleLogout}>
        Выйти
      </S.LogoutButton>
    </S.HeaderWrapper>
  );

}