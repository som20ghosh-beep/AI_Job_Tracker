import './ColumnHeader.css';

export default function ColumnHeader({ title, count, accent, sortIcon, onSort }) {
  return (
    <div className="column-header" style={{ '--col-accent': accent }}>
      <div className="column-header-left">
        <span className="column-dot">◈</span>
        <span className="column-title">{title}</span>
        <span className="column-count">{count}</span>
      </div>
      <button
        className="sort-toggle"
        onClick={onSort}
        title="Sort by date"
        aria-label="Sort by date"
      >
        {sortIcon}
      </button>
    </div>
  );
}
