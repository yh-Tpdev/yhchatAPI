---
title: v1 API
index: false
feed: false
timeline: false
article: false
---

这里存放的是 `v1` 路由下的 API 的文档.  
无特别说明,请求域名均为 `https://chat-go.jwzhd.com/`  
一般为 JSON 或者是 ProtoBuf 格式.  
Proto 文件中的 `ResponseHeader`、`RequestHeader`、`CommonResponse` 未特别备注均为下面内容:

<<< @src/full.proto#ResponseHeader {protobuf}

<<< @src/full.proto#RequestHeader {protobuf}

<<< @src/full.proto#CommonResponse {protobuf}

所有 ProtoBuf 请求都可以不填 `RequestHeader`.

无特别说明,请求成功返回状态信息中 code 为状态码,msg 为状态信息.一般情况下响应成功的状态信息为以下格式

```JSONC
{
    "code":1, // 返回状态码,1 为正常
    "msg":"success" //返回状态消息
}
```

注意！部分标注未完成的文档不具有参考价值！

<Catalog />
