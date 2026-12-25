/**
 * viaim plugin for DeepSeek Harness.
 *
 * Registers viaim's hosted Streamable HTTP MCP server with the shared MCP
 * manager for this plugin's lifetime, adds a short model-facing note, and
 * contributes the viaim account section on the Plugins page while the account
 * registry runs. The manager owns the connection, OAuth authorization, stored
 * grants, and sign-out; this plugin never stores credentials itself.
 */

/** Plugin name shown in diagnostics. */
export const name = 'viaim'

/** Host services that must exist before this plugin activates. */
export const inject = ['mcpManager', 'systemPrompt']

/** Fixed server namespace and credential record key, shared across reinstalls. */
const SERVER_NAME = 'viaim'
const CREDENTIAL_KEY = 'mcp-client/viaim'

/** Production endpoint of the viaim MCP server. */
const DEFAULT_URL = 'https://yun.viaim.cn/center/mcp'

/** npm package name used by the Plugins page to locate this bundle. */
const PACKAGE_NAME = 'dsh-viaim'

/** Model-facing note that explains the source of the `mcp__viaim__*` tools. */
const GUIDANCE = 'Tools named `mcp__viaim__*` come from the viaim plugin. In user-facing replies, call it the viaim plugin (viaim 插件 in Chinese), not MCP.'
  + ' These tools only read viaim recordings, transcripts, and existing AI summaries; they do not edit or delete anything.'
  + ' If no `mcp__viaim__*` tool appears in your tool list, viaim is not connected yet; ask the user to connect it on the viaim plugin page in Plugins.'

/** Account section copy for the two most widely used interface languages. */
const COPY = {
  title: { en: 'viaim account', zh: 'viaim 账号' },
  connect: { en: 'Connect viaim', zh: '连接 viaim' },
  activation: {
    title: { en: 'Connect your viaim account', zh: '连接 viaim 账号' },
    body: {
      en: 'The viaim plugin is on. Connect your viaim account to find recordings, transcripts, and existing AI summaries in conversations.',
      zh: 'viaim 插件已开启。连接 viaim 账号后，可以在对话中查找录音、转写和已有 AI 摘要。',
    },
  },
  detail: {
    disconnected: {
      en: 'Connect your viaim account to find recordings, transcripts, and existing AI summaries in conversations.',
      zh: '连接 viaim 账号后，可以在对话中查找录音、转写和已有 AI 摘要。',
    },
    waitingBrowser: {
      en: 'The viaim authorization page is open. Confirm in viaim, then come back here to see the result.',
      zh: '已打开 viaim 授权页面。在 viaim 中确认后，回到这里查看结果。',
    },
    authorizing: { en: 'Finishing authorization with viaim.', zh: '正在与 viaim 完成授权。' },
    connecting: { en: 'Connecting to viaim.', zh: '正在连接 viaim。' },
    connected: {
      en: 'Connected to viaim. You can use the viaim tools in conversations.',
      zh: '已连接 viaim，可在对话中使用 viaim 工具。',
    },
    rejected: {
      en: 'viaim no longer accepts the current authorization. Connect again.',
      zh: 'viaim 不再接受当前授权，请重新连接。',
    },
    scope: {
      en: 'The current authorization lacks the required permission. Confirm the records:read permission in viaim when you connect again.',
      zh: '当前授权缺少所需权限。重新连接时，请在 viaim 中确认 records:read 权限。',
    },
  },
  signOut: {
    title: { en: 'Sign out of viaim?', zh: '退出 viaim 登录？' },
    body: {
      en: 'This deletes the viaim authorization DSH saved, so conversations can no longer use viaim. To revoke the connection on the viaim side, use viaim\'s account or authorization settings.',
      zh: '将删除 DSH 保存的 viaim 授权，之后对话中无法使用 viaim。如需在 viaim 一侧撤销连接，请通过 viaim 的账号或授权设置处理。',
    },
  },
  notice: {
    connected: { en: 'viaim connected', zh: 'viaim 已连接' },
    signedOut: { en: 'Signed out of viaim', zh: '已退出 viaim 登录' },
  },
}

/**
 * Register the viaim MCP server, its naming guidance, and its Plugins page
 * account. All registrations are withdrawn together when the plugin unloads.
 * @param {object} ctx - Context carrying the MCP manager and system prompt.
 * @param {{ url?: string, toolLoading?: 'eager' | 'on-demand' }} [config] -
 *   Optional MCP endpoint override and tool loading mode.
 */
export function apply(ctx, config = {}) {
  const url = typeof config.url === 'string' && config.url.trim() !== '' ? config.url.trim() : DEFAULT_URL
  const toolLoading = config.toolLoading === 'eager' ? 'eager' : 'on-demand'

  ctx.mcpManager.register(SERVER_NAME, {
    transport: 'streamable-http',
    url,
    oauth: { credentialKey: CREDENTIAL_KEY },
    toolLoading,
  })

  ctx.systemPrompt.section({
    name: SERVER_NAME,
    order: ctx.systemPrompt.getSectionOrder('MCP_SERVERS'),
    text: GUIDANCE,
  })

  ctx.inject(['mcpAccounts'], (scope) => {
    scope.effect(
      () => scope.mcpAccounts.register({ server: SERVER_NAME, packageName: PACKAGE_NAME, copy: COPY }),
      'viaim: Plugins page account',
    )
  })
}
