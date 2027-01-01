---
url: /api/v1/lakeside.md
---
未特别说明情况下请求域名均为 `https://chat-go.jwzhd.com`\
没写请求/响应项目表示不需要相关参数.

## 获取湖畔首页推荐列表

POST /v1/lakeside/list

请求头:

| 名称  | 必须 | 备注 |
| ----- | ---- | ---- |
| token | 是   | 无   |

请求体:

```JSON
{
  "tab": 0, // 获取类别，0-获取推荐，1-获取群聊，2-获取文章/分区，3-获取产品
  "cursor": "", // 湖畔推荐光标，从这条开始获取推荐，类似分页
  "keyword": "测试搜索关键词", // 搜索关键词
  "size": 20, // 一次性返回数量
  "excludeCommunity": false // 是否仅展示文章/文章分区，false-不仅展示，true-仅展示
}
```

响应体:

```JSON
{
  "code": 1,
  "data": {
    "hasMore": true, // 是否还有推荐未展示，false-已完全展示，true-还有未展示的推荐
    "list": [
      {
        "content": {
          "caption": "测试群聊简略介绍文本", // 简略的群聊介绍文本，用户首页简略介绍文字
          "coverMode": 1 // 封面模式，1-文本封面。2-无封面标题
        },
        "id": "123", // 湖畔ID
        "mine": true, // 是否为当前用户发送，false-不是，true-是
        "publishTime": 123123123123, // 推送时间戳
        "publisher": {
          "userId": "123123", // 湖畔发送者ID
          "nickname": "测试用户名称", // 湖畔发送者名称
          "avatarUrl": "https://..." // 湖畔发送者头像
        },
        "source": {
          "avatarUrl": "https://...", // 群头像
          "chatId": "123123123", // 群聊ID
          "headcount": 123, // 群人数
          "introduction": "测试群聊简介", // 群聊简介
          "nickname": "测试群聊名称" // 群聊名称
        },
        "sourceId": "123123123", // 群聊ID
        "type": 1 // 推荐类别，1-群聊，3-文章，4-产品
      },
      {
        "content": {
          "caption": "测试群聊简略介绍文本", // 简略的介绍文本，分区类别下该值恒为空
          "coverMode": 2 // 封面模式，1-文本封面。2-无封面标题
        },
        "source": {
          "avatar": "https://chat-img.jwznb.com/..", // 分区头像
          "createBy": "123123", // 分区创建者ID
          "id": 123, // 分区ID
          "memberNum": 123, // 分区关注数
          "name": "测试分区名称", // 分区名称
          "postNum": 123, // 分区文章数
          "visibleRange": 0 // 分区可使范围，0-公开，目前均为0，私密分区不展示整个board
        },
        "sourceId": "123", // 分区ID
        "type": 2 // 推荐类别，1-群聊，2-分区，3-文章，4-产品
      },
      {
        "content": {
          "caption": "测试文章简略介绍文本", // 简略的文章介绍文本，用户首页简略介绍文字
          "coverMode": 1 // 封面模式，1-文本封面。2-无封面标题
        },
        "id": "123", // 湖畔ID
        "mine": true, // 是否为当前用户发送，false-不是，true-是
        "publishTime": 123123123123, // 推送时间戳
        "publisher": {
          "userId": "123123", // 湖畔发送者ID
          "nickname": "测试用户名称", // 湖畔发送者名称
          "avatarUrl": "https://..." // 湖畔发送者头像
        },
        "source": {
          "baId": 123, // 文章所在分区ID
          "commentNum": 123, // 文章评论数量
          "content": "测试文章内容", // 文章内容
          "contentType": 1, // 文章类别
          "coverUrl": "https://...", // 文章封面图
          "id": 123123, // 文章ID
          "likeNum": 12, // 文章点赞数
          "senderAvatar": "https://...", // 文章发送者头像
          "senderId": "123123123", // 文章发送者ID
          "senderNickname": "测试用户", // 文章发送者名称
          "title": "测试文章标题" // 文章标题
        },
        "sourceId": "123123", // 文章ID
        "type": 3 // 推荐类别，1-群聊，2-分区，3-文章，4-产品
      },      {
        "board": {
          "avatar": "https://chat-img.jwznb.com/..", // 分区头像
          "createBy": "123123", // 分区创建者ID
          "id": 123, // 分区ID
          "memberNum": 123, // 分区关注数
          "name": "测试分区名称", // 分区名称
          "postNum": 123, // 分区文章数
          "visibleRange": 0 // 分区可使范围，0-公开，目前均为0，私密分区不展示整个board
        },
        "content": {
          "baId": 123, // 
          "banner": "", // 产品
          "description": "测试产品介绍文本", // 产品介绍文本
          "icon": "https://...", // 产品图标
          "intent": 1, // 发布意图，1-分析作品，2-招募内测，3寻找合作，4-征集反馈
          "introduction": "云湖数据查询机器人\n[云湖版极搜，群聊/信息/文章/分区都能查]",
          "name": "测试产品名称", // 产品名称
          "screenshots": [],
          "url": ""
        },
        "id": "123", // 湖畔ID
        "mine": true, // 是否为当前用户发送，false-不是，true-是
        "publishTime": 123123123123, // 推送时间戳
        "publisher": {
          "userId": "123123", // 湖畔发送者ID
          "nickname": "测试用户名称", // 湖畔发送者名称
          "avatarUrl": "https://..." // 湖畔发送者头像
        },
        "sourceId": null, // 推荐类别为产品时该字段恒为null
        "type": 4 // 推荐类别，1-群聊，3-文章，4-产品
      }
    ],
    "nextCursor": "1231231231:23" // 下一条湖畔推荐光标
  },
  "msg": "success"
}
```
