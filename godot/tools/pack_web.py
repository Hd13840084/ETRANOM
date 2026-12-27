#!/usr/bin/env python3
"""Pack the Godot web export for Cloudflare Pages (25 MiB per-file limit):
the 38 MB engine wasm is split into <12 MiB parts and reassembled in the
browser by a fetch shim injected into index.html, so the Godot city opens
same-origin on etranom.pages.dev and shares the game's stored session."""
import os, shutil, sys

SRC = sys.argv[1] if len(sys.argv) > 1 else "godot-web"
DST = sys.argv[2] if len(sys.argv) > 2 else "godot-city"
PART = 12 * 1024 * 1024

os.makedirs(DST, exist_ok=True)
for name in os.listdir(DST):
    os.remove(os.path.join(DST, name))

wasm = open(os.path.join(SRC, "index.wasm"), "rb").read()
parts = [wasm[i:i+PART] for i in range(0, len(wasm), PART)]
for i, part in enumerate(parts):
    with open(os.path.join(DST, f"index.wasm.part{i}"), "wb") as f:
        f.write(part)

for name in os.listdir(SRC):
    if name in ("index.wasm", "index.html"):
        continue
    shutil.copy(os.path.join(SRC, name), os.path.join(DST, name))

html = open(os.path.join(SRC, "index.html"), encoding="utf-8").read()
shim = """<script>
/* ETRANOM: reassemble the split Godot engine (Pages per-file limit) */
(function(){
  var parts=%d, origFetch=window.fetch.bind(window), cache=null;
  window.fetch=function(input,init){
    var url=(typeof input==='string')?input:(input&&input.url)||'';
    if(url.indexOf('index.wasm')!==-1&&url.indexOf('.part')===-1){
      if(!cache){
        cache=Promise.all(Array.from({length:parts},function(_,i){
          return origFetch('index.wasm.part'+i).then(function(r){
            if(!r.ok)throw new Error('wasm part '+i+' HTTP '+r.status);
            return r.arrayBuffer();
          });
        })).then(function(bufs){
          var total=bufs.reduce(function(s,b){return s+b.byteLength},0);
          var out=new Uint8Array(total),off=0;
          bufs.forEach(function(b){out.set(new Uint8Array(b),off);off+=b.byteLength});
          return out.buffer;
        });
      }
      return cache.then(function(buf){
        return new Response(buf,{status:200,headers:{'Content-Type':'application/wasm'}});
      });
    }
    return origFetch(input,init);
  };
})();
</script>
""" % len(parts)
html = html.replace('<script src="index.js"></script>', shim + '<script src="index.js"></script>')
html = html.replace("<title>", "<title>ETRANOM — شهر خاکستر (Godot) · ", 1)
open(os.path.join(DST, "index.html"), "w", encoding="utf-8").write(html)
print("packed", len(parts), "wasm parts into", DST)
for name in sorted(os.listdir(DST)):
    print(" ", name, os.path.getsize(os.path.join(DST, name)))
