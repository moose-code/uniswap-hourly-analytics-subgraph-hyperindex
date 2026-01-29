# Uniswap V2 Pair Hourly Analytics - Envio HyperIndex

An [Envio HyperIndex](https://docs.envio.dev) indexer for Uniswap V2 Pair hourly analytics on Ethereum mainnet.

Converted from the original [subgraph](https://github.com/malakia3491/uniswap-hourly-analytics-subgraph).

## Events Indexed

- **Swap**: Tracks swap events with amounts in/out for both tokens
- **Sync**: Tracks reserve updates for the pair

## Getting Started

1. Get a HyperSync API key from https://envio.dev/app/api-tokens
2. Install dependencies: `pnpm i`
3. Generate code: `pnpm codegen`
4. Run locally: `pnpm dev`

Visit http://localhost:8080 for the GraphQL Playground (password: `testing`).

## Note

This is boilerplate that indexes all events and saves raw event data. Handler logic for aggregations (hourly volume, etc.) can be added on top of this foundation.

## Pre-requisites

- [Node.js v22+](https://nodejs.org/en/download/current)
- [pnpm](https://pnpm.io/installation)
- [Docker](https://www.docker.com/products/docker-desktop/)
