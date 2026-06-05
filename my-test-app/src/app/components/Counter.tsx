// app/components/Counter.tsx
"use client";

import useCounter from "../hooks/useCounter";
import styled from "@emotion/styled";

type Mode = "both" | "plusOnly" | "minusOnly";

const modeLabels: Record<Mode, string> = {
  both: "両方表示",
  plusOnly: "＋のみ",
  minusOnly: "−のみ",
};

const modes: Mode[] = ["both", "plusOnly", "minusOnly"];

const CardWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  padding: 32px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;

const CountDisplay = styled.div`
  font-size: 3.75rem;
  font-weight: bold;
  color: #1f2937;
`;

const ButtonRow = styled.div`
  display: flex;
  gap: 12px;
`;

const ActionButton = styled.button<{ variant: "primary" | "danger" }>`
  background: ${({ variant }) => (variant === "primary" ? "#3b82f6" : "#ef4444")};
  color: #fff;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 1.125rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s;

  &:hover {
    background: ${({ variant }) => (variant === "primary" ? "#2563eb" : "#dc2626")};
  }
`;

const ResetLink = styled.button`
  background: none;
  border: none;
  color: #6b7280;
  text-decoration: underline;
  cursor: pointer;
  transition: color 0.15s;

  &:hover {
    color: #374151;
  }
`;

const ModeRow = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 16px;
`;

const ModeButton = styled.button<{ isActive: boolean }>`
  padding: 8px 16px;
  border-radius: 9999px;
  font-size: 0.875rem;
  border: none;
  cursor: pointer;
  transition: all 0.15s;
  background: ${({ isActive }) => (isActive ? "#1f2937" : "#e5e7eb")};
  color: ${({ isActive }) => (isActive ? "#fff" : "#4b5563")};

  &:hover {
    background: ${({ isActive }) => (isActive ? "#1f2937" : "#d1d5db")};
  }
`;

const Counter = () => {
  const { count, mode, setMode, increment, decrement, reset } = useCounter(0);

  return (
    <CardWrapper>
      {/* カウント表示 */}
      <CountDisplay>{count}</CountDisplay>

      {/* ボタン */}
      <ButtonRow>
        {(mode === "both" || mode === "plusOnly") && (
          <ActionButton variant="primary" onClick={increment}>
            +1
          </ActionButton>
        )}
        {(mode === "both" || mode === "minusOnly") && (
          <ActionButton variant="danger" onClick={decrement}>
            -1
          </ActionButton>
        )}
      </ButtonRow>

      {/* リセットボタン */}
      <ResetLink onClick={reset}>リセット</ResetLink>

      {/* モード切り替え */}
      <ModeRow>
        {modes.map((m) => (
          <ModeButton
            key={m}
            isActive={mode === m}
            onClick={() => setMode(m)}
          >
            {modeLabels[m]}
          </ModeButton>
        ))}
      </ModeRow>
    </CardWrapper>
  );
};

export default Counter;