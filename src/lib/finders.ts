// Dates that a post's table ("finder") contributes to the post's Key dates box and the Deadlines page (8 Dec 2026).
import type { KeyDate } from './content';
import { competitionKeyDates } from './competitions';
import { summerAbroadKeyDates } from './summerAbroad';

export function finderKeyDates(finder: string | null | undefined): KeyDate[] {
  switch (finder) {
    case 'competitions-2027':
      return competitionKeyDates();
    case 'summer-abroad-2027':
      return summerAbroadKeyDates();
    default:
      return [];
  }
}
