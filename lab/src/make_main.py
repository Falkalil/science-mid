# يبني الصفحة الرئيسية للمعمل: python3 make_main.py  (يقرأ المجلدات الموجودة في dist)
import os,base64,glob
F='/home/claude/science-mid/grade7/fonts/'
AR=lambda s: str(s).translate(str.maketrans('0123456789','٠١٢٣٤٥٦٧٨٩'))
G=[('7','الأول المتوسط','🧲'),('8','الثاني المتوسط','⚗️'),('9','الثالث المتوسط','⚛️')]
def n(d): return len([f for f in glob.glob(f'dist/{d}/*.html') if not f.endswith('index.html')])
cards=''
for g,name,ic in G:
    btns=''
    for t,tn,d in [('1','الفصل الأول',f'g{g}'),('2','الفصل الثاني',f'g{g}s2')]:
        k=n(d)
        dd=f'grade{g}'+('-s2' if t=='2' else '')
        btns+= f'<a class="t" href="{dd}/index.html"><b>{tn}</b><span>{AR(k)} تجربة</span></a>' if k else f'<span class="t off"><b>{tn}</b><span>قريبًا</span></span>'
    cards+=f'<div class="c"><div class="ic">{ic}</div><h2>الصف {name}</h2><div class="ts">{btns}</div></div>'
font=''.join(f"@font-face{{font-family:'Tajawal';font-weight:{w};src:url(data:font/woff2;base64,{base64.b64encode(open(F+f'tajawal-arabic-{w}-normal.woff2','rb').read()).decode()}) format('woff2')}}" for w in [500,800])
html=f'''<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>معمل العلوم الافتراضي — المرحلة المتوسطة</title>
<style>{font}
*{{box-sizing:border-box;margin:0}}body{{font-family:Tajawal,system-ui,sans-serif;background:radial-gradient(circle at 50% 0,#1d3560,#0b1120 60%);color:#eef2f8;min-height:100vh}}
header{{text-align:center;padding:54px 18px 20px}}header .lg{{font-size:54px}}h1{{font-size:clamp(28px,6vw,46px);font-weight:800;margin:8px 0}}header p{{opacity:.85;font-size:16px;max-width:640px;margin:0 auto;line-height:1.8}}
.g{{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:18px;max-width:1100px;margin:28px auto;padding:0 16px}}
.c{{background:rgba(22,31,48,.85);border:1px solid rgba(255,255,255,.1);border-radius:22px;padding:22px;text-align:center}}.ic{{font-size:44px}}h2{{font-size:22px;font-weight:800;margin:8px 0 14px}}
.ts{{display:flex;gap:10px}}.t{{flex:1;display:flex;flex-direction:column;gap:4px;padding:14px 8px;border-radius:16px;background:linear-gradient(135deg,#3d7bd9,#24529e);color:#fff;text-decoration:none}}
.t b{{font-size:16px}}.t span{{font-size:13px;color:#ffd58a;font-weight:800}}.t.off{{background:rgba(255,255,255,.06);color:#9aa7b8}}.t.off span{{color:#9aa7b8}}
footer{{text-align:center;padding:26px;opacity:.75;font-size:13.5px}}</style></head><body>
<header><div class="lg">🔬</div><h1>معمل العلوم الافتراضي</h1><p>المرحلة المتوسطة — تجاربُ كتابِ العلوم بمحاكاةٍ ثلاثيةِ الأبعاد: التجربةُ الاستهلاليةُ واستقصاءٌ من واقعِ الحياةِ لكلِّ فصل، بخطواتِ الكتابِ وأسئلتِه، وتعملُ على الجوالِ والحاسوبِ دون إنترنت.</p></header>
<main class="g">{cards}</main><footer>تصميم: أ. فهد الشيخي · وقفٌ تعليميّ مجّاني · غير مخصّص للبيع</footer></body></html>'''
open('dist/index.html','w',encoding='utf-8').write(html); print('main ok', len(html)//1024,'KB')
