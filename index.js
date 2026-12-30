/**
 * viaim plugin for DeepSeek Harness.
 *
 * Registers viaim's hosted Streamable HTTP MCP server with the shared MCP
 * manager for this plugin's lifetime, adds a short model-facing note, and
 * contributes the viaim account section on the Plugins page while the account
 * registry runs. The manager owns the connection, OAuth authorization, stored
 * grants, and sign-out; this plugin never stores credentials itself.
 */

import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

/** Plugin name shown in diagnostics. */
export const name = 'viaim'

/** Host services that must exist before this plugin activates. */
export const inject = ['mcpManager', 'systemPrompt']

/** Fixed server namespace and credential record key, shared across reinstalls. */
const SERVER_NAME = 'viaim_records'
const CREDENTIAL_KEY = 'mcp-client/viaim'

/** Production endpoint of the viaim MCP server. */
const DEFAULT_URL = 'https://yun.viaim.cn/center/mcp'

/** npm package name used by the Plugins page to locate this bundle. */
const PACKAGE_NAME = 'dsh-viaim'

/** Skill name and routing description shown by DSH's skill catalog. */
const SKILL_NAME = 'viaim-records'
const SKILL_DESCRIPTION = '按关键词或创建时间查询 viaim 录音记录、会议转写、AI 摘要与最近更新，整理纪要和待办；明确的录音上下文中称记录为“文章”时也适用。不处理项目或空间管理。'

/** Model-facing note that explains the source of the `mcp__viaim_records__*` tools. */
const GUIDANCE = 'Tools named `mcp__viaim_records__*` come from the viaim plugin. In user-facing replies, call it the viaim plugin (viaim 插件 in Chinese), not MCP.'
  + ' These tools only read viaim recordings, transcripts, and existing AI summaries; they do not edit or delete anything.'
  + ' If no `mcp__viaim_records__*` tool appears in your tool list, viaim is not connected yet; ask the user to connect it on the viaim plugin page in Plugins.'

/** Builds one account string in every interface language DSH ships. */
const text = (en, zh, ja, es, fr, de, ru, pt) => ({ en, zh, ja, es, fr, de, ru, pt })

/** Absolute directory holding the skill entry and its on-demand references. */
const SKILL_DIR = fileURLToPath(new URL('./skills/viaim-records', import.meta.url))

/** Reads the packaged skill body without its front matter. */
function readSkillBody() {
  const source = readFileSync(fileURLToPath(new URL('./skills/viaim-records/SKILL.md', import.meta.url)), 'utf8')
  return source.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '').trim()
}

