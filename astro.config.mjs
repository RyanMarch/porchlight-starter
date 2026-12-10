// Porchlight's own settings live in ./porchlight. This site only says where it is.
import { porchlight } from './porchlight/astro.config.mjs';

export default porchlight(import.meta.url);
