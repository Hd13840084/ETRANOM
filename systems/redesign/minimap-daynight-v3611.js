export function dayNightTintV3611(hour){const night=hour<6||hour>=19;return{night,tint:night?'rgba(10,8,40,.28)':'rgba(255,190,90,.07)'};}
export function minimapPointV3611(x,y,w=104,h=78){return{x:Math.max(0,Math.min(1,x))*w,y:16+Math.max(0,Math.min(1,y))*(h-20)};}
export function auditMinimapV3611(){const a=dayNightTintV3611(23),b=dayNightTintV3611(12),p=minimapPointV3611(.5,.58);return{ok:a.night&&!b.night&&p.x===52&&p.y>40};}
