import { useState, useRef, useEffect } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import PortalIcon from './PortalIcon';
import ResumeChip from './ResumeChip';
import './JobCard.css';

export default function JobCard({ job, columnId, onEdit, onDelete }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: `job-${job.id}`,
    data: { job, columnId },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.75 : 1,
    rotate: isDragging ? '2deg' : '0deg',
  };

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`job-card ${isDragging ? 'dragging' : ''}`}
      id={`job-card-${job.id}`}
    >
      <div className="card-top-row">
        <div className="card-company-row">
          <PortalIcon portal={job.jobPortal} />
          <span className="card-company">{job.company}</span>
        </div>
        <div className="card-menu-wrapper" ref={menuRef}>
          <button
            className="card-kebab"
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen(!menuOpen);
            }}
            aria-label="Job options"
          >
            ⋮
          </button>
          {menuOpen && (
            <div className="card-dropdown">
              <button
                className="dropdown-item"
                onClick={(e) => {
                  e.stopPropagation();
                  setMenuOpen(false);
                  onEdit(job);
                }}
              >
                ✏️ Edit
              </button>
              <button
                className="dropdown-item delete"
                onClick={(e) => {
                  e.stopPropagation();
                  setMenuOpen(false);
                  onDelete(job.id);
                }}
              >
                🗑️ Delete
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="card-job-title">
        {job.jobURL ? (
          <a href={job.jobURL} target="_blank" rel="noopener noreferrer" className="card-job-link">
            {job.jobTitle}
          </a>
        ) : (
          job.jobTitle
        )}
      </div>

      <div className="card-bottom-row">
        {columnId === 'applied' && <ResumeChip resumeName={job.resumeUsed} />}
        {columnId === 'yes' && <span className="yes-no-badge">🔔 Yes / No</span>}
        <span className="card-date">📅 {formatDate(job.dateAdded)}</span>
      </div>

      {job.notes && (
        <div className="card-notes">{job.notes}</div>
      )}
    </div>
  );
}
