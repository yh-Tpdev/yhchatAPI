---
url: /api/bot/介入准备/服务端API列表.md
---
# 服务端API列表 (/getting-started/server-api-list)

| API名称     | 介绍                         | 速率限制  | 状态  |
| --------- | -------------------------- | ----- | --- |
| 发送消息      | 1、给机器人用户发送消息2、给群发送消息 | 10次/秒 | 可用  |
| 批量发送消息    | 给机器人多位用户发送消息               | 10次/秒 | 可用  |
| 编辑消息      | 对发出的消息进行修改                 | 10次/秒 | 可用  |
| 设置看板内容    | 对机器人看板内容进行设置修改             | 10次/秒 | 可用  |
| 撤回消息      | 支持撤回群内消息、机器人消息             | 10次/秒 | 可用  |
| 获取消息列表    | 获取最新消息列表，获取指定消息前后消息        | 10次/秒 | 可用  |
| 获取机器人用户列表 |                            |       | 待上线 |

## 机器人与群信息查询 \[#机器人与群信息查询]

以下接口使用 GET，请在 URL 查询参数中传入机器人 token。

| API名称                                      | 路径                          | 说明                         |
| ------------------------------------------ | --------------------------- | -------------------------- |
| [获取机器人信息](/bot-management/bot-info)        | /open-apis/v1/bot/info      | 当前机器人基本信息、停用与封禁状态          |
| [获取机器人所在群列表](/bot-management/bot-groups)   | /open-apis/v1/bot/groups    | page/size 分页，仅返回已加入且未解散的群  |
| [获取群信息](/group-management/group-info)      | /open-apis/v1/group/info    | 群资料、封禁状态和当前机器人的管理权限        |
| [获取群成员列表](/group-management/group-members) | /open-apis/v1/group/members | 需单独授权，page/size 分页返回成员基本信息 |

请求过于频繁时可能返回错误码1007，请降低请求频次后重试。

## 社区管理 \[#社区管理]

社区接口使用用户 API 密钥。生成密钥、分页和错误处理示例见[社区管理](/community-api)。

| API 名称                          | 方法     | 路径                                               |
| ------------------------------- | ------ | ------------------------------------------------ |
| [获取文章列表](/community-api#获取文章列表) | `GET`  | `/open-apis/v1/community/boards/{boardId}/posts` |
| [获取文章详情](/community-api#获取文章详情) | `GET`  | `/open-apis/v1/community/posts/{postId}`         |
| [提交文章](/community-api#提交文章)     | `POST` | `/open-apis/v1/community/boards/{boardId}/posts` |
| [编辑文章](/community-api#编辑文章)     | `POST` | `/open-apis/v1/community/posts/{postId}/edit`    |
| [删除文章](/community-api#删除文章)     | `POST` | `/open-apis/v1/community/posts/{postId}/delete`  |
