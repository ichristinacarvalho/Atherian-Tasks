import styled from "styled-components";
import { Compass, Sparkles, Shield, Award } from "lucide-react";
import { Particulas } from "../components/Particulas";
import { Footer } from "../components/Footer";

const Wrapper = styled.div`
  position: relative;
  min-height: 100vh;
  overflow: hidden;
`;

const TopbarNav = styled.nav`
  position: relative;
  z-index: 2;
  background-color: ${({ theme }) => theme.colors.fundoCards};
  border-bottom: 1px solid ${({ theme }) => theme.colors.bordaEscura};
  padding: 0.75rem 1.25rem;
`;

const TopbarInner = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.img`
  height: 36px;
  width: auto;
`;

const LoginBtn = styled.button`
  padding: 0.45rem 1rem;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  background: transparent;
  color: ${({ theme }) => theme.colors.destaqueCiano};
  border: 1px solid ${({ theme }) => theme.colors.destaqueCiano};
  transition: background-color 0.2s, color 0.2s;

  &:hover {
    background-color: ${({ theme }) => theme.colors.destaqueCiano};
    color: ${({ theme }) => theme.colors.fundoPrincipal};
  }
`;

const Hero = styled.header`
  position: relative;
  z-index: 1;
  text-align: center;
  padding: 2.5rem 1.5rem 1.5rem;

  @media (min-width: 768px) {
    padding: 3.5rem 2rem 2rem;
  }

  @media (min-width: 1024px) {
    padding: 4rem 3rem 2rem;
  }
`;

const HeroTitle = styled.h1`
  font-size: 2.25rem;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 0.75rem;
  background: linear-gradient(135deg, #ffffff 30%, ${({ theme }) => theme.colors.destaqueCiano} 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  display: inline-block;

  @media (min-width: 768px) {
    font-size: 3.5rem;
  }

  @media (min-width: 1024px) {
    font-size: 4.5rem;
  }
`;

const HeroSubtitle = styled.p`
  font-weight: 400;
  font-size: 1rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.textoClaro};

  @media (min-width: 768px) {
    font-size: 1.125rem;
  }

  @media (min-width: 1024px) {
    font-size: 1.25rem;
  }
`;

const CtaButton = styled.button`
  margin-top: 1.5rem;
  padding: 0.85rem 2.2rem;
  font-size: 1.1rem;
  font-weight: 700;
  color: #091518;
  background-color: ${({ theme }) => theme.colors.destaqueCiano};
  border: none;
  border-radius: 8px;
  box-shadow: ${({ theme }) => theme.shadows.glowCiano};
  cursor: pointer;
  transition: transform 0.25s ease, box-shadow 0.25s ease, filter 0.25s ease;

  &:hover {
    transform: translateY(-3px) scale(1.02);
    box-shadow: 0 0 20px rgba(65, 234, 212, 0.85);
    filter: brightness(1.08);
  }

  &:active {
    transform: translateY(0);
  }
`;

const Section = styled.section`
  position: relative;
  z-index: 1;
  max-width: 1140px;
  margin: 3.5rem auto;
  padding: 0 1.25rem;
`;

const SectionTitle = styled.h2`
  text-align: center;
  color: ${({ theme }) => theme.colors.textoClaro};
  font-size: 1.85rem;
  font-weight: 700;
  margin-bottom: 1rem;
`;

const SectionIntro = styled.p`
  max-width: 750px;
  margin: 0 auto 2.5rem;
  text-align: center;
  color: ${({ theme }) => theme.colors.textoSecundarioClaro};
  line-height: 1.6;
`;

const Grid4 = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.25rem;
  margin-top: 2rem;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const Grid3 = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

const FeatureCard = styled.article`
  background-color: rgba(13, 31, 36, 0.7);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid ${({ theme }) => theme.colors.bordaEscura};
  border-radius: 12px;
  padding: 1.5rem;
  transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    border-color: ${({ theme }) => theme.colors.destaqueCiano};
    box-shadow: ${({ theme }) => theme.shadows.glowCiano};
  }
`;

const CardIcon = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 0.85rem;
  color: ${({ theme }) => theme.colors.destaqueCiano};
`;

const CardTitle = styled.h3`
  color: ${({ theme }) => theme.colors.destaqueCiano};
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
  text-align: center;
  text-shadow: 0 0 10px rgba(13, 202, 240, 0.3);
`;

const CardStat = styled.div`
  font-size: 2.1rem;
  font-weight: 800;
  text-align: center;
  color: ${({ theme }) => theme.colors.destaqueCiano};
  text-shadow: 0 0 10px rgba(13, 202, 240, 0.3);
  margin-bottom: 0.5rem;
