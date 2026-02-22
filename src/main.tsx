import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ConfigProvider, App as AntApp } from 'antd';
import ruRU from 'antd/locale/ru_RU';
import SignUpPage from './pages/SignUp/SignUpPage';
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ConfigProvider
      locale={ruRU}
      theme={{
        token: {
          fontFamily: "'IBM Plex Sans', sans-serif",
        },
      }}
    >
      <AntApp>
        <SignUpPage />
      </AntApp>
    </ConfigProvider>
  </StrictMode>,
)
