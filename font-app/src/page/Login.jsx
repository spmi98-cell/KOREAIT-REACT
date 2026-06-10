import { useNavigate } from 'react-router'

function Login() {
  const navigate = useNavigate()

  return (
    <div
      className="flex items-center justify-center"
      style={{ minHeight: '100vh', backgroundColor: '#FFFFFF', fontFamily: 'Inter, system-ui, sans-serif' }}
    >
      <div style={{ width: '436px', display: 'flex', flexDirection: 'column', gap: '28px' }}>

        <div className="flex flex-col items-center" style={{ gap: '12px' }}>
          <div
            className="flex items-center justify-center"
            style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#4F46E5' }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>
          <span style={{ fontSize: '24px', fontWeight: '700', color: '#1A1A1A' }}>로그인</span>
          <span style={{ fontSize: '14px', color: '#6B7280' }}>다시 오신 것을 환영합니다</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '13px', fontWeight: '500', color: '#1A1A1A' }}>아이디</span>
            <div
              className="flex items-center"
              style={{ height: '48px', borderRadius: '8px', border: '1px solid #E5E7EB', backgroundColor: '#FFFFFF', padding: '0 16px' }}
            >
              <input
                type="text"
                placeholder="아이디를 입력하세요"
                style={{ flex: 1, border: 'none', outline: 'none', fontSize: '14px', color: '#1A1A1A', backgroundColor: 'transparent' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '13px', fontWeight: '500', color: '#1A1A1A' }}>비밀번호</span>
            <div
              className="flex items-center justify-between"
              style={{ height: '48px', borderRadius: '8px', border: '1px solid #E5E7EB', backgroundColor: '#FFFFFF', padding: '0 16px' }}
            >
              <input
                type="password"
                placeholder="••••••••"
                style={{ flex: 1, border: 'none', outline: 'none', fontSize: '14px', color: '#1A1A1A', backgroundColor: 'transparent' }}
              />
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ cursor: 'pointer', flexShrink: 0 }}>
                <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
                <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
                <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
                <path d="m2 2 20 20" />
              </svg>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center" style={{ gap: '8px' }}>
              <div style={{ width: '18px', height: '18px', borderRadius: '4px', border: '1.5px solid #E5E7EB', backgroundColor: '#FFFFFF', flexShrink: 0 }} />
              <span style={{ fontSize: '13px', color: '#6B7280' }}>로그인 상태 유지</span>
            </div>
            <span style={{ fontSize: '13px', fontWeight: '500', color: '#4F46E5', cursor: 'pointer' }}>비밀번호 찾기</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <button
            onClick={() => navigate('/')}
            style={{ width: '100%', height: '48px', borderRadius: '8px', backgroundColor: '#4F46E5', color: '#FFFFFF', fontSize: '15px', fontWeight: '600', border: 'none', cursor: 'pointer' }}
          >
            로그인
          </button>
        </div>

        <div className="flex items-center justify-center" style={{ gap: '6px' }}>
          <span style={{ fontSize: '13px', color: '#6B7280' }}>계정이 없으신가요?</span>
          <span onClick={() => navigate('/join')} style={{ fontSize: '13px', fontWeight: '600', color: '#4F46E5', cursor: 'pointer' }}>회원가입</span>
        </div>

      </div>
    </div>
  )
}

export default Login
