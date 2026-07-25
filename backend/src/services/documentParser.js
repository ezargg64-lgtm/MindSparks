const pdf = require('pdf-parse');
const mammoth = require('mammoth');
const { cleanText } = require('../utils/textCleaner');

class DocumentParser {
  /**
   * Parses uploaded document buffer based on MIME type / extension.
   * Runs 100% in RAM with zero disk storage footprint.
   * 
   * @param {Buffer} fileBuffer - File content buffer from Multer memoryStorage
   * @param {string} mimeType - File MIME type
   * @param {string} originalName - Original filename
   * @returns {Promise<string>} Cleaned extracted text
   */
  async parseBuffer(fileBuffer, mimeType, originalName = '') {
    if (!fileBuffer || fileBuffer.length === 0) {
      throw new Error('File buffer is empty');
    }

    let rawText = '';

    const ext = originalName.toLowerCase().split('.').pop();

    if (mimeType === 'application/pdf' || ext === 'pdf') {
      const data = await pdf(fileBuffer);
      rawText = data.text;
    } else if (
      mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      ext === 'docx'
    ) {
      const result = await mammoth.extractRawText({ buffer: fileBuffer });
      rawText = result.value;
    } else if (mimeType === 'text/plain' || ext === 'txt') {
      rawText = fileBuffer.toString('utf-8');
    } else {
      throw new Error('Unsupported file type. Only PDF, DOCX, and TXT files are allowed.');
    }

    if (!rawText || rawText.trim().length < 20) {
      throw new Error('Extracted document text is too short or empty to generate a quiz.');
    }

    return cleanText(rawText);
  }
}

module.exports = new DocumentParser();
