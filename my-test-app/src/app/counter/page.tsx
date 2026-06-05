// app/counter/page.tsx
"use client";

import Counter from "../components/Counter";
import styled from "@emotion/styled";

const Main = styled.main`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #f8fafc;
`;

const Title = styled.h1`
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 32px;
`;

export default function CounterPage() {
  return (
    <Main>
      <Title>カウンターアプリ</Title>
      <Counter />
    </Main>
  );
}