`;

const CardSubTitle = styled.h3`
  font-size: 1.15rem;
  font-weight: 600;
  text-align: center;
  color: ${({ theme }) => theme.colors.textoClaro};
  margin-bottom: 0.75rem;
`;

const CardText = styled.p`
  color: ${({ theme }) => theme.colors.textoClaro};
  line-height: 1.6;
  font-size: 0.95rem;
  text-align: left;
`;

export function LandingPage({ onLogin }) {
    return (
        <Wrapper>
            <Particulas />

            <TopbarNav>
                <TopbarInner>
                    <Logo src="./images/Icon AC.png" alt="Atherian Tasks" />
                    <LoginBtn type="button" onClick={onLogin}>
                        Entrar com Google
                    </LoginBtn>
                </TopbarInner>
            </TopbarNav>

            <Hero>
                <HeroTitle>Atherian Tasks</HeroTitle>
                <HeroSubtitle>Suba de nível na vida real, uma tarefa por vez.</HeroSubtitle>
                <CtaButton type="button" onClick={onLogin}>
                    Iniciar Jornada
                </CtaButton>
            </Hero>

            <Section>
                <SectionTitle>Como funciona a Guilda:</SectionTitle>

                <Grid4>
                    <FeatureCard>
                        <CardIcon><Compass size={32} /></CardIcon>
                        <CardTitle>Missões Épicas</CardTitle>
                        <CardText>
                            Transforme tarefas comuns em missões épicas. Defina a dificuldade entre{" "}
                            <strong>Comum, Raro ou Lendário</strong> e organize sua rotina no Balcão da Guilda.
                        </CardText>
                    </FeatureCard>

                    <FeatureCard>
                        <CardIcon><Sparkles size={32} /></CardIcon>
                        <CardTitle>Evolução e Vitalidade</CardTitle>
                        <CardText>
                            Cada missão concluída garante <strong>pontos de experiência (XP)</strong>, mas perder
                            suas missões acarreta em perda de vitalidade. Acompanhe seu progresso e alcance novos
                            níveis conforme mantém a constância.
                        </CardText>
                    </FeatureCard>

                    <FeatureCard>
                        <CardIcon><Shield size={32} /></CardIcon>
                        <CardTitle>Classes e Atributos</CardTitle>
                        <CardText>
                            <strong>Seja o guardião da guilda!</strong> Ganhe pontos de Guerreiro nos treinos,
                            Mago nos estudos, Ladino em casa, Clérigo no autocuidado e Ferreiro no trabalho.
                        </CardText>
                    </FeatureCard>

                    <FeatureCard>
                        <CardIcon><Award size={32} /></CardIcon>
                        <CardTitle>Sala de Conquistas</CardTitle>
                        <CardText>
                            Seus grandes feitos não passam despercebidos na guilda. Suba de nível e domine seus
                            atributos para desbloquear <strong>medalhas e conquistas</strong> que marcam sua
                            evolução.
                        </CardText>
                    </FeatureCard>
                </Grid4>
            </Section>

            <Section>
                <SectionTitle>A Ciência por trás da Jornada</SectionTitle>
                <SectionIntro>
                    Transformar tarefas em missões não é apenas diversão: a gamificação usa gatilhos reais da
                    psicologia para ajudar seu cérebro a vencer a procrastinação e manter a constância.
                </SectionIntro>

                <Grid3>
                    <FeatureCard>
                        <CardStat>66 Dias</CardStat>
                        <CardSubTitle>Formação de Hábitos</CardSubTitle>
                        <CardText>
                            É o tempo médio que o cérebro leva para transformar uma nova ação em comportamento
                            automático. Manter sua sequência na guilda ajuda você a cruzar essa linha.
                        </CardText>
                    </FeatureCard>

                    <FeatureCard>
                        <CardStat>1% ao Dia</CardStat>
                        <CardSubTitle>O Poder da Constância</CardSubTitle>
                        <CardText>
                            Pequenas vitórias acumuladas vencem o esforço esporádico. Completar missões simples
                            diariamente gera uma evolução muito maior do que tentar fazer tudo de uma vez.
                        </CardText>
                    </FeatureCard>

                    <FeatureCard>
                        <CardStat>+XP Agora</CardStat>
                        <CardSubTitle>Recompensa Imediata</CardSubTitle>
                        <CardText>
                            Tarefas comuns demoram a mostrar resultado. Ganhar XP, subir atributos e desbloquear
                            medalhas entrega ao cérebro o retorno visual imediato que mantém sua motivação ativa.
                        </CardText>
                    </FeatureCard>
                </Grid3>
            </Section>

            <Footer />
        </Wrapper>
    );
}