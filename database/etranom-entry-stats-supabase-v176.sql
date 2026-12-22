-- ETRANOM v176: entry hero creation + stats engine in Supabase
-- (سوپابیس؛ سرور و پایگاه داده آنلاین بازی)
-- Run once in Supabase Dashboard > SQL Editor. Idempotent: safe to re-run.
-- Mirrors the client engine exactly: same 10 stats, same 10 classes,
-- same exact 40 specs, same derived formulas as index.html v173-v176.
-- The game client already works on the existing player_profiles/game_saves
-- tables; after this migration hero creation is server-authoritative via
-- etranom_create_hero_v176 and every creature stat can be computed in SQL.
-- v177 hardening: exact entry explanations mirrored in Supabase, existing
-- heroes backfilled and never reset, duplicate names locked, character save.
begin;
do $$
begin
  if to_regclass('public.player_profiles') is null then raise exception 'ETRANOM prerequisite missing: public.player_profiles'; end if;
  if to_regclass('public.game_saves') is null then raise exception 'ETRANOM prerequisite missing: public.game_saves'; end if;
end $$;

create table if not exists public.etranom_classes(
  id text primary key,
  name_fa text not null,
  icon text not null,
  damage_type text not null check (damage_type in ('phys','magic','hybrid')),
  role_fa text not null,
  weapon_fa text not null,
  range_fa text not null,
  difficulty_fa text not null,
  en_name text not null default '',
  tagline_fa text not null default '',
  description_fa text not null default '',
  strengths_fa text not null default '',
  weaknesses_fa text not null default '',
  difficulty_level int not null default 3 check (difficulty_level between 1 and 5),
  base_stats jsonb not null,
  growth_stats jsonb not null
);
create table if not exists public.etranom_specs(
  id text primary key,
  class_id text not null references public.etranom_classes(id),
  name_fa text not null,
  stat_mods jsonb not null default '{}'::jsonb
);
alter table public.etranom_classes add column if not exists en_name text not null default '';
alter table public.etranom_classes add column if not exists tagline_fa text not null default '';
alter table public.etranom_classes add column if not exists description_fa text not null default '';
alter table public.etranom_classes add column if not exists strengths_fa text not null default '';
alter table public.etranom_classes add column if not exists weaknesses_fa text not null default '';
alter table public.etranom_classes add column if not exists difficulty_level int not null default 3;
alter table public.etranom_specs add column if not exists description_fa text not null default '';
alter table public.etranom_classes enable row level security;
alter table public.etranom_specs enable row level security;
drop policy if exists etranom_classes_read on public.etranom_classes;
create policy etranom_classes_read on public.etranom_classes for select to authenticated using (true);
drop policy if exists etranom_specs_read on public.etranom_specs;
create policy etranom_specs_read on public.etranom_specs for select to authenticated using (true);
grant select on public.etranom_classes, public.etranom_specs to authenticated;

