import { getPortalFaviconUrl } from '../../utils/initials';
import './PortalSelector.css';

export default function PortalSelector({ value, onChange }) {
  const portals = [
    { name: 'LinkedIn', domain: 'linkedin.com' },
    { name: 'Naukri', domain: 'naukri.com' },
    { name: 'Indeed', domain: 'indeed.in' },
    { name: 'Other', domain: null },
  ];

  return (
    <div className="portal-selector" id="portal-selector">
      {portals.map(portal => (
        <button
          key={portal.name}
          type="button"
          className={`portal-option ${value === portal.name ? 'selected' : ''}`}
          onClick={() => onChange(portal.name)}
        >
          {portal.domain ? (
            <img
              src={getPortalFaviconUrl(portal.name)}
              alt={portal.name}
              width={18}
              height={18}
            />
          ) : (
            <span className="portal-globe-icon">🌐</span>
          )}
          <span>{portal.name}</span>
        </button>
      ))}
    </div>
  );
}
