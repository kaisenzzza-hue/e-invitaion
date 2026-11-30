import { RSVPSubmission } from '../types';

const STORAGE_KEY = 'e_invitation_rsvps';

/**
 * Configure via RSVP_WEBHOOK_URL in `.env.local` (or Vercel Environment Variables)
 * pointing to your Google Apps Script Web App URL.
 * Supports GET (returns JSON array of wishes) and POST (saves a new RSVPSubmission).
 */
const GOOGLE_SHEET_WEBHOOK_URL =
  import.meta.env.RSVP_WEBHOOK_URL || import.meta.env.VITE_RSVP_WEBHOOK_URL || '';

function mergeAndDedupeWishes(items: RSVPSubmission[]): RSVPSubmission[] {
  const seen = new Set<string>();
  const result: RSVPSubmission[] = [];

  for (const item of items) {
    const key = item.id || `${item.guestName}-${item.submittedAt}`;
    if (!seen.has(key)) {
      seen.add(key);
      result.push(item);
    }
  }

  return result.sort((a, b) => {
    const timeA = Date.parse(a.submittedAt || '');
    const timeB = Date.parse(b.submittedAt || '');
    if (Number.isNaN(timeA) || Number.isNaN(timeB)) return 0;
    return timeB - timeA;
  });
}

function getLocalSubmissions(): RSVPSubmission[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? (parsed as RSVPSubmission[]) : [];
  } catch {
    return [];
  }
}

export const rsvpService = {
  /** Get locally stored RSVPs + default sample wishes if no real wishes exist yet */
  getAll: (): RSVPSubmission[] => {
    const local = getLocalSubmissions();
    const hasRealWish = local.some((item) => item.wishes && item.wishes.trim().length > 0);
    return hasRealWish ? mergeAndDedupeWishes(local) : mergeAndDedupeWishes([...local, ...getDefaultWishes()]);
  },

  /** Fetch remote RSVPs/wishes if webhook is configured, merged with local wishes */
  fetchRemoteWishes: async (): Promise<RSVPSubmission[]> => {
    const local = getLocalSubmissions();
    if (!GOOGLE_SHEET_WEBHOOK_URL) return rsvpService.getAll();

    try {
      const response = await fetch(GOOGLE_SHEET_WEBHOOK_URL, {
        method: 'GET',
        redirect: 'follow',
        cache: 'no-store',
      });
      if (!response.ok) return rsvpService.getAll();

      const remoteData = await response.json();
      const rows = Array.isArray(remoteData)
        ? remoteData
        : Array.isArray(remoteData?.data)
        ? remoteData.data
        : [];

      const validRows = rows.filter(
        (item: unknown): item is RSVPSubmission =>
          Boolean(item && typeof item === 'object' && 'guestName' in item)
      );

      const mergedReal = mergeAndDedupeWishes([...validRows, ...local]);
      const hasRealWish = mergedReal.some((item) => item.wishes && item.wishes.trim().length > 0);
      return hasRealWish ? mergedReal : mergeAndDedupeWishes([...mergedReal, ...getDefaultWishes()]);
    } catch {
      return rsvpService.getAll();
    }
  },

  /** Save a new RSVP to localStorage and optionally to Google Sheets / webhook */
  submit: async (
    submission: Omit<RSVPSubmission, 'id' | 'submittedAt'>
  ): Promise<RSVPSubmission> => {
    const newEntry: RSVPSubmission = {
      ...submission,
      id: Date.now().toString(),
      submittedAt: new Date().toISOString(),
    };

    // 1. Save to browser local storage for immediate guestbook display
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      localStorage.setItem(STORAGE_KEY, JSON.stringify([newEntry, ...existing]));
    } catch (e) {
      console.warn('Could not save to localStorage', e);
    }

    // 2. If Google Sheets Webhook is configured, POST to it
    if (GOOGLE_SHEET_WEBHOOK_URL) {
      try {
        await fetch(GOOGLE_SHEET_WEBHOOK_URL, {
          method: 'POST',
          mode: 'no-cors',
          redirect: 'follow',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(newEntry),
        });
      } catch (err) {
        console.error('Failed to post to Google Sheets webhook', err);
      }
    }

    return newEntry;
  },
};

function getDefaultWishes(): RSVPSubmission[] {
  return [
    {
      id: 'w1',
      guestName: 'Vannak & Sreypov',
      attending: 'yes',
      guestCount: 2,
      sessions: 'evening',
      wishes:
        'Wishing both of you a lifetime of love, good health, and eternal happiness! Congratulations!',
      submittedAt: '2026-11-20T10:30:00Z',
    },
    {
      id: 'w2',
      guestName: 'Dara Heng',
      attending: 'yes',
      guestCount: 1,
      sessions: 'both',
      wishes:
        'May your marriage be blessed with unending joy, laughter, and prosperity. Can’t wait to celebrate with you!',
      submittedAt: '2026-11-22T14:15:00Z',
    },
    {
      id: 'w3',
      guestName: 'The Meng Family',
      attending: 'yes',
      guestCount: 4,
      sessions: 'evening',
      wishes:
        'Heartfelt congratulations to the beautiful couple! So thrilled to witness your special day.',
      submittedAt: '2026-11-24T09:00:00Z',
    },
  ];
}
