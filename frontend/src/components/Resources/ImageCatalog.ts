// A set of predefined images for resource representation.
// That can be used in image selection components.

export interface ImageItem {
  id: string;
  title: string;
  src: string;
}

export const imageCatalog: ImageItem[] = [
  {
    id: 'basketball-court-a',
    title: 'Basketball Court A',
    src: 'BasketballCourtA.png',
  },
  {
    id: 'computer-lab-a',
    title: 'Computer Lab A',
    src: 'ComputerLabA.png',
  },
  {
    id: 'conference-room-a',
    title: 'Conference Room 301',
    src: 'ConferenceRoom301.png',
  },
  {
    id: 'library-study-room-101',
    title: 'Library Study Room 101',
    src: 'LibraryStudyRoom101.png',
  },
  {
    id: 'library-study-room-201',
    title: 'Library Study Room 201',
    src: 'LibraryStudyRoom201.png',
  },
  {
    id: 'soccer-field-a',
    title: 'Soccer Field A',
    src: 'SoccerFieldA.png',
  },
];