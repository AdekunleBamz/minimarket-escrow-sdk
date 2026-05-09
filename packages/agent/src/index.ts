import {
  createDealHash,
  normalizeAmount,
  normalizeText,
  parseEscrowAmount,
  type Address,
  type EscrowTokenSymbol,
  type Hex,
} from "@bamzzstudio/minimarket-escrow-core";

export const MINI_MARKET_AGENT_NAME = "MiniMarket Escrow Agent";

export type MiniMarketEscrowAgentInput = {
  buyer: Address | string;
  seller: Address | string;
  label: string;
  amount: string;
  symbol: EscrowTokenSymbol;
  arbiter?: Address | string | null;
};

export type MiniMarketEscrowDraft = {
  buyer: string;
  seller: string;
  arbiter?: string;
  label: string;
  amount: string;
  amountUnits: bigint;
  symbol: EscrowTokenSymbol;
  dealHash: Hex;
  summary: string;
  riskNote: string;
};

export type MiniMarketEscrowAgentResult = {
  ok: true;
  agent: {
    name: typeof MINI_MARKET_AGENT_NAME;
    action: "prepare-escrow-deal";
    checks: string[];
  };
  draft: MiniMarketEscrowDraft;
};

export function prepareEscrowDeal(input: MiniMarketEscrowAgentInput): MiniMarketEscrowAgentResult {
  const label = normalizeText(input.label, "Marketplace escrow") || "Marketplace escrow";
  const amount = normalizeAmount(input.amount);
  const buyer = input.buyer.toString();
  const seller = input.seller.toString();
  const arbiter = input.arbiter ? input.arbiter.toString() : undefined;
  const dealHash = createDealHash({
    buyer,
    seller,
    label,
    amount,
    symbol: input.symbol,
  });

  return {
    ok: true,
    agent: {
      name: MINI_MARKET_AGENT_NAME,
      action: "prepare-escrow-deal",
      checks: [
        "Normalized deal label and amount",
        "Computed deterministic deal hash",
        "Prepared onchain amount units for escrow funding",
      ],
    },
    draft: {
      buyer,
      seller,
      arbiter,
      label,
      amount,
      amountUnits: parseEscrowAmount(amount, input.symbol),
      symbol: input.symbol,
      dealHash,
      summary: `${buyer} can lock ${amount} ${input.symbol} for ${seller}.`,
      riskNote: "Confirm seller, arbiter, amount, and token before creating the escrow.",
    },
  };
}
