import styled from 'styled-components';
import { NavLink } from 'react-router-dom'

export const HeaderWrapper = styled.header`
  width: 100%;
  height: 64px;
  background-color: #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 120px;

  @media (max-width: 1024px) {
    padding: 0 24px;
  }
`;

export const LogoImg = styled.img`
  width: 144px;
  height: 19px;
  object-fit: contain;
  cursor: pointer;
`;

export const NavMenu = styled.nav`
  display: flex;
  align-items: center;
  gap: 48px;

  @media (max-width: 768px) {
    gap: 20px;
  }
`;

export const NavItem = styled(NavLink)`
  font-size: 14px;
  font-weight: 400;
  color: #000000;
  padding-bottom: 4px;
  border-bottom: 1.5px solid transparent;
  transition: all 0.2s ease;

  &.active {
    color: #7334EA;
    font-weight: 600;
    border-bottom-color: #7334EA;
  }

  &:hover {
    color: #7334EA;
  }
`;

export const LogoutButton = styled.button`
  background: none;
  border: none;
  font-size: 14px;
  font-weight: 600;
  color: #000000;
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: #7334EA;
  }
`;