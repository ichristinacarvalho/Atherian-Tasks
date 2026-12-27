import styled from "styled-components";
import { X, Shield, Swords, Sparkles, Target, Heart, Hammer } from "lucide-react";

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.65);
  z-index: 1000;
  display: flex;
  justify-content: flex-end;
`;

const Drawer = styled.aside`
  width: 100%;
  max-width: 380px;
  height: 100%;
  background-color: ${({ theme }) => theme.colors.fundoCards};
  border-left: 1px solid ${({ theme }) => theme.colors.bordaEscura};
  display: flex;
  flex-direction: column;
  overflow-y: auto;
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
  padding: 0.25rem;
  display: flex;

  &:hover {
    color: ${({ theme }) => theme.colors.textoClaro};
  }
`;

const Body = styled.div`
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`;

const Intro = styled.p`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textoSecundarioClaro};
  margin-bottom: 0.5rem;
  line-height: 1.4;
`;

const AttrCard = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  border-radius: 10px;
  background-color: rgba(255, 255, 255, 0.03);
  border: 1px solid ${({ theme }) => theme.colors.bordaEscura};
`;

const AttrInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const AttrTitle = styled.div`
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textoClaro};
`;

const AttrSub = styled.div`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.textoSecundarioClaro};
`;

const AttrValue = styled.span`
  font-size: 1.65rem;
  font-weight: 800;
  color: ${({ $cor }) => $cor};
`;

const listaAtributos = [
    { key: "guerreiro", nome: "Guerreiro", sub: "Força & Treinos", cor: "#ef4444", Icone: Swords },
    { key: "mago", nome: "Mago", sub: "Inteligência & Estudos", cor: "#38bdf8", Icone: Sparkles },
    { key: "ladino", nome: "Ladino", sub: "Destreza & Tarefas de Casa", cor: "#E2E8F0", Icone: Target },
    { key: "clerigo", nome: "Clérigo", sub: "Sabedoria & Autocuidado", cor: "#22c55e", Icone: Heart },
    { key: "ferreiro", nome: "Ferreiro", sub: "Forja & Tarefas do trabalho", cor: "#ea580c", Icone: Hammer },
];

export function FichaGuardiao({ aberta, onFechar, atributos = {} }) {
    if (!aberta) return null;

    return (
        <Overlay onClick={onFechar}>
            <Drawer onClick={(e) => e.stopPropagation()}>
                <Header>
                    <h3>
                        <Shield size={20} /> Ficha do Guardião
                    </h3>
                    <CloseBtn onClick={onFechar} aria-label="Fechar">
                        <X size={20} />
                    </CloseBtn>
                </Header>

                <Body>
                    <Intro>
                        Seus atributos evoluem automaticamente conforme você conclui missões de cada categoria.
                    </Intro>

                    {listaAtributos.map(({ key, nome, sub, cor, Icone }) => (
                        <AttrCard key={key}>
                            <AttrInfo>
                                <Icone size={20} color={cor} />
                                <div>
                                    <AttrTitle>{nome}</AttrTitle>
                                    <AttrSub>{sub}</AttrSub>
                                </div>
                            </AttrInfo>
                            <AttrValue $cor={cor}>{atributos[key] || 0}</AttrValue>
                        </AttrCard>
                    ))}
                </Body>
            </Drawer>
        </Overlay>
    );
}