"""Optional online Vietnamese narration. Run only on approved scripts."""
import asyncio,json,sys,subprocess,shutil,math,uuid
from pathlib import Path
async def main():
    path=Path('episode.json')
    d=json.loads(path.read_text(encoding='utf8'))
    if d.get('voice') or any(s.get('audio') for s in d['scenes']):
        sys.exit('Voice exists. Use a new episode copy with voice and audio cleared.')
    if not shutil.which('ffprobe'):sys.exit('Need ffprobe on PATH')
    subprocess.run(['node','check.mjs'],check=True)
    import edge_tts
    voice=sys.argv[1] if len(sys.argv)>1 else 'vi-VN-NamMinhNeural'
    tag=uuid.uuid4().hex[:10]
    for s in d['scenes']:
        a=Path('public')/('vo-'+tag+'-'+s['id']+'.mp3')
        times=[]
        with a.open('xb') as f:
            async for chunk in edge_tts.Communicate(s['text'],voice,boundary='WordBoundary').stream():
                if chunk['type']=='audio': f.write(chunk['data'])
                if chunk['type']=='WordBoundary':times.append(round(chunk['offset']/1e7,3))
        length=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(a)]))
        s.update(audio=a.name,seconds=math.ceil((length+.28)*30)/30)
        s.pop('starts',None)
        if len(times)==len(s['text'].split()) and times==sorted(set(times)) and times[-1]<length:s['starts']=times
        else:print('Estimated timing:',s['id'])
    if path.read_bytes()!=original:sys.exit('episode changed during synthesis')
    shutil.copyfile(path,'before-'+tag+'.json')
    tmp=Path(tag+'.tmp')
    tmp.write_text(json.dumps(d,ensure_ascii=False,indent=2),encoding='utf8')
    tmp.replace(path)
    subprocess.run(['node','check.mjs'],check=True)
if __name__=='__main__':
    original=Path('episode.json').read_bytes()
    asyncio.run(main())
