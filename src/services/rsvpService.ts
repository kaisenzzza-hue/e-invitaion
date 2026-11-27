import { RSVPSubmission } from '../types';

const STORAGE_KEY = 'e_invitation_rsvps';

const GOOGLE_SHEET_WEBHOOK_URL = "";

export const rsvpService = {
  // Get all locally stored RSVPs
  getAll: (): RSVPSubmission[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) return getDefaultWishes();
      const parsed = JSON.parse(data);
      return [...parsed, ...getDefaultWishes()];
    } catch {
      return getDefaultWishes();
    }
  },

  // Save a new RSVP
  submit: async (submission: Omit<RSVPSubmission, 'id' | 'submittedAt'>): Promise<RSVPSubmission> => {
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
      console.warn("Could not save to localStorage", e);
    }

    // 2. If Google Sheets Webhook is configured, POST to it
    if (GOOGLE_SHEET_WEBHOOK_URL) {
      try {
        await fetch(GOOGLE_SHEET_WEBHOOK_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newEntry),
        });
      } catch (err) {
        console.error("Failed to post to Google Sheets webhook", err);
      }
    }

    return newEntry;
  }
};

function getDefaultWishes(): RSVPSubmission[] {
  return [
    {
      id: 'w1',
      guestName: 'Vannak & Sreypov',
      attending: 'yes',
      guestCount: 2,
      wishes: 'Wishing both of you a lifetime of love, good health, and eternal happiness! Congratulations!',
      submittedAt: '2026-11-20T10:30:00Z',
    },
    {
      id: 'w2',
      guestName: 'Dara Heng',
      attending: 'yes',
      guestCount: 1,
      wishes: 'May your marriage be blessed with unending joy, laughter, and prosperity. Can’t wait to celebrate with you!',
      submittedAt: '2026-11-22T14:15:00Z',
    },
    {
      id: 'w3',
      guestName: 'The Meng Family',
      attending: 'yes',
      guestCount: 4,
      wishes: 'Heartfelt congratulations to the beautiful couple! So thrilled to witness your special day.',
      submittedAt: '2026-11-24T09:00:00Z',
    }
  ];
}
