import urllib.request,urllib.parse,urllib.error,json,os,time
UA='LeoWordWorldAudio/1.0 (https://github.com/rolandmuehlbachler-ai/leo-word-world; educational, low volume) python-urllib'
WORDS="apple baby ball banana bear bed bird black blue book boy bread brown cake car carrot cat chair cheese chicken cow cup dad dog door duck ear egg eight eye fish five flower foot four frog girl green hair hand hat house milk mom moon mouse mouth nine nose one orange pig pink purple red seven sheep ship shirt shoe six sock spider sun ten three tree two white yellow yes ".split()
os.makedirs('src',exist_ok=True)
def get(url):
  for t in range(8):
    try:
      return urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':UA}),timeout=30).read()
    except urllib.error.HTTPError as e:
      if e.code==404:return None
      ra=int(e.headers.get('retry-after') or 60)
      print('retry',e.code,'wait',ra,url,flush=True);time.sleep(min(ra,900))
  return None
names=[f'En-{v}-{w}.ogg' for w in WORDS for v in ['us','uk','au']]
meta={}
for i in range(0,len(names),50):
  q=urllib.parse.urlencode({'action':'query','format':'json','prop':'imageinfo','iiprop':'url|extmetadata','titles':'|'.join('File:'+n for n in names[i:i+50])})
  d=json.loads(get('https://commons.wikimedia.org/w/api.php?'+q))
  for p in d['query']['pages'].values():
    if 'imageinfo' not in p:continue
    ii=p['imageinfo'][0];m=ii.get('extmetadata',{})
    meta[p['title'][5:]]={'url':ii['url'],'artist':m.get('Artist',{}).get('value',''),'license':m.get('LicenseShortName',{}).get('value',''),'page':ii.get('descriptionurl','')}
  time.sleep(1)
import subprocess
done=0
for n,m in meta.items():
  if os.path.exists('src/'+n):continue
  b=get(m['url'].split('?')[0])
  if b:open('src/'+n,'wb').write(b);done+=1;print('ok',n,flush=True)
  time.sleep(3)
  if done and done%20==0:
    json.dump(meta,open('src/meta.json','w'),indent=1)
    subprocess.run('git add src && git commit -qm "partial audio" && git push -q',shell=True)
json.dump(meta,open('src/meta.json','w'),indent=1)
print(len(meta),'files')
