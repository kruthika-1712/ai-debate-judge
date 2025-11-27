export const mockPlayers = [
  {
    id: '1',
    name: 'Alex Johnson',
    avatar: '👤',
    status: 'ready',
    team: 'Team A',
  },
  {
    id: '2',
    name: 'Sarah Chen',
    avatar: '👤',
    status: 'ready',
    team: 'Team B',
  },
  {
    id: '3',
    name: 'Marcus Williams',
    avatar: '👤',
    status: 'waiting',
    team: 'Team A',
  },
  {
    id: '4',
    name: 'Emma Davis',
    avatar: '👤',
    status: 'waiting',
    team: 'Team B',
  },
];

export const mockDebateResults = {
  winner: 'Team A',
  scores: [
    {
      playerName: 'Alex Johnson',
      team: 'Team A',
      argumentQuality: 8.5,
      rebuttal: 7.8,
      clarity: 8.9,
      engagement: 8.2,
      totalScore: 8.35,
    },
    {
      playerName: 'Sarah Chen',
      team: 'Team B',
      argumentQuality: 7.9,
      rebuttal: 7.2,
      clarity: 8.1,
      engagement: 7.5,
      totalScore: 7.68,
    },
    {
      playerName: 'Marcus Williams',
      team: 'Team A',
      argumentQuality: 8.1,
      rebuttal: 8.4,
      clarity: 8.3,
      engagement: 8.0,
      totalScore: 8.2,
    },
    {
      playerName: 'Emma Davis',
      team: 'Team B',
      argumentQuality: 7.6,
      rebuttal: 7.9,
      clarity: 7.8,
      engagement: 7.3,
      totalScore: 7.65,
    },
  ],
  feedback:
    'This was an engaging debate with strong arguments from both sides. Team A showed slightly better rebuttals and maintained better engagement throughout.',
};

export const mockRooms = [
  { roomId: 'ABC123', playerCount: 2, maxPlayers: 4, status: 'waiting' },
  { roomId: 'XYZ789', playerCount: 4, maxPlayers: 4, status: 'in-debate' },
];

export const roomCodes = ['ABC123', 'DEF456', 'GHI789', 'JKL012'];

export default {
  mockPlayers,
  mockDebateResults,
  mockRooms,
  roomCodes,
};