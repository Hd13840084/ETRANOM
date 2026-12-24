/* v959 fallback if core helpers are absent (tests/partial load) */
if(typeof canonicalPlots959!=='function'){
  var canonicalPlots959=function(d){var out=[];
    for(var q=0;q<5;q++){var c1=(d*3+q*7)%10;
      out.push(q*20+c1+1,q*20+10+(c1+5)%10+1)}return out};
  var activePlots959=function(d){return canonicalPlots959(d)};
  var emptyPlots959=function(d){return canonicalPlots959(d)
    .filter(function(p){return !(typeof outsidePlots!=='undefined'&&
      outsidePlots.some(function(v){
        return v.district===d&&v.plot===p}))})};
  var quarterPlots959=function(d,q){return canonicalPlots959(d)
    .filter(function(p){return p>(q-1)*20&&p<=q*20})};
  var emptyQuarterPlots959=function(d,q){
    return emptyPlots959(d).filter(function(p){
      return p>(q-1)*20&&p<=q*20})};
}
/* v958 connected distinct districts: seam identity props
   whose footprint fell in water (sea-shore lantern) were
   draw-dropped by v951 while collision stayed -- an invisible
   wall at the district connection. They now shift toward the
   seam centre until dry; crossing centre stays open.
   v956 connected distinct districts: every seam crossing
   now names both districts it joins (nearest crossing only,
   no label crowd), and the north-south connector crossing
   names the upper/lower district, so connected districts
   read as distinct settlements meeting, not one grid.
   v955 connected distinct districts: east-west residential
   streets met at vertical seams with no identity transition,
   so neighbouring districts read as one repeated grid, unlike
   the three settlements. Every internal seam street crossing
   now has facing identity pairs from both districts (centre
   open, footprint collision only), and near911 is grouped by
   district so the richer seam never scans every prop per probe.
   v954 root fix: v953 border-crossing props referenced
   top/r outside their scope, so this whole identity layer
   threw while loading and no district entrance, identity
   avenue or border pair ever appeared. The district rect and
   row are now derived inside props911 itself.
   v911 outside-city redesign: the 10 housing districts are
   categorized, named places with a physical entrance and their
   own identity/content, exactly like the 10 danger regions are
   categorized by identity -- not one dark empty plot grid.
   Every district gets an entrance arch on its main lane (stone
   posts, fence wings, lanterns, identity flowers, banner label),
   a themed avenue of separate depth entities into the district,
   and an entrance panel (existing interact button, no extra
   HUD/menu button) listing category, entrance, landmark, common,
   garden, warden, occupancy, nearest empty plot and directions.
   Centre of every entrance and lane stays open; only drawn post/
   prop footprints are solid. No new state, no new SQL, rich-city
   v291 NOT applied, Eron resources untouched. */
