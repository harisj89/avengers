"""Regenerate the site's reading data with uv run --with pymupdf atlas.py"""
import pymupdf, json, re
doc=pymupdf.open("docs/Avengers-Atlas.pdf")
pages={}
for n,p in enumerate(doc,1):
    lines=p.get_text().strip().splitlines()
    if 3<=n<=97:
        pages[n]=dict(title=lines[4],intro=' '.join(lines[5:lines.index('<')]),body=lines[lines.index(str(n).zfill(2))+1:])
stories=[]
for n in range(82,93):
    body='\n'.join(pages[n]['body'])
    for year,title,summary in re.findall(r'^(?:\d\d  /  )?(\d{4}(?:–\d\d)?)\n([^\n]+)\n(.+?)(?=\n(?:\d\d  /  )?\d{4}(?:–\d\d)?\n|\n2026 EDIT|\nOPTIONAL|$' + r'(?!\n))',body,re.S|re.M):
        stories.append(dict(year=year,title=title,summary=summary.replace('\n',' '),page=n))
people=[]
for n in range(98,102):
    lines=doc[n-1].get_text().strip().splitlines()
    i=lines.index(str(n))+5
    while i<len(lines):
        name,note=lines[i:i+2]
        i+=2
        refs=[]
        while i<len(lines) and lines[i].isdigit():
            refs.append(int(lines[i]))
            i+=1
        assert refs,name
        people.append(dict(name=name,note=note,refs=refs))
print(len(people),len(stories))
print(ascii([x['title'] for x in stories]))
json.dump(dict(stories=stories,people=people,pages=pages),open('atlas.json','w'),indent=1)

links={}
for n,p in enumerate(doc,1):
    p.get_pixmap(matrix=pymupdf.Matrix(2.5,2.5)).save(f'public/pages/{n}.jpg',jpg_quality=89)
    links[n]=[[l['page']+1,*l['from']] for l in p.get_links() if l.get('page',-1)>=0]
json.dump(links,open('links.json','w'))
sources={n:[[l["uri"],*l["from"]] for l in p.get_links() if l.get("uri","").startswith("https://")] for n,p in enumerate(doc,1)}
json.dump(sources,open("sources.json","w"))
