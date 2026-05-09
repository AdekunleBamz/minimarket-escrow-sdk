import {
  getAddress,
  isAddress,
  keccak256,
  parseUnits,
  stringToBytes,
  type Address,
  type Hex,
} from "viem";

export type { Address, Hex } from "viem";

export const MINI_CHAIN = {
  mainnet: {
    id: 42220,
    name: "Celo",
    rpcUrl: "https://forno.celo.org",
    explorerUrl: "https://celoscan.io",
  },
  sepolia: {
    id: 11142220,
    name: "Celo Sepolia",
    rpcUrl: "https://forno.celo-sepolia.celo-testnet.org",
    explorerUrl: "https://sepolia.celoscan.io",
  },
} as const;

export const MINI_MARKET_ESCROW_MAINNET = {
  address: "0x4b82B2b2c98674E29AF17d1bceB80C5142FA498c" as Address,
} as const;

export const MINI_STABLECOINS = {
  USDm: {
    symbol: "USDm",
    decimals: 18,
    address: "0x765DE816845861e75A25fCA122bb6898B8B1282a" as Address,
  },
  USDC: {
    symbol: "USDC",
    decimals: 6,
    address: "0xcebA9300f2b948710d2653dD7B07f33A8B32118C" as Address,
  },
  USDT: {
    symbol: "USDT",
    decimals: 6,
    address: "0x48065fbbe25f71c9282ddf5e1cd6d6a887483d5e" as Address,
  },
} as const;

export type EscrowTokenSymbol = keyof typeof MINI_STABLECOINS | "CELO";

export type EscrowStatus =
  | "None"
  | "Funded"
  | "Released"
  | "Refunded"
  | "Disputed"
  | "ResolvedToSeller"
  | "ResolvedToBuyer";

export function assertAddress(value: string | undefined | null, label = "address"): Address {
  if (!value || !isAddress(value)) {
    throw new Error(`${label} is not a valid EVM address`);
  }

  return getAddress(value);
}

export function normalizeText(value: string | undefined | null, fallback = ""): string {
  return (value ?? fallback).replace(/\s+/g, " ").trim().slice(0, 180);
}

export function normalizeAmount(value: string): string {
  const normalized = value.replace(/,/g, "").trim();
  if (!/^\d+(\.\d{1,18})?$/.test(normalized)) {
    throw new Error("Enter a valid amount");
  }

  if (Number(normalized) <= 0) {
    throw new Error("Amount must be greater than zero");
  }

  return normalized;
}

export function decimalsForSymbol(symbol: EscrowTokenSymbol): number {
  if (symbol === "CELO") return 18;
  return MINI_STABLECOINS[symbol].decimals;
}

export function tokenAddressForSymbol(symbol: EscrowTokenSymbol): Address | undefined {
  if (symbol === "CELO") return undefined;
  return MINI_STABLECOINS[symbol].address;
}

export function parseEscrowAmount(amount: string, symbol: EscrowTokenSymbol): bigint {
  return parseUnits(normalizeAmount(amount), decimalsForSymbol(symbol));
}

export function createDealHash(input: {
  buyer: string;
  seller: string;
  label: string;
  amount: string;
  symbol: EscrowTokenSymbol;
}): Hex {
  const payload = [
    "mini-market-escrow-v1",
    input.buyer.toLowerCase(),
    input.seller.toLowerCase(),
    normalizeText(input.label, "Escrow deal").toLowerCase(),
    normalizeAmount(input.amount),
    input.symbol,
  ].join("|");

  return keccak256(stringToBytes(payload));
}

const STATUS_LABELS: Record<number, EscrowStatus> = {
  0: "None",
  1: "Funded",
  2: "Released",
  3: "Refunded",
  4: "Disputed",
  5: "ResolvedToSeller",
  6: "ResolvedToBuyer",
};

export function statusLabel(status: number): EscrowStatus {
  return STATUS_LABELS[status] ?? "None";
}
