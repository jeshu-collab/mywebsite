import { initNavigation } from "./navigation.js";
import { initPortfolio } from "./portfolio.js";
import { initPalette } from "./palette.js";
import { initCalendar } from "./calendar.js";
import { initIdentity } from "./identity.js";
import { initLandscapes } from "./landscape.js";

const refreshArtwork = initLandscapes();
const sections = initNavigation();
const utilities = initIdentity(refreshArtwork);
const projects = initPortfolio();
initPalette([...sections, ...utilities, ...projects]);
initCalendar();
