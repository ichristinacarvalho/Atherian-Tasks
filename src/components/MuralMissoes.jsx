import { useState } from "react";
import styled from "styled-components";
import { Check, RotateCcw, Play, Trash2, Repeat, Flag } from "lucide-react";

const Section = styled.section`
  margin-bottom: 3rem;
`;

const BoardTitle = styled.h2`
  text-align: center;
  padding-bottom: 0.75rem;
  margin-bottom: 1.5rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.bordaEscura};
`;

const FiltersRow = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 1.5rem;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;

label {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.85rem;
    color: ${({ theme }) => theme.colors.textoSecundarioClaro};
  }

  select {
    background-color: ${({ theme }) => theme.colors.fundoCards};
    border: 1px solid ${({ theme }) => theme.colors.bordaEscura};
    border-radius: 8px;
    padding: 0.6rem 0.8rem;
    color: ${({ theme }) => theme.colors.textoClaro};
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1rem;
`;

const Card = styled.article`
  background-color: ${({ theme }) => theme.colors.fundoCards};
  border: 1px solid ${({ theme }) => theme.colors.bordaEscura};
border-left: ${({ $emExecucao, theme }) =>
        $emExecucao ? `4px solid ${theme.colors.destaqueRoxo}` : `1px solid ${theme.colors.bordaEscura}`};
  border-radius: 12px;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.75rem;
`;

const CardDate = styled.small`
  color: ${({ theme }) => theme.colors.textoSecundarioClaro};
  font-size: 0.78rem;
`;

const CardTitle = styled.h3`
  font-size: 1.1rem;
  text-decoration: ${({ $concluida }) => ($concluida ? "line-through" : "none")};
  color: ${({ $concluida, theme }) =>
        $concluida ? theme.colors.textoSecundarioClaro : theme.colors.textoClaro};
`;

const Badges = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;

const Badge = styled.span`
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.6rem;
  border-radius: 6px;
  text-transform: capitalize;
  background-color: ${({ $bg }) => $bg};
  color: ${({ $color }) => $color || "#fff"};
`;

const Actions = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-top: 0.5rem;
  flex-wrap: wrap;
`;

const ActionBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.4rem 0.7rem;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  background: transparent;
  color: ${({ $cor }) => $cor};
  border: 1px solid ${({ $cor }) => $cor};
  transition: background-color 0.2s, color 0.2s;

  &:hover {
    background-color: ${({ $cor }) => $cor};
    color: #0A1317;
  }
`;

const coresCategoria = {
    mago: { bg: "#38bdf8", color: "#0A1317" },
    guerreiro: { bg: "#ef4444", color: "#fff" },
    ladino: { bg: "#334155", color: "#fff" },
    clerigo: { bg: "#22c55e", color: "#0A1317" },
    ferreiro: { bg: "#ea580c", color: "#fff" },
};

const coresDificuldade = {
    comum: { bg: "#64748b", color: "#fff" },
    raro: { bg: "#3b82f6", color: "#fff" },
    lendario: { bg: "#facc15", color: "#0A1317" },
};

export function MuralMissoes({ missoes, onAlternarConclusao, onEmExecucao, onExcluir }) {
    const [filtroFrequencia, setFiltroFrequencia] = useState("todas");
    const [filtroStatus, setFiltroStatus] = useState("todos");

    const missoesFiltradas = missoes.filter((missao) => {
        const statusMissao = missao.status || (missao.concluida ? "concluida" : "pendente");
        const passaFrequencia =
            filtroFrequencia === "todas" || (missao.frequencia || "unica") === filtroFrequencia;
        const passaStatus =
            filtroStatus === "todos" ||
            (filtroStatus === "pendentes" && statusMissao === "pendente") ||
            (filtroStatus === "execucao" && statusMissao === "execucao") ||
            (filtroStatus === "concluidos" && statusMissao === "concluida");

        return passaFrequencia && passaStatus;
    });

    return (
        <Section>
            <BoardTitle>Mural de missões</BoardTitle>

            <FiltersRow>
                <FilterGroup>
                    <label htmlFor="filtro-frequencia"><Repeat size={15} />Frequência</label>
                    <select
                        id="filtro-frequencia"
                        value={filtroFrequencia}
                        onChange={(e) => setFiltroFrequencia(e.target.value)}
                    >
                        <option value="todas">Todas as frequências</option>
                        <option value="unica">Únicas</option>
                        <option value="diaria">Diárias</option>
                        <option value="semanal">Semanais</option>
                    </select>
                </FilterGroup>

                <FilterGroup>
                    <label htmlFor="filtro-status"><Flag size={15} />Status</label>
                    <select
                        id="filtro-status"
                        value={filtroStatus}
                        onChange={(e) => setFiltroStatus(e.target.value)}
                    >
                        <option value="todos">Todos os status</option>
                        <option value="pendentes">Pendentes</option>
                        <option value="execucao">Em execução</option>
                        <option value="concluidos">Concluídas</option>
                    </select>
                </FilterGroup>
            </FiltersRow>

            <Grid>
                {missoesFiltradas.map((missao) => {
                    const cat = coresCategoria[missao.categoria?.toLowerCase()] || { bg: "#64748b" };
                    const dif = coresDificuldade[missao.dificuldade?.toLowerCase()] || { bg: "#64748b" };
                    const dataCriacao = missao.criadaEm?.toDate
                        ? missao.criadaEm.toDate().toLocaleDateString("pt-BR")
                        : "";

                    return (
                        <Card key={missao.id} $emExecucao={missao.status === "execucao"}>
                            <div>
                                <CardDate>Criada em: {dataCriacao}</CardDate>
                                <CardTitle $concluida={missao.concluida}>{missao.titulo}</CardTitle>
                            </div>

                            <Badges>
                                <Badge $bg={cat.bg} $color={cat.color}>{missao.categoria}</Badge>
                                <Badge $bg={dif.bg} $color={dif.color}>{missao.dificuldade}</Badge>
                                <Badge $bg="#14353E" $color="#41EAD4">{missao.frequencia || "unica"}</Badge>
                            </Badges>

                            <Actions>
                                <ActionBtn
                                    $cor={missao.concluida ? "#94A3B8" : "#22c55e"}
                                    onClick={() => onAlternarConclusao(missao)}
                                >
                                    {missao.concluida ? <RotateCcw size={14} /> : <Check size={14} />}
                                    {missao.concluida ? "Desmarcar" : "Concluir"}
                                </ActionBtn>

                                <ActionBtn $cor="#A06CD5" onClick={() => onEmExecucao(missao)}>
                                    <Play size={14} />
                                    Em execução
                                </ActionBtn>

                                <ActionBtn $cor="#ef4444" onClick={() => onExcluir(missao.id)}>
                                    <Trash2 size={14} />
                                    Excluir
                                </ActionBtn>
                            </Actions>
                        </Card>
                    );
                })}
            </Grid>
        </Section>
    );
}