insert into public.etranom_classes(id,name_fa,icon,damage_type,role_fa,weapon_fa,range_fa,difficulty_fa,en_name,tagline_fa,description_fa,strengths_fa,weaknesses_fa,difficulty_level,base_stats,growth_stats) values
('wizard','جادوگر','🧙','magic','آسیب جادویی سنگین از دور','عصا و گوی جادویی','دوربرد','متوسط','Wizard','آسیب جادویی دوربرد','استاد آسیب جادویی از راه دور؛ با جادوهای ویرانگر، دشمنان را پیش از رسیدن از پا درمی‌آورد.','آسیب انفجاری بسیار بالا، کنترل منطقه و جادوهای متنوع و قدرتمند.','بدنی ضعیف و شکننده؛ وابسته به فاصله و مانا و در نبرد نزدیک آسیب‌پذیر.',3,'{"str":8,"agi":10,"int":17,"spi":14,"vit":10,"end":9,"acc":12,"spd":10,"res":12,"luk":10}'::jsonb,'{"str":0.5,"agi":0.8,"int":1.9,"spi":1.3,"vit":0.9,"end":0.7,"acc":1,"spd":0.7,"res":1,"luk":0.5}'::jsonb),
('warrior','جنگجو','⚔️','phys','تانک و جنگجوی خط مقدم','شمشیر و سپر','نزدیک','آسان','Warrior','نبرد نزدیک و دوام','جنگجوی خط مقدم شهر خاکستر؛ با شمشیر و سپر وسط میدان می‌ایستد و از یارانش محافظت می‌کند.','جان، قدرت و دفاع بالا؛ برای شروع بازی مطمئن‌ترین و ساده‌ترین کلاس است.','جادو و سرعت کم؛ برابر دشمن چابک سخت‌تر ضربه می‌زند.',1,'{"str":16,"agi":10,"int":8,"spi":10,"vit":15,"end":13,"acc":11,"spd":10,"res":11,"luk":9}'::jsonb,'{"str":1.7,"agi":0.8,"int":0.5,"spi":0.7,"vit":1.5,"end":1.2,"acc":0.8,"spd":0.7,"res":0.9,"luk":0.5}'::jsonb),
('assassin','آدمکش','🗡️','phys','ضربه بحرانی و کشتن سریع','خنجرهای دوقلو','نزدیک','سخت','Assassin','سرعت و ضربه بحرانی','سایه‌ای سریع در تاریکی؛ پیش از آنکه دشمن بفهمد، با ضربه‌ای بحرانی کارش را تمام می‌کند.','چابکی، سرعت و بحرانی بالا؛ ضربه اول، جاخالی و فرار عالی.','جان و مقاومت کم؛ اگر ضربه‌اش خطا برود خیلی زود می‌میرد.',5,'{"str":12,"agi":16,"int":9,"spi":8,"vit":10,"end":10,"acc":14,"spd":15,"res":8,"luk":12}'::jsonb,'{"str":1,"agi":1.6,"int":0.6,"spi":0.5,"vit":0.85,"end":0.85,"acc":1.25,"spd":1.35,"res":0.6,"luk":0.85}'::jsonb),
('gunner','تفنگدار','🔫','phys','تیراندازی دقیق و انفجار','تفنگ و باروت','دوربرد','متوسط','Gunner','شلیک دوربرد و دقت','تیرانداز باروت و آهن؛ از دورترین فاصله دقیق‌ترین شلیک‌ها و انفجارها را می‌سازد.','دقیق‌ترین کلاس بازی؛ تقریباً هیچ ضربه‌ای خطا نمی‌رود و از دور امن است.','دفاع جادویی و اراده کم؛ برابر جادوگرها و نفرین‌ها ضعیف است.',3,'{"str":11,"agi":13,"int":11,"spi":8,"vit":10,"end":11,"acc":16,"spd":12,"res":9,"luk":11}'::jsonb,'{"str":0.9,"agi":1.15,"int":0.9,"spi":0.5,"vit":0.9,"end":0.95,"acc":1.65,"spd":1.05,"res":0.7,"luk":0.8}'::jsonb),
('monk','راهب','👊','hybrid','مشت، تعادل و ماندگاری','مشت و دستکش رزمی','نزدیک','متوسط','Monk','مشت، سرعت و استقامت','راهب مشت آهنین؛ بدنش سلاح اوست و با تعادل، سرعت و استقامت در نبرد طولانی می‌ماند.','استقامت و بازسازی جان بالا؛ در نبرد طولانی خسته نمی‌شود و تعادل خوبی دارد.','آسیب انفجاری ندارد؛ کشتن باس‌های پرجان با او طولانی‌تر است.',3,'{"str":13,"agi":14,"int":9,"spi":13,"vit":12,"end":14,"acc":12,"spd":13,"res":11,"luk":9}'::jsonb,'{"str":1.1,"agi":1.15,"int":0.6,"spi":1.1,"vit":1,"end":1.3,"acc":1,"spd":1.1,"res":0.85,"luk":0.5}'::jsonb),
('paladin','پالادین','🌅','hybrid','سپر مقدس و نور سپیده','چکش نور و سپر عهد','نزدیک','آسان','Paladin','سپر، نور و محافظت','پاسدار سپیده‌دم؛ سپر عهد و نور مقدسش هم خودش و هم یارانش را از تاریکی نگه می‌دارد.','دفاع فیزیکی و جادویی هر دو بالا؛ یکی از سخت‌ترین کلاس‌ها برای کشتن.','چابکی و سرعت کم؛ ضربه بحرانی و جاخالی کمی دارد.',2,'{"str":14,"agi":8,"int":10,"spi":14,"vit":14,"end":12,"acc":10,"spd":8,"res":13,"luk":9}'::jsonb,'{"str":1.35,"agi":0.55,"int":0.8,"spi":1.35,"vit":1.35,"end":1.1,"acc":0.75,"spd":0.55,"res":1.25,"luk":0.55}'::jsonb),
('priest','کشیش','🕊️','magic','درمان و نور مقدس','عصای مقدس','دوربرد','متوسط','Priest','درمان و پشتیبانی','حافظ نور و زندگی؛ زخم یاران را می‌بندد و با نیایش، تاریکی را از میدان دور می‌کند.','بهترین درمان و دفاع جادویی؛ در گروه قلب تیم و نجات‌دهنده است.','حمله فیزیکی خیلی کم؛ تنهایی کندتر از بقیه پیش می‌رود.',3,'{"str":8,"agi":9,"int":13,"spi":16,"vit":10,"end":10,"acc":10,"spd":9,"res":13,"luk":10}'::jsonb,'{"str":0.55,"agi":0.65,"int":1.3,"spi":1.75,"vit":0.9,"end":0.9,"acc":0.75,"spd":0.65,"res":1.3,"luk":0.65}'::jsonb),
('ranger','رنجر','🏹','phys','شکارچی جنگل و کماندار','کمان بلند','دوربرد','آسان','Ranger','تیر، طبیعت و ردیابی','ردیاب جنگل‌های سوخته؛ رد هیولا را از دور می‌گیرد و پیش از نزدیک‌شدن با تیر می‌زند.','دقت، چابکی و سرعت بالا؛ از دور امن، سریع و دقیق می‌جنگد.','جان متوسط و دفاع کم؛ در محاصره و نبرد نزدیک ضعیف است.',2,'{"str":12,"agi":14,"int":9,"spi":10,"vit":11,"end":12,"acc":15,"spd":13,"res":10,"luk":11}'::jsonb,'{"str":1,"agi":1.25,"int":0.6,"spi":0.75,"vit":0.95,"end":1,"acc":1.45,"spd":1.2,"res":0.75,"luk":0.75}'::jsonb),
('shaman','شمن','🪶','magic','ارواح طبیعت و توتم','عصای توتم و آتش روح','میان‌برد','متوسط','Shaman','عناصر و توتم','صدای ارواح و عناصر؛ آتش، باد و توتم‌هایش هم آسیب می‌زنند، هم یاران را نگه می‌دارند.','جادو، درمان و مقاومت متعادل؛ برای تقریباً هر نبردی جواب دارد.','در هیچ آماری بهترین نیست؛ همه‌کاره است و تمرکز کمتری دارد.',3,'{"str":10,"agi":10,"int":14,"spi":14,"vit":11,"end":11,"acc":11,"spd":10,"res":12,"luk":10}'::jsonb,'{"str":0.8,"agi":0.8,"int":1.45,"spi":1.45,"vit":1,"end":1,"acc":0.8,"spd":0.7,"res":1.1,"luk":0.65}'::jsonb),
('summoner','احضارگر','👻','magic','احضار ارواح و موجودات','کتاب پیمان و داس روح','دوربرد','سخت','Summoner','موجودات و ارواح','پیمان‌نویس ارواح؛ موجودات احضارشده به جایش می‌جنگند و خودش از دور میدان را فرماندهی می‌کند.','موجودات احضارشده سپر و سلاح اویند؛ هوش و اراده و مانای بالا دارد.','خودش شکننده است؛ اگر احضارشده‌اش بمیرد بی‌دفاع می‌ماند.',4,'{"str":8,"agi":10,"int":15,"spi":14,"vit":10,"end":9,"acc":11,"spd":10,"res":11,"luk":11}'::jsonb,'{"str":0.55,"agi":0.8,"int":1.65,"spi":1.45,"vit":0.9,"end":0.75,"acc":0.9,"spd":0.75,"res":1,"luk":0.8}'::jsonb)
on conflict (id) do update set name_fa=excluded.name_fa,icon=excluded.icon,damage_type=excluded.damage_type,
 role_fa=excluded.role_fa,weapon_fa=excluded.weapon_fa,range_fa=excluded.range_fa,difficulty_fa=excluded.difficulty_fa,
 en_name=excluded.en_name,tagline_fa=excluded.tagline_fa,description_fa=excluded.description_fa,
 strengths_fa=excluded.strengths_fa,weaknesses_fa=excluded.weaknesses_fa,difficulty_level=excluded.difficulty_level,
 base_stats=excluded.base_stats,growth_stats=excluded.growth_stats;

