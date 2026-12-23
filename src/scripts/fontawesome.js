import { library, dom } from '@fortawesome/fontawesome-svg-core';

// Solid Icons
import {
  faArrowsRotate,
  faFolder,
  faTags,
  faHouseChimney,
  faJetFighterUp,
  faCopyright,
  faRss,
} from '@fortawesome/free-solid-svg-icons';

// Regular Icons
import { faCalendarDays } from '@fortawesome/free-regular-svg-icons';

// Register Icons
library.add(
  faCalendarDays,
  faArrowsRotate,
  faFolder,
  faTags,
  faRss,
  faHouseChimney,
  faJetFighterUp,
  faCopyright,
);

// Convert <i> to SVG
dom.i2svg();
