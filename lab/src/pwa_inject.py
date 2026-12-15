# يضيف ملف التثبيت وعامل الخدمة لكل صفحات المعمل (يُشغَّل من مجلد lab بعد كل بناء)
# python3 src/pwa_inject.py
import glob, re

MARK = '<!--pwa-->'
HEAD = (MARK + '<link rel="manifest" href="/science-mid/lab/manifest.webmanifest">'
        '<meta name="theme-color" content="#24529e">'
        '<link rel="apple-touch-icon" href="/science-mid/lab/icons/apple-180.png">'
        '<meta name="apple-mobile-web-app-capable" content="yes">'
        '<meta name="apple-mobile-web-app-title" content="معمل المتوسط">'
        '<script>if("serviceWorker"in navigator&&location.pathname.indexOf("/science-mid/lab/")===0)'
        'navigator.serviceWorker.register("/science-mid/lab/sw.js",{scope:"/science-mid/lab/"}).catch(function(){});</script>')

BAR = '''<!--pwabar--><style>.pw{max-width:980px;margin:6px auto 18px;padding:0 16px;display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.pw button{font:800 15px Tajawal,sans-serif;border:0;border-radius:12px;padding:11px 18px;cursor:pointer;background:#ffc861;color:#14305e}
.pw button.o{background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.35)}
.pw p{flex-basis:100%;text-align:center;margin:4px 0 0;font-size:14px;opacity:.85;min-height:1em}</style>
<div class="pw"><button id="pwI">📲 ثبّت المعمل على جهازك</button><button class="o" id="pwC">⬇️ حفظ كل التجارب للعمل دون إنترنت</button><p id="pwM"></p></div>
<script>(function(){var dp=null,m=document.getElementById('pwM');
addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e});
document.getElementById('pwI').onclick=function(){if(dp){dp.prompt();dp=null;return}
 var ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 m.textContent=ios?'في Safari: اضغط زر المشاركة ⬆️ ثم «إضافة إلى الشاشة الرئيسية».':'من قائمة المتصفح (⋮) اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».'};
document.getElementById('pwC').onclick=function(){if(!('serviceWorker'in navigator)){m.textContent='المتصفح لا يدعم الحفظ دون إنترنت.';return}
 navigator.serviceWorker.ready.then(function(r){m.textContent='جارٍ الحفظ…';navigator.serviceWorker.onmessage=function(e){var d=e.data;if(!d||!d.total)return;
  m.textContent=d.done<d.total?('جارٍ حفظ التجارب: '+d.done+' من '+d.total):'✔ حُفظت جميع التجارب، ويعمل المعمل الآن دون إنترنت.'};r.active.postMessage('cacheAll')})};})();</script>'''

n = 0
for f in glob.glob('index.html') + glob.glob('grade*/*.html'):
    s = open(f, encoding='utf-8').read()
    if MARK not in s:
        s = s.replace('</head>', HEAD + '</head>', 1)
    if f == 'index.html' and '<!--pwabar-->' not in s:
        s = s.replace('<footer>', BAR + '<footer>', 1)
    open(f, 'w', encoding='utf-8').write(s); n += 1
print('pwa ok', n)