insert into public.etranom_specs(id,class_id,name_fa,stat_mods) values
('wizard_arcane_mage','wizard','آرکین‌میج','{"int":4,"acc":2,"spi":1,"str":-1}'::jsonb),
('wizard_elementalist','wizard','عنصرگرا','{"int":3,"spi":2,"res":2}'::jsonb),
('wizard_warlock','wizard','وارلاک','{"int":4,"luk":2,"spi":1,"vit":-1}'::jsonb),
('wizard_necromancer','wizard','نکرومنسر','{"int":3,"spi":3,"luk":1,"agi":-1}'::jsonb),
('warrior_sword_ascetic','warrior','شمشیرزن زاهد','{"str":3,"agi":2,"acc":2,"vit":-1}'::jsonb),
('warrior_iron_bastion','warrior','دژ آهنین','{"vit":4,"end":3,"res":2,"agi":-2,"spd":-1}'::jsonb),
('warrior_chaos','warrior','آشوب','{"str":4,"luk":3,"res":-2,"acc":-1}'::jsonb),
('warrior_apocalypse_harbinger','warrior','منادی آخرالزمان','{"str":3,"int":2,"spi":2,"luk":1,"vit":-1}'::jsonb),
('assassin_1','assassin','سایه‌رو','{"agi":4,"spd":3,"acc":1,"vit":-1}'::jsonb),
('assassin_2','assassin','زهرنشان','{"agi":2,"int":2,"luk":2,"acc":2}'::jsonb),
('assassin_3','assassin','رقصنده تیغ','{"agi":3,"acc":3,"spd":2,"str":1,"vit":-1}'::jsonb),
('assassin_4','assassin','شکارچی شب','{"agi":3,"str":2,"acc":2,"luk":2,"spi":-1}'::jsonb),
('gunner_1','gunner','تیرانداز دوربرد','{"acc":4,"agi":2,"spd":1}'::jsonb),
('gunner_2','gunner','مهندس باروت','{"int":3,"acc":2,"end":2}'::jsonb),
('gunner_3','gunner','آتش‌بار','{"str":3,"acc":2,"vit":1,"agi":-1}'::jsonb),
('gunner_4','gunner','شکارچی متحرک','{"agi":3,"spd":3,"acc":2,"end":1}'::jsonb),
('monk_1','monk','مشت آهنین','{"str":3,"vit":2,"end":2}'::jsonb),
('monk_2','monk','راه سالک','{"spi":3,"agi":2,"acc":1}'::jsonb),
('monk_3','monk','رقص باد','{"agi":3,"spd":3,"acc":2}'::jsonb),
('monk_4','monk','نگهبان آرامش','{"spi":2,"vit":2,"res":3,"end":1}'::jsonb),
('paladin_1','paladin','سوگند سپیده','{"spi":3,"str":2,"res":1}'::jsonb),
('paladin_2','paladin','سپر عهد','{"vit":3,"end":2,"res":3,"agi":-1}'::jsonb),
('paladin_3','paladin','داور آتش','{"str":3,"spi":2,"int":1}'::jsonb),
('paladin_4','paladin','پاسدار سپیده‌دم','{"spi":2,"acc":2,"res":2,"agi":1}'::jsonb),
('priest_1','priest','شفابخش','{"spi":4,"int":2}'::jsonb),
('priest_2','priest','سرودخوان','{"spi":3,"luk":2,"acc":1}'::jsonb),
('priest_3','priest','اعتراف‌گیر','{"int":3,"spi":2,"acc":2}'::jsonb),
('priest_4','priest','حافظ آستان','{"res":3,"spi":2,"vit":2,"end":1}'::jsonb),
('ranger_1','ranger','ردیاب جنگل','{"acc":3,"agi":2,"spd":2}'::jsonb),
('ranger_2','ranger','شاهین‌بان','{"acc":4,"luk":2,"agi":1}'::jsonb),
('ranger_3','ranger','نگهبان گذرگاه','{"end":3,"vit":2,"acc":2,"res":1}'::jsonb),
('ranger_4','ranger','شکارچی هیولا','{"str":3,"acc":2,"vit":1,"luk":1}'::jsonb),
('shaman_1','shaman','پژواک‌خوان','{"spi":3,"int":2,"luk":1}'::jsonb),
('shaman_2','shaman','پاسدار توتم','{"vit":3,"res":2,"spi":2}'::jsonb),
('shaman_3','shaman','آذرشمن','{"int":3,"str":2,"spi":1}'::jsonb),
('shaman_4','shaman','شمن ژرفا','{"spi":3,"res":2,"int":1,"luk":1}'::jsonb),
('summoner_1','summoner','پیمان‌نویس','{"int":3,"spi":2,"luk":2}'::jsonb),
('summoner_2','summoner','جانورپیوند','{"agi":2,"vit":2,"spi":2,"luk":1}'::jsonb),
('summoner_3','summoner','شکاف‌گشا','{"int":4,"luk":1,"res":-1}'::jsonb),
('summoner_4','summoner','فرمانروای ارواح','{"spi":4,"int":2,"luk":1,"agi":-1}'::jsonb)
on conflict (id) do update set class_id=excluded.class_id,name_fa=excluded.name_fa,stat_mods=excluded.stat_mods;
update public.etranom_specs set description_fa='تخصص آینده کلاس؛ آمارش را این‌طور جابه‌جا می‌کند: '||stat_mods::text;

