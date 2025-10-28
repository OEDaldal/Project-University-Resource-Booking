// A set of predefined images for resource representation.
// That can be used in image selection components.

import BasketballCourtA from '../../assets/ResourceImages/BasketballCourtA.png';
import ComputerLabA from '../../assets/ResourceImages/ComputerLabA.png';
import ConferenceRoom301 from '../../assets/ResourceImages/ConferenceRoom301.png';
import LibraryStudyRoom101 from '../../assets/ResourceImages/LibraryStudyRoom101.png';
import LibraryStudyRoom201 from '../../assets/ResourceImages/LibraryStudyRoom201.png';
import SoccerFieldA from '../../assets/ResourceImages/SoccerFieldA.png';

export interface ImageItem {
  id: string;
  title: string;
  src: string;
}

export const imageCatalog: ImageItem[] = [
  {
    id: 'basketball-court-a',
    title: 'Basketball Court A',
    src: BasketballCourtA,
  },
  {
    id: 'computer-lab-a',
    title: 'Computer Lab A',
    src: ComputerLabA,
  },
  {
    id: 'conference-room-a',
    title: 'Conference Room 301',
    src: ConferenceRoom301,
  },
  {
    id: 'library-study-room-101',
    title: 'Library Study Room 101',
    src: LibraryStudyRoom101,
  },
  {
    id: 'library-study-room-201',
    title: 'Library Study Room 201',
    src: LibraryStudyRoom201,
  },
  {
    id: 'soccer-field-a',
    title: 'Soccer Field A',
    src: SoccerFieldA,
  },
];