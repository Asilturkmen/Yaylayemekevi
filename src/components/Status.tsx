import { useOpenStatus } from '../hooks/useOpenStatus';
import { t } from '../i18n';

/**
 * Kibris saatine gore acik mi. Hazir HTML'de ve ilk cizimde duz calisma saatleri yazar.
 * Hep tek satirdir, yoksa canli yazi gelince sayfa kayar (style.css, .scene-status).
 */
const Status = () => {
  const status = useOpenStatus();
  if (!status) return <span className="fact status">{t.status.hours}</span>;

  if (status.open) {
    const text = status.closesAt === '00:00' ? t.status.openUntilMidnight : t.status.open;
    return <span className="fact status status-open">{text}</span>;
  }

  const day = status.opensToday ? undefined : t.weekdays[status.opensDayIndex];
  return <span className="fact status status-closed">{t.status.closed(status.opensAt, day)}</span>;
};

export default Status;
