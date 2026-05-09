import { erc20Abi, type Address, type Hex, type WalletClient } from "viem";

export const MINI_MARKET_ESCROW_ABI = [
  {
    type: "constructor",
    inputs: [{ name: "initialOwner_", type: "address", internalType: "address" }],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "createNativeEscrow",
    inputs: [
      { name: "seller", type: "address", internalType: "address" },
      { name: "arbiter", type: "address", internalType: "address" },
      { name: "dealHash", type: "bytes32", internalType: "bytes32" },
    ],
    outputs: [{ name: "escrowId", type: "uint256", internalType: "uint256" }],
    stateMutability: "payable",
  },
  {
    type: "function",
    name: "createTokenEscrow",
    inputs: [
      { name: "seller", type: "address", internalType: "address" },
      { name: "arbiter", type: "address", internalType: "address" },
      { name: "token", type: "address", internalType: "address" },
      { name: "amount", type: "uint256", internalType: "uint256" },
      { name: "dealHash", type: "bytes32", internalType: "bytes32" },
    ],
    outputs: [{ name: "escrowId", type: "uint256", internalType: "uint256" }],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "release",
    inputs: [{ name: "escrowId", type: "uint256", internalType: "uint256" }],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "refund",
    inputs: [{ name: "escrowId", type: "uint256", internalType: "uint256" }],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "openDispute",
    inputs: [{ name: "escrowId", type: "uint256", internalType: "uint256" }],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "resolveDispute",
    inputs: [
      { name: "escrowId", type: "uint256", internalType: "uint256" },
      { name: "releaseToSeller", type: "bool", internalType: "bool" },
    ],
    outputs: [],
    stateMutability: "nonpayable",
  },
  {
    type: "function",
    name: "escrows",
    inputs: [{ name: "escrowId", type: "uint256", internalType: "uint256" }],
    outputs: [
      { name: "buyer", type: "address", internalType: "address" },
      { name: "seller", type: "address", internalType: "address" },
      { name: "arbiter", type: "address", internalType: "address" },
      { name: "token", type: "address", internalType: "address" },
      { name: "amount", type: "uint256", internalType: "uint256" },
      { name: "dealHash", type: "bytes32", internalType: "bytes32" },
      { name: "createdAt", type: "uint64", internalType: "uint64" },
      { name: "status", type: "uint8", internalType: "enum MiniMarketEscrow.EscrowStatus" },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "marketSnapshot",
    inputs: [{ name: "token", type: "address", internalType: "address" }],
    outputs: [
      { name: "escrowCount", type: "uint256", internalType: "uint256" },
      { name: "closedCount", type: "uint256", internalType: "uint256" },
      { name: "nativeTvl", type: "uint256", internalType: "uint256" },
      { name: "nativeVolume", type: "uint256", internalType: "uint256" },
      { name: "tokenTvl", type: "uint256", internalType: "uint256" },
      { name: "tokenVolume", type: "uint256", internalType: "uint256" },
    ],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "totalEscrows",
    inputs: [],
    outputs: [{ name: "", type: "uint256", internalType: "uint256" }],
    stateMutability: "view",
  },
  {
    type: "function",
    name: "totalClosedEscrows",
    inputs: [],
    outputs: [{ name: "", type: "uint256", internalType: "uint256" }],
    stateMutability: "view",
  },
  { type: "receive", stateMutability: "payable" },
] as const;

export type MiniMarketEscrowAbi = typeof MINI_MARKET_ESCROW_ABI;

export async function approveEscrowToken(input: {
  walletClient: WalletClient;
  tokenAddress: Address;
  escrowAddress: Address;
  amount: bigint;
}): Promise<Hex> {
  const [account] = await input.walletClient.getAddresses();
  return input.walletClient.writeContract({
    account,
    chain: input.walletClient.chain,
    address: input.tokenAddress,
    abi: erc20Abi,
    functionName: "approve",
    args: [input.escrowAddress, input.amount],
  });
}

export async function createNativeEscrow(input: {
  walletClient: WalletClient;
  escrowAddress: Address;
  seller: Address;
  arbiter: Address;
  dealHash: Hex;
  amount: bigint;
}): Promise<Hex> {
  const [account] = await input.walletClient.getAddresses();
  return input.walletClient.writeContract({
    account,
    chain: input.walletClient.chain,
    address: input.escrowAddress,
    abi: MINI_MARKET_ESCROW_ABI,
    functionName: "createNativeEscrow",
    args: [input.seller, input.arbiter, input.dealHash],
    value: input.amount,
  });
}

export async function createTokenEscrow(input: {
  walletClient: WalletClient;
  escrowAddress: Address;
  seller: Address;
  arbiter: Address;
  tokenAddress: Address;
  dealHash: Hex;
  amount: bigint;
}): Promise<Hex> {
  const [account] = await input.walletClient.getAddresses();
  return input.walletClient.writeContract({
    account,
    chain: input.walletClient.chain,
    address: input.escrowAddress,
    abi: MINI_MARKET_ESCROW_ABI,
    functionName: "createTokenEscrow",
    args: [input.seller, input.arbiter, input.tokenAddress, input.amount, input.dealHash],
  });
}

export async function releaseEscrow(input: {
  walletClient: WalletClient;
  escrowAddress: Address;
  escrowId: bigint;
}): Promise<Hex> {
  const [account] = await input.walletClient.getAddresses();
  return input.walletClient.writeContract({
    account,
    chain: input.walletClient.chain,
    address: input.escrowAddress,
    abi: MINI_MARKET_ESCROW_ABI,
    functionName: "release",
    args: [input.escrowId],
  });
}

export async function refundEscrow(input: {
  walletClient: WalletClient;
  escrowAddress: Address;
  escrowId: bigint;
}): Promise<Hex> {
  const [account] = await input.walletClient.getAddresses();
  return input.walletClient.writeContract({
    account,
    chain: input.walletClient.chain,
    address: input.escrowAddress,
    abi: MINI_MARKET_ESCROW_ABI,
    functionName: "refund",
    args: [input.escrowId],
  });
}

export async function openEscrowDispute(input: {
  walletClient: WalletClient;
  escrowAddress: Address;
  escrowId: bigint;
}): Promise<Hex> {
  const [account] = await input.walletClient.getAddresses();
  return input.walletClient.writeContract({
    account,
    chain: input.walletClient.chain,
    address: input.escrowAddress,
    abi: MINI_MARKET_ESCROW_ABI,
    functionName: "openDispute",
    args: [input.escrowId],
  });
}

export async function resolveEscrowDispute(input: {
  walletClient: WalletClient;
  escrowAddress: Address;
  escrowId: bigint;
  releaseToSeller: boolean;
}): Promise<Hex> {
  const [account] = await input.walletClient.getAddresses();
  return input.walletClient.writeContract({
    account,
    chain: input.walletClient.chain,
    address: input.escrowAddress,
    abi: MINI_MARKET_ESCROW_ABI,
    functionName: "resolveDispute",
    args: [input.escrowId, input.releaseToSeller],
  });
}
