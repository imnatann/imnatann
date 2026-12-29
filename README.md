<p>
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/dusk-still.svg">
  <img src="./assets/dusk.svg" width="100%" alt="Natan. AI agent tools, React interfaces, and offline-first apps. A hiker watches a solar eclipse.">
</picture>
</p>

I’m **Pangeran Natanael Napitupulu** from Tangerang, Indonesia. I build tools that let people inspect what an AI agent is doing and decide which actions it can take on its own.

[Portfolio repo](https://github.com/imnatann/natan-portfolio) · [WebGL shader](https://github.com/imnatann/natan-portfolio/blob/main/src/webgl/heroShader.ts) · [All repos](https://github.com/imnatann?tab=repositories)

## 100 cups, two orders for 90

[Order Rescue](https://github.com/imnatann/order-rescue) uses an AI agent to plan how to fill orders. What if two workers each try to reserve 90 cups when the warehouse only has 100?

<p>
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/reservations-still.svg">
  <img src="./assets/reservations.svg" width="100%" alt="Inventory simulation. Order A reserves 90 cups. Only 10 remain, so order B needs a new plan.">
</picture>
</p>

The [executor rechecks stock](https://github.com/imnatann/order-rescue/blob/e820307f48af3147ef37a91420adaa5b9a1f56f2/src/server/execution.ts#L370-L448) in the same transaction that reserves it. One worker gets 90 cups. The other has to replan. [See the concurrency test](https://github.com/imnatann/order-rescue/blob/e820307f48af3147ef37a91420adaa5b9a1f56f2/tests/execution.test.ts#L178-L232).

## More projects

**[NamurUI](https://github.com/imnatann/namurui)** · A React library for agent consoles. I use its [tool call card](https://github.com/imnatann/namurui/blob/main/src/namurui/tool-call-card.tsx) in Order Rescue so operators can inspect the inputs and results of each call.

**[POS Satu](https://github.com/imnatann/pos-satu)** · An offline-first checkout for Indonesian shops. Cashiers can keep selling when the connection drops. A [local queue](https://github.com/imnatann/pos-satu/blob/master/apps/web/src/offline.ts) holds each sale until it can sync.

**[Instagram Agent](https://github.com/imnatann/instagram-agent)** · A CLI and [MCP server](https://github.com/imnatann/instagram-agent/blob/main/src/mcp.mjs) that turn a public Instagram carousel into numbered images and a JSON file with the caption and engagement counts.

**[Asisten Riset](https://github.com/imnatann/research-assistant)** · A local research assistant that drafts in Indonesian and English. It pairs claims with source passages so readers can check the evidence.

<p>
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/fox-still.svg">
  <img src="./assets/fox.svg" width="100%" alt="A pixel fox runs through a moonlit forest beside a lake.">
</picture>
</p>
