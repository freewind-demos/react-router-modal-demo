import { Routes, Route, useParams, useNavigate, Link } from 'react-router'

// 模拟帖子数据
const posts = [
  { id: '1', title: 'React Router v7 发布', content: 'React Router v7 带来了全新的配置方式...' },
  { id: '2', title: '理解模态框路由化', content: '将模态框与路由结合，让 URL 记录状态...' },
  { id: '3', title: '深层链接与状态同步', content: '深层链接可以直接打开模态框，刷新页面保持状态...' },
]

// 帖子列表组件
function PostList() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>帖子列表</h1>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {posts.map((post) => (
          <li key={post.id} style={{ marginBottom: '10px' }}>
            <Link
              to={`/posts/${post.id}`}
              style={{
                display: 'block',
                padding: '15px',
                background: '#f5f5f5',
                textDecoration: 'none',
                color: '#333',
                borderRadius: '4px'
              }}
            >
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

// 帖子模态框组件
function PostModal() {
  const { id } = useParams()
  const navigate = useNavigate()

  // 根据 ID 查找帖子
  const post = posts.find((p) => p.id === id)

  // 如果帖子不存在，显示提示
  if (!post) {
    return (
      <div className="modal-overlay" onClick={() => navigate('/')}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <h2>帖子不存在</h2>
          <button onClick={() => navigate('/')}>关闭</button>
        </div>
      </div>
    )
  }

  return (
    <div className="modal-overlay" onClick={() => navigate('/')}>
      {/* 阻止事件冒泡，防止点击内容区关闭模态框 */}
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button
          className="modal-close"
          onClick={() => navigate('/')}
        >
          ×
        </button>
        <h2>{post.title}</h2>
        <p>{post.content}</p>
        <p style={{ color: '#666', fontSize: '14px' }}>
          当前 URL: /posts/{id}
        </p>
        <button onClick={() => navigate('/')}>关闭</button>
      </div>
    </div>
  )
}

// 根组件：配置路由规则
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

export default App
