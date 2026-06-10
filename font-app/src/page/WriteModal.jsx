import { useState } from 'react'

const MAX_CONTENT = 800

function WriteModal({ onClose, onSave }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  const handleSave = () => {
    if (!title.trim() || !content.trim()) return
    onSave({ title, content })
  }

  const handleContentChange = (e) => {
    if (e.target.value.length <= MAX_CONTENT) setContent(e.target.value)
  }

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0,
        backgroundColor: 'rgba(0,0,0,0.4)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 100,
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '600px', backgroundColor: '#FFFFFF',
          borderRadius: '12px', overflow: 'hidden',
          boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
        }}
      >
        <div className="flex items-center justify-between" style={{ padding: '20px 24px', borderBottom: '1px solid #E5E7EB' }}>
          <span style={{ fontSize: '18px', fontWeight: '700', color: '#1A1A1A' }}>게시글 쓰기</span>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', fontSize: '22px', color: '#6B7280', cursor: 'pointer', lineHeight: 1 }}
          >
            ×
          </button>
        </div>

        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '13px', fontWeight: '500', color: '#1A1A1A' }}>글제목</span>
            <input
              type="text"
              placeholder="제목을 입력하세요"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{
                height: '44px', borderRadius: '8px', border: '1px solid #E5E7EB',
                padding: '0 14px', fontSize: '14px', color: '#1A1A1A',
                outline: 'none', width: '100%', boxSizing: 'border-box',
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '13px', fontWeight: '500', color: '#1A1A1A' }}>글내용</span>
            <div style={{ position: 'relative' }}>
              <textarea
                placeholder="내용을 입력하세요"
                value={content}
                onChange={handleContentChange}
                style={{
                  width: '100%', height: '240px', borderRadius: '8px',
                  border: '1px solid #E5E7EB', padding: '12px 14px',
                  fontSize: '14px', color: '#1A1A1A', resize: 'none',
                  outline: 'none', boxSizing: 'border-box', lineHeight: '1.6',
                }}
              />
              <span style={{
                position: 'absolute', bottom: '10px', right: '14px',
                fontSize: '12px', color: content.length >= MAX_CONTENT ? '#DC2626' : '#6B7280',
              }}>
                {content.length}/{MAX_CONTENT}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end" style={{ padding: '16px 24px', borderTop: '1px solid #E5E7EB', gap: '8px' }}>
          <button
            onClick={onClose}
            style={{ padding: '8px 20px', borderRadius: '6px', border: '1px solid #E5E7EB', backgroundColor: '#FFFFFF', color: '#1A1A1A', fontSize: '14px', fontWeight: '500', cursor: 'pointer' }}
          >
            취소
          </button>
          <button
            onClick={handleSave}
            disabled={!title.trim() || !content.trim()}
            style={{
              padding: '8px 20px', borderRadius: '6px', border: 'none',
              backgroundColor: !title.trim() || !content.trim() ? '#93C5FD' : '#2563EB',
              color: '#FFFFFF', fontSize: '14px', fontWeight: '500', cursor: !title.trim() || !content.trim() ? 'default' : 'pointer',
            }}
          >
            저장
          </button>
        </div>
      </div>
    </div>
  )
}

export default WriteModal
