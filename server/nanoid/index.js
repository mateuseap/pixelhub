// Colyseus 0.15 asks for nanoid 2, which has known vulnerabilities and will not get a fix.
// All it uses is this: a random id of a given length, from the same 64 characters.
const { randomBytes } = require('node:crypto');

const CHARACTERS = 'ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW';

module.exports = (size = 21) => Array.from(randomBytes(size), (byte) => CHARACTERS[byte & 63]).join('');
