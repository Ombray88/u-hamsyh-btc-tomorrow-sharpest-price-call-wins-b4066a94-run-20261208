import * as fs from 'fs';
import * as path from 'path';

const ASSET = 'BTC';
const ACTION = 'pushes toward';
const TARGET = '$49,000';
const TIMEFRAME = 'tomorrow';
const CATALYST = 'year-end ETF inflows absorb thin holiday supply';
const INTERMEDIATE_LEVEL = '$48,200';
const INVALIDATION_LEVEL = '$45,800';

const entryText = `${ASSET} ${ACTION} ${TARGET} ${TIMEFRAME} as ${CATALYST}, with momentum carrying through ${INTERMEDIATE_LEVEL} first; the call is dead on a daily close below ${INVALIDATION_LEVEL}.`;

if (entryText.length < 1 || entryText.length > 400) {
  throw new Error(`Entry text length ${entryText.length} is out of bounds (1-400 chars).`);
}

const outPath = path.join('/output', 'entry.txt');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, entryText, 'utf8');
