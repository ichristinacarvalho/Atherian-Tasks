import { useEffect, useState } from "react";
import styled from "styled-components";
import {
    verificarOuCriarPerfil,
    verificarViradaDia,
    observarStatus,
    ganharRecompensa,
    removerRecompensa,
    catalogoConquistas,
} from "../services/playerService";
import {
    criarMissao,
    observarMissoes,
    atualizarStatusMissao,
    excluirMissao,
} from "../services/missaoService";
import { Topbar } from "../components/Topbar";
import { StatusPanel } from "../components/StatusPanel";
import { ForjaMissoes } from "../components/ForjaMissoes";
import { MuralMissoes } from "../components/MuralMissoes";
import { FichaGuardiao } from "../components/FichaGuardiao";
import { ModalConquistas } from "../components/ModalConquistas";
import { ToastConquista } from "../components/ToastConquista";
import { Footer } from "../components/Footer";

const Container = styled.main`
  max-width: 1100px;
  margin: 0 auto;
  padding: 2rem 1rem;
`;

export function Dashboard({ usuario, onLogout }) {
    const [perfil, setPerfil] = useState(null);
    const [missoes, setMissoes] = useState([]);
    const [fichaAberta, setFichaAberta] = useState(false);
    const [conquistasAbertas, setConquistasAbertas] = useState(false);
    const [toastConquista, setToastConquista] = useState(null);

    useEffect(() => {
        let desinscreverStatus = null;
        let desinscreverMissoes = null;

        async function iniciarJogador() {
            await verificarOuCriarPerfil(usuario);
            await verificarViradaDia(usuario.uid);
            desinscreverStatus = observarStatus(usuario.uid, setPerfil);
            desinscreverMissoes = observarMissoes(usuario.uid, setMissoes);
        }

        iniciarJogador();

        return () => {
            if (desinscreverStatus) desinscreverStatus();
            if (desinscreverMissoes) desinscreverMissoes();
        };
    }, [usuario]);

    async function handleCriarMissao(dados) {
        await criarMissao(usuario.uid, dados);
    }

    async function handleAlternarConclusao(missao) {
        const novoStatus = !missao.concluida;
        await atualizarStatusMissao(missao.id, {
            concluida: novoStatus,
            status: novoStatus ? "concluida" : "pendente",
        });

        if (novoStatus) {
            const novas = await ganharRecompensa(usuario.uid, missao.dificuldade, missao.categoria);
            if (novas?.length > 0) {
                const conquista = catalogoConquistas.find((c) => c.id === novas[0]);
                if (conquista) {
                    setToastConquista(conquista);
                    setTimeout(() => setToastConquista(null), 4000);
                }
            }
        } else {
            await removerRecompensa(usuario.uid, missao.dificuldade, missao.categoria);
        }
    }

    async function handleEmExecucao(missao) {
        await atualizarStatusMissao(missao.id, {
            status: "execucao",
            concluida: false,
        });

        if (missao.concluida) {
            await removerRecompensa(usuario.uid, missao.dificuldade, missao.categoria);
        }
    }

    async function handleExcluir(id) {
        await excluirMissao(id);
    }

    return (
        <>
            <Topbar
                usuario={usuario}
                onAbrirFicha={() => setFichaAberta(true)}
                onAbrirConquistas={() => setConquistasAbertas(true)}
                onLogout={onLogout}
            />

            <Container>
                <StatusPanel perfil={perfil} />
                <ForjaMissoes onCriar={handleCriarMissao} />
                <MuralMissoes
                    missoes={missoes}
                    onAlternarConclusao={handleAlternarConclusao}
                    onEmExecucao={handleEmExecucao}
                    onExcluir={handleExcluir}
                />
            </Container>
            <Footer/>

            <FichaGuardiao
                aberta={fichaAberta}
                onFechar={() => setFichaAberta(false)}
                atributos={perfil?.atributos}
            />

            <ModalConquistas
                aberto={conquistasAbertas}
                onFechar={() => setConquistasAbertas(false)}
                conquistasDesbloqueadas={perfil?.conquistas}
            />

            <ToastConquista
                conquista={toastConquista}
                onFechar={() => setToastConquista(null)}
            />
        </>
    );
}