(function(){
  const ID911=[
    ['🌲','طبیعت و آب','دروازه دریاچه','اسکله دریاچه','قایق و عرشه','باغ ساحلی','#57c46a',['oak','flower','stone','grass']],
    ['🌸','باغ و شکوفه','دروازه شکوفه','باغ شکوفه و آبشار','پل و برکه','گل و زنبور','#ff9ecb',['flower','oak','grass','stone']],
    ['⛏️','سنگ و آهن','دروازه معدن','معدن آهن سرد','واگن و ریل','سنگ و چراغ','#ffb35c',['stone','log','stump','lantern']],
    ['🗿','تاریخ و راز','دروازه خرابه','خرابه و غار','ستون کهن','مشعل و سنگ','#c9a8ff',['stone','stump','lantern','bush']],
    ['🌾','کشاورزی و دشت','دروازه مزرعه','انبار مزرعه','ردیف کشت','گل آفتابگردان','#ffd75e',['flower','grass','fence','log']],
    ['⛵','دریا و تجارت','دروازه بندر','بندر و قایق‌ها','اسکله و بار','فانوس ساحل','#6fd3ff',['stone','barrel','lantern','grass']],
    ['🌉','رود و آسیاب','دروازه آسیاب','آسیاب رود و پل رود','پل چوبی','بید و نی','#7fe0c3',['oak','grass','log','flower']],
    ['🗼','نگهبانی و چشم‌انداز','دروازه برج','برج دیده‌بانی','دیوار نگهبان','چراغ راه','#ffe9a8',['stone','lantern','pine','fence']],
    ['🔮','بلور و نور','دروازه بلور','بلورهای آسمانی','باغ نورانی','گل شب‌تاب','#9fe8ff',['flower','stone','grass','lantern']],
    ['👑','اشرافی و تاج','دروازه تاج','تاج خاکستر','میدان تاج','باغ سلطنتی','#ffd75e',['lantern','flower','stone','bench']]
  ];
  const SOLID911={oak:24,pine:22,stone:30,log:34,stump:28,bush:18,
    fence:26,lantern:16,bench:28,barrel:24,flower:0,grass:0};
  const SIZE911={oak:190,pine:185,stone:104,log:118,stump:92,bush:92,
    fence:118,lantern:106,bench:96,barrel:64,flower:88,grass:80};
  function entrance911(d){
    const r=districtRect(d),top=d<=5;
    return{x:r.x+2030,y:top?r.y+r.h-260:r.y+260,dir:top?-1:1};
  }
  function props911(d){
    const r=districtRect(d),top=d<=5;
    const e=entrance911(d),id=ID911[d-1],out=[];
    /* entrance arch: posts + fence wings + lanterns + flowers,
       centre of the lane completely open */
    for(const s of[-1,1]){
      out.push({type:'stone',x:e.x+s*150,y:e.y,size:118,seed:d*101+s,r:32});
      out.push({type:'fence',x:e.x+s*238,y:e.y+10,size:118,seed:d*103+s,r:26});
      out.push({type:'lantern',x:e.x+s*104,y:e.y+34,size:106,seed:d*107+s,r:16});
      out.push({type:'flower',x:e.x+s*196,y:e.y+52,size:88,seed:d*109+s,r:0});
    }
    /* themed avenue into the district, sparse pairs flanking lane */
    for(let i=1;i<=4;i++){
      const y=e.y+e.dir*i*440;
      for(const s of[-1,1]){
        const type=id[7][(i+(s>0?1:0))%4];
        out.push({type,x:e.x+s*178,y,size:SIZE911[type],
          seed:d*211+i*17+s,r:SOLID911[type]||0});
      }
    }
    /* v953 districts connected: identity pair flanks the
       connector avenue where it crosses the horizontal
       district border, centre of the crossing stays open */
    const borderY=top?r.y+r.h:r.y,dirIn=top?-1:1;
    for(const s of[-1,1]){
      const type=id[7][s>0?1:3];
      out.push({type,x:e.x+s*178,y:borderY+dirIn*190,
        size:SIZE911[type],seed:d*307+s,r:SOLID911[type]||0});
      out.push({type:'lantern',x:e.x+s*104,
        y:borderY+dirIn*120,size:106,seed:d*311+s,r:16});
    }
    return out;
  }
  const ALL911=[];
  for(let d=1;d<=10;d++)for(const p of props911(d))ALL911.push({...p,d});
  /* v955 facing identity pairs where residential streets cross
     a vertical district seam: left district identity on its
     verge, right district identity on its verge, street centre
     completely open, only drawn footprints solid. */
  const SEAM911=[],CROSSINGS956=[];
  const seamStreets911=[260,2020,3780,5540,7300,9060];
  for(let row=0;row<2;row++)for(let col=0;col<4;col++){
    const dl=row*5+col+1,dr=dl+1,seamX=(col+1)*(OUT_W/5);
    seamStreets911.forEach((ly,i)=>{
      const y=row*(OUT_H/2)+ly;
      CROSSINGS956.push({x:seamX,y,left:dl,right:dr,
        vertical:true});
      const py=y+(i%2?108:-108);
      for(const [d,side] of [[dl,-1],[dr,1]]){
        const type=ID911[d-1][7][(i+(side>0?1:0))%4];
        const dry958=(off)=>{
          for(const o958 of[off,off+32,off-32,off+64,
                            off-64,off+96,off+128])
            if(o958>=64&&!(typeof outInWater==='function'&&
               outInWater(seamX+side*o958,py)))
              return seamX+side*o958;
          return seamX+side*off;
        };
        SEAM911.push({type,x:dry958(178),y:py,
          size:SIZE911[type],seed:d*401+i*19+side,
          r:SOLID911[type]||0,d,seam:true});
        SEAM911.push({type:'lantern',x:dry958(104),y:py,
          size:106,seed:d*409+i*23+side,r:16,d,seam:true});
      }
    });
  }
  for(let col=0;col<5;col++)
    CROSSINGS956.push({x:col*(OUT_W/5)+2030,y:OUT_H/2,
      left:col+1,right:col+6,vertical:false});
  for(const p of SEAM911)ALL911.push(p);
  const byDistrict911=Array.from({length:11},()=>[]);
  for(const p of ALL911)byDistrict911[p.d].push(p);
  const near911=(px,py,rad)=>{
    const out=[];
    for(let d=1;d<=10;d++){
      const r=districtRect(d);
      if(px<r.x-rad||px>r.x+r.w+rad||
         py<r.y-rad||py>r.y+r.h+rad)continue;
      for(const p of byDistrict911[d])
        if(Math.abs(p.x-px)<rad&&Math.abs(p.y-py)<rad)out.push(p);
    }
    return out;
  };
  function drawEntrance911(d){
    const e=entrance911(d),id=ID911[d-1];
    if(dist(hero.x,hero.y,e.x,e.y)<1250)
      label(e.x,e.y-190,id[0]+' منطقه خانه '+fa(d)+' — '+
        DISTRICTS[d-1][0]+' — '+id[1]+' — '+id[2],id[6],23,true);
  }
  function compass911(tx,ty){
    const dx=tx-hero.x,dy=ty-hero.y;
    if(Math.abs(dx)<90&&Math.abs(dy)<90)return'همین‌جا';
    const ns=dy<-90?'شمال':dy>90?'جنوب':'';
    const ew=dx<-90?'غرب':dx>90?'شرق':'';
    return(ns&&ew?ns+'‌'+ew:ns||ew)+' — '+
      fa(Math.round(Math.hypot(dx,dy)))+' گام';
  }
  function panel911(d){
    const id=ID911[d-1],r=districtRect(d);
    const occupied=outsidePlots.filter(v=>v.district===d);
    const houses=occupied.filter(v=>v.house_type>0).length;
    let nearest=null,nd=1e18;
    for(const p of emptyPlots959(d)){ /* v959 */
      if(occupied.some(v=>v.plot===p))continue;
      const q=plotPos(d,p),dd=dist(hero.x,hero.y,q.x,q.y);
      if(dd<nd){nd=dd;nearest=p}
    }
    const m=myPlot();
    let h='<h2>'+id[0]+' منطقه خانه '+fa(d)+' — '+
      DISTRICTS[d-1][0]+'</h2><div class="sub">دسته‌بندی: <b>'+
      id[1]+'</b> — ورودی: <b>'+id[2]+'</b>؛ ۱۰ زمین فعال، مثل '+
      'مناطق خطر هر منطقه هویت و محتوای خودش را دارد.</div>';
    const q912=typeof window!=='undefined'&&
      window.__outsideDistrictQuarters912?
      window.__outsideDistrictQuarters912.names[d-1]:null;
    h+=IT+'محتوای این منطقه:<br>۱. '+id[2]+' و خیابان هویت منطقه'+
      '<br>۲. نشانه: <b>'+id[3]+'</b><br>۳. '+id[4]+
      '<br>۴. '+id[5]+'<br>۵. میدان محله، باغ فصلی، نگهبان منطقه و '+
      '۱۰ زمین فعال خانه'+(q912?'<br><b>۵ محله مثل ۵ محدوده '+
      'مناطق خطر:</b> '+q912.map((n,i)=>fa(i+1)+'. '+n+
      ' (۲ زمین فعال: '+canonicalPlots959(d).filter(p=>p>i*20&&p<=(i+1)*20).map(p=>fa(p)).join(' و ')+')').join(' — '):'')+
      '</div>';
    h+=IT+'قطعه گرفته‌شده: <b>'+fa(occupied.length)+' از '+fa(activePlots959(d).length)+'</b>'+
      ' — خانه ساخته‌شده: <b>'+fa(houses)+'</b> — خالی: <b>'+
      fa(emptyPlots959(d).length)+'</b>'+
      (nearest?'<br>نزدیک‌ترین قطعه خالی: <b>قطعه '+fa(nearest)+
        '</b> ('+compass911(plotPos(d,nearest).x,
        plotPos(d,nearest).y)+')':'')+
      (m?'<br>قطعه تو: <b>'+DISTRICTS[m.district-1][0]+
        ' — قطعه '+fa(m.plot)+'</b>':'<br>هنوز قطعه‌ای نداری؛ '+
        'هر بازیکن فقط یک قطعه در هر ۱۰ منطقه می‌گیرد.')+'</div>';
    h+=IT+'روند خانه: قطعه را بخر، پیش <b>دارا نجار و مهرا '+
      'معمار</b> شرق دروازه برگشت برو، یکی از ۲۰ ساختمان را '+
      'انتخاب کن، مواد هر پنج مرحله را جدا به قطعه‌ات ببر و '+
      'همان‌جا بساز.<br>میدان مرکزی و بازارچه: '+
      compass911(OUT_W/2,OUT_H/2)+'؛ کارگاه: '+
      compass911(OUT_W/2+820,OUT_H-1080)+'؛ دروازه برگشت: '+
      compass911(OUT_W/2,OUT_H-420)+'.</div>';
    openPanel(h+closeBtn);
  }
  const prevDepth911=typeof window!=='undefined'?
    window.__depthExtra852:null;
  if(typeof window!=='undefined')window.__depthExtra852=function(){
    const out=prevDepth911?prevDepth911():[];
    if(scene==='outside'&&typeof drawEnvSpriteAt==='function'){
      for(const p of near911(hero.x,hero.y,1500))
        out.push({y:p.y,x:p.x,piece:true,
          f:()=>drawEnvSpriteAt(p.type,p.x,p.y,p.size,p.seed)});
      for(let d=1;d<=10;d++){
        const e=entrance911(d);
        if(Math.abs(hero.x-e.x)<980&&Math.abs(hero.y-e.y)<980)
          out.push({y:e.y+60,x:e.x,piece:true,f:()=>drawEntrance911(d)});
      }
      /* v956 nearest district crossing names both sides */
      let cross956=null,cd956=980;
      for(const c of CROSSINGS956){
        const dd=dist(hero.x,hero.y,c.x,c.y);
        if(dd<cd956){cd956=dd;cross956=c}
      }
      if(cross956)out.push({y:cross956.y+64,x:cross956.x,
        piece:true,f:()=>{
          const a=ID911[cross956.left-1],
            b=ID911[cross956.right-1];
          label(cross956.x,cross956.y-176,
            a[0]+' '+DISTRICTS[cross956.left-1][0]+
            ' ⇄ '+b[0]+' '+DISTRICTS[cross956.right-1][0],
            '#ffe9a8',23,true);
        }});
    }
    return out;
  };
  const prevSolid911=solidAt;
  solidAt=function(px,py){
    if(scene==='outside')
      for(const p of near911(px,py,90))
        if(p.r>0&&dist(px,py,p.x,p.y)<p.r)return true;
    return prevSolid911(px,py);
  };
  const prevNear911=findNear,prevInteract911=interact;
  findNear=function(){
    const prev=prevNear911();
    if(scene!=='outside'||entranceAnim)return prev;
    if(prev&&prev.type!=='plot')return prev;
    let best=null,bd=1e18;
    for(let d=1;d<=10;d++){
      const e=entrance911(d),dd=dist(hero.x,hero.y,e.x,e.y);
      if(dd<bd){bd=dd;best=d}
    }
    if(bd>=260)return prev;
    if(prev&&prev.type==='plot'&&
       dist(hero.x,hero.y,prev.x,prev.y)<200)return prev;
    const e=entrance911(best);
    return{type:'outsideEntrance911',district:best,x:e.x,y:e.y,
      label:'✋ '+ID911[best-1][2]+' — '+DISTRICTS[best-1][0]};
  };
  interact=function(){
    near=findNear();
    if(near&&near.type==='outsideEntrance911'){
      hero.actionT=.45;panel911(near.district);return;
    }
    return prevInteract911();
  };
  if(typeof window!=='undefined')window.__outsideDistricts911={
    districts:10,categorized:true,physicalEntrances:10,
    identityAvenues:10,entrancePanel:true,contentPerDistrict:5,
    brightNatural:true,depthEntities:true,footprintCollision:true,
    laneCentreOpen:true,borderCrossingIdentity:true,
    identityLayerLoads:true,borderCentreOpen:true,
    verticalBorderIdentity:true,seamCrossings:48,
    seamIdentityProps:SEAM911.length,groupedNear:true,
    crossingLabels956:true,crossings956:CROSSINGS956,
    seamPropsDry958:true,
    districtsConnected:true,extraButton:false,newSql:false,
    richCityV291Applied:false,identity:ID911,entrance:entrance911,
    props:props911,seamProps:SEAM911,panel:panel911};
})();
