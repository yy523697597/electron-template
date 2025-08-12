import { Button } from 'antd'
import {
  BrowserRouter as Router,
  Link,
  Route,
  Routes,
  useNavigate
} from 'react-router-dom'

import WelcomeKit from '@/app/components/welcome/WelcomeKit'
import Test from '@/app/test'

// Home page component
function Home() {
  const navigate = useNavigate()

  const handleXXXClick = () => {
    // 命令式导航到 test 页面
    navigate('/test')
  }

  return (
    <>
      <WelcomeKit />
      <div style={{ marginTop: '20px' }}>
        <Link to="/test">
          <button style={{ padding: '8px 16px' }}>Go to Test Page</button>
        </Link>
        <Button
          onClick={handleXXXClick}
          style={{ padding: '8px 16px', marginLeft: '10px' }}
        >
          xxx (命令式跳转)
        </Button>
      </div>
    </>
  )
}

// Test page wrapper with navigation
function TestPage() {
  const navigate = useNavigate()
  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <button
          style={{ padding: '8px 16px' }}
          onClick={() => {
            navigate('/')
          }}
        >
          ← Back to Home
        </button>
      </div>
      <Test />
    </div>
  )
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/test" element={<TestPage />} />
      </Routes>
    </Router>
  )
}
