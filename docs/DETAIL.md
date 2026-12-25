# viaim

viaim connects DeepSeek Harness to your viaim recordings through the official viaim MCP server. After you connect your viaim account, the agent can find recordings, read transcripts, and read existing AI summaries.

## Connect

Open **Plugins**, select the viaim plugin, then choose **Connect viaim**. Your browser opens the viaim authorization page. Confirm the `records:read` permission and return to DSH; the connection status updates on the same page.

DSH stores the authorization in its credentials service. Signing out removes the copy DSH saved. To revoke access on the viaim side, use viaim's own account or authorization settings.

## What it can read

The server exposes read-only tools for:

- listing recent viaim recordings;
- listing recordings created in a time range;
- listing recently updated recordings;
- reading one recording's detail and transcript;
- reading one recording's existing AI summary.

Tool names in DSH start with `mcp__viaim__`. For example, `mcp__viaim__viaim_list_records` lists recent recordings. The exact tool set and parameters come from the server's live MCP tool list.

The plugin also contributes the `viaim-records` skill. The agent can load it when a viaim task needs guidance on tool choice, time ranges, or cursors; it does not replace the server's live tool schemas.

## Limits

- The plugin only reads existing recordings and summaries. It does not edit, delete, or create recordings, transcripts, or summaries.
- The connection requires OAuth dynamic client registration and a browser callback on the computer running DSH.
- The default endpoint is `https://yun.viaim.cn/center/mcp`. Changing `url` makes the stored authorization no longer match the endpoint, so connect the account again.
- Results come from the signed-in viaim account only. Empty results are shown as empty, not as an error.
