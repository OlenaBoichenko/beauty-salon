import { Location } from '@/types';

export const locations: Location[] = [
  {
    name: 'Lumière Beauty Studio — Kitsilano',
    addressLine1: '2187 West 4th Avenue',
    city: 'Vancouver',
    province: 'BC',
    postalCode: 'V6K 1N7',
    phone: '+1 (604) 555-0172',
    email: 'hello@lumierebeauty.ca',
    hours: [
      { day: 'Monday', open: '10:00 AM', close: '6:00 PM', isClosed: false },
      { day: 'Tuesday', open: '10:00 AM', close: '7:00 PM', isClosed: false },
      { day: 'Wednesday', open: '10:00 AM', close: '7:00 PM', isClosed: false },
      { day: 'Thursday', open: '10:00 AM', close: '8:00 PM', isClosed: false },
      { day: 'Friday', open: '10:00 AM', close: '8:00 PM', isClosed: false },
      { day: 'Saturday', open: '9:00 AM', close: '6:00 PM', isClosed: false },
      { day: 'Sunday', open: '', close: '', isClosed: true },
    ],
    mapLink: 'https://maps.google.com/?q=2187+West+4th+Avenue+Vancouver+BC+V6K+1N7',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2603.5!2d-123.1585!3d49.2685!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDnCsDE2JzA2LjYiTiAxMjPCsDA5JzMwLjYiVw!5e0!3m2!1sen!2sca!4v1',
    parkingNotes: 'Free 2-hour street parking is available on West 4th Avenue and surrounding side streets. A paid parking lot is located one block east on Vine Street.',
    transitNotes: 'We are a 5-minute walk from the #4 and #7 bus stops on West 4th Avenue. The nearest SkyTrain station is Kitsilano (future Broadway Subway extension). Bike racks are available directly outside the salon.',
    isPrimary: true,
  },
];

export function getPrimaryLocation(): Location {
  return locations.find(l => l.isPrimary) ?? locations[0];
}
