---
url: /api/bot/介入准备/MCP 接入.md
---
# MCP 接入 (/getting-started/mcp)

# 机器人 MCP \[#机器人-mcp]

MCP 让支持该协议的 AI 客户端调用云湖机器人能力。入口为 `https://chat-go.jwzhd.com/mcp`，采用 Streamable HTTP。凭证复用机器人 token：

```http
Authorization: Bearer <机器人token>
```

在支持远程 MCP 和自定义 HTTP 请求头的客户端中填写上述地址和请求头。
不要把 token 放在 URL、工具参数或对话中。此入口使用固定 Bearer 凭证，
未提供 OAuth 授权发现；只支持 OAuth 的客户端需要后续增加授权服务。
重置机器人 token 后，客户端也需要更新凭证。每个请求重新检查 token。

## 工具 \[#工具]

| 工具                   | 参数                                                             | 行为                                          |
| -------------------- | -------------------------------------------------------------- | ------------------------------------------- |
| send\_message        | recvId, recvType, contentType, text；可选 parentId, notifyLevel   | 发送文本或 Markdown                              |
| edit\_message        | recvId, recvType, msgId, contentType, text                     | 编辑消息                                        |
| recall\_message      | recvId, recvType, msgId                                        | 撤回消息                                        |
| list\_messages       | recvId, recvType；可选 messageId, limit                           | 默认最近 20 条，最多 100 条                          |
| get\_bot\_info       | 无                                                              | 只读：查询当前机器人信息、停用与封禁状态                        |
| list\_bot\_groups    | 可选 page、size                                                   | 只读：查询所在群，page 默认1、最大1000000；size 默认20、最大100 |
| list\_group\_members | groupId；可选 page、size                                           | 只读：分页获取成员基本信息，需成员列表授权，包含隐藏成员                |
| get\_group\_info     | groupId                                                        | 只读：查询群资料、封禁状态和当前机器人管理权限                     |
| list\_group\_tags    | groupId                                                        | 查询群标签                                       |
| set\_board           | recvId, recvType, contentType, content；可选 memberId, expireTime | 设置会话看板，文本、Markdown 或 HTML                   |
| dismiss\_board       | recvId, recvType；可选 memberId                                   | 撤销相同范围的看板                                   |
| mute\_group\_member  | groupId, userId, gag                                           | 禁言秒数：600、3600、21600、43200；0解除，-1永久          |
| create\_group\_tag   | groupId, tag；可选 color, desc, sort                              | 创建标签                                        |
| update\_group\_tag   | groupId, tag, color, desc, sort；可选 newTag                      | 完整更新标签属性                                    |
| delete\_group\_tag   | groupId, tag                                                   | 删除标签                                        |
| assign\_group\_tag   | groupId, tag, userId                                           | 为群成员关联标签                                    |
| unassign\_group\_tag | groupId, tag, userId                                           | 取消成员标签关联                                    |

标签名称最多9个字符；颜色为空字符串或 `#RRGGBB`。
更新标签时 color、desc、sort 必须显式提供，避免遗漏参数清空属性。
禁言和标签管理需要群内赋予机器人相应权限。
看板 memberId 省略时作用于整个会话，指定时作用于该群成员；撤销时需使用相同范围。

调用例子：

```json
{"name":"mute_group_member","arguments":{"groupId":"群ID","userId":"用户ID","gag":600}}
```

```json
{"name":"create_group_tag","arguments":{"groupId":"群ID","tag":"管理员","color":"#FF8800","desc":"管理团队","sort":0}}
```

recvType 为 group 或 user；contentType 为 text 或 markdown。
notifyLevel 为 0（不提醒）、1（提醒）、2（提醒并推送），默认 0。
list\_messages 沿用原 API 的倒序及锚点包含规则，最终结果不超过 limit。
使用结果中最旧的消息 ID 继续查询时，客户端应按消息 ID 去重。
现有历史可见性、群关系、操作权限、封禁检查及限流规则仍然生效。

成功结果包含原 API 的 code/msg/data，并同时返回 structuredContent 和 JSON 文本。
业务失败设置 isError=true；无效凭证返回 HTTP 401。
发送没有新增幂等保证，超时后重试前应确认是否已经发送。

## 新增成员管理工具 \[#新增成员管理工具]

| 工具                         | 必填参数            | 行为                    |
| -------------------------- | --------------- | --------------------- |
| remove\_group\_member      | groupId, userId | 移除群成员，需要移除成员权限，不能移除群主 |
| set\_group\_message\_types | groupId, type   | 设置群消息类型限制，需要编辑群信息权限   |
| remove\_bot\_follower      | userId          | 移除该用户对当前机器人的关注关系      |

set\_group\_message\_types 的 type 沿用开放 API，为英文逗号分隔字符串，不含空格。
支持 text,image,markdown,file,post,expression,html,video,audio,liveAudio；
传空字符串清除限制。type 必须显式提供，避免遗漏参数误清除限制。
remove\_bot\_follower 沿用现有 GET API，并在请求 JSON 正文中传 userId。

```json
{"name":"remove_group_member","arguments":{"groupId":"群ID","userId":"用户ID"}}
```

```json
{"name":"set_group_message_types","arguments":{"groupId":"群ID","type":"text,image"}}
```

```json
{"name":"remove_bot_follower","arguments":{"userId":"用户ID"}}
```

## 客户端配置 \[#客户端配置]

在支持远程 MCP 和自定义请求头的客户端中添加以下连接：

| 配置项   | 内容                                                             |
| ----- | -------------------------------------------------------------- |
| 名称    | 云湖机器人                                                          |
| 传输类型  | Streamable HTTP                                                |
| URL   | <https://chat-go.jwzhd.com/mcp> |
| 请求头名称 | Authorization                                                  |
| 请求头值  | Bearer 你的机器人token                                              |

