#!/bin/bash
# usage: tools/qa.sh /path/ tag [width height step scale cols]
P=$1; T=$2; W=${3:-1440}; H=${4:-900}; S=${5:-900}; SC=${6:-0.3}; C=${7:-3}
rm -f /tmp/qa/$T-*.png
python3 tools/snap.py $P $W $H $S $SC /tmp/qa/$T >/tmp/qa/$T.log 2>&1; cat /tmp/qa/$T.log
python3 - "$T" "$C" <<'PY'
import glob,sys
from PIL import Image
t,c=sys.argv[1],int(sys.argv[2])
fs=sorted(glob.glob(f'/tmp/qa/{t}-*.png'))
ims=[Image.open(f) for f in fs]; w,h=ims[0].size; per=c*2
for i in range(0,len(ims),per):
    part=ims[i:i+per]; rows=(len(part)+c-1)//c
    sh=Image.new('RGB',(w*c+4*(c-1),h*rows+4*(rows-1)),'white')
    for j,im in enumerate(part): sh.paste(im,((j%c)*(w+4),(j//c)*(h+4)))
    sh.save(f'/tmp/qa/S-{t}{i//per}.png')
print(len(ims),'shots')
PY
