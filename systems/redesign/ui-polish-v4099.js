// ETRANOM V4099-V4107 professional UI polish: one sheet at a time, close buttons, safe areas.
export const UI_SECTIONS=['🏙 شهر','⚔ نبرد','🧭 سفر','👥 انجمن و اجتماعی','💰 اقتصاد و حرفه‌ها','📈 پیشرفت'];
export function sheetLayout(viewportWidth,viewportHeight){
  return {width:Math.min(viewportWidth*0.92,430),maxHeight:Math.max(240,viewportHeight-150),top:70,zIndex:1250};
}
export function auditUiPolishV4099(){
  const phone=sheetLayout(390,800),desktop=sheetLayout(1280,900);
  return {ok:UI_SECTIONS.length===6&&phone.width<390&&phone.maxHeight===650&&desktop.width===430,
    sections:UI_SECTIONS.length,phoneWidth:Math.round(phone.width),desktopWidth:desktop.width};
}
