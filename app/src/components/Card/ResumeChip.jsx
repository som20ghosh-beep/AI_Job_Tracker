import { getResumeInitials } from '../../utils/initials';

export default function ResumeChip({ resumeName }) {
  const initials = getResumeInitials(resumeName);
  if (!initials) return null;

  return (
    <span className="resume-chip" title={resumeName}>
      {initials}
    </span>
  );
}
