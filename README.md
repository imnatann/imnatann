<img src="./assets/dusk.svg" width="100%" alt="Natan. AI agents, interfaces, and systems. A hiker overlooks volcanic peaks at sunset.">

I’m **Pangeran Natanael Napitupulu** from Tangerang, Indonesia. I build tools that let people inspect what an AI agent is doing and decide which actions it can take on its own.

[Portfolio repo](https://github.com/imnatann/natan-portfolio) · [WebGL shader](https://github.com/imnatann/natan-portfolio/blob/main/src/webgl/heroShader.ts) · [All repos](https://github.com/imnatann?tab=repositories)

## 100 cups, two orders for 90

In [**Order Rescue**](https://github.com/imnatann/order-rescue), an AI agent plans how to fill orders from warehouse stock and supplier offers. What happens if stock changes after someone approves the plan?

In this [concurrency test](https://github.com/imnatann/order-rescue/blob/e820307f48af3147ef37a91420adaa5b9a1f56f2/tests/execution.test.ts#L178-L232), two workers each try to reserve 90 cups from a warehouse with 100 in stock. The [executor rechecks stock](https://github.com/imnatann/order-rescue/blob/e820307f48af3147ef37a91420adaa5b9a1f56f2/src/server/execution.ts#L370-L448) in the same transaction that reserves it. One order gets 90 cups. The other goes back for a new plan.

## More projects

**[NamurUI](https://github.com/imnatann/namurui)** · A React library for agent consoles. I use its [tool call card](https://github.com/imnatann/namurui/blob/main/src/namurui/tool-call-card.tsx) in Order Rescue so operators can inspect the inputs and results of each call.

**[POS Satu](https://github.com/imnatann/pos-satu)** · An offline-first checkout for Indonesian shops. Cashiers can keep selling when the connection drops. A [local queue](https://github.com/imnatann/pos-satu/blob/master/apps/web/src/offline.ts) holds each sale until it can sync.

**[Instagram Agent](https://github.com/imnatann/instagram-agent)** · A CLI and [MCP server](https://github.com/imnatann/instagram-agent/blob/main/src/mcp.mjs) that turn a public Instagram carousel into numbered images and a JSON file with the caption and engagement counts.

**[Asisten Riset](https://github.com/imnatann/research-assistant)** · A local research assistant that drafts in Indonesian and English. It pairs claims with source passages so readers can check the evidence.