-- profile carries hero identity + chosen spec
alter table public.player_profiles add column if not exists spec_id text;
alter table public.player_profiles add column if not exists hero_created_at timestamptz;
-- normalize legacy Persian class names and backfill existing heroes (never reset them)
update public.player_profiles p set player_class=c.id
from public.etranom_classes c
where p.player_class=c.name_fa;
update public.player_profiles
set hero_created_at=coalesce(hero_created_at,now())
where player_class in (select id from public.etranom_classes)
  and nullif(btrim(display_name),'') is not null
  and btrim(display_name) !~* '^(wanderer[-_][a-z0-9]+|مسافر[-_][a-z0-9]+|مسافر بی‌نام)$';
update public.player_profiles p
set spec_id=coalesce(gs.save_data->'character'->>'specId',gs.save_data->'character'->>'specializationId',gs.save_data->'character'->>'specialization')
from public.game_saves gs
where gs.user_id=p.user_id
  and coalesce(gs.save_data->'character'->>'specId',gs.save_data->'character'->>'specializationId',gs.save_data->'character'->>'specialization')
      in (select id from public.etranom_specs where class_id=p.player_class);
do $$
begin
  create unique index if not exists etranom_player_profiles_display_name_lower_uidx
    on public.player_profiles(lower(btrim(display_name)))
    where nullif(btrim(display_name),'') is not null;
