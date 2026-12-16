
export type ModelPrice = {
  provider: string;
  model: string;
  inputPerMillion: number;
  outputPerMillion: number;
};

export const modelPrices: ModelPrice[] = [
  {
    provider: "OpenAI",
    model: "GPT-4o",
    inputPerMillion: 2.5,
    outputPerMillion: 10,
  },
  {
    provider: "OpenAI",
    model: "GPT-4o-mini",
    inputPerMillion: 0.15,
    outputPerMillion: 0.6,
  },
  {
    provider: "Mistral",
    model: "Mistral Small 4",
    inputPerMillion: 0.15,
    outputPerMillion: 0.6,
  },
  {
    provider: "Mistral",
    model: "Mistral Large 4",
    inputPerMillion: 0.7,
    outputPerMillion: 2.1,
  },
  {
    provider: "DeepSeek",
    model: "DeepSeek V4.1 Flash",
    inputPerMillion: 0.3,
    outputPerMillion: 1.2,
  },
];
