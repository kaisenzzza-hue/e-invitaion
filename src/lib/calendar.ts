import { InvitationConfig } from '../types';

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function getGoogleCalendarUrl(config: InvitationConfig): string {
  const { couple, event } = config;
  const startTime = '20270515T100000Z';
  const endTime = '20270515T160000Z';
  const title = encodeURIComponent(`${couple.groom.name} & ${couple.bride.name} Wedding`);
  const details = encodeURIComponent(
    `We are thrilled to celebrate our wedding day with you at ${event.venue.name}.`
  );
  const location = encodeURIComponent(`${event.venue.name}, ${event.venue.address}`);

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startTime}/${endTime}&details=${details}&location=${location}`;
}

export function downloadWeddingIcs(config: InvitationConfig): void {
  const { couple, event } = config;
  const summary = escapeIcsText(`${couple.groom.name} & ${couple.bride.name} Wedding`);
  const description = escapeIcsText(
    `${event.khmerTitle} - Morning ceremony starts at 07:00 AM, Evening Reception at 05:00 PM at ${event.venue.name}.`
  );
  const location = escapeIcsText(`${event.venue.name}, ${event.venue.address}`);

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Sovanra-Nisa//Wedding E-Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:sovanra-nisa-wedding-20270515@einvite',
    'DTSTAMP:20261130T000000Z',
    'DTSTART:20270515T100000Z',
    'DTEND:20270515T160000Z',
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Sovanra-Nisa-Wedding.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