exception when unique_violation then
  raise notice 'ETRANOM: duplicate display names already exist; unique index skipped, RPC name lock still active';
end $$;

-- derived stats: exact v173/v174 formulas, caps crit 35 / dodge 30 / accuracy 97
create or replace function public.etranom_derive_stats(p_stats jsonb, p_level int)
returns jsonb language sql immutable as $$
 select jsonb_build_object(
  'maxHp', round(40+(p_stats->>'vit')::numeric*4+(p_stats->>'end')::numeric*2+p_level*6),
  'maxMp', round(20+(p_stats->>'int')::numeric*3+(p_stats->>'spi')::numeric*2+p_level*3),
  'physAtk', round(5+(p_stats->>'str')::numeric*.85+(p_stats->>'acc')::numeric*.15),
  'magAtk', round(5+(p_stats->>'int')::numeric*.9+(p_stats->>'spi')::numeric*.2),
  'physDef', round((p_stats->>'vit')::numeric*.35+(p_stats->>'end')::numeric*.25+(p_stats->>'res')::numeric*.15),
  'magDef', round((p_stats->>'spi')::numeric*.35+(p_stats->>'res')::numeric*.35+(p_stats->>'int')::numeric*.1),
  'crit', round(least(35,greatest(3,3+(p_stats->>'agi')::numeric*.18+(p_stats->>'acc')::numeric*.12+(p_stats->>'luk')::numeric*.1)),1),
  'dodge', round(least(30,greatest(2,2+(p_stats->>'agi')::numeric*.15+(p_stats->>'spd')::numeric*.12)),1),
  'accuracy', round(least(97,greatest(80,80+(p_stats->>'acc')::numeric*.5+(p_stats->>'agi')::numeric*.2)),1),
  'speed', (p_stats->>'spd')::numeric,
  'regenHp', round((p_stats->>'end')::numeric*.06,1),
  'regenMp', round((p_stats->>'spi')::numeric*.08,1),
  'power', round((select sum(value::numeric) from jsonb_each_text(p_stats)))
 ) $$;

