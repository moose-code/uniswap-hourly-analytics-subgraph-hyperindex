import { UniswapV2Pair } from "generated";

UniswapV2Pair.Swap.handler(async ({ event, context }) => {
  const id = `${event.chainId}-${event.block.number}-${event.logIndex}`;

  context.SwapEvent.set({
    id,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    sender: event.params.sender,
    amount0In: event.params.amount0In,
    amount1In: event.params.amount1In,
    amount0Out: event.params.amount0Out,
    amount1Out: event.params.amount1Out,
    to: event.params.to,
  });
});

UniswapV2Pair.Sync.handler(async ({ event, context }) => {
  const id = `${event.chainId}-${event.block.number}-${event.logIndex}`;

  context.SyncEvent.set({
    id,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    reserve0: event.params.reserve0,
    reserve1: event.params.reserve1,
  });
});
