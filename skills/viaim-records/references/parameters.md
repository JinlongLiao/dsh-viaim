# 参数与字段

调用前以当前 `tools/list` 和目标工具 `inputSchema` 为准。本文件列出当前用户中心 MCP 的常用契约；字段、上限或默认值变化时按实际 Schema 使用。

## 工具与参数

| 工具 | 用途 | 参数 |
| --- | --- | --- |
| `viaim_list_records` | 最近记录、关键词搜索、通用类型筛选 | `keywords`、`page_tag`；当前 Schema 声明时可传 `record_types` |
| `viaim_list_records_by_time` | 按创建时间范围查询，可指定升序 | `keywords`、`page_tag`、`sort`、`start_ts`、`end_ts`、`record_types` |
| `viaim_list_updated_records` | 最近更新的增量查询 | 必填 `updated_after`；可传 `page_tag`、`record_types` |
| `viaim_list_listening_records` | 聆听（倾听）记录 | `keywords`、`page_tag`；类型由服务端固定，禁止传 `record_types` |
| `viaim_list_fusion_records` | 融合录音 | `keywords`、`page_tag`；类型由服务端固定，禁止传 `record_types` |
| `viaim_list_uploaded_records` | 上传的音视频记录和文件 | `keywords`、`page_tag`；类型由服务端固定，禁止传 `record_types` |
| `viaim_get_record` | 读取转写和记录级信息 | 必填 `record_id`；可传 `offset`、`include_record_metadata` |
| `viaim_get_summary` | 读取已有 AI 摘要，不生成新摘要 | 必填 `record_id`；可传 `offset` |

### 通用列表字段

- `keywords` 是最多 200 个 Unicode 码点的字符串；省略或仅空白时不过滤。用户要求搜索时不要清空关键词或静默截断。关键词变化后从第一页重新查询。
- `record_types` 是整数数组，省略或空数组默认排除聆听类型 8。可用的客户端类型：`0` 通话录音、`1` 媒体/音视频录音、`3` 现场录音、`4` 实时翻译与录音、`7` 融合录音、`8` 聆听记录（倾听）、`-2` 上传的录音、`-1` 上传文件。混查多种类型时使用当前 Schema 声明 `record_types` 的通用列表。
- 专用列表固定使用上述类型：聆听 `8`、融合 `7`、上传 `-2`/`-1`。不要根据标题猜测类型，也不要用 `keywords` 代替类型过滤。
- `viaim_list_records` 默认按创建时间倒序，返回 `records`、`page_tag`、`has_more`。
- `viaim_list_records_by_time` 的 `start_ts`、`end_ts` 都是 Unix 毫秒整数，分别为包含该时刻的创建时间下界、上界；首次省略 `start_ts` 不设下界，首次省略 `end_ts` 取服务端当前时间，返回本次使用的 `start_ts`、`end_ts`。`sort=0` 倒序（默认），`sort=1` 升序。二者满足 `start_ts <= end_ts`。用户只给日期时按其时区确定边界，时区不明且影响结果时先确认。
- `updated_after` 是必填的非负 Unix 毫秒整数，只查询严格晚于该时刻的更新，按更新时间倒序；续页保持该值不变。更新列表返回 `updated_at` 和 `server_time`；完整读完本轮后，才可用首个成功页的 `server_time` 推进下一轮水位。该工具不接受 `keywords`、`sort`、`start_ts` 或 `end_ts`。
- 不要自行添加 `page_size` 或其他未在 Schema 声明的字段。时间参数筛选的是创建时间或更新时间，不是录音内句子时间。

### 记录与详情字段

- 列表项包含 `record_id`、`title`、`record_time`（录音时间）；新节点还会返回 `create_time`（记录上云时间），旧节点在滚动发布期间可能尚未提供。两者都为 Unix 毫秒，不要混用或推断缺失值。更新时间见 `updated_at`。
- `viaim_get_record` 和 `viaim_get_summary` 使用真实 `record_id`，首次可省略 `offset`；续读时把上一成功页的 `next_offset` 作为整数 `offset`，`next_offset=-1` 表示结束。`found=false` 时不声称已取得正文。
- 仅当 `viaim_get_record` 当前输入 Schema 声明且需要记录级信息时传 `include_record_metadata: true`。按实际返回读取：`record_type`（整条记录的类型）、`type_range`（融合录音每段的 `start_time`、`end_time`、可选 `record_type`）、`mark_list`（录音标记的 `start_time`、`end_time`）。这些是整条记录的信息，文本续页重复返回时只展示一次；只查这些信息时无需续读正文。
- 详情在服务端启用文件地址或本次请求开启记录元数据时可能返回 `file_url`（临时原始音频或文件地址）；只在字段实际存在时引用，不自行拼接或承诺存在。
- 开启记录元数据时，详情还可能返回 `detail.text_section_list`，它是与当前文本页对应的句子列表，包含 `sentence_index` 和起止时间，并可能带 `sentence_id`、`paragraph_id`、`role_id`、`role_name`、`content`、`source_language`、`target_language`、`translation`、`source` 等可选字段。续读时保持 `include_record_metadata=true`；跨页同一句按 `sentence_index` 拼接，句子时间为录音内毫秒。缺失字段不臆造。
