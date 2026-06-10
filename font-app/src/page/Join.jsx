import { useState } from 'react'
import { useNavigate } from 'react-router'
import DaumPostcode from 'react-daum-postcode'
import { checkId, signup } from '../api/joinApi'

const currentYear = new Date().getFullYear()
const years = Array.from({ length: 100 }, (_, i) => currentYear - i)
const months = Array.from({ length: 12 }, (_, i) => i + 1)
const days = Array.from({ length: 31 }, (_, i) => i + 1)

const selectStyle = (hasError) => ({
  flex: 1,
  height: '48px',
  borderRadius: '8px',
  border: `1px solid ${hasError ? '#EF4444' : '#E5E7EB'}`,
  backgroundColor: '#FFFFFF',
  padding: '0 12px',
  fontSize: '14px',
  color: '#1A1A1A',
  outline: 'none',
  cursor: 'pointer',
  appearance: 'none',
  WebkitAppearance: 'none',
})

function EyeOffIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
      <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
      <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
      <path d="m2 2 20 20" />
    </svg>
  )
}

function EyeOnIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function ErrorMsg({ msg }) {
  if (!msg) return null
  return <span style={{ fontSize: '12px', color: '#EF4444', marginTop: '4px' }}>{msg}</span>
}

function Join() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false)
  const [gender, setGender] = useState('male')
  const [showPostcode, setShowPostcode] = useState(false)
  const [idChecked, setIdChecked] = useState(false)
  const [idAvailable, setIdAvailable] = useState(false)

  const [form, setForm] = useState({
    id: '', email: '', name: '',
    year: '', month: '', day: '',
    password: '', passwordConfirm: '',
    phoneMid: '', phoneLast: '', postalCode: '', address: '', addressDetail: '',
  })

  const [errors, setErrors] = useState({})

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: '' }))
    if (field === 'id') {
      setIdChecked(false)
      setIdAvailable(false)
    }
  }

  const handleAddressComplete = (data) => {
    setForm(prev => ({ ...prev, address: data.address, postalCode: data.zonecode }))
    setErrors(prev => ({ ...prev, address: '' }))
    setShowPostcode(false)
  }

  const handleCheckId = async () => {
    if (!form.id.trim()) {
      setErrors(prev => ({ ...prev, id: '아이디를 입력하세요' }))
      return
    }
    try {
      await checkId(form.id)
      setIdChecked(true)
      setIdAvailable(true)
      setErrors(prev => ({ ...prev, id: '' }))
    } catch {
      setIdChecked(true)
      setIdAvailable(false)
      setErrors(prev => ({ ...prev, id: '이미 사용 중인 아이디입니다' }))
    }
  }

  const passwordMatch = form.password && form.passwordConfirm && form.password === form.passwordConfirm
  const passwordMismatch = form.passwordConfirm.length > 0 && form.password !== form.passwordConfirm

  const validate = () => {
    const e = {}
    if (!form.id.trim()) {
      e.id = '아이디를 입력하세요'
    } else if (!idAvailable) {
      e.id = '이미 사용 중인 아이디입니다'
    }
    if (!form.email.trim()) {
      e.email = '이메일을 입력하세요'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = '올바른 이메일 형식을 입력하세요'
    }
    if (!form.name.trim()) e.name = '이름을 입력하세요'
    if (!form.year || !form.month || !form.day) e.dob = '생년월일을 모두 선택하세요'
    if (!form.password) {
      e.password = '패스워드를 입력하세요'
    } else if (form.password.length < 8) {
      e.password = '패스워드는 8자 이상이어야 합니다'
    }
    if (!form.passwordConfirm) {
      e.passwordConfirm = '패스워드 확인을 입력하세요'
    } else if (form.password !== form.passwordConfirm) {
      e.passwordConfirm = '패스워드가 일치하지 않습니다'
    }
    if (!form.phoneMid.trim() || !form.phoneLast.trim()) e.phone = '핸드폰 번호를 입력하세요'
    if (!form.address) e.address = '주소를 검색하세요'
    return e
  }

  const handleSubmit = async () => {
    if (!idChecked) {
      alert('아이디 중복체크를 해주세요.')
      return
    }
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    const data = {
      userId: form.id,
      email: form.email,
      passwd: form.password,
      name: form.name,
      gender: gender === 'male' ? '남자' : '여자',
      birthDate: `${form.year}-${String(form.month).padStart(2, '0')}-${String(form.day).padStart(2, '0')}`,
      phone: `010-${form.phoneMid}-${form.phoneLast}`,
      postalCode: form.postalCode,
      address: form.address,
      addressDetail: form.addressDetail,
    }
    try {
      await signup(data)
      alert('회원가입이 완료되었습니다.')
      navigate('/login')
    } catch {
      alert('회원가입에 실패했습니다. 다시 시도해주세요.')
    }
  }

  const inputBox = (hasError) => ({
    height: '48px',
    borderRadius: '8px',
    border: `1px solid ${hasError ? '#EF4444' : '#E5E7EB'}`,
    backgroundColor: '#FFFFFF',
    padding: '0 16px',
    display: 'flex',
    alignItems: 'center',
  })

  return (
    <div
      className="flex items-center justify-center"
      style={{ minHeight: '100vh', backgroundColor: '#F9FAFB', fontFamily: 'Inter, system-ui, sans-serif', padding: '60px 0' }}
    >
      {/* 다음 우편번호 모달 */}
      {showPostcode && (
        <div
          onClick={() => setShowPostcode(false)}
          style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <div onClick={e => e.stopPropagation()} style={{ backgroundColor: '#FFFFFF', borderRadius: '12px', overflow: 'hidden', width: '500px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid #E5E7EB' }}>
              <span style={{ fontSize: '15px', fontWeight: '600', color: '#1A1A1A' }}>주소 검색</span>
              <span onClick={() => setShowPostcode(false)} style={{ cursor: 'pointer', fontSize: '20px', color: '#6B7280', lineHeight: 1 }}>×</span>
            </div>
            <DaumPostcode onComplete={handleAddressComplete} style={{ height: '400px' }} />
          </div>
        </div>
      )}

      <div
        style={{
          width: '480px',
          borderRadius: '16px',
          backgroundColor: '#FFFFFF',
          boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* 헤더 */}
        <div
          className="flex items-center justify-center"
          style={{ borderRadius: '12px 12px 0 0', background: 'linear-gradient(180deg, #4F46E5 0%, #3730A3 100%)', padding: '28px 0' }}
        >
          <span style={{ fontSize: '24px', fontWeight: '700', color: '#FFFFFF' }}>회원가입</span>
        </div>

        {/* 상단 폼 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', padding: '36px 36px 0 36px' }}>

          {/* 아이디 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '13px', fontWeight: '500', color: '#1A1A1A' }}>아이디 <span style={{ color: '#EF4444' }}>*</span></span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <div style={{ ...inputBox(!!errors.id), flex: 1 }}>
                <input
                  type="text"
                  placeholder="아이디를 입력하세요"
                  value={form.id}
                  onChange={e => handleChange('id', e.target.value)}
                  style={{ flex: 1, border: 'none', outline: 'none', fontSize: '14px', color: '#1A1A1A', backgroundColor: 'transparent' }}
                />
              </div>
              <button
                onClick={handleCheckId}
                style={{ height: '48px', borderRadius: '8px', backgroundColor: '#4F46E5', color: '#FFFFFF', fontSize: '13px', fontWeight: '600', border: 'none', cursor: 'pointer', padding: '0 20px', whiteSpace: 'nowrap' }}
              >
                중복확인
              </button>
            </div>
            {idChecked && idAvailable && !errors.id && (
              <span style={{ fontSize: '12px', color: '#16A34A', marginTop: '2px' }}>✓ 사용 가능한 아이디입니다</span>
            )}
            <ErrorMsg msg={errors.id} />
          </div>

          {/* 이메일 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '13px', fontWeight: '500', color: '#1A1A1A' }}>이메일 <span style={{ color: '#EF4444' }}>*</span></span>
            <div style={inputBox(!!errors.email)}>
              <input
                type="email"
                placeholder="이메일을 입력하세요"
                value={form.email}
                onChange={e => handleChange('email', e.target.value)}
                style={{ flex: 1, border: 'none', outline: 'none', fontSize: '14px', color: '#1A1A1A', backgroundColor: 'transparent' }}
              />
            </div>
            <ErrorMsg msg={errors.email} />
          </div>

          {/* 이름 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '13px', fontWeight: '500', color: '#1A1A1A' }}>이름 <span style={{ color: '#EF4444' }}>*</span></span>
            <div style={inputBox(!!errors.name)}>
              <input
                type="text"
                placeholder="이름을 입력하세요"
                value={form.name}
                onChange={e => handleChange('name', e.target.value)}
                style={{ flex: 1, border: 'none', outline: 'none', fontSize: '14px', color: '#1A1A1A', backgroundColor: 'transparent' }}
              />
            </div>
            <ErrorMsg msg={errors.name} />
          </div>

          {/* 생년월일 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '13px', fontWeight: '500', color: '#1A1A1A' }}>생년월일 <span style={{ color: '#EF4444' }}>*</span></span>
            <div style={{ display: 'flex', gap: '8px' }}>
              {[
                { field: 'year', options: years, placeholder: '년' },
                { field: 'month', options: months, placeholder: '월' },
                { field: 'day', options: days, placeholder: '일' },
              ].map(({ field, options, placeholder }) => (
                <div key={field} style={{ flex: 1, position: 'relative' }}>
                  <select
                    value={form[field]}
                    onChange={e => { handleChange(field, e.target.value); setErrors(prev => ({ ...prev, dob: '' })) }}
                    style={selectStyle(!!errors.dob)}
                  >
                    <option value="">{placeholder}</option>
                    {options.map(v => <option key={v} value={v}>{v}</option>)}
                  </select>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              ))}
            </div>
            <ErrorMsg msg={errors.dob} />
          </div>

          {/* 성별 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '13px', fontWeight: '500', color: '#1A1A1A' }}>성별 <span style={{ color: '#EF4444' }}>*</span></span>
            <div style={{ display: 'flex' }}>
              {[{ value: 'male', label: '남성' }, { value: 'female', label: '여성' }].map(({ value, label }, i) => (
                <button
                  key={value}
                  onClick={() => setGender(value)}
                  style={{
                    flex: 1, height: '48px',
                    borderRadius: i === 0 ? '8px 0 0 8px' : '0 8px 8px 0',
                    backgroundColor: gender === value ? '#1A1A1A' : '#FFFFFF',
                    color: gender === value ? '#FFFFFF' : '#1A1A1A',
                    fontSize: '14px', fontWeight: gender === value ? '600' : '500',
                    border: gender === value ? 'none' : '1px solid #E5E7EB',
                    cursor: 'pointer',
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* 하단 폼 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', padding: '20px 36px 36px 36px' }}>

          {/* 패스워드 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '13px', fontWeight: '500', color: '#1A1A1A' }}>패스워드 <span style={{ color: '#EF4444' }}>*</span></span>
            <div style={{ ...inputBox(!!errors.password), justifyContent: 'space-between' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="8자 이상 입력"
                value={form.password}
                onChange={e => handleChange('password', e.target.value)}
                style={{ flex: 1, border: 'none', outline: 'none', fontSize: '14px', color: '#1A1A1A', backgroundColor: 'transparent' }}
              />
              <span onClick={() => setShowPassword(!showPassword)} style={{ cursor: 'pointer', flexShrink: 0, display: 'flex' }}>
                {showPassword ? <EyeOnIcon /> : <EyeOffIcon />}
              </span>
            </div>
            <ErrorMsg msg={errors.password} />
          </div>

          {/* 패스워드 확인 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '13px', fontWeight: '500', color: '#1A1A1A' }}>패스워드 확인 <span style={{ color: '#EF4444' }}>*</span></span>
            <div style={{ ...inputBox(!!errors.passwordConfirm), justifyContent: 'space-between' }}>
              <input
                type={showPasswordConfirm ? 'text' : 'password'}
                placeholder="패스워드를 다시 입력하세요"
                value={form.passwordConfirm}
                onChange={e => handleChange('passwordConfirm', e.target.value)}
                style={{ flex: 1, border: 'none', outline: 'none', fontSize: '14px', color: '#1A1A1A', backgroundColor: 'transparent' }}
              />
              <span onClick={() => setShowPasswordConfirm(!showPasswordConfirm)} style={{ cursor: 'pointer', flexShrink: 0, display: 'flex' }}>
                {showPasswordConfirm ? <EyeOnIcon /> : <EyeOffIcon />}
              </span>
            </div>
            {passwordMatch && (
              <span style={{ fontSize: '12px', color: '#16A34A', marginTop: '4px' }}>✓ 패스워드가 일치합니다</span>
            )}
            {(passwordMismatch || errors.passwordConfirm) && (
              <span style={{ fontSize: '12px', color: '#DC2626', marginTop: '4px' }}>
                ✗ {errors.passwordConfirm || '패스워드가 일치하지 않습니다'}
              </span>
            )}
          </div>

          {/* 핸드폰 번호 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '13px', fontWeight: '500', color: '#1A1A1A' }}>핸드폰 번호 <span style={{ color: '#EF4444' }}>*</span></span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', width: '100%' }}>
              <div style={{ ...inputBox(false), width: '90px', flexShrink: 0, justifyContent: 'space-between' }}>
                <span style={{ fontSize: '14px', color: '#1A1A1A' }}>010</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
              <span style={{ fontSize: '16px', color: '#6B7280', flexShrink: 0 }}>-</span>
              <div style={{ ...inputBox(!!errors.phone), flex: 1, minWidth: 0, padding: '0 8px' }}>
                <input
                  type="tel"
                  placeholder="1234"
                  maxLength={4}
                  value={form.phoneMid}
                  onChange={e => handleChange('phoneMid', e.target.value)}
                  style={{ width: '100%', border: 'none', outline: 'none', fontSize: '14px', color: '#1A1A1A', backgroundColor: 'transparent', textAlign: 'center' }}
                />
              </div>
              <span style={{ fontSize: '16px', color: '#6B7280', flexShrink: 0 }}>-</span>
              <div style={{ ...inputBox(!!errors.phone), flex: 1, minWidth: 0, padding: '0 8px' }}>
                <input
                  type="tel"
                  placeholder="5678"
                  maxLength={4}
                  value={form.phoneLast}
                  onChange={e => handleChange('phoneLast', e.target.value)}
                  style={{ width: '100%', border: 'none', outline: 'none', fontSize: '14px', color: '#1A1A1A', backgroundColor: 'transparent', textAlign: 'center' }}
                />
              </div>
            </div>
            <ErrorMsg msg={errors.phone} />
          </div>

          {/* 주소 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '13px', fontWeight: '500', color: '#1A1A1A' }}>주소 <span style={{ color: '#EF4444' }}>*</span></span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <div style={{ ...inputBox(!!errors.address), flex: 1 }}>
                <input
                  type="text"
                  placeholder="주소를 검색하세요"
                  value={form.address}
                  readOnly
                  style={{ flex: 1, border: 'none', outline: 'none', fontSize: '14px', color: '#1A1A1A', backgroundColor: 'transparent', cursor: 'default' }}
                />
              </div>
              <button
                onClick={() => setShowPostcode(true)}
                style={{ height: '48px', borderRadius: '8px', backgroundColor: '#4F46E5', color: '#FFFFFF', fontSize: '14px', fontWeight: '600', border: 'none', cursor: 'pointer', padding: '0 16px', whiteSpace: 'nowrap' }}
              >
                우편 검색
              </button>
            </div>
            <ErrorMsg msg={errors.address} />
            <div style={inputBox(false)}>
              <input
                type="text"
                placeholder="상세주소를 입력하세요"
                value={form.addressDetail}
                onChange={e => handleChange('addressDetail', e.target.value)}
                style={{ flex: 1, border: 'none', outline: 'none', fontSize: '14px', color: '#1A1A1A', backgroundColor: 'transparent' }}
              />
            </div>
          </div>

          {/* 회원가입 버튼 */}
          <button
            onClick={handleSubmit}
            style={{ width: '100%', height: '52px', borderRadius: '10px', background: 'linear-gradient(90deg, #7C3AED 0%, #4F46E5 100%)', color: '#FFFFFF', fontSize: '16px', fontWeight: '700', border: 'none', cursor: 'pointer' }}
          >
            회원가입
          </button>

          {/* 로그인 링크 */}
          <div className="flex items-center justify-center" style={{ gap: '6px', paddingTop: '4px' }}>
            <span style={{ fontSize: '13px', color: '#6B7280' }}>이미 계정이 있으신가요?</span>
            <span
              onClick={() => navigate('/login')}
              style={{ fontSize: '13px', fontWeight: '600', color: '#4F46E5', cursor: 'pointer' }}
            >
              로그인
            </span>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Join
