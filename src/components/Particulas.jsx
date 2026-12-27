import styled, { keyframes } from "styled-components";

const flutuar = keyframes`
  from { transform: translate(0, 0); }
  to { transform: translate(100px, -50px); }
`;

const flutuarEsquerda = keyframes`
  from { transform: translate(0, 0); }
  to { transform: translate(-100px, -50px); }
`;

const flutuarBaixo = keyframes`
  from { transform: translate(0, 0); }
  to { transform: translate(120px, 80px); }
`;

const flutuarCimaEsquerda = keyframes`
  from { transform: translate(0, 0); }
  to { transform: translate(-70px, -80px); }
`;

const animacoes = {
    flutuar,
    flutuarEsquerda,
    flutuarBaixo,
    flutuarCimaEsquerda,
};

const Container = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
`;

const Bolinha = styled.span`
  position: absolute;
  border-radius: 50%;
  width: ${({ $tamanho }) => $tamanho};
  height: ${({ $tamanho }) => $tamanho};
  background: ${({ $cor }) => $cor};
  box-shadow: ${({ $sombra }) => $sombra};
  top: ${({ $top }) => $top};
  left: ${({ $left }) => $left};
  animation: ${({ $animacao }) => animacoes[$animacao]} ${({ $duracao }) => $duracao} infinite alternate;
`;

const configParticulas = [
    { cor: "#41EAD4", sombra: "0 0 8px rgba(65, 234, 212, 0.5)", tamanho: "8px", top: "30%", left: "20%", duracao: "5s", animacao: "flutuar" },
    { cor: "#A06CD5", sombra: "0 0 10px rgba(160, 108, 213, 0.6)", tamanho: "5px", top: "60%", left: "30%", duracao: "8s", animacao: "flutuarEsquerda" },
    { cor: "#FFFFFF", sombra: "0 0 12px rgba(255, 255, 255, 0.8)", tamanho: "10px", top: "40%", left: "70%", duracao: "12s", animacao: "flutuarBaixo" },
    { cor: "#80FFDB", sombra: "0 0 8px rgba(65, 234, 212, 0.5)", tamanho: "4px", top: "80%", left: "50%", duracao: "6s", animacao: "flutuarCimaEsquerda" },
    { cor: "#6E44FF", sombra: "0 0 12px rgba(110, 68, 255, 0.6)", tamanho: "7px", top: "20%", left: "10%", duracao: "17s", animacao: "flutuar" },
    { cor: "#41EAD4", sombra: "0 0 8px rgba(65, 234, 212, 0.5)", tamanho: "3px", top: "50%", left: "60%", duracao: "5s", animacao: "flutuarEsquerda" },
    { cor: "#A06CD5", sombra: "0 0 12px rgba(160, 108, 213, 0.6)", tamanho: "9px", top: "80%", left: "40%", duracao: "8s", animacao: "flutuarBaixo" },
    { cor: "#E2E8F0", sombra: "0 0 8px rgba(65, 234, 212, 0.5)", tamanho: "3px", top: "90%", left: "70%", duracao: "6s", animacao: "flutuarCimaEsquerda" },
    { cor: "#80FFDB", sombra: "0 0 8px rgba(65, 234, 212, 0.5)", tamanho: "4px", top: "10%", left: "80%", duracao: "6s", animacao: "flutuarCimaEsquerda" },
    { cor: "#6E44FF", sombra: "0 0 8px rgba(65, 234, 212, 0.5)", tamanho: "7px", top: "30%", left: "30%", duracao: "17s", animacao: "flutuar" },
    { cor: "#41EAD4", sombra: "0 0 8px rgba(65, 234, 212, 0.5)", tamanho: "6px", top: "15%", left: "55%", duracao: "9s", animacao: "flutuarEsquerda" },
    { cor: "#A06CD5", sombra: "0 0 10px rgba(160, 108, 213, 0.6)", tamanho: "5px", top: "65%", left: "85%", duracao: "11s", animacao: "flutuar" },
];

export function Particulas() {
    return (
        <Container aria-hidden="true">
            {configParticulas.map((p, index) => (
                <Bolinha
                    key={index}
                    $cor={p.cor}
                    $sombra={p.sombra}
                    $tamanho={p.tamanho}
                    $top={p.top}
                    $left={p.left}
                    $duracao={p.duracao}
                    $animacao={p.animacao}
                />
            ))}
        </Container>
    );
}