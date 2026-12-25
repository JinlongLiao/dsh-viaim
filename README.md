# dsh-viaim

A DeepSeek Harness (DSH) plugin for viaim recordings. It connects the official viaim MCP server through DSH's shared MCP manager and shows the viaim account section on the Plugins page.

[中文说明](README.zh.md)

## Requirements

- DeepSeek Harness with MCP OAuth support; developed against DSH `0.3.0-rc.4`.
- A viaim account with access to the viaim MCP service.

## Install

From GitHub:

```sh
dsh plugin add github:JinlongLiao/dsh-viaim
```

Then open **Plugins**, select **viaim**, choose **Connect viaim**, and complete the browser authorization.

To try the test environment instead, install the plugin into a separate profile and override the endpoint there:

```yaml
- id: viaim
  name: dsh-viaim
  config:
    url: https://api2-user-dev.viaim.cn/center/mcp
    toolLoading: on-demand
```

The default endpoint is `https://yun.viaim.cn/center/mcp`. Changing the endpoint makes an existing authorization unusable, so the account must be connected again.

## Configuration

| Field | Default | Meaning |
| --- | --- | --- |
| `url` | `https://yun.viaim.cn/center/mcp` | Streamable HTTP endpoint of the viaim MCP server. |
| `toolLoading` | `on-demand` | `on-demand` loads tool schemas only when an agent needs them; `eager` registers all of them up front. |

## What it provides

After authorization, the viaim MCP tools are available with the `mcp__viaim__` prefix. The server currently exposes eight read-only tools covering recent recordings, time ranges, updates, details, summaries, and dedicated listening, fusion, and uploaded-record lists. The plugin does not provide write operations and does not store credentials itself; DSH's MCP manager and credentials service handle OAuth. Authorization uses OAuth dynamic client registration and PKCE for the `records:read` scope; no static token or `Authorization` header is configured.

The package contains no build step and no runtime dependencies beyond the DSH services it receives at activation.

It also registers the `viaim-records` runtime skill, which carries the recording lookup, pagination, and answer-quality rules from the existing viaim skill. The skill is loaded on demand, so it adds only its routing description to the normal skill catalog. Profiles without the skill registry still load the plugin.

## Remove

```sh
dsh plugin remove dsh-viaim
```

Sign out of the viaim account in the plugin details first if you also want to remove the stored grant.

## Development

```sh
node --test test/*.test.mjs
```

The tests exercise the plugin entry point with a fake DSH context. Real OAuth and tool calls require a DSH Web profile and a viaim account.
