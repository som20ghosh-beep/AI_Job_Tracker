import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import ColumnHeader from './ColumnHeader';
import JobCard from '../Card/JobCard';
import { getPortalFaviconUrl } from '../../utils/initials';
import './KanbanColumn.css';

export default function KanbanColumn({
  column,
  jobs,
  sortIcon,
  onSort,
  onAddJob,
  onEditJob,
  onDeleteJob,
}) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
    data: { columnId: column.id },
  });

  const sortableIds = jobs.map(j => `job-${j.id}`);

  // Scrapper options exactly as requested
  const scrapperOptions = [
    { name: 'LinkedIn', color: '#0077b5' },
    { name: 'Naukri', color: '#0000FF' },
    { name: 'Indeed', color: '#2164f3' }
  ];

  return (
    <div
      className={`kanban-column ${isOver ? 'drop-active' : ''}`}
      style={{ '--col-accent': column.accent }}
      id={`column-${column.id}`}
    >
      <ColumnHeader
        title={column.title}
        count={jobs.length}
        accent={column.accent}
        sortIcon={sortIcon}
        onSort={() => onSort(column.id)}
      />

      <div ref={setNodeRef} className="column-cards">
        {column.id === 'scrapper' && (
          <div className="scrapper-options-container">
            <h4 className="scrapper-title">Import jobs from:</h4>
            <div className="scrapper-buttons">
              {scrapperOptions.map(portal => (
                <button
                  key={portal.name}
                  className="scrapper-login-btn"
                  style={{ '--btn-color': portal.color }}
                  onClick={() => alert(`Connecting to ${portal.name}...`)}
                >
                  <img
                    src={getPortalFaviconUrl(portal.name)}
                    alt={portal.name}
                    width={20}
                    height={20}
                  />
                  <span>{portal.name}</span>
                </button>
              ))}
            </div>
            <div className="scrapper-divider"></div>
          </div>
        )}

        <SortableContext items={sortableIds} strategy={verticalListSortingStrategy}>
          {jobs.map(job => (
            <JobCard
              key={job.id}
              job={job}
              columnId={column.id}
              onEdit={onEditJob}
              onDelete={onDeleteJob}
            />
          ))}
        </SortableContext>
      </div>

      <button
        className="add-card-btn"
        onClick={() => onAddJob(column.id)}
      >
        <span>+</span> Add
      </button>
    </div>
  );
}
