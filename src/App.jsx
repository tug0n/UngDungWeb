import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="course-page">
      <div className="topbar">
        <div className="brand"><span className="brand-mark">UDW</span></div>
        <span className="term">Học kỳ 1 · 2026</span>
      </div>

      <section className="profile-card">
        <header className="profile-header">
          <div>
            <p className="eyebrow">Hồ sơ sinh viên</p>
            <h1>Dương Bá Tùng</h1>
            <p className="course-name">Học phần: Ứng dụng Web</p>
          </div>
          <div className="student-id">
            <span>Mã lớp</span>
            <strong>CD25CT5</strong>
            <strong>STT: 29</strong>
          </div>
        </header>

        <div className="profile-grid">
          <aside className="student-panel">
            <div className="avatar">DT</div>
            <div>
              <span className="label">Ngành học</span>
              <strong>Công nghệ Thông tin</strong>
            </div>
            <div>
              <span className="label">Trường</span>
              <strong>Cao đẳng CNTT Thành phố Hồ Chí Minh</strong>
            </div>
          </aside>

          <div className="course-panel">
            <div className="course-heading">
              <div>
                <span className="label">Tiến độ học phần</span>
                <strong>Trải nghiệm React</strong>
              </div>
              <span className="status">Đang học</span>
            </div>

            <div className="progress-track" aria-label="Tiến độ 68 phần trăm">
              <span className="progress-value" />
            </div>

            <div className="stats">
              <article>
                <span>Bài học</span>
                <strong>12</strong>
              </article>
              <article>
                <span>Đã hoàn thành</span>
                <strong>08</strong>
              </article>
              <article>
                <span>Tương tác</span>
                <strong>{String(count).padStart(2, '0')}</strong>
              </article>
            </div>

            <button
              type="button"
              className="counter"
              onClick={() => setCount((value) => value + 1)}
            >
              Ghi nhận tương tác
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </section>

      <footer>
        <span>UDW / 2026</span>
        <span>Lập trình giao diện web</span>
      </footer>
    </main>
  )
}

export default App
