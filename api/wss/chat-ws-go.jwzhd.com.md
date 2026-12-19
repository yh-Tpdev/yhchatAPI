---
url: /api/wss/chat-ws-go.jwzhd.com.md
---
> 本文章下所有 wss 请求地址均为 `wss://chat-ws-go.jwzhd.com/ws`

没写 请求/响应项目 表示不需要相关参数，使用以下功能前必须先链接 wss 并 **登录云湖账号** 。

如果登录失败或未登录直接发送数据，会返回"数据不合法"或其二进制格式或无任何响应。

本教程中未特别说明情况下 proto 的 `WSHeader` 均为以下部分:

<<< @src/full.proto#WSHeader {protobuf}

::: warning
请先在 proto 文件中添加 `import "google/protobuf/any.proto";` 以支持 Any 类型.\
此处使用的是 Protobuf 的 Wrapper,解析时请务必注意!Wrapper 结构如下:

<<< @src/full.proto#WSMessage {protobuf}

下述 ws 的 proto 结构均为不带 Wrapper 的结构.

:::

::: tip 本页 proto 的共用内容

命令

<<< @src/full.proto#Instruction1 {protobuf}

内容类型

<<< @src/full.proto#ContentType {protobuf}

消息内容

<<< @src/full.proto#Content {protobuf}

Bot 看板内容类型

<<< @src/full.proto#BotBoardContentType {protobuf}

:::

## 登录云湖账号

发送数据

```JSON
{
  "seq": "123123123123123123123", // 请求标识码，可以随便写
  "cmd": "login", // 为login，代表登录
  "data": {
    "userId": "123", // 登录用户ID
    "token": "nj104901-****-****-****-************",
    "platform": "windows", // 登录平台，只能为 windows，Web 等特定值,乱写云湖不认
    "deviceId": "123" //设备识别码，可随便写
  }
}
```

允许的平台

注：**大小写敏感，填写错误会导致登录失败**.

* `windows`
* `macos`
* `android`
* `linux`
* `ios`
* `fuchsia`
* `Web`

## 发送心跳包

发送数据

```JSON
{
  "seq": "123123123123123123123", // 请求标识码，可以随便写
  "cmd": "heartbeat", // 为heartbeat，代表心跳包
  "data": {}
}
```

返回数据

心跳包返回信息

<<< @src/full.proto#HeartbeatAckResponse {protobuf}

## 草稿同步

发送草稿同步

```JSON
{
  "seq": "123123123123123123123", // 请求标识码，可以随便写
  "cmd": "inputInfo", // 为inputInfo，代表发送草稿同步
  "data": {
    "chatId": "872440499", // 对象 ID
    "input": "测试草稿同步", // 草稿同步内容,会直接覆盖原有的草稿
    "deviceId": "123" // 设备 ID
  }
}
```

接收草稿同步

<<< @src/full.proto#MsgInput {protobuf}

## 推送消息

返回数据

<<< @src/full.proto#PushMessage {protobuf}

::: warning 客户端实现注意事项
因为发送消息时可以随便写 buttons 字段，因此客户端解析 `content.buttons` 时**必须**支持解析单层对象与嵌套数组混合的结构（如 `[{...}]`、`[[{...}]]`、`[{...}, [{...}]]`），并支持屏蔽/忽略无效或错误结构（非合法 JSON、非数组、缺失必要字段或字段类型错误等），不要因为错误的结构导致炸解析。
:::

## 编辑消息接收

!!和推送消息可以共用.!!

返回数据

<<< @src/full.proto#PushMessage {protobuf}

## 接受邀请消息

::: tip 提示
本项只提供了“有人邀请我”的这种状态，并没有提供相关信息，如邀请人、群聊 ID 等，建议配合邀请列表进行使用。
:::

返回数据

<<< @src/full.proto#InviteApplyResponse {protobuf}

## 流式消息

::: tip
流式消息第一个推送是 `push_message`,后续才是 `stream_message`,需要将 `text` 里面的内容追加到消息内容后面.
:::

返回数据

<<< @src/full.proto#StreamMessage {protobuf}

## 语音/音视频事件推送

对应 cmd: `live_*`（例如 `live_video_user_hang_up`）

返回数据

<<< @src/full.proto#LiveMessage {protobuf}

## 机器人看板更新推送

对应 cmd: `bot_board_message`、`bot_board_message_dismiss`

返回数据

<<< @src/full.proto#BotBoardMessage {protobuf}

## 封禁消息推送

老冯啊老冯,你咋写的?啥东西都能往 PushMessage 里面丢,下回要不把你全家也丢进去.

返回数据

<<< @src/full.proto#PushMessage {protobuf}

## 文件发送/私聊语音

对应 cmd: `file_send_message`

返回数据

<<< @src/full.proto#FileSend {protobuf}

## 风险警告

对应 cmd: `risk_warning`

返回数据

<<< @src/full.proto#RiskWarningMessage {protobuf}

## 群语音邀请

对应 cmd: `group_live_invite_add`

返回数据

<<< @src/full.proto#LiveInviteMessage {protobuf}

## 通用消息

对应 cmd: `new`、`bye`、`offer`、`answer`、`candidate`、`leave`、`keepalive`

返回数据

<<< @src/full.proto#CommonMessage {protobuf}

## 更新会话名称

对应 cmd: `updateChatName`。**注：未上线功能**

返回数据

<<< @src/full.proto#UpdateChatName {protobuf}

## 更新会话头像

对应 cmd: `updateChatAvatar`。**注：未上线功能**

返回数据

<<< @src/full.proto#UpdateChatAvatar {protobuf}
