import { useState } from "react";
import styled from "styled-components";

const FormCard = styled.form`
  background-color: ${({ theme }) => theme.colors.fundoCards};
  border: 1px solid ${({ theme }) => theme.colors.bordaEscura};
  border-radius: 12px;
  padding: 1.75rem;
  margin-bottom: 2.5rem;
`;

const Title = styled.h2`
  text-align: center;
  color: ${({ theme }) => theme.colors.destaqueCiano};
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin-bottom: 1rem;
`;

const Label = styled.label`
  font-size: 0.9rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textoClaro};
`;

const Input = styled.input`
  background-color: ${({ theme }) => theme.colors.fundoPrincipal};
  border: 1px solid ${({ theme }) => theme.colors.bordaEscura};
  border-radius: 8px;
  padding: 0.65rem 0.85rem;
  color: ${({ theme }) => theme.colors.textoClaro};
  font-size: 0.95rem;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.destaqueCiano};
  }
`;

const Select = styled.select`
  background-color: ${({ theme }) => theme.colors.fundoPrincipal};
  border: 1px solid ${({ theme }) => theme.colors.bordaEscura};
  border-radius: 8px;
  padding: 0.65rem 0.85rem;
  color: ${({ theme }) => theme.colors.textoClaro};
  font-size: 0.95rem;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.destaqueCiano};
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  margin-top: 0.5rem;
  padding: 0.75rem;
  border: none;
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.destaqueCiano};
  color: ${({ theme }) => theme.colors.fundoPrincipal};
  font-weight: 800;
  font-size: 1rem;
  cursor: pointer;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.9;
  }
`;

export function ForjaMissoes({ onCriar }) {
    const [titulo, setTitulo] = useState("");
    const [dificuldade, setDificuldade] = useState("");
    const [categoria, setCategoria] = useState("");
    const [frequencia, setFrequencia] = useState("unica");

    async function handleSubmit(e) {
        e.preventDefault();
        if (!titulo.trim() || !dificuldade || !categoria) return;

        await onCriar({ titulo: titulo.trim(), dificuldade, categoria, frequencia });

        setTitulo("");
        setDificuldade("");
        setCategoria("");
        setFrequencia("unica");
    }

    return (
        <FormCard onSubmit={handleSubmit}>
            <Title>Balcão da Guilda</Title>

            <Field>
                <Label htmlFor="missao">Missão:</Label>
                <Input
                    id="missao"
                    type="text"
                    required
                    placeholder="ex: Derrotar o Boss do semestre"
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                />
            </Field>

            <Field>
                <Label htmlFor="dificuldade">Dificuldade:</Label>
                <Select
                    id="dificuldade"
                    required
                    value={dificuldade}
                    onChange={(e) => setDificuldade(e.target.value)}
                >
                    <option value="" disabled>Selecione a dificuldade</option>
                    <option value="comum">Comum</option>
                    <option value="raro">Raro</option>
                    <option value="lendario">Lendário</option>
                </Select>
            </Field>

            <Field>
                <Label htmlFor="categoria">Categoria:</Label>
                <Select
                    id="categoria"
                    required
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value)}
                >
                    <option value="" disabled>Selecione a categoria</option>
                    <option value="guerreiro">Guerreiro (tarefas físicas/esportes)</option>
                    <option value="mago">Mago (estudos/foco)</option>
                    <option value="ladino">Ladino (tarefas domésticas/furtivas)</option>
                    <option value="clerigo">Clérigo (autocuidado/saúde)</option>
                    <option value="ferreiro">Ferreiro (trabalho)</option>
                </Select>
            </Field>

            <Field>
                <Label htmlFor="frequencia">Frequência:</Label>
                <Select
                    id="frequencia"
                    required
                    value={frequencia}
                    onChange={(e) => setFrequencia(e.target.value)}
                >
                    <option value="unica">Única</option>
                    <option value="diaria">Diária</option>
                    <option value="semanal">Semanal</option>
                </Select>
            </Field>

            <SubmitButton type="submit">Criar missão</SubmitButton>
        </FormCard>
    );
}