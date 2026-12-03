export interface DevLogEntry {
  id: string;
  projectId: string;
  date: string; // YYYY-MM-DD
  tag: string;
  title: string;
  readTime: string;
}

export const devlog: DevLogEntry[] = [
  {
    id: 'devlog-5',
    projectId: 'blood-protocol',
    date: '2026-11-30',
    tag: 'game',
    title: 'Blood Protocol — devlog #1',
    readTime: '4 min',
  },
  {
    id: 'devlog-4',
    projectId: 'git-standup-bot',
    date: '2026-10-15',
    tag: 'tool',
    title: 'Git Standup Bot — devlog #1',
    readTime: '3 min',
  },
  {
    id: 'devlog-3',
    projectId: 'cra-minidesk',
    date: '2026-09-01',
    tag: 'fullstack',
    title: 'CRA MiniDesk — devlog #1',
    readTime: '5 min',
  },
  {
    id: 'devlog-2',
    projectId: 'unreal-prototype',
    date: '2026-07-20',
    tag: 'game',
    title: 'Unreal Gameplay Prototype — devlog #1',
    readTime: '3 min',
  },
  {
    id: 'devlog-1',
    projectId: 'community-hub',
    date: '2026-06-05',
    tag: 'app',
    title: 'Community Hub Mobile — devlog #1',
    readTime: '2 min',
  },
];