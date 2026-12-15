# python3 make_hub_mid.py <book_dir> <grade_name> <term_name> <exp_dir> <out_dir>
import sys,os,re,glob,io,base64
from PIL import Image
book,gname,term,src,out=sys.argv[1:6]
ROOT='/home/claude/science-mid/'; PG=ROOT+book+'/pages'; F=ROOT+'grade7/fonts/'
AR=lambda s: str(s).translate(str.maketrans('0123456789','٠١٢٣٤٥٦٧٨٩'))
items=[]
for p in sorted(glob.glob(f'{src}/*.js')):
    if os.path.basename(p).startswith('_'): continue
    s=open(p,encoding='utf-8').read(); n=os.path.basename(p)[:-3]
    t=re.search(r"short:\s*'([^']*)'",s).group(1); full=re.search(r"title:\s*'([^']*)'",s).group(1); pg=int(re.search(r'page:\s*(\d+)',s).group(1))
    kind='استقصاء من واقع الحياة' if 'استقصاء' in full else 'تجربة استهلالية'
    items.append((n+'.html',t,pg,kind))
items.sort(key=lambda x:x[2])
def thumb(pg):
    im=Image.open(f'{PG}/{pg:03d}.webp').convert('RGB'); W,H=im.size
    im=im.crop((int(W*0.05),int(H*0.08),int(W*0.95),int(H*0.5)))
    im.thumbnail((480,300)); b=io.BytesIO(); im.save(b,'WEBP',quality=62); return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
cards=''.join(f'<a class="c" href="{f}"><img src="{thumb(pg)}" alt="" loading="lazy"><div class="b"><span class="pg">{k} · ص {AR(pg)}</span><h2>{t}</h2><span class="go">ابدأ التجربة ←</span></div></a>' for f,t,pg,k in items)
font=''.join(f"@font-face{{font-family:'Tajawal';font-weight:{w};src:url(data:font/woff2;base64,{base64.b64encode(open(F+f'tajawal-arabic-{w}-normal.woff2','rb').read()).decode()}) format('woff2')}}" for w in [500,800])
html=f'''<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>المعمل الافتراضي — العلوم — الصف {gname} — الفصل {term}</title>
<style>{font}
*{{box-sizing:border-box;margin:0}}body{{font-family:Tajawal,system-ui,sans-serif;background:#0d1320;color:#eef2f8;min-height:100vh}}
header{{padding:34px 18px 24px;text-align:center;background:linear-gradient(160deg,#24529e,#152238 72%);position:relative}}
header a.bk{{position:absolute;top:14px;right:14px;color:#cfe0ff;text-decoration:none;font-weight:800;font-size:14px;background:rgba(255,255,255,.1);padding:7px 12px;border-radius:12px}}
header small{{color:#ffc861;font-weight:800;font-size:14px}}h1{{font-size:clamp(25px,5vw,38px);font-weight:800;margin:6px 0}}header p{{opacity:.85;font-size:15px}}
.g{{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px;max-width:1180px;margin:22px auto;padding:0 16px}}
.c{{display:flex;flex-direction:column;background:#161f30;border:1px solid rgba(255,255,255,.08);border-radius:18px;overflow:hidden;text-decoration:none;color:inherit;transition:transform .2s,box-shadow .2s}}
.c:hover{{transform:translateY(-4px);box-shadow:0 14px 30px rgba(0,0,0,.4)}}.c img{{width:100%;aspect-ratio:480/300;object-fit:cover;background:#fff;display:block}}
.b{{padding:12px 14px 14px;display:flex;flex-direction:column;gap:6px;flex:1}}.pg{{font-size:12.5px;color:#ffc861;font-weight:800}}h2{{font-size:16.5px;line-height:1.55;font-weight:800;flex:1}}.go{{font-size:13.5px;color:#9fc3ff;font-weight:800}}
footer{{text-align:center;padding:20px;opacity:.7;font-size:13px}}</style></head><body>
<header><a class="bk" href="../index.html">→ المعمل</a><small>العلوم · الفصل الدراسي {term}</small><h1>المعمل الافتراضي — الصف {gname}</h1><p>{AR(len(items))} تجربة من كتاب الطالب بمحاكاةٍ ثلاثيةِ الأبعاد، تعمل بدون إنترنت</p></header>
<main class="g">{cards}</main><footer>تصميم: أ. فهد الشيخي</footer></body></html>'''
os.makedirs(out,exist_ok=True); open(f'{out}/index.html','w',encoding='utf-8').write(html); print(len(items),'cards',len(html)//1024,'KB')
