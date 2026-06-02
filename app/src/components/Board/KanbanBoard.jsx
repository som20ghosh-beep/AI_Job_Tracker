import { useState, useMemo, useCallback } from 'react';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  closestCenter,
} from '@dnd-kit/core';
import KanbanColumn from './KanbanColumn';
import JobCard from '../Card/JobCard';
import { COLUMNS } from '../../utils/initials';
import { useSort } from '../../hooks/useSort';
import './KanbanBoard.css';

export default function KanbanBoard({
  jobs,
  filters,
  onAddJob,
  onEditJob,
  onDeleteJob,
  onMoveJob,
}) {
  const [activeJob, setActiveJob] = useState(null);
  const { cycleSortMode, getSortIcon, sortJobs } = useSort();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  );

  // Filter jobs
  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      if (filters.search) {
        const term = filters.search.toLowerCase();
        if (
          !job.company.toLowerCase().includes(term) &&
          !job.jobTitle.toLowerCase().includes(term)
        ) {
          return false;
        }
      }
      if (filters.portal !== 'All' && job.jobPortal !== filters.portal) {
        return false;
      }
      if (filters.resume !== 'All' && job.resumeUsed !== filters.resume) {
        return false;
      }
      return true;
    });
  }, [jobs, filters]);

  // Group and sort jobs by column
  const columnJobs = useMemo(() => {
    const grouped = {};
    for (const col of COLUMNS) {
      const colJobs = filteredJobs.filter(j => j.status === col.id);
      grouped[col.id] = sortJobs(colJobs, col.id);
    }
    return grouped;
  }, [filteredJobs, sortJobs]);

  const handleDragStart = useCallback((event) => {
    const { active } = event;
    const job = active.data.current?.job;
    if (job) setActiveJob(job);
  }, []);

  const handleDragEnd = useCallback((event) => {
    const { active, over } = event;
    setActiveJob(null);

    if (!over) return;

    const activeJobData = active.data.current?.job;
    if (!activeJobData) return;

    // Determine the target column
    let targetColumnId = over.data.current?.columnId;
    
    // If dropped on a card, get the column of that card
    if (!targetColumnId && over.data.current?.job) {
      targetColumnId = over.data.current.job.status;
    }

    // If dropped on a column directly
    if (!targetColumnId) {
      targetColumnId = over.id;
    }

    if (targetColumnId && targetColumnId !== activeJobData.status) {
      onMoveJob(activeJobData.id, targetColumnId);
    }
  }, [onMoveJob]);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="kanban-board" id="kanban-board">
        {COLUMNS.map(col => (
          <KanbanColumn
            key={col.id}
            column={col}
            jobs={columnJobs[col.id] || []}
            sortIcon={getSortIcon(col.id)}
            onSort={cycleSortMode}
            onAddJob={onAddJob}
            onEditJob={onEditJob}
            onDeleteJob={onDeleteJob}
          />
        ))}
      </div>

      <DragOverlay>
        {activeJob ? (
          <div className="drag-overlay-card">
            <JobCard
              job={activeJob}
              columnId={activeJob.status}
              onEdit={() => {}}
              onDelete={() => {}}
            />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