-- one central motor in SQL: class/spec/level -> 10 stats + derived
create or replace function public.etranom_class_stats(p_class text, p_spec text, p_level int)
returns jsonb language plpgsql stable as $$
declare c public.etranom_classes; mods jsonb := '{}'::jsonb; st jsonb; lv int := least(100,greatest(1,coalesce(p_level,1)));
begin
 select * into c from public.etranom_classes where id=p_class;
 if not found then raise exception 'unknown class %', p_class; end if;
 if coalesce(p_spec,'')<>'' then
   select stat_mods into mods from public.etranom_specs where id=p_spec and class_id=p_class;
   if mods is null then raise exception 'unknown spec % for class %', p_spec, p_class; end if;
 end if;
 select jsonb_object_agg(k, greatest(1, round(
   (c.base_stats->>k)::numeric + coalesce((mods->>k)::numeric,0)
   + ((c.growth_stats->>k)::numeric + coalesce((mods->>k)::numeric,0)*.06)*(lv-1))))
 into st from unnest(array['str','agi','int','spi','vit','end','acc','spd','res','luk']) as k;
 return jsonb_build_object('class',c.id,'className',c.name_fa,'icon',c.icon,'type',c.damage_type,
   'spec',coalesce(p_spec,''),'level',lv,'stats',st,'derived',public.etranom_derive_stats(st,lv));
end $$;

-- every creature kind uses the same motor (monster/elite/miniboss/boss/npc/pet/summon/training)
create or replace function public.etranom_creature_stats(p_kind text, p_level int, p_class text, p_spec text)
returns jsonb language plpgsql stable as $$
declare mult numeric; e jsonb; st jsonb;
begin
 mult := case p_kind when 'normal' then .9 when 'elite' then 1.05 when 'brute' then 1
   when 'miniboss' then 1.28 when 'boss' then 1.55 when 'npc' then .92
   when 'pet' then .45 when 'summon' then 1.05 when 'training' then 1 else 1 end;
 e := public.etranom_class_stats(coalesce(nullif(p_class,''),'warrior'), coalesce(p_spec,''), p_level);
 select jsonb_object_agg(key, greatest(1, round(value::numeric*mult))) into st from jsonb_each_text(e->'stats');
 return e || jsonb_build_object('kind',p_kind,'stats',st,
   'derived',public.etranom_derive_stats(st,(e->>'level')::int));
end $$;

-- server-authoritative hero creation from the v175 entry page
create or replace function public.etranom_create_hero_v176(p_name text, p_class text)
returns jsonb language plpgsql security definer set search_path=public as $$
declare
  uid uuid := auth.uid(); nm text := btrim(coalesce(p_name,''));
  snap jsonb; existing public.player_profiles; old_save jsonb; new_save jsonb; saved_at timestamptz;
  fallback_username text := 'etranom_' || substr(replace(uid::text,'-',''),1,16);
