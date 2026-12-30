# dsh-viaim

将 viaim 录音记录接入 DeepSeek Harness（DSH）的插件。它通过 DSH 共享的 MCP 管理器连接官方 viaim MCP 服务，并在插件页显示 viaim 账号连接入口。

[English](README.md)

## 环境要求

- DeepSeek Harness `0.2.3-alpha.2` 及以上版本。
- 可以访问 viaim MCP 服务的 viaim 账号。

## 安装

从 GitHub 安装：

```sh
dsh plugin add github:JinlongLiao/dsh-viaim
```

然后打开 **插件**，进入 **viaim**，点击 **连接 viaim**，按浏览器提示完成授权。

正式服务地址为 `https://yun.viaim.cn/center/mcp`。修改 `url` 后已有授权不再匹配，需要重新连接账号。

## 配置

| 字段 | 默认值 | 含义 |
| --- | --- | --- |
| `url` | `https://yun.viaim.cn/center/mcp` | viaim MCP 服务的 Streamable HTTP 地址。 |
| `toolLoading` | `on-demand` | `on-demand` 按需加载工具定义；`eager` 预先注册全部工具。 |

## 提供的能力

授权后可用的 viaim MCP 工具带有 `mcp__viaim__` 前缀。服务当前提供八个只读工具，覆盖最近录音、时间范围、最近更新、详情、摘要，以及聆听、融合、上传三个专用列表。插件不提供写入能力，也不自行保存凭据；OAuth 由 DSH 的 MCP 管理器和凭据服务管理。授权使用 OAuth 动态客户端注册和 PKCE，scope 为 `records:read`；不配置静态 Token 或 `Authorization` 请求头。

该包不需要构建步骤，除激活时由 DSH 注入的服务外没有运行时依赖。

插件同时注册 `viaim-records` 运行时 Skill，复用现有 viaim Skill 中的录音查询、分页和回答规范。Skill 按需加载，平时只把路由描述加入 Skill 目录；没有挂载 Skill 注册服务的 profile 仍可正常加载插件。

## 卸载

```sh
dsh plugin remove dsh-viaim
```

如需同时清除已保存的授权，请先在插件详情页退出 viaim 账号。

## 排障

如果插件页显示 **暂时无法连接**，并且你之前在 DSH profile 中手工添加过名为 `viaim` 的 MCP 服务（例如使用 `mcp-remote` 且 `serverName: viaim` 的条目），请先停用或删除那条旧配置并重新加载。DSH 要求 MCP server name 唯一，本插件注册的名称是 `viaim`。

## 开发验证

```sh
node --test test/*.test.mjs
```

测试使用模拟的 DSH 上下文验证插件入口。真实 OAuth 与工具调用需要在 DSH Web profile 中使用 viaim 账号验证。
