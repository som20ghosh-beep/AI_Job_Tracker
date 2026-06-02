import './Header.css';

export default function Header({ onAddJob }) {
  return (
    <header className="app-header" id="app-header">
      <div className="header-content">
        <div className="header-logo">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">JobTrackerAI</span>
        </div>
        <button className="add-job-btn" id="add-job-btn" onClick={onAddJob}>
          <span className="btn-icon">+</span>
          Add Job
        </button>
      </div>
    </header>
  );
}
