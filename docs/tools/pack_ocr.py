"""Rebuild the optional, offline Tesseract assets from verified local files."""
import base64, hashlib, gzip, json, sys
from pathlib import Path
core, data = map(Path,sys.argv[1:3])
vendor = Path(__file__).resolve().parents[1] / 'vendor'
if json.loads((core/'package.json').read_bytes())['version'] != '7.0.0':
    raise ValueError('Expected tesseract.js-core 7.0.0')
files = {'js':core/'tesseract-core-simd-lstm.js','wasm':core/'tesseract-core-simd-lstm.wasm',
         'eng':data/'eng.traineddata','chi_sim':data/'chi_sim.traineddata'}
payload = {}
notices = ['Tesseract.js-core 7.0.0, including WebAssembly and Leptonica',
           'https://github.com/naptha/tesseract.js-core',
           'English and Simplified Chinese LSTM data from tessdata_fast',
           'https://github.com/tesseract-ocr/tessdata_fast',
           'The following upstream files are gzip compressed, then base64 encoded.',
           'SHA-256 of each uncompressed file']
for name,path in files.items():
    raw = path.read_bytes()
    notices.append(hashlib.sha256(raw).hexdigest()+'  '+path.name)
    payload[name]=base64.b64encode(gzip.compress(raw,compresslevel=9,mtime=0)).decode()
(vendor/'ocr-bundle.js').write_text('/* See LICENSE-Tesseract.txt */\nwindow.TingOCRAssets='+json.dumps(payload,separators=(',',':'))+';\n')
notices.extend(['', (core/'LICENSE').read_text(encoding='utf-8')])
if (data/'LICENSE').read_text().strip() != notices[-1].strip():
    notices.extend(['Language data', (data/'LICENSE').read_text(encoding='utf-8')])
(vendor/'LICENSE-Tesseract.txt').write_text('\n'.join(notices),encoding='utf-8')
