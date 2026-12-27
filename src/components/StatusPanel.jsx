import styled from "styled-components";

const Panel = styled.section`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  text-align: center;
  padding: 1.25rem;
  margin: 1.5rem 0 2.5rem;
  background-color: ${({ theme }) => theme.colors.fundoCards};
  border: 1px solid ${({ theme }) => theme.colors.bordaEscura};
  border-radius: 12px;
`;

const StatBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  &:nth-child(2) {
    border-left: 1px solid ${({ theme }) => theme.colors.bordaEscura};
    border-right: 1px solid ${({ theme }) => theme.colors.bordaEscura};
  }
`;

const Label = styled.span`
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: ${({ theme }) => theme.colors.textoSecundarioClaro};
  margin-bottom: 0.25rem;
`;

const Value = styled.div`
  font-size: 1.85rem;
  font-weight: 800;
  color: ${({ $cor, theme }) => $cor || theme.colors.textoClaro};
`;

const XpMax = styled.span`
  font-size: 1.15rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textoSecundarioClaro};
`;

export function StatusPanel({ perfil }) {
    if (!perfil) return null;

    return (
        <Panel>
            <StatBox>
                <Label>Nível</Label>
                <Value $cor="#41EAD4">{perfil.nivel}</Value>
            </StatBox>

            <StatBox>
                <Label>Experiência</Label>
                <Value>
                    {perfil.xpAtual} <XpMax>/ {perfil.xpProximo}</XpMax>
                </Value>
            </StatBox>

            <StatBox>
                <Label>Vitalidade</Label>
                <Value $cor="#ef4444">{perfil.hp ?? 100}</Value>
            </StatBox>
        </Panel>
    );
}