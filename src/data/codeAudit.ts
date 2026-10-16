export interface CodeQuestion {
  id: string;
  pillar: 'Connect' | 'Organise' | 'Drive' | 'Explore';
  question: string;
}

export const codeQuestions: CodeQuestion[] = [
  {
    id: 'c1',
    pillar: 'Connect',
    question: 'Team members openly share challenges and ask each other for help without hesitation.',
  },
  {
    id: 'c2',
    pillar: 'Connect',
    question: 'We actively invest time in building relationships and trust across the team.',
  },
  {
    id: 'c3',
    pillar: 'Connect',
    question: 'Feedback flows freely in all directions — peer to peer, upward, and downward.',
  },
  {
    id: 'o1',
    pillar: 'Organise',
    question: 'Roles, responsibilities, and decision rights are clear to everyone on the team.',
  },
  {
    id: 'o2',
    pillar: 'Organise',
    question: 'Our processes are well-documented and consistently followed.',
  },
  {
    id: 'o3',
    pillar: 'Organise',
    question: 'We have effective systems for planning, tracking, and prioritising work.',
  },
  {
    id: 'd1',
    pillar: 'Drive',
    question: 'The team consistently meets its commitments and delivery targets.',
  },
  {
    id: 'd2',
    pillar: 'Drive',
    question: 'We hold each other accountable for results without requiring manager intervention.',
  },
  {
    id: 'd3',
    pillar: 'Drive',
    question: 'We celebrate wins and recognise contributions regularly.',
  },
  {
    id: 'e1',
    pillar: 'Explore',
    question: 'The team experiments with new approaches and learns from failures.',
  },
  {
    id: 'e2',
    pillar: 'Explore',
    question: 'We dedicate time to innovation, learning, and professional development.',
  },
  {
    id: 'e3',
    pillar: 'Explore',
    question: 'We actively seek input from outside the team to improve our thinking.',
  },
];

export const pillarConfig: Record<
  'Connect' | 'Organise' | 'Drive' | 'Explore',
  { color: string; bgColor: string; icon: string; description: string }
> = {
  Connect: {
    color: '#2faea0',
    bgColor: 'bg-teal-500',
    icon: 'Users',
    description: 'How well does your team build trust, communicate openly, and support one another?',
  },
  Organise: {
    color: '#34528b',
    bgColor: 'bg-navy-500',
    icon: 'LayoutGrid',
    description: 'Are roles, processes, and systems structured for clarity and efficiency?',
  },
  Drive: {
    color: '#d4921a',
    bgColor: 'bg-gold-500',
    icon: 'Zap',
    description: 'Does the team deliver results with accountability and momentum?',
  },
  Explore: {
    color: '#5370a8',
    bgColor: 'bg-navy-400',
    icon: 'Compass',
    description: 'Does the team innovate, experiment, and continuously learn?',
  },
};
