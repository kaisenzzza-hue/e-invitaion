export interface TimelineEvent {
  time: string;
  khmerTime?: string;
  title: string;
  khmerTitle?: string;
  description: string;
  khmerDescription?: string;
  location?: string;
  icon?: string;
}

export interface StoryMilestone {
  year: string;
  date?: string;
  khmerDate?: string;
  title: string;
  khmerTitle: string;
  description: string;
  khmerDescription: string;
  imageUrl?: string;
}

export interface GalleryItem {
  id: string | number;
  url: string;
  title?: string;
  khmerTitle?: string;
  caption?: string;
}

export interface BankAccount {
  bankName: string;
  accountName: string;
  accountNumber: string;
  qrCodeUrl?: string;
}

export interface DressCodeSwatch {
  name: string;
  khmerName: string;
  hex: string;
}

export interface DressCodeConfig {
  title: string;
  khmerTitle: string;
  morningAttire: string;
  khmerMorningAttire: string;
  eveningAttire: string;
  khmerEveningAttire: string;
  palette: DressCodeSwatch[];
}

export interface CoordinatorContact {
  name: string;
  khmerName: string;
  role: string;
  khmerRole: string;
  phone: string;
  telegramUsername?: string;
}

export interface RSVPSubmission {
  id?: string;
  guestName: string;
  attending: 'yes' | 'no';
  guestCount: number;
  sessions?: 'morning' | 'evening' | 'both';
  dietaryNotes?: string;
  phone?: string;
  wishes?: string;
  submittedAt: string;
}

export interface InvitationConfig {
  couple: {
    monogram: string;
    groom: {
      name: string;
      khmerName: string;
      parents?: string;
      khmerParents?: string;
    };
    bride: {
      name: string;
      khmerName: string;
      parents?: string;
      khmerParents?: string;
    };
  };
  event: {
    title: string;
    khmerTitle: string;
    subtitle: string;
    khmerSubtitle: string;
    date: string;
    khmerDate: string;
    lunarDate: string;
    targetDate: Date;
    coverImage?: string;
    venue: {
      name: string;
      khmerName: string;
      hall?: string;
      address: string;
      khmerAddress: string;
      arrivalNote?: string;
      khmerArrivalNote?: string;
      googleMapsUrl: string;
      coordinates?: {
        lat: number;
        lng: number;
      };
    };
  };
  audio: {
    url: string;
    title: string;
    artist?: string;
  };
  gallery: GalleryItem[];
  story: StoryMilestone[];
  timeline: TimelineEvent[];
  dressCode?: DressCodeConfig;
  coordinators?: CoordinatorContact[];
  banking: BankAccount[];
}
