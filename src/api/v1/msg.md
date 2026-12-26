---
title: msg
---

未特别说明情况下请求域名均为 `https://chat-go.jwzhd.com`  
没写请求/响应项目表示不需要相关参数.

::: tip 本页 proto 的共用字段

消息内容

<<< @src/full.proto#Content {protobuf}

发送者信息

<<< @src/full.proto#Sender {protobuf}

命令信息

<<< @src/full.proto#Instruction1 {protobuf}

标签信息

<<< @src/full.proto#TagGroup {protobuf}

媒体信息

<<< @src/full.proto#MediaInfo {protobuf}

:::

## 发送信息

POST /v1/msg/send-message

请求头:

| 名称  | 必须 | 备注 |
| ----- | ---- | ---- |
| token | 是   | 无   |

请求体:  

<<< @src/full.proto#MsgSendRequest {protobuf}

:::: details 发送消息指引

### 任何消息

下面说的各种消息是需要额外注意/填写部分,填写内容建议看 proto 的注释.

必填:

- `msg_id` # 可以使用 `uuid.uuid4.hex()` 生成一个.
- `chat_id`
- `chat_type`
- `content_type` # 按照实际填写

可选:

- `content.at`
- `content.buttons` # 按钮 JSON 字符串，详见下方「按钮 JSON 结构」说明（部分消息填写此项会非常生草）
- `parent_id` # 服务端会自动忽略无效的 `msg_id`,部分消息不支持
- `content.parent` # 可以自定义,服务端不校验,格式: `用户名: 消息内容`
- `content.parent_img_name` # 填写图片 URL(例如说 test.jpg)
- `content.parent_video_url` # 填写引用视频 URL,示例同上
- `instruction_id`

#### 按钮 JSON 结构（`content.buttons`）

`content.buttons` 为 JSON 字符串，数组元素可以是**单个按钮对象**，也可以是**按钮对象数组（一行多个按钮）**，实际收到的结构可能是 `[{...}]`、`[[{...}]]` 或两者混合：

```json
[
  {
    "text": "打开链接",
    "actionType": 1,
    "url": "https://example.com"
  },
  [
    {
      "text": "复制内容",
      "actionType": 2,
      "value": "copy-text"
    },
    {
      "text": "点击汇报",
      "actionType": 3,
      "value": "report-value"
    }
  ]
]
```

- `text`：按钮显示文本
- `actionType`：按钮动作类型
  - `1`：跳转链接（配合 `url`）
  - `2`：复制文本（配合 `value`）
  - `3`：点击汇报（配合 `value`，点击后调用 `POST /v1/msg/button-report` 上报）
- `url`：`actionType = 1` 时跳转的链接
- `value`：`actionType = 2` 或 `3` 时的复制内容或上报值

::: warning 客户端实现注意事项
因为发送消息时可以随便写 buttons 字段，因此客户端解析 `content.buttons` 时**必须**支持解析单层对象与嵌套数组混合的结构（如 `[{...}]`、`[[{...}]]`、`[{...}, [{...}]]`），并支持屏蔽/忽略无效或错误结构（非合法 JSON、非数组、缺失必要字段或字段类型错误等），不要因为错误的结构导致炸解析。
:::

::: tabs
@tab:active 文本类消息

此处文本类消息指 `普通文本`,`html 消息`,`markdown 消息`.
必填:

- `content.text`

@tab 图片消息

必填:

- `content.image_url`

@tab 文件消息

必填:

- `content.file_url` # 直接填文件 URL,例如 123.bin
- `content.file_size` # 文件大小,服务端不校验,建议如实填写

@tab 视频消息

必填:

- `content.video_url` # 直接填视频 URL,例如 123.mp4

@tab 语音消息

必填:

- `content.audio_url` # 语音文件 URL(例如说 test.m4a)
- `content.audio_duration` # 语音时长,服务端不校验,建议按照实际填写

注: 服务端会忽略引用消息相关的参数.

@tab 个人收藏表情

必填:

- `content.image_name`
- `content.expression_id` # 注意 proto 中此项为 str 类型,服务端不校验,建议如实填写否则会导致无法添加/添加表情和图片不一致等问题

@tab 表情包表情

必填:

- `content.image_name`
- `content.sticker_id` # 表情 ID,服务端不校验,建议如实填写,否则会出现不一致/无法添加等问题
- `content.sticker_pack_id` # 表情包 ID,服务端不校验,建议如实填写否则会出现不一致/无法预览等问题

