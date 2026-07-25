/**
 * Cleans raw text extracted from documents and applies smart chunking
 * to capture beginning, middle, and end sections for comprehensive quiz generation.
 */
function cleanText(text) {
  if (!text || typeof text !== 'string') {
    return '';
  }

  // 1. Normalize line endings and strip excessive whitespaces
  let cleaned = text
    .replace(/\r\n/g, '\n')
    .replace(/\t/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  // 2. Smart Chunking if text exceeds 15,000 characters
  const MAX_CHARS = 15000;
  if (cleaned.length <= MAX_CHARS) {
    return cleaned;
  }

  const CHUNK_SIZE = 5000;
  const startChunk = cleaned.slice(0, CHUNK_SIZE);
  
  const midPoint = Math.floor(cleaned.length / 2);
  const midStart = Math.max(CHUNK_SIZE, midPoint - Math.floor(CHUNK_SIZE / 2));
  const midChunk = cleaned.slice(midStart, midStart + CHUNK_SIZE);

  const endChunk = cleaned.slice(Math.max(midStart + CHUNK_SIZE, cleaned.length - CHUNK_SIZE));

  return `${startChunk}\n\n[... DOCUMENT MIDSECTION EXTRACT ...]\n\n${midChunk}\n\n[... DOCUMENT CONCLUDING EXTRACT ...]\n\n${endChunk}`;
}

module.exports = { cleanText };
