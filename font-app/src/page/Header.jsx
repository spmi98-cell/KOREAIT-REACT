import { Link, NavLink } from 'react-router'

const navLinkStyle = ({ isActive }) => ({
  fontSize: '15px',
  fontWeight: isActive ? '700' : '500',
  color: isActive ? '#2563EB' : '#1A1A1A',
  textDecoration: 'none',
  borderBottom: isActive ? '2px solid #2563EB' : '2px solid transparent',
  paddingBottom: '4px',
})

function Header() {
  return (
    <header
      className="flex items-center px-10"
      style={{
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid #E5E7EB',
        height: '64px',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      <nav className="flex items-center gap-8">
        <Link
          to="/"
          style={{ fontSize: '18px', fontWeight: '700', color: '#1A1A1A', textDecoration: 'none' }}
        >
          MyApp
        </Link>
        <NavLink to="/board" style={navLinkStyle}>
          게시판
        </NavLink>
        <NavLink to="/member" style={navLinkStyle}>
          회원정보
        </NavLink>
      </nav>
      <div style={{ flex: 1 }} />
      <Link
        to="/login"
        style={{
          backgroundColor: '#2563EB',
          color: '#FFFFFF',
          fontSize: '14px',
          fontWeight: '500',
          padding: '10px 24px',
          borderRadius: '6px',
          textDecoration: 'none',
        }}
      >
        로그인
      </Link>
    </header>
  )
}

export default Header
