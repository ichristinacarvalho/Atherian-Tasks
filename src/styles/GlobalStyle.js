import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    background-color: ${({ theme }) => theme.colors.fundoPrincipal};
    color: ${({ theme }) => theme.colors.textoClaro};
    font-family: ${({ theme }) => theme.fonts.padrao};
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
  }

  button, input, select {
    font-family: inherit;
  }
`;