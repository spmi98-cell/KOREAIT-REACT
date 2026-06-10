function Paging({ totalCount, pageSize, currentPage, onPageChange }) {
  const totalPages = Math.ceil(totalCount / pageSize)

  const btnStyle = (isActive) => ({
    width: '36px',
    height: '36px',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '500',
    fontFamily: 'Inter, system-ui, sans-serif',
    cursor: 'pointer',
    border: isActive ? 'none' : '1px solid #E5E7EB',
    backgroundColor: isActive ? '#2563EB' : '#FFFFFF',
    color: isActive ? '#FFFFFF' : '#1A1A1A',
  })

  const arrowStyle = (disabled) => ({
    ...btnStyle(false),
    color: '#6B7280',
    cursor: disabled ? 'default' : 'pointer',
    opacity: disabled ? 0.4 : 1,
  })

  return (
    <div className="flex items-center justify-center" style={{ gap: '4px', paddingTop: '8px' }}>
      <button
        style={arrowStyle(currentPage === 1)}
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        &lt;
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          style={btnStyle(page === currentPage)}
          onClick={() => onPageChange(page)}
        >
          {page}
        </button>
      ))}

      <button
        style={arrowStyle(currentPage === totalPages)}
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        &gt;
      </button>
    </div>
  )
}

export default Paging
