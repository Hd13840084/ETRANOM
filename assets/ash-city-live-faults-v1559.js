/* v1559 live Ash City faults fixed inside the same game/account.
   Hero cannot climb the gate arch or city wall (outside the wall
   polygon is solid except the gate lanes), contact shadow under
   the feet, joystick knob exactly centred idle/released, right
   button state labels short and uncut. */
(function(){
  /* --- exact wall/gate collision --- */
  const prevSolid=solidAt;
  function inWall(px,py){
    let inside=false;
    for(let i=0,j=WALL_POLY.length-1;i<WALL_POLY.length;j=i++){
      const xi=WALL_POLY[i][0],yi=WALL_POLY[i][1];
      const xj=WALL_POLY[j][0],yj=WALL_POLY[j][1];
      if((yi>py)!==(yj>py)&&px<(xj-xi)*(py-yi)/(yj-yi)+xi)inside=!inside;
    }
    return inside;
  }
  solidAt=function(px,py){
    if(scene==='city'&&!inWall(px,py)){
      for(const g of GATES)if(dist(px,py,g.x,g.y)<78)return prevSolid(px,py);
      return true;
    }
    return prevSolid(px,py);
  };
  /* --- contact shadow exactly under the hero feet --- */
  const prevDrawCity=drawCity;
  drawCity=function(cam){
    prevDrawCity(cam);
    if(scene==='city'&&typeof hero!=='undefined'){
      x.save();
      x.fillStyle='rgba(10,8,4,.48)';
      x.beginPath();x.ellipse(hero.x,hero.y+3,36,10,0,0,7);x.fill();
      x.fillStyle='rgba(10,8,4,.30)';
      x.beginPath();x.ellipse(hero.x,hero.y+3,50,14,0,0,7);x.fill();
      x.restore();
    }
  };
  /* --- joystick knob exactly centred idle and after release --- */
  const style=document.createElement('style');
  style.textContent=
    '#joyKnob{left:50%;top:50%;transform:translate(-50%,-50%)}'+
    'body #rtSkills .rtSkill .btnState1527{bottom:16%!important;'+
    'font-size:10px!important;line-height:14px!important;'+
    'padding:0 5px!important;max-width:94%!important}';
  document.head.appendChild(style);
  function centreKnob(){
    const kb=document.getElementById('joyKnob');
    if(kb){kb.style.left='50%';kb.style.top='50%';
      kb.style.transform='translate(-50%,-50%)';}
  }
  centreKnob();
  addEventListener('pointerup',()=>setTimeout(centreKnob,0),true);
  addEventListener('pointercancel',()=>setTimeout(centreKnob,0),true);
  addEventListener('blur',centreKnob);
  /* --- right button labels: short, never cut or overlapping --- */
  function shortenLabels(){
    document.querySelectorAll('#rtSkills .btnState1527').forEach(el=>{
      if(el.textContent==='خودکار روشن')el.textContent='روشن';
      else if(el.textContent==='خودکار خاموش')el.textContent='خاموش';
    });
  }
  shortenLabels();
  setInterval(shortenLabels,4000);
  window.__ashCityLiveFaults1559={wallCollision:true,gateLanes:true,
    contactShadow:true,knobCentred:true,buttonLabelsShort:true};
})();
