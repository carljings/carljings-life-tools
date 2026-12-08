# 国内网站与生活服务的 MCP / Skills / CLI 接入清单

核查日期：2026-09-23。面向个人 Agent、DSH、Codex、Claude Code、OpenClaw 等使用场景。

主目录共 55 条项目/接入方案记录，另列 6 个导航入口及观察/排除项；同一品牌可能有多个实现，因此这不是“55 家独立网站”，也不表示 55 项均已业务实测。

**二次补查已更新：第 13 节新增购物/旅游候选与个人数据能力核查，包含淘宝官方桌面 MCP、京东购物车/价保、另一款支持登录与候补查询的 12306 Skill；并修正 FlyAI 归属证据及京东/菜鸟包裹适配成熟度。第13节含既有方案复核，不与55条简单相加。**

## 先看结论

**国内业务服务已经不只是 MCP：官方远程 MCP、可安装 Skill、CLI，以及特定 App 内的品牌技能同时存在。选型应先看业务能力、授权对象和副作用，再看技术形式。**

你点名的几家：

| 品牌 | 本次找到什么 | 对你的实际意义 |
| --- | --- | --- |
| 12306 | 社区查询型 MCP/Skill；第13节另新增账号型 Skill | Joooook 项目只查公开票务；新增12306-train-assistant有登录、个人订单及候补查询实现，非铁路官方，未实号验证 |
| 携程 | 社区酒店查价 Skill、问道 API 的第三方 Skill 封装 | 可查价/推荐；不是已核实的携程官方通用 MCP，下单能力不能从查价推导 |
| 美团 | 官方红包 Skill、官方跑腿 Skill | 已有真实业务入口，但红包、跑腿、团购推荐和外卖点餐是不同能力 |
| 瑞幸 | 官方远程 MCP，另有第三方 Skill 包装 | 可找店、选品、下单、查单；涉及真实订单和用户支付确认 |
| 肯德基中国 | 千问 App 内 Skill 的公开报道 | 这是平台内品牌服务；未找到可直接导入 DSH/Codex 的公开 Skill 包或中国 KFC MCP 地址 |
| 麦当劳中国 | 官方远程 MCP、官方接入文档；社区 Skill 包装 | 官方接入证据明确，可领券、查询、点餐等；建单与付款必须区分 |

“所有的”没有可穷尽的官方名单。本文是一次广覆盖、可追溯的候选清单，不宣称覆盖全网，也不把每个镜像、Fork 或同一服务的包装器重复当成新品牌。

## 核查标准与标签

- **官方**：品牌官网、开放平台、明确的品牌组织仓库或官方发布包支持其归属。仅在目录里被打上 official，不足以认定。
- **社区**：第三方维护；即便调用官方 API，也不是品牌官方项目。
- **待核归属**：仓库/Skill 自称官方，或元数据署名品牌，但缺少独立的品牌归属证据。
- **平台内**：在千问、WorkBuddy 等宿主中使用；不等于可导出的通用 Skill 或可独立配置的 MCP。
- **文档核查，非业务实测**：本次阅读官网、README、SKILL.md、工具/授权说明，未安装这些业务技能、未登录品牌账号、未调取私人订单、未创建订单或付款。因此“文档提供该工具”不等于“今天在你的账号上已经验收通过”。

**费用共同规则**：开源不等于 API 免费；MCP/Skill 下载免费不等于商品、配送、短信、第三方接口或商户支付服务免费。未找到明确价格的项目统一视为“费用未核实”，以申请页、商户合同和调用时规则为准。

---

## 1. 出行、旅游、酒店

