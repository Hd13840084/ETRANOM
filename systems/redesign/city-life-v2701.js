export function arenaPower(power,petLevel){return power+petLevel*5;}
export function arenaFoe(wins){return 40+wins*8;}
export function loginReward(streak){return 50+Math.min(6,streak)*10;}
export function titleFor(p){return p.arenaWins>=10?'قهرمان آرنا':p.mineDepth>=10?'معدن‌کار ژرفا':p.petLevel>=5?'دوست همراهان':p.bank>=500?'بازرگان شهر خاکستر':'ماجراجوی خاکستر';}
export function auditCityLifeV2701(){return{ok:arenaPower(30,2)===40&&arenaFoe(0)===40&&loginReward(1)===60&&titleFor({arenaWins:10,mineDepth:0,petLevel:1,bank:0})==='قهرمان آرنا',features:11};}
