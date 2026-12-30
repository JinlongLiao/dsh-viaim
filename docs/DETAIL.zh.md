# viaim

viaim 通过官方 viaim MCP 服务把 DeepSeek Harness 连接到你的 viaim 录音记录。连接 viaim 账号后，Agent 可以查找录音、读取转写，以及读取已有的 AI 摘要。

## 连接账号

打开 **插件**，进入 viaim 插件详情页，点击 **连接 viaim**。浏览器会打开 viaim 授权页面，确认 `records:read` 权限后回到 DSH，页面会更新连接状态。

DSH 将授权保存在凭据服务中。退出登录会删除 DSH 保存的授权。如需在 viaim 一侧撤销授权，请通过 viaim 的账号或授权设置处理。

## 可以读取什么

MCP 服务提供八个只读工具：

- `viaim_list_records` — 查询最近的 viaim 录音；
- `viaim_list_records_by_time` — 按创建时间范围查询录音；
- `viaim_list_updated_records` — 查询最近更新的录音；
- `viaim_get_record` — 读取单条录音的详情和转写；
- `viaim_get_summary` — 读取单条录音已有的 AI 摘要；
- `viaim_list_listening_records` — 查询聆听记录；
- `viaim_list_fusion_records` — 查询融合录音；
- `viaim_list_uploaded_records` — 查询上传的音视频记录和文件。

DSH 中的工具名以 `mcp__viaim_records__` 开头，例如 `mcp__viaim_records__viaim_list_records` 用于查询最近录音。实际工具集合与参数以服务端当前返回的 MCP 工具列表为准。

列表项包含 `record_id`、`title`、`record_time` 和 `create_time`；更新列表还会返回 `updated_at` 与 `server_time`。读取转写时，如果服务端提供，可能返回临时 `file_url`。传入 `include_record_metadata=true` 时，响应还可能包含记录类型、融合分段、录音标记和句子信息。

插件还会注册 `viaim-records` Skill。Agent 在需要选择查询方式、按时间范围查询或处理分页时可以按需加载它；它不替代服务端当前的 MCP 工具 schema。

## 使用示例

- 列出我最近的 viaim 录音，显示标题和录音时间。
- 找出上周创建的 viaim 录音，按时间从早到晚排列。
- 搜索关于项目复盘的录音，读取已有 AI 摘要，提炼关键结论。
- 找到最近一次项目会议的录音，读取转写并整理纪要和待办，负责人、截止时间不明确就标注出来。
- 查看最近更新的 viaim 录音，列出标题和更新时间。

## 隐私

参见 [viaim 隐私政策](https://h.viaim.cn/pages/webstatic/viaim-privacy.html)。

## 限制

- 插件只读取已有的录音、转写和摘要，不修改、删除或新建这些内容。
- 连接依赖 OAuth 动态客户端注册，并在运行 DSH 的电脑上通过浏览器完成回调。
- 默认服务地址是 `https://yun.viaim.cn/center/mcp`。修改 `url` 后，已有授权与当前地址不再匹配，需要重新连接账号。
- 查询结果只来自已登录的 viaim 账号。空结果会按空结果展示，不视为连接错误。
