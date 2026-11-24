export interface ScheduleItem {
  id: string;
  time?: string;
}

export const SCHEDULE: readonly ScheduleItem[] = [
  { id: 'reception', time: '19h00' },
  { id: 'photos' },
  { id: 'thanks' },
  { id: 'games' },
  { id: 'tea' },
  { id: 'farewell', time: '22h00' }
];