begin
 if uid is null then raise exception 'not authenticated'; end if;
 if char_length(nm) < 2 or char_length(nm) > 20
    or nm ~ '[[:cntrl:]]'
    or lower(nm) ~ '^(wanderer[-_][a-z0-9]+|مسافر[-_][a-z0-9]+|مسافر بی‌نام)$' then
   raise exception 'hero name must be 2-20 characters';
 end if;
 if not exists (select 1 from public.etranom_classes where id=p_class) then
   raise exception 'unknown class %', p_class; end if;
 perform pg_advisory_xact_lock(hashtext('etranom-hero-user:'||uid::text));
 perform pg_advisory_xact_lock(hashtext('etranom-hero-name:'||lower(nm)));
 select * into existing from public.player_profiles where user_id=uid for update;
 select save_data into old_save from public.game_saves where user_id=uid for update;
 if existing.hero_created_at is not null
    or (nullif(btrim(existing.display_name),'') is not null
        and existing.player_class in (select id from public.etranom_classes))
    or nullif(btrim(old_save->'character'->>'name'),'') is not null then
   if lower(coalesce(existing.display_name,''))=lower(nm) and existing.player_class=p_class then
     snap := public.etranom_class_stats(p_class,coalesce(existing.spec_id,''),greatest(1,coalesce(existing.player_level,1)));
     return jsonb_build_object('success',true,'alreadyExists',true,'heroName',existing.display_name,
       'class',p_class,'stats',snap,'save_data',old_save,
       'updated_at',(select updated_at from public.game_saves where user_id=uid));
   end if;
   raise exception 'hero already exists';
 end if;
 if exists (select 1 from public.player_profiles
            where lower(btrim(display_name))=lower(nm) and user_id<>uid) then
   raise exception 'duplicate hero name'; end if;
 snap := public.etranom_class_stats(p_class,'',1);
 begin
   insert into public.player_profiles(user_id,username,display_name,player_level,player_class,spec_id,hero_created_at,updated_at)
   values (uid,nm,nm,1,p_class,'',now(),now())
   on conflict (user_id) do update set username=excluded.username,display_name=excluded.display_name,
     player_level=1,player_class=excluded.player_class,spec_id='',hero_created_at=now(),updated_at=now();
 exception when unique_violation then
   insert into public.player_profiles(user_id,username,display_name,player_level,player_class,spec_id,hero_created_at,updated_at)
   values (uid,fallback_username,nm,1,p_class,'',now(),now())
   on conflict (user_id) do update set username=excluded.username,display_name=excluded.display_name,
     player_level=1,player_class=excluded.player_class,spec_id='',hero_created_at=now(),updated_at=now();
 end;
 new_save := coalesce(old_save,'{}'::jsonb)
   || jsonb_build_object('character', (case when jsonb_typeof(old_save->'character')='object' then old_save->'character' else '{}'::jsonb end) || jsonb_build_object(
        'name',nm,'archetype',p_class,'classId',p_class,'level',1,'specialization','','specId',''))
   || jsonb_build_object('ashCityV150', (case when jsonb_typeof(old_save->'ashCityV150')='object' then old_save->'ashCityV150' else '{}'::jsonb end) || jsonb_build_object(
        'lv',1,'xp',0,'coins',100,'hp',(snap->'derived'->>'maxHp')::int,'mp',(snap->'derived'->>'maxMp')::int,
        'pot',3,'cls',p_class,'spec','','heroName',nm,'heroCreated',1,'stats',snap));
 saved_at := clock_timestamp();
 insert into public.game_saves(user_id,save_data,updated_at)
 values (uid,new_save,saved_at)
 on conflict (user_id) do update set save_data=excluded.save_data,updated_at=excluded.updated_at;
 return jsonb_build_object('success',true,'heroName',nm,'class',p_class,'stats',snap,
   'save_data',new_save,'updated_at',saved_at);
end $$;

revoke all on function public.etranom_create_hero_v176(text,text) from public, anon;
grant execute on function public.etranom_create_hero_v176(text,text) to authenticated;
revoke all on function public.etranom_derive_stats(jsonb,int) from public, anon;
revoke all on function public.etranom_class_stats(text,text,int) from public, anon;
revoke all on function public.etranom_creature_stats(text,int,text,text) from public, anon;
grant execute on function public.etranom_derive_stats(jsonb,int) to authenticated;
grant execute on function public.etranom_class_stats(text,text,int) to authenticated;
grant execute on function public.etranom_creature_stats(text,int,text,text) to authenticated;
commit;
