/* v891 outside-city completion: the carpenter and architect are real
   people beside a real workshop east of the return gate. Buying a plot
   no longer opens the plan list at the plot: Eron's order is buy plot,
   walk to carpenter/architect, choose one of 20 houses, carry each
   stage's own materials back to the plot and build five stages there.
   Workshop is the actual Rootwood carpentry plate piece, depth-sorted
   with front-band collision and an open entrance. No extra button/SQL. */
(function(){
  const WX=OUT_W/2+820,WY=OUT_H-1080,WW=620,WH=586;
  const img=loadPlate(new Image(),'assets/settlements/rootwood.webp','high');
  const people=[
    {id:'outside-carpenter',name:'کارگاه نجار و معمار بیرون شهر',
     npc:'دارا — نجار بیرون شهر',icon:'🪚',x:WX-175,y:WY+105,
     desc:'نقشه هر ۲۰ ساختمان پیش من انتخاب می‌شود؛ مواد هر مرحله را خودت به قطعه‌ات می‌بری.'},
    {id:'outside-architect',name:'کارگاه نجار و معمار بیرون شهر',
     npc:'مهرا — معمار بیرون شهر',icon:'📐',x:WX+175,y:WY+105,
     desc:'پنج مرحله ساخت و مواد جدا و دقیق هر مرحله را اینجا بررسی می‌کنم.'}
  ];
  for(const p of people){
    if(npcs.some(n=>n.b.id===p.id))continue;
    npcs.push({b:{id:p.id,name:p.name,npc:p.npc,icon:p.icon,
      acc:'#ffd75e',infoOnly:true,desc:p.desc},scene:'outside',
      x:p.x,y:p.y,home:p.x,homeY:p.y,t:p.x/1000,phase:1,
      px:p.x,py:p.y,dir:p.x<WX?1:-1,seed:hash(p.x,p.y),
      tempo:.94,range:28});
  }
  const nearWorkshop891=()=>scene==='outside'&&
    dist(hero.x,hero.y,WX,WY+105)<430;
  function directions891(){
    const m=myPlot();
    openPanel('<h2>🪚 کارگاه نجار و معمار بیرون شهر</h2>'+
      '<div class="sub">کارگاه شرق دروازه برگشت به شهر خاکستر است؛ روبه‌روی برج تغییر شغل. دارا نجار و مهرا معمار کنار کارگاه‌اند.</div>'+
      IT+(m?'قطعه تو: <b>'+DISTRICTS[m.district-1][0]+' — قطعه '+plotFa959(m.district,m.plot)+
        '</b>. برای انتخاب یکی از ۲۰ ساختمان پیش دارا برو؛ بعد مواد هر مرحله را به همین قطعه ببر و همان‌جا تحویل بده.':
        'هنوز قطعه‌ای نداری. اول در یکی از ۱۰ منطقه مسکن، روی یکی از ۱۰ زمین فعال هر منطقه قطعه بخر؛ بعد پیش دارا و مهرا بیا.')+
      '</div>'+closeBtn);
  }
  function architect891(){
    const m=myPlot(),b=m&&typeof houseBuildState253==='function'?
      houseBuildState253():null;
    let h='<h2>📐 مهرا — معمار بیرون شهر</h2>'+
      '<div class="sub">ساخت هر خانه پنج مرحله دارد و مواد هر مرحله جداست: پی و زمین، اسکلت و ستون‌ها، دیوارها و پنجره‌ها، سقف و ورودی، نما و حیاط و تزئین. تحویل مواد و ساخت مرحله فقط روی قطعه خودت انجام می‌شود.</div>';
    if(!m)h+=IT+'هنوز قطعه‌ای نداری؛ اول در یکی از ۱۰ منطقه مسکن قطعه بخر، بعد دارا نقشه را ثبت می‌کند و من مرحله‌ها را بررسی می‌کنم.</div>';
    else if(!b||!b.type||b.complete)h+=IT+'قطعه تو <b>'+
      DISTRICTS[m.district-1][0]+' — قطعه '+plotFa959(m.district,m.plot)+
      '</b> است. نقشه فعالی نداری؛ کنار همین کارگاه پیش دارا یکی از ۲۰ ساختمان را انتخاب کن.</div>';
    else{
      h+=IT+'ساخت <b>'+HOUSE_TYPES[b.type-1]+'</b> در '+
        DISTRICTS[m.district-1][0]+' — قطعه '+plotFa959(m.district,m.plot)+
        '؛ مرحله ساخته‌شده '+fa(b.stage)+' از ۵.</div>';
      for(let stage=1;stage<=5;stage++){
        const state=stage<=b.stage?'ساخته‌شده':
          stage===b.stage+1?'مرحله فعلی':'مرحله بعد';
        h+=IT+'<b>مرحله '+fa(stage)+' — '+houseStageName253(stage)+
          '</b> ('+state+')<br>'+houseMatsText253(b.type,stage)+'</div>';
      }
      h+='<div class="sub">مواد مرحله فعلی را به قطعه‌ات ببر و همان‌جا تحویل بده؛ تحویل تدریجی ذخیره می‌شود.</div>';
    }
    openPanel(h+closeBtn);
  }
  function carpenter891(){
    const m=myPlot(),b=m&&typeof houseBuildState253==='function'?
      houseBuildState253():null;
    if(!m)return directions891();
    if(b&&!b.complete&&b.type){
      openPanel('<h2>🪚 دارا — نجار بیرون شهر</h2>'+
        '<div class="sub">نقشه <b>'+HOUSE_TYPES[b.type-1]+
        '</b> ثبت شده و مرحله '+fa(b.stage)+' از ۵ ساخته شده است. مواد مرحله '+
        fa(b.stage+1)+' را به قطعه‌ات در '+DISTRICTS[m.district-1][0]+
        ' — قطعه '+plotFa959(m.district,m.plot)+' ببر و همان‌جا تحویل بده.</div>'+
        IT+'<b>'+houseStageName253(b.stage+1)+'</b><br>'+
        houseMatsText253(b.type,b.stage+1)+'</div>'+closeBtn);
      return;
    }
    prevShowCarpenter891(m.district,m.plot);
  }
  const prevNpcPanel891=npcPanel;
  npcPanel=function(b){
    if(b&&b.id==='outside-carpenter')return carpenter891();
    if(b&&b.id==='outside-architect')return architect891();
    return prevNpcPanel891(b);
  };
  const prevShowCarpenter891=showCarpenter;
  showCarpenter=function(d,p){
    if(!nearWorkshop891())return directions891();
    return prevShowCarpenter891(d,p);
  };
  function drawWorkshop891(){
    if(!plateReady(img))return;
    x.save();
    x.fillStyle='rgba(0,0,0,.32)';x.beginPath();
    x.ellipse(WX,WY+14,WW*.42,34,0,0,7);x.fill();
    x.beginPath();
    x.moveTo(WX-WW/2+72,WY-WH);x.lineTo(WX+WW/2-72,WY-WH);
    x.lineTo(WX+WW/2,WY-WH+92);x.lineTo(WX+WW/2,WY-24);
    x.lineTo(WX+WW/2-36,WY);x.lineTo(WX-WW/2+36,WY);
    x.lineTo(WX-WW/2,WY-24);x.lineTo(WX-WW/2,WY-WH+92);
    x.closePath();x.clip();
    if(hero.y<WY-40&&Math.abs(hero.x-WX)<WW/2)x.globalAlpha=.72;
    x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high' /* v939 sharp like city */;
    /* actual Rootwood carpentry building piece */
    x.drawImage(img,185,605,360,340,WX-WW/2,WY-WH,WW,WH);
    x.restore();
  }
  const prevExtra891=window.__depthExtra852;
  window.__depthExtra852=function(){
    const out=prevExtra891?prevExtra891():[];
    if(scene==='outside'&&Math.abs(hero.x-WX)<1900&&
       Math.abs(hero.y-WY)<1900)
      out.push({y:WY,x:WX,piece:true,f:drawWorkshop891});
    return out;
  };
  const prevDraw891=drawOutside;
  drawOutside=function(cam){
    prevDraw891(cam);
    /* v973 clean reset draws workshop ring + label once, depth-sorted */
    if(window.__outsideResetDraw973)return;
    if(scene!=='outside'||Math.abs(hero.x-WX)>1900||
       Math.abs(hero.y-WY)>1900)return;
    x.save();x.strokeStyle='rgba(255,215,94,.92)';x.lineWidth=5;
    x.beginPath();x.ellipse(WX,WY+34,82,22,0,0,7);x.stroke();x.restore();
    label(WX,WY-WH-30,'🪚 کارگاه نجار و معمار بیرون شهر','#ffd75e',29,true);
  };
  const prevNear891=findNear,prevInteract891=interact,
    prevSolid891=solidAt;
  findNear=function(){
    if(scene==='outside'){
      for(const n of placeNpcs())
        if((n.b.id==='outside-carpenter'||
            n.b.id==='outside-architect')&&
           dist(hero.x,hero.y,n.x,n.y)<220)
          return{type:'npc',b:n.b,x:n.x,y:n.y,
            label:'✋ صحبت با '+n.b.npc};
      if(dist(hero.x,hero.y,WX,WY+34)<250)
        return{type:'outsideWorkshop891',x:WX,y:WY+34,
          label:'🪚 کارگاه نجار و معمار بیرون شهر'};
    }
    return prevNear891();
  };
  interact=function(){
    near=findNear();
    if(near&&near.type==='outsideWorkshop891'){
      hero.actionT=.45;carpenter891();return;
    }
    return prevInteract891();
  };
  solidAt=function(px,py){
    if(scene==='outside'){
      const inBody=Math.abs(px-WX)<272&&py>WY-104&&py<WY+12;
      const inDoor=Math.abs(px-WX)<54&&py>WY-78;
      if(inBody&&!inDoor)return true;
    }
    return prevSolid891(px,py);
  };
  window.__outsideWorkshop891={physical:true,realRootwoodPiece:true,
    carpenter:true,architect:true,eastOfReturnGate:true,
    planOnlyAtWorkshop:true,materialsDeliveredAtPlot:true,
    fiveStages:true,twentyHouses:true,depthEntity:true,
    frontCollision:true,entranceOpen:true,extraButton:false,
    newSql:false,richCityV291Applied:false};
})();
