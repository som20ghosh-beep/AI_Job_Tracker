import { getPortalFaviconUrl } from '../../utils/initials';

export default function PortalIcon({ portal }) {
  const faviconUrl = getPortalFaviconUrl(portal);

  if (!faviconUrl) {
    return <span className="portal-globe" title="Other">🌐</span>;
  }

  return (
    <img
      className="portal-favicon"
      src={faviconUrl}
      alt={`${portal} icon`}
      title={portal}
      width={16}
      height={16}
      loading="lazy"
    />
  );
}
