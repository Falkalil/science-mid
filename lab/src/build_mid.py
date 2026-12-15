# python3 build_mid.py <book_dir e.g. grade7> <exp_dir> <out_dir> [names...]
import subprocess,base64,glob,os,re,sys,io
from PIL import Image
book,src,out=sys.argv[1],sys.argv[2],sys.argv[3]; only=sys.argv[4:]
ROOT='/home/claude/science-mid/'; F=ROOT+'grade7/fonts/'; PG=ROOT+book+'/pages'
css=''
for sub in ['arabic','latin']:
    rng = "U+0600-06FF,U+0750-077F,U+08A0-08FF,U+200C-200E,U+FB50-FDFF,U+FE70-FEFC,U+0660-0669" if sub=='arabic' else "U+0000-00FF,U+2000-206F,U+2212"
    for w in [500,700,800]:
        b=base64.b64encode(open(F+f'tajawal-{sub}-{w}-normal.woff2','rb').read()).decode()
        css+=f"@font-face{{font-family:'Tajawal';font-weight:{w};font-display:block;src:url(data:font/woff2;base64,{b}) format('woff2');unicode-range:{rng}}}\n"
tpl=open('/home/claude/midlab/engine/index.html').read().replace('/*FONTS*/',css)
os.makedirs(out,exist_ok=True)
for p in sorted(glob.glob(f'{src}/*.js')):
    n=os.path.basename(p)[:-3]
    if only and n not in only: continue
    code=open(p,encoding='utf-8').read()
    pages=[int(x) for x in re.findall(r'\d+',(re.search(r'bookPages:\s*\[([^\]]*)\]',code) or re.search(r'page:\s*(\d+)',code)).group(1))]
    imgs=[]
    for pg in pages:
        f=f'{PG}/{pg:03d}.webp'
        if os.path.exists(f):
            im=Image.open(f).convert('RGB'); im.thumbnail((1000,1400)); bio=io.BytesIO(); im.save(bio,'WEBP',quality=72); imgs.append(bio.getvalue())
    book_js=''
    if imgs:
        if len(imgs)==2:  # spread: right page first (RTL)
            a,b=[Image.open(io.BytesIO(x)) for x in imgs]; sp=Image.new('RGB',(a.width+b.width,max(a.height,b.height)),'white'); sp.paste(b,(0,0)); sp.paste(a,(b.width,0))
            bio=io.BytesIO(); sp.save(bio,'WEBP',quality=70); data=bio.getvalue()
        else: data=imgs[0]
        book_js='<script>window.__BOOK="data:image/webp;base64,'+base64.b64encode(data).decode()+'";window.__CROPS={}</script>\n'
    r=subprocess.run(['npx','esbuild',p,'--bundle','--minify','--format=iife','--target=es2020',f'--outfile={out}/{n}.js','--log-level=error'],capture_output=True,text=True,cwd='/home/claude/midlab')
    if r.returncode: print('FAIL',n,r.stderr[:600]); continue
    js=open(f'{out}/{n}.js').read(); os.remove(f'{out}/{n}.js'); i=tpl.index('<script>/*APP*/')
    open(f'{out}/{n}.html','w').write(tpl[:i]+book_js+'<script>'+js+tpl[i+len('<script>/*APP*/'):]); print('ok',n,len(imgs),'pages',os.path.getsize(f'{out}/{n}.html')//1024,'KB')
