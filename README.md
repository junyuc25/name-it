# 儿童识字小报生成器

一个纯前端Web应用，将儿童识字小报提示词生成逻辑与 Nano Banana Pro 图像生成 API 结合，自动生成精美的儿童识字小报图片。

## 功能特性

- 📝 **智能提示词生成**：根据主题自动匹配 15-20 个儿童词汇（汉字+拼音）
- 🎨 **AI 图像生成**：调用 Nano Banana Pro API 生成高质量儿童绘本风格图片
- 👶 **儿童友好**：专为 5-9 岁儿童设计的识字学习小报
- 💾 **本地保存**：支持下载生成的图片到本地
- 🔄 **实时进度**：可视化任务创建和生成进度
- 🔍 **提示词预览**：生成前可预览完整的 AI 绘图提示词

## 支持的主题

初期版本支持以下主题（持续扩展中）：

- 🛒 **超市**：收银员、苹果、货架、购物车等
- 🏥 **医院**：医生、护士、听诊器、药品等
- 🌳 **公园**：滑梯、秋千、风筝、自行车等

## 快速开始

### 1. 获取 API Key

访问 [Kie AI API Key 管理页面](https://kie.ai/api-key) 获取您的 API Key。

### 2. 启动本地服务器

由于使用了 ES6 Modules，不能直接双击打开 index.html。需要启动本地服务器：

**方式一：Python (推荐)**
```bash
# Python 3
python -m http.server 8000

# 或 Python 2
python -m SimpleHTTPServer 8000
```

**方式二：VS Code Live Server**
1. 安装 Live Server 扩展
2. 右键点击 index.html
3. 选择 "Open with Live Server"

**方式三：Node.js**
```bash
npx http-server -p 8000
```

### 3. 打开应用

在浏览器中访问：`http://localhost:8000`

### 4. 使用应用

1. **输入 API Key**：粘贴您的 Kie AI API Key（会自动保存到浏览器）
2. **输入主题**：例如 "超市"、"医院"、"公园"
3. **输入标题**：例如 "《走进超市》"、"《快乐医院》"
4. **（可选）调整高级设置**：纵横比、分辨率、输出格式
5. **预览提示词**：点击"预览提示词"查看生成的 AI 绘图提示词
6. **生成小报**：点击"生成小报"开始生成（约 30-60 秒）
7. **下载图片**：生成完成后，点击"下载图片"保存到本地

## 项目结构

```
name-pictures/
├── index.html                 # 主页面
├── css/
│   ├── main.css              # 全局样式
│   └── components.css         # 组件样式
├── js/
│   ├── config.js             # API配置
│   ├── vocabularyDatabase.js # 词汇数据库
│   ├── promptGenerator.js    # 提示词生成器
│   ├── apiClient.js          # API 客户端
│   ├── uiController.js       # UI 控制器
│   └── app.js                # 主应用
├── ai-docs/                   # 规范文档
│   ├── prompt.md             # 提示词模板规范
│   └── nano-banana-pro-api-specs.md  # API 规范
└── README.md                  # 本文件
```

## 技术架构

### 技术栈

- **前端**：纯 HTML + CSS + JavaScript (ES6 Modules)
- **图像生成**：Nano Banana Pro API
- **存储**：localStorage (API Key 持久化)

### 核心模块

#### 1. 词汇数据库 (`vocabularyDatabase.js`)

将主题映射到儿童词汇列表：

```javascript
'超市': {
  category1: {
    name: '核心角色与设施',
    words: [
      {pinyin: 'shōu yín yuán', chinese: '收银员'},
      {pinyin: 'huò jià', chinese: '货架'}
    ]
  },
  // ...
}
```

#### 2. 提示词生成器 (`promptGenerator.js`)

根据 `ai-docs/prompt.md` 模板生成完整的 AI 绘图提示词：

- 小报标题区（顶部）
- 小报主体（卡通场景）
- 必画物体与识字清单（自动填充词汇）
- 识字标注规则（拼音+汉字）
- 画风参数（儿童绘本风、高饱和度、8K分辨率）

#### 3. API 客户端 (`apiClient.js`)

封装 Nano Banana Pro API 交互：

- **创建任务**：提交生成请求，获取 taskId
- **查询状态**：轮询任务状态（waiting → success/fail）
- **完整工作流**：创建 + 轮询 + 返回结果

**轮询策略**：
- 间隔：3秒
- 最大尝试：100次（5分钟）
- 进度反馈：实时更新 UI

#### 4. UI 控制器 (`uiController.js`)

管理 UI 状态和 DOM 操作：

- **4个状态**：input（输入）→ generating（生成中）→ success（成功）/ error（失败）
- **进度管理**：进度条、进度文字
- **结果展示**：图片显示、下载功能
- **错误处理**：友好的错误提示

#### 5. 主应用 (`app.js`)

协调所有模块，处理用户交互：

- 表单验证
- 提示词生成
- API 调用
- 进度更新
- 结果展示

## API 配置

### 默认参数

```javascript
{
  model: "nano-banana-pro",
  aspectRatio: "2:3",        // A4 竖版
  resolution: "4K",          // 高质量
  outputFormat: "png"        // PNG 格式
}
```

### API 端点

- **创建任务**：`POST https://api.kie.ai/api/v1/jobs/createTask`
- **查询状态**：`GET https://api.kie.ai/api/v1/jobs/recordInfo?taskId={taskId}`

### 认证方式

```
Authorization: Bearer {YOUR_API_KEY}
```

## 使用示例

### 示例 1：超市主题

**输入**：
- 主题：超市
- 标题：《走进超市》

**生成的词汇**：
- 收银员、货架、购物车、苹果、牛奶、面包、出口、灯

**生成时间**：约 45 秒

### 示例 2：医院主题

**输入**：
- 主题：医院
- 标题：《快乐医院》

**生成的词汇**：
- 医生、护士、听诊器、体温计、药、急救室、红十字

**生成时间**：约 50 秒

## 常见问题

### Q: 为什么双击 index.html 无法打开？

A: 因为使用了 ES6 Modules，需要通过 HTTP 服务器访问。请使用上述方法之一启动本地服务器。

### Q: API Key 安全吗？

A: API Key 保存在浏览器的 localStorage 中，仅在您的设备上可见。但纯前端应用无法完全保护 API Key，请妥善保管您的 Key。

### Q: 支持哪些主题？

A: 当前支持：超市、医院、公园。未来会扩展更多主题（学校、动物园、餐厅等）。

### Q: 可以自定义词汇吗？

A: 当前版本使用预设词汇库。自定义词汇功能在开发计划中。

### Q: 生成失败怎么办？

A: 请检查：
1. API Key 是否正确
2. 网络连接是否正常
3. 账户余额是否充足
4. 查看错误提示信息

### Q: 生成时间为什么这么长？

A: AI 图像生成需要 30-60 秒。应用会显示实时进度，请耐心等待。

### Q: 图片质量如何调整？

A: 在"高级设置"中调整：
- **分辨率**：1K（快速）/ 2K（平衡）/ 4K（高质量）
- **纵横比**：2:3（推荐A4竖版）/ 3:4 / 9:16
- **输出格式**：PNG（无损）/ JPG（较小）

## 浏览器兼容性

- ✅ Chrome 61+
- ✅ Firefox 60+
- ✅ Safari 11+
- ✅ Edge 79+

**注意**：需要现代浏览器支持 ES6 Modules 和 Fetch API。

## 开发计划

### 短期计划
- [ ] 扩展更多主题（学校、动物园、餐厅、交通等）
- [ ] 添加词汇数量调整选项
- [ ] 支持自定义词汇列表
- [ ] 添加生成历史记录

### 长期计划
- [ ] AI 动态词汇生成（支持任意主题）
- [ ] 批量生成功能
- [ ] 模板定制化
- [ ] 社交分享功能
- [ ] 多语言支持

## 贡献指南

欢迎提交 Issue 和 Pull Request！

### 添加新主题

编辑 `js/vocabularyDatabase.js`：

```javascript
export const VOCABULARY_DATABASE = {
  // 现有主题...

  '您的主题': {
    category1: {
      name: '核心角色与设施',
      words: [
        { pinyin: 'pin yin', chinese: '汉字' },
        // 3-5个词汇
      ]
    },
    category2: {
      name: '常见物品/工具',
      words: [
        // 5-8个词汇
      ]
    },
    category3: {
      name: '环境与装饰',
      words: [
        // 3-5个词汇
      ]
    }
  }
};
```

## 许可证

MIT License

## 致谢

- [Nano Banana Pro API](https://kie.ai) - AI 图像生成服务
- prompt.md - 儿童识字小报提示词设计规范

## 联系方式

如有问题或建议，欢迎通过 Issue 反馈。

---

**祝您使用愉快！** 🎉
