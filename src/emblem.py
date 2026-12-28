"""Small-scale stamp of the six folds. Cubic contours stay clear at favicon scale."""
from composition import colors
from math import sin,cos,pi
def xy(t,v):
    t*=pi
    v-=.5
    r=84+90*sin(t)-v*100*cos(1.64*t)
    a=t*1.99/pi-1.1+v*(.85*sin(t*2+.84)+.52)
    return f'{r*cos(a):.1f} {r*sin(a):.1f}'
edge='M'+'L'.join(xy(j/29,v) for v in (.025,.97) for j in (range(30) if v<.5 else reversed(range(30))))+'Z'
out='<svg xmlns="http://www.w3.org/2000/svg" viewBox="-238 -238 476 476"><defs><path id="flynn-lobe" d="'+edge+'"/></defs>'
for i,c in enumerate(colors):
    out+=f'<use href="#flynn-lobe" fill="{c}" stroke="{c}" stroke-width="9" opacity=".9" stroke-linejoin="round" transform="rotate({i*60-90})"/>'
stamp=out+'</svg>\n'
