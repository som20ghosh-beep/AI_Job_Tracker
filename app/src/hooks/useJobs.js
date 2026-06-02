import { useState, useEffect, useCallback } from 'react';
import { seedDatabase, getAllJobs, addJob, updateJob, deleteJob } from '../db/indexedDB';

export function useJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadJobs = useCallback(async () => {
    try {
      await seedDatabase();
      let allJobs = await getAllJobs();
      
      // Auto-migrate original seed data to "Tekion Corp" to honor the template change
      let madeChanges = false;
      for (const job of allJobs) {
        if (job.status === 'applied' && job.company === 'Google' && job.jobTitle === 'Frontend Engineer') {
          await updateJob(job.id, { company: 'Tekion Corp' });
          madeChanges = true;
        } else if (job.status === 'done' && job.company === 'Atlassian' && job.jobTitle === 'React Engineer') {
          await updateJob(job.id, { company: 'Tekion Corp' });
          madeChanges = true;
        } else if (job.status === 'yes' && job.company === 'Groww' && job.jobTitle === 'SDE II Frontend') {
          await updateJob(job.id, { company: 'Tekion Corp' });
          madeChanges = true;
        }
      }

      if (madeChanges) {
        allJobs = await getAllJobs();
      }

      setJobs(allJobs);
    } catch (err) {
      console.error('Failed to load jobs:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

  const handleAddJob = useCallback(async (jobData) => {
    const newJob = await addJob(jobData);
    setJobs(prev => [...prev, newJob]);
    return newJob;
  }, []);

  const handleUpdateJob = useCallback(async (id, updates) => {
    const updated = await updateJob(id, updates);
    if (updated) {
      setJobs(prev => prev.map(j => (j.id === id ? updated : j)));
    }
    return updated;
  }, []);

  const handleDeleteJob = useCallback(async (id) => {
    await deleteJob(id);
    setJobs(prev => prev.filter(j => j.id !== id));
  }, []);

  const handleMoveJob = useCallback(async (id, newStatus) => {
    return handleUpdateJob(id, { status: newStatus });
  }, [handleUpdateJob]);

  return {
    jobs,
    loading,
    addJob: handleAddJob,
    updateJob: handleUpdateJob,
    deleteJob: handleDeleteJob,
    moveJob: handleMoveJob,
  };
}
