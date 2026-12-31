import { describe, expect, it } from 'vitest';
import {
  getNonOfficeWorkplaceIds,
  getSchedulesForDate,
  getShiftTime,
} from '@/utils/scheduleHelpers';
import type { CalendarCell, ShiftTemplate } from '@/types/schedule';
import type { Workplace } from '@/types/workplace';

describe('scheduleHelpers', () => {
  const templates = [
    { id: 'st-1', start_time: '07:30:00', end_time: '12:00:00' },
    { id: 'st-2', start_time: '22:00:00', end_time: '06:00:00' },
  ] as ShiftTemplate[];

  it('formats shift time range as HH:mm-HH:mm', () => {
    expect(getShiftTime('st-1', templates)).toBe('07:30-12:00');
    expect(getShiftTime('st-2', templates)).toBe('22:00-06:00');
    expect(getShiftTime('unknown', templates)).toBe('');
  });

  it('returns schedules matching a given date', () => {
    const calendarData = [
      { date: '2026-12-30', schedules: [{ id: 's-1' }] },
      { date: '2026-12-31', schedules: [] },
    ] as unknown as CalendarCell[];

    expect(getSchedulesForDate('2026-12-30', calendarData)).toHaveLength(1);
    expect(getSchedulesForDate('2026-12-31', calendarData)).toHaveLength(0);
    expect(getSchedulesForDate('2027-01-01', calendarData)).toHaveLength(0);
  });

  it('extracts non-office workplace IDs', () => {
    const workplaces = [
      { id: 'wp-1', is_office_hours: true },
      { id: 'wp-2', is_office_hours: false },
      { id: 'wp-3', is_office_hours: false },
    ] as Workplace[];

    const result = getNonOfficeWorkplaceIds(workplaces);
    expect(result.has('wp-1')).toBe(false);
    expect(result.has('wp-2')).toBe(true);
    expect(result.has('wp-3')).toBe(true);
    expect(result.size).toBe(2);
  });
});
