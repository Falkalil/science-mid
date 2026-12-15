# يبني APK معمل المتوسط من قالب تطبيق المعمل (WebView) — python3 make_midlab_apk.py TEMPLATE.apk LAB_DIR OUT_UNSIGNED.apk
import sys, struct, zipfile, os, io
from PIL import Image
tpl, lab, out = sys.argv[1:4]
NEW_PKG_OLD, NEW_PKG = b'sa.sclab2.app', b'sa.sclabm.app'   # نفس الطول
LABEL = 'معمل المتوسط'

def utf8len(n):
    return bytes([n]) if n < 0x80 else bytes([0x80 | (n >> 8), n & 0xff])

def rebuild_pool(d, off, repl):
    typ, hs, size, cnt, scnt, flags, sstart, ststart = struct.unpack_from('<HHIIIIII', d, off)
    assert flags & 0x100 and scnt == 0
    offs = struct.unpack_from('<%dI' % cnt, d, off + hs)
    def rd(o):
        p = off + sstart + o
        def ln(p):
            b = d[p]
            return (((b & 0x7f) << 8) | d[p + 1], p + 2) if b & 0x80 else (b, p + 1)
        _, p = ln(p); n, p = ln(p); return d[p:p + n].decode()
    strs = [repl.get(s, s) for s in map(rd, offs)]
    data = b''; no = []
    for s in strs:
        no.append(len(data)); b = s.encode(); data += utf8len(len(s)) + utf8len(len(b)) + b + b'\0'
    while len(data) % 4: data += b'\0'
    nsstart = hs + 4 * cnt; nsize = nsstart + len(data)
    chunk = struct.pack('<HHIIIIII', typ, hs, nsize, cnt, 0, flags, nsstart, 0) + d[off + 28:off + hs] + struct.pack('<%dI' % cnt, *no) + data
    return d[:off] + chunk + d[off + size:], nsize - size

z = zipfile.ZipFile(tpl)
arsc = z.read('resources.arsc')
arsc, delta = rebuild_pool(arsc, 12, {'معمل علوم ٢': LABEL})
arsc = arsc[:4] + struct.pack('<I', struct.unpack_from('<I', arsc, 4)[0] + delta) + arsc[8:]
man = z.read('AndroidManifest.xml')
# اسم الحزمة في مجمّع النصوص (UTF-16 أو UTF-8)
for old, new in [(NEW_PKG_OLD.decode().encode('utf-16-le'), NEW_PKG.decode().encode('utf-16-le')), (NEW_PKG_OLD, NEW_PKG)]:
    if old in man: man = man.replace(old, new); break
else: raise SystemExit('package string not found')

icon = Image.open(os.path.join(lab, 'icons/icon-512.png'))
icons = {}
for nm, px in [('res/mipmap-hdpi-v4/ic_launcher.png', 72), ('res/mipmap-xhdpi-v4/ic_launcher.png', 96), ('res/mipmap-xxxhdpi-v4/ic_launcher.png', 192)]:
    b = io.BytesIO(); icon.resize((px, px), Image.LANCZOS).save(b, 'PNG'); icons[nm] = b.getvalue()

with zipfile.ZipFile(out, 'w') as o:
    for i in z.infolist():
        n = i.filename
        if n.startswith('META-INF/') or n.startswith('assets/'): continue
        data = arsc if n == 'resources.arsc' else man if n == 'AndroidManifest.xml' else icons.get(n, z.read(n))
        zi = zipfile.ZipInfo(n, (1980, 1, 1, 0, 0, 0)); zi.compress_type = zipfile.ZIP_STORED if n == 'resources.arsc' else i.compress_type
        o.writestr(zi, data)
    cnt = 0
    for root, _, files in os.walk(lab):
        rel = os.path.relpath(root, lab)
        if rel.startswith('src') or rel.startswith('.'): continue
        for f in files:
            if f.endswith(('.html', '.png', '.webmanifest')):
                p = os.path.join(root, f); a = 'assets/' + os.path.normpath(os.path.join(rel, f)).replace('\\', '/')
                zi = zipfile.ZipInfo(a, (1980, 1, 1, 0, 0, 0)); zi.compress_type = zipfile.ZIP_DEFLATED
                o.writestr(zi, open(p, 'rb').read()); cnt += 1
print('unsigned ok, assets:', cnt)
