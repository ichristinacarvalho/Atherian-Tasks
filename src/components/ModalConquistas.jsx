import styled from "styled-components";
import { X, Trophy, Lock, Hammer, Sparkles, Sprout } from "lucide-react";
import { catalogoConquistas } from "../services/playerService";

const iconesConquista = {
    primeiros_passos: { Icone: Trophy, cor: "#facc15" },
    forjador_iniciante: { Icone: Hammer, cor: "#ea580c" },
    mente_brilhante: { Icone: Sparkles, cor: "#38bdf8" },
    equilibrio: { Icone: Sprout, cor: "#22c55e" },
};

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.7);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
`;

const ModalBox = styled.div`
  width: 100%;
  max-width: 480px;
  background-color: ${({ theme }) => theme.colors.fundoCards};
  border: 1px solid ${({ theme }) => theme.colors.bordaEscura};
  border-radius: 14px;
  overflow: hidden;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.bordaEscura};

  h3 {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: ${({ theme }) => theme.colors.textoClaro};
    font-size: 1.15rem;
  }
`;

const CloseBtn = styled.button`
  background: transparent;
  border: none;
  color: ${({ theme }) => theme.colors.textoSecundarioClaro};
  cursor: pointer;
  display: flex;

  &:hover {
    color: ${({ theme }) => theme.colors.textoClaro};
  }
`;

const Body = styled.div`
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const Item = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border-radius: 10px;
  border: 1px solid
    ${({ $desbloqueada, theme }) =>
        $desbloqueada ? theme.colors.textoSecundarioClaro : theme.colors.bordaEscura};
  background-color: ${({ $desbloqueada }) =>
        $desbloqueada ? "rgba(255, 255, 255, 0.05)" : "rgba(255, 255, 255, 0.02)"};
  opacity: ${({ $desbloqueada }) => ($desbloqueada ? 1 : 0.45)};
`;

const IconWrap = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
`;

const Info = styled.div`
  strong {
    display: block;
    color: ${({ theme }) => theme.colors.textoClaro};
  }

  span {
    font-size: 0.85rem;
    color: ${({ theme }) => theme.colors.textoSecundarioClaro};
  }
`;

export function ModalConquistas({ aberto, onFechar, conquistasDesbloqueadas = [] }) {
    if (!aberto) return null;

    return (
        <Overlay onClick={onFechar}>
            <ModalBox onClick={(e) => e.stopPropagation()}>
                <Header>
                    <h3>
                        <Trophy size={20} /> Sala de Conquistas
                    </h3>
                    <CloseBtn onClick={onFechar} aria-label="Fechar">
                        <X size={20} />
                    </CloseBtn>
                </Header>

                <Body>
                    {catalogoConquistas.map((conquista) => {
                        const desbloqueada = conquistasDesbloqueadas.includes(conquista.id);
                        const configIcone = iconesConquista[conquista.id];
                        const Icone = configIcone?.Icone || Trophy;

                        return (
                            <Item key={conquista.id} $desbloqueada={desbloqueada}>
                                <IconWrap>
                                    {desbloqueada ? (
                                        <Icone size={24} color={configIcone?.cor || "#E2E8F0"} />
                                    ) : (
                                        <Lock size={20} color="#94A3B8" />
                                    )}
                                </IconWrap>
                                <Info>
                                    <strong>{conquista.titulo}</strong>
                                    <span>{conquista.descricao}</span>
                                </Info>
                            </Item>
                        );
                    })}
                </Body>
            </ModalBox>
        </Overlay>
    );
}