| 项目与直接来源 | 形式 / 身份 | 文档可支持的业务 | 鉴权、使用条件与边界 |
| --- | --- | --- | --- |
| [Joooook/12306-mcp](https://github.com/Joooook/12306-mcp) | MCP / 社区 | 车站、直达余票、中转、经停查询 | 查询型，一般不需要个人登录；非铁路官方授权服务，不含购票；网页查询接口可能变化或限流 |
| [Joooook/12306-skill](https://github.com/Joooook/12306-skill)、[SKILL.md](https://github.com/Joooook/12306-skill/blob/main/SKILL.md) | Skill / 社区 | 直达、中转、经停、站点查询 | Python 查询脚本；无需把个人 12306 密码交给 Agent；不能下单 |
| [ArtLjn/12306-Skill](https://github.com/ArtLjn/12306-Skill) | Skill / 社区备选 | 余票与行程组合策略查询 | 项目明确只查询、不购票/抢票；方案仍需遵守铁路乘车、补票规则 |
| [携程酒店查价 Skill](https://github.com/bianwuqiong/ctrip-hotel-skill)、[SKILL.md](https://github.com/bianwuqiong/ctrip-hotel-skill/blob/master/SKILL.md) | Skill＋Playwright MCP / 社区 | 浏览携程酒店页面、筛选房型/等级、提取价格 | 需要真实浏览器和携程登录态；第三方浏览器自动化；未核实订单提交能力 |
| [携程问道连接器 Skill](https://github.com/infometa/workbuddyskills/blob/main/connectors/ctrip-wendao/skills/SKILL.md) | Skill＋API / 第三方整理的连接器 | 旅行规划、酒店/机票/景点查询与推荐 | 使用 WENDAO_API_KEY / 连接器授权；代码宿主不是携程官方组织，不能凭作者字段认定官方；返回预订链接不等于代下单 |
| [FlyAI Skill](https://github.com/alibaba-flyai/flyai-skill)、[官网](https://open.fly.ai/) | Skill＋CLI / 官网直接分发，阿里联系证据已补齐 | 飞猪官方库存相关机票、酒店、景点/产品与预订跳转 | 二次核查已找到官网直接分发该仓库及阿里联系证据；仍未见个人历史订单或会员积分接口，基础/增强Key权限待实际验证；预订跳转不等于直接支付闭环。详见13.3 |
| [同程 chengxin 连接器 Skill](https://github.com/infometa/workbuddyskills/blob/main/connectors/tc-chengxin/skills/SKILL.md) | 平台连接器 Skill / 宿主与归属需区分 | 机票、火车、酒店、景区等查询及跳转入口 | 元数据署名同程，但这是第三方汇集仓库；依赖 WorkBuddy 连接器授权和 token，不能保证复制 SKILL.md 后在其他宿主直接工作 |
| [滴滴官方 MCP 文档](https://mcp.didichuxing.com/api)、[滴滴 Skill](https://github.com/didi/didi-ride-skill) | MCP＋Skill / 官方 | 估价、叫车/预约、订单和司机查询、取消等 | 登录/扫码申请 DIDI_MCP_KEY；区分沙箱和真实订单；叫车、取消可能产生费用，必须确认城市、上下车点、车型与价格 |
| [途牛开放平台](https://open.tuniu.com/mcp/docs/)、[tuniucorp/tuniu-cli](https://github.com/tuniucorp/tuniu-cli) | 远程 MCP＋CLI＋内置 Skill / 官方 | 酒店、机票、门票、火车、邮轮、度假查询及相关订单操作 | 开放平台账号、API Key、对应产品域权限；下单需要旅客/联系人信息；创建订单、取消和最终支付是不同步骤 |
| [飞常准 MCP](https://github.com/variflight/variflight-mcp)、[TripMatch MCP](https://github.com/variflight/tripmatch-mcp) | MCP / 厂商组织项目 | 航班、状态、价格等出行信息；TripMatch 扩展航班＋铁路联程查询 | 需 VARIFLIGHT_API_KEY，配额和商业权限须确认；不应从“航班搜索”推导出票能力；公开仓库存在不代表高频维护 |

### 携程、飞猪、去哪儿、同程：开放平台不等于开放 MCP

- [Trip.com Developers](https://developers.trip.com/) 和 [Connectivity](https://connect.trip.com/) 有合作方接口，存在账号下发、申请、联调及业务资质要求。
- [飞猪开放平台](https://open.fliggy.com/)、[去哪儿酒店开放平台](https://open.hotel.qunar.com/)、[同程艺龙酒店开放平台](https://opendc.elong.com/) 可作为正式商务/API 接入路径。
- 这些入口证明“有传统合作 API”，不证明“普通个人现在就能拿到通用 Agent MCP”。本次未找到可确认的去哪儿用户端通用 Skill/MCP。
- [china-travel-mcp](https://github.com/mako202605/china-travel-mcp) 的 TripGenie/携程数据来源及授权主要是项目自述，先列观察，不据此认定为携程官方实时交易服务。

## 2. 地图、周边与路线

| 项目与来源 | 形式 / 身份 | 能力 | 接入门槛与限制 |
| --- | --- | --- | --- |
| [高德 MCP 概述](https://lbs.amap.com/api/mcp-server/summary)、[接入文档](https://lbs.amap.com/api/mcp-server/gettingstarted) | 远程 MCP / 本地 npm MCP，官方 | POI、地址解析、路线、天气、专属地图、导航/打车唤端链接 | 需高德开放平台 Key、相应权限与配额；打车唤端链接不等于已经叫到车或付款 |
| [百度地图 MCP](https://github.com/baidu-maps/mcp)、[官方接入](https://lbs.baidu.com/docs/ai?title=mcpserver/quickstart) | MCP / 官方，HTTP、SSE、stdio | 地点、路线、地理编码、天气等 | 需服务器端 AK；账号配额、商业使用和接口权限单独确认 |
| [腾讯位置服务 MCP](https://lbs.qq.com/service/MCPServer/MCPServerGuide/overview) | 远程 MCP / 官方 | 地址、POI、公交/驾车/步骑行、距离矩阵、天气等 | Key 与对应 WebServiceAPI 权限/配额；普通与高级接口门槛不同；文档支持 SSE / Streamable HTTP |

这三类通常比 Cookie 自动化更适合先试接入。地图能搜到肯德基、喜茶门店，不代表地图 MCP 具备这些品牌的点单接口。

## 3. 外卖、餐饮、咖啡与跑腿

| 项目与来源 | 形式 / 身份 | 业务能力 | 授权与风险边界 |
| --- | --- | --- | --- |
| [瑞幸 AI 开放平台](https://open.lkcoffee.com/)、[MCP 入口](https://open.lkcoffee.com/mcp) | 远程 MCP / 官方 | 找门店、选商品、优惠、创建/查询订单 | 登录后取得 Bearer Token；订单及支付按官方流程在用户确认后完成，本次未实测支付；不能解释成任意自动扣款授权。官网称登录态可保留一个月，实际以账户策略为准 |
| [瑞幸 Skill 包装器](https://github.com/LiuZiqi-dual/luckin-coffee) | Skill / 社区，调用官方服务 | 下单流程、支付二维码/状态、取餐码等编排 | Skill 作者不是瑞幸；仍需官方 Token，安装前审查脚本和凭据保存方式；不是独立新增的官方服务 |
| [麦当劳中国门户](https://open.mcd.cn/mcp)、[官方文档仓库](https://github.com/M-China/mcd-mcp-server) | 远程 MCP / 官方 | 活动、营养、领券、附近店、菜单、试算、外送/自取/团餐等订单、积分相关业务 | 手机号登录、激活 Token、接受服务协议；创建订单可返回支付链接，不代表已付款；文档明确个人示例使用有非商业限制。当前 README 还列 MCP 协议兼容版本限制，接入时需检查 |
| [麦当劳 Skill 示例](https://github.com/ArisuMika520/mcd-skill)、[麦乐送场景 Skill](https://github.com/EEvinci/mcdonalds-order-skill) | Skill / 社区，调用官方 MCP | 把官方领券、点餐、查单工具编排成操作流程 | 不把这些个人仓库标成麦当劳官方；仍需官方 Token；工具数量以当次 tools/list 为准，不照抄旧数字 |
| [美团官方红包 Skill](https://github.com/Meituan-Open-Platform/meituan-coupon)、[品牌服务规则](https://open-pepper.meituan.com/eds/rules/meituan-coupon-skill-service-rule.html) | Skill / 官方 | 领取红包/优惠券，查询领取状态和有效期 | 需手机号验证码和账号授权；有活动、次数等限制。这个具体 Skill 不是完整的外卖选菜/支付接口 |
| [美团官方跑腿 Skill](https://github.com/meituan/MT-Paotui-For-Client)、[SKILL.md](https://github.com/meituan/MT-Paotui-For-Client/blob/main/SKILL.md) | Skill＋官方 API | 帮取送、帮买等跑腿需求、报价预览、提交订单 | 美团 App 扫码/授权、业务 Token；必须先预览再确认提交。不是美团外卖菜单 MCP，也不是自动付费的无限授权 |
| [饿了么/淘宝闪购自动化 MCP](https://github.com/ganyu123456/mcp-taobao-server) | MCP＋浏览器自动化 / 社区 | 搜店、菜单、加购、创建待支付订单 | 有头浏览器/noVNC 人工登录、验证码/滑块；项目把最终支付宝付款留给人。登录态及网页选择器不稳定，存在平台风控风险 |

### 肯德基中国：有平台内 Skill 报道，但不能拿来当通用 MCP

[2026-06-03《经济参考网》报道](https://www.jjckb.cn/20260603/171283e70c44494ab9ff31e069379208/c.html)引述千问方面消息，肯德基、瑞幸、东方航空已在千问 App 中通过 Skill 提供服务，其中肯德基/瑞幸当时提供到店自取能力。

这条证据支持的是“千问 App 内品牌服务”，不是“你可以把 KFC 的 SKILL.md 下载到 DSH”。截至本次检索，未找到肯德基中国对公众提供的通用 Skill 下载包、官方 GitHub MCP 或可自行配置的 MCP endpoint；当前业务范围还应以千问实际展示为准。本次没有登录千问实测。

需要排除的同名项目：

- [markswendsen-code/mcp-kfc](https://github.com/markswendsen-code/mcp-kfc) 是面向 kfc.com、美国邮编/美元场景的第三方项目，不是肯德基中国。
- [台湾 KFC 券查询项目](https://github.com/funtuan/tw-kfc-coupon-mcp) 有地区限定，也不能写成中国大陆点餐能力。
- “肯德基 V50”文章标题、喜茶风格海报 Skill、仿点餐小程序，均不能作为真实业务接入证据。

### 美团及茶饮的其他候选

- [美团联盟导购 Skill](https://github.com/Meituan-Union/Meituan-Union-Smart-Recommendation-Skill)：联盟场景，面向媒体/内容创作者获取活动入口、推广链接；不是完整个人下单服务。组织归属与官域反向证据仍宜进一步核验。
- [Meituan-Mcp-Server-WIP](https://github.com/LewisChen1219/Meituan-Mcp-Server-WIP)：第三方未完成项目，不能仅凭名称宣称可稳定点餐付款。
- [美团生活助手第三方封装](https://github.com/puzige/meituan-living-assistant-skill)：声称使用品牌插件能力，但仓库本身是第三方；服务授权、私有组件和 Token 来源需额外审查，暂不优先推荐。
- 星巴克中国、喜茶、蜜雪冰城、奈雪：本次未找到证据充分、可直接安装到通用 Agent 的品牌订单型 MCP/Skill。品牌内部 AI 点单或合作平台接入不等于公开协议。

## 4. 电商与物流

| 项目与来源 | 类型 / 身份 | 能力 | 条件与局限 |
| --- | --- | --- | --- |
| [淘宝/天猫/闲鱼 ali-mcp](https://github.com/Tsinglung-Tseng/ali-mcp) | MCP＋浏览器 / 社区 | 商品搜索、详情、登录状态，部分闲鱼管理动作 | 持久浏览器登录态；部分选择器需校准、发布能力存在 stub，不能当成熟淘宝官方交易 API |
| [Taobao Search Skill](https://github.com/newbietan/Taobao-Search-Skill) | Skill / 社区 | 商品搜索、SKU 选择、购物车流程 | 需要浏览器账号；加购是写操作，支付另行确认；平台页面/风控会影响稳定性 |
| [闲鱼 MCP](https://github.com/babachen/xianyu-mcp) | MCP / 社区 | 闲鱼页面操作与商品发布等 | Go/Rod 浏览器、扫码登录；公开发布会改变账号状态，不能自动批量发货/承诺交易 |
| [淘宝/京东/菜鸟包裹查询](https://github.com/jieyangxchen/parcel-pilot-mcp) | MCP / 社区 | 个人包裹项目：淘宝已有订单页物流摘要解析器；京东/菜鸟仅适配框架，选择器待真实账号验证 | 不是三平台均已可用；登录态可能暴露地址、电话与购买记录，需本地浏览器配置，非菜鸟官方开放API。详见第13节更正 |
| [拼多多商家后台只读 MCP](https://github.com/am-stars/pddshangjiahuotai) | MCP / 社区 | 商家订单、售后等后台读取 | 需要商家账号和单独浏览器 Profile；项目环境偏 Windows＋Chrome，不应直接承诺 Mac 可用；即使只读也涉及买家个人信息 |
| [1688 AI 版 Shopkeeper](https://github.com/next-1688/1688-shopkeeper) | Skill＋CLI / 自称官方生态，归属待核 | 搜品、商品详情、经营信息，以及绑定店铺后的铺货 | 需要 1688 AI 版 App/AK 与店铺授权；铺货是写操作；仓库非 Alibaba 主组织，不能仅凭命名无条件认定官方；“限时免费”不等于永久政策 |
| [快递100 官方 MCP](https://github.com/kuaidi100-api/kuaidi100-MCP) | MCP / 官方厂商 | 物流轨迹、运费与时效等查询 | 需要快递100 API 授权；README 的测试额度不等于长期免费；业务覆盖依已购买/开通产品 |

暂不当成成熟现成方案的电商条目：

- [mcp-cn-commerce](https://github.com/TonyWang-hub/mcp-cn-commerce)：淘宝、京东、拼多多商家方向，但 README 披露接口契约、SDK/稳定包与真实店铺验收的缺口。注册很多工具不等于所有平台均已可用。
- [taobao-native](https://github.com/zironglv/taobao-native)：第三方 CLI/Skill，含评价、消息、购物车操作，权限明显超出查价，应单独审计。
- [DoLovya/xianyu-mcp-server](https://github.com/DoLovya/xianyu-mcp-server)：写操作较多，涉及商品、聊天等，账号风险较高，不优先接个人主账号。
- 顺丰、菜鸟、京东个人消费端：本次没有确认品牌直接发布的通用 Skill；有第三方方案或传统合作 API，不能概括为“官方现成可接入”。

## 5. 支付：务必区分商户收款与用户付款

| 项目与来源 | 类型 / 身份 | 能做什么 | 重要边界 |
| --- | --- | --- | --- |
| [支付宝支付 MCP 官方发布包](https://www.npmjs.com/package/%40alipay/mcp-server-alipay?activeTab=readme)、[支付宝文档](https://opendocs.alipay.com/open/0go80l) | MCP / 支付宝开放平台提供，npm 分发 | 创建网页/手机支付链接、查交易、退款、查退款 | 面向收款商户；需要 APPID、应用私钥、支付宝公钥等，官方提供 MCP 场景受限密钥说明；可用工具白名单。不是给任意个人钱包转账的万能接口 |
| [alipay/payment-skills](https://github.com/alipay/payment-skills) | Skill＋CLI / 官方 | 收银台支付、HTTP 402 支付、钱包开通/授权/绑定等工作流 | 与“商户接入代码生成”不是同一层；可能涉及真实资金和钱包身份，必须明确授权，不能因为 Skill 说能自动执行就跳过确认 |
| [支付宝 AI 付官网](https://a2a.alipay.com/) | 官方产品入口＋接入 Skill | 为 AI 应用收款、订阅、按量付费和 Agent 交易提供接入指导 | 官网列 alipay-aipay Skill，偏业务接入、代码生成、沙箱测试和签约上线；正式服务仍需相应商户/产品资质，不是安装即拥有支付权限 |
| [微信支付官方 Skills](https://github.com/wechatpay-apiv3/wechatpay-skills) | Skill / 官方，开发辅助 | 支付产品选型、集成、样例、质量检查和故障排查 | 不等于能替个人微信付款的 MCP；真实业务需要商户平台权限、密钥/证书及正式集成 |
| [AlipayPlus MCP](https://github.com/alipay/global-alipayplus-mcp) | MCP / 官方组织，跨境补充 | 跨境支付、查询、取消、退款等 | 不等同中国内地支付宝钱包；需要对应商户及地区/币种/密钥资质，属于高风险业务接口 |

核查补充：

- npm 官方源本次确认 `@alipay/mcp-server-alipay` 存在，版本为 2.0.0。未找到独立 GitHub 源仓不代表它不存在，不能只搜 GitHub 就漏掉。
- [腾讯云小程序支付 Skill](https://github.com/TencentCloudBase/awesome-miniprogram-skills/tree/main/skills/payment-skill) 是小程序/云函数业务集成方案，需商户资料与云环境，不等于通用消费者付款工具。
- `@tenpay/partner-mcp-server` 本次查询 npm 公共源返回 E404；只能写“当前公开获取未核实”，不能拿镜像目录的历史说明当成可用的微信支付官方 MCP。
- 第三方 [alipay-mcp-server](https://github.com/328336690/alipay-mcp-server) 不应覆盖上述官方入口；不使用 README 中的示例密钥，也不采信其自述费率为支付宝统一官方费率。

## 6. 办公、文档、协作与代码平台

| 项目与来源 | 类型 / 身份 | 能力 | 授权与局限 |
| --- | --- | --- | --- |
| [飞书/Lark OpenAPI MCP](https://github.com/larksuite/lark-openapi-mcp) | MCP / 官方 | 按工具集调用飞书文档、消息、日历等 OpenAPI | 应用 ID/Secret、必要 scopes、用户授权；不能把所有 OpenAPI 都视为已适配。具体文档编辑、上传下载限制按该版本 README/FAQ |
| [飞书 CLI＋Skills](https://github.com/larksuite/cli)、[中文说明](https://github.com/larksuite/cli/blob/main/README.zh.md) | CLI＋Skills / 官方 | IM、文档、多维表格、表格、日历、邮件、任务等 | 需要应用和授权；发送消息、改文档、改日历均有副作用；优先使用预览/dry-run，权限按实际任务申请 |
| [钉钉 MCP](https://github.com/open-dingtalk/dingtalk-mcp) | MCP / 官方组织 | 通讯录、部门、机器人消息、待办、日历等 | 应用 Client ID/Secret、对应权限；按 profile 启用所需工具，不等于读取全企业任意信息 |
| [腾讯文档 MCP](https://developer.cloud.tencent.com.cn/mcp/server/11803) | 远程 MCP / 页面署名腾讯文档团队 | 文档、表格、幻灯片、思维导图等读写 | 需用户 Token；工具与会员权益可能有关；应按 tools/list 核对当前删除/写入范围 |
| [WPS 365 MCP](https://open.wps.cn/documents/app-integration-dev/mcp-server/use-guide) | MCP / 官方开放平台 | WPS 365 文档、日历等业务能力 | 创建应用、申请接口权限、用户 access token；不是所有个人 WPS 账号匿名可用 |
| [语雀官方 MCP](https://github.com/yuque/yuque-mcp-server) | MCP / 官方 | 搜索、知识库、文档、小记、目录、画板等读写 | 个人/团队 Token；团队空间和私有部署需匹配 host。当前工具不是覆盖所有评论、附件和成员权限管理 |
| [语雀官方 Skills 生态](https://github.com/yuque/yuque-ecosystem) | Skills＋MCP / 官方 | 在 MCP 基础上编排知识整理、写作等流程 | 仍依赖语雀 MCP 和 Token。仓库明确有暂时撤回的团队版能力，不能把历史技能当成当前可用 |
| [Gitee 官方 MCP](https://github.com/oschina/mcp-gitee)、[Gitee 中文文档](https://gitee.com/oschina/mcp-gitee/blob/master/README_CN.md) | 远程/本地 MCP / 开源中国官方 | 仓库、Issue、PR、评论、通知等 | Gitee 访问令牌，可控制工具集；写代码、关 Issue、审查 PR 等应单独授权；支持的企业/私有实例以实际 API 兼容性为准 |

## 7. 社交、内容、阅读与公众号

| 项目与来源 | 类型 / 身份 | 能力 | 登录与风险 |
| --- | --- | --- | --- |
| [小红书 MCP](https://github.com/xpzouying/xiaohongshu-mcp) | MCP＋浏览器 / 社区 | 搜索、笔记、评论，部分发布/互动 | 扫码/Cookie；网页会话可能被其他登录挤掉。发帖、评论、点赞不是只读；不能当小红书官方授权 |
| [小红书 Skill/CLI](https://github.com/DeliciousBuding/xiaohongshu-skill) | Skill＋CLI / 社区 | 内容查询、笔记准备、发布与互动流程 | Chromium 登录；项目描述默认预览确认，auto-publish 才提交。安装前仍须检查实际脚本，别仅依赖 README 的确认承诺 |
| [Bilibili MCP](https://github.com/Zijian-Ni/bilibili-mcp-server) | MCP / 社区 | 视频/用户/文章搜索、详情、评论、弹幕等 | 公开数据与个人收藏等所需凭据不同；WBI 签名、限流、平台规则均会影响调用 |
| [Bilibili CLI＋Skill](https://github.com/jackwener/bilibili-cli) | CLI＋Skill / 社区 | 视频、字幕、评论、搜索，也有点赞/投币/关注 | 扫码/浏览器 Cookie；写操作有额外凭据与风控要求；投币等会消耗账户权益 |
| [抖音开放平台 MCP](https://developer.open-douyin.com/docs/resource/zh-CN/dop/ability/mcp-service/mcp-service-desc) | MCP / 官方开放平台 | 官方能力与服务广场，按开通项提供搜索、跳转、经营任务等 | 创建应用、申请审批、client_token 或用户 access_token；广场也可能含第三方服务，不能一概标官方 |
| [抖音创作者数据 MCP](https://github.com/Kuhakucai/douyin-mcp) | MCP＋浏览器 / 社区 | 创作数据、视频内容及分析 | 需要自己的创作者登录态；非抖音官方开放平台工具；页面变动/风控影响可用性 |
| [微博 MCP](https://github.com/qinyuanpei/mcp-server-weibo) | MCP / 社区 | 热搜、用户、帖子、话题与评论等查询 | 项目描述可自动获取访客访问能力；这不代表无限调用许可，公开页面限制仍适用 |
| [知乎 MCP](https://github.com/WloBy-Labs/ZhihuMCP) | MCP＋浏览器 / 社区 | 文章、评论、关注内容与草稿类写作流程 | 扫码登录；草稿和公开发布要分开，页面选择器可能失效。[zhihu-cli](https://github.com/NNNNzs/zhihu-cli) 的写接口实店/实号验收不足，不列作已验证发布方案 |
| [微信读书官方 Skills](https://github.com/Tencent/WeChatReading) | Skill＋API / 官方腾讯组织 | 搜书、书架、笔记/划线、阅读统计等 | 用户 API Key；不是 MCP Server。另有[社区微信读书 MCP](https://github.com/freestylefly/mcp-server-weread)，但依赖 Cookie/CookieCloud，信任边界不同 |
| [微信公众号草稿发布 Skill](https://github.com/iamzifei/wechat-article-publisher-skill) | Skill / 社区 | Markdown/HTML 排版并写入公众号草稿箱 | 公众号 AppID/Secret 与接口权限；不等于已公开群发文章，最终发布及账号资格另行确认 |

## 8. 网盘与搜索

| 项目与来源 | 类型 / 身份 | 能力 | 接入与风险 |
| --- | --- | --- | --- |
| [百度网盘 MCP](https://github.com/baidu-netdisk/mcp) | MCP / 百度网盘组织 | 文件查询、搜索、上传、移动、删除、分享等 | 正式接入需开放平台应用/OAuth及相应认证；体验密钥可能限时变更。上传和本地文件能力需区分 stdio 与远程模式 |
| [百度网盘 Storage Skill](https://github.com/baidu-netdisk/bdpan-storage) | Skill / 百度网盘组织 | 上传下载、搜索、转存、分享等流程 | 授权后可触及私人文件；分享/转存/覆盖均不能当只读 |
| [夸克网盘 Skill](https://github.com/quark-clouddrive/quarkclouddrive_offical) | Skill＋CLI / 仓库自称官方，归属待独立确认 | 文件搜索、下载、备份、分享、转存、移动等 | OAuth/CLI；代码宿主的品牌归属仍需官网反向链接等补证。不能因为名字含 official 就直接把主账号交给它 |
| [百度 AI 搜索 MCP 官方动态](https://cloud.baidu.com/doc/qianfan/s/tmh4stryt) | 托管 MCP / 百度千帆 | 搜索、指定站点、不同结果类型等 | 从千帆 MCP 广场开通并获取 URL/凭据；有计费与配额，不是百度搜索网页的无限免费后门 |
| [社区百度搜索 MCP](https://github.com/evilran/baidu-mcp-server) | MCP / 社区 | 访问百度网页并解析搜索结果 | 项目称无需 API Key，但网页反爬/结构变化可能导致失败；与官方千帆搜索 MCP 分开评价 |

---

## 9. 导航门户：继续找更多国内服务

这些是发现入口，不是对每个条目的安全性或业务可用性的背书。

| 入口 | 适合找什么 | 使用提醒 |
| --- | --- | --- |
| [Awesome China MCP](https://github.com/zackchewa/awesome-china-mcp) | 中国应用的 MCP、部分 Skills/CLI/API 线索；按场景分类 | 很贴近本次需求，但仍需下钻原仓库。目录中的 official、Stars 和维护状态可能滞后 |
| [魔搭 MCP 广场](https://modelscope.cn/mcp) | 国内 MCP、可托管服务、厂商和社区接入方案 | 官方面板上的第三方条目不自动变成品牌官方；有些服务必须登录才能看完整配置 |
| [阿里云百炼 MCP 文档](https://docs.agent.bailian.aliyun.com/zh/mcp/official-services) | OneKey MCP、需开通的广场 MCP，以及外部调用入口 | OneKey、激活型、第三方 Key 三种门槛要区分；费用按服务卡片/平台规则核实 |
| [腾讯 SkillHub 使用指南](https://skillhub.cloud.tencent.com/tutorials) | 中文 Skills、安装/发布流程 | 上架或扫描不等于零风险；回溯作者及具体版本，不执行页面上的一键命令直到审查完成 |
| [MCP.so](https://mcp.so/) | MCP、远程服务、Skills 与 CLI 导航 | 第三方聚合站，不把 Featured / Official 标签代替原站核验 |
| [Skills.sh](https://skills.sh/)、[Skills CLI](https://github.com/vercel-labs/skills) | 按品牌/任务搜可安装 Skill，追溯 owner/repo/SKILL.md | 本次实际运行了只检索的 skills find 12306；目录命中与安装数只是线索，没有安装这些技能 |

建议搜索词：品牌中文名、英文名、MCP、Skill、SKILL.md、CLI、OpenAPI。检索结果应落到原仓库或厂商页，不能止于导航卡片。

## 10. 你最值得先接哪些

以下是本次基于文档和接入门槛的选型建议，不是实测性能排名。

### 第一批：先验证个人生活助手

1. 12306 MCP **或** Skill 选一个：查询价值明确，不需要先交出个人密码。
2. 高德、百度地图、腾讯地图选一个：地点、路线、周边是多个生活场景的基础。
3. 瑞幸官方 MCP：适合验证真实业务流程，但先停在价格/订单预览，再人工确认付款。
4. 麦当劳中国官方 MCP：先查活动/营养/优惠，再验证订单；需要注意协议兼容和使用条款。
5. 美团红包 Skill：与跑腿分开接入，避免把两套凭据和能力混在一起。
6. 携程酒店查询 Skill：作为第三方浏览器自动化试点，使用独立浏览器 Profile，不保存其他网站登录态。

### 第二批：办公与知识

- 飞书、语雀、腾讯文档、WPS 按你实际使用的平台选；没有业务需求就别把所有企业权限一起开。
- 网盘先开放读取和搜索，写入/分享/删除分阶段验证。
- 小红书、B站、微博、抖音等先仅启用读取，发帖/评论/关注/投币必须单独授权。

### 不建议第一批直接接入

- 不明来源的“全平台自动点单/支付”包。
- 需要把主账号 Cookie 上传第三方云端、却不解释保存方式的服务。
- 把美国 KFC、国际星巴克、AlipayPlus 当作中国对应业务的包装器。
- README 大量列功能，但源代码还是 stub/mock，或只有商家 API 契约、没有真实验收的项目。

## 11. 接入到 Agent 时的实际边界

### MCP、Skill、CLI 不是互斥选项

- MCP 提供可发现、可调用的工具接口。
- Skill 通常描述如何完成业务流程，也可能携带脚本；它可能继续调用 MCP、CLI、API 或浏览器。
- CLI 是可被 Agent 直接执行的命令入口。
- 因而“瑞幸 Skill → 瑞幸官方 MCP”“途牛 Skill → 途牛 CLI → 途牛 MCP”是一套能力的不同层，不应重复算多个品牌。

### 能导入 SKILL.md 不等于即插即用

某些 Skill 硬编码了 OpenClaw 的配置、mcporter、消息发送、图片展示方式，或依赖 WorkBuddy 的凭据注入。迁移到 DSH/Codex 前必须检查宿主依赖和具体脚本，不能只复制文件就承诺可用。

### 权限分级

| 等级 | 示例 | 建议 |
| --- | --- | --- |
| 公开查询 | 天气、门店、列车公开余票 | 限流、核对来源与时间，不批量高频抓取 |
| 私人只读 | 订单、网盘、个人笔记 | 最小授权、独立凭据、避免上传完整 Cookie/Profile |
| 可回退写入 | 草稿、待办、购物车 | 先预览，给出修改范围，再执行 |
| 对外或资金动作 | 发消息、发布内容、下单、叫车、退款、支付 | 明确对象、金额/数量、地址、时效和后果；不得默认自动批准全部工具 |

验证码、账号授权、支付确认以及服务协议接受，应由用户按具体平台要求完成。本次没有进行这些操作。

## 12. 本次没有完成什么

- 没有保证覆盖中国所有网站、所有同类 Fork、所有企业内部 Agent 能力。
- 没有为每个项目建立完整供应链安全审计，也没有逐一验证最新 commit/release 与归档状态；未核实的维护状态不写成“活跃”或“失效”。
- 没有完成真实账号登录、tools/list、订单链路、支付或商户资质验收。
- 没有安装/授权业务 MCP 或 Skill，没有改 DSH/Codex 配置，没有修改你的网站。
- 少量原站页面因动态渲染或抓取限制无法直接读完整正文，已改用厂商仓库、发布包或标为待核，不用导航站的自述替代事实。

后续真正安装时，应逐个固定版本、审查安装脚本/权限/数据流，再用最小查询做验收。不要一次性把整张表全部装入同一个主账号环境。

---

## 13. 购物与旅游二次补查：登录后能查什么

补查日期：2026-09-23。本节是对前面清单的新增与更正；不把同一服务的 MCP、CLI、Skill 包装重复算成新平台。核查方式为官网、原始仓库文档、Skill 和关键源码阅读，**未安装候选业务工具、未登录个人账号、未下单、未支付**。下面的“有实现”不等于已在你的账号上验收通过。

### 13.1 淘宝、京东与其他购物平台

| 新增/深挖项目 | 类型与来源 | 能做什么 | 登录后个人数据范围及关键限制 |
| --- | --- | --- | --- |
| **淘宝桌面版 taobao-native**：[官方指南](https://jianghu.taobao.com/detail/47301_68957160)、[官方 Skill](https://tblifecdn.taobao.com/taobaopc/skills/taobao-native/SKILL.md)、[下载](https://pc.taobao.com/) | 淘宝官方桌面 MCP＋CLI＋Skill，已用官方域名指南与 Skill 互链补证 | 商品搜索/详情、购物车、订单页、浏览历史/收藏，旺旺另授权 | **可以基于本人登录态读个人订单和购物车**。具体是 `navigate(page="order"/"cart", searchKey=...)`＋`read_page_content`，不是已经证实无限历史导出的订单 API。需桌面版开启 MCP；官方帖曾提到内测开通，当前账号可用性以本机界面和 tools/list 为准。默认本机端点 localhost:3654/mcp。 |
| **[taobao-sourcing-mcp](https://github.com/randunun-eng/taobao-sourcing-mcp)** | MCP＋Chrome/Playwright / 社区 | 订单状态、物流、运单号、取件码；购物车/订单/商家消息关联；历史采购明细 Excel 导出 | [订单读取代码](https://github.com/randunun-eng/taobao-sourcing-mcp/blob/main/src/extract/orders.py)、[历史导出代码](https://github.com/randunun-eng/taobao-sourcing-mcp/blob/main/src/inventory.py)有实际实现。本人扫码、专用浏览器资料目录。历史默认从2025-01-01开始，默认最多64次翻页，不能保证完整全历史；普通订单摘要默认最多钻取12单。非淘宝官方，页面变化会影响结果。 |
| **[OpenCLI 京东/淘宝适配](https://github.com/jackwener/OpenCLI/tree/main/clis/jd)**＋[使用 Skill](https://github.com/jackwener/OpenCLI/blob/main/skills/opencli-usage/SKILL.md) | CLI＋Skills / 社区 | 搜索、详情、评价、登录状态、购物车、加购（有 dry-run） | 京东 [`cart.js`](https://github.com/jackwener/OpenCLI/blob/main/clis/jd/cart.js) 确实读取登录账号购物车，返回商品、价格、数量和SKU。需 Chrome＋Browser Bridge扩展＋登录态。**未发现京东订单列表适配**；购物车接口地区参数固定、页面回退字段可能缺失，价格/地区/完整性待实测。Node >=21。 |
| **[京东价格保护 Skill](https://github.com/xububble/JD_Price_Protection_Skill)** | 浏览器流程 Skill / 社区 | 读取京东价格保护页的可保价订单，按时间筛选，受授权时申请价保 | **能查看价保页面里的本人订单**，不等于全部京东订单。默认近30天是技能范围，不代表所有商品统一支持30天保价。仅Markdown流程，需宿主浏览器能力；[实际文件](https://github.com/xububble/JD_Price_Protection_Skill/blob/main/JD%E4%BF%9D%E4%BB%B7%20SKILL.md)不是标准文件名，安装时需整理为SKILL.md。未实测退款/保价成功。 |
| **[JD-Taobao Browser MCP](https://github.com/HaonanYu123/JD-Taobao-MCP)** | MCP＋Playwright / 社区 | 京东/淘宝/天猫手动登录、搜索、商品参数、评价、页面快照 | [server.py](https://github.com/HaonanYu123/JD-Taobao-MCP/blob/main/server.py)确有工具。**可复用登录态，但没有专门的个人订单列表工具**；默认禁止加购/购买。文档与安装脚本偏Windows，Mac配置及业务可用性待验收。 |
| **[JD Shopping MCP](https://github.com/abc354402600/JD-Shopping-MCP)** | MCP / 社区 | 公开商品价格、规格、店铺、搜索、商品比较 | 明确**不登录、不读个人订单、不加购**。公开价不保证PLUS/券后价/地区补贴；搜索失败可能通过Bing发现商品，排序不等于京东App。此项为README核查。 |
| **[JD Saver](https://github.com/17678319606/jd-saver)** | MCP / 社区＋京东联盟API | 优惠券、推广链接、商品查询、价格记录、凑单方案 | [工具代码](https://github.com/17678319606/jd-saver/blob/main/server/__main__.py)可核。需联盟Key/Secret/PID，**不是个人京东订单工具**；历史价格来自本服务数据库积累，不是完整历史价数据库，链接可能含推广佣金。 |
| **[1688 UTP Shopping](https://github.com/next-1688/1688-utp-shopping)** | Skill＋CLI＋MCP / 1688 UTP生态项目，具体官方归属待补证 | 搜货、同款、购物车、创建/查询/取消checkout、扫码绑定身份 | 工具包括按 `checkout_id` 的 `utp_checkout_get`，**仅能确认这条购物链路中的查单能力，未发现原1688账号所有旧订单/物流列表**。默认服务host为仓库指定的 `ucp-b2b.com`；底层为 `@ut-protocol/utp` 原生二进制，本次只核包装与文档，未运行或审透底层交易代码。 |
| **[闲鱼 Skills](https://github.com/donggeai/xianyu-skills)** | Skill＋CLI＋Chrome扩展 / 社区 | 本人商品、主页、消息、商品查询，以及发布/互动工具 | [CLI](https://github.com/donggeai/xianyu-skills/blob/main/scripts/cli.py)、[个人页实现](https://github.com/donggeai/xianyu-skills/blob/main/scripts/xianyu/profile.py)可核。Chrome登录＋本地bridge；**本人商品/消息可读，不等于购买订单或物流可读**。页面文本与已加载商品有截取限制。 |

| **[唯品会 AI Skills](https://github.com/vipshop/vipshop-ai-skills)** | 唯品会品牌组织发布 / Skills＋Python脚本 | 扫码登录、商品搜索/详情、促销、图片搜品 | [登录脚本](https://github.com/vipshop/vipshop-ai-skills/blob/main/vipshop-skills/vipshop-user-login/scripts/vip_login.py)使用passport.vip.com，商品接口使用mapi-pc.vip.com。**当前未实现个人订单查询**；README概述虽然提订单，但具体功能仍列未来规划，不能照宣传表述认定已支持。 |
| **[maishou](https://github.com/aahl/skills/tree/47edd621dff44253677d2ed14c223393ca020407/skills/maishou)** | Skill＋Python / 社区＋第三方导购服务 | 淘宝、京东、拼多多、苏宁、唯品会等商品与优惠聚合查询 | [固定版本Skill](https://github.com/aahl/skills/blob/47edd621dff44253677d2ed14c223393ca020407/skills/maishou/SKILL.md)与[脚本](https://github.com/aahl/skills/blob/47edd621dff44253677d2ed14c223393ca020407/skills/maishou/scripts/main.py)有search/detail实现，访问maishou88.com。**不读取消费者本人账号订单**，可能含推广代码；平台枚举不等于每家数据今日已可用。 |
| **[OrderWise-Agent](https://github.com/ucloud/orderwise-agent)** | MCP＋手机Agent / UCloud组织开源 | 登录云手机后比较美团、京东外卖、淘宝闪购商品价、配送费、打包费和总价 | 当前[MCP文件](https://github.com/ucloud/orderwise-agent/blob/main/mcp_mode/mcp_server/order_wise_mcp_server.py)只注册compare_prices。**不是个人历史订单管理器**；依赖Android/云手机、ADB、模型和各平台登录，部署成本高于查询型MCP。 |

补充辨别：`zironglv/taobao-native` 是社区整理的 Skill，`Zaki362/taobao-agent` 是连接淘宝桌面 MCP 的社区购物应用，它们依赖同一套淘宝底层能力。优先参考淘宝官方 Skill；不能把社区仓库直接标成淘宝官方发布渠道。

### 13.2 不应被误算为“个人购物订单查询”的结果

- **京东官方支付项目**：[jd-aipay-skill](https://github.com/jd-opensource/jd-aipay-skill)、[jd-clawtip-payment-skill](https://github.com/jd-opensource/jd-clawtip-payment-skill)分别偏支付业务接入/联调与支付Token/支付请求，不提供通用个人京东历史订单列表。
- **京东联盟文档 Skill**：[jd-api-doc-skill](https://github.com/virgokid/jd-api-doc-skill)读取联盟API文档，其中“订单查询”是联盟接口，不能当作消费者账号订单。
- **秒杀商品推荐**：`mcp-jd-seckill` 等项目名称含“秒杀”，但README列的是商品筛选推荐，不代表自动抢购实现。
- **ali-mcp**：[项目](https://github.com/Tsinglung-Tseng/ali-mcp)仍披露选择器待校正和部分发布工具stub，不宜作为成熟个人订单方案。
- **目录命中不等于可安装**：本次 `skills find jingdong` 命中部分volces目录项，但Skills.sh对应链接有404/迁移；未追到原包的项目不列已验证能力。


其他缺口：拼多多消费端的个人订单读取尚未找到本轮可确认实现；得物、苏宁、网易严选、小米有品的消费者私单工具也未核实。检索到的商家订单API、ERP对接、开发示例、静态接口文档不替代消费者能力；“未找到”不代表断言全网不存在。

Parcel Pilot 更正：[原项目](https://github.com/jieyangxchen/parcel-pilot-mcp)已有淘宝订单页物流摘要解析器；京东、菜鸟目前有浏览器登录/适配框架，真实页面选择器仍需账号验证，不能笼统写成三家个人订单物流均已可用。

### 13.3 旅游：新增接入与个人订单边界

| 新增/复核项目 | 类型与来源 | 核查到的实际能力 | 个人订单、授权与限制 |
| --- | --- | --- | --- |
| **[12306-train-assistant](https://github.com/infometa/workbuddyskills/tree/78170571d08e7d38c6baf0a13ef805487bfa6dc2/skills/12306-train-assistant)** | Skill＋Python CLI / 社区汇集仓库，非铁路官方 | **扫码登录、个人普通/未完成订单、进行中/已处理候补订单**，以及乘车人等；有真实HTTP实现 | Python＋requests，本地保存Cookie；从代码看不依赖WorkBuddy私有工具，可迁移性尚待真机验证。还含订单写操作，后续若接入需明确只读范围。**当前是源码已实现、账号未实测**，不是保证登录和候补查询今天一定成功。见下方细证。 |
| **[携程 TripAI 直接 Skill](https://github.com/trips-ai/tripai-skill)** | Skill＋携程问道官域API / 仓库自称官方，作者归属待官网反链补证 | 酒店、机票、火车、门票、一日游、演出等查询和推荐 | [SKILL](https://github.com/trips-ai/tripai-skill/blob/main/SKILL.md)调用wendao-skill-prod.ctrip.com，Key入口为[携程问道](https://www.ctrip.com/wendao/openclaw)，该页本次出现验证码壳。**未见我的订单工具**。README提TripGenie，但当前树未见对应tripgenie目录，不能宣称国际技能包完整存在。 |
| **[美团酒旅 meituan-travel](https://clawhub.ai/meituan-travel-ai/skills/meituan-travel)** | Skill＋CLI / 发布者自称官方，已核官域API，仍待品牌反链补证 | 酒店、航班、火车、景点和出行规划、产品跳转链接 | `@meituan-travel/ht-ai-open`真实请求mcp-open-cater.meituan.com；扫码Passport获取Token。**登录不代表能查个人历史订单**，当前核到的是查询/推荐。与美团红包、跑腿是不同业务；价格含占位符时不能当精确报价。 |
| **[同程 DeepTrip](https://clawhub.ai/tclxhai-lv/skills/tc-deeptrip)** | Skill＋Python / 发布者身份按自述，服务位于同程官域 | 酒店、机票等旅行问答/推荐，返回PC/手机产品链接 | 调用dtgw.ly.com/deeptrip/claw/chat；文档称可用默认额度，提高配额通过同程App程心AI或[DeepTrip](https://deeptrip.ly.com/)获取激活信息。**未见个人历史订单接口**。产品二维码跳转不等于账号授权查询。 |
| **[Trip Scout](https://github.com/treesan/trip-scout)** | 综合旅行Skill＋实际脚本 / 社区 | 组合FlyAI、携程问道、携程登录页价格/评论、机票监测、自驾规划；另有一嗨/神州网点查询 | [脚本目录](https://github.com/treesan/trip-scout/tree/main/scripts)不是空提示词，但依赖Python/Playwright/Node及多套Key/登录态。**不提供个人订单列表**。租车子能力只是网点，不含租车订单、实时租金或支付。维护成本较高。 |
| **[FlyAI](https://open.fly.ai/)**＋[Skill](https://github.com/alibaba-flyai/flyai-skill) | 原条目升级：官网直接分发，阿里联系证据已补齐 | 飞猪官方库存相关机酒、景点/产品、万豪酒店/套餐等搜索和预订跳转 | 官网直接列安装该GitHub技能，归属证据已强于仓库名称。仍**未见我的飞猪订单或万豪会员积分接口**；[服务条款](https://terms.alicdn.com/legal-agreement/terms/common_product_agreement/20260325103724513/20260325103724513.html)写第三方预订跳转。Key/增强功能权限按当次服务验证。 |
| **[途牛 tuniu-cli](https://github.com/tuniucorp/tuniu-cli)** | 原条目复核：官方CLI＋Skill＋远程MCP | 机酒、火车、门票、邮轮、度假查询；建单和部分取消 | 需TUNIU_API_KEY与产品域权限；[SKILL](https://github.com/tuniucorp/tuniu-cli/blob/main/SKILL.md)下单返回orderId/orderDetailUrl，后续到App/小程序跟进。**未列读取个人App全部历史订单的工具**；动态tools/list未调用，不从创建订单能力推导旧订单访问权。 |
| **[去哪儿酒店评论 Actor](https://apify.com/factden/qunar-hotel-reviews-scraper)** | Apify Actor，可通过Apify MCP调用 / 社区，观察级 | 公开酒店评论、评分抓取 | 需Apify账号/额度；**非去哪儿官方，也不查个人订单**，不含报价预订。只有发布者文档，未审完整实现，优先级低于源码已核项目。 |

### 13.4 新发现的 12306 候补查询：源码证据与未验部分

这一个项目与原表的 Joooook MCP/Skill 是**不同实现**。原结论“Joooook 两个项目仅查询公开余票，不含登录/个人订单”仍成立；新项目扩大了候选范围。

- 固定版本：`78170571d08e7d38c6baf0a13ef805487bfa6dc2`，文档版本0.1.7；[client.py](https://github.com/infometa/workbuddyskills/blob/78170571d08e7d38c6baf0a13ef805487bfa6dc2/skills/12306-train-assistant/client.py)。对比固定SHA与main文件字节相同。
- 扫码登录实际调用铁路域名 `/passport/web/create-qr64`、`checkqr`，扫码后完成 `auth/uamtk` 与 `uamauthclient`，再核对登录状态；没有发现必须经WorkBuddy私有网关的依赖。原始作者/首发来源未确认，不能标铁路官方。
- [`orders`](https://github.com/infometa/workbuddyskills/blob/78170571d08e7d38c6baf0a13ef805487bfa6dc2/skills/12306-train-assistant/client.py#L1125)使用 `/otn/queryOrder/queryMyOrder`；`order-no-complete`使用 `queryMyOrderNoComplete`。
- [`candidate-orders`](https://github.com/infometa/workbuddyskills/blob/78170571d08e7d38c6baf0a13ef805487bfa6dc2/skills/12306-train-assistant/client.py#L1151)区分 `/otn/afterNateOrder/queryUnHonourHOrder`（进行中）与 `queryProcessedHOrder`（已处理），解析订单号、状态、提交/截止时间、车次、席别、乘客等。
- [`candidate-queue`](https://github.com/infometa/workbuddyskills/blob/78170571d08e7d38c6baf0a13ef805487bfa6dc2/skills/12306-train-assistant/client.py#L1130)只返回flag/status/isAsync等状态标志，**不等于精确排队名次、排队人数或兑现概率**。
- 当前候补摘要只取每单 `needs[0]`；若一单含多个车次/需求，必须结合raw核对完整条件，不能把摘要当完整订单。
- Cookie明文存于技能旁的cache JSON，没有显式设置文件权限；安装使用前应处理本地保存方式与读写工具范围。这里只记录与接入直接相关的实现限制，不代表已完成全部安全审计。
- **尚未完成**：实号扫码登录、验证码/风控适配、真实候补返回、数据完整性和Codex/DSH实际调用验收。本次没有扫描二维码、查询个人信息、提交/取消订单。

### 13.5 按你的目标选候选

| 目标 | 先核验的候选 | 选择理由与仍需验证的部分 |
| --- | --- | --- |
| 查我的淘宝订单/购物车 | 淘宝官方桌面MCP | 官方入口已核；先确认你的账号能开通，再只读查一笔订单 |
| 导出淘宝采购记录/查物流取件码 | taobao-sourcing-mcp | 有专用实现；需核对分页、日期、订单数量和字段完整性 |
| 查我的京东购物车 | OpenCLI京东适配 | 存在真实cart实现；先核对地区、SKU数量和价格，不从读成功推导可下单 |
| 查看可保价的京东订单 | 京东价格保护Skill | 直接走本人登录后的价保页面；读取与提交申请分开验证 |
| 查我的12306候补 | 新增12306-train-assistant | 有扫码及候补接口代码；优先做只读接入审查与实号查询，不启用下单/取消流程 |
| 旅游查价和行程建议 | FlyAI、携程TripAI、同程DeepTrip | 搜索接口比较明确；它们不是个人历史行程聚合器 |

本轮仍未确认携程、飞猪、同程、去哪儿个人历史订单通用读取工具；也未确认国内航司个人行程通用MCP。平台内品牌Agent的报道、商家合作API和网页预订链接不能代替这些能力。