支持以下配置结构的客户端可参考此示例，字段以具体客户端要求为准：

```json
{
  "mcpServers": {
    "yhchat-bot": {
      "url": "https://chat-go.jwzhd.com/mcp",
      "headers": {
        "Authorization": "Bearer 你的机器人token"
      }
    }
  }
}
```

连接后可直接告诉 AI：

* 查询群 ID 为 `123456` 的最近 20 条消息并整理讨论内容。
* 给群 `123456` 发送 Markdown 消息“**通知**：明天上午十点开会”，不提醒成员。
* 为群 `123456` 创建标签“管理员”，颜色为 `#FF8800`。
* 将群 `123456` 中用户 `654321` 禁言十分钟。

可先用 list\_bot\_groups 获取机器人所在群及群 ID，再用 get\_group\_info 检查群资料和当前机器人权限。当前没有群名称搜索工具；用户操作仍需准确的用户 ID。
重置机器人 token 后需要更新客户端凭证。

## HTTP 调试 \[#http-调试]

所有工具均通过 `/mcp` 的 JSON-RPC 请求调用；不需要直接请求各工具对应的 REST 路径。
下面使用当前无状态服务查询工具列表：

```bash
export MCP_URL='https://chat-go.jwzhd.com/mcp'
export BOT_TOKEN='你的机器人token'

curl "$MCP_URL" \
  -H "Authorization: Bearer $BOT_TOKEN" \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  --data-binary '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

查询最近消息：

```bash
curl "$MCP_URL" \
  -H "Authorization: Bearer $BOT_TOKEN" \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  --data-binary '{
    "jsonrpc":"2.0",
    "id":2,
    "method":"tools/call",
    "params":{
      "name":"list_messages",
      "arguments":{"recvId":"你的群ID","recvType":"group","limit":20}
    }
  }'
```

以下示例为 tools/call 的 params，可用相同方式放入 JSON-RPC 请求：

```json
{
  "name":"set_board",
  "arguments":{
    "recvId":"你的群ID",
    "recvType":"group",
    "contentType":"html",
    "content":"<b>会议通知</b>",
    "expireTime":1800000000
  }
}
```

```json
{
  "name":"update_group_tag",
  "arguments":{
    "groupId":"你的群ID",
    "tag":"管理员",
    "newTag":"管理团队",
    "color":"#FF8800",
    "desc":"负责群内管理",
    "sort":0
  }
}
```

## 权限与错误处理 \[#权限与错误处理]

* 所有 ID 为字符串；机器人须加入目标群，私聊用户须已添加机器人。
* 禁言需要机器人具有禁言权限；移除群成员需要移除成员权限，且不能移除群主。
* 群标签修改需要标签管理权限；群消息类型限制需要编辑群信息权限。
* 消息查询受群历史可见性限制；消息编辑须匹配机器人发送者与目标会话。
* HTTP 401 表示凭证无效或已撤销；工具返回 isError 为 true 时，查看 content 或 structuredContent 中的业务错误。
* code 为 1 表示业务成功；1002 为参数错误，1003 为未授权，1004 为机器人封禁，1005 为会话封禁，1007 为限流；其他失败可能返回 -1。

详见[服务端错误码](./server-error-codes)。查询每次最多100条；分页时按消息ID去重。
当前发送和编辑工具仅接受 text、markdown；HTML 目前用于 set\_board，不能据此推断 send\_message 也支持 HTML。
当前没有媒体上传、批量发送、全局看板和流式发送工具。
自建服务需将 `/mcp` 转发至应用并保留 Authorization 请求头。

## 查询机器人与群信息 \[#查询机器人与群信息]

三个工具均为只读，凭证沿用 Authorization 头，不要传入 token 或 botId 参数。

```json
{"name":"get_bot_info","arguments":{}}
```

```json
{"name":"list_bot_groups","arguments":{"page":1,"size":20}}
```

```json
{"name":"get_group_info","arguments":{"groupId":"123456"}}
```

get\_bot\_info 仅返回当前机器人；list\_bot\_groups 仅列出机器人当前已加入且未解散的群。
get\_group\_info 不要求管理权限，但机器人须仍在目标群中，且群未解散。
返回的 permissions 包含编辑群信息、禁言、移除成员、标签管理和获取成员列表五项权限，数值为 0/1。
msgTypeLimit 为逗号分隔的数字 ID，空字符串表示无限制，与 set\_group\_message\_types 的英文类型参数不同。
停用或封禁状态不影响这三个只读工具查询；实际写操作仍执行原有业务校验。

完整返回字段见[获取机器人信息](/bot-management/bot-info)、
[获取机器人所在群列表](/bot-management/bot-groups)和[获取群信息](/group-management/group-info)。

## 查询群成员列表 \[#查询群成员列表]

list\_group\_members 为只读工具。
群主或管理员须在群内机器人权限管理中开启“允许获取群成员列表”（allowGetGroupMembers），默认关闭。
开启后即使群设置隐藏成员，机器人也可读取完整名单；关闭后后续请求被拒绝，退出后重新加入需重新授权。
仅有禁言、移除成员等权限不足以读取成员列表。

```json
{"name":"list_group_members","arguments":{"groupId":"123456","page":1,"size":20}}
```

page 默认1，范围1–1000000；size 默认20，范围1–100。
返回 list、total、page、size；每位成员仅包含 userId、nickname、groupNickname、avatarUrl、userLevel。
未获得授权或群不可访问返回1003；此工具已接入限流，触发时返回1007。
详见[获取群成员列表](/group-management/group-members)。
