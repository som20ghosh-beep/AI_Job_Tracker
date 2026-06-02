import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PortalSelector from './PortalSelector';
import { COLUMNS } from '../../utils/initials';
import './AddJobModal.css';

const emptyForm = {
  company: '',
  jobTitle: '',
  jobPortal: 'LinkedIn',
  jobURL: '',
  resumeUsed: '',
  status: 'applied',
  notes: '',
};

export default function AddJobModal({ isOpen, onClose, onSubmit, editJob, defaultStatus }) {
  const [form, setForm] = useState(emptyForm);
  const isEditing = !!editJob;

  useEffect(() => {
    if (editJob) {
      setForm({
        company: editJob.company || '',
        jobTitle: editJob.jobTitle || '',
        jobPortal: editJob.jobPortal || 'LinkedIn',
        jobURL: editJob.jobURL || '',
        resumeUsed: editJob.resumeUsed || '',
        status: editJob.status || 'applied',
        notes: editJob.notes || '',
      });
    } else {
      setForm({
        ...emptyForm,
        status: defaultStatus || 'applied',
      });
    }
  }, [editJob, defaultStatus, isOpen]);

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.company.trim() || !form.jobTitle.trim()) return;
    onSubmit(form, editJob?.id);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-card"
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2 className="modal-title">
                <span className="modal-icon">✦</span>
                {isEditing ? 'Edit Job' : 'Add New Job'}
              </h2>
              <button className="modal-close" onClick={onClose} aria-label="Close modal">
                ×
              </button>
            </div>

            <form className="modal-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Company Name</label>
                <input
                  type="text"
                  className="form-input"
                  id="input-company"
                  placeholder="e.g., Google, Microsoft..."
                  value={form.company}
                  onChange={(e) => handleChange('company', e.target.value)}
                  required
                  autoFocus
                />
              </div>

              <div className="form-group">
                <label className="form-label">Job Title</label>
                <input
                  type="text"
                  className="form-input"
                  id="input-job-title"
                  placeholder="e.g., Frontend Engineer"
                  value={form.jobTitle}
                  onChange={(e) => handleChange('jobTitle', e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Job Portal</label>
                <PortalSelector
                  value={form.jobPortal}
                  onChange={(val) => handleChange('jobPortal', val)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Job URL</label>
                <input
                  type="url"
                  className="form-input"
                  id="input-job-url"
                  placeholder="https://..."
                  value={form.jobURL}
                  onChange={(e) => handleChange('jobURL', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Resume Used</label>
                <input
                  type="text"
                  className="form-input"
                  id="input-resume"
                  placeholder="e.g., Full Stack V2"
                  value={form.resumeUsed}
                  onChange={(e) => handleChange('resumeUsed', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Notes (optional)</label>
                <textarea
                  className="form-textarea"
                  id="input-notes"
                  placeholder="Any additional notes..."
                  value={form.notes}
                  onChange={(e) => handleChange('notes', e.target.value)}
                  rows={3}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Status</label>
                <select
                  className="form-input"
                  id="input-status"
                  value={form.status}
                  onChange={(e) => handleChange('status', e.target.value)}
                >
                  {COLUMNS.map(col => (
                    <option key={col.id} value={col.id}>{col.title}</option>
                  ))}
                </select>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={onClose}>
                  Cancel
                </button>
                <button type="submit" className="btn-submit" id="btn-submit-job">
                  {isEditing ? '✓ Update Job' : '+ Add Job'}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
