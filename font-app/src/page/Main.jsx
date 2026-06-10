import { useOutlet, Link } from 'react-router'
import Header from './Header'

function HomeContent() {
  return (
    <div style={{ backgroundColor: '#F9FAFB', minHeight: 'calc(100vh - 64px)', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div
        className="flex flex-col items-center justify-center text-center"
        style={{ padding: '80px 0 60px' }}
      >
        <h1 style={{ fontSize: '40px', fontWeight: '700', color: '#1A1A1A', margin: 0, letterSpacing: 'normal' }}>
          환영합니다
        </h1>
        <p style={{ fontSize: '18px', color: '#6B7280', marginTop: '16px' }}>
          게시판과 회원정보를 관리할 수 있는 플랫폼입니다
        </p>
      </div>

      <div className="flex gap-6" style={{ padding: '0 80px 40px' }}>
        <div
          className="flex flex-col gap-4 rounded-xl"
          style={{ flex: 1, backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB', padding: '32px' }}
        >
          <div
            className="flex items-center justify-center rounded-xl"
            style={{ width: '48px', height: '48px', backgroundColor: '#EFF6FF' }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="7" height="7" x="3" y="3" rx="1" />
              <rect width="7" height="7" x="3" y="14" rx="1" />
              <path d="M14 4h7" /><path d="M14 9h7" /><path d="M14 15h7" /><path d="M14 20h7" />
            </svg>
          </div>
          <Link to="/board" style={{ fontSize: '20px', fontWeight: '600', color: '#1A1A1A', textDecoration: 'none' }}>게시판</Link>
          <p style={{ fontSize: '14px', color: '#6B7280', lineHeight: '1.5', margin: 0 }}>
            공지사항, 자유게시판 등 다양한 게시판을 관리하세요.
          </p>
        </div>

        <div
          className="flex flex-col gap-4 rounded-xl"
          style={{ flex: 1, backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB', padding: '32px' }}
        >
          <div
            className="flex items-center justify-center rounded-xl"
            style={{ width: '48px', height: '48px', backgroundColor: '#EFF6FF' }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 1-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1A1A1A', margin: 0 }}>회원정보</h2>
          <p style={{ fontSize: '14px', color: '#6B7280', lineHeight: '1.5', margin: 0 }}>
            회원 목록 조회, 정보 수정 및 권한을 관리하세요.
          </p>
        </div>
      </div>
    </div>
  )
}

function Main() {
  const outlet = useOutlet()
  return (
    <>
      <Header />
      <main>{outlet || <HomeContent />}</main>
    </>
  )
}

export default Main
