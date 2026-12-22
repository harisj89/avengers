import json,subprocess,re,concurrent.futures,pathlib,html
def get(url):
    return subprocess.run(['curl.exe','-Ls','--max-time','20',url],capture_output=True).stdout
def poster(pair):
    id,x=pair
    name={1:'Iron Man (2008 film)',2:'The Incredible Hulk (film)',4:'Thor (film)',6:'The Avengers (2012 film)',10:'Guardians of the Galaxy (film)',12:'Ant-Man (film)',14:'Doctor Strange (2016 film)',18:'Black Panther (film)',21:'Captain Marvel (film)',24:'Black Widow (2021 film)',26:'Eternals (film)',36:'Thunderbolts*',42:'Loki (TV series)',43:'Hawkeye (miniseries)',45:'VisionQuest',46:'Moon Knight (miniseries)',47:'Ms. Marvel (miniseries)',49:'Secret Invasion (miniseries)',50:'Ironheart (miniseries)',51:'Wonder Man (TV series)',52:'Daredevil (TV series)',53:'Jessica Jones (TV series)',54:'The Defenders (miniseries)',55:'The Punisher (TV series)',56:'Echo (miniseries)',57:'Daredevil: Born Again',58:'Marvel One-Shots',59:'Agent Carter (film)',60:'Werewolf by Night (TV special)',62:'I Am Groot',63:'What If...? (TV series)'}.get(id,x['title'])
    url='https://en.wikipedia.org/wiki/'+name.replace(' ','_').replace('?','%3F')
    path=pathlib.Path('public/'+str(id)+'.jpg')
    if not path.exists():
        import time; time.sleep(2); m=re.search(r'<meta property="og:image" content="([^"?]+)',get(url).decode('utf8','ignore'))
        if m:
            pic=get(html.unescape(m[1]))
            if pic.startswith((b'\xff\xd8',b'\x89PNG')): path.write_bytes(pic)
    if not path.exists():print(id,'missing')
    return url
with concurrent.futures.ThreadPoolExecutor(1) as pool:
    urls=list(pool.map(poster,enumerate(json.load(open('atlas.json'))['stories'],1)))
json.dump(urls,open('covers.json','w'),indent=1)


