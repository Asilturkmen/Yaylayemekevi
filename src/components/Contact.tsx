import { useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, Clock3, Copy, MapPin, Navigation, Phone, Mail, Map } from 'lucide-react';
import { site, telHref, mailHref } from '../config/site';
import { useOpenStatus } from '../hooks/useOpenStatus';
import { formatTime } from '../lib/hours';
import { t } from '../i18n';
import Modal from './Modal';
import ResponsiveImage from './ResponsiveImage';

const v = t.visit;
const hours = site.hours[2];
const time = hours.closed ? v.closed : hours.opens + ' – ' + formatTime(hours.closes);
const embed = 'https://www.google.com/maps?cid=3366818001322830153&hl=' + t.code + '&z=16&output=embed';

function Status() {
  const { open } = useOpenStatus();
  return <span className={'status' + (open ? ' open' : '')}>{open ? v.nowOpen : v.nowClosed}</span>;
}

function OpeningHours() {
  return (
    <div className="hours">
      <div><h3>{v.hours}</h3><Status/></div>
      <div>{v.days}<span>{time}</span></div>
      <div>{v.monday}<span>{v.closed}</span></div>
    </div>
  );
}

export function MobileHours() {
  const [expanded, setExpanded] = useState(false);
  return (
    <>
      <button className="mobile-hours" aria-haspopup="dialog" onClick={() => setExpanded(true)}>
        <Status/><span>{v.hours}</span><ChevronDown size={16}/>
      </button>
      {expanded && (
        <Modal label={v.hours} close={() => setExpanded(false)} className="schedule">
          <OpeningHours/>
          <a href={telHref} className="btn"><Phone/>{site.phone.display}</a>
        </Modal>
      )}
    </>
  );
}

export function VisitStrip({ reserve }: { reserve: () => void }) {
  return (
    <div className="strip">
      <div className="wrap">
        <a href="#location"><MapPin/><span><strong>{v.location}</strong>{v.address}</span><ArrowUpRight/></a>
        <a href="#hours"><Clock3/><span><strong>{v.hours}</strong>{v.days} &nbsp;·&nbsp; {time}</span><ArrowUpRight/></a>
        <button onClick={reserve}><Phone/><span><strong>{t.nav.reserve}</strong>{site.phone.display}</span><ArrowUpRight/></button>
      </div>
    </div>
  );
}

export function Reservation({ close }: { close: () => void }) {
  const [copy, setCopy] = useState(v.copy);
  async function copyNumber() {
    try {
      await navigator.clipboard.writeText(site.phone.e164);
      setCopy(v.copied);
    } catch {
      setCopy(v.manual);
    }
  }
  return (
    <Modal label={v.book} close={close} className="reservation">
      <Status />
      <h2>{v.book}</h2>
      <p>{v.hint}</p>
      <div className="booking-hours">{v.days} · <span>{time}</span><br/>{v.monday} · {v.closed}</div>
      <a className="phone-number" href={telHref}>{site.phone.display}</a>
      <a className="btn accent" href={telHref}><Phone/>{v.call}</a>
      <button className="copy" aria-live="polite" onClick={copyNumber}>
        {copy === v.copied ? <Check/> : <Copy/>}{copy}
      </button>
    </Modal>
  );
}

export default function Contact({ reserve }: { reserve: () => void }) {
  const [map, setMap] = useState(false);
  return (
    <section id="contact" aria-labelledby="visit">
      <div className="wrap section duo">
        <div>
          <div className="eyebrow">{t.nav.contact}</div>
          <h2 id="visit">{v.title}</h2>
          <div className="contact-links">
            <a href={site.maps.place} target="_blank" rel="noreferrer"><MapPin/>{v.address}, {v.region}</a>
            <a href={telHref}><Phone/>{site.phone.display}</a>
            <a href={mailHref}><Mail/>{site.email}</a>
          </div>
          <div id="hours"><OpeningHours/></div>
          <div className="actions">
            <button className="btn" onClick={reserve}><Phone/>{t.nav.reserve}</button>
            <a className="btn outline" href={site.maps.directions} target="_blank" rel="noreferrer"><Navigation/>{t.hero.directions}</a>
          </div>
        </div>
        <div id="location">
          <div className="map">
            {map ? <iframe title={v.location} src={embed} allowFullScreen referrerPolicy="no-referrer-when-downgrade"/> :
              <button onClick={() => setMap(true)}>
                <ResponsiveImage name="slide2" alt="" sizes="(min-width: 850px) 42vw, 92vw"/>
                <span className="btn"><Map/>{v.map}</span>
              </button>}
          </div>
          <a className="text-link" href={site.maps.place} target="_blank" rel="noreferrer">{v.viewMap}<ArrowUpRight/></a>
        </div>
      </div>
    </section>
  );
}
