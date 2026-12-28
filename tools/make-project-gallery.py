"""Prepara capas e capturas dos seis projetos locais (requer Pillow)."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'projetos/projetos-principais'
OUT = ROOT / 'assets/projetos'
FONTS = Path('C:/Windows/Fonts')

def font(size, bold=False):
    path = FONTS / ('segoeuib.ttf' if bold else 'segoeui.ttf')
    return ImageFont.truetype(str(path), size) if path.exists() else ImageFont.load_default(size=size)

def save(im, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    im.convert('RGB').save(path, 'WEBP', quality=88, method=6)

def mobile_example(kind):
    # Ilustrações baseadas nas telas e nos componentes documentados nos apps.
    im = Image.new('RGB', (700, 1000), '#e8edf3' if kind == 'bank' else '#7924ae')
    d = ImageDraw.Draw(im)
    def txt(x, y, s, size, color, bold=False): d.text((x,y), s, font=font(size,bold), fill=color)
    if kind == 'bank':
        txt(40, 45, 'SENAI Bank', 42, '#003b71', True)
        txt(40, 105, 'Resumo financeiro', 25, '#526375')
        d.rounded_rectangle((40,170,660,365), 26, fill='#003b71')
        txt(70,198,'Saldo atual',25,'#c5ddf3'); txt(70,240,'R$ 2.450,00',48,'white',True)
        for x, label, val in [(40,'Receitas','R$ 3.000'),(365,'Despesas','R$ 550')]:
            d.rounded_rectangle((x,390,x+295,525), 20, fill='white')
            txt(x+18,405,label,22,'#526375'); txt(x+18,445,val,29,'#003b71',True)
        d.rounded_rectangle((40,550,660,655),20,fill='white'); txt(65,575,'Movimentações realizadas',24,'#003b71',True)
        for y,label in [(700,'+ Nova movimentação'),(790,'Ver extrato'),(880,'Visualizar Banco SQLite')]:
            d.rounded_rectangle((40,y,660,y+65),18,fill='#003b71'); txt(65,y+13,label,24,'white',True)
    else:
        txt(95,100,'Identificação do Estudante',32,'white',True)
        for y,label,value in [(205,'Nome:','Digite seu nome'),(345,'Curso:','Digite seu curso')]:
            txt(45,y,label,25,'white',True); d.rounded_rectangle((45,y+42,655,y+102),12,fill='white'); txt(65,y+51,value,22,'#5c5660')
        for y,label in [(505,'TROCAR COR'),(590,'LIMPAR CAMPOS')]:
            d.rounded_rectangle((45,y,655,y+65),14,fill='#551180'); txt(225,y+15,label,23,'white',True)
        d.rounded_rectangle((45,710,655,870),16,fill='#9044bd'); txt(70,735,'Estudante: Ana',26,'white'); txt(70,785,'Curso: Desenvolvimento',26,'white')
    return im

def cover(title, subtitle, accent, picture):
    w,h=1200,750
    im=Image.new('RGB',(w,h)); px=im.load()
    for y in range(h):
        for x in range(w):
            g=max(0,1-((x-960)**2+(y-230)**2)**0.5/1050)
            px[x,y]=(int(12+accent[0]*g*.19),int(15+accent[1]*g*.19),int(21+accent[2]*g*.19))
    d=ImageDraw.Draw(im)
    for x in range(0,w,48): d.line((x,0,x,h),fill='#252932',width=1)
    for y in range(0,h,48): d.line((0,y,w,y),fill='#252932',width=1)
    d.rounded_rectangle((48,55,225,95),20,fill='#242832')
    d.text((65,62),'PORTFÓLIO',font=font(20,True),fill='#c4c9d2')
    # Quebra títulos longos sem cortar a área da imagem.
    words=title.split(); lines=[]; line=''
    for word in words:
        trial=(line+' '+word).strip()
        if line and d.textlength(trial,font=font(48,True))>455: lines.append(line); line=word
        else: line=trial
    if line: lines.append(line)
    y=220
    for line in lines:
        d.text((48,y),line,font=font(48,True),fill='#f5f6fa'); y+=59
    d.rectangle((48,y+22,105,y+26),fill=accent)
    d.text((48,y+42),subtitle,font=font(23),fill='#bac1ce')
    d.text((48,690),'BRENO J. OLIVEIRA',font=font(18,True),fill='#939baa')
    if title == 'SENAI Bank':
        d.text((48,620),'Interface ilustrada',font=font(19),fill='#939baa')
    # A imagem inteira permanece visível, com margem e moldura.
    top, bottom = (170, 565) if picture.width / picture.height > 1.4 else (75, 660)
    d.rounded_rectangle((525,top,1164,bottom),25,fill='#20242d',outline='#404651',width=2)
    for i,c in enumerate(['#ef7777','#e8bd66','#70c598']): d.ellipse((545+i*19,top+16,555+i*19,top+26),fill=c)
    box=(540,top+40,1149,bottom-16); bw,bh=box[2]-box[0],box[3]-box[1]
    pic=ImageOps.contain(picture.convert('RGB'),(bw,bh),Image.Resampling.LANCZOS)
    x=box[0]+(bw-pic.width)//2; y=box[1]+(bh-pic.height)//2
    im.paste(pic,(x,y))
    return im

items={
 'coding-agent-harness': ('Coding Agent Harness','Orquestração de agentes',(128,93,255), ['media/linkedin/01-capa.png','media/linkedin/02-processo.png','media/linkedin/03-fullstack.png']),
 'senai-bank': ('SENAI Bank','Finanças mobile',(53,145,235), []),
 'plano-testes-software': ('Plano de Testes & GOT','Qualidade de software',(224,91,112), ['docs/captura4.png','docs/captura2.png','docs/captura1.png','docs/captura3.png']),
 'sistemx': ('SistemX','Gestão de inventário',(74,126,245), ['banner.png']),
 'studentid': ('StudentID','Identificação mobile',(176,89,232), ['captura 1.png']),
 'saeb': ('EscolaConecta','Gestão escolar',(55,132,241), [f'docs/capturas/{i}.png' for i in range(1,7)]),
}
for key,(title,sub,accent,files) in items.items():
    dest=OUT/key; dest.mkdir(parents=True,exist_ok=True)
    pics=[]
    if key in ('senai-bank','studentid'):
        example=mobile_example('bank' if key=='senai-bank' else 'student')
        save(example,dest/'interface-ilustrada.webp'); pics.append(example)
    for i,rel in enumerate(files,1):
        with Image.open(SOURCE/key/rel) as src:
            pic=src.convert('RGB'); pic.thumbnail((1800,1400),Image.Resampling.LANCZOS)
            if key == 'saeb' and rel == 'docs/capturas/3.png':
                # Oculta os valores das colunas de contato e identificação na galeria pública.
                d=ImageDraw.Draw(pic)
                for y in (357, 405, 454):
                    for x1,x2 in ((480,690),(716,985),(998,1260)):
                        d.rectangle((x1,y,x2,y+36),fill='#f5f6f7')
                        d.text((x1+12,y+5),'Oculto',font=font(19),fill='#67717d')
            save(pic,dest/f'captura-{i}.webp'); pics.append(pic.copy())
    cover_picture = pics[1] if key == 'studentid' else pics[0]
    if key == 'saeb': cover_picture = pics[1]
    artwork=cover(title,sub,accent,cover_picture)
    save(artwork,dest/'cover.webp')
    social=Image.new('RGB',(1200,630),'#0c0f15')
    resized=ImageOps.contain(artwork,(1200,630),Image.Resampling.LANCZOS)
    social.paste(resized,((1200-resized.width)//2,(630-resized.height)//2))
    social.save(ROOT/'assets/og'/f'{key}.png',optimize=True)
