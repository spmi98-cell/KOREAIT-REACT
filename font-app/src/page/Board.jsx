import { useState } from 'react'
import boardData from '../assets/mock/boardData'
import Paging from './Paging'
import WriteModal from './WriteModal'

const PAGE_SIZE = 10

const colStyle = {
  checkbox: { width: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' },
  number:   { width: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' },
  title:    { flex: 1, display: 'flex', alignItems: 'center', height: '100%', padding: '0 16px' },
  author:   { width: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' },
  views:    { width: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' },
  date:     { width: '160px', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' },
}

const headerText = { fontSize: '13px', fontWeight: '600', color: '#6B7280', fontFamily: 'Inter, system-ui, sans-serif' }
const cellText   = { fontSize: '13px', fontWeight: 'normal', color: '#6B7280', fontFamily: 'Inter, system-ui, sans-serif' }
const titleText  = { fontSize: '14px', fontWeight: 'normal', color: '#1A1A1A', fontFamily: 'Inter, system-ui, sans-serif' }

function Board() {
  const [posts, setPosts] = useState([...boardData])
  const [currentPage, setCurrentPage] = useState(1)
  const [showModal, setShowModal] = useState(false)

  const sorted = [...posts].sort((a, b) => b.id - a.id)
  const startIdx = (currentPage - 1) * PAGE_SIZE
  const pageData = sorted.slice(startIdx, startIdx + PAGE_SIZE)

  const handleSave = ({ title, content }) => {
    const newPost = {
      id: Math.max(...posts.map((p) => p.id)) + 1,
      title,
      content,
      author: '관리자',
      views: 0,
      date: new Date().toISOString().slice(0, 10),
    }
    setPosts((prev) => [newPost, ...prev])
    setCurrentPage(1)
    setShowModal(false)
  }

  return (
    <div style={{ backgroundColor: '#F9FAFB', minHeight: 'calc(100vh - 64px)', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ padding: '32px 40px', display: 'flex', flexDirection: 'column', gap: '20px' }}>

        <div className="flex items-center" style={{ gap: '8px' }}>
          <span style={{ fontSize: '22px', fontWeight: '700', color: '#1A1A1A' }}>게시판</span>
          <div style={{ flex: 1 }} />
          <button
            onClick={() => setShowModal(true)}
            style={{ backgroundColor: '#2563EB', color: '#FFFFFF', fontSize: '14px', fontWeight: '500', padding: '8px 20px', borderRadius: '6px', border: 'none', cursor: 'pointer' }}
          >
            글쓰기
          </button>
          <button style={{ backgroundColor: '#DC2626', color: '#FFFFFF', fontSize: '14px', fontWeight: '500', padding: '8px 20px', borderRadius: '6px', border: 'none', cursor: 'pointer' }}>
            삭제
          </button>
        </div>

        <div style={{ height: `${PAGE_SIZE * 48 + 48}px` }}>
          <div style={{ backgroundColor: '#FFFFFF', borderRadius: '8px', border: '1px solid #E5E7EB', overflow: 'hidden' }}>
            <div className="flex" style={{ backgroundColor: '#F8FAFC', height: '48px', borderBottom: '1px solid #E5E7EB' }}>
              <div style={colStyle.checkbox}>
                <div style={{ width: '18px', height: '18px', borderRadius: '4px', border: '1.5px solid #D1D5DB', backgroundColor: '#FFFFFF' }} />
              </div>
              <div style={colStyle.number}><span style={headerText}>글번호</span></div>
              <div style={colStyle.title}><span style={headerText}>글제목</span></div>
              <div style={colStyle.author}><span style={headerText}>글쓴이</span></div>
              <div style={colStyle.views}><span style={headerText}>조회수</span></div>
              <div style={colStyle.date}><span style={headerText}>최종수정일</span></div>
            </div>

            {pageData.map((row) => (
              <div key={row.id} className="flex" style={{ height: '48px', borderBottom: '1px solid #E5E7EB' }}>
                <div style={colStyle.checkbox}>
                  <div style={{ width: '18px', height: '18px', borderRadius: '4px', border: '1.5px solid #D1D5DB', backgroundColor: '#FFFFFF' }} />
                </div>
                <div style={colStyle.number}><span style={cellText}>{row.id}</span></div>
                <div style={colStyle.title}><span style={titleText}>{row.title}</span></div>
                <div style={colStyle.author}><span style={cellText}>{row.author}</span></div>
                <div style={colStyle.views}><span style={cellText}>{row.views}</span></div>
                <div style={colStyle.date}><span style={cellText}>{row.date}</span></div>
              </div>
            ))}
          </div>
        </div>

        <Paging
          totalCount={posts.length}
          pageSize={PAGE_SIZE}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />

      </div>

      {showModal && (
        <WriteModal onClose={() => setShowModal(false)} onSave={handleSave} />
      )}
    </div>
  )
}

export default Board
