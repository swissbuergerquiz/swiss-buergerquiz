// All federal (Switzerland-wide) questions, collected from the separate files.
import { FED as BASE } from "./federal.js";
import EXTRA from "./federal-extra.js";
import INSTITUTIONS from "./federal-institutions.js";
import LIFE from "./federal-life.js";
import COUNTRY from "./federal-country.js";
import HISTORY from "./federal-history.js";
export const FEDERAL_FILES = { base: BASE, extra: EXTRA, institutions: INSTITUTIONS, life: LIFE, country: COUNTRY, history: HISTORY };
export const ALL_FED = Object.values(FEDERAL_FILES).flat();