/** Account section copy for every interface language DSH ships. */
const COPY = {
  title: text('viaim account', 'viaim 账号', 'viaim アカウント', 'Cuenta de viaim', 'Compte viaim', 'viaim-Konto', 'Аккаунт viaim', 'Conta viaim'),
  connect: text('Connect viaim', '连接 viaim', 'viaim を接続', 'Conectar viaim', 'Connecter viaim', 'viaim verbinden', 'Подключить viaim', 'Conectar viaim'),
  activation: {
    title: text('Connect your viaim account', '连接 viaim 账号', 'viaim アカウントを接続', 'Conecte su cuenta de viaim', 'Connectez votre compte viaim', 'viaim-Konto verbinden', 'Подключите аккаунт viaim', 'Conecte sua conta viaim'),
    body: text(
      'The viaim plugin is on. Connect your viaim account to find recordings, transcripts, and existing AI summaries in conversations.',
      'viaim 插件已开启。连接 viaim 账号后，可以在对话中查找录音、转写和已有 AI 摘要。',
      'viaim プラグインがオンになりました。viaim アカウントを接続すると、会話の中で録音、文字起こし、既存の AI 要約を検索できます。',
      'El complemento de viaim está activado. Conecte su cuenta de viaim para buscar grabaciones, transcripciones y resúmenes de IA existentes en las conversaciones.',
      'Le plugin viaim est activé. Connectez votre compte viaim pour retrouver des enregistrements, des transcriptions et des résumés IA existants dans les conversations.',
      'Das viaim-Plugin ist aktiviert. Verbinden Sie Ihr viaim-Konto, um in Unterhaltungen Aufnahmen, Transkripte und vorhandene KI-Zusammenfassungen zu finden.',
      'Плагин viaim включён. Подключите аккаунт viaim, чтобы находить записи, расшифровки и существующие ИИ-сводки в беседах.',
      'O plugin viaim está ativado. Conecte sua conta viaim para encontrar gravações, transcrições e resumos de IA existentes nas conversas.',
    ),
  },
  detail: {
    disconnected: text(
      'Connect your viaim account to find recordings, transcripts, and existing AI summaries in conversations.',
      '连接 viaim 账号后，可以在对话中查找录音、转写和已有 AI 摘要。',
      'viaim アカウントを接続すると、会話の中で録音、文字起こし、既存の AI 要約を検索できます。',
      'Conecte su cuenta de viaim para buscar grabaciones, transcripciones y resúmenes de IA existentes en las conversaciones.',
      'Connectez votre compte viaim pour retrouver des enregistrements, des transcriptions et des résumés IA existants dans les conversations.',
      'Verbinden Sie Ihr viaim-Konto, um in Unterhaltungen Aufnahmen, Transkripte und vorhandene KI-Zusammenfassungen zu finden.',
      'Подключите аккаунт viaim, чтобы находить записи, расшифровки и существующие ИИ-сводки в беседах.',
      'Conecte sua conta viaim para encontrar gravações, transcrições e resumos de IA existentes nas conversas.',
    ),
    waitingBrowser: text(
      'The viaim authorization page is open. Confirm in viaim, then come back here to see the result.',
      '已打开 viaim 授权页面。在 viaim 中确认后，回到这里查看结果。',
      'viaim の認可ページを開きました。viaim で確認したら、ここに戻って結果を確認してください。',
      'La página de autorización de viaim está abierta. Confirme en viaim y luego vuelva aquí para ver el resultado.',
      'La page d’autorisation viaim est ouverte. Confirmez dans viaim, puis revenez ici pour voir le résultat.',
      'Die viaim-Autorisierungsseite ist geöffnet. Bestätigen Sie in viaim und kehren Sie dann hierher zurück, um das Ergebnis zu sehen.',
      'Страница авторизации viaim открыта. Подтвердите в viaim, затем вернитесь сюда, чтобы увидеть результат.',
      'A página de autorização do viaim está aberta. Confirme no viaim e depois volte aqui para ver o resultado.',
    ),
    authorizing: text(
      'Finishing authorization with viaim.',
      '正在与 viaim 完成授权。',
      'viaim での認可を完了しています。',
      'Completando la autorización con viaim.',
      'Finalisation de l’autorisation avec viaim.',
      'Die Autorisierung mit viaim wird abgeschlossen.',
      'Завершение авторизации в viaim.',
      'Concluindo a autorização com o viaim.',
    ),
    connecting: text(
      'Connecting to viaim.',
      '正在连接 viaim。',
      'viaim に接続しています。',
      'Conectando con viaim.',
      'Connexion à viaim.',
      'Verbindung zu viaim wird hergestellt.',
      'Подключение к viaim.',
      'Conectando ao viaim.',
    ),
    connected: text(
      'Connected to viaim. You can use the viaim tools in conversations.',
      '已连接 viaim，可在对话中使用 viaim 工具。',
      'viaim に接続しました。会話で viaim のツールを使用できます。',
      'Conectado a viaim. Puede usar las herramientas de viaim en las conversaciones.',
      'Connecté à viaim. Vous pouvez utiliser les outils viaim dans les conversations.',
      'Mit viaim verbunden. Sie können die viaim-Tools in Unterhaltungen verwenden.',
      'Подключено к viaim. Вы можете использовать инструменты viaim в беседах.',
      'Conectado ao viaim. Você pode usar as ferramentas do viaim nas conversas.',
    ),
    rejected: text(
      'viaim no longer accepts the current authorization. Connect again.',
      'viaim 不再接受当前授权，请重新连接。',
      'viaim は現在の認可を受け付けなくなりました。再度接続してください。',
      'viaim ya no acepta la autorización actual. Vuelva a conectar.',
      'viaim n’accepte plus l’autorisation actuelle. Reconnectez-vous.',
      'viaim akzeptiert die aktuelle Autorisierung nicht mehr. Verbinden Sie erneut.',
      'viaim больше не принимает текущую авторизацию. Подключитесь снова.',
      'O viaim não aceita mais a autorização atual. Conecte novamente.',
    ),
    scope: text(
      'The current authorization lacks the required permission. Confirm the records:read permission in viaim when you connect again.',
      '当前授权缺少所需权限。重新连接时，请在 viaim 中确认 records:read 权限。',
      '現在の認可には必要な権限が不足しています。再度接続するときに、viaim で records:read 権限を確認してください。',
      'A la autorización actual le falta el permiso necesario. Confirme el permiso records:read en viaim cuando vuelva a conectar.',
      'L’autorisation actuelle ne dispose pas de l’autorisation requise. Confirmez l’autorisation records:read dans viaim lors de la reconnexion.',
      'Der aktuellen Autorisierung fehlt die erforderliche Berechtigung. Bestätigen Sie die Berechtigung records:read in viaim, wenn Sie erneut verbinden.',
      'Текущей авторизации не хватает требуемого разрешения. Подтвердите разрешение records:read в viaim при повторном подключении.',
      'A autorização atual não tem a permissão necessária. Confirme a permissão records:read no viaim ao conectar novamente.',
    ),
  },
  signOut: {
    title: text('Sign out of viaim?', '退出 viaim 登录？', 'viaim からサインアウトしますか？', '¿Cerrar sesión en viaim?', 'Se déconnecter de viaim ?', 'Von viaim abmelden?', 'Выйти из viaim?', 'Sair do viaim?'),
    body: text(
      'This deletes the viaim authorization DSH saved, so conversations can no longer use viaim. To revoke the connection on the viaim side, use viaim\'s account or authorization settings.',
      '将删除 DSH 保存的 viaim 授权，之后对话中无法使用 viaim。如需在 viaim 一侧撤销连接，请通过 viaim 的账号或授权设置处理。',
      'DSH が保存した viaim の認可を削除します。以後、会話の中で viaim は使用できなくなります。viaim 側で接続を取り消すには、viaim のアカウントまたは認可設定を使用してください。',
      'Esto elimina la autorización de viaim que guardó DSH, por lo que las conversaciones ya no podrán usar viaim. Para revocar la conexión en el lado de viaim, use la configuración de cuenta o autorización de viaim.',
      'Cela supprime l’autorisation viaim enregistrée par DSH : les conversations ne pourront plus utiliser viaim. Pour révoquer la connexion côté viaim, utilisez les paramètres de compte ou d’autorisation de viaim.',
      'Dadurch wird die von DSH gespeicherte viaim-Autorisierung gelöscht, sodass Unterhaltungen viaim nicht mehr verwenden können. Um die Verbindung auf viaim-Seite zu widerrufen, verwenden Sie die Konto- oder Autorisierungseinstellungen von viaim.',
      'Сохранённая DSH авторизация viaim будет удалена, и беседы больше не смогут использовать viaim. Чтобы отозвать подключение на стороне viaim, воспользуйтесь настройками аккаунта или авторизации viaim.',
      'Isso exclui a autorização do viaim salva pelo DSH, e as conversas não poderão mais usar o viaim. Para revogar a conexão no lado do viaim, use as configurações de conta ou autorização do viaim.',
    ),
  },
  notice: {
    connected: text('viaim connected', 'viaim 已连接', 'viaim を接続しました', 'viaim conectado', 'viaim connecté', 'viaim verbunden', 'viaim подключён', 'viaim conectado'),
    signedOut: text('Signed out of viaim', '已退出 viaim 登录', 'viaim からサインアウトしました', 'Sesión de viaim cerrada', 'Déconnecté de viaim', 'Von viaim abgemeldet', 'Выполнен выход из viaim', 'Você saiu do viaim'),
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
    // OAuth dynamic client registration and PKCE are performed by DSH; only the
    // stable grant key and the read-only scope are declared here.
    oauth: { credentialKey: CREDENTIAL_KEY, scope: 'records:read' },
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

  // Skill loading is optional: headless profiles may not mount the skill registry.
  ctx.inject(['skills'], (scope) => {
    scope.effect(
      () => scope.skills.register({
        name: SKILL_NAME,
        description: SKILL_DESCRIPTION,
        source: 'runtime',
        provider: PACKAGE_NAME,
        resourceBase: { kind: 'directory', path: SKILL_DIR },
        content: readSkillBody(),
      }),
      'viaim: records skill',
    )
  })
}
