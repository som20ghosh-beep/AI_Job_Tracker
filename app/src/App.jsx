import { useState, useMemo, useCallback } from 'react';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import KanbanBoard from './components/Board/KanbanBoard';
import AddJobModal from './components/Modal/AddJobModal';
import { useJobs } from './hooks/useJobs';
import './styles/tokens.css';
import './App.css';

function App() {
  const { jobs, loading, addJob, updateJob, deleteJob, moveJob } = useJobs();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [defaultStatus, setDefaultStatus] = useState('applied');
  const [filters, setFilters] = useState({
    search: '',
    portal: 'All',
    resume: 'All',
  });

  // Extract unique resume names for the filter dropdown
  const resumeOptions = useMemo(() => {
    const resumes = new Set(jobs.map(j => j.resumeUsed).filter(Boolean));
    return [...resumes].sort();
  }, [jobs]);

  const handleOpenAdd = useCallback((columnId) => {
    setEditingJob(null);
    setDefaultStatus(columnId || 'applied');
    setModalOpen(true);
  }, []);

  const handleOpenEdit = useCallback((job) => {
    setEditingJob(job);
    setModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalOpen(false);
    setEditingJob(null);
  }, []);

  const handleSubmit = useCallback(async (formData, editId) => {
    if (editId) {
      await updateJob(editId, formData);
    } else {
      await addJob(formData);
    }
  }, [addJob, updateJob]);

  const handleDelete = useCallback(async (id) => {
    await deleteJob(id);
  }, [deleteJob]);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-icon">⚡</div>
        <div className="loading-text">Initializing Mission Control...</div>
        <div className="loading-bar">
          <div className="loading-bar-fill"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <Header onAddJob={() => handleOpenAdd('applied')} />
      <FilterBar
        filters={{ ...filters, resumeOptions }}
        onFilterChange={setFilters}
      />
      <KanbanBoard
        jobs={jobs}
        filters={filters}
        onAddJob={handleOpenAdd}
        onEditJob={handleOpenEdit}
        onDeleteJob={handleDelete}
        onMoveJob={moveJob}
      />
      <AddJobModal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        editJob={editingJob}
        defaultStatus={defaultStatus}
      />
    </div>
  );
}

export default App;
