# OCR Setup for Image-Based PDFs

Your resume analyzer now supports OCR for scanned/image-based PDFs! Follow these steps:

## Windows Setup

### 1. Install Tesseract OCR
1. Download from: https://github.com/UB-Mannheim/tesseract/wiki
2. Get the latest installer: `tesseract-ocr-w64-setup-*.exe`
3. Run installer (default path: `C:\Program Files\Tesseract-OCR`)
4. The code will auto-detect it, or set environment variable:
   ```
   TESSERACT_PATH=C:\Program Files\Tesseract-OCR\tesseract.exe
   ```

### 2. Install Poppler (for pdf2image)
1. Download from: https://github.com/oschwartz10612/poppler-windows/releases
2. Extract to `C:\Program Files\poppler` (or any location)
3. Add to PATH or set in `.env`:
   ```
   POPPLER_PATH=C:\Program Files\poppler\Library\bin
   ```

## Quick Test
After installation, restart your backend server and try uploading your scanned PDF again!

## Alternative: Convert PDF Online
If you don't want to install OCR tools, you can:
1. Use an online tool to convert your scanned PDF to text-based PDF
2. Or export your resume as a text-based PDF from your editor
