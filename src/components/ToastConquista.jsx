import styled from "styled-components";
import { Trophy, X } from "lucide-react";

const ToastBox = styled.div`
  position: fixed;
  top: 1.25rem;
  right: 1.25rem;
  z-index: 1100;
  width: 320px;
  background-color: ${({ theme }) => theme.colors.fundoCards};
  border: 1px solid ${({ theme }) => theme.colors.destaqueCiano};
  box-shadow: ${({ theme }) => theme.shadows.glowCiano};
  border-radius: 10px;
  overflow: hidden;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.65rem 1rem;
  background-color: ${({ theme }) => theme.colors.fundoSecundario};
  color: ${({ theme }) => theme.colors.destaqueCiano};
  font-size: 0.85rem;
  font-weight: 700;

  span {
    display: flex;
    align-items: center;
    gap: 0.4rem;
  }

  button {
    background: transparent;
    border: none;
    color: ${({ theme }) => theme.colors.textoClaro};
    cursor: pointer;
    display: flex;
  }
`;

const Body = styled.div`
  padding: 0.9rem 1rem;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textoClaro};
`;

export function ToastConquista({ conquista, onFechar }) {
    if (!conquista) return null;

    return (
        <ToastBox role="alert">
            <Header>
                <span>
                    <Trophy size={16} /> Nova Conquista!
                </span>
                <button onClick={onFechar} aria-label="Fechar">
                    <X size={16} />
                </button>
            </Header>
            <Body>
                Você desbloqueou: <strong>{conquista.titulo}</strong>
            </Body>
        </ToastBox>
    );
}