# React Router 模态框路由 Demo

## 简介

本 Demo 展示如何使用 React Router v7 将模态框与路由结合，实现模态框的路由化。

## 基本原理

### 什么是模态框路由化？

模态框路由化是指将模态框的状态存储在 URL 中，使得：
- 刷新页面后模态框状态保持不变
- 浏览器后退/前进按钮可以关闭/打开模态框
- 可以通过深层链接直接打开模态框

### 核心实现思路

1. **路由参数驱动模态框**：使用 URL 路径参数（如 `/posts/:id`）来控制模态框的显示和内容
2. **useParams 获取状态**：通过 `useParams` 钩子获取 URL 中的参数
3. **useNavigate 控制跳转**：通过 `useNavigate` 钩子实现模态框的关闭（导航回列表页）
4. **BrowserRouter 管理历史**：浏览器历史记录自动管理模态框的开闭状态

## 启动和使用

### 环境要求
- Node.js 18+
- npm 9+

### 安装和运行
```bash
npm install
npm run dev
```

### 访问方式
- 打开浏览器访问 http://localhost:5173
- 点击帖子标题打开模态框
- 观察 URL 从 `/` 变为 `/posts/1`

## 教程

### 1. 路由配置

在 React Router v7 中，我们使用 `Routes` 和 `Route` 组件来定义路由：

```tsx
import { Routes, Route, useParams, useNavigate, Link } from 'react-router'

function App() {
  return (
    <Routes>
      {/* 根路径显示帖子列表 */}
      <Route path="/" element={<PostList />} />

      {/* /posts/:id 路径显示模态框 */}
      <Route path="/posts/:id" element={<PostModal />} />
    </Routes>
  )
}
```

关键点：
- `:id` 是路由参数占位符，可以匹配任意值
- 当 URL 为 `/posts/1` 时，`PostModal` 组件会渲染
- 当 URL 为 `/` 时，只有 `PostList` 组件渲染

### 2. useParams 获取模态框参数

在模态框组件中，使用 `useParams` 获取 URL 中的参数：

```tsx
function PostModal() {
  const { id } = useParams()  // 获取 URL 中的 :id 参数
  const post = posts.find((p) => p.id === id)  // 根据 ID 查找数据

  if (!post) {
    return <div>帖子不存在</div>
  }

  return (
    <div>
      <h2>{post.title}</h2>
      <p>{post.content}</p>
    </div>
  )
}
```

`useParams` 返回的对象包含了路由参数：
- URL `/posts/1` → `{ id: '1' }`
- URL `/posts/abc` → `{ id: 'abc' }`

### 3. useNavigate 控制模态框关闭

使用 `useNavigate` 实现关闭模态框（返回列表页）：

```tsx
function PostModal() {
  const navigate = useNavigate()

  return (
    <div className="modal-overlay" onClick={() => navigate('/')}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>{post.title}</h2>
        {/* 点击遮罩层或关闭按钮时，导航回根路径 */}
        <button onClick={() => navigate('/')}>关闭</button>
      </div>
    </div>
  )
}
```

关键点：
- `navigate('/')` 会将 URL 切换到根路径
- 这会触发浏览器历史记录的变化
- 点击浏览器后退按钮时，会回到之前的 URL，从而关闭模态框

### 4. 浏览器历史记录与模态框

模态框路由化的核心优势在于利用浏览器历史记录：

| 操作 | URL 变化 | 效果 |
|------|----------|------|
| 点击帖子链接 | `/` → `/posts/1` | 打开模态框，入栈历史记录 |
| 点击关闭按钮 | `/posts/1` → `/` | 关闭模态框，退回历史记录 |
| 点击浏览器后退 | `/posts/1` → `/` | 关闭模态框 |
| 点击浏览器前进 | `/` → `/posts/1` | 打开模态框 |
| 刷新页面 | 保持 `/posts/1` | 模态框保持打开 |

### 5. 深层链接直接打开模态框

当用户访问深层链接（如 `/posts/2`）时：
1. React Router 匹配到 `/posts/:id` 路由
2. `PostModal` 组件渲染
3. `useParams()` 获取到 `id: '2'`
4. 根据 ID 查找并显示对应的帖子内容

这使得分享链接成为可能，用户可以直接分享特定帖子的链接。

### 6. 事件冒泡处理

在模态框中需要注意事件冒泡问题：

```tsx
<div className="modal-overlay" onClick={() => navigate('/')}>
  {/* 阻止冒泡，防止点击内容区关闭模态框 */}
  <div className="modal-content" onClick={(e) => e.stopPropagation()}>
    <h2>{post.title}</h2>
  </div>
</div>
```

- 点击遮罩层（overlay）：关闭模态框
- 点击内容区（content）：不关闭模态框（阻止冒泡）

## 关键代码详解

### App.tsx - 路由配置

```tsx
import { Routes, Route, useParams, useNavigate, Link } from 'react-router'

// 模拟数据
const posts = [
  { id: '1', title: 'React Router v7 发布', content: '...' },
  { id: '2', title: '理解模态框路由化', content: '...' },
  { id: '3', title: '深层链接与状态同步', content: '...' },
]

// 帖子列表组件
function PostList() {
  return (
    <div>
      <h1>帖子列表</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link to={`/posts/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

// 帖子模态框组件
function PostModal() {
  const { id } = useParams()      // 获取 URL 参数
  const navigate = useNavigate()   // 获取导航函数
  const post = posts.find((p) => p.id === id)

  return (
    <div className="modal-overlay" onClick={() => navigate('/')}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={() => navigate('/')}>×</button>
        <h2>{post?.title}</h2>
        <p>{post?.content}</p>
        <p>当前 URL: /posts/{id}</p>
        <button onClick={() => navigate('/')}>关闭</button>
      </div>
    </div>
  )
}

// 根组件：路由规则
function App() {
  return (
    <Routes>
      <Route path="/" element={<PostList />} />
      <Route path="/posts/:id" element={<PostModal />} />
    </Routes>
  )
}
```

### 核心原理总结

1. **路由即状态**：URL 是应用状态的唯一来源
2. **声明式路由**：使用 Route 组件声明路由规则
3. **参数驱动视图**：通过 URL 参数决定显示什么内容
4. **历史记录集成**：浏览器前进/后退自动控制模态框

## 注意事项

1. **路由顺序**：`/` 路径要放在 `/posts/:id` 之前，避免匹配顺序问题
2. **参数校验**：需要在组件中处理参数不存在的情况
3. **SEO 考虑**：模态框内容可能会被搜索引擎索引
4. **无障碍性**：需要为模态框添加键盘导航和焦点管理
