import styled from "styled-components";
import { Shield, Trophy, LogOut } from "lucide-react";

const Nav = styled.nav`
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: ${({ theme }) => theme.colors.fundoCards};
  border-bottom: 1px solid ${({ theme }) => theme.colors.bordaEscura};
  padding: 0.75rem 1.25rem;
`;

const Inner = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
`;

const Logo = styled.img`
  height: 36px;
  width: auto;
`;

const RightGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-right: 0.5rem;

  img {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: 2px solid ${({ theme }) => theme.colors.destaqueCiano};
    object-fit: cover;
  }

  span {
    font-size: 0.9rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textoClaro};
  }
`;

const NavButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 0.85rem;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  background: transparent;
  color: ${({ $cor, theme }) => $cor || theme.colors.textoClaro};
  border: 1px solid ${({ $cor, theme }) => $cor || theme.colors.bordaEscura};
  transition: background-color 0.2s, border-color 0.2s, color 0.2s;

  &:hover {
    background-color: ${({ $cor, theme }) => $cor || theme.colors.fundoSecundario};
    border-color: ${({ $cor, theme }) => $cor || theme.colors.textoSecundarioClaro};
    color: ${({ $cor, theme }) => ($cor ? theme.colors.fundoPrincipal : theme.colors.textoClaro)};
  }
`;

export function Topbar({ usuario, onAbrirFicha, onAbrirConquistas, onLogout }) {
  return (
    <Nav>
      <Inner>
        <Logo src="./images/Icon AC.png" alt="Atherian Tasks" />

        <RightGroup>
          <UserInfo>
            {usuario.photoURL && (
              <img src={usuario.photoURL} alt={usuario.displayName} referrerPolicy="no-referrer" />
            )}
            <span>{usuario.displayName}</span>
          </UserInfo>

          <NavButton type="button" onClick={onAbrirFicha}>
            <Shield size={16} />
            Ficha do personagem
          </NavButton>

          <NavButton type="button" onClick={onAbrirConquistas}>
            <Trophy size={16} />
            Conquistas
          </NavButton>

          <NavButton type="button" $cor="#ef4444" onClick={onLogout}>
            <LogOut size={16} />
            Sair
          </NavButton>
        </RightGroup>
      </Inner>
    </Nav>
  );
}