@tab 文章消息

建议使用 community 的转发文章 API 而不是手动填写,手动填写容易出问题.

@tab 表单消息

必填:

- `content.form_json` # 具体内容自己抓包看吧

## 表单消息发送小指引

使用 [v1/group/bot-list](group.html#获取群机器人列表) 获取机器人表单
找到一个你想要调用的机器人，提取其字段3（Instruction_data）一个数据组内的字段10，这是发送表单消息需要的，示例：

```json
[
  {
    "key": 0,
    "type": "radio",
    "title": "Radio 单选框",
    "propsValue": {
      "label": "Radio 单选框标签",
      "options": "Radio 单选框选项，全部指令类型的选项使用#分割"
    },
    "props": [
      {
        "type": "label",
        "name": "标签",
        "value": ""
      },
      {
        "type": "options",
        "name": "选项",
        "placeholder": "用#分割，如：北京#上海#天津",
        "value": ""
      }
    ],
    "id": "bodnzx"
  },
  {
    "key": 1,
    "type": "input",
    "title": "Input 输入框",
    "propsValue": {
      "label": "Input 输入框标签",
      "defaultValue": "Input 输入框默认内容",
      "placeholder": "Input 输入框占位文本"
    },
    "props": [
      {
        "type": "label",
        "name": "标签",
        "value": ""
      },
      {
        "type": "defaultValue",
        "name": "默认内容",
        "value": ""
      },
      {
        "type": "placeholder",
        "name": "占位文本",
        "value": ""
      }
    ],
    "id": "kfumpw"
  },
  {
    "key": 2,
    "type": "switch",
    "title": "Switch 开关",
    "propsValue": {
      "label": "Switch 开关标签",
      "defaultValue": "Switch 开关默认状态，0-关闭，1-开启"
    },
    "props": [
      {
        "type": "label",
        "name": "标签",
        "value": ""
      },
      {
        "type": "defaultValue",
        "name": "默认状态",
        "placeholder": "1：默认打开，0：默认关闭",
        "value": ""
      }
    ],
    "id": "rpzjmd"
  },
  {
    "key": 4,
    "type": "textarea",
    "title": "textarea 多行输入框",
    "propsValue": {
      "label": "textarea 多行输入框标签",
      "placeholder": "textarea 多行输入框占位文本"
    },
    "props": [
      {
        "type": "label",
        "name": "标签",
        "value": ""
      },
      {
        "type": "placeholder",
        "name": "占位文本",
        "value": ""
      }
    ],
    "id": "uqojdl"
  },
  {
    "key": 5,
    "type": "select",
    "title": "Select 选择器",
    "propsValue": {
      "label": "Select 选择器标签",
      "options": "Select 选择器选项"
    },
    "props": [
      {
        "type": "label",
        "name": "标签",
        "value": ""
      },
      {
        "type": "options",
        "name": "选项",
        "placeholder": "用#分割，如：北京#上海#天津",
        "value": ""
      }
    ],
    "id": "pqnhhd"
  }
]
```

先来看看第一个，这是Radio单选框，其中有两个选项（options），分别是 "Radio 单选框选项，全部指令类型的选项使用" 和 "分割"，选择其中一种，就用 "分割" 作为表单请求

然后取里面的id（bodnzx），作为代表这一项设置选项（Radio单选框）的id

:::

## 下面是请求表单值内部分属性的解析

::: warning

注意，JSON对象（一个对象把整个属性包起来的，如示例内的bodnzx，不是id内的），就叫JSON对象

:::

::: details type详情

云湖的type分为 "radio" "input" "switch" "textarea" "select" 这几项，

其中 "radio" "select" 是需要 "selectIndex" "selectValue" 这两个键的，不需要value

当使用 "switch"（开关）时，对应value值就为 `true` 或 `false`

:::

::: details label详情

对应项的名称，不填可能会造成一些不良影响

:::

::: details selectIndex详情

这个根据你选择的是第几项，就填第几项-1（第一项对应0，第二项对应1，以此类推）

:::

::: details value详情

这个就是刚才提到的options，在options自行选一个项填入

当使用 "switch"（开关）时，对应value值就为 `true` 或 `false`

:::

::: details selectValue详情

和 value 相同

:::

### 下面是示例完整请求（需压缩成行）

```JSON
{
  "bodnzx": {
    "id": "bodnzx",
    "type": "radio",
    "label": "Radio 单选框标签",
    "selectIndex": 1,
    "selectValue": "分割"
  },
  "kfumpw": {
    "id": "kfumpw",
    "type": "input",
    "label": "Input 输入框标签",
    "value": "fdsgg默认内容hhhhhh"
  },
  "rpzjmd": {
    "id": "rpzjmd",
    "type": "switch",
    "label": "Switch 开关标签",
    "value": true
  },
  "uqojdl": {
    "id": "uqojdl",
    "type": "textarea",
    "label": "textarea 多行输入框标签",
    "value": "extrasdad"
  },
  "pqnhhd": {
    "id": "pqnhhd",
    "type": "select",
    "label": "Select 选择器标签",
    "selectIndex": 0,
    "selectValue": "Select 选择器选项"
  }
}
```

:::

::::

响应体:

<<< @src/full.proto#MsgSendResponse {protobuf}

## 编辑消息

POST /v1/msg/edit-message

::: warning
云湖会限制一些编辑,例如说你不能把文本消息编辑为语音消息等.  
:::

!!其实云湖的编辑消息和发送消息的 proto 可以共用,只需要 msg_id 改成要编辑的消息即可.!!

请求头:

| 名称  | 必须 | 备注              |
| ----- | ---- | ----------------- |
| token | 是   | 消息发送者的Token |

请求体:

懒得改名了,就这样吧

<<< @src/full.proto#MsgSendRequest {protobuf}

响应体:

<<< @src/full.proto#ThinResponse {protobuf}


## 按消息序列列出消息（不包含指定消息）

POST /v1/msg/list-message-by-seq

::: warning
由于没有所有消息情况,因此此处响应相关内容(尤其是指令等测试群不常见部分)可能会有缺失/错误,见谅.同时建议参照 proto 文件理解相关内容.也欢迎来 PR 补充.  
距离最新消息大于 30 个只会返回最新消息,不会返回指定 `msgSeq` 之前的消息.
:::

请求头:

| 名称  | 必须 | 备注 |
| ----- | ---- | ---- |
| token | 是   | 无   |

请求体:

通过消息序列列出消息

<<< @src/full.proto#MsgListBySeqRequest {protobuf}

响应体:

<<< @src/full.proto#MsgListBySeqResponse {protobuf}

## 列出消息

POST /v1/msg/list-message

::: warning
由于没有所有消息情况,因此此处响应相关内容(尤其是指令等测试群不常见部分)可能会有缺失/错误,见谅.同时建议参照 proto 文件理解相关内容.也欢迎来 PR 补充.  
:::

请求头:

| 名称  | 必须 | 备注 |
| ----- | ---- | ---- |
| token | 是   | 无   |

请求体:

<<< @src/full.proto#MsgListRequest {protobuf}

响应体:  
列出的是指定消息 ID 前的消息.

<<< @src/full.proto#MsgListResponse {protobuf}

## 按消息ID列出消息（包含消息id指定的消息）

POST /v1/msg/list-message-by-mid-seq

::: warning
由于没有所有消息情况,因此此处响应相关内容(尤其是指令等测试群不常见部分)可能会有缺失/错误,见谅.同时建议参照 proto 文件理解相关内容.也欢迎来 PR 补充.  
:::

::: tip
此接口和 list-message 的区别在于此接口获取到的消息包含请求的消息 ID 的消息内容. 实际获取到的消息数量是请求消息数量+1
:::

请求头:

| 名称  | 必须 | 备注 |
| ----- | ---- | ---- |
| token | 是   | 无   |

请求体:

<<< @src/full.proto#MsgListBySeqRequest {protobuf}

响应体:

<<< @src/full.proto#MsgListBySeqResponse {protobuf}


## 获取信息历史编辑内容

POST /v1/msg/list-message-edit-record

请求头:

| 名称  | 必须 | 备注 |
| ----- | ---- | ---- |
| token | 是   | 空   |

请求体：

```JSON
{
  "msgId": "12312312312312312312312313", // 信息 ID
  "size": 10, // 获取的历史编辑内容数
  "page": 1 // 页面数
}
```

响应体：

```JSON
{
  "code": 1,
  "data": {
    "list": [
      {
        "id": 1018684, // 信息编辑 ID
        "msgId": "123123123123123123123123", // 信息 ID
        "contentType": 1, // 信息类别
        "contentOld": "{\"text\":\"测试原始编辑文本\"}", // 信息文本，转义后 json 数据
        "createTime": 1231231231230, // 信息创建时间戳
        "msgTime": 1231231231230 // 编辑时间戳
      }
      // ...
    ],
    "total": 1 // 历史编辑总数
  },
  "msg": "success"
}
```

## 发送按钮点击事件（按钮上报）

POST /v1/msg/button-report

点击消息中 `actionType = 3` 的按钮时调用此接口向服务端上报按钮点击事件，服务端会将事件转发给对应的机器人。

::: tip

即使 `msg_id` 和 `value` 写错,机器人也能收到上报,但可能会引发机器人行为错误.

:::

请求头:

| 名称  | 必须 | 备注 |
| ----- | ---- | ---- |
| token | 是   | 空   |

请求体:

<<< @src/full.proto#ButtonReportRequest {protobuf}

| 字段        | 类型          | 说明                                                   |
| ----------- | ------------- | ------------------------------------------------------ |
| `header`    | RequestHeader | 请求头（可不填）                                       |
| `msg_id`    | string        | 按钮所属消息的 ID                                      |
| `chat_type` | ChatType      | 会话类型（`1`-用户，`2`-群聊，`3`-机器人）             |
| `chat_id`   | string        | 会话 ID（群聊填群 ID，私聊机器人填机器人 ID）          |
| `sender_id` | string        | 按钮所属消息的发送者 ID（机器人 ID）                   |
| `value`     | string        | 被点击按钮的 `value`                                   |

响应体:

<<< @src/full.proto#ThinResponse {protobuf}


## 撤回信息

POST /v1/msg/recall-msg

请求头:

| 名称  | 必须 | 备注 |
| ----- | ---- | ---- |
| token | 是   | 空   |

请求体:

<<< @src/full.proto#RecallMsg {protobuf}

响应体:

<<< @src/full.proto#ThinResponse {protobuf}


## 批量撤回消息

POST /v1/msg/recall-msg-batch

请求头:

| 名称  | 必须 | 备注 |
| ----- | ---- | ---- |
| token | 是   | 空   |

请求体:

<<< @src/full.proto#RecallMsg {protobuf}

响应体:

<<< @src/full.proto#ThinResponse {protobuf}


## 文件消息下载记录

POST /v1/msg/file-download-record

请求头:

| 名称  | 必须 | 备注 |
| ----- | ---- | ---- |
| token | 是   | 空   |

请求体:

```JSON
{
  "msgId": "5040d27fc975416680a14e5a1b37ef06", // 文件消息 id
  "downloadPath": "/storage/emulated/0/Download/云湖/恶臭(1).txt" // 下载路径
}
```

响应体：

```JSON
{
  "code": 1,
  "msg": "success"
}
```

## 转发消息

POST v1/msg/msg-forward

请求头:

| 名称  | 必须 | 备注 |
| ----- | ---- | ---- |
| token | 是   | 空   |

请求体:

```JSON
{
  "msgId": "e22342a5a1a54f03bc3xxxxxxxxxxxx", // 被转发的消息 msgId
  "chatType": 2, // 被转发消息的会话类型
  "receive": [
    {
      "chatId": "1234567", // 要转发到的会话 id
      "chatType": 1 // 要转发到的会话类型
    }
  ]
}
```

响应体：

```JSON
{
  "code": 1,
  "msg": "success"
}
```

## 获取消息列表内的图片

POST v1/msg/pic-list-message-by-mid-seq

请求头:

| 名称  | 必须 | 备注 |
| ----- | ---- | ---- |
| token | 是   | 空   |

请求体：

<<< @src/full.proto#PicListMsgByMidSeqRequest {protobuf}

响应体：

<<< @src/full.proto#MsgListBySeqResponse {protobuf}

## 删除消息

```http request
POST /v1/msg/delete
```

此处是长按消息-删除请求的 API,不是撤回消息的 API.

请求头：

| 名称  | 必须 | 备注 |
| ----- | ---- | ---- |
| token | 是   | 无   |

请求体：

```JSON
{
  "chatId": "123", // 聊天 ID
  "msgId": "123", // 消息 ID
  "chatType": 1 // 聊天类型
}
```

响应体：

```JSON
{
  "code": 1,
  "msg": "success"
}
```

## 触发A2UI表单提交信息

```http request
POST /v1/msg/a2ui-form-report
```

请求头：

| 名称  | 必须 | 备注 |
| ----- | ---- | ---- |
| token | 是   | 无   |

请求体：

```JSON
{
  "msgId": "123", // 触发事件的信息ID
  "chatType": 3, // 触发对象的来源类别，为A2UI信息原来在哪，例如机器人触发则为3
  "chatId": "123123", // 触发对象的来源ID，为A2UI信息原来在哪，例如机器人ID为123123触发
  "senderId": "123123123123", // 触发提交信息的原始发送者ID
  "actionName": "testA2UIName", // A2UI信息中表单提交设置的name名称
  "sourceComponentId": "testId", // A2UI信息中表单提交设置的id名称
  "formContext": { // 该项为需要提交的数据
    "subLink": "https://..." // 例如提交一个为数组名为subLink值为https://...的数据
  },
  "interactionJson": "{\"version\":\"v0.9\",\"action\":{\"name\":\"testA2UIName\",\"sourceComponentId\":\"testId\",\"timestamp\":\"1234-12-25T16:28:56.403510\",\"context\":{\"subLink\":\"https://...\"},\"surfaceId\":\"testA2UIName\"}}" // 是触发表单提交A2UI信息的一些基础信息，大部分为原始A2UI信息的部分
}
```

响应体：

```JSON
{
  "code": 1,
  "data": {
    "actionName": "testA2UIName", // A2UI信息中表单提交设置的name名称
    "chatId": "123123", // 触发对象的来源ID，为A2UI信息原来在哪，例如机器人ID为123123触发
    "chatType": 3, // 触发对象的来源类别，为A2UI信息原来在哪，例如机器人触发则为3
    "formContext": { // 该项为提交的数据，服务器返回用于确认提交客户端提交的数据
      "subLink": "https://..." // 提交一个为数组名为subLink值为https://...的数据
    },
    "interactionJson": "{\"version\":\"v0.9\",\"action\":{\"name\":\"testA2UIName\",\"sourceComponentId\":\"testId\",\"timestamp\":\"1234-12-25T16:28:56.403510\",\"context\":{\"subLink\":\"https://...\"},\"surfaceId\":\"testA2UIName\"}}" // 是触发表单提交A2UI信息的一些基础信息，大部分为原始A2UI信息的部分
    "msgId": "123", // 触发事件的信息ID
    "senderId": "123123123", // 触发提交信息的原始发送者ID
    "sourceComponentId": "testId", // A2UI信息中表单提交设置的id名称
    "timestamp": 123123123123, // 服务器返回触发该时间的事件
    "uid": "123" // 为触发用户的ID
  },
  "msg": "success"
}
```

## 语音转文字

```http request
POST /v1/msg/audio-to-text
```

请求头：

| 名称  | 必须 | 备注 |
| ----- | ---- | ---- |
| token | 是   | 无   |

请求体：

```JSON
{
  "chatType":3, // 会话类型
  "chatId":"62518108", // 会话Id
  "msgId":"msgid" // 对应语音消息的msgId
}
```

响应头:

|               名称               |                                                           内容                                                           |               备注               |
| :------------------------------: | :----------------------------------------------------------------------------------------------------------------------: | :------------------------------: |
|           Content-Type           |                                                    text/event-stream                                                     |                无                |
|          Cache-Control           |                                                         no-cache                                                         |                无                |
|        Transfer-Encoding         |                                                         chunked                                                          |                无                |
| Access-Control-Allow-Credentials |                                                           true                                                           | 允许跨域请求携带凭证（如Cookie） |
|   Access-Control-Allow-Headers   |                                                            \*                                                            |   允许跨域请求携带所有自定义头   |
|   Access-Control-Allow-Methods   |                                                    POST, GET, OPTIONS                                                    |    允许跨域请求使用的HTTP方法    |
|   Access-Control-Allow-Origin    |                                                            \*                                                            |    允许所有域名跨域访问该资源    |
|  Access-Control-Expose-Headers   | Content-Length, Access-Control-Allow-Origin, Access-Control-Allow-Headers, Cache-Control, Content-Language, Content-Type | 允许前端JavaScript读取这些响应头 |

响应体:

::: tip 此处 data 部分换行只是为了备注方便,实际使用必须遵循 SSE 标准.
:::

```http
data: {
  "text":"测试" // 语音转文字识别出的文本（流式）
}

data: [DONE] // 转文字结束的标识
```

