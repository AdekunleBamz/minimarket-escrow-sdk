# Remix Deployment

This guide deploys `MiniMarketEscrow.sol` from Remix to Celo.

## Compiler

- Solidity: `0.8.24` or newer compatible `0.8.x`
- Enable optimization: `200` runs

## Constructor Values

`MiniMarketEscrow` constructor:

```solidity
constructor(
  address initialOwner_
)
```

Recommended values:

- `initialOwner_`: owner wallet for admin-level actions and default arbiter fallback.

## After Deployment

Add the deployed contract address to the app:

```bash
NEXT_PUBLIC_ESCROW_CONTRACT_ADDRESS=0xYourEscrowContract
```

## Mainnet Defaults

Celo Mainnet:

- Chain ID: `42220`
- RPC: `https://forno.celo.org`
- Explorer: `https://celoscan.io`

USDm on Celo Mainnet:

```text
0x765DE816845861e75A25fCA122bb6898B8B1282a
```

## TVL and Volume Views

Analytics exposed by contract:

- `tvlNative`
- `tvlByToken(token)`
- `totalVolumeNative`
- `totalVolumeByToken(token)`
- `marketSnapshot(token)`
