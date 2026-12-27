import styled from "styled-components";

const FooterWrapper = styled.footer`
  position: relative;
  z-index: 1;
  border-top: 1px solid ${({ theme }) => theme.colors.bordaEscura};
  background-color: ${({ theme }) => theme.colors.fundoCards};
  padding: 2rem 1rem;
  margin-top: 3rem;
  text-align: center;

  @media (min-width: 768px) {
    padding: 2.5rem 2rem;
    margin-top: 4rem;
  }

  @media (min-width: 1024px) {
    padding: 3rem 1rem;
    margin-top: 5rem;
  }
`;

const Title = styled.p`
  color: ${({ theme }) => theme.colors.destaqueCiano};
  font-weight: 700;
  letter-spacing: 0.5px;
  font-size: 1rem;
  margin-bottom: 0.4rem;

  @media (min-width: 768px) {
    font-size: 1.1rem;
  }
`;

const Phrase = styled.p`
  color: ${({ theme }) => theme.colors.textoSecundarioClaro};
  font-size: 0.875rem;
  margin-bottom: 0.5rem;

  @media (min-width: 768px) {
    font-size: 0.95rem;
  }
`;

const Copyright = styled.p`
  color: ${({ theme }) => theme.colors.textoMutadoEscuro};
  font-size: 0.75rem;
  margin-bottom: 0;

  @media (min-width: 768px) {
    font-size: 0.8rem;
  }
`;

export function Footer() {
    return (
        <FooterWrapper>
            <Title>Atherian Tasks</Title>
            <Phrase>A jornada é longa, mas a recompensa vale a pena. Continue jogando.</Phrase>
            <Copyright>© 2026 Atherian Tasks</Copyright>
        </FooterWrapper>
    );
}