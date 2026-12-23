/* v234 market/pact diagnostic: one tap checks server RPCs and tables and
   reports exact state, so live buy/pact testing is not blind. */
async function mktDiag(){
  if(!supabase||!currentUser)return toast('برای عیب‌یابی بازار باید آنلاین و وارد حساب باشی.');
  const tok486={kind:panelKind486,seq:panelSeq486,user:currentUser.id}; /* v493 diagnostic reply identity */
  const lines=[];
  try{const{data,error}=await supabase.from('market_listings')
    .select('id,status').eq('status','active').limit(50);
    lines.push(error?'❌ آگهی‌ها: '+mktErr(error):'✅ آگهی فعال: '+fa((data||[]).length));
  }catch(e){lines.push('❌ آگهی‌ها: '+mktErr(e))}
  try{const{data,error}=await supabase.rpc('etranom_v203_my_trades');
    lines.push(error?'❌ پیمان‌ها: '+mktErr(error):'✅ پیمان‌ها روی سرور پاسخ دادند');
  }catch(e){lines.push('❌ پیمان‌ها: '+mktErr(e))}
  try{const{error}=await supabase.from('etranom_auction_listings')
    .select('id').limit(5);
    lines.push(error?'❌ حراج: '+mktErr(error):'✅ حراج شعله روی سرور پاسخ داد');
  }catch(e){lines.push('❌ حراج: '+mktErr(e))}
  if(panelCurrent486(tok486))openPanel('<h2>🔍 عیب‌یابی بازار خاکستر</h2><div class="item">'+
    lines.map(escHtml).join('<br>')+
    '<br>سکه تو: 🪙 '+fa(S.coins)+' — پیوند خاکستر: '+fa(S.ashBond||0)+
    '</div><div class="row"><button class="btn gold" onclick="showMarket()">🏺 برگشت به بازار</button></div>'+closeBtn,'market');
}
