#!/usr/bin/env python3
"""Cut magenta-background sprite sheets into separate transparent PNG entities
using explicit per-entity boxes (fractions of sheet size), magenta keying and
despill. Each output is one complete entity, never a backdrop plate."""
import sys, os
import numpy as np
from PIL import Image

# name -> (x0,y0,x1,y1) fractions
BOXES = {
 "buildings": {
  "smith":(.03,.02,.28,.32),"inn":(.30,.01,.50,.34),"alchemy":(.54,.02,.69,.32),
  "guild":(.70,.01,.94,.33),"clinic":(.09,.33,.28,.65),"enchanter":(.31,.30,.44,.68),
  "fire_temple":(.50,.33,.70,.65),"guardhouse":(.71,.35,.87,.61),
  "market":(.10,.66,.36,.99),"arena":(.39,.63,.59,.99),"stable":(.60,.63,.89,1.0)},
 "npcs": {
  "bram":(.16,.00,.30,.35),"ella":(.36,.00,.47,.35),"liora":(.53,.00,.64,.35),
  "toren":(.70,.00,.85,.35),"nara":(.14,.33,.30,.68),"amon":(.33,.31,.47,.68),
  "sena":(.53,.34,.65,.68),"arden":(.71,.32,.84,.68),
  "ren":(.25,.66,.37,1.0),"arena_master":(.43,.65,.56,1.0),"mira":(.63,.67,.73,1.0)},
 "detail": {
  "grass":(.02,.04,.28,.30),"pebbles":(.37,.06,.56,.27),"cobble":(.63,.03,.98,.32),
  "bush":(.03,.32,.27,.62),"flowers":(.34,.32,.62,.64),"fence":(.67,.35,.94,.64),
  "gate":(.03,.59,.28,1.0),"cart":(.35,.64,.60,1.0),"bridge":(.66,.66,.98,.94)},
 "props": {
  "hero":(.13,.02,.31,.38),"fountain":(.36,.00,.57,.46),"tree":(.62,.01,.87,.39),
  "lamp":(.14,.39,.20,.75),"crate":(.28,.46,.41,.69),"barrel":(.49,.46,.59,.67),
  "stall":(.66,.39,.85,.71),"brazier":(.19,.69,.35,1.0),"bench":(.42,.72,.62,.97),
  "sign":(.66,.72,.79,1.0)},
}

def cut(path, kind, outdir):
    im = Image.open(path).convert("RGB")
    W,H = im.size
    for name,(fx0,fy0,fx1,fy1) in BOXES[kind].items():
        box=(int(fx0*W),int(fy0*H),int(fx1*W),int(fy1*H))
        crop=np.asarray(im.crop(box)).astype(np.int16)
        r,g,b=crop[:,:,0],crop[:,:,1],crop[:,:,2]
        magenta=(r>140)&(b>140)&(g<120)&(np.abs(r-b)<100)
        alpha=np.where(magenta,0,255).astype(np.uint8)
        out=crop.copy()
        spill=(out[:,:,0]>110)&(out[:,:,2]>110)&(out[:,:,1]<out[:,:,0]-35)
        out[spill,0]=out[spill,1]+35; out[spill,2]=out[spill,1]+35
        # erode alpha by one pixel to kill the magenta fringe
        a2=alpha.copy()
        a2[1:,:]=np.minimum(a2[1:,:],alpha[:-1,:]); a2[:-1,:]=np.minimum(a2[:-1,:],alpha[1:,:])
        a2[:,1:]=np.minimum(a2[:,1:],alpha[:,:-1]); a2[:,:-1]=np.minimum(a2[:,:-1],alpha[:,1:])
        rgba=np.dstack([np.clip(out,0,255).astype(np.uint8),a2])
        # trim transparent border
        ys,xs=np.where(alpha>0)
        rgba=rgba[ys.min():ys.max()+1, xs.min():xs.max()+1]
        Image.fromarray(rgba,"RGBA").save(os.path.join(outdir,name+".png"))
        print(name, rgba.shape[1],"x",rgba.shape[0])

if __name__=="__main__":
    outdir=sys.argv[1]; os.makedirs(outdir,exist_ok=True)
    for path,kind in zip(sys.argv[2::2],sys.argv[3::2]):
        cut(path,kind,outdir)
