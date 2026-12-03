from pathlib import Path
from html import escape
root = Path(__file__).resolve().parents[1] / 'assets' / 'media'
root.mkdir(parents=True, exist_ok=True)
def svg(body,w=960,h=560):
 return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}"><defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8" fill="none" stroke="#44728a" stroke-width="1.5"/></marker></defs><rect width="{w}" height="{h}" rx="16" fill="#f4f8fb"/><g font-family="Arial, sans-serif" fill="#183443">{body}</g></svg>'''
def text(x,y,t,size=20,color='#183443',weight='normal'):
 return f'<text x="{x}" y="{y}" font-size="{size}" fill="{color}" font-weight="{weight}">{escape(t)}</text>'
def box(x,y,w,h,title,lines,color='#ffffff'):
 s=f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="12" fill="{color}" stroke="#cbdce7"/>'
 s+=text(x+20,y+34,title,21,weight='bold')
 for i,l in enumerate(lines):s+=text(x+20,y+65+25*i,l,17,'#4e6574')
 return s
def arrow(x1,y1,x2,y2,dash=False):
 return f'<path d="M{x1} {y1}L{x2} {y2}" fill="none" stroke="#44728a" stroke-width="2.5" marker-end="url(#arrow)"'+(' stroke-dasharray="7 6"' if dash else '')+'/>'
b=text(32,43,'BANK DOCUMENT CLASSIFICATION',15,'#44728a','bold')+text(32,80,'Layout evidence → model routing → distillation',28,weight='bold')
b+=box(32,125,245,140,'Document image',['Text, tables, stamps','PP-StructureV3'])
b+=box(355,125,250,140,'Structured prompts',['Layout cues + image','Route by difficulty'])
b+=box(680,125,248,140,'Teacher · 3B',['Qwen2.5-VL','Difficult examples'])
b+=arrow(278,195,347,195)+arrow(606,195,673,195)
b+=box(355,345,250,140,'Student · 2B',['InternVL2','Easier examples'])
b+=box(680,345,248,140,'LoRA fine-tuning',['Teacher pseudo-labels','Student supervision'])
b+=arrow(480,267,480,337)+arrow(805,267,805,337,True)+arrow(679,414,614,414,True)
b+=text(32,377,'458 test images',20,weight='bold')+text(32,414,'84.72% → 98.03%',25,'#226b5a','bold')+text(32,446,'Student accuracy',17,'#4e6574')
b+=text(32,532,'Method overview based on the team competition report',15,'#607988')
(root/'bank-method.svg').write_text(svg(b))
b=text(32,43,'MOTRIXARENA S2',15,'#44728a','bold')+text(32,80,'Three roles. Shared game state.',28,weight='bold')
b+='<rect x="40" y="112" width="880" height="340" rx="8" fill="#e5f2eb" stroke="#8bb39c" stroke-width="2"/><g fill="none" stroke="#a5c6b3" stroke-width="2"><path d="M480 112V452"/><circle cx="480" cy="282" r="70"/><path d="M40 200H145V364H40M920 200H815V364H920"/><rect x="20" y="245" width="20" height="74"/><rect x="920" y="245" width="20" height="74"/></g>'
for x,y,label in [(125,282,'Goalkeeper'),(395,355,'Support'),(610,225,'Striker')]:
 b+=f'<circle cx="{x}" cy="{y}" r="25" fill="#235e88" stroke="#fff" stroke-width="4"/>'+text(x-6,y+7,{'Goalkeeper':'G','Support':'S','Striker':'F'}[label],20,'#fff','bold')+text(x-48,y+55,label,18,weight='bold')
b+='<circle cx="705" cy="230" r="12" fill="#e19c44" stroke="#fff" stroke-width="3"/>'
b+=arrow(642,225,683,230)+arrow(425,337,551,260,True)+arrow(732,230,855,271,True)
b+=text(32,496,'Perception → role policies → ZeroMQ velocity commands → K1 gait',20)
b+=text(32,534,'Strategy illustration based on the project code; not a match recording',15,'#607988')
(root/'motrix-roles.svg').write_text(svg(b))
# Export a result figure from the existing four-suite evaluation table.
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import numpy as np
plt.rcParams.update({'font.family':'DejaVu Sans','font.size':11,'svg.fonttype':'none'})
fig,ax=plt.subplots(figsize=(8.4,4.5),layout='constrained')
x=np.arange(4);a=[98.2,98.8,96.8,92.6];b=[98.4,98.4,96.8,91.8]
p=ax.bar(x-.18,a,.34,label='Official weights',color='#235e88');q=ax.bar(x+.18,b,.34,label='Full fine-tuning',color='#5ba28b')
ax.bar_label(p,fmt='%.1f',padding=3,fontsize=10);ax.bar_label(q,fmt='%.1f',padding=3,fontsize=10)
ax.set_ylim(0,113);ax.set_yticks([0,25,50,75,100]);ax.set_ylabel('Success rate (%)');ax.set_xticks(x,['Spatial','Object','Goal','LIBERO-10']);ax.set_title('π0.5 × LIBERO',loc='left',fontweight='bold',pad=34);ax.text(0,1.055,'500 trials per suite · 2,000 trials per model',transform=ax.transAxes,color='#607988',fontsize=10)
ax.legend(loc='lower center',bbox_to_anchor=(.5,-.32),ncol=2,frameon=False)
ax.spines[['top','right']].set_visible(False);ax.set_axisbelow(True);ax.yaxis.grid(True,color='#e4ebf0');fig.savefig(root/'libero-results.svg');plt.close(fig)
