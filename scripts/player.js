//Base de dados
import { db } from "./firebase-config.js";
import { doc, getDoc, setDoc, onSnapshot, updateDoc } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";

// CONQUISTAS
const catalogoConquistas = [{
    id: "primeiros_passos",
    titulo: "Primeiros passos",
    descricao: "Alcance o nível 2",
    icone: "🏆"
},
{
    id: "forjador_iniciante",
    titulo: "Forjador Iniciante",
    descricao: "Completar 5 missões de Ferreiro",
    icone: "⚒️"
},
{
    id: "mente_brilhante",
    titulo: "Mente Brilhante",
    descricao: "Completar 5 missões de Mago",
    icone: "✨"
},
{
    id: "equilibrio",
    titulo: "Equilíbrio da Guilda",
    descricao: "Ter pelo menos 1 ponto em todas as 5 classes",
    icone: "🌱"
}];

//Função principal
export async function verificarOuCriarPerfil(usuario) {

    let refPlayer = doc(db, "players", usuario.uid); //referencia do banco de dados

    let perfilSnap = await getDoc(refPlayer); //leitura do db

    if (!perfilSnap.exists()) { //criação do personagem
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
                ferreiro: 0
            },
            conquistas: []
        });
        console.log("Ficha de herói forjada com sucesso no banco de dados!");
    }
}

export function carregarStatus(uid) {

    let refStatus = doc(db, "players", uid); //referencia do banco de dados

    onSnapshot(refStatus, (docSnap) => {
        let dados = docSnap.data();

        document.getElementById("status-nivel").textContent = dados.nivel;
        document.getElementById("status-xp-atual").textContent = dados.xpAtual;
        document.getElementById("status-xp-proximo").textContent = dados.xpProximo;
        document.getElementById("status-hp").textContent = dados.hp;
        document.getElementById("attr-guerreiro").textContent = dados.atributos?.guerreiro || 0;
        document.getElementById("attr-mago").textContent = dados.atributos?.mago || 0;
        document.getElementById("attr-ladino").textContent = dados.atributos?.ladino || 0;
        document.getElementById("attr-clerigo").textContent = dados.atributos?.clerigo || 0;
        document.getElementById("attr-ferreiro").textContent = dados.atributos?.ferreiro || 0;

        renderizarConquistas(dados.conquistas || []);
    });
}

//Função de recompensas
export async function ganharRecompensa(uid, dificuldade, categoria) {

    let refPlayer = doc(db, "players", uid);
    let perfilSnap = await getDoc(refPlayer);
    let dados = perfilSnap.data();

    let xpGanho = 0;

    if (dificuldade === "lendario") {
        xpGanho = 150;
    } else if (dificuldade === "raro") {
        xpGanho = 100;
    } else if (dificuldade === "comum") {
        xpGanho = 50;
    }

    let novoXp = dados.xpAtual + xpGanho;
    let novoNivel = dados.nivel;
    let novoXpProximo = dados.xpProximo;

    console.log(`A dificuldade era ${dificuldade}. Novo XP total será: ${novoXp}`);

    // Verifica se o jogador atingiu ou ultrapassou o XP necessário para subir de nível
    if (novoXp >= novoXpProximo) {
        novoNivel = novoNivel + 1;
        novoXp = novoXp - novoXpProximo;
        novoXpProximo = Math.floor(novoXpProximo * 1.5);
        console.log("🎉 LEVEL UP!");
    }

    let categoriaFormatada = categoria.toLowerCase();
    let novoHp = dados.hp ?? 100;
    let atributoAtualizado = (dados.atributos?.[categoriaFormatada] || 0) + 1;
    let conquistasAtuais = dados.conquistas || [];
    let atributosAtualizados = { ...dados.atributos, [categoriaFormatada]: atributoAtualizado };


    //Verificação do HP
    if (categoriaFormatada === "clerigo") {
        novoHp = Math.min(100, novoHp + 15);
    }

    // Verificação das conquistas
    if (novoNivel >= 2 && !conquistasAtuais.includes("primeiros_passos")) {
        conquistasAtuais.push("primeiros_passos");
        mostrarToastConquista("primeiros_passos");
        console.log("Conquista incluída!");
    }

    if (atributosAtualizados.ferreiro >= 5 && !conquistasAtuais.includes("forjador_iniciante")) {
        conquistasAtuais.push("forjador_iniciante");
        mostrarToastConquista("forjador_iniciante");
        console.log("Conquista incluída!");
    }

    if (atributosAtualizados.mago >= 5 && !conquistasAtuais.includes("mente_brilhante")) {
        conquistasAtuais.push("mente_brilhante");
        mostrarToastConquista("mente_brilhante");
        console.log("Conquista incluída!");
    }

    if (atributosAtualizados.guerreiro >= 1 &&
        atributosAtualizados.mago >= 1 &&
        atributosAtualizados.ladino >= 1 &&
        atributosAtualizados.clerigo >= 1 &&
        atributosAtualizados.ferreiro >= 1 &&
        !conquistasAtuais.includes("equilibrio")
    ) {
        conquistasAtuais.push("equilibrio");
        mostrarToastConquista("equilibrio");
        console.log("Conquista incluída!");
    }

    await updateDoc(refPlayer, {
        xpAtual: novoXp,
        nivel: novoNivel,
        xpProximo: novoXpProximo,
        [`atributos.${categoriaFormatada}`]: atributoAtualizado,
        conquistas: conquistasAtuais,
        hp: novoHp
    });
}

// Função de dano
export async function receberDano(uid, dano) {

    let refPlayer = doc(db, "players", uid);
    let perfilSnap = await getDoc(refPlayer);
    let dados = perfilSnap.data();

    let novoHp = dados.hp ?? 100;
    let novoXp = dados.xpAtual;
    let novoNivel = dados.nivel;

    novoHp = novoHp - dano;
    if (novoHp <= 0) {
        novoNivel = Math.max(1, novoNivel - 1);
        novoXp = 0;
        novoHp = 100;
        console.log("O personagem caiu em batalha!")
    }
    
        await updateDoc(refPlayer, {
        xpAtual: novoXp,
        nivel: novoNivel,
        hp: novoHp
    });
}

// Função para controle de XP infinito
export async function removerRecompensa(uid, dificuldade, categoria) {

    let refPlayer = doc(db, "players", uid);

    let perfilSnap = await getDoc(refPlayer);
    let dados = perfilSnap.data();

    let xpPerdido = 0;

    if (dificuldade === "lendario") {
        xpPerdido = 150;
    } else if (dificuldade === "raro") {
        xpPerdido = 100;
    } else if (dificuldade === "comum") {
        xpPerdido = 50;
    }

    let novoXp = dados.xpAtual - xpPerdido;
    if (novoXp < 0) {
        novoXp = 0;
    }
    let categoriaFormatada = categoria.toLowerCase();
    let atributoAtualizado = (dados.atributos?.[categoriaFormatada] || 0) - 1;

    if (atributoAtualizado < 0) {
        atributoAtualizado = 0;
    }

    await updateDoc(refPlayer, {
        xpAtual: novoXp,
        [`atributos.${categoriaFormatada}`]: atributoAtualizado
    });
}

//RENDERIZAR CONQUISTAS
function renderizarConquistas(conquistasDoJogador) {
    const listaConquistas = document.getElementById("lista-conquistas");
    listaConquistas.innerHTML = "";

    catalogoConquistas.forEach((conquista) => {
        let desbloqueada = conquistasDoJogador.includes(conquista.id);

        listaConquistas.innerHTML += `
        <div class="d-flex align-items-center gap-3 p-3 mb-2 rounded border ${desbloqueada ? 'conquista-desbloqueada' : 'conquista-bloqueada'}">
                <span class="fs-2">${conquista.icone}</span>
                <div>
                    <strong class="d-block">${conquista.titulo}</strong>
                    <span class="small text-secondary">${conquista.descricao}</span>
                </div>
            </div>`
    });
}
// MOSTRAR TOAST DE CONQUISTA
function mostrarToastConquista(idConquista) {
    // Encontrar os dados da conquista no catálogo
    const conquista = catalogoConquistas.find((item) => item.id === idConquista);
    if (!conquista) return;

    // Preencher o texto do Toast
    const textoToast = document.getElementById("toast-conquista-texto");
    textoToast.innerHTML = `Você desbloqueou: <strong>${conquista.icone} ${conquista.titulo}</strong>`;

    // Abrir o Toast pelo Bootstrap
    const elementoToast = document.getElementById("toastConquista");
    const toastBootstrap = new bootstrap.Toast(elementoToast);
    toastBootstrap.show();
}