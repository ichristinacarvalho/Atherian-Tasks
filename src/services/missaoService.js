import {
    collection,
    addDoc,
    onSnapshot,
    doc,
    updateDoc,
    deleteDoc,
    query,
    where,
} from "firebase/firestore";
import { db } from "./firebase";

export async function criarMissao(uid, { titulo, dificuldade, categoria, frequencia }) {
    return addDoc(collection(db, "missoes"), {
        titulo,
        dificuldade,
        categoria,
        concluida: false,
        status: "pendente",
        criadaEm: new Date(),
        usuarioId: uid,
        frequencia,
        ultimaConclusao: null,
    });
}

export function observarMissoes(uid, callback) {
    const consulta = query(collection(db, "missoes"), where("usuarioId", "==", uid));
    return onSnapshot(consulta, (snapshot) => {
        const lista = snapshot.docs.map((docSnap) => ({
            id: docSnap.id,
            ...docSnap.data(),
        }));
        callback(lista);
    });
}

export async function atualizarStatusMissao(id, dados) {
    const missaoRef = doc(db, "missoes", id);
    await updateDoc(missaoRef, dados);
}

export async function excluirMissao(id) {
    const missaoRef = doc(db, "missoes", id);
    await deleteDoc(missaoRef);
}