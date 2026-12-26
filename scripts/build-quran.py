"""Builds the website's mushaf files from the app's own data. Usage: build_data.py ANDROID_REPO TTF_DIR SITE_REPO"""
import json,os,shutil,sqlite3,sys
from fontTools.ttLib import TTFont, woff2
app,ttf,site=sys.argv[1:4]
A=f'{app}/app/src/main/assets/'; out=f'{site}/public/quran/'
for d in ('pages','tafsir','fonts'): os.makedirs(out+d,exist_ok=True)
def q(n,s): return sqlite3.connect(f'file:{A}mushaf/{n}.db?mode=ro',uri=True).execute(s).fetchall()
glyph={i:(s,a,t) for i,s,a,t in q('qpc-v1-words','select id,surah,ayah,text from words')}
hafs=dict(q('qpc-hafs-words','select id,text from words'))
mark=lambda t:bool(t) and all('٠'<=c<='٩' for c in t)
surahs=json.load(open(A+'quran.json'))['data']['surahs']
text={(s['number'],a['numberInSurah']):a['text'] for s in surahs for a in s['ayahs']}
taf={(t['surah'],t['ayah']):t['text'] for t in json.load(open(A+'tafsir_ibn_kathir.json'))}
assert len(text)==len(taf)==6236
pages={}
cur=0
for p,n,ty,c,f,l,s in q('qpc-v1-15-lines','select * from pages order by page_number,line_number'):
    if ty=='surah_name': cur=int(s); pages.setdefault(p,[]).append(['s',cur]); continue
    if ty=='basmallah': pages.setdefault(p,[]).append(['b',cur]); continue
    seg=[]
    for i in range(int(f),int(l)+1):
        su,ay,g=glyph[i]; assert g,i
        if not seg or seg[-1][:2]!=[su,ay]: seg.append([su,ay,[],0])
        seg[-1][2].append(g)
        if mark(hafs[i]): seg[-1][3]=1
    pages.setdefault(p,[]).append(['a',c,seg])
first={}; words=0
for p in range(1,605):
    fnt=TTFont(f'{ttf}/p{p}.ttf'); cm=fnt.getBestCmap(); u=fnt['head'].unitsPerEm
    ay={}
    for l in pages[p]:
        if l[0]!='a': continue
        for s,a,g,m in l[2]:
            words+=len(g); assert all(ord(x) in cm for x in ''.join(g) if x!=' '),(p,s,a)
            first.setdefault((s,a),p); ay[f'{s}:{a}']=text[s,a]
    json.dump({'m':[round(fnt['hhea'].ascent/u,4),round(-fnt['hhea'].descent/u,4)],'l':pages[p],'t':ay},open(f'{out}pages/{p}.json','w'),ensure_ascii=False,separators=(',',':'))
    json.dump({k:taf[tuple(map(int,k.split(':')))] for k in ay},open(f'{out}tafsir/{p}.json','w'),ensure_ascii=False,separators=(',',':'))
assert words==83668 and len(first)==6236,(words,len(first))
json.dump([[s['name'],s['englishName'],1 if s['revelationType']=='Meccan' else 0,len(s['ayahs']),first[s['number'],1]] for s in surahs],open(f'{site}/src/lib/surahs.json','w'),ensure_ascii=False,separators=(',',':'))
woff2.compress(A+'mushaf/fonts/surah-name-v2.ttf',out+'fonts/surah-names.woff2')
R=f'{app}/app/src/main/res/'
for a,b in (('drawable/frame_mushaf1','frame1'),('drawable/frame_mushaf','frame2'),('drawable-nodpi/mushaf','surah'),('drawable-nodpi/mushaf_num','ayah'),('drawable-nodpi/besmelah','basmala')): shutil.copy(f'{R}{a}.webp',f'{out}{b}.webp')
print('ok',words,len(first))
