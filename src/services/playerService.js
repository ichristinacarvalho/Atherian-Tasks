import {
    doc,
    getDoc,
    setDoc,
    onSnapshot,
    updateDoc,
    collection,
    query,
    where,
    getDocs,
} from "firebase/firestore";
import { db } from "./firebase";

export const catalogoConquistas = [
    {
        id: "primeiros_passos",
        titulo: "Primeiros passos",
        descricao: "Alcance o nível 2",
        icone: "🏆",
    },
    {
        id: "forjador_iniciante",
        titulo: "Forjador Iniciante",
        descricao: "Completar 5 missões de Ferreiro",
        icone: "⚒️",
    },
    {
        id: "mente_brilhante",
        titulo: "Mente Brilhante",
        descricao: "Completar 5 missões de Mago",
        icone: "✨",
    },
    {
        id: "equilibrio",
        titulo: "Equilíbrio da Guilda",
        descricao: "Ter pelo menos 1 ponto em todas as 5 classes",
        icone: "🌱",
    },
];

export async function verificarOuCriarPerfil(usuario) {
    const refPlayer = doc(db, "players", usuario.uid);
    const perfilSnap = await getDoc(refPlayer);

    if (!perfilSnap.exists()) {
        await setDoc(refPlayer, {
            nivel: 1,
            xpAtual: 0,
            xpProximo: 100,
            hp: 100,
            atributos: {
                guerreiro: 0,
                mago: 0,
                ladino: 0,
                clerigo: 0,
                ferreiro: 0,
            },
            conquistas: [],
        });
    }
}

// Em vez de mexer no DOM, devolvemos os dados para o estado do React
export function observarStatus(uid, callback) {
    const refStatus = doc(db, "players", uid);
    return onSnapshot(refStatus, (docSnap) => {
        if (docSnap.exists()) {
            callback(docSnap.data());
        }
    });
}

export async function ganharRecompensa(uid, dificuldade, categoria) {
    const refPlayer = doc(db, "players", uid);
    const perfilSnap = await getDoc(refPlayer);
    const dados = perfilSnap.data();

    let xpGanho = 0;
    if (dificuldade === "lendario") xpGanho = 150;
    else if (dificuldade === "raro") xpGanho = 100;
    else if (dificuldade === "comum") xpGanho = 50;

    let novoXp = dados.xpAtual + xpGanho;
    let novoNivel = dados.nivel;
    let novoXpProximo = dados.xpProximo;

    if (novoXp >= novoXpProximo) {
        novoNivel += 1;
        novoXp -= novoXpProximo;
        novoXpProximo = Math.floor(novoXpProximo * 1.5);
    }

    const categoriaFormatada = categoria.toLowerCase();
    let novoHp = dados.hp ?? 100;
    const atributoAtualizado = (dados.atributos?.[categoriaFormatada] || 0) + 1;
    const conquistasAtuais = [...(dados.conquistas || [])];
    const atributosAtualizados = {
        ...dados.atributos,
        [categoriaFormatada]: atributoAtualizado,
    };

    if (categoriaFormatada === "clerigo") {
        novoHp = Math.min(100, novoHp + 15);
    }

    // Guardamos as conquistas novas para o React exibir o Toast depois
    const novasConquistas = [];

    if (novoNivel >= 2 && !conquistasAtuais.includes("primeiros_passos")) {
        conquistasAtuais.push("primeiros_passos");
        novasConquistas.push("primeiros_passos");
    }

    if (atributosAtualizados.ferreiro >= 5 && !conquistasAtuais.includes("forjador_iniciante")) {
        conquistasAtuais.push("forjador_iniciante");
        novasConquistas.push("forjador_iniciante");
    }

    if (atributosAtualizados.mago >= 5 && !conquistasAtuais.includes("mente_brilhante")) {
        conquistasAtuais.push("mente_brilhante");
        novasConquistas.push("mente_brilhante");
    }

    if (
        atributosAtualizados.guerreiro >= 1 &&
        atributosAtualizados.mago >= 1 &&
        atributosAtualizados.ladino >= 1 &&
        atributosAtualizados.clerigo >= 1 &&
        atributosAtualizados.ferreiro >= 1 &&
        !conquistasAtuais.includes("equilibrio")
    ) {
        conquistasAtuais.push("equilibrio");
        novasConquistas.push("equilibrio");
    }

    await updateDoc(refPlayer, {
        xpAtual: novoXp,
        nivel: novoNivel,
        xpProximo: novoXpProximo,
        [`atributos.${categoriaFormatada}`]: atributoAtualizado,
        conquistas: conquistasAtuais,
        hp: novoHp,
    });

    return novasConquistas;
}

export async function receberDano(uid, dano) {
    const refPlayer = doc(db, "players", uid);
    const perfilSnap = await getDoc(refPlayer);
    const dados = perfilSnap.data();

    let novoHp = (dados.hp ?? 100) - dano;
    let novoXp = dados.xpAtual;
    let novoNivel = dados.nivel;

    if (novoHp <= 0) {
        novoNivel = Math.max(1, novoNivel - 1);
        novoXp = 0;
        novoHp = 100;
    }

    await updateDoc(refPlayer, {
        xpAtual: novoXp,
        nivel: novoNivel,
        hp: novoHp,
    });
}

export async function removerRecompensa(uid, dificuldade, categoria) {
    const refPlayer = doc(db, "players", uid);
    const perfilSnap = await getDoc(refPlayer);
    const dados = perfilSnap.data();

    let xpPerdido = 0;
    if (dificuldade === "lendario") xpPerdido = 150;
    else if (dificuldade === "raro") xpPerdido = 100;
    else if (dificuldade === "comum") xpPerdido = 50;

    const novoXp = Math.max(0, dados.xpAtual - xpPerdido);
    const categoriaFormatada = categoria.toLowerCase();
    const atributoAtualizado = Math.max(0, (dados.atributos?.[categoriaFormatada] || 0) - 1);

    await updateDoc(refPlayer, {
        xpAtual: novoXp,
        [`atributos.${categoriaFormatada}`]: atributoAtualizado,
    });
}

export async function verificarViradaDia(uid) {
    const hoje = new Date().toLocaleDateString("pt-BR");
    const refPlayer = doc(db, "players", uid);
    const perfilSnap = await getDoc(refPlayer);
    const dados = perfilSnap.data();

    if (dados.ultimoAcesso === hoje) return;

    if (!dados.ultimoAcesso) {
        await updateDoc(refPlayer, { ultimoAcesso: hoje });
        return;
    }

    const consulta = query(
        collection(db, "missoes"),
        where("usuarioId", "==", uid),
        where("frequencia", "==", "diaria")
    );
    const snapshot = await getDocs(consulta);
    let danoTotal = 0;

    for (const docSnap of snapshot.docs) {
        const missao = docSnap.data();
        if (!missao.concluida) {
            if (missao.dificuldade === "comum") danoTotal += 5;
            else if (missao.dificuldade === "raro") danoTotal += 15;
            else if (missao.dificuldade === "lendario") danoTotal += 25;
        } else {
            await updateDoc(docSnap.ref, { concluida: false, status: "pendente" });
        }
    }

    if (danoTotal > 0) {
        await receberDano(uid, danoTotal);
    }

    await updateDoc(refPlayer, { ultimoAcesso: hoje });
}