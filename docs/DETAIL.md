# viaim

viaim connects DeepSeek Harness to your viaim recordings through the official viaim MCP server. After you connect your viaim account, the agent can find recordings, read transcripts, and read existing AI summaries.

## Connect

Open **Plugins**, select the viaim plugin, then choose **Connect viaim**. Your browser opens the viaim authorization page. Confirm the `records:read` permission and return to DSH; the connection status updates on the same page.

DSH stores the authorization in its credentials service. Signing out removes the copy DSH saved. To revoke access on the viaim side, use viaim's own account or authorization settings.

## What it can read

The server exposes eight read-only tools:

- `viaim_list_records` — list recent viaim recordings;
- `viaim_list_records_by_time` — list recordings created in a time range;
- `viaim_list_updated_records` — list recently updated recordings;
- `viaim_get_record` — read one recording's detail and transcript;
- `viaim_get_summary` — read one recording's existing AI summary;
- `viaim_list_listening_records` — list listening records;
- `viaim_list_fusion_records` — list fusion recordings;
- `viaim_list_uploaded_records` — list uploaded audio/video recordings and files.

Tool names in DSH start with `mcp__viaim_records__`. For example, `mcp__viaim_records__viaim_list_records` lists recent recordings. The exact tool set and parameters come from the server's live MCP tool list.

List items include `record_id`, `title`, `record_time`, and `create_time`; updated lists also include `updated_at` and `server_time`. Reading a transcript can return a temporary `file_url` when available. With `include_record_metadata=true`, the response can also include the record type, fusion ranges, marks, and sentence details.

The plugin also contributes the `viaim-records` skill. The agent can load it when a viaim task needs guidance on tool choice, time ranges, or cursors; it does not replace the server's live tool schemas.

## Examples

- List my recent viaim recordings with their titles and recording times.
- Find the viaim recordings I created last week, oldest first.
- Search my recordings about a project retrospective and read the existing AI summary.
- Find my latest project meeting and summarize its transcript and action items, marking unclear owners and deadlines.
- Show the viaim recordings I updated most recently.

## Privacy

See the [viaim privacy policy](https://h.viaim.cn/pages/webstatic/viaim-privacy.html).

## Limits

- The plugin only reads existing recordings, transcripts, and summaries. It does not edit, delete, or create them.
- The connection requires OAuth dynamic client registration and a browser callback on the computer running DSH.
- The default endpoint is `https://yun.viaim.cn/center/mcp`. Changing `url` makes the stored authorization no longer match the endpoint, so connect the account again.
- Results come from the signed-in viaim account only. Empty results are shown as empty, not as an error.
