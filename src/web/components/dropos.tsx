import { ArrowUpRight } from './common-icons';
import { isDropOSBrand, isDropOSEmbedded } from '../lib/dropos';

const titles: Record<string, string> = {
  '/tasks': 'Work & schedules',
  '/prepared': 'Prepared work',
  '/apps': 'Connections',
  '/usage': 'Usage',
  '/vault': 'Vault',
  '/channels': 'Channels',
  '/settings/memory': 'Memory',
  '/settings/models': 'Models',
  '/settings/privacy': 'Privacy',
  '/settings': 'Agent settings',
};

function greeting(name: string) {
  const hour = new Date().getHours();
  const period = hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'evening';
  const candidate = name.trim().split(/\s+/)[0] ?? '';
  const firstName = /^(you|user|owner)$/i.test(candidate) ? '' : candidate;
  return `Good ${period}${firstName ? `, ${firstName}` : ''}.`;
}

export function DropOSWorkspaceHeader({ path, name }: { path: string; name: string }) {
  if (!isDropOSBrand()) return null;
  const embedded = isDropOSEmbedded();
  const chat = path === '/';
  const title = chat
    ? embedded
      ? 'What should we move forward?'
      : greeting(name)
    : (titles[path] ?? (path.startsWith('/settings') ? 'Agent settings' : 'Nod workspace'));
  return (
    <header className="dropos-workspace-header">
      <div className="dropos-workspace-heading">
        <p className="dropos-eyebrow">
          {chat && embedded ? 'AGENT / INTERNAL WORK' : 'NOD / DROPOS 2.0'}
        </p>
        {chat ? <h2>{title}</h2> : <h1>{title}</h1>}
        {chat && embedded && (
          <p className="dropos-workspace-intro">
            A quieter way to run the day. Ask for a brief, a follow-up, or the next useful action.
          </p>
        )}
      </div>
      <span className="dropos-system-state">
        <span aria-hidden="true" /> INTERNAL
      </span>
    </header>
  );
}

const suggestions = [
  ['Review overdue client follow-ups', 'Tasks, project context and the next useful call'],
  ['Prepare tomorrow’s client brief', 'Meetings, decisions and recent project notes'],
  ['Show today’s priorities', 'Tasks, meetings and decisions in one view'],
];

export function DropOSChatWelcome({ onSelect }: { onSelect(text: string): void }) {
  return (
    <div className="dropos-welcome">
      <div className="dropos-suggestion-list" aria-label="Suggested internal work">
        {suggestions.map(([title, detail], index) => (
          <button
            type="button"
            className="dropos-suggestion"
            key={title}
            onClick={() => onSelect(title)}
          >
            <span className="dropos-suggestion-number">{String(index + 1).padStart(2, '0')}</span>
            <span className="dropos-suggestion-copy">
              <strong>{title}</strong>
              <span>{detail}</span>
            </span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </button>
        ))}
      </div>
      <p className="dropos-approval-note">NO EXTERNAL ACTION WITHOUT YOUR APPROVAL</p>
    </div>
  );
}

export function DropOSRailFooter() {
  return <p className="dropos-rail-footer">DROPOS 2.0 / PRIVATE</p>;
}
