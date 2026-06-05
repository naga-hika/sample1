// app/components/Counter.tsx
"use client";

import { useState } from "react";
import styled from "@emotion/styled";

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 32px;
`;

const CountDisplay = styled.h2`
  font-size: 2.25rem;
  font-weight: bold;
`;

const ButtonRow = styled.div`
  display: flex;
  gap: 8px;
`;

const IncrementButton = styled.button`
  background: #3b82f6;
  color: #fff;
  padding: 8px 24px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.15s;

  &:hover {
    background: #2563eb;
  }
`;

const DecrementButton = styled.button`
  background: #ef4444;
  color: #fff;
  padding: 8px 24px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.15s;

  &:hover {
    background: #dc2626;
  }
`;

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <Wrapper>
      <CountDisplay>{count}</CountDisplay>
      <ButtonRow>
        <IncrementButton onClick={() => setCount(count + 1)}>
          +1
        </IncrementButton>
        <DecrementButton onClick={() => setCount(count - 1)}>
          -1
        </DecrementButton>
      </ButtonRow>
    </Wrapper>
  );
};

export default Counter;