'use strict';
/* Content shared by the adventure, battle engine and guidebook. */
const ELEM = [
  ['火','#ff7149','焰'], ['水','#40bdff','潮'], ['木','#66cf66','叶'],
  ['雷','#ffbd2f','电'], ['暗','#b388ff','夜'], ['光','#ffdc72','星']
];
const STRONG = [2,0,3,1,5,4];
const ROLES = {
  强攻:[360,103,32,76], 守卫:[523,76,55,51], 灵术:[341,102,28,72],
  奇袭:[330,104,26,99], 辅助:[389,83,38,74], 治愈:[374,87,35,70]
};
const SPECIES = [
  // Names, affinity, role, normal, special, effect, ecology.
  ['焰尾仔 烁火狐 逐日炎狐',0,'强攻','火花扑击','赤霞焚野','重击 205% 攻击，灼烧目标 2 次，每次 40%。','它把尾巴盖在露营者的脚边。入夜以后，营火熄了也不用怕冷。'],
  ['泡泡龙 涌浪蛟 碧海龙君',1,'灵术','弹跳水珠','鲸落潮生','穿透目标所在横行，造成 158% 伤害并削去 25 气势。','从它的角间吹过的风带着潮声。它能隔着云层听见海。'],
  ['芽角鹿 花信鹿 春庭鹿灵',2,'治愈','飞叶','万木回春','治疗全队 88% 攻击，额外为最虚弱的伙伴回复 85%。','每当它在林间安睡，醒来的地方就会开满春花。'],
  ['啾啾电 流闪隼 霆翼天鹰',3,'奇袭','雷鸣啄','逐电奔袭','打击生命比例最低的两个目标，各造成 157% 伤害。','向雷雨迎面飞去的小家伙。翅膀一抖，整条街的灯都会亮。'],
  ['暮团 夜行豹 蚀月影豹',4,'奇袭','踏影','残月追猎','追击生命比例最低者，造成 245% 伤害。击倒后回复 65 气势。','它只走月光照不到的路。尾尖那颗星，偶尔会暴露它的行踪。'],
  ['铃耳兔 晨翼兔 曦光圣使',5,'治愈','光之羽','晨钟祝祷','治疗最虚弱的两位伙伴 142% 攻击，为其驱散异常并加 25 气势。','系着小小的铜铃，能把噩梦从睡着的孩子耳边赶跑。'],
  ['苔宝 青岩龟 千岁山灵',2,'守卫','藤甲冲撞','不移之丘','对单体造成 146% 伤害，自身获得生命上限 30% 的护盾。','背上有棵树。它的祖辈曾驮起一整座村庄，游过云海。'],
  ['钳钳 珊瑚钳王 沧澜将军',1,'守卫','夹击','碎礁重钳','打击同列敌人 144%，使其接下来两次行动的攻击降低 25%。','它收集别人丢掉的贝壳，把最漂亮的一枚藏在钳子后面。'],
  ['蜜糖球 风帽蜂 玳金蜂后',3,'辅助','蜂鸣','蜜糖急送','攻击单体 152%，全队增加 28 气势。','亲手将细细的闪电纺进蜂蜜。尝一口，就能跑过自己的影子。'],
  ['炭丸 熔甲兽 赤脊山王',0,'守卫','滚烫冲撞','熔心壁垒','攻击目标 143%，为全队提供相当于自身生命上限 13% 的护盾。','在炉膛旁孵化的鳞甲兽。矿工喜欢把冰凉的午饭放在它背上。'],
  ['雪爪 霜风狼 极光狼王',1,'强攻','霜牙','冰川断流','重击 221%，冻结目标下一次行动。对首领改为降低 25 气势。','足迹里会长出细小的冰花。顺着花瓣朝向就能找到回家的路。'],
  ['小夜灯 提灯灵 长夜引路人',4,'辅助','鬼火','长夜默咒','对全体造成 86% 伤害，削去每个目标 30 气势。','迷失在雪地里的旅人会发现，一盏紫色的灯始终等在下一棵树下。'],
  ['木咕咕 花羽鸮 翠羽先知',2,'灵术','叶羽','群星萌动','对全体造成 103% 伤害，治疗己方最虚弱者 90% 攻击。','把星图记在每根羽毛上。它换羽的日子，森林就会下一场星雨。'],
  ['卷卷 齿轮绵羊 万钧角王',3,'守卫','蓄电撞击','轰雷轮转','攻击同一横行 154%，自身获得生命上限 18% 的护盾。','两只角始终以不同的速度转动，一只记录时间，一只记录心跳。'],
  ['晴崽 耀鬃狮 白昼君王',5,'强攻','曙光爪','正午王座','攻击目标 210%，全队接下来两次行动的攻击提高 20%。','黎明前，它会迎着东方打一个很长的哈欠。太阳随即升起。'],
  ['绯羽 朱霞鸟 丹阳天凰',0,'灵术','烁羽','丹霞万里','对全体造成 108% 伤害并灼烧 1 次。每场战斗首次倒下时复苏 28% 生命。','每次重生都会忘记旧日的一切，却总能认出曾为它守炉的人。'],
  ['墨翼 晦星龙 永夜龙皇',4,'强攻','裂空','无月之境','攻击同列敌人 180%，按实际生命伤害的 36% 治疗自己。','它吃掉夜空中的裂缝，每一块龙鳞都曾是一小片寂静的夜。'],
  ['星驹 流光天马 天穹织星者',5,'辅助','星芒','天河共鸣','攻击全体 100%，驱散己方全体异常并各恢复 52% 攻击的生命。','它把漂泊的星星缝进天空。走过的地方，会留下银河一样的银线。'],
  ['叮当猫 踏音猫 星铃指挥家',5,'辅助','铃尾拍','起拍，齐奏','攻击目标 138%，令攻击最高的两位其他伙伴攻击提高 20%，持续 2 次行动，并加 35 气势。','好胜的小小指挥家。有人唱错了拍子，它就停下来，认认真真地再数一遍。'],
  ['花心儿 香雪蝶 碧莲蝶后',2,'治愈','花粉','春眠摇篮','净化生命比例最低的三位伙伴，各回复 90% 攻击的生命并获得 55% 攻击的护盾。','它一生只会在一个地方越冬。如果有人在那里种下花籽，第二年春天它会衔来另一半。'],
  ['蓝啵 云浪鲸 银河鲸王',1,'守卫','喷水','深海回声','攻击同一横行 140%，令本行伙伴获得相当于自身生命上限 19% 的护盾。','曾有人把它背上的斑纹抄成航海图。沿着图里的小路走，最后会回到母鲸的怀里。'],
  ['炭豆 逐焰獒 赤阳门卫',0,'强攻','烈牙','火门长啸','攻击同列敌人 160% 并灼烧 2 次，每次 40%。已灼烧的目标改受 215% 直接伤害。','矿工们都知道，带着它进矿洞，就得带两份便当。它守夜时可从来不会偷吃。'],
  ['墨点 暮羽鸦 弦月信使',4,'奇袭','墨羽','月食偷光','突袭气势最高的目标造成 205% 伤害，命中后从仍存活的目标处偷取至多 50 气势。','它从不把信投进信箱。它会等到收信人亲自出来，才肯松开嘴里的信封。'],
  ['栗球 风镜鼯 雷翼领航员',3,'奇袭','螺旋冲刺','空中接力','依次攻击速度最快的三名不同敌人，伤害为 170%、140%、110%。击倒目标时回复 30 气势。','总把备用的松果藏在风镜里。它说，飞得再远，只要能闻到松林的味道就不会害怕。'],
  ['卷尾鼠 铃帽鼠 夜班邮差',5,'辅助','飞信','请签收','打击单体 132%，为气势最低的两位其他队友各加 55 气势，并驱散他们的异常。','最后一班邮船离港后，它才从邮筒底下的暗门钻出来。写给星星的信都交给它送。'],
  ['莓球 小夜蝠 绯月伯爵',4,'灵术','振波','莓果盛宴','对敌方全体造成 87% 伤害，按实际生命伤害总和的 35% 治疗自身。','闻见红莓果酱的味道，它会忘记自己怕光，倒挂在早餐桌旁的吊灯上。'],
  ['果刺 栎叶刺猬 橡林堡主',2,'守卫','松果滚击','青叶篱笆','攻击单体 132%，为同列伙伴施加自身生命上限 21% 的护盾。','人们常把它背上的橡果拿去种。第二年春天，每棵小树下都住进了一家刺猬。'],
  ['点点 灯芯萤 萤河引路使',3,'治愈','萤光','星火接力','依次治疗最虚弱的三名伙伴，治疗量为攻击的 160%、110%、80%，各加 20 气势。','迷路时别去追最亮的那只，它刚吃饱，正要回洞睡觉。跟着忽明忽暗的那只走。'],
  ['小贝獭 拾浪獭 海星斥候',1,'奇袭','掷贝','翻潮奇袭','攻击护盾最高的目标，先打散其一半护盾，再造成 205% 伤害。','它珍藏的第一片贝壳并不漂亮。贴近耳边时，能听见妈妈敲开蛤蜊的声音。'],
  ['暖泡 朝霞水母 曦海伞姬',5,'治愈','虹泡','晴光庇佑','为全队回复攻击的 69%，并给生命比例最低的两位伙伴施加各自生命上限 16% 的护盾。','退潮后，渔民经常看见一把发光的小伞浮在礁石旁。伞下睡满了刚出生的小鱼。'],
  ['炭果 赤鳞甲 熔山穿行者',0,'守卫','地心翻滚','熔心余烬','重击单体 160% 并灼烧 2 次，获得自身已损失生命 60% 的护盾。','为了不把铁轨烫弯，它跟着工坊的学徒学会了踮脚走路。'],
  ['角豆 雷角甲 苍雷大兜',3,'强攻','冲角','万钧一闪','重击单体 178%。目标气势达到 75 时，改为 245% 并削去 50 气势。','矿场里两声清脆的敲击是下工的信号。它学会后，工匠们每天都能提前一刻钟回家。'],
  ['月牙 雪影貂 霜夜猎手',4,'奇袭','旋身','踏雪无痕','攻击已行动的敌人中生命比例最低者，造成 235% 伤害。无人行动时改为追击最虚弱者 182%。','据说它在雪地上不留脚印。弦月观察了三夜，发现它专挑别人留下的脚印踩。'],
  ['雪团 冰绡海豹 极光歌者',1,'灵术','碎冰','长夜极光','对敌方全体造成 91% 伤害，使攻击最高的存活敌人虚弱 2 次行动。','它会把极光的颜色唱出来。最难唱的是冬天快要结束时，那一小截淡淡的粉色。'],
  ['青翎 花尾雀 花冠孔雀王',2,'辅助','飞花','百花开屏','对同列敌人造成 148% 伤害。驱散同一横行队友的异常，并使他们下两次行动攻击提高 20%。','羽翎上的花每天只开一朵。最后一朵开时，庭院里的泉水就会倒映出下一年的春天。'],
  ['火星 驭霞麟 陨日麒麟',0,'强攻','踏云','陨星焚天','对单体造成 215% 伤害。若目标已灼烧，另对其所在横行其他目标造成 92% 伤害。','人们向流星许的愿，它都一一记在鳞片上。所以有时候，夜空会偷偷亮第二次。'],
  ['团团 竹影熊 青篁守钟人',2,'守卫','竹节掌','万竹听风','重击单体 156%。为生命比例最低的两名伙伴各施加自身生命上限 18% 的护盾，驱散他们的异常。','它用竹笋敲了一辈子钟，每到春天，旧钟底下就会长出一片小小的竹林。'],
  ['小秒针 滴答蜗 雷鸣报时官',3,'辅助','碰针','倒拨一刻','打击单体 145%。为已行动的其他队友各加 40 气势，尚未行动的队友各加 25 气势。','塔里所有钟表装好后，多出一枚齿轮。请它来一看，原来这就是丢了好几年的午睡时间。'],
  ['浪花驹 琉璃驹 赤珊瑚龙',1,'灵术','卷浪','七重潮汐','对同列敌人造成 155% 伤害，并为生命比例最低的伙伴回复实际生命伤害总和的 60%。','千年前种下的第一株珊瑚还只有指尖大小。它执意守在这里，等着珊瑚开花。'],
  ['紫墨团 迷雾乌贼 深渊司书',4,'奇袭','墨点','泼墨成夜','优先选取带攻击提升的敌人，消去提升后造成 250% 伤害。无人提升时打击攻击最高者 204%。','面前的书页只要沾上一滴海水，就会显出它在深海写下的旅行日记。'],
  ['灯尾 暖焰蜥 烛天龙',0,'强攻','烛光','长明千灯','对单体造成 190% 伤害并灼烧 2 次。若目标未倒下，另对其后方同一横行的敌人造成 105% 伤害。','夜里巡山时，它把尾尖弯成一把小提灯。山下的孩子会照着那道光描画星座。'],
  ['团羽 云绫鹤 日冕仙鹤',5,'治愈','振羽','扶光归巢','驱散生命比例最低的两名伙伴的异常，各回复攻击的 145%。若治疗前生命不足一半，额外加 50 气势。','它跟着朝阳从东飞到西，在最后一片云上折返。家里的雏鸟还等着听日落的故事。'],
  ['蓝帆仔 引潮鳐 星图领航鳐',1,'守卫','拂浪','借风满帆','单体 155%。为同一横行的伙伴施加自身最大生命 16% 的护盾，其他队友获得 20 气势。','它把夜航的星图背在背上。海雾漫进桅杆时，找准那颗会转弯的星就不会迷路。'],
  ['果果 松叶栗鼠 金穗旅者',2,'治愈','弹松果','口袋丰收','净化生命比例最低的伙伴，回复攻击的 190%。其余队友各获得自身最大生命 10% 的护盾。','远航包里有三格，分别留给种子、糖和信。每次出门前，它都把糖的格子偷偷撑大一点。'],
  ['灯团 团锦狮 百灯醒狮',0,'强攻','踏花','满城花火','打击目标竖列 142%。若该列有敌人已灼烧，伤害提高至 178%。命中后灼烧两次。','最怕黑的小狮子守着一整条夜市。收摊时，每个摊主都会为它多留一盏灯。'],
  ['咚仔 鼓点蛙 惊雷大鼓师',3,'辅助','鼓声','万人同拍','单体 137%。其余队友中气势最低的两位各加 50 气势，并提升下次行动的攻击 20%。','它敲鼓前总要先听听人群的脚步。有人走慢了，整条街的鼓点也会跟着慢下来。'],
  ['金羽 晴屏雀 千轮日华',5,'灵术','金羽扇','旭日开屏','打击全体 88%，每有一名存活队友带护盾，伤害增加 8 个百分点。为自己加 25 气势。','它的每一根尾羽都照见一座岛上的日出。开屏那一刻，整片星海都亮了。'],
  ['墨绒 弯月角 星渊盘羊',4,'奇袭','夜袭','群星入梦','打击气势最高者 208%，吸取其至多 40 气势。若目标气势已满，伤害改为 250%。','它能在倾斜的夜空中稳稳站住。两角之间挂着一弯月亮，里面睡着迷路人的梦。']
].map(([line,e,role,normal,skill,effect,bio],id)=>({
  id,names:line.split(' '),e,role,normal,skill,effect,bio,base:ROLES[role],legend:id>=15&&id<18,rare:id>=18&&id<24,nocturnal:id>=24&&id<36,maze:id>=36&&id<42,tide:id>=42
}));
const FORMS_TOTAL=SPECIES.length*3;
const NPC = {
  captain:['希娅','远航船长'], hana:['栀子','育灵师'], sage:['洛伯','观星长老'],
  cog:['阿锤','工坊匠人'], luna:['弦月','记录官'], merchant:['满叔','旅行商人']
};
const ITEMS = {
  coin:['金币','商店、战术训练和刻印强化的通用货币。'],
  gem:['星钻','初次通关、委托与图鉴里程碑可获得，可在集市换取珍稀材料。'],
  fruit:['经验果','喂给一只精灵，增加 120 点经验。'],
  drink:['星露','浓缩星光的饮料，给一只精灵增加 600 点经验。'],
  orb:['契约球','在野外勾选结契，胜利后必定获得目标精灵。重复获得将提升羁绊。'],
  egg:['星纹蛋','送入家园孵化，战斗获胜或等待均可推进。优先孵出尚未拥有的普通精灵。'],
  shard:['虹晶','精灵进化与提升羁绊的材料，在主线、试炼塔和集市中获得。'],
  shell:['幻彩贝','钓鱼时拾得。可在集市的贝壳柜台换取资源。'],
  clover:['四叶草','采集、收成或钓鱼获得，可加速作物生长和蛋的孵化。'],
  wheat:['金麦穗','在风车牧场种植，用来在贝壳柜台兑换物品。']
};
const RUNES = [
  ['炽火','攻击',6,'%'],['潮汐','防御',12,'%'],['森语','生命',8,'%'],
  ['疾雷','速度',8,'%'],['夜幕','暴击',5,'%'],['晨星','初始气势',10,'']
];
RUNES.forEach(([n,stat,k,u],i)=>ITEMS['rune'+i]=[n+'刻印',stat+' +'+k+u+' 起。每只精灵可装备两枚不同的刻印。']);
const FISH = [
 ['银梭',1],['太阳蝶',1],['红绡',1],['气鼓鼓',1],
 ['逐星鲸',2],['紫伞水母',2],['云锦鲤',2],['珊瑚小马',2],
 ['落霞斗鱼',3],['星图鳐',3],['飞天鲸',3],['虹尾龙鱼',4]
];
const TACTICS = [
  ['雁翼阵','攻击',0,[2,4,8,0,6],5,2],
  ['磐石阵','生命',0,[2,5,8,1,7],9,3],
  ['流星阵','速度',2,[5,1,7,3,4],10,4],
  ['烈日阵','暴击',4,[2,4,8,3,5],6,2],
  ['坚壁阵','防御',6,[1,5,7,0,6],15,5],
  ['新月阵','初始气势',9,[2,5,8,0,6],10,5],
  ['灵泉阵','治疗与护盾',12,[0,5,6,4,1],14,6],
  ['极星阵','绝技伤害',15,[5,1,7,3,8],10,4]
];
const AREAS=[
  {name:'风铃广场',bg:'town',npc:'captain',tag:'冒险者的起点',pos:[17,76]},
  {name:'青芽森境',bg:'grove',npc:'hana',wild:[6,8,2,12],tag:'古树深处的回声',pos:[49,77]},
  {name:'潮歌海湾',bg:'reef',npc:'merchant',wild:[7,1,3,5],tag:'海风吹来的信',pos:[82,75]},
  {name:'赤霞熔谷',bg:'forge',npc:'cog',wild:[9,0,13,8],tag:'停下的时钟',pos:[81,32]},
  {name:'极光雪原',bg:'snow',npc:'luna',wild:[10,11,4,5],tag:'雪夜里的一盏灯',pos:[50,32]},
  {name:'星落圣庭',bg:'astral',npc:'sage',wild:[14,4,12,3],tag:'天空的另一面',pos:[19,32]}
];
const STORY = [
  // title, level, opposing species in priority order (first is leader), scene, afterword
  ['迟到的第一声',1,[6,8],'每天清早，广场的钟会把五座浮岛叫醒。今天风吹了一上午，钟却没响。帮我去林口找找送信的小龟吧。','小龟背着一封湿漉漉的信。信上只有一句话，别再敲钟了。'],
  ['蜂群的急件',2,[8,2,8],'信封上还沾着蜂蜜。沿着花粉找过去，也许就知道信是谁写的。','蜂群在地上排成一个箭头，指向林子深处的古树。'],
  ['走失的花信',3,[2,6,12],'林子里的精灵都往高处跑。连最胆小的芽角鹿都守在石门前，它在保护什么？','石门后卧着一只受伤的黑色小龙，爪子还紧紧攥着一片铜。'],
  ['树上的眼睛',4,[12,8,6,2],'木咕咕说，小龙是从上面的岛掉下来的。它一听到风铃就发抖。先请林中的哨兵让一让。','风停了一瞬。你听见了细微的敲击声，竟然是从树根下传来的。'],
  ['古树不语',5,[6,12,8],'守林的巨龟每走一步，地下就会响一次。只要让它安静下来，我们就能听见真正的声音。','一枚青铜音瓣卡在树根里。你把它取出，远处海面亮起了一道蓝光。'],
  ['空瓶来信',6,[7,3,1,7],'海湾漂来了上百个空瓶。每到退潮，它们就一起朝灯塔滚去。有人想让我们顺着潮水走。','最小的瓶里卷着船长的旧航图，背面画了六个圆。'],
  ['被偷走的浪',7,[1,7,5,3],'满叔说这里本来每七次浪就有一次大潮。今天第七次却消失了，码头底下全是惊慌的小龙。','一串小小的蹄印从码头伸向海里。每个印子都像一颗星。'],
  ['倒转的灯塔',8,[3,8,7,1],'灯塔在朝海底发光。把占着塔尖的流闪隼请下来，我就能把镜子转回去。','镜片照出一条水下的桥。桥上站着一只衔着星光的白色小马。'],
  ['珊瑚长廊',9,[5,7,1,3,7],'顺着桥往前走。别踩那些发亮的珊瑚，钳王把它们当成尚未孵化的孩子。','桥尽头的门轻轻颤动。门后有什么东西在和你的第一枚音瓣共鸣。'],
  ['沉在海里的钟',10,[7,1,5,3],'海底的大钟裂了。想取走卡在钟沿的第二枚音瓣，得先通过沧澜将军的考验。','第二枚音瓣烫得像炭火。满叔掏出一双旧手套，上面绣着熔谷工坊的徽记。'],
  ['工坊停摆',11,[9,8,0,13],'熔谷最大的齿轮卡住了。阿锤已经推了一整夜，帮她把卡在轮槽里的炭丸引开。','齿轮转了半圈又停了。这回所有的指针都指向了昨天。'],
  ['逆行的指针',12,[13,0,9,8,3],'卷卷的角一直在倒转。要是让它碰到大钟，我们可能都得重过一遍昨天。','指针后面藏着一张工单。有人委托工坊铸造第六枚音瓣。'],
  ['第六枚音瓣',13,[0,13,8,9,0],'原本只有五枚。是谁想往钟里添上一种声音？那张工单的墨水还新，落款却被烧去了。','在灰里你拾起一片红羽。它每一次闪烁，都有一小段记忆浮现。'],
  ['灰烬的记忆',14,[15,9,13,0,8],'记忆里，一个人把自己的声音封进了铜里。追着红羽穿过火场，试试看能不能看清那张脸。','那个人穿着和希娅一模一样的船长大衣，怀里抱着一只黑色小龙。'],
  ['熔心重铸',15,[9,15,13,0],'第三枚音瓣融进了守炉兽的鳞片里。等它卸下防备，我有办法把铜和鳞片分开。','阿锤修复了音瓣。它第一次震动，带来了一句轻轻的呼唤，弦月，别等我。'],
  ['旧日来客',16,[10,11,5,4,10],'那是上一任船长的声音。十年前她带着小龙离开雪原，再没有回来。弦月一直在替她守灯。','雪里埋着半片船帆。它的影子却是一艘完整的船。'],
  ['走在影子里',17,[4,10,11,5,4],'要登上影子里的船，得跟着夜行豹的脚印走。别回头，脚印很快就会消失。','舱门在身后合上。船舱里满是信，每一封都写给十年后的今天。'],
  ['灯下的名字',18,[11,4,10,11,5],'长夜引路人接过灯，把一封盖着爪印的信送到你手里。守住灯火，字迹就会浮出来。','“如果钟声响起，天空就会合拢。我的小龙，还来不及回家。”'],
  ['另一片天空',19,[5,4,11,10,3],'极光是天空的接缝。原来十年前，小龙为了送船长回家，把自己留在了另一边。','你在极光里看见广场，铜钟下面有一道孤单的影子。'],
  ['极光尽头',20,[10,11,5,4],'冰狼把第四枚音瓣冻进了雪里。它愿意让出通道，条件是证明你有能力把两个世界一起守住。','冰雪消融，显出一串星光蹄印。小龙冲在前面，第一次没有害怕铃声。'],
  ['无声阶梯',21,[14,12,3,13,5],'圣庭的台阶上写着一条旧约。第五声落下，云门关闭。还有半个时辰，我们得想出别的办法。','小龙把铜片放在终点。那是没有铸完的第六枚音瓣。'],
  ['狮子的谜语',22,[14,0,5,13,12],'“哪一种声音，只有在别人停下时才听得见？”白昼君王挡住了去路。听听同伴的心跳吧。','“是回答。”小龙终于开口。原来那封信，是它写的。'],
  ['夜色有光',23,[16,4,11,10,5],'黑龙盘踞在云门的背面。那是小龙长大以后的样子，它用翅膀撑了整整十年。','小龙碰了碰自己的额头。两道影子叠在一起，第五枚音瓣从天而降。'],
  ['未完的合奏',24,[15,14,13,1,12],'五枚音瓣齐了。只要有人能在最后一声之后，接住另一个世界的回答，门就会重新打开。','广场上传来歌声。你认识的每一只精灵，都在唱同一首歌。'],
  ['第六声，回家',26,[17,16,15,14,5],'织星者守着最后的约定。带上你的伙伴，让它听见，愿意等一等迟到的人，也是钟声的意义。','五声钟响。短暂的安静之后，另一边响起了第六声。两艘船并肩靠岸，希娅笑着把缆绳抛给了母亲。']
].map(([title,level,ids,intro,outro],i)=>({
  index:i,title,level,ids,intro,outro,area:1+Math.floor(i/5),boss:i%5===4,
  code:(1+Math.floor(i/5))+'-'+(i%5+1),npc:i===0?'captain':AREAS[1+Math.floor(i/5)].npc
}));
const LEGENDS=[
 {id:15,min:10,lv:19,area:3,ids:[15,9,0,8],tip:'第一次倒下会浴火重生。水系伙伴能压制火焰。'},
 {id:16,min:15,lv:25,area:4,ids:[16,11,4,10],tip:'龙息能波及整列，尽量错开站位，优先补充护盾。'},
 {id:17,min:25,lv:32,area:5,ids:[17,14,16,15,5],tip:'织星者会治疗全队。用集火提前解决负责治疗的铃耳兔。'}
];
const FISH_PRICE=[0,1,2,4,8];
const LV_MAX=50, TOWER_MAX=35;
const ppic=(id,t=0)=>'p'+(Number(id)*3+t);
const pname=(id,t=0)=>SPECIES[id].names[t];
const pad=n=>String(n).padStart(2,'0');
const clamp=(x,lo,hi)=>Math.min(Math.max(x,lo),hi);
const choose=a=>a[Math.floor(Math.random()*a.length)];
const range=n=>Array.from({length:n},(_,i)=>i);
const total=a=>a.reduce((s,x)=>s+x,0);
const getAff=(a,b)=>STRONG[a]===b?1.33:STRONG[b]===a?.8:1;
const ORD=[2,5,8,1,4,7,0,3,6];

;
'use strict';
// Star chart coordinates live in an 800 × 480 view box. Each route defines
// the undirected edges of a drawing. The player can complete them in any order.
function constellation(name,points,route){
  const edges=route.slice(1).map((v,i)=>[route[i],v]);
  return {name,points,edges,start:route[0]};
}
const snowPetal=Array.from({length:6},(_,i)=>{
  const a=(2*i-3)*Math.PI/6;
  return [-.28,.28].map(b=>[Math.round(400+290*Math.cos(a+b)),Math.round(240+196*Math.sin(a+b))]);
}).flat();
const CONSTELLATIONS=[
  constellation('风铃座',
    [[400,55],[260,139],[246,249],[153,321],[312,321],[400,420],[488,321],[647,321],[554,249],[540,139]],
    [4,3,2,1,0,9,8,7,6,5,4,6]),
  constellation('新芽座',
    [[400,420],[400,236],[288,112],[103,65],[183,242],[301,290],[512,112],[697,65],[617,242],[499,290],[400,54]],
    [0,1,2,3,4,5,1,6,7,8,9,1,10]),
  constellation('归帆座',
    [[395,51],[167,242],[395,242],[395,133],[608,242],[395,308],[94,308],[225,413],[577,413],[706,308],[395,413]],
    [3,0,1,2,3,4,2,5,6,7,10,8,9,5,10]),
  constellation('虹晶座',
    [[114,183],[244,64],[554,64],[686,183],[400,431],[275,183],[525,183],[400,64],[400,183]],
    [0,1,7,2,3,6,7,5,0,4,5,8,6,4,3]),
  constellation('冰花座',
    [[400,240],...snowPetal],
    [1,0,2,1,12,11,0,3,4,0,5,6,0,7,8,0,9,10,0,12]),
  constellation('晨星座',
    [[400,43],[326,160],[190,170],[297,260],[263,399],[400,324],[537,399],[503,260],[610,170],[474,160],
    [400,238],[100,309],[700,309],[400,439],[400,160]],
    [0,1,2,3,4,5,6,7,8,9,0,14,10,1,14,9,10,3,5,7,10,5,13,4,11,2,10,8,12,6,13])
];
const nightArea=id=>Math.floor((id-24)/2);
const nightPair=a=>[24+2*a,25+2*a];
const nightLevel=id=>[2,4,9,15,21,28][nightArea(id)]+(id%2)*2;
const skyLit=(a,s=S)=>s.skies[a]?.length===CONSTELLATIONS[a].edges.length+1;
const litSkies=(s=S)=>CONSTELLATIONS.filter((_,a)=>skyLit(a,s)).length;
const nightAvailable=(id,s=S)=>!!SPECIES[id]?.nocturnal&&nightArea(id)<=openArea(s)&&(id%2===0||skyLit(nightArea(id),s));
const sceneArt=(a,s=S)=>AREAS[a].bg+(s.night?'Night':'');
const edgeKey=(p,q)=>p<q?p+':'+q:q+':'+p;
function pathKeys(path){
  return new Set(path.slice(1).map((n,j)=>edgeKey(n,path[j])));
}
function restoreSky(a,raw){
  if(!Array.isArray(raw)||raw[0]!==CONSTELLATIONS[a].start)return [];
  const {edges,points,start}=CONSTELLATIONS[a],keys=new Set(edges.map(pair=>edgeKey(...pair)));
  const path=[start];
  for(const n of raw.slice(1,edges.length+1)){
    if(!Number.isSafeInteger(n)||!points[n]||!keys.delete(edgeKey(path.at(-1),n)))break;
    path.push(n);
  }
  return path;
}
function traceState(a,path){
  const {edges,start}=CONSTELLATIONS[a],used=pathKeys(path);
  const left=edges.filter(([p,q])=>!used.has(edgeKey(p,q)));
  const last=path.at(-1);
  const options=path.length?left.filter(pair=>pair.includes(last)).map(([p,q])=>p===last?q:p):[start];
  return {last,left,used,options,done:left.length===0};
}
// A legal partial walk can be finished if the unused edges are connected from
// its tip. The starting vertex fixes parity, so it is enough to check reachability.
function skyPossible(a,path){
  const {last,left}=traceState(a,path);
  if(!left.length)return true;
  const seen=new Set([last??CONSTELLATIONS[a].start]);
  let changed=true;
  while(changed){
    changed=false;
    for(const [p,q] of left){
      if(seen.has(p)!==seen.has(q)){seen.add(p);seen.add(q);changed=true}
    }
  }
  return left.every(([p])=>seen.has(p));
}
function skyHint(a,path){
  let safe=path.slice();
  while(safe.length&&!skyPossible(a,safe))safe.pop();
  const next=traceState(a,safe).options.find(n=>skyPossible(a,[...safe,n]));
  return {next,undo:path.length-safe.length};
}

;
'use strict';
/* One point every five levels. No currency or permanent choices.
   Only owned pets store a training plan. Borrowed teams are built separately. */
const STUDY=[
  ['生命','max',2,'新生','受伤后若生命降到一半及以下且仍存活，回复生命上限的 15%。','#ff8fa9'],
  ['攻击','atk',2,'烈阳','首次施放绝技时，本次行动使用的攻击力提高 15%。','#ff8e50'],
  ['防御','def',3,'坚壁','战斗开始时，获得相当于生命上限 15% 的护盾。','#54c8ff'],
  ['速度','spd',2,'追风','首次普通攻击后，额外获得 25 点气势。','#60ffbe'],
  ['暴击','crit',2,'洞察','首次普通攻击必定暴击。','#ffe249'],
  ['气势','mp',3,'余音','首次施放绝技后，立即回复 25 点气势。','#d9a2ff']
];
const studyCeiling=p=>Math.min(10,Math.floor(p.lv/5));
const studyEmpty=()=>({points:[0,0,0,0,0,0],focus:-1});
const focusOf=p=>p.study?.focus??-1;
const pointsLeft=p=>studyCeiling(p)-total(p.study?.points||[]);
const studyReady=(s=S)=>Object.values(s.pets).filter(p=>focusOf(p)>=0).length;
function validStudy(raw,lv){
  const plan=studyEmpty();
  if(!Array.isArray(raw?.points))return plan;
  let left=studyCeiling({lv});
  for(const i of range(6)){
    const v=raw.points[i];
    if(!Number.isSafeInteger(v))continue;
    const n=clamp(v,0,Math.min(5,left));
    plan.points[i]=n;left-=n;
  }
  if(Number.isInteger(raw.focus)&&plan.points[raw.focus]===5)plan.focus=raw.focus;
  else plan.focus=plan.points.indexOf(5);
  return plan;
}
function suggestedStudy(id,p,s=S){
  const plan=studyEmpty(),rank={
    强攻:[1,4],守卫:[2,0],灵术:[1,5],奇袭:[3,4],辅助:[5,3],治愈:[0,1]
  }[SPECIES[id].role];
  if(p.runes?.includes(5)&&s.runeLv[5]>=4&&rank.includes(5))rank[rank.indexOf(5)]=0;
  const n=studyCeiling(p);
  plan.points[rank[0]]=Math.min(n,5);
  plan.points[rank[1]]=Math.max(0,n-5);
  if(n>=5)plan.focus=rank[0];
  return plan;
}
function studyTrigger(duel,ev,u,i){
  if(!u.alive||u.focusTrait!==i||u.traitUsed)return false;
  u.traitUsed=true;
  duel.effect(ev,u,'nice',STUDY[i][3],{trait:i});
  return true;
}

;
'use strict';
/* Each unordered pair of affinities has one score. Both musicians contribute
   to the performance. Queuing it is a player command, never an extra turn. */
const DUETS=[
  [0,0,'双日流火','目标受 180% 伤害，随后灼烧两次，每次 32%。',({hit,ignite,aim})=>{hit(aim,1.8);ignite(aim)}],
  [0,1,'沸海升霞','目标所在横行受 135% 伤害，并降低 25 点气势。',({row,hit,energy})=>row.forEach(v=>{hit(v,1.35);energy(v,-25)})],
  [0,2,'花火新生','目标受 145% 伤害，我方生命比例最低的两名伙伴各回复 18% 生命。',({aim,hit,low,heal})=>{hit(aim,1.45);low.slice(0,2).forEach(v=>heal(v,.18))}],
  [0,3,'赤雷奔星','目标受 150% 伤害，其余敌人各受 45% 伤害。',({foes,aim,hit})=>foes.forEach(v=>hit(v,v===aim?1.5:.45))],
  [0,4,'烛尽之舞','目标受 165% 伤害。若其生命已不足一半，伤害改为 265%。',({aim,hit})=>hit(aim,aim.hp*2<aim.max?2.65:1.65)],
  [0,5,'破晓礼炮','目标受 130% 伤害，合技搭档各获得 40 点气势。',({aim,hit,pair,energy})=>{hit(aim,1.3);pair.forEach(v=>energy(v,40))}],
  [1,1,'深蓝静域','我方全员获得 16% 生命护盾，合技搭档额外回复 12% 生命。',({friends,pair,shield,heal})=>{friends.forEach(v=>shield(v,.16));pair.forEach(v=>heal(v,.12))}],
  [1,2,'时雨润芽','净化我方全部异常，每人回复 16% 生命。',({friends,cleanse,heal})=>friends.forEach(v=>{cleanse(v);heal(v,.16)})],
  [1,3,'潮汐电网','目标所在竖列受 120% 伤害，命中的敌人下次行动攻击降低 25%。',({column,hit,weaken})=>column.forEach(v=>{hit(v,1.2);weaken(v)})],
  [1,4,'月落寒潭','目标受 125% 伤害，普通敌人冰封一次，首领降低 40 点气势。',({aim,hit,freeze,energy})=>{hit(aim,1.25);if(aim.boss)energy(aim,-40);else freeze(aim)}],
  [1,5,'天河倒影','净化我方生命比例最低的两名伙伴，各回复 26% 生命并获得 25 点气势。',({low,cleanse,heal,energy})=>low.slice(0,2).forEach(v=>{cleanse(v);heal(v,.26);energy(v,25)})],
  [2,2,'古林摇篮','我方全员回复 12% 生命，生命比例最低的伙伴再获得 32% 生命护盾。',({friends,low,heal,shield})=>{friends.forEach(v=>heal(v,.12));shield(low[0],.32)}],
  [2,3,'惊蛰青藤','目标受 110% 伤害，我方全员获得 20 点气势。',({hit,aim,friends,energy})=>{hit(aim,1.1);friends.forEach(v=>energy(v,20))}],
  [2,4,'荆棘夜曲','敌方全体受 58% 伤害，实际扣除生命总量的 80% 用于治疗我方生命比例最低的伙伴。',({foes,low,hit,healBy})=>{const n=foes.reduce((s,v)=>s+hit(v,.58),0);healBy(low[0],n*.8)}],
  [2,5,'向阳风铃','净化我方全员并使各自接下来两次行动攻击提高 20%。',({friends,cleanse,boost})=>friends.forEach(v=>{cleanse(v);boost(v)})],
  [3,3,'九霄交响','敌方全体受 70% 伤害，并降低 20 点气势。',({foes,hit,energy})=>foes.forEach(v=>{hit(v,.7);energy(v,-20)})],
  [3,4,'霹雳摘月','驱散目标的攻击提升。目标受 160% 伤害，若驱散成功则改为 260%。',({aim,removeUp,hit})=>hit(aim,removeUp(aim)?2.6:1.6)],
  [3,5,'天光疾奏','合技搭档各获得 55 点气势和 15% 生命护盾。',({pair,shield,energy})=>pair.forEach(v=>{shield(v,.15);energy(v,55)})],
  [4,4,'无月回声','敌方全体接下来两次行动攻击降低 25%，并各受 50% 伤害。',({foes,hit,weaken})=>foes.forEach(v=>{weaken(v,2);hit(v,.5)})],
  [4,5,'日月同辉','目标受 165% 伤害，我方全员获得 9% 生命护盾。',({aim,hit,friends,shield})=>{hit(aim,1.65);friends.forEach(v=>shield(v,.09))}],
  [5,5,'极光守望','净化我方全员，获得 12% 生命护盾和 15 点气势。',({friends,cleanse,shield,energy})=>friends.forEach(v=>{cleanse(v);shield(v,.12);energy(v,15)})]
].map(([a,b,name,text,perform],i)=>({a,b,name,text,perform,i}));
const DUET_REWARDS=[[3,{coin:2400,fruit:9}],[9,{gem:60,shard:15}],[21,{gem:128,drink:15}]];
const duetScore=(a,b)=>DUETS.find(s=>s.a===Math.min(a,b)&&s.b===Math.max(a,b));
function validDuo(ids,team){
  return Array.isArray(ids)&&ids.length===2&&ids[0]!==ids[1]&&ids.every(id=>Number.isInteger(id)&&team.includes(id))?ids.slice():[];
}
function duoKeys(team,ids){
  const keys=ids.map(id=>team.find(u=>!u.side&&u.id===id&&u.alive)?.key);
  return keys.length===2&&keys[0]!==keys[1]&&keys.every(k=>k!=null)?keys:null;
}
const canPerform=u=>u.alive&&u.played&&!u.frozen;
function duetPair(d){
  if(!d.booked||d.duet!=null||d.result||d.enc.fixed)return null;
  const pair=d.booked.map(k=>d.get(k));
  if(pair.length!==2||pair[0]===pair[1]||pair.some(u=>!u?.alive||u.side)){
    d.booked=null;return null;
  }
  return pair;
}
function performDuet(d){
  const pair=duetPair(d);
  if(!pair||!pair.every(canPerform))return null;
  const [a,b]=pair,score=duetScore(a.e,b.e);
  const friends=d.team(0),foes=d.team(1);
  if(!foes.length)return null;
  const low=[...friends].sort((u,v)=>u.hp/u.max-v.hp/v.max||u.hp-v.hp);
  const aim=foes.find(u=>u.key===d.focus)||foes.reduce((u,v)=>ORD.indexOf(u.slot)<ORD.indexOf(v.slot)?u:v);
  const row=foes.filter(v=>Math.floor(v.slot/3)===Math.floor(aim.slot/3));
  const column=foes.filter(v=>v.slot%3===aim.slot%3);
  const attack=pair.reduce((n,u)=>n+u.atk*(u.up?1.2:1)*(u.weak?.75:1),0)/2;
  const e={type:'duet',pair:d.booked.slice(),score:score.i,skill:score.name,target:aim.key,ult:true,effects:[],fallen:[]};
  d.duet=score.i;d.booked=null;
  function share(record,n){
    if(n<=0)return;
    record[a.key]=(record[a.key]||0)+Math.ceil(n/2);
    record[b.key]=(record[b.key]||0)+Math.floor(n/2);
  }
  function hit(v,ratio){
    const shield=v.shield;
    const actual=d.hurt(e,v,attack*ratio*(v.exposed?1.3:1));
    share(d.dealt,actual+shield-v.shield);
    return actual;
  }
  function healBy(v,hp){
    const before=v.hp;d.heal(e,v,hp);share(d.healed,v.hp-before);
  }
  function energy(v,num){
    if(!v.alive)return;
    const before=v.mp;d.energy(v,num);
    if(before!==v.mp)d.effect(e,v,num<0?'bad':'nice','气势'+(num>0?'+':'')+(v.mp-before));
  }
  function weaken(v,turns=1){
    if(!v.alive)return;
    v.weak=Math.max(v.weak,turns);d.effect(e,v,'bad','虚弱');
  }
  function ignite(v){
    if(!v.alive)return;
    v.ember=Math.max(v.burn?v.ember:0,Math.round(attack*.32));v.burn=Math.max(v.burn,2);
    d.effect(e,v,'bad','灼烧');
  }
  function freeze(v){if(v.alive){v.frozen=1;d.effect(e,v,'bad','冰封')}}
  function removeUp(v){if(!v.up)return false;v.up=0;d.effect(e,v,'bad','驱散');return true}
  function boost(v){v.up=Math.max(v.up,2);d.effect(e,v,'nice','攻击↑')}
  score.perform({friends,foes,aim,pair,row,column,low,hit,energy,healBy,ignite,freeze,weaken,removeUp,boost,
    heal:(v,k)=>healBy(v,v.max*k),shield:(v,k)=>d.protect(e,v,v.max*k),cleanse:v=>d.cleanse(e,v)});
  d.stop();
  return d.publish(e);
}
function collectDuet(d,s=S){
  if(!d.result?.win||d.duet==null||d.enc.fixed||s.verses.includes(d.duet))return false;
  s.verses.push(d.duet);
  message('合技谱收录「'+DUETS[d.duet].name+'」　'+s.verses.length+' / '+DUETS.length,s);
  return true;
}

;
'use strict';
// A voyage beyond the main story. The two deck plans and the relay checkpoint
// are kept separately from the player's land formation and story stars.
const TIDE_REGIONS=['晴帆群礁','花火灯市','星落镜海'];
const TIDE_SHIPS=['绯帆号','碧潮号','月华号'];
const TIDE_CREWS=['晨风队','暮光队'];
const TIDE_LOAN=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14];
const TIDE_BLESSINGS=[
  ['留灯','全队生命 +18%，开场获得 8% 生命护盾'],
  ['扬帆','全队攻击 +12%，开场气势 +20']
];
const TIDE_ROLES=[
  ['澜音','远航船长','lanYin'],['希娅','风铃船长','xiya'],['书白','绘图员','shuBai'],['桂婆婆','制灯师','grandma']
];
const TIDE_LAWS=[
  ['顺风','双方每回合开始时额外获得 10 气势。'],
  ['珊瑚甲','每回合开始，双方前排获得 7% 生命的护盾。'],
  ['低潮','第 2 回合起，每轮让双方气势最高者失去 25 气势。'],
  ['灯影','每逢双数回合，双方生命比例最低者回复 12% 生命。'],
  ['鼓点','第 1、3、5 回合，双方后排首次行动的攻击提高 20%。'],
  ['飞花','每逢双数回合，双方净化全队异常。'],
  ['月蚀','每逢双数回合，双方失去现有护盾。'],
  ['流星','每逢双数回合，双方中排获得 30 气势。'],
  ['日月轮转','奇数回合双方前排获得 10% 生命护盾，偶数回合后排获得 25 气势。']
];
const TIDE_DOCKS=[
  // location / episode / chart position / level floor / weather / challengers
  ['白帆埠','寄给明天的船票',11,68,28,0,[7,1,5,10]],
  ['珊瑚拱门','海水退到昨天',11,30,29,1,[38,20,28,7,8]],
  ['望风台','没画完的岛',26.7,30,30,2,[43,6,3,12,14]],
  ['回信灯塔','两束光',26.7,68,31,1,[10,7,1,23,5],[42,38,43,28,20]],
  ['听鼓洲','慢半拍',42.2,68,33,4,[45,13,3,8,27]],
  ['一碗巷','第十一个碗',42.2,30,34,5,[44,9,2,36,31]],
  ['梅花小庙','灯纸背面',57.8,30,35,3,[45,35,15,26,23]],
  ['万灯楼','把名字念出来',57.8,68,36,4,[31,45,14,18,19],[44,40,15,45,13]],
  ['登月阶','去往海底的楼梯',73.3,68,38,7,[47,32,37,11,34]],
  ['紫晶湾','倒着走的人',73.3,30,39,6,[25,39,16,47,5]],
  ['刻星仪','空白的收信人',89,30,40,8,[46,17,41,14,42]],
  ['月轮宫','下一班船',89,68,42,8,[47,16,39,42,27],[46,44,42,45,47]]
].map(([port,name,x,y,lv,law,first,second],i)=>({port,name,x,y,lv,law,first,second,i,z:Math.floor(i/4),relay:!!second}));
const TIDE_BOTTLES=[
  [5,48,'桅杆下','船票用海水泡过会透出另外一行字。那行字说，今天是希娅学会打第一个绳结的日子。'],
  [19,18,'纸上航线','最初，书白只会画一条直线。他怕一转弯，等在港口的人就看不见他的船了。'],
  [19,77,'一点蓝','澜音在灯塔下给绘图员缝了一条蓝围巾。她说，人要有一种能让远处的朋友一下子认出的颜色。'],
  [34.5,28,'值夜人','夜深了，敲鼓的精灵打了个哈欠。给它披上围巾的人，坐下来替它敲到了天亮。'],
  [50,49,'两份面','桂婆婆总多下一份面。那位送信的年轻人说自己吃过了，眼睛却盯着碗里的荷包蛋。'],
  [50,80,'最小的灯','有个孩子请书白把灯挂低一点。他蹲下来问，低到哪里？孩子伸手，刚好摸到他的衣角。'],
  [65.5,66,'有去无回','在月光下，九百九十九张船票上的收信人都清清楚楚。负责送票的那双手却开始变透明。'],
  [81,18,'蓝围巾','连星星都有自己的站名。希娅拿起粉笔，在最后一站旁边画了一条弯弯的蓝围巾。'],
  [95,47,'第一千张','螺壳里夹着一张空船票。写下一个名字，他就能带着属于他的那段日子上船。']
];
const tideZone=i=>Math.floor(i/4);
const tideReady=(s=S)=>progress(s)===STORY.length;
const tideDone=(s=S)=>s.tide.stars.filter(Boolean).length;
const tideCount=(z,s=S)=>s.tide.shells.filter(i=>Math.floor(i/3)===z).length;
const tideBottleOpen=(i,s=S)=>!!TIDE_BOTTLES[i]&&!!s.tide.stars[Math.floor(i/3)*4+i%3];
const tideCanSail=(i,s=S)=>Number.isInteger(i)&&!!TIDE_DOCKS[i]&&tideReady(s)&&i<=tideDone(s);
const tideLead=(s=S)=>s.tide.pass?.i??Math.min(tideDone(s),11);
const tideCast=(i,s=S)=>tideCanSail(i,s)&&(!s.tide.pass||s.tide.pass.i===i)&&!!s.tide.crews;
const tideSlots=plan=>ORD.map(k=>plan.team[k]).filter(id=>id!==null);
const tideCaption=i=>String(1+tideZone(i))+'-'+(i%4+1);
const tideEnding=t=>[3,7,11].filter(i=>t.choices[i]===1).length>=2?2:1;
const tideBonus=(s=S)=>tideDone(s)===12&&s.tide.shells.length===9;
function blankVoyage(){
  return {welcomed:false,ship:0,x:7,y:49,stars:Array(12).fill(0),choices:Array(12).fill(-1),shells:[],crews:null,pass:null,endings:[]};
}
function tideRoster(s=S){
  const owned=Object.keys(s.pets).map(Number).sort((a,b)=>s.pets[b].lv-s.pets[a].lv||a-b);
  return [...new Set([...owned,...TIDE_LOAN])];
}
function tideAuto(available,tact){
  const roles=['守卫','强攻','治愈','灵术','辅助'];
  const ids=roles.map(role=>available.find(i=>SPECIES[i].role===role)).filter(i=>i!=null);
  const chosen=[...new Set([...ids,...available])].slice(0,5),team=Array(9).fill(null);
  const slots=TACTICS[tact][3];
  // Match forward spots to guards and the rear to healers.
  const order={'守卫':0,'强攻':1,'奇袭':2,'灵术':3,'辅助':4,'治愈':5};
  chosen.sort((a,b)=>order[SPECIES[a].role]-order[SPECIES[b].role]);
  const places=slots.slice().sort((a,b)=>b%3-a%3||Math.abs(a-4)-Math.abs(b-4));
  chosen.forEach((id,i)=>{team[places[i]]=id});
  return {tact,team};
}
function freshCrews(s=S){
  const roster=tideRoster(s);
  const morning={team:s.team.slice(),tact:s.tact};
  for(const id of roster){
    if(tideSlots(morning).length>=5)break;
    if(!morning.team.includes(id))morning.team[ORD.find(i=>morning.team[i]===null)]=id;
  }
  return [morning,tideAuto(roster.filter(id=>!morning.team.includes(id)),0)];
}
function readCrews(raw,s){
  const used=new Set(),roster=tideRoster(s);
  const crews=[0,1].map(i=>{
    const p=raw?.[i];if(!p||!Array.isArray(p.team)||!Number.isInteger(p.tact)||!TACTICS[p.tact])return null;
    const team=range(9).map(k=>{
      const id=p.team[k];if(!roster.includes(id)||used.has(id))return null;
      used.add(id);return id;
    });
    return team.filter(id=>id!=null).length===5?{team,tact:p.tact}:null;
  });
  return crews.every(Boolean)?crews:null;
}
function restoreTide(s,raw){
  if(!raw||!tideReady(s))return;
  const t=s.tide;
  for(let i=0;i<12;i++){
    const n=raw.stars?.[i];
    if(!Number.isInteger(n)||n<=0)break;
    t.stars[i]=Math.min(3,n);t.choices[i]=Number(raw.choices?.[i]===1);
  }
  t.welcomed=!!t.stars[0]||raw.welcomed===true;
  if(!t.welcomed)return;
  if(Number.isInteger(raw.ship))t.ship=clamp(raw.ship,0,Math.min(2,Math.floor(tideDone(s)/4)));
  if(Number.isFinite(raw.x)&&Number.isFinite(raw.y)){
    t.x=clamp(raw.x,3.5,96.5);t.y=clamp(raw.y,16,84);
  }
  t.shells=Array.isArray(raw.shells)?[...new Set(raw.shells.slice(0,24).filter(i=>Number.isInteger(i)&&tideBottleOpen(i,s)))]:[];
  t.crews=readCrews(raw.crews,s);
  const p=raw.pass;
  if(t.crews&&p&&tideCanSail(p.i,s)&&TIDE_DOCKS[p.i].relay&&[1,2,3].includes(p.star)&&[0,1].includes(p.choice))
    t.pass={i:p.i,star:p.star,choice:p.choice};
  t.crews??=freshCrews(s);
  if(tideDone(s)===12){
    if(Array.isArray(raw.endings))t.endings=[...new Set(raw.endings.slice(0,12).filter(i=>i===1||i===2||i===3&&tideBonus(s)))];
    const latest=tideEnding(t);if(!t.endings.includes(latest))t.endings.push(latest);
  }
}
function tideBegin(s=S){
  if(!tideReady(s))return false;
  s.tide.welcomed=true;s.tide.crews??=freshCrews(s);
  return true;
}
function tideMembers(plan,lv,choice,s=S){
  const bonus=choice===0?{vitality:1.18}:choice===1?{force:1.12}:{};
  const formation={...s,tact:plan.tact};
  return ORD.filter(k=>plan.team[k]!==null).map(k=>{
    const id=plan.team[k],original=s.pets[id];
    const p={...(original||petNew()),t:2,lv:Math.max(lv,original?.lv||0)};
    const u=unit(id,p,k,0,formation,bonus);
    if(choice===1)u.mp=Math.min(100,u.mp+20);
    u.borrowed=!original;return u;
  });
}
function tideEncounter(i,choice,s=S){
  if(!tideCast(i,s)||![0,1].includes(choice))return null;
  const port=TIDE_DOCKS[i],t=s.tide,phase=t.pass?1:0;
  if(t.pass)choice=t.pass.choice;
  const crew=port.relay?phase:i%4===1?1:0;
  const {lv,z,relay}=port,layout=positions[(i+phase)%positions.length];
  const group=phase?port.second:port.first;
  const enemies=group.map((id,j)=>{
    const boss=j===0&&(i%4===2||phase===1);
    const factor=.83+.011*i+(phase?.035:0);
    return unit(id,{lv,t:2},layout[j],1,null,{factor,boss,vitality:boss?1.44:1,force:boss?1.05:1,energy:boss?75:50});
  });
  const plan=t.crews[crew],team=tideMembers(plan,lv,choice,s);
  const first=!t.stars[i],law=(port.law+(phase&&z<2?1:0))%TIDE_LAWS.length;
  const gift=first?{coin:2300+180*i,gem:relay?60:19,shard:relay?16:8,drink:relay?10:4}:{coin:460+lv*4,fruit:5};
  const enc={kind:'tide',i,lv,area:0,name:'镜潮航记',code:tideCaption(i),first,port,phase,crew,choice,law,
    title:port.port+(relay?' · '+(phase?'后段':'前段'):''),scene:'tidePort'+z,guard:-1,
    boss:relay||i%4===2,bonusShield:(choice===0?.08:0)+(t.pass?.star||0)*.05,
    enemies,gift,skillTip:TIDE_LAWS[law][0]+' · '+TIDE_LAWS[law][1],sailors:team.map(u=>u.id)};
  return {enc,team};
}
function applyTide(d,e){
  const {law,bonusShield}=d.enc,r=d.round;
  if(r===1&&bonusShield)for(const u of d.team(0))d.protect(e,u,u.max*bonusShield);
  for(const side of [0,1]){
    const all=d.team(side);
    switch(law){
      case 0:for(const u of all)d.energy(u,10);break;
      case 1:for(const u of all)if(u.slot%3===2)d.protect(e,u,u.max*.07);break;
      case 2:if(r>1)d.energy(all.sort((a,b)=>b.mp-a.mp)[0],-25);break;
      case 3:if(!(r%2)){
        const u=all.sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];d.heal(e,u,u.max*.12);
      }break;
      case 4:if(r%2&&r<=5)for(const u of all)if(u.slot%3===0)u.up=Math.max(1,u.up);break;
      case 5:if(!(r%2))for(const u of all)d.cleanse(e,u);break;
      case 6:if(!(r%2))for(const u of all)u.shield=0;break;
      case 7:if(!(r%2))for(const u of all)if(u.slot%3===1)d.energy(u,30);break;
      case 8:for(const u of all){
        if(r%2&&u.slot%3===2)d.protect(e,u,u.max*.1);
        if(!(r%2)&&u.slot%3===0)d.energy(u,25);
      }break;
    }
  }
}
// Award at the last leg only. A failed second leg retains the first crew's
// result, so formation changes to that crew are locked until the relay ends.
function finishSailing(enc,result,s=S){
  const t=s.tide,i=enc.i,{z,relay}=enc.port;
  if(enc.settled||!result.win||!tideCast(i,s)||Number(!!t.pass)!==enc.phase)return null;
  enc.settled=true;
  const rating=1+Number(!result.losses)+Number(result.round<=6);
  if(relay&&!enc.phase){
    t.pass={i,star:rating,choice:enc.choice};
    return {part:true,rating};
  }
  const first=!t.stars[i],stars=relay?Math.min(t.pass.star,rating):rating;
  t.stars[i]=Math.max(t.stars[i],stars);t.choices[i]=enc.choice;
  t.pass=null;
  const gift={...enc.gift},lv=enc.lv,levels=[],exp=100+lv*20;
  const ids=relay?t.crews.flatMap(tideSlots):enc.sailors;
  for(const id of ids)if(s.pets[id]){
    const p=s.pets[id],change=giveXp(p,exp);
    if(change)levels.push({id,lv:p.lv});
  }
  const before=heroLv(s);
  s.xp+=first?120:30;
  if(heroLv(s)>before)gift.gem=(gift.gem||0)+5;
  addItems(gift,s);countStat('wins',1,s);countStat('tide',1,s);
  let newPet=null,ship=null,ending=0;
  if(relay&&first){
    const id=42+z*2;
    if(!s.pets[id]){s.pets[id]=petNew(lv);newPet=id}
    if(z<2)ship=z+1;
  }
  if(relay&&tideDone(s)===12){
    const next=tideEnding(t);
    if(!t.endings.includes(next)){t.endings.push(next);ending=next}
  }
  message('镜潮航记 · '+enc.port.name+'　'+stars+' 星'+(newPet!=null?'，与'+pname(newPet)+'结契！':''),s);
  return {part:false,rating,stars,newPet,ship,first,gift,levels,exp,ending};
}
function pickTideShell(i,s=S){
  const t=s.tide;
  if(!tideReady(s)||!t.welcomed||!Number.isInteger(i)||!tideBottleOpen(i,s)||t.shells.includes(i))return null;
  t.shells.push(i);
  const z=Math.floor(i/3),id=43+2*z,gift={coin:1100,shard:5};
  const newPet=tideCount(z,s)===3&&!s.pets[id]?id:null;
  if(newPet!==null)s.pets[id]=petNew(TIDE_DOCKS[z*4].lv);
  addItems(gift,s);message('拾起漂流螺「'+TIDE_BOTTLES[i][2]+'」',s);
  return {gift,newPet};
}

;
'use strict';
// Gate spirits are independent combatants. They do not belong to the pet
// roster, enter a saved formation, collect XP, or change initial initiative.
const GATES=[
  {
    name:'炽冠虎',role:'强攻',gate:'燃灯之门',normal:'踏火',skill:'焚金回响',
    effect:'主目标受 184% 伤害并灼烧两次，竖列其余敌人受 58% 伤害。',
    echo:'山谷最冷的夜里，它把尾巴上的小火苗分给每一座屋子。直到天亮，最后一盏灯才回到它的身边。',
    voice:'别担心火会熄。我把一颗火种留在了你的铃里。',line:'借一缕火，照亮归途。',
    level:7,min:[3,4,10],bands:[[6,2,9],[9,0,7],[15,0,19,23]],
    law:['炉心','前两回合，炽冠虎行动前有攻击提升。'],color:'#ff8134'
  },{
    name:'潮琴鲸',role:'守卫',gate:'潮音之门',normal:'弦音',skill:'碧海协奏',
    effect:'对同一横行的敌人造成 122% 伤害，全队获得各自生命上限 13% 的护盾。',
    echo:'它背上的琴只有六根弦。想听最后一个音，要把耳朵贴在同伴的胸口。',
    voice:'潮声里还藏着一个音。下次浪花翻起的时候，咱们一起听。',line:'海的深处，有一首摇篮曲。',
    level:10,min:[5,7,13],bands:[[3,7,10],[1,7,8,12],[42,1,10,27]],
    law:['海雾','每回合开始时，敌方前排获得 10% 生命护盾。'],color:'#55dfff'
  },{
    name:'春翎兔',role:'治愈',gate:'新芽之门',normal:'叶铃',skill:'春风裁梦',
    effect:'净化生命比例最低的三位同伴，各治疗 125% 攻击，最虚弱的一位再获得 30 气势。',
    echo:'春翎兔总爱把花开在旧屋的屋檐上。若是门口也长出一排小花，就说明有人要回家了。',
    voice:'你鞋底还带着故乡的泥呀。下次路过，我们去看看它开的花。',line:'花知道你来时的路。',
    level:15,min:[10,12,18],bands:[[10,6,2,8],[6,12,24,35],[33,6,35,5]],
    law:['繁花','双数回合开始时，敌方最虚弱者回复 18% 生命。'],color:'#84fcb3'
  },{
    name:'霆羽狮鹫',role:'奇袭',gate:'飞电之门',normal:'掠风',skill:'雷翼穿云',
    effect:'打击生命比例最低的两名敌人，各造成 152% 伤害。击破护盾时额外降低 30 气势。',
    echo:'每响一声雷，它就会在云上转个弯。第一位和它同行的邮差，就这样画出了今天的航线。',
    voice:'上来吧！这一趟的邮袋很轻，正好带你去追一场雷雨。',line:'风往哪儿吹，我们就往哪儿飞。',
    level:20,min:[15,17,22],bands:[[1,3,13,8],[8,13,26,45],[8,13,22,45]],
    law:['雷阵','第 2、4、6 回合，敌方后排额外获得 35 气势。'],color:'#ffdf49'
  },{
    name:'织夜灵犬',role:'灵术',gate:'夜幕之门',normal:'星芒',skill:'月隐无声',
    effect:'敌方全体受 87% 伤害，气势降低 20。驱散主目标的攻击提升。',
    echo:'从前，孩子们忘在梦里的东西没有地方可去。它便把它们系在尾巴上，于是天空有了第一条银河。',
    voice:'铃铛响了。我该去接下一场梦了。你要同我一道来吗？',line:'月亮替你收好每一个梦。',
    level:25,min:[20,22,25],bands:[[5,4,16,21],[11,16,34,37],[11,16,39,47]],
    law:['暗流','双数回合开始时，我方气势最高的精灵失去 25 气势。'],color:'#d5a2ff'
  },{
    name:'曦羽龙',role:'辅助',gate:'晨曦之门',normal:'闪光',skill:'天光初绽',
    effect:'打击主目标 168%，为全队驱散灼烧并各增加 25 气势。',
    echo:'天空没有颜色的那天，曦羽龙把翅膀借给了太阳。等它收回羽毛，每一根上面都多了一点别人的颜色。',
    voice:'星门的钥匙一直在你手里呀。它就是你第一次为同伴摇响的铃。',line:'把今天的第一束光送给你。',
    level:30,min:[25,25,25],bands:[[4,14,17,27],[17,23,27,41],[17,23,41,46]],
    law:['朝晖','每逢奇数回合，敌方净化全部异常。'],color:'#ffeda6'
  }
].map((g,i)=>({...g,i,e:i,base:ROLES[g.role],image:'gateBeast'+i,painting:'gateSpell'+i}));
const GATE_LESSONS=['初　遇','契　约','共　鸣'];
const GATE_NAMES=['初遇','契约','共鸣'];
const GATE_STAGES=['借用契灵，学会打开星门','迎战门后的守护者，获胜即可缔约','和契灵一起战胜它最强的倒影'];
const GATE_BATTLES=['story','wild','tower','rival','legend','tale','maze','titan','gate'];
const spiritSpec=u=>u.keeper!=null?KEEPERS[u.keeper]:u.spirit==null?SPECIES[u.id]:GATES[u.spirit];
const regularParty=d=>d.team(0).filter(u=>!u.summoned);
const gateCount=(stage=2,s=S)=>s.gate.marks.filter(v=>v>=stage).length;
const blankGates=()=>({marks:Array(6).fill(0),calls:Array(6).fill(0),bound:-1,lead:-1,place:4});
function restoreGates(s,raw){
  if(!raw)return;
  const g=s.gate;
  for(const v of GATES){
    const n=raw.marks?.[v.i],uses=raw.calls?.[v.i];
    if(Number.isInteger(n))g.marks[v.i]=clamp(n,0,v.min.filter(x=>x<=progress(s)).length);
    if(g.marks[v.i]>=2&&Number.isInteger(uses))g.calls[v.i]=clamp(uses,0,1000000);
  }
  if(Number.isInteger(raw.bound)&&g.marks[raw.bound]>=2)g.bound=raw.bound;
  if(Number.isInteger(raw.lead)&&s.pets[raw.lead])g.lead=raw.lead;
  if(Number.isInteger(raw.place))g.place=clamp(raw.place,0,8);
}
function gateEnabled(i,s=S){
  if(!Number.isInteger(i)||i<0||i>=18)return false;
  const e=Math.floor(i/3),j=i%3;
  return s.gate.marks[e]>=j&&progress(s)>=GATES[e].min[j];
}
function gateSlot(team,place){
  const empty=ORD.filter(k=>!team.some(u=>u.slot===k));
  return empty.includes(place)?place:empty[0];
}
function gateSetup(team,enc,s=S){
  if(!GATE_BATTLES.includes(enc.kind)||enc.fixed||!team.length)return null;
  const g=s.gate;
  const trial=enc.kind==='gate'&&enc.lesson===0;
  const echo=enc.kind==='gate'&&enc.lesson===2;
  const e=trial||echo?enc.e:g.bound;
  if(!GATES[e]||!trial&&g.marks[e]<2)return null;
  const lead=trial||echo&&(g.bound!==e||!team.some(u=>u.id===g.lead))?-1:g.lead;
  if(lead!==-1&&!team.some(u=>u.id===lead))return null;
  const place=gateSlot(team,g.place);
  if(place==null)return null;
  return {e,lead,place,trial,rank:g.marks[e]===3?2:1};
}
function gateUnit(e,lv,slot,side,mod){
  const g=GATES[e];
  const u=unit(100+e,{lv,t:2},slot,side,null,{...mod,template:g});
  return {...u,faceKey:g.image,unitName:g.name,spirit:e};
}
function dormantGuest(team,setup){
  const {e,place,lead,rank}=setup;
  const p=team.find(u=>u.id===lead);
  const lv=p?.lv||Math.round(total(team.map(u=>u.lv))/team.length);
  const subject=gateUnit(e,lv,place,0,{factor:rank===2?1.05:.90,energy:100});
  return {...subject,hp:0,alive:false,summoned:true,dormant:true,guide:lead,rank};
}
function wakeGuest(duel){
  const key=duel.gateQueue;
  duel.gateQueue=null;
  const source=duel.get(key),u=duel.all.find(v=>v.dormant);
  if(!source?.alive||!u||!duel.team(1).length)return null;
  u.dormant=false;u.alive=true;u.hp=u.max;u.guide=source.id;
  u.entered=duel.round;duel.queue.unshift(u.key);
  const ev={type:'arrival',actor:u.key,host:key,skill:'星门召唤',effects:[],fallen:[]};
  duel.effect(ev,u,'nice','应召而来');
  return duel.publish(ev);
}
function gateRule(duel,ev){
  const {e,lesson}=duel.enc,r=duel.round;
  if(!lesson)return;
  const enemy=duel.team(1);
  const spirit=enemy.find(u=>u.spirit===e);
  switch(e){
    case 0:if(r<=2&&spirit)spirit.up=Math.max(1,spirit.up);break;
    case 1:for(const u of enemy)if(u.slot%3===2)duel.protect(ev,u,u.max*.1);break;
    case 2:if(r%2===0){
      const v=enemy.sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];duel.heal(ev,v,v.max*.18,spirit)
    }break;
    case 3:if(r%2===0&&r<=6)for(const v of enemy)if(v.slot%3===0)duel.energy(v,35);break;
    case 4:if(r%2===0)duel.energy(duel.team(0).sort((a,b)=>b.mp-a.mp)[0],-25);break;
    case 5:if(r%2)for(const v of enemy)duel.cleanse(ev,v);break;
  }
}
function spiritSpell(d,ev,u,{hit,ignite,primary,column,line,low,foes,allies,weakFirst,atk}){
  switch(u.spirit){
    case 0:hit(primary,1.84);ignite(primary,2);for(const v of column)if(v!==primary)hit(v,.58);break;
    case 1:for(const v of line)hit(v,1.22);for(const v of allies)d.protect(ev,v,v.max*.13);break;
    case 2:{
      ev.target=low[0].key;
      for(const v of low.slice(0,3)){d.cleanse(ev,v);d.heal(ev,v,atk*1.25,u)}
      d.energy(low[0],30);d.effect(ev,low[0],'nice','气势↑');break;
    }
    case 3:{
      const targets=foes.sort(weakFirst).slice(0,2);ev.target=targets[0].key;
      for(const v of targets){
        const armor=v.shield;hit(v,1.52);
        if(armor>0&&v.alive&&!v.shield){d.energy(v,-30);d.effect(ev,v,'bad','气势↓')}
      }break;
    }
    case 4:
      if(primary.up){primary.up=0;d.effect(ev,primary,'bad','驱散')}
      for(const v of foes){hit(v,.87);if(v.alive)d.energy(v,-20)}break;
    case 5:
      hit(primary,1.68);
      for(const v of allies){v.burn=0;d.energy(v,25);d.effect(ev,v,'nice','气势↑')}break;
  }
}
function gateEncounter(i,s=S){
  const e=Math.floor(i/3),g=GATES[e],lesson=i%3;
  if(!g)return null;
  const lv=lesson===2?30:lesson===1?g.level+1:g.level;
  const scale=lesson===0?.76:lesson===1?.86:.94;
  const ids=g.bands[lesson],layout=positions[(e+lesson)%positions.length];
  const team=ORD.filter(k=>s.team[k]!=null).map(k=>{
    const id=s.team[k],p=s.pets[id];
    // Standardized levels for the final trial; own runes, bonds and training stay.
    return unit(id,{...p,lv:lesson===1?Math.max(p.lv,lv):lv,t:2},k,0,s);
  });
  const enemies=ids.map((id,j)=>unit(id,{lv,t:2},layout[j+1],1,null,{factor:scale}));
  if(!lesson&&team.length)team[0].mp=100;
  if(lesson)enemies.unshift(gateUnit(e,lv,layout[0],1,{boss:true,vitality:lesson===2?1.82:1.46,energy:lesson===2?100:75,factor:scale}));
  const first=s.gate.marks[e]<=lesson;
  const gift=first?[{coin:1350,shard:5,fruit:6},{coin:2500,drink:4,gem:25},{coin:4500,shard:15,gem:55}][lesson]:{coin:480,fruit:4};
  const tip=lesson?g.law.join(' · '):'首位伙伴以满气势开场。释放绝技后，'+g.name+' 就会入场。';
  const enc={kind:'gate',i,e,lesson,name:'星门试炼',title:g.gate+' · '+GATE_NAMES[lesson],code:(e+1)+'-'+(lesson+1),first,lv,area:0,
    guard:-1,boss:!!lesson,scene:'gateHall',enemies,gift,skillTip:tip,partyIds:team.map(u=>u.id)};
  return {enc,team};
}
function noteSpirit(f,s=S){
  if(!f.duel.result?.win||!f.enc.guest||f.enc.guest.trial||f.notedGate)return false;
  const u=f.duel.all.find(v=>v.summoned&&!v.dormant);
  if(!u)return false;
  f.notedGate=true;s.gate.calls[u.e]++;return true;
}
function gateClear(enc,s=S){
  if(enc.settled||!gateEnabled(enc.i,s))return null;
  enc.settled=true;
  const {lesson,e,gift,first}=enc,g=GATES[e],marks=s.gate.marks;
  marks[e]=Math.max(marks[e],lesson+1);
  const exp=80+enc.lv*17;
  addItems(gift,s);countStat('wins',1,s);countStat('gate',1,s);
  for(const id of enc.partyIds)giveXp(s.pets[id],exp);
  const lv=heroLv(s);s.xp+=first?85:25;
  if(heroLv(s)>lv){addItems({gem:5},s);gift.gem=(gift.gem||0)+5}
  if(first)message(g.gate+' · '+[g.name+' 记住了你的铃音。','与 '+g.name+' 缔结契约！',g.name+' 的共鸣之力已解锁！'][lesson],s);
  return {first,lesson,e,gift,exp};
}

function gatePreset(s=S,raw=s.gate){
  const bound=Number.isInteger(raw?.bound)&&s.gate.marks[raw.bound]>=2?raw.bound:-1;
  const lead=Number.isInteger(raw?.lead)&&s.pets[raw.lead]?raw.lead:-1;
  const place=Number.isInteger(raw?.place)?clamp(raw.place,0,8):4;
  return {bound,lead,place};
}

;
'use strict';
// A visitor is always a snapshot. The compact format is deliberately built
// from an allowlist and has no account, platform, slot, clock or inventory data.
const FRIEND_MAX=12;
const PAL_LINES=[
  '我带了两张船票。一起去看云海吗？','踏上甲板前，先听一听风的声音。','等到满天星星时，我们再来比一场吧！',
  '我在船舱里留了茶和小点心。','下一座岛应该有你喜欢的精灵。','不赶时间的话，一起走回广场吧。',
  '邮包里藏了一颗会哼歌的种子。','我在追一朵云。它游得比鱼还快！','等你翻到最后一页，就知道我为什么出发了。'
];
const palGrid=(ids,places)=>range(9).map(i=>ids[places.indexOf(i)]??null);
function islandPal(i,name,job,level,cover,tact,ids,atCells,home,guests,flip){
  const team=palGrid(ids,atCells);
  const forms=Object.fromEntries(guests.map((id,j)=>[id,[2,1,0,1][j]]));
  const spots=range(28).map(k=>{
    const v=home[k];
    return v==='x'?16:typeof v==='string'?17+guests[+v]:v??null;
  });
  return {name,job,level,cover,tact,team,forms,followed:guests[0],worn:[],spots,flip,phrase:i+6,look:i+4,local:true};
}
const ISLAND_PALS=[
  islandPal(0,'棠梨','见习云邮员',8,0,1,[6,0,2,1,8],[5,2,6,4,0],
    [5,6,null,0,null,2,3, null,'1',null,1,null,'2',null, null,7,'0','x',null,14,9, null,null,null,15,null,null,null],[0,1,8],[7,18]),
  islandPal(1,'风屿','追云测绘师',26,2,5,[7,9,13,10,3],[2,8,4,0,6],
    [4,5,12,null,9,8,6, null,null,null,10,null,'1',null, null,'0',null,'x',null,3,null, 2,null,null,null,'2',null,null],[13,7,10],[8,9,3,27]),
  islandPal(2,'栖白','星河抄写员',45,5,3,[33,17,44,41,25],[5,2,1,3,6],
    [11,4,null,13,null,14,5, null,'1',null,null,'0',null,null, 6,null,1,'x',null,0,2, null,null,'2',null,15,null,'3'],[44,33,25,41],[0,14,5,58])
];
function freshFriends(){
  return {book:[],walk:-1,phrase:0,cover:0,stamps:range(6).map(()=>0),wins:0,visits:0};
}
const palCount=(s=S)=>s.friends.stamps.filter(Boolean).length;
const palStars=(s=S)=>total(s.friends.stamps);
function palPic(p){return p.look>=4?'pal'+(p.look-4):lookKey(p.look)}
function palPet(p,id,t=p.forms[id]??2){
  return p.worn.includes(id)?'suit'+id+t:ppic(id,t);
}
function myPassport(s=S){
  const r=s.cabin;
  const guests=r.spots.filter(n=>n>16).map(n=>n-17);
  const show=[...new Set([...guests,s.followed])];
  return {name:s.name,level:heroLv(s),look:s.look,phrase:s.friends.phrase,cover:s.friends.cover,
    followed:s.followed,tact:s.tact,team:s.team.slice(),spots:r.spots.slice(),
    flip:r.spots.filter(i=>i!==null&&r.flip.includes(i)),
    worn:range(3).filter(i=>(show.includes(i)||s.team.includes(i))&&s.cup.worn.includes(i)),
    forms:Object.fromEntries(show.map(id=>[id,s.pets[id].t]))};
}
// 16-bit checksum for detecting transcription errors. The decoder also
// verifies every field and rebuilds the card before accepting it.
function palCheck(bytes){
  let crc=65535;
  for(const b of bytes){
    crc^=b;
    for(let k=0;k<8;k++)crc=(crc>>>1)^((crc&1)?40961:0);
  }
  return crc;
}
function palCode(p){
  if(!p||p.local)return '';
  const name=[...new TextEncoder().encode(p.name)];
  const data=[name.length,...name,p.level,p.look,p.phrase,p.cover,p.tact,p.followed,p.forms[p.followed],
    p.worn.reduce((n,i)=>n|1<<i,0),...p.team.map(id=>id===null?0:id+1)];
  for(const n of p.spots)data.push(n===null?0:n+1+(p.flip.includes(n)?128:0));
  for(const n of p.spots)if(n>16)data.push(p.forms[n-17]);
  const sum=palCheck(data);
  return 'XH1-'+btoa(String.fromCharCode(...data,sum&255,sum>>>8)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function readPalCode(token){
  if(typeof token!=='string'||token.length>384)return null;
  const text=token.replace(/\s/g,'');
  if(!/^XH1-[\w-]{64,120}$/.test(text))return null;
  try{
    const bytes=Array.from(atob(text.slice(4).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
    const sum=bytes.pop()*256+bytes.pop();
    if(sum!==palCheck(bytes))return null;
    let i=0;
    const next=(max,min=0)=>{
      if(i>=bytes.length||bytes[i]>max||bytes[i]<min)throw new Error('名片格式错误');
      return bytes[i++];
    };
    const n=next(32,1);
    const s=new TextDecoder('utf-8',{fatal:true}).decode(new Uint8Array(bytes.slice(i,i+n)));i+=n;
    if(s!==cleanName(s)||!s)return null;
    const p={name:s,level:next(60,1),look:next(3),phrase:next(PAL_LINES.length-1),cover:next(5),tact:next(7),followed:next(47)};
    p.forms={[p.followed]:next(2)};
    const mask=next(7);
    p.worn=range(3).filter(k=>mask&(1<<k));
    p.team=range(9).map(()=>next(48)||null).map(v=>v===null?null:v-1);
    const ids=p.team.filter(v=>v!==null);
    if(!ids.length||ids.length>5||new Set(ids).size!==ids.length)return null;
    p.flip=[];
    const seen=new Set();
    p.spots=range(28).map(()=>{
      const b=next(193);
      if(!b)return null;
      const item=(b&127)-1;
      if(item<0||item>64||seen.has(item))throw new Error('船舱布局错误');
      if(b&128)p.flip.push(item);
      seen.add(item);return item;
    });
    const visitors=p.spots.filter(k=>k>16);
    if(!seen.has(16)||visitors.length>4)return null;
    for(const k of visitors)p.forms[k-17]=next(2);
    if(i!==bytes.length||p.worn.some(id=>p.forms[id]==null&&!ids.includes(id)))return null;
    return palCode(p)===text?p:null;
  }catch{return null}
}
function restoreFriends(s,raw){
  if(!raw)return;
  const a=s.friends;
  const safe=(n,max=1000000)=>Number.isInteger(n)?clamp(n,0,max):0;
  const seen=new Set();
  const source=Array.isArray(raw.book)?raw.book.slice(0,FRIEND_MAX):[];
  let follow=-1;
  for(const [i,code] of source.entries()){
    const p=readPalCode(code);if(!p)continue;
    const packed=palCode(p);
    if(seen.has(packed))continue;
    if(raw.walk===i+3)follow=3+a.book.length;
    seen.add(packed);a.book.push(packed);
  }
  a.walk=Number.isInteger(raw.walk)&&raw.walk>=0&&raw.walk<3?raw.walk:follow;
  a.phrase=safe(raw.phrase,PAL_LINES.length-1);
  a.cover=safe(raw.cover,5);
  a.stamps=a.stamps.map((_,i)=>safe(raw.stamps?.[i],3));
  for(let i=1;i<a.stamps.length;i++)if(!a.stamps[i-1])a.stamps[i]=0;
  a.wins=safe(raw.wins);a.visits=safe(raw.visits);
}
function friendAt(i,s=S){
  if(!Number.isInteger(i)||i<0)return null;
  return i<3?ISLAND_PALS[i]:readPalCode(s.friends.book[i-3]);
}
function friendsList(s=S){
  return [...ISLAND_PALS,...s.friends.book.map(readPalCode)];
}

;
'use strict';
// The passenger list has its own positions and five unique tickets.
// Even when two owners bring the same species they are separate fighters.
const KEEPERS=[
  {name:'钟轮狮王',e:0,role:'强攻',normal:'狮爪',skill:'正午鸣钟',
    effect:'对主目标造成 175% 伤害并灼烧两次。同一横行的其余对手各受 80% 伤害。',tip:'别让脆弱的伙伴站在狮王正前方。'},
  {name:'霆空飞鳐',e:3,role:'奇袭',normal:'飞掠',skill:'雷涌潮汐',
    effect:'攻击生命比例最低的两名目标，各受 148% 伤害并失去 25 气势。',tip:'带上治愈伙伴，用接力护盾照顾残血队友。'},
  {name:'万花青鸾',e:2,role:'灵术',normal:'翎光',skill:'芳庭万象',
    effect:'全体对手受到 86% 伤害。为自己和生命比例最低的一名队友回复 70% 攻击的生命。',tip:'先集火青鸾，它会为队友治疗。'}
].map((a,i)=>({...a,base:ROLES[a.role],image:'watch'+i}));
const WATCHES=[
  ['失约的钟声',0,[2,9],.72,1.63,'午钟响了两声，第三声却在另一条船上。轮到你们接棒啦！'],
  ['逆风送信',1,[1,8,10],.77,1.67,'乌云正下着一场小雨。飞鳐掀起的风把最后一封信吹进了窗口。'],
  ['花羽降落',2,[6,12,5],.81,1.81,'脚步走到哪里，甲板就在哪里长出小草。旅客们纷纷脱下了鞋。'],
  ['双子的日晷',0,[28,7,31,11],.85,1.95,'两只影子对在了一起。狮王打了个哈欠，睡在了你们脚边。'],
  ['夜航的雷雨',1,[22,30,34,16],.90,2.05,'云层裂开一条缝，闪电在桅杆顶上留下了一小枚金色的结。'],
  ['黎明开花时',2,[17,23,36,47],.96,2.16,'飞船越过云海。两只铃铛一个迎来晨风，一个送走了最后的星星。']
].map(([title,k,ids,scale,life,word],i)=>({i,k,title,ids,scale,life,word}));
const RELAYS=[
  ['递音','接棒者行动前增加 25 气势。','bell'],
  ['鼓点','接棒者本次行动提高 20% 攻击。','rune0'],
  ['守心','为交棒方生命比例最低的精灵增加 18% 生命护盾。','rune1']
];
function watchEnabled(i,s=S){return !!WATCHES[i]&&(i===0||s.friends.stamps[i-1]>0)}
function watchRoster(p,s=S){
  const own=ORD.map(i=>s.team[i]).filter(id=>id!==null);
  const pal=ORD.map(i=>p.team[i]).filter(id=>id!==null);
  for(const id of Object.keys(s.pets).map(Number))if(!own.includes(id))own.push(id);
  for(const id of [0,1,2])if(own.length<3&&!own.includes(id))own.push(id);
  const start=pal.length;
  for(const id of [p.followed,6,8]){
    if(pal.length>=2)break;
    if(!pal.includes(id))pal.push(id);
  }
  return [own.map(id=>({id,owner:0,extra:!s.pets[id]})),pal.map((id,i)=>({id,owner:1,extra:i>=start}))];
}
function watchStart(friendId,s=S){
  const p=friendAt(friendId,s);
  const [a,b]=watchRoster(p,s);
  const group=[...a.slice(0,3),...b.slice(0,2)];
  const cells=[2,5,8,4,0];
  const front=group.findIndex(v=>SPECIES[v.id].role==='守卫');
  const order=[0,3,1,4,2];
  if(front>=0){
    const idx=order.indexOf(front),target=front>=3?1:0;
    [order[target],order[idx]]=[order[idx],order[target]];
  }
  const spots=range(9).map(()=>null);
  for(let i=0;i<cells.length;i++)spots[cells[i]]=group[order[i]];
  return {p,friendId,i:Math.min(palCount(s),5),mode:0,spots,select:-1};
}
function watchParty(d,s=S){
  const cards=[myPassport(s),d.p];
  return ORD.filter(i=>d.spots[i]).map(i=>{
    const {id,owner,extra}=d.spots[i],p=cards[owner];
    const u=unit(id,{lv:30,t:2},i,0,{tact:p.tact,training:sparTraining});
    return {...u,owner,extra,borrowed:!!owner||extra,faceKey:palPet(p,id,2)};
  });
}
function keeperSpell(d,ev,u,{primary,hit,ignite,line,foes,allies,weakFirst,atk}){
  switch(u.keeper){
    case 0:
      hit(primary,1.75);ignite(primary,2);
      for(const v of line)if(v!==primary)hit(v,.8);
      break;
    case 1:{
      const list=foes.sort(weakFirst).slice(0,2);ev.target=list[0].key;
      for(const v of list){
        hit(v,1.48);
        if(v.alive){d.energy(v,-25);d.effect(ev,v,'bad','气势↓')}
      }
      break;
    }
    case 2:{
      for(const v of foes)hit(v,.86);
      d.heal(ev,u,atk*.7,u);
      const other=allies.filter(v=>v!==u).sort(weakFirst)[0];
      if(other)d.heal(ev,other,atk*.7,u);
      break;
    }
  }
}
function relayBeforeMove(duel,ev,u){
  const last=duel.lastWatch;
  duel.lastWatch={owner:u.owner,key:u.key,round:duel.round};
  if(!last||last.round!==duel.round||last.owner===u.owner)return;
  const mode=duel.enc.relay;
  ev.pass=last.key;
  duel.transfers=(duel.transfers||0)+1;
  duel.effect(ev,u,'nice',RELAYS[mode][0]+'接力');
  if(!mode)duel.energy(u,25);
  else if(mode===1)u.up=Math.max(1,u.up);
  else{
    const low=duel.team(0).filter(v=>v.owner===last.owner).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];
    if(low)duel.protect(ev,low,low.max*.18);
  }
}
function watchEncounter(d,s=S){
  const {i,p}=d,r=WATCHES[i],q=KEEPERS[r.k];
  const layout=[5,2,8,0,6];
  const head=unit(110+r.k,{lv:30,t:2},5,1,null,{template:q,factor:r.scale,vitality:r.life,boss:true,energy:i<3?75:100});
  Object.assign(head,{keeper:r.k,unitName:q.name,faceKey:q.image});
  const enemies=[head,...r.ids.map((id,n)=>unit(id,{lv:30,t:2},layout[n+1],1,null,{factor:r.scale}))];
  const first=!s.friends.stamps[i];
  const reward=first?{coin:1300+400*i,fruit:6,shard:5+i}:{coin:240,fruit:3};
  const mode=d.mode;
  const skillTip=q.name+' · '+q.tip+'　接力「'+RELAYS[mode][0]+'」'+RELAYS[mode][1];
  return {kind:'watch',i,name:'双铃守望',title:r.title,code:pad(i+1),relay:mode,pal:p,boss:true,lv:30,guard:-1,
    scene:'friendPort',enemies,first,reward,skillTip,rules:{rounds:10}};
}
function watchWin(f,s=S){
  const enc=f.enc,r=f.duel.result;
  if(!r?.win||enc.settled||!watchEnabled(enc.i,s))return null;
  enc.settled=true;
  const stars=1+Number(!r.losses)+Number(r.round<=5),old=s.friends.stamps[enc.i];
  const gain=Math.max(0,stars-old),gift={...enc.reward};
  if(gain)gift.gem=10*gain;
  s.friends.stamps[enc.i]=Math.max(old,stars);
  addItems(gift,s);countStat('wins',1,s);countStat('watch',1,s);
  if(!old)message('双铃守望 · '+enc.title+' 通过。',s);
  return {stars,gain,first:!old,gift};
}
function cardSpar(p,s=S){
  const card=myPassport(s);
  const team=sparUnits(card,0),opp=sparUnits(p,1);
  for(const u of [...team,...opp])u.faceKey=palPet(u.side?p:card,u.id,2);
  const enc={kind:'card',i:0,name:'名片切磋',pal:p,lv:30,title:'好友对战',scene:'friendPort',guard:-1,
    enemies:opp,skillTip:'双方按各自阵容自动出招。统一最终形态、等级和战术等级。',fixed:{rules:{rounds:20}}};
  return {team,enc};
}

;
'use strict';
const PICNIC_FOODS=['晨露牛奶','小麦粉','金蜂蜜','红苹果','甜草莓','青柠'];
const PICNIC_TREATS=['苹果冰淇淋','莓果奶昔','青柠布丁','风车苹果派','草莓云朵糕','青柠饼干','蜜烤苹果','草莓糖串','青柠蜜茶'];
const CAMP_MEMOS=[
  [6,'我数过了，营火快灭的时候，你也往我这边挪了三次。明晚我会把尾巴摊得更大一点。'],
  [1,'你在瓶子里吹出了一个歪歪扭扭的泡泡。它飞得比我所有的泡泡都远。'],
  [2,'今天那朵小花落在了你头上。我很想提醒你，可是……真的很好看。'],
  [7,'还记得第一声雷吗？我飞得太低，把你的头发吹成了我的样子。'],
  [3,'我只是检查一下口袋里有没有星星。那块消失的苹果派，我真的只咬了一小口。'],
  [4,'趁你打盹，我试着把铃铛摘下来。你却揉揉眼睛，伸手来找我。还是挂回去吧。'],
  [8,'我走得很慢。你一直在前面假装看花，等我赶上来。那一段路真长，真好。'],
  [0,'给你留了最大的那片苹果。咦，怎么变成两半了？算了，咱们一人一半。'],
  [8,'小声告诉你，山坡上的一百朵花里，有一朵的蜜是柠檬味的。跟我来。'],
  [3,'昨天在岩缝里烤焦的那一炉，我把黑边吃掉了。你今天终于也愿意尝一口。'],
  [0,'等下雪的时候，咱们再顺着两串脚印跑一次。最后那枚歪歪的脚印是我滑了一跤。'],
  [5,'熄灯前我总偷偷数一遍帐篷。数到你那顶，我就知道今天没有人走丢。'],
  [4,'你说早安的时候，我正要说晚安。以后都说开饭啦，这样就不会弄错了。'],
  [2,'我试过把钟拨慢。太阳不肯配合，好在你说我们明天还可以来。'],
  [7,'今天那声大吼真的很威风吗？其实是你递来的草莓碰到了鼻尖。'],
  [6,'从灰烬里醒来，有时会忘了昨天。幸好你在树下刻了一道小小的记号。'],
  [1,'我没有把今晚的星星都吃光。那颗离你最近的，留给你许愿。'],
  [2,'原来地上的路也能连成星座。我把咱们今天走过的那一条，缝到了天上。'],
  [4,'你一敲饭盒，我就知道该唱哪一首。虽然你总是比我的拍子慢一点。'],
  [8,'我把一粒花种藏进你袖口。等你哪天长出一对叶子，别吓一跳。'],
  [1,'把耳朵贴近杯子。那一点点沙沙声，是我刚才经过的海。'],
  [3,'你让我看着篮子。我没动里面的东西，只是一直盯着那块派。现在我可以吃了吗？'],
  [5,'信已经送到了。我绕了半个岛才回来，因为想顺便给你找一根最好看的羽毛。'],
  [6,'今天藏进风镜的不是松果。是你第一次把球扔上树时，掉下来的那片金叶子。'],
  [7,'这封信没有地址，我就沿着小路一户户问。大家都说，收信人一直在我身边。'],
  [1,'灯灭之前我没敢出来。你把奶昔放到树荫里，连吸管都替我弯好了。'],
  [3,'以后别把背上的果子全摘走。给小松鼠留两颗，它会告诉我们秋天藏在哪里。'],
  [8,'我以为你睡着了，偷偷闪了一下。帐篷里也亮了一下。原来你在等我的晚安。'],
  [5,'海边捡到一只正好能装两块饼干的贝壳。我们把它当成小饭盒吧。'],
  [2,'我浮起来给你遮雨时，雨点在我头顶弹来弹去。你说那是一首新曲子。'],
  [6,'我学会踮着脚走过木桥了。桥上的小蜗牛还睡着，它一点也没发现。'],
  [7,'我的角能挑起整只篮子。可最难的，是走到你面前时不让糖串掉下来。'],
  [0,'你能认出我留在雪里的脚印，我就不必再绕回去把它们擦掉了。'],
  [1,'原来你学了我半晚上的歌，只为了第二天早上叫我起床。'],
  [4,'我刚才开屏的时候，你也把那块花桌布抖开了。看起来咱们像一家人。'],
  [6,'你问我跑过的草地为什么没有焦痕。因为有个人说过，明年要在这里种花。'],
  [3,'我给自己留了最后一根竹笋。结果你也留了一根。又能一起吃一顿啦。'],
  [5,'今天多走了七步，早到了半秒。你笑起来的那一刻，我差点忘了报时。'],
  [8,'你往海里放了一只纸船。我一直跟着它，直到它学会不怕浪。'],
  [2,'书页上那团墨迹是我的签名。下次我会写得小一点，旁边给你留个位置。'],
  [6,'我点亮了营地所有的灯。原来有人等着我，把最后一盏放在了自己的手心里。'],
  [0,'飞得最高的时候，所有帐篷都只有针尖大。可你挥着的红围巾，我一下就认出来了。'],
  [8,'我能看懂每一条洋流。只有回到你身边的那一段，不用看海图。'],
  [7,'口袋最里面还有两颗糖。你别告诉别的松鼠，我可只和你分。'],
  [4,'舞到最后，我的铃铛掉了。可我还听见铃声，原来你在旁边替我摇。'],
  [3,'球落在鼓面上，咚咚两声。再来一次吧，这回你来敲第二拍。'],
  [5,'有一根羽毛在风里翻了好几个跟头。它落在你肩上，我就没再去捡。'],
  [1,'睡不着就数一数我背上的星星。数错了也没事，我会安安静静地等你再来一遍。']
];
const CAPTAIN_GIFTS=[
  ['燃心号令','下一次出手攻击提高 20%','并肩一击','攻击↑'],
  ['海潮壁垒','获得生命上限 16% 的护盾','一起挡住','潮盾'],
  ['春芽回音','驱散异常并回复 15% 生命','重新出发','新芽'],
  ['霹雳节拍','立即获得 25 气势','跟上节奏','气势 +25'],
  ['星芒洞察','暴击率提高 12 个百分点，持续至战斗结束','看准时机','暴击↑'],
  ['日晖祝福','防御提高 16%，持续至战斗结束','守护同伴','防御↑']
];
const blankCamp=()=>({marks:SPECIES.map(()=>0),best:SPECIES.map(()=>0),treats:PICNIC_TREATS.map(()=>0),captain:-1,slow:false});
const snackOf=id=>CAMP_MEMOS[id][0];
const campLv=(id,s=S)=>[1,2,4].filter(bit=>s.camp.marks[id]&bit).length;
const trusted=(s=S)=>s.camp.marks.filter(v=>v===7).length;
const isCaptain=(id,s=S)=>Number.isInteger(id)&&s.camp.marks[id]===7&&!!s.pets[id];
const safeCaptain=(id,team,s=S)=>isCaptain(id,s)&&team.includes(id)?id:-1;
function readCamp(s,input){
  if(!input||typeof input!=='object')return;
  const get=(n,m)=>Number.isInteger(n)?clamp(n,0,m):0;
  const o=s.camp;
  o.slow=input.slow===true;
  o.treats=o.treats.map((_,i)=>get(input.treats?.[i],3));
  o.best=o.best.map((_,i)=>s.pets[i]?get(input.best?.[i],6):0);
  o.marks=o.marks.map((_,i)=>s.pets[i]?get(input.marks?.[i],7)&(1+(o.treats[snackOf(i)]?2:0)+(o.best[i]>=3?4:0)):0);
  o.captain=safeCaptain(input.captain,s.team,s);
}
function campPoint(id,bit,s=S){
  if(!s.pets[id]||s.camp.marks[id]&bit)return null;
  s.camp.marks[id]|=bit;
  if(s.camp.marks[id]!==7)return '默契 +1';
  const p=s.pets[id];
  let reward='羁绊 +1';
  if(p.bond<5)p.bond++;
  else{reward='虹晶 ×2';addItems({shard:2},s)}
  message('与'+pname(id,p.t)+'心意相通，解锁队长技「'+CAPTAIN_GIFTS[SPECIES[id].e][0]+'」。',s);
  return reward;
}
function sameBanner(lead,u){
  return lead.e===u.e||Math.floor(lead.slot/3)===Math.floor(u.slot/3)||lead.slot%3===u.slot%3;
}
// The captain is selected by species and only ever affects the current five.
// Freeze affected slots at deployment, before a gate spirit can arrive.
function pickCaptain(team,id){
  const lead=team.find(u=>u.id===id);
  if(!lead)return null;
  return {id,e:lead.e,key:lead.key,targets:team.filter(u=>sameBanner(lead,u)).map(u=>u.key)};
}
function useCaptain(d,ev,u){
  const order=d.enc.conductor;
  if(d.called||!order||u.key!==order.key||!u.alive||u.side)return;
  d.called=true;
  const spec=CAPTAIN_GIFTS[order.e];
  ev.order={...order,targets:order.targets.filter(k=>d.get(k)?.alive)};
  for(const k of ev.order.targets){
    const v=d.get(k);
    switch(order.e){
      case 0:v.up=Math.max(1,v.up);break;
      case 1:d.protect(ev,v,v.max*.16);continue;
      case 2:d.cleanse(ev,v);d.heal(ev,v,v.max*.15);continue;
      case 3:d.energy(v,25);break;
      case 4:v.crit+=12;break;
      case 5:v.def=Math.round(v.def*1.16);break;
    }
    d.effect(ev,v,'nice',spec[3],{banner:true});
  }
}

;
'use strict';
// An album stores the placements and unlocked character variants, never URLs,
// raw image payloads or device information. Coordinates use a 1600 × 900 print.
const LENS_W=1600,LENS_H=900,PHOTO_PAGES=12;
const SHOT_FRAMES=['云海手记','远方来信','星光底片','无边框','金色回响'];
const SHOT_POSES=['待机','蓄力','跃起','受击'];
const PHOTO_HOSTS=['captain','hana','merchant','cog','luna','sage'];
const SHOT_TASKS=[
  [
    ['初次同行','让驭灵师与任意一只伙伴同框。',({self,pets})=>self&&pets.length>0],
    ['灯下的船长','邀请希娅，拍到一只跃起的伙伴。',({host,jump})=>host&&jump.length>0]
  ],[
    ['初夏的叶尖','邀请栀子和一只木系精灵。',({host,affinities})=>host&&affinities.has(2)],
    ['林间捉迷藏','两只精灵面向不同方向，其中一只摆出蓄力动作。',({pets})=>pets.some(p=>p.pose===1&&pets.some(q=>q.flip!==p.flip))]
  ],[
    ['浪花接力','拍一只跃起的水系精灵。',({jump})=>jump.some(p=>SPECIES[p.id].e===1)],
    ['潮声夜市','邀请满叔和两种不同属性的精灵。',({host,affinities})=>host&&affinities.size>=2]
  ],[
    ['炉火重燃','邀请阿锤与一只蓄力的火系精灵。',({host,pets})=>host&&pets.some(p=>p.pose===1&&SPECIES[p.id].e===0)],
    ['三道焰光','三种不同属性同时入镜，两只精灵一起跃起。',({jump,affinities})=>jump.length>=2&&affinities.size>=3]
  ],[
    ['雪里的小脚印','让驭灵师、初始形态与进化后的精灵一起出镜。',({self,pets})=>self&&pets.some(p=>p.form===0)&&pets.some(p=>p.form>0)],
    ['极光的访客','邀请弦月，带一只夜行精灵到雪地来。',({host,pets})=>host&&pets.some(p=>SPECIES[p.id].nocturnal)]
  ],[
    ['云巅纪念照','与五位不同的精灵伙伴一起合影。',({self,pets})=>self&&pets.length>=5],
    ['写给明天','邀请洛伯，拍下至少三位最终形态的伙伴。',({host,pets})=>host&&pets.filter(p=>p.form===2).length>=3]
  ]
];
const PHOTO_LINES=[
  ['故事开始的地方','钟声会替我告诉你，晚安。'],['把风吹过的绿，寄给春天。','是谁踩响了叶子？'],
  ['浪花，比我们跳得还高！','在月亮升起前，再等一艘船。'],['今天的晚霞，从我的手心升起。','我们都是一小簇火。'],
  ['跟着脚印，去找下一个晴天。','漫天的星星，都掉进了雪里。'],['长路尽头，还有你们。','明天，还是一起去冒险吧！']
];
const blankAlbum=()=>({cards:Array(PHOTO_PAGES).fill(null),stamps:Array(6).fill(0)});
const shotCount=(s=S)=>s.photo.cards.filter(Boolean).length;
const shotWins=(s=S)=>total(s.photo.stamps.map(v=>(v&1)+(v>>1)));
const shotLine=shot=>PHOTO_LINES[shot.area][+shot.night];
const cleanLine=value=>typeof value==='string'?[...value.normalize('NFC').replace(/[\p{C}<>]/gu,'').trim()].slice(0,23).join(''):'';
const shotTask=shot=>SHOT_TASKS[shot.area][+shot.night];
const shotClaimed=(shot,s=S)=>!!(s.photo.stamps[shot.area]&(shot.night?2:1));
const shotCopy=shot=>JSON.parse(JSON.stringify(shot));
const inShot=(p,list)=>list.some(q=>p.id===q.id&&p.kind===q.kind);
function shotReady(shot){
  const line=shot.cast;
  const pets=line.filter(v=>v.kind==='pet');
  return !!shotTask(shot)[2]({
    self:line.some(p=>p.kind==='self'),host:line.some(p=>p.kind==='host'&&p.id===shot.area),
    pets,affinities:new Set(pets.map(p=>SPECIES[p.id].e)),jump:pets.filter(p=>p.pose===2)
  });
}
function shotKey(p){
  if(p.kind==='self')return p.mount>=0?rideKey(p.mount,p.look):lookKey(p.look);
  if(p.kind==='host')return PHOTO_HOSTS[p.id];
  const key=p.kind==='gate'?GATES[p.id].image:p.suit?'suit'+p.id+p.form:ppic(p.id,p.form);
  return p.pose&&POSES[key]&(1<<(p.pose-1))?'pose_'+key+'_'+(p.pose-1):key;
}
function shotName(p){
  if(p.kind==='self')return '驭灵师';
  if(p.kind==='host')return NPC[PHOTO_HOSTS[p.id]][0];
  if(p.kind==='gate')return GATES[p.id].name;
  return pname(p.id,p.form);
}
function photoActor(kind,id,x=800,y=730,len=315){
  const p={kind,id,x,y,len,flip:x>800,pose:0};
  if(kind==='self'){p.look=S.look;p.mount=S.post.riding}
  if(kind==='pet'){p.form=S.pets[id].t;p.suit=S.cup.worn.includes(id)}
  return p;
}
function arrangeCast(list,arc=0){
  const size=list.length;
  if(!size)return;
  for(const [i,p] of list.entries()){
    const n=i-(size-1)/2;
    const height=p.kind==='self'||p.kind==='host'?482:p.kind==='gate'||p.form===2?420:327;
    const zoom=size<=3?1:size<=5?.85:.68;
    const row=Math.abs(n)%(arc?2:1);
    p.len=Math.round(height*zoom);
    p.x=Math.round(800+n*Math.min(440,1420/size));
    p.y=Math.round(arc?(i%2?754:567):737-62*Math.abs(2*n)/size);
    if(row&&!arc)p.y+=24;
    p.flip=p.x>800;
    fitSubject(p);
  }
}
function makePortrait(group=false){
  const cast=[photoActor('self',0)];
  const ids=group?allyIds():[S.followed];
  for(const id of ids)cast.push(photoActor('pet',id));
  if(group)cast.splice(Math.floor(cast.length/2),0,cast.shift());
  arrangeCast(cast);
  if(!group){
    cast[0].x=613;cast[0].y=710;cast[0].len=488;
    cast[1].x=1000;cast[1].y=742;cast[1].len=382;
  }
  const shot={cast,night:S.night,area:S.area,frame:0,sign:'',line:''};
  shot.line=shotLine(shot);
  return shot;
}
function fitSubject(p){
  p.len=Math.round(clamp(p.len,136,620));
  p.x=Math.round(clamp(p.x,p.len*.5+21,LENS_W-p.len*.5-21));
  p.y=Math.round(clamp(p.y,p.len+16,LENS_H-24));
  return p;
}
function readAlbum(s,raw){
  if(!raw||typeof raw!=='object')return;
  const cap=openArea(s);
  const n=(v,max,def=0)=>Number.isSafeInteger(v)&&v>=0&&v<=max?v:def;
  const flags=s.photo.stamps;
  for(let i=0;i<=cap;i++)flags[i]=n(raw.stamps?.[i],3);
  if(!Array.isArray(raw.cards))return;
  for(let i=0;i<PHOTO_PAGES;i++){
    const r=raw.cards[i];
    if(!r||!Array.isArray(r.cast)||r.area!==n(r.area,cap))continue;
    const cast=[];
    for(const person of r.cast.slice(0,8)){
      if(!person||typeof person!=='object')continue;
      const {kind,id}=person;
      if(id!==n(id,47)||inShot({kind,id},cast))continue;
      const q={kind,id,x:n(person.x,LENS_W,800),y:n(person.y,LENS_H,680),len:n(person.len,620,274),flip:person.flip===true,pose:n(person.pose,3)};
      if(kind==='self'&&id===0){
        q.pose=0;q.look=n(person.look,LOOKS.length-1);
        const m=n(person.mount,2,-1);
        q.mount=m!==-1&&rideOpen(m,s)?m:-1;
      }else if(kind==='pet'&&s.pets[id]){
        q.form=n(person.form,s.pets[id].t);
        q.suit=s.cup.owned.includes(id)&&person.suit===true;
      }else if(kind==='host'&&id<=cap)q.pose=0;
      else if(kind!=='gate'||!(s.gate.marks[id]>=2))continue;
      cast.push(fitSubject(q));
    }
    if(cast.length)s.photo.cards[i]={cast,area:r.area,night:r.night===true,frame:n(r.frame,shotWins(s)===12?4:3),sign:cleanName(r.sign),line:cleanLine(r.line)};
  }
}
function savePortrait(slot,shot){
  if(slot<0||slot>=PHOTO_PAGES||!shot.cast.length)return null;
  S.photo.cards[slot]=shotCopy(shot);
  const ok=!shotClaimed(shot)&&shotReady(shot);
  if(ok){
    S.photo.stamps[shot.area]|=shot.night?2:1;
    const pack={coin:350+shot.area*70,fruit:2,...(shot.night?{shard:2}:{orb:1})};
    addItems(pack);
    message('完成旅行照相委托「'+shotTask(shot)[0]+'」，已盖上'+AREAS[shot.area].name+'的纪念邮戳。');
    saveData();
    return pack;
  }
  saveData();return null;
}

;
'use strict';
/* All data needed to resume is plain JSON. Never persist a half-resolved fight. */
const SLOT_TOTAL=3,SLOT_PREFERENCE='starbell.active';
const slotKey=i=>'starbell.save.'+(i+1);
const validSlot=i=>Number.isInteger(i)&&i>=0&&i<SLOT_TOTAL;
let saveSlot=0,SAVE_KEY=slotKey(0),tryout=null;
const dayKey=()=>{const d=new Date();return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')};
const SAVE_MAX=10000000;
const xpFor=lv=>55+25*lv;
const heroLv=(s=S)=>Math.min(60,1+Math.floor((Math.sqrt(81+0.8*s.xp)-9)/2));
const heroThreshold=lv=>5*(lv-1)*(lv+8);
const petNew=(lv=2)=>({lv,xp:0,t:0,bond:0,runes:[]});
const blankDay=()=>({date:dayKey(),claimed:[],stats:{},pickups:[],chests:[]});
const freshTale=()=>({started:false,found:0,turns:[],solved:false});
const freshRoom=()=>({
  stock:[0,1,2,3,5,9],flip:[1,19],
  spots:[5,0,null,null,null,2,9, null,1,null,null,null,null,3, null,null,17,16,18,null,null, null,null,null,null,null,19,null]
});
function newData(){
  return {
    schema:1, revision:0, time:0, name:'追风少年',xp:0, area:0, followed:0,
    pets:{0:petNew(),1:petNew(),2:petNew()},team:[null,null,0,2,null,null,null,1,null],
    tact:0,training:TACTICS.map(()=>1),presets:[null,null,null],duo:[],verses:[],
    items:Object.fromEntries(Object.keys(ITEMS).map(k=>[k,0])),
    stars:STORY.map(()=>0),tower:0,contracts:[],puzzles:[],slates:[],stats:{},rewards:[],sign:0,
    day:blankDay(),garden:[null,null,null],nest:null,fish:FISH.map(()=>0),
    settings:{sfx:true,music:false,speed:2,reduced:false,track:true,tips:true,stepwise:false},log:[],
    read:[],runeLv:RUNES.map(()=>1),title:0,look:0,goal:'',
    airlog:range(3).map(()=>({best:0,clears:0,score:0})),flight:null,relicBook:[],
    cabin:freshRoom(),tunes:range(5).map(()=>({best:0,chain:0,plays:0})),tales:AREAS.map(freshTale),
    spar:[null,null],titans:[0,0,0],night:false,skies:AREAS.map(()=>[]),cup:emptyCup(),ring:typeof ringFresh==='function'?ringFresh():null,mazes:freshMazes(),tide:blankVoyage(),gate:blankGates(),
    friends:freshFriends(),camp:blankCamp(),photo:blankAlbum(),
    post:{riding:-1,favorite:0,assist:false,dinner:false,
      friends:AREAS.map(()=>({best:0,deliveries:0,hearts:0,gift:false,read:false}))}
  };
}
function startingData(){
  const s=newData();
  Object.assign(s.items,{coin:3200,gem:80,fruit:8,orb:5,egg:1,shard:5,rune0:1,rune1:1,clover:1});
  s.log.push('欢迎来到风铃广场！希娅船长在等你。');
  return s;
}
function validateData(raw){
  if(!raw || raw.schema!==1 || !raw.pets || !Array.isArray(raw.team)||!Array.isArray(raw.stars)||!raw.items)
    throw new Error('这不是《星铃奇旅》的存档');
  const num=(v,l=0,h=SAVE_MAX)=>Number.isSafeInteger(v)?clamp(v,l,h):l;
  const list=(a,h=200)=>Array.isArray(a)?a.slice(0,h):[];
  const unique=(a,max)=>[...new Set(list(a).filter(x=>Number.isInteger(x)&&x>=0&&x<=max))];
  const stats=obj=>Object.fromEntries(Object.entries(obj??{}).filter(([k])=>/^[a-zA-Z]{1,15}$/.test(k)).slice(0,64).map(([k,v])=>[k,num(v)]));
  const s=newData();
  s.pets={};
  for(const id of range(SPECIES.length)){
    const p=raw.pets[id];
    if(!p) continue;
    const lv=num(p.lv,1,LV_MAX);
    s.pets[id]={lv,t:num(p.t,0,lv>=16?2:lv>=6?1:0),xp:lv===LV_MAX?0:num(p.xp,0,xpFor(lv)-1),bond:num(p.bond,0,5),runes:unique(p.runes,5).slice(0,2)};
    if(p.study)s.pets[id].study=validStudy(p.study,lv);
  }
  const ids=Object.keys(s.pets).map(Number);
  if(!ids.length)throw new Error('存档未包含任何精灵');
  const squad=a=>{
    const seen=new Set();
    return range(9).map(i=>{
      const id=a?.[i];
      if(!ids.includes(id)||seen.has(id)||seen.size>=5)return null;
      seen.add(id);return id;
    });
  };
  s.team=squad(raw.team);
  if(s.team.every(id=>id===null))s.team[5]=ids[0];
  s.duo=validDuo(raw.duo,s.team);
  s.verses=unique(raw.verses,DUETS.length-1);
  s.followed=ids.includes(raw.followed)?raw.followed:ids[0];
  for(const k in s.items)s.items[k]=num(raw.items[k]);
  for(const k of ['xp','sign','revision'])s[k]=num(raw[k]);
  s.time=num(raw.time,0,Number.MAX_SAFE_INTEGER);
  s.name=cleanName(raw.name)||s.name;
  s.stats=stats(raw.stats);
  s.stars=s.stars.map((_,i)=>num(raw.stars[i],0,3));
  for(let i=1;i<s.stars.length;i++)if(!s.stars[i-1])s.stars[i]=0;
  s.area=num(raw.area,0,openArea(s));
  s.tower=num(raw.tower,0,TOWER_MAX);s.contracts=unique(raw.contracts,17).filter(i=>i>=15&&s.pets[i]);
  s.puzzles=unique(raw.puzzles,5);
  s.slates=unique(raw.slates,47);
  s.tact=num(raw.tact,0,TACTICS.length-1);
  if(TACTICS[s.tact][2]>progress(s))s.tact=0;
  s.training=s.training.map((_,i)=>num(raw.training?.[i],1,5));
  s.runeLv=s.runeLv.map((_,i)=>num(raw.runeLv?.[i],1,5));
  s.presets=s.presets.map((_,i)=>{
    const o=raw.presets?.[i];if(!o)return null;
    const team=squad(o.team),tact=num(o.tact,0,7);
    return team.some(v=>v!==null)&&TACTICS[tact][2]<=progress(s)?{team,tact,duo:validDuo(o.duo,team)}:null;
  });
  s.rewards=unique(raw.rewards,300);
  s.read=unique(raw.read,100);
  if(typeof raw.goal==='string'&&/^[a-z]{1,15}$/.test(raw.goal))s.goal=raw.goal;
  s.titans=s.titans.map((_,i)=>num(raw.titans?.[i],0,8));
  s.title=num(raw.title,0,37);
  restoreMazes(s,raw.mazes);
  restoreCup(s,raw.cup);
  if(typeof loadRing==='function')s.ring=loadRing(raw.ring);
  restoreTide(s,raw.tide);
  restoreGates(s,raw.gate);
  restoreFriends(s,raw.friends);
  readCamp(s,raw.camp);
  s.presets.forEach((p,i)=>{if(p&&raw.presets[i].captain!=null)p.captain=safeCaptain(raw.presets[i].captain,p.team,s)});
  s.presets.forEach((p,i)=>{if(p&&raw.presets[i].gate)p.gate=gatePreset(s,raw.presets[i].gate)});
  if(typeof restorePost==='function')restorePost(s,raw.post);
  s.night=raw.night===true;
  if(typeof restoreSky==='function')s.skies=s.skies.map((_,a)=>a<=openArea(s)?restoreSky(a,raw.skies?.[a]):[]);
  s.look=num(raw.look,0,3);
  if(typeof parseTeamCode==='function')s.spar=s.spar.map((_,i)=>{
    const decoded=parseTeamCode(raw.spar?.[i]);return decoded?teamCode(decoded):null;
  });
  s.relicBook=unique(raw.relicBook,11);
  s.airlog=s.airlog.map((_,i)=>({
    best:num(raw.airlog?.[i]?.best,0,9),clears:num(raw.airlog?.[i]?.clears),score:num(raw.airlog?.[i]?.score,0,9999)
  }));
  if(raw.flight&&typeof readFlight==='function')s.flight=readFlight(raw.flight,s);
  const stock=[...new Set([...s.cabin.stock,...unique(raw.cabin?.stock,15)])];
  const roomAllowed=new Set([...stock,16,...ids.map(i=>i+17)]);
  const seen=new Set();let guests=0;
  const spots=range(28).map(i=>{
    const item=Array.isArray(raw.cabin?.spots)?raw.cabin.spots[i]:s.cabin.spots[i];
    if(!roomAllowed.has(item)||seen.has(item)||(item>16&&guests>=4))return null;
    if(item>16)guests++;
    seen.add(item);return item;
  });
  if(!seen.has(16))spots[spots.indexOf(null)]=16;
  const flip=unique(raw.cabin?.flip??s.cabin.flip,16+SPECIES.length).filter(i=>roomAllowed.has(i));
  s.cabin={stock,flip,spots};
  s.tales=s.tales.map((_,i)=>{
    const v=raw.tales?.[i],done=!!s.pets[18+i];
    const started=!done&&v?.started===true,found=done?7:num(v?.found,0,7);
    const turns=list(v?.turns,25).map(k=>num(k,0,3));
    return {started,found,turns,solved:done||found===7&&v?.solved===true};
  });
  s.tunes=s.tunes.map((_,i)=>({best:num(raw.tunes?.[i]?.best,0,100000),chain:num(raw.tunes?.[i]?.chain,0,200),plays:num(raw.tunes?.[i]?.plays)}));
  if(raw.day?.date===dayKey())s.day={date:dayKey(),stats:stats(raw.day.stats),claimed:unique(raw.day.claimed,100),pickups:unique(raw.day.pickups,100),chests:unique(raw.day.chests,100)};
  const time=v=>num(v,0,Date.now()+24*3600*1000);
  s.garden=s.garden.map((_,i)=>raw.garden?.[i]?{crop:num(raw.garden[i].crop,0,2),end:time(raw.garden[i].end)}:null);
  s.nest=raw.nest?{end:time(raw.nest.end),wins:num(raw.nest.wins,0,2)}:null;
  s.fish=s.fish.map((_,i)=>num(raw.fish?.[i]));
  for(const k of Object.keys(s.settings))if(typeof raw.settings?.[k]==='boolean'&&k!=='speed')s.settings[k]=raw.settings[k];
  s.settings.speed=[1,2,4].includes(raw.settings?.speed)?raw.settings.speed:2;
  readAlbum(s,raw.photo);
  s.log=list(raw.log,40).filter(m=>typeof m==='string').map(m=>m.slice(0,80));
  return s;
}
function cleanName(x){
  return typeof x==='string'?[...x.normalize('NFC').replace(/[\p{C}<>]/gu,'').trim()].slice(0,8).join(''):'';
}
function progress(s=S){return s.stars.filter(v=>v>0).length}
function openArea(s=S){return Math.min(5,1+Math.floor(progress(s)/5))}
function rollover(s=S){if(s.day.date!==dayKey())s.day=blankDay()}
function countStat(k,n=1,s=S){
  rollover(s);
  for(const o of [s.stats,s.day.stats])o[k]=(o[k]||0)+n;
}
function message(line,s=S){
  s.log.unshift(line);s.log.length=Math.min(40,s.log.length);
}
function loadData(){
  try{
    const selected=Number(localStorage.getItem(SLOT_PREFERENCE));
    saveSlot=validSlot(selected)?selected:0;SAVE_KEY=slotKey(saveSlot);
    const raw=lastDisk=localStorage.getItem(SAVE_KEY);
    if(!raw)return startingData();
    return validateData(JSON.parse(raw));
  }catch(err){
    storageWarning='本地存档暂不可读。已开启临时旅程，可在设置里导入或导出。';
    return startingData();
  }
}
let storageWarning='',S,readRevision=0,lastDisk=null;
function saveData(){
  S.camp.captain=safeCaptain(S.camp.captain,S.team);
  rollover();
  if(S.duo.length)S.duo=validDuo(S.duo,S.team);
  if(tryout){S.time=Date.now();S.revision=++readRevision;return true}
  if(storageWarning)return false;
  try{
    const disk=localStorage.getItem(SAVE_KEY);
    if(disk!==lastDisk){
      storageWarning='其他窗口已更新存档，本窗口暂停保存。可先导出进度，再刷新。';
      if(typeof toast==='function')toast(storageWarning);
      return false;
    }
    const revision=readRevision+1,time=Date.now();
    const data=JSON.stringify({...S,revision,time});
    localStorage.setItem(SAVE_KEY,data);lastDisk=data;
    S.revision=readRevision=revision;S.time=time;return true;
  }catch{
    storageWarning='浏览器未允许本地存档。请在设置内导出备份。';
    if(typeof toast==='function')toast(storageWarning);
    return false;
  }
}
function useData(data){
  S=data;readRevision=S.revision;
}
function readSlot(i){
  if(!validSlot(i))return null;
  if(tryout)return {i,type:'blocked'};
  if(i===saveSlot)return {i,type:'active',data:S};
  let raw;
  try{raw=localStorage.getItem(slotKey(i))}
  catch{return {i,type:'blocked'}}
  if(raw===null)return {i,type:'empty',raw:null};
  try{return {i,type:'saved',raw,data:validateData(JSON.parse(raw))}}
  catch{return {i,type:'corrupt'}}
}
function activateSlot(slot,init){
  if(tryout)return {error:'临时试玩不使用正式旅程。'};
  const {i,raw}=slot;
  if(i===saveSlot||!validSlot(i)||!['empty','saved'].includes(slot.type))return {error:'请重新选择旅程。'};
  // The active-slot preference is only consulted on startup: other windows
  // keep playing their own slot. Compare the two on-disk versions before moving.
  const key=slotKey(i),next=init||slot.data;
  if(!next||!!init!==(slot.type==='empty'))return {error:'这份旅程已发生变化。'};
  if(!storageWarning&&lastDisk===null&&!saveData())return {error:storageWarning};
  try{
    if(localStorage.getItem(key)!==raw)return {error:'另一窗口刚刚更新了该旅程，请重新选择。'};
    if(!storageWarning&&localStorage.getItem(SAVE_KEY)!==lastDisk){
      storageWarning='当前旅程已被其他窗口更新，请先导出备份或刷新页面。';
      return {error:storageWarning};
    }
    let serialized=raw;
    if(init){
      next.revision=1;next.time=Date.now();
      serialized=JSON.stringify(next);localStorage.setItem(key,serialized);
    }
    localStorage.setItem(SLOT_PREFERENCE,String(i));
    saveSlot=i;SAVE_KEY=key;lastDisk=serialized;storageWarning='';
    rollover(next);useData(next);return {ok:true};
  }catch{return {error:'本地存储受限。请先导出当前存档。'}}
}
// The file picker can be open for a long time. Check again at confirmation time.
function confirmImport(next){
  if(tryout)return false;
  try{
    const disk=localStorage.getItem(SAVE_KEY);
    if(disk!==lastDisk){
      storageWarning='其他窗口已更新本地存档。请导出待保留的进度，刷新后重新导入。';
      return false;
    }
    const time=Date.now(),revision=readRevision+1;
    rollover(next);
    const data=JSON.stringify({...next,time,revision});
    localStorage.setItem(SAVE_KEY,data);lastDisk=data;
    next.time=time;next.revision=revision;storageWarning='';
  }catch{
    next.time=0;
    storageWarning='本地存储受限，仅在此页载入。离开前请导出存档。';
  }
  useData(next);return true;
}
function downloadSave(){
  const a=document.createElement('a'),obj=new Blob([JSON.stringify(S,null,2)],{type:'application/json'});
  a.href=URL.createObjectURL(obj);a.download='星铃奇旅-'+(tryout?'试玩':'旅程'+(saveSlot+1))+'-'+S.name.replace(/[\\/:*?"|]/g,'_')+'-'+dayKey()+'.json';
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}
function addItems(pack,s=S){
  for(const [k,v] of Object.entries(pack))if(k in ITEMS)s.items[k]=clamp((s.items[k]||0)+v,0,SAVE_MAX);
}
function canPay(pack,s=S){return Object.entries(pack).every(([k,v])=>s.items[k]>=v)}
function pay(pack,s=S){
  if(!canPay(pack,s))return false;
  for(const [k,v] of Object.entries(pack))s.items[k]-=v;
  return true;
}
function gainPet(id,lv,s=S){
  const p=s.pets[id];
  if(p){
    if(p.bond>=5){addItems({shard:2},s);return '羁绊已满，转为虹晶 ×2'}
    p.bond++;return '羁绊升至 '+p.bond+' 级';
  }
  s.pets[id]=petNew(clamp(lv,1,LV_MAX));
  const buf=s.team;
  if(buf.filter(x=>x!==null).length<5){
    const first=SPECIES[id].role==='守卫'?[5,2,8,4,7,1,3,0,6]:[8,4,1,5,6,0,3,7,2];
    buf[first.find(i=>buf[i]===null)]=id;
    return '已加入出战队伍';
  }
  return '已收入精灵背包';
}
function giveXp(p,n){
  if(p.lv>=LV_MAX)return 0;
  const old=p.lv;p.xp+=n;
  while(p.lv<LV_MAX&&p.xp>=xpFor(p.lv)){p.xp-=xpFor(p.lv);p.lv++}
  if(p.lv===LV_MAX)p.xp=0;
  return p.lv-old;
}
const evoCost=p=>p.t===0?{shard:3,coin:350}:{shard:7,coin:1200};
const evoLv=p=>[6,16,Infinity][p.t];
function evolve(id,s=S){
  const p=s.pets[id];
  if(!p||p.lv<evoLv(p)||!pay(evoCost(p),s))return false;
  p.t++;countStat('evo',1,s);message('进化成功！'+pname(id,p.t)+' 醒来了。',s);return true;
}
function feed(id,key,n=1,s=S){
  const p=s.pets[id];let used=0;
  while(p&&p.lv<LV_MAX&&used<n&&s.items[key]>0){
    s.items[key]--;used++;giveXp(p,key==='fruit'?120:600);
  }
  if(used)countStat('feed',used,s);
  return used;
}
function taktVal(s=S){return TACTICS[s.tact][4]+(s.training[s.tact]-1)*TACTICS[s.tact][5]}
function setTactic(i,s=S){
  const t=TACTICS[i];if(!t||progress(s)<t[2])return;
  const queue=ORD.map(slot=>s.team[slot]).filter(id=>id!==null);
  const weight=id=>({守卫:0,强攻:1,奇袭:2,灵术:3,辅助:4,治愈:5})[SPECIES[id].role];
  queue.sort((a,b)=>weight(a)-weight(b));s.tact=i;
  s.team=range(9).map(()=>null);
  queue.forEach((id,j)=>s.team[t[3][j]]=id);
}
function deploy(id,slot,s=S){
  if(!s.pets[id]||slot<0||slot>8)return false;
  const old=s.team.indexOf(id);
  if(old===-1&&s.team[slot]===null&&s.team.filter(x=>x!==null).length>=5)return false;
  if(old!==-1)s.team[old]=s.team[slot];s.team[slot]=id;return true;
}

;
'use strict';
// One postal route per map. Heights are tenths of the navigable band, top to bottom.
const MAIL_ROUTES=[
  {
    name:'信鸽的罗盘',stamps:'来',gift:'fruit',thanks:'切下的苹果核正好拿给小家伙练习叼信。',
    request:'小白鸽第一次当邮差，把罗盘落在家了。快给希娅送去，它们还在空港等着呢。',
    reply:'罗盘送到了！小白鸽拿翅膀拨了半天，非要让指针朝着你。我说它坏了，小家伙急得跳上了我的帽子。\n我忽然懂了。要是我在陌生的海上飞了一整天，靠岸时最想看见的，也是一个熟人在岸边招手。',
    line:[5,4,3,2,2,4,6,8,8,6,4,2,3,5,7,5]
  },
  {
    name:'第一根绒羽',stamps:'钟',gift:'clover',thanks:'我把它压进书里，留给下一个破壳的孩子。',
    request:'一封软绵绵的信，里面是小白鸽褪下的第一根绒羽。栀子想留作纪念。',
    reply:'这么小的一根羽毛！原来它在我手里睡觉的时候，和一颗栗子差不多大。长得倒快，昨天竟会替我看护新来的蛋了。\n我把绒羽夹进了孵化日记。旁边有块空白，留给下回来探望它的你。记得画一幅自画像呀。',
    line:[5,7,8,6,3,1,3,6,8,9,6,4,2,4,7,5]
  },
  {
    name:'海螺留声机',stamps:'楼',gift:'shell',thanks:'两只贝壳拼在一起，刚好做成一盏会发光的小灯。',
    request:'满叔托人买的海螺到了。信封里沙沙作响，托运单上写着「别让浪声跑了」。',
    reply:'你挑的海螺好是好，耳朵一贴上去，怎么全是咕咕声？守着听到半夜，才听见小白鸽学我吆喝。活像个正经小商贩！\n下次来海湾，看看我的新招牌。它往柜台上一站，客人排到码头外面去了。',
    line:[5,2,3,7,8,4,1,3,7,9,7,3,1,4,8,6]
  },
  {
    name:'工坊的新图纸',stamps:'吃',gift:'shard',thanks:'好透亮！给厨房的旧挂钟装个新表面吧。',
    request:'阿锤在试造一台新机器。快把这张沾满面粉的图纸送到熔谷工坊。',
    reply:'新机器造好了，能自己搅汤、尝盐、吹凉，还会把碗叠起来。可一开动，汤都到天花板上去了。\n我爬梯子去擦，小白鸽已经啄得差不多了。它好像挺满意。唔，我还是带上从前那口红铜锅吧。',
    line:[5,8,9,5,2,1,6,9,7,3,1,4,8,6,2,5]
  },
  {
    name:'会打结的围巾',stamps:'晚',gift:'drink',thanks:'让我调一调墨色。你看，字一落到纸上就是星光。',
    request:'一条蓝围巾寄给雪原的弦月。它绕着信封打了三个活结，飞过云层时可别弄散了。',
    reply:'你知道那条围巾有多长吗？我绕了三圈，剩下一截正好能让一只信鸽钻进去。现在我们就这样靠在灯下写字。\n今晚的极光像一条长围巾。也许天空那一头，有人正把它的另一端往肩膀上绕。',
    line:[5,1,4,9,5,2,5,8,9,4,1,5,8,5,1,5]
  },
  {
    name:'少了一颗的星座',stamps:'饭',gift:'wheat',thanks:'等我磨成细粉，就能多烤一炉星星饼干了。',
    request:'洛伯的星表掉了一页。把这张有六颗星的薄纸送上圣庭，别让它被风带走。',
    reply:'星表送到时，我拿望远镜找了好久。纸上六颗星，天上怎么有七颗？多出来的那颗还会拐弯！\n后来我调近了镜片。原来是你驮着邮包在云间穿梭，帽檐被夕阳照得闪闪发光。我把第七颗也画上了。',
    line:[5,8,3,1,6,9,4,1,5,9,6,1,4,9,5,2]
  }
];
const MOUNTS=['红翼邮机','潮音星鲸','流光天马'];
const POST_GOAL=8,POST_GREAT=14,POST_GATES=16;
const rideKey=(m,look=S.look)=>'mount'+m+look;
const postCount=(s=S)=>s.post.friends.filter(f=>f.deliveries>0).length;
const postCards=(s=S)=>s.post.friends.filter(f=>f.read).length;
const postReady=(a,s=S)=>s.post.friends[a].hearts===5&&s.post.friends[a].deliveries>0;
const postAvailable=(a,s=S)=>Number.isInteger(a)&&a>=0&&a<=openArea(s);
const rideOpen=(m,s=S)=>m===0?postCount(s)>0:m===1?postCount(s)>=3:m===2&&s.post.dinner;
const rideInfo=m=>['送达第一封信','送达 3 条不同邮路','读完六封回信，赴钟楼晚宴'][m];
function restorePost(s,p){
  if(!p||typeof p!=='object')return;
  const num=(n,max=SAVE_MAX)=>Number.isSafeInteger(n)?clamp(n,0,max):0;
  for(const a of range(openArea(s)+1)){
    const x=p.friends?.[a],f=s.post.friends[a];
    if(!x)continue;
    f.best=num(x.best,POST_GATES);
    f.deliveries=f.best>=POST_GOAL?num(x.deliveries):0;
    f.gift=x.gift===true;
    f.hearts=Math.min(num(x.hearts,5),f.deliveries*3+(f.gift?2:0));
    f.read=x.read===true&&postReady(a,s);
  }
  s.post.dinner=p.dinner===true&&postCards(s)===AREAS.length;
  s.post.assist=p.assist===true;
  s.post.favorite=rideOpen(p.favorite,s)?p.favorite:0;
  s.post.riding=rideOpen(p.riding,s)?p.riding:-1;
}
function postGift(a){
  if(!postAvailable(a))return false;
  const f=S.post.friends[a],k=MAIL_ROUTES[a].gift;
  if(f.gift||f.hearts>=5||!pay({[k]:1}))return false;
  f.gift=true;f.hearts=Math.min(5,f.hearts+2);
  return true;
}
// All flight attempts use a transient state. Only arrival can settle a delivery.
function settleMail(run){
  if(run.result||!postAvailable(run.a))return;
  const {a,hits}=run,f=S.post.friends[a],ok=hits>=POST_GOAL,first=!f.deliveries;
  const pack={},best=hits>f.best,old=f.hearts,oldCount=postCount();
  f.best=Math.max(hits,f.best);
  let mount=-1;
  if(ok){
    f.deliveries++;
    f.hearts=Math.min(5,old+(hits>=POST_GREAT?3:2));
    pack.coin=(first?680:60)+hits*10;
    if(first)Object.assign(pack,{gem:15,fruit:4});
    addItems(pack);countStat('delivery');
    if(first&&oldCount===0){S.post.riding=0;mount=0}
    if(first&&oldCount===2)mount=1;
    if(first||best)message('向'+NPC[AREAS[a].npc][0]+'送达了「'+MAIL_ROUTES[a].name+'」，穿过 '+hits+' 道星环。');
  }
  run.result={ok,first,pack,best,hearts:f.hearts-old,mount,reply:old<5&&postReady(a)};
  saveData();
}

;
'use strict';
const allyIds=(s=S)=>s.team.filter(id=>id!==null);
const artLevel=lv=>lv>=16?2:lv>=6?1:0;
const expScale=lv=>1+.115*(lv-1)+.0026*(lv-1)**2;
function unit(id,p,slot,side,s=null,mod={}){
  const spec=mod.template||SPECIES[id], raw=spec.base;
  const mult=expScale(p.lv)*(1+.16*p.t+.035*(p.bond||0))*(spec.legend?1.07:1)*(mod.factor||1);
  const bonus=i=>s&&s.tact===i?taktVal(s):0;
  const rune=i=>s&&p.runes?.includes(i)?RUNES[i][2]*s.runeLv[i]:0;
  const training=s&&p.study,trained=i=>training?training.points[i]*STUDY[i][2]:0;
  const hp=Math.round(raw[0]*mult*(1+(bonus(1)+rune(2)+trained(0))/100)*(mod.vitality||1));
  const atk=Math.round(raw[1]*mult*(1+(bonus(0)+rune(0)+trained(1))/100)*(mod.force||1));
  const def=Math.round(raw[2]*mult*(1+(bonus(4)+rune(1)+trained(2))/100));
  const spd=Math.round((raw[3]+p.lv*2)*(1+(bonus(2)+rune(3)+trained(3))/100));
  const crit=8+bonus(3)+rune(4)+trained(4);
  const mp=clamp((mod.energy??50)+bonus(5)+rune(5)+trained(5),0,100);
  const power=Math.round(hp*.55+atk*2.9+def*1.7+spd*1.3+crit*3+mult*(bonus(6)+bonus(7)+(mp-50))*.9);
  return {key:side*10+slot,id,slot,side,e:spec.e,t:p.t,lv:p.lv,hp,max:hp,atk,def,spd,crit,mp,power,
    faceKey:s?.cup&&side===0?wornKey(id,p.t,s):undefined,
    focusTrait:training?training.focus:-1,traitUsed:false,
    boss:!!mod.boss,shield:0,heal:1+bonus(6)/100,burst:1+bonus(7)/100,
    burn:0,ember:0,frozen:0,up:0,weak:0,revived:false,alive:true,acted:false};
}
function party(s=S){
  return ORD.filter(i=>s.team[i]!==null).map(i=>unit(s.team[i],s.pets[s.team[i]],i,0,s));
}
const rating=arr=>total(arr.map(p=>p.power));
const speedOf=arr=>total(arr.map(p=>p.spd));
const chartStar=(s=S)=>total(s.stars);
const titleOf=u=>u.unitName||pname(u.id,u.t);
const unitPic=u=>u.faceKey||ppic(u.id,u.t);
const positions=[
  [5,1,7,2,8],[2,8,4,0,6],[5,2,8,3,4],[4,2,8,1,7],[5,0,6,2,8],[5,7,1,3,8]
];
const GUARD_NAMES=['树冠的庇护','海潮回响','炉心护甲','冰雪屏障','群星祝福'];
const GUARD_TIPS=['每轮开始恢复 4% 生命。使用火系强攻快速压低生命。','每轮开始全队获得 10 气势。用控气势的绝技应对。','前 3 轮获得生命上限 8% 的护盾。水系能破开防线。','普通攻击会降低受击者 15 气势。用加气势的伙伴抢先出手。','从第 3 轮起攻击提升 25%。集中火力尽早解决后排。'];
const RIVALS=[
  ['栀子的花园','hana',[6,2,8,12,3],1],
  ['满叔的护航队','merchant',[7,1,5,3,10],2],
  ['阿锤的发条队','cog',[13,9,0,8,4],3],
  ['弦月的夜巡队','luna',[10,11,16,4,5],4],
  ['希娅的远航队','captain',[14,13,1,15,2],0],
  ['长老的星空队','sage',[16,17,14,15,11],5]
];
const kinds={story:'主线冒险',wild:'野外相遇',tower:'试炼之塔',legend:'传说契约',rival:'友谊竞技',puzzle:'破阵课堂',tale:'岛屿奇遇'};
function makeEncounter(kind,i=0,area=0,s=S){
  if(kind==='flight')return flightEncounter(i,s);
  if(kind==='maze')return mazeEncounter(i,s);
  if(kind==='titan')return titanEncounter(i,s);
  let title,subtitle='',ids,lv,boss=false,layout,scene,guard=-1,skillTip='',gift={},first=false,
    rate=1,force=1,health=1,fixed=null,rules=null;
  const name=kinds[kind];let code='';
  switch(kind){
    case 'story':{
      const st=STORY[i];
      ({title,ids,area,boss,code}=st);lv=st.level;
      subtitle=AREAS[area].name+' · '+code;
      first=!s.stars[i];rate=.77+Math.min(.22,i*.012);
      layout=positions[i%positions.length];
      if(boss){
        layout=positions[i%2?0:4];guard=area-1;health=1.68;force=1.12;
        skillTip=GUARD_NAMES[guard]+' · '+GUARD_TIPS[guard];
      }
      gift=first?{coin:360+area*115,gem:boss?18:6,fruit:boss?5:2,shard:boss?5:2}:{coin:90+lv*7,fruit:1};
      if(first&&boss){gift.egg=1;gift['rune'+(area%6)]=1}
      if(first&&i%5===2)gift.orb=2;
      if(first&&i===0)gift.orb=2;
      if(first&&i===1)gift.rune5=1;
      if(first&&i===3)gift.rune2=1;
      if(first&&i===6)gift.rune3=1;
      if(first&&i===8)gift.rune4=1;
      break;
    }
    case 'wild':{
      if(SPECIES[i]?.nocturnal){
        area=nightArea(i);lv=nightLevel(i);
        const support=AREAS[area].wild||[0,2,1,5];
        title=pname(i,artLevel(lv));subtitle='星夜 · '+AREAS[area].name;
        ids=[i,...support.slice(0,area<2?1:area<4?2:3)];
        rate=.8+.025*area;gift={coin:135+lv*7,fruit:2};layout=positions[0];
        scene=AREAS[area].bg+'Night';
        skillTip=s.pets[i]?'再次结契可提高羁绊。':'夜行精灵只在星夜出没。勾选契约球，获胜便可结契。';
        break;
      }
      area=area||Math.max(1,s.area);
      const pool=AREAS[area].wild;
      lv=1+(area-1)*5+pool.indexOf(i);
      title=pname(i,artLevel(lv));subtitle='野外 · '+AREAS[area].name;
      ids=[i,pool[(pool.indexOf(i)+1)%4]];
      if(area>=2)ids.push(pool[(pool.indexOf(i)+2)%4]);
      if(area>=4)ids.push(pool[(pool.indexOf(i)+3)%4]);
      rate=.82;gift={coin:100+lv*6,fruit:1};layout=positions[0];
      skillTip=s.pets[i]?'重复结契会提升羁绊，每级生命、攻击、防御 +3.5%。':'装备契约球并获胜，目标会以初始形态加入队伍。';
      break;
    }
    case 'tower':{
      const floor=i+1;area=i%5+1;boss=floor%5===0;
      title='试炼之塔 · '+floor+' 层';subtitle='登塔挑战';scene='arena';
      lv=2+Math.floor(i*1.24);first=i>=s.tower;
      ids=[(i*7+6)%15,(i*5+1)%15,(i*3+8)%15,(i*11+3)%15,(i*13+10)%15].slice(0,Math.min(5,3+Math.floor(i/2)));
      if(boss){ids[0]=[14,9,10,15,16,17,16][floor/5-1];guard=(floor/5-1)%5;health=1.42;force=1.09;skillTip=GUARD_TIPS[guard]}
      if(floor===35){
        ids=[16,15,17,14,5];
        skillTip='龙息波及整列，守卫单独站在前排。敌方每轮 +10 气势，可集火龙皇或治疗。';
      }
      rate=.85+Math.min(.3,i*.009);layout=positions[boss?0:i%6];
      gift=first?{coin:400+floor*50,gem:boss?25:7,shard:boss?6:2,fruit:3}:{coin:160+lv*8,fruit:1};
      if(first)gift['rune'+i%6]=1;
      if(first&&boss)gift.egg=1;
      break;
    }
    case 'legend':{
      const c=LEGENDS[i];area=c.area;ids=c.ids;lv=c.lv;boss=true;
      title=pname(c.id,2);subtitle='传说契约';health=1.94;force=1.2;
      rate=1.05;layout=positions[0];first=!s.contracts.includes(c.id);
      skillTip=c.tip;gift=first?{coin:2800,gem:50,shard:9,drink:5}:{coin:420,shard:1};
      break;
    }
    case 'tale':{
      const t=TALES[i];area=i;ids=t.team;lv=t.lv;boss=true;
      title=t.title;subtitle='奇遇 · '+AREAS[i].name;
      rate=.68+Math.min(4,i)*.063;force=1;health=1.24;layout=positions[i];first=!s.pets[t.id];
      skillTip=t.tip;gift=first?{coin:800+i*250,gem:15+5*i,shard:4+i,drink:2+i}:{coin:160+lv*8,fruit:1};
      break;
    }
    case 'rival':{
      const rival=RIVALS[i];area=rival[3];title=rival[0];subtitle='竞技场 · 模拟对手';
      scene='arena';ids=rival[2];lv=[3,8,13,19,26,36][i];
      rate=.91+i*.055;layout=positions[i];first=!s.rewards.includes(100+i);
      gift=first?{coin:800+180*i,gem:15,shard:3,drink:2}:{coin:130+12*lv,fruit:1};
      break;
    }
    case 'puzzle':{
      const b=PUZZLES[i];title=b.name;subtitle='破阵课堂 · 第 '+(i+1)+' 课';
      scene='arena';area=0;lv=10;ids=b.foes;layout=b.slots;rate=b.rate;
      skillTip=b.tip;first=!s.puzzles.includes(i);fixed=b;rules=b.rules;
      gift=first?{gem:20,shard:3,drink:2}:{coin:100};break;
    }
    default:throw new Error('Unknown adventure');
  }
  const enemies=ids.map((id,j)=>{
    const chief=boss&&!j,level=clamp(lv-(j>0&&boss?1:0),1,LV_MAX);
    return unit(id,{lv:level,t:chief?2:artLevel(level)},layout[j],1,null,
      {boss:chief,factor:rate,force:chief?force:1,vitality:chief?health:1,energy:chief?(kind==='tale'?100:75):50});
  });
  return {kind,i,title,name,code,area,boss,guard,lv,subtitle,skillTip,scene:scene||AREAS[area].bg+(s.night?'Night':''),
    gift,first,enemies,fixed,rules,capture:kind==='wild'&&s.items.orb>0};
}
function allowedBattle(kind,i,s=S){
  if(!Number.isSafeInteger(i)||i<0)return false;
  switch(kind){
    case 'story':return i<STORY.length&&i<=progress(s);
    case 'flight':return flightAllowed(i,s);
    case 'maze':return !!mazeAtGate(i,s);
    case 'titan':return !!TITANS[i]&&progress(s)>=TITANS[i].min;
    case 'tide':return tideCast(i,s);
    case 'gate':return gateEnabled(i,s);
    case 'card':case 'pier':return i===0;
    case 'watch':return watchEnabled(i,s);
    case 'tower':return i<TOWER_MAX&&i<=s.tower;
    case 'legend':return !!LEGENDS[i]&&progress(s)>=LEGENDS[i].min;
    case 'tale':return i<=openArea(s)&&!!s.tales[i]?.solved;
    case 'rival':return i<RIVALS.length;
    case 'wild':return SPECIES[i]?.nocturnal?s.night&&nightAvailable(i,s):AREAS.slice(1,1+openArea(s)).some(a=>a.wild.includes(i));
    case 'puzzle':return i<PUZZLES.length;
    case 'slate':return i<SLATES.length;
    case 'ring':return i<3;
    case 'spar':return i===0;
    case 'cup':case 'cupView':return s.cup.run?.tier===i;
  }
  return false;
}
function takeWin(enc,result,s=S){
  const {kind,i,lv,first}=enc;
  const loot={...enc.gift}, levels=[], was=heroLv(s);
  let caught=null;
  if(enc.settled||!result.win)return null;
  enc.settled=true;
  countStat('wins',1,s);
  const stars=1+Number(!result.losses)+Number(result.round<=6);
  if(kind==='story'){
    s.stars[i]=Math.max(s.stars[i],stars);
    countStat('story',1,s);
  }
  if(kind==='wild'){
    countStat('wild',1,s);
    if(enc.capture&&pay({orb:1},s)){
      const msg=gainPet(i,Math.max(2,lv),s);caught={id:i,msg};
      countStat('capture',1,s);
    }
  }
  if(kind==='tower')s.tower=Math.max(s.tower,i+1);
  if(kind==='maze')caught=finishMaze(enc,s);
  if(kind==='titan')s.titans[i]=Math.min(s.titans[i]||8,result.round);
  if(kind==='rival'&&first)s.rewards.push(100+i);
  if(kind==='puzzle'&&first)s.puzzles.push(i);
  if(kind==='legend'&&first){
    const id=LEGENDS[i].id;s.contracts.push(id);
    caught={id,msg:gainPet(id,lv,s)};
  }
  if(kind==='tale'&&first){
    const id=TALES[i].id;
    s.tales[i].started=false;
    caught={id,msg:gainPet(id,Math.max(2,lv),s)};
    countStat('tale',1,s);
  }
  const exp=kind==='puzzle'?0:Math.round((70+lv*20)*(kind==='story'&&first?1.08:kind==='wild'?.75:.85));
  if(kind==='flight')resolveFlight(enc,result,s);
  if(exp>0)for(const id of kind==='flight'?result.crew.map(u=>u.id):allyIds(s)){
    const p=s.pets[id],change=giveXp(p,exp);
    if(change)levels.push({id,change,lv:p.lv});
  }
  s.xp+=first?54+lv*2:23;
  if(heroLv(s)>was){loot.gem=(loot.gem||0)+5;loot.fruit=(loot.fruit||0)+2}
  if(s.nest)s.nest.wins=Math.min(2,s.nest.wins+1);
  addItems(loot,s);
  message('战胜了「'+enc.title+'」'+(caught?'，与'+pname(caught.id)+'结契！':'！'),s);
  return {loot,levels,stars,caught,exp,hero:heroLv(s)>was};
}

;
'use strict';
/*
 * One deterministic transition per event. The renderer can fast-forward, suspend
 * or replay these events without changing initiative, random rolls or settlement.
 */
class Duel{
  constructor(team,enc,seed=1){
    this.all=[...team,...enc.enemies].map(u=>({...u}));
    if(enc.guest)this.all.push(dormantGuest(team,enc.guest));
    this.gateQueue=null;
    this.enc=enc;
    this.seed=seed>>>0;
    this.round=0;this.queue=[];this.result=null;this.turns=0;
    this.focus=null;this.charge=100;this.losses=0;this.dealt={};this.healed={};
    const left=speedOf(team),right=speedOf(enc.enemies);
    this.initiative=left===right&&(enc.kind==='spar'||enc.kind==='ring'||enc.kind==='card'||enc.kind==='pier'&&!enc.pair)?this.seed%2:left>=right?0:1;
    if(enc.kind==='titan')this.initiative=1;
    this.order=[];
    this.booked=null;this.duet=null;
    this.closed=false;
  }
  rand(){if(this.enc.kind==='slate')return .5;this.seed=(Math.imul(this.seed,1664525)+1013904223)>>>0;return this.seed/4294967296}
  team(side){return this.all.filter(u=>u.side===side&&u.alive)}
  get(key){return this.all.find(u=>u.key===key)}
  publish(ev){
    this.observe?.(ev,this);
    return ev;
  }
  stop(){
    if(this.result)return true;
    const rules=this.enc.rules;
    const lost=!this.team(0).length;
    const dead=!this.team(1).length;
    const limit=rules?.rounds||20;
    const timeOut=this.round>=limit&&this.gateQueue==null&&!this.queue.some(k=>this.get(k)?.alive);
    const failed=(rules?.safe&&this.losses>0)||false;
    if(lost||dead||timeOut||failed){
      this.result={win:!lost&&dead&&!failed,round:this.round,losses:this.losses,
        reason:failed?'需全员存活':!dead&&!lost&&timeOut?'超出回合限制':'',turns:this.turns};
      if(this.enc.kind==='flight')this.result.crew=this.all.filter(u=>!u.side).map(u=>({id:u.id,hp:u.hp,max:u.max}));
      return true;
    }
    return false;
  }
  begin(e){
    this.round++;
    if(this.round>1)this.charge=Math.min(this.charge+(this.enc.resonance||35),100);
    const x=this.team(0),y=this.team(1);
    for(const u of this.all)u.acted=false;
    const rank=a=>a.sort((a,b)=>ORD.indexOf(a.slot)-ORD.indexOf(b.slot));
    const a=rank(this.initiative===0?x:y),b=rank(this.initiative===0?y:x);
    const pairs=[];
    for(let j=0;j<Math.max(a.length,b.length);j++)pairs.push(a[j],b[j]);
    this.queue=pairs.filter(Boolean).map(u=>u.key);
    this.order=[...this.queue];
    e.type='round';e.round=this.round;
    if(this.round===1)for(const u of this.all){
      if(u.focusTrait===2&&studyTrigger(this,e,u,2))this.protect(e,u,u.max*.15);
    }
    if(this.enc.song)for(const v of x)this.energy(v,this.enc.song);
    if(this.enc.kind==='tide')applyTide(this,e);
    if(this.enc.kind==='gate')gateRule(this,e);
    const chief=y.find(u=>u.boss);
    if(chief){
      if(chief.colossus)makeOmen(this,e,chief);
      switch(this.enc.guard){
        case 0: this.heal(e,chief,chief.max*.04,chief);break;
        case 1: for(const v of y)this.energy(v,10);break;
        case 2: if(this.round<=3)this.protect(e,chief,chief.max*.08);break;
      }
    }
    return e;
  }
  energy(t,n){t.mp=clamp(t.mp+n,0,100)}
  effect(e,t,type,value='',extra={}){
    e.effects.push({key:t.key,type,value,...extra});
  }
  heal(e,t,v,u){
    if(!t.alive)return;
    const n=Math.min(t.max-t.hp,Math.max(0,Math.round(v*(u?.heal||1))));
    if(n>0){
      t.hp+=n;this.effect(e,t,'heal',n);
      if(u)this.healed[u.key]=(this.healed[u.key]||0)+n;
    }
  }
  protect(e,t,v){
    const prev=t.shield;
    t.shield=Math.min(Math.round(t.max*.6),prev+Math.round(v));
    if(t.shield>prev)this.effect(e,t,'shield',t.shield-prev);
  }
  cleanse(e,t){
    if(t.weak||t.burn||t.frozen)this.effect(e,t,'nice','净化');
    t.weak=t.burn=t.frozen=0;
  }
  hurt(e,t,n,extras={},u=null){
    if(!t.alive)return 0;
    const num=Math.max(1,Math.round(n)),absorb=Math.min(t.shield,num);
    t.shield-=absorb;
    const actual=Math.min(t.hp,num-absorb);
    t.hp-=actual;
    this.effect(e,t,'hit',num,{...extras,absorb});
    if(u)this.dealt[u.key]=(this.dealt[u.key]||0)+actual+absorb;
    if(t.hp<=0){
      if(t.id===15&&!t.revived){
        t.revived=true;t.hp=Math.round(t.max*.28);t.mp=50;t.weak=t.frozen=t.burn=0;
        this.effect(e,t,'heal','复苏');
      }else{
        t.alive=false;t.mp=t.burn=t.weak=t.up=t.frozen=0;
        if(this.booked?.includes(t.key)){this.booked=null;e.cancelDuo=true}
        if(t.key===this.focus)this.focus=null;
        if(t.side===0&&!t.summoned)this.losses++;
        e.fallen.push(t.key);
      }
    }
    if(actual>0&&t.alive&&t.focusTrait===0&&t.hp*2<=t.max&&studyTrigger(this,e,t,0))this.heal(e,t,t.max*.15);
    return actual;
  }
  resolve(e,u,ult){
    const allies=this.team(u.side),foes=this.team(1-u.side);
    const row=x=>Math.floor(x.slot/3),col=x=>x.slot%3;
    const weakFirst=(a,b)=>a.hp/a.max-b.hp/b.max||a.hp-b.hp;
    const low=[...allies].sort(weakFirst);
    const distance=t=>Math.abs(row(t)-row(u))*10-col(t);
    const primary=foes.find(v=>!u.side&&v.key===this.focus)||
      [...foes].sort((a,b)=>distance(a)-distance(b)||a.slot-b.slot)[0];
    if(!primary)return;
    e.target=primary.key;
    const flareUp=ult&&u.focusTrait===1&&studyTrigger(this,e,u,1);
    const sharpEye=!ult&&u.focusTrait===4&&studyTrigger(this,e,u,4);
    const atk=u.atk*(flareUp?1.15:1)*(u.up?1.2:1)*(u.weak?.75:1)*
      (u.boss&&this.enc.guard===4&&this.round>=3?1.25:1);
    const hit=(v,ratio=1)=>{
      const crit=this.rand()*100<u.crit||sharpEye;
      const multiplier=getAff(u.e,v.e);
      const final=Math.max(.45*atk,atk-v.def*.59)*ratio*(ult?u.burst:1)*(v.exposed?1.3:1)*
        (crit?1.55:1)*(.96+.08*this.rand())*multiplier*(1+Math.max(0,this.round-6)*.16);
      const n=this.hurt(e,v,final,{crit,aff:multiplier},u);
      if(v.alive&&!v.colossus)this.energy(v,25);
      return n;
    };
    const ignite=(v,d)=>{
      if(!v.alive)return;
      v.burn=d;v.ember=Math.round(.4*atk);this.effect(e,v,'bad','灼烧');
    };
    const line=foes.filter(v=>row(v)===row(primary));
    const column=foes.filter(v=>col(v)===col(primary));
    if(!ult){
      hit(primary);
      if(u.boss&&this.enc.guard===3)this.energy(primary,-15);
      this.energy(u,25);
      if(u.focusTrait===3&&studyTrigger(this,e,u,3))this.energy(u,25);
    }else{
      u.mp=0;
      if(u.keeper!=null)keeperSpell(this,e,u,{hit,ignite,primary,line,foes,allies,weakFirst,atk});
      else if(u.spirit!=null)spiritSpell(this,e,u,{hit,ignite,primary,column,line,low,foes,allies,weakFirst,atk});
      else switch(u.id){
        case 0:hit(primary,2.05);ignite(primary,2);break;
        case 1:for(const v of line){hit(v,1.58);this.energy(v,-25)}break;
        case 2:for(const v of allies)this.heal(e,v,.88*atk,u);
          this.heal(e,low[0],.85*atk,u);e.target=low[0].key;break;
        case 3:{
          const vs=foes.sort(weakFirst).slice(0,2);e.target=vs[0].key;
          vs.forEach(v=>hit(v,1.57));break;
        }
        case 4:{
          const v=foes.sort(weakFirst)[0];e.target=v.key;
          hit(v,2.45);if(!v.alive)this.energy(u,65);break;
        }
        case 5:for(const v of low.slice(0,2)){
          this.cleanse(e,v);this.heal(e,v,1.42*atk,u);this.energy(v,25)
        }e.target=low[0].key;break;
        case 6:hit(primary,1.46);this.protect(e,u,u.max*.3*u.heal);break;
        case 7:for(const v of column){
          hit(v,1.44);
          if(v.alive){v.weak=2;this.effect(e,v,'bad','虚弱')}
        }break;
        case 8:hit(primary,1.52);for(const v of allies){
          this.energy(v,28);this.effect(e,v,'nice','气势↑')
        }break;
        case 9:hit(primary,1.43);for(const v of allies)this.protect(e,v,u.max*.13*u.heal);break;
        case 10:hit(primary,2.21);
          if(primary.boss)this.energy(primary,-25);else if(primary.alive){
            primary.frozen=1;this.effect(e,primary,'bad','冰封')
          }break;
        case 11:for(const v of foes){
          hit(v,.86);this.energy(v,-30);if(v.alive)this.effect(e,v,'bad','气势↓')
        }break;
        case 12:for(const v of foes)hit(v,1.03);this.heal(e,low[0],atk*.9,u);break;
        case 13:for(const v of line)hit(v,1.54);this.protect(e,u,u.max*.18*u.heal);break;
        case 14:hit(primary,2.1);for(const v of allies){
          v.up=v===u?3:2;this.effect(e,v,'nice','攻击↑')
        }break;
        case 15:for(const v of foes){hit(v,1.08);ignite(v,1)}break;
        case 16:{
          let n=0;for(const v of column)n+=hit(v,1.8);
          this.heal(e,u,n*.36,u);break;
        }
        case 17:for(const v of foes)hit(v,1);
          for(const v of allies){this.cleanse(e,v);this.heal(e,v,.52*atk,u)}
          break;
        case 18:{
          hit(primary,1.38);
          const duo=allies.filter(v=>v!==u).sort((a,b)=>b.atk-a.atk).slice(0,2);
          for(const v of duo){v.up=2;this.energy(v,35);this.effect(e,v,'nice','齐奏↑')}
          break;
        }
        case 19:{
          e.target=low[0].key;
          for(const v of low.slice(0,3)){
            this.cleanse(e,v);this.heal(e,v,.90*atk,u);this.protect(e,v,.55*atk*u.heal);
          }
          break;
        }
        case 20:
          for(const v of line)hit(v,1.40);
          for(const v of allies)if(row(v)===row(u))this.protect(e,v,u.max*.19*u.heal);
          break;
        case 21:
          for(const v of column){hit(v,v.burn?2.15:1.60);ignite(v,2)}
          break;
        case 22:{
          const v=foes.sort((a,b)=>b.mp-a.mp||weakFirst(a,b))[0];e.target=v.key;
          hit(v,2.05);
          if(v.alive){
            const stolen=Math.min(v.mp,50);
            this.energy(v,-stolen);this.energy(u,stolen);
            this.effect(e,v,'bad','气势↓');this.effect(e,u,'nice','气势↑');
          }
          break;
        }
        case 23:{
          const swift=foes.sort((a,b)=>b.spd-a.spd||weakFirst(a,b)).slice(0,3);
          e.target=swift[0].key;
          swift.forEach((v,i)=>{hit(v,[1.7,1.4,1.1][i]);if(!v.alive)this.energy(u,30)});
          break;
        }
        case 24:{
          hit(primary,1.32);
          const recipients=allies.filter(v=>v!==u).sort((a,b)=>a.mp-b.mp||weakFirst(a,b)).slice(0,2);
          for(const v of recipients){
            this.cleanse(e,v);this.energy(v,55);this.effect(e,v,'nice','来信↑');
          }
          break;
        }
        case 25:{
          let sum=0;
          for(const v of foes)sum+=hit(v,.87);
          this.heal(e,u,sum*.35,u);break;
        }
        case 26:
          hit(primary,1.32);
          for(const v of allies)if(col(v)===col(u))this.protect(e,v,u.max*.21*u.heal);
          break;
        case 27:
          e.target=low[0].key;
          low.slice(0,3).forEach((v,j)=>{
            this.heal(e,v,atk*[1.6,1.1,.8][j],u);this.energy(v,20);this.effect(e,v,'nice','气势↑');
          });
          break;
        case 28:{
          const v=foes.sort((a,b)=>b.shield-a.shield||distance(a)-distance(b))[0];e.target=v.key;
          if(v.shield){
            const removed=Math.ceil(v.shield/2);v.shield-=removed;
            this.effect(e,v,'bad','破盾 '+removed);
          }
          hit(v,2.05);break;
        }
        case 29:
          e.target=low[0].key;
          for(const v of allies)this.heal(e,v,atk*.69,u);
          for(const v of low.slice(0,2))this.protect(e,v,v.max*.16*u.heal);
          break;
        case 30:
          hit(primary,1.6);ignite(primary,2);this.protect(e,u,(u.max-u.hp)*.6*u.heal);break;
        case 31:{
          const charged=primary.mp>=75;
          hit(primary,charged?2.45:1.78);
          if(charged&&primary.alive){this.energy(primary,-50);this.effect(e,primary,'bad','气势↓')}
          break;
        }
        case 32:{
          const moved=foes.filter(v=>v.acted);
          const v=(moved.length?moved:foes).sort(weakFirst)[0];
          e.target=v.key;hit(v,moved.length?2.35:1.82);break;
        }
        case 33:{
          for(const v of foes)hit(v,.91);
          const v=foes.filter(a=>a.alive).sort((a,b)=>b.atk-a.atk)[0];
          if(v){v.weak=2;this.effect(e,v,'bad','虚弱')}
          break;
        }
        case 34:
          for(const v of column)hit(v,1.48);
          for(const v of allies)if(row(v)===row(u)){
            this.cleanse(e,v);v.up=v===u?3:2;this.effect(e,v,'nice','攻击↑');
          }
          break;
        case 35:{
          const lit=primary.burn>0;
          hit(primary,2.15);
          if(lit)for(const v of line)if(v!==primary)hit(v,.92);
          break;
        }
        case 36:
          hit(primary,1.56);
          for(const v of low.slice(0,2)){this.protect(e,v,u.max*.18*u.heal);this.cleanse(e,v)}
          break;
        case 37:
          hit(primary,1.45);
          for(const v of allies)if(v!==u){
            this.energy(v,v.acted?40:25);this.effect(e,v,'nice','气势↑');
          }
          break;
        case 38:{
          let n=0;
          for(const v of column)n+=hit(v,1.55);
          this.heal(e,low[0],n*.60,u);break;
        }
        case 39:{
          const v=foes.sort((a,b)=>Number(!!b.up)-Number(!!a.up)||b.atk-a.atk||weakFirst(a,b))[0];
          const boosted=v.up>0;e.target=v.key;
          if(boosted){v.up=0;this.effect(e,v,'bad','驱散')}
          hit(v,boosted?2.5:2.04);break;
        }
        case 40:
          hit(primary,1.9);ignite(primary,2);
          if(primary.alive)for(const v of line)if(col(v)<col(primary))hit(v,1.05);
          break;
        case 41:
          e.target=low[0].key;
          for(const v of low.slice(0,2)){
            const urgent=v.hp*2<v.max;
            this.cleanse(e,v);this.heal(e,v,1.45*atk,u);
            if(urgent){this.energy(v,50);this.effect(e,v,'nice','气势↑')}
          }
          break;
        case 42:
          hit(primary,1.55);
          for(const v of allies){
            if(row(v)===row(u))this.protect(e,v,u.max*.16*u.heal);
            else {this.energy(v,20);this.effect(e,v,'nice','气势↑')}
          }
          break;
        case 43:
          e.target=low[0].key;
          this.cleanse(e,low[0]);this.heal(e,low[0],1.9*atk,u);
          for(const v of low.slice(1))this.protect(e,v,v.max*.1*u.heal);
          break;
        case 44:{
          const ratio=column.some(v=>v.burn)?1.78:1.42;
          for(const v of column){hit(v,ratio);ignite(v,2)}
          break;
        }
        case 45:
          hit(primary,1.37);
          for(const v of allies.filter(v=>v!==u).sort((a,b)=>a.mp-b.mp).slice(0,2)){
            this.energy(v,50);v.up=Math.max(v.up,1);this.effect(e,v,'nice','鼓舞');
          }
          break;
        case 46:{
          const ratio=.88+.08*allies.filter(v=>v.shield>0).length;
          for(const v of foes)hit(v,ratio);
          this.energy(u,25);this.effect(e,u,'nice','气势↑');
          break;
        }
        case 47:{
          const v=[...foes].sort((a,b)=>b.mp-a.mp||weakFirst(a,b))[0];
          e.target=v.key;const amount=Math.min(40,v.mp);
          hit(v,v.mp===100?2.5:2.08);
          if(amount>0){
            if(v.alive){this.energy(v,-amount);this.effect(e,v,'bad','气势↓')}
            this.energy(u,amount);this.effect(e,u,'nice','吸取 +'+amount);
          }
          break;
        }
      }
      if(u.focusTrait===5&&studyTrigger(this,e,u,5))this.energy(u,25);
    }
  }
  cast(signal){
    if(this.charge<100||this.result||this.enc.fixed||!this.round)return null;
    const e={type:'command',signal,effects:[],fallen:[]};
    this.charge=0;
    const friends=this.team(0);
    for(const v of friends){
      if(signal==='guard')this.protect(e,v,v.max*.215);
      else if(signal==='boost'){this.energy(v,40);this.effect(e,v,'nice','气势↑')}
      else if(signal==='heal'){this.cleanse(e,v);this.heal(e,v,v.max*.19)}
    }
    return this.publish(e);
  }
  next(){
    if(this.stop())return null;
    if(this.gateQueue!=null){
      const ev=wakeGuest(this);
      if(ev)return ev;
    }
    if(this.booked&&this.get(this.queue[0])?.entered!==this.round){
      const music=performDuet(this);
      if(music)return music;
    }
    const ev={type:'move',effects:[],fallen:[]};
    while(this.queue.length&&!this.get(this.queue[0]).alive)this.queue.shift();
    if(!this.queue.length)return this.publish(this.begin(ev));
    const u=this.get(this.queue.shift());
    ev.actor=u.key;u.acted=true;this.turns++;
    if(u.burn){
      u.burn--;
      this.hurt(ev,u,u.ember,{burn:true});
    }
    if(!u.alive||u.frozen){
      ev.type='skip';
      if(u.alive){u.frozen=0;this.effect(ev,u,'bad','冰封')}
    }else if(u.colossus){
      resolveTitan(this,ev,u);
    }else{
      if(!u.side&&(this.enc.kind==='watch'||this.enc.kind==='pier'&&this.enc.pair))relayBeforeMove(this,ev,u);
      ev.ult=u.mp>=100;
      ev.skill=spiritSpec(u)[ev.ult?'skill':'normal'];
      this.resolve(ev,u,ev.ult);
      if(!u.side&&u.alive)u.played=true;
      if(ev.ult&&!u.side&&u.alive&&!u.summoned&&this.enc.guest&&this.team(1).length){
        const guest=this.all.find(v=>v.dormant);
        if(guest&&(guest.guide===-1||guest.guide===u.id))this.gateQueue=u.key;
      }
    }
    u.weak=Math.max(0,u.weak-1);u.up=Math.max(0,u.up-1);
    if(ev.type==='move'&&this.enc.conductor)useCaptain(this,ev,u);
    this.stop();return this.publish(ev);
  }
  run(){
    while(!this.result&&this.turns<250)this.next();
    if(!this.result)throw new Error('Battle did not terminate');
    return this.result;
  }
}

;
'use strict';
/* One immutable draw per entry. A spectator can replay any CPU tie without
   writing the draw or touching the player's team, resources or random stream. */
const CUPS=[
  {name:'初芽杯',min:5,lv:[8,10,11],medals:2,bonus:3,bg:'grove',motto:'苔阶上，还留着上一届冠军的小脚印。'},
  {name:'云帆杯',min:15,lv:[20,23,26],medals:3,bonus:5,bg:'reef',motto:'千帆齐发，从海湾到竞技场的最后一程。'},
  {name:'星冠杯',min:25,lv:[39,43,47],medals:4,bonus:7,bg:'cupFinal',motto:'今夜，整片云海都能看见夺冠的烟花。'}
];
const CUP_ROUNDS=['八强赛','半决赛','决赛','冠军'];
const CAPTAINS=[
  ['夏焰','赤轮车队',3,0,[9,21,15,0,27],'引擎热好啦！跟得上这次冲刺吗？'],
  ['蓝汀','远洋水手团',1,1,[7,10,1,28,29],'听海浪的节拍。第三声，向右转舵！'],
  ['苔米','蘑菇乐团',6,2,[6,26,12,34,2],'伙伴们，等他们听完最后一个音符。'],
  ['雷诺','跃动电台',2,3,[13,31,3,23,8],'快一点，再快一点！今晚由我来打碟。'],
  ['夜芙','紫月茶会',5,4,[20,32,16,25,11],'星星说，今天会碰到一位有趣的客人。'],
  ['老柯','北风邮局',4,5,[26,4,22,24,5],'最后一封加急信，寄给冠军。'],
  ['珀恩','晨光骑士团',7,0,[20,14,35,17,29],'请多指教。愿星光记下你我的名字。'],
  ['可可','樱莓厨房',6,3,[30,33,18,19,23],'再给他们一点甜头，尝尝我的拿手好戏。'],
  ['栗尾','橡果探险家',0,5,[13,28,12,4,19],'我藏的坚果，现在都成小树啦！']
];
const COSTUMES=[
  ['苍焰巡夜','提着夜蓝色的灯火，巡过每一座亮灯的小岛。'],
  ['珊瑚朝霞','第一缕阳光落进海湾，礁石上的珍珠泛起粉色。'],
  ['枫铃拾秋','金铃响起时，把第一片红叶夹进旅人的手札。']
];
const SUIT_PRICE=9;
const emptyCup=()=>({run:null,entries:0,wins:[0,0,0],crowns:[0,0,0],medals:0,owned:[],worn:[]});
const cupComplete=run=>run.out||run.wins===3;
const wornKey=(id,t,s=S)=>s.cup?.worn?.includes(id)?'suit'+id+t:ppic(id,t);
function restoreCup(s,raw){
  if(!raw)return;
  const c=s.cup,num=n=>Number.isSafeInteger(n)?clamp(n,0,SAVE_MAX):0;
  c.entries=num(raw.entries);c.medals=num(raw.medals);
  for(const i of range(3)){
    c.wins[i]=num(raw.wins?.[i]);
    c.crowns[i]=Math.min(num(raw.crowns?.[i]),Math.floor(c.wins[i]/3));
    if(s.pets[i]&&Array.isArray(raw.owned)&&raw.owned.includes(i)){
      c.owned.push(i);
      if(Array.isArray(raw.worn)&&raw.worn.includes(i))c.worn.push(i);
    }
  }
  const r=raw.run;
  if(!r||!Number.isInteger(r.tier)||!CUPS[r.tier]||progress(s)<CUPS[r.tier].min||
     !Number.isSafeInteger(r.seed)||r.seed<0||r.seed>0xffffffff)return;
  const wins=clamp(num(r.wins),0,3);
  c.run={seed:r.seed,tier:r.tier,wins,out:wins<3&&r.out===true};
}
function cupDraw(seed){
  const ids=range(CAPTAINS.length),draw=[-1];
  for(let j=0;j<7;j++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    draw.push(ids.splice(Math.floor(ids.length*seed/4294967296),1)[0]);
  }
  return draw;
}
function cupUnits(who,tier,r,side){
  const [,,tact,layout,ids]=CAPTAINS[who];
  const lv=CUPS[tier].lv[r],t=artLevel(lv);
  const plan={tact,training:TACTICS.map(()=>[1,2,4][tier]),
    runeLv:RUNES.map(()=>[0,2,3+Number(r===2)][tier])};
  const stones={强攻:[0,4],守卫:[1,2],灵术:[0,5],辅助:[5,3],奇袭:[3,0],治愈:[0,2]};
  return ids.map((id,j)=>{
    const p={lv,t,runes:tier?stones[SPECIES[id].role]:[],bond:tier===2?1:0};
    if(tier===2)p.study=suggestedStudy(id,p,plan);
    return unit(id,p,positions[layout][j],side,plan,{factor:tier===0?.83+.05*r:tier===1?.96:1});
  }).sort((a,b)=>ORD.indexOf(a.slot)-ORD.indexOf(b.slot));
}
const cupLeader=(k,s=S)=>k===-1?s.name:CAPTAINS[k][0];
const cupAvatar=k=>k===-1?lookKey():'capt'+k;
function cupMatch(run,m,s=S){
  const {tier,seed}=run,{left,right,r,j}=m,watch=left!==-1;
  const team=watch?cupUnits(left,tier,r,0):party(s);
  const enc={kind:watch?'cupView':'cup',i:tier,name:CUPS[tier].name,code:CUP_ROUNDS[r],
    r,j,runSeed:seed,left,right,title:CAPTAINS[right][1],guard:-1,scene:r===2?'cupFinal':'arena',
    enemies:cupUnits(right,tier,r,1),fixed:watch,captains:[left,right],
    skillTip:watch?'双方自动出战，点选精灵查看状态。':CAPTAINS[right][5]};
  return {enc,team,seed:(seed^Math.imul(0x9e3779b1,1+r*4+j))>>>0};
}
function cupTree(run=S.cup.run){
  const rows=[cupDraw(run.seed)],matches=[];
  for(const r of range(3)){
    const a=rows[r],next=[],ties=[];
    for(let j=0;j<a.length/2;j++){
      const left=a[2*j],right=a[2*j+1],m={r,j,left,right,winner:null};
      if(left!=null&&right!=null&&(r<=run.wins||run.out)){
        if(left===-1)m.winner=run.wins>r?-1:run.out?right:null;
        else{
          const {enc,team,seed}=cupMatch(run,m);
          const result=new Duel(team,enc,seed).run();
          m.winner=result.win?left:right;
          m.rounds=result.round;
        }
      }
      ties.push(m);next.push(m.winner);
    }
    matches.push(ties);rows.push(next);
  }
  return {rows,matches,champion:rows[3][0],active:cupComplete(run)?null:matches[run.wins][0]};
}
function recordCup(enc,win,s=S){
  const c=s.cup,r=c.run;
  if(enc.kind!=='cup'||enc.settled||!r||cupComplete(r)||r.seed!==enc.runSeed||
    r.tier!==enc.i||r.wins!==enc.r||enc.left!==-1||enc.j!==0)return 0;
  enc.settled=true;
  const tier=r.tier,cup=CUPS[tier];
  if(!win){
    r.out=true;
    message(cup.name+' · 在'+CUP_ROUNDS[r.wins]+'遇到了'+cupLeader(enc.right)+'，下次再来！',s);
    return 0;
  }
  r.wins++;c.wins[tier]++;countStat('cupWins',1,s);
  const champion=r.wins===3,earned=cup.medals+(champion?cup.bonus:0);
  if(champion)c.crowns[tier]++;
  c.medals=Math.min(SAVE_MAX,c.medals+earned);
  message(cup.name+' · '+(champion?'捧起冠军奖杯！':'进入'+CUP_ROUNDS[r.wins]+'！')+' 获得 '+earned+' 枚勋章。',s);
  return earned;
}

;
'use strict';
/* The three courts use a tile map. Only legal cardinal moves are saved, so
   undo, resume, click-to-walk and touch steering all share one transition. */
const COURTS=[
  {name:'青篁寺',min:3,guardian:36,guest:37,epithet:'风穿竹影',ending:'钟楼的报时官从来没有迟到过。除了这次，它把三枚回音螺都当成了自己的家。'},
  {name:'珠潮殿',min:10,guardian:38,guest:39,epithet:'潮起珠明',ending:'三枚螺壳拼出一页深海的日记。它偷偷添了一行，今天，终于有人来借书了。'},
  {name:'日轮台',min:20,guardian:40,guest:41,epithet:'扶光入云',ending:'清晨的第一缕阳光穿过螺壳，照亮一枚雪白的羽毛。远处传来了久违的应答。'}
];
const MAZE_W=11,MAZE_H=7;
const MAZE_ARROWS=['↑','→','↓','←'];
const MAZES=[
  ['小径来客',6,2,[37,6,0],'我只迟到了一点点，竹林里的钟怎么就不肯响了？',[
    '##...##...#',
    '#..#....C.#',
    '#.###.###.#',
    '.S..B.O..G.',
    '#.###.###.#',
    '#..#...#..#',
    '##...#...##'
  ]],
  ['暮鼓晨钟',8,4,[6,37,2,8],'树下两个圆台，一边敲早晨，另一边敲黄昏。',[
    '....#...#C.',
    '.S......#..',
    '.#.B.O.....',
    '##.###.##G#',
    '...B.O.#...',
    '.#.......#.',
    '...##..#...'
  ]],
  ['风过山门',11,5,[36,37,8,12,2],'你听，竹林深处还有一声。找到那扇门，我便陪你一起下山。',[
    '##...#....G',
    '...#.O.##..',
    '.#...B....#',
    '.S.#...#...',
    '.#..B..O.#.',
    '..#...#..C.',
    '#...#...###'
  ]],
  ['蓝色来信',17,10,[39,7,1,28],'海潮退了，有人把一封信留在台阶上。字迹还没干。',[
    '.C...#.##..',
    '#.#..O...#.',
    '..#.#..B...',
    '.S..#.#.##G',
    '..B.....O..',
    '.#..#...#..',
    '...##...##.'
  ]],
  ['藏书长廊',20,9,[7,39,33,5,10],'我看不懂这封信。你能帮我把那几排书架推回去吗？',[
    '#..#....#G.',
    '..O#..#....',
    '.#...B..##.',
    '.S.B.#.B.O.',
    '.#..#......',
    '.C..O..#.#.',
    '#.#...##...'
  ]],
  ['沉睡的珍珠',23,12,[38,20,39,29,1],'信上画的是一棵珊瑚。答应我，等它开花，我们再回来看一眼。',[
    '..#C...#..G',
    '.O.#.O...#.',
    '..B...#....',
    '...##.B....',
    '.S..B...#O.',
    '.#..#.#....',
    '...#...##.#'
  ]],
  ['落日提灯',31,14,[40,9,0,27,30],'夕阳快熄了，我去把灯点上。别踩着地上那片发亮的叶子。',[
    '.S..#...#.G',
    '##.....B..#',
    '.O.B.#..#..',
    '...#...#O..',
    '.#...B...#.',
    '.C.##...O..',
    '##...#....#'
  ]],
  ['云间长阶',35,14,[41,26,14,15,23],'只有三块鸣石。余下那一道回声，来自云的背面。',[
    '..O.#...#C.',
    '.#....#O...',
    '...B..B..#.',
    '##..#....#G',
    '..#...#.O..',
    '.S..B....#.',
    '#..#...##..'
  ]],
  ['听见黎明',40,22,[40,41,36,38,39],'天亮之前，能再替我敲一次吗？我想把你的声音带到下一座岛。',[
    'G...#C...#.',
    '##.O..##...',
    '...#..B..O.',
    '...B.#..#..',
    '...B..#..O.',
    '.#.##....#.',
    '.S....#....'
  ]]
].map(([title,lv,par,foes,quote,lines],i)=>{
  const z=Math.floor(i/3),tiles=lines.join(''),indexes=range(tiles.length);
  const m={i,z,title,lv,par,foes,quote,lines,tiles,gate:tiles.indexOf('G'),shell:tiles.indexOf('C'),
    pad:indexes.filter(x=>tiles[x]==='O'),boxes:indexes.filter(x=>tiles[x]==='B'),entry:tiles.indexOf('S')};
  m.neighbors=indexes.map(x=>[-MAZE_W,1,MAZE_W,-1].map((shift,d)=>{
    if((d===1&&x%MAZE_W===MAZE_W-1)||(d===3&&x%MAZE_W===0))return -1;
    const k=x+shift;return k>=0&&k<tiles.length&&tiles[k]!=='#'?k:-1;
  }));
  // Reverse pushes identify the corners where a stone can never reach a pad.
  m.live=new Set(m.pad);
  for(const to of m.live)for(let d=0;d<4;d++){
    const at=m.neighbors[to][d],behind=m.neighbors[at]?.[d]??-1;
    if(at>=0&&behind>=0&&at!==m.gate&&behind!==m.gate)m.live.add(at);
  }
  return m;
});
const freshMazes=()=>MAZES.map(()=>({best:0,shell:false,moves:''}));
const mazeCount=(key,s=S)=>s.mazes.filter(r=>r[key]).length;
const mazePerfect=(s=S)=>s.mazes.filter((r,i)=>r.best>0&&r.best<=MAZES[i].par).length;
const courtShells=(z,s=S)=>s.mazes.slice(z*3,z*3+3).filter(r=>r.shell).length;
const mazeAvailable=(i,s=S)=>!!MAZES[i]&&progress(s)>=COURTS[MAZES[i].z].min&&(i%3===0||s.mazes[i-1].best>0);
const mazeReady=(m,b)=>b.boxes.every(x=>m.pad.includes(x));
const mazeLit=(m,b)=>b.boxes.filter(x=>m.pad.includes(x)).length;
const mazeScore=(i,s=S)=>{
  const a=s.mazes[i];return a.best?1+Number(a.shell)+Number(a.best<=MAZES[i].par):0;
};
function moveMaze(m,b,d){
  const to=m.neighbors[b.at]?.[d];
  if(to==null||to<0||to===m.gate&&!mazeReady(m,b))return null;
  const stone=b.boxes.indexOf(to),boxes=b.boxes.slice();
  if(stone!==-1){
    const dest=m.neighbors[to][d];
    if(dest<0||dest===m.gate||boxes.includes(dest))return null;
    boxes[stone]=dest;
  }
  return {at:to,boxes,pushes:b.pushes+Number(stone!==-1),shell:b.shell||to===m.shell};
}
function readMaze(m,r){
  let b={at:m.entry,boxes:m.boxes.slice(),pushes:0,shell:r.shell};
  for(const c of r.moves){
    if(!'0123'.includes(c))return null;
    b=moveMaze(m,b,Number(c));if(!b)return null;
  }
  return b;
}
function restoreMazes(s,data){
  if(!Array.isArray(data))return;
  for(const m of MAZES){
    if(!mazeAvailable(m.i,s))continue;
    const raw=data[m.i];if(!raw)continue;
    const r=s.mazes[m.i];
    r.best=Number.isInteger(raw.best)&&raw.best>0&&raw.best<=4096?raw.best:0;
    r.shell=r.best>0&&raw.shell===true;
    if(typeof raw.moves==='string'&&raw.moves.length<=4096){
      r.moves=raw.moves;if(!readMaze(m,r))r.moves='';
    }
  }
}
function mazeWalk(m,b){
  const routes=[];routes[b.at]='';
  const todo=[b.at],open=mazeReady(m,b);
  let anchor=b.at;
  for(const at of todo){
    for(let d=0;d<4;d++){
      const k=m.neighbors[at][d];
      if(k<0||routes[k]!=null||k===m.gate&&!open||b.boxes.includes(k))continue;
      routes[k]=routes[at]+d;todo.push(k);anchor=Math.min(anchor,k);
    }
  }
  return {routes,anchor};
}
/* Search over pushes, not steps. All reachable player positions have the
   same push options for a fixed set of stones. Picking up a shell costs no
   pushes, so when reachable it is included on the route before moving a box. */
function solveMaze(m,start,collect=true){
  const seen=new Set(),pending=[];
  function queue(b,path){
    if(b.boxes.some(x=>!m.live.has(x)))return;
    let {routes,anchor}=mazeWalk(m,b);
    if(collect&&!b.shell&&routes[m.shell]!=null){
      b={...b,at:m.shell,shell:true};path+=routes[m.shell];
      routes=mazeWalk(m,b).routes;
    }
    const key=anchor+':'+Number(collect&&b.shell)+':'+b.boxes.slice().sort((a,c)=>a-c).join(',');
    if(seen.has(key))return;
    seen.add(key);pending.push({b,path,routes});
  }
  queue(start,'');
  for(let pointer=0;pointer<pending.length&&pointer<24000;pointer++){
    const {b,path,routes}=pending[pointer];pending[pointer]=null;
    if(mazeReady(m,b)&&routes[m.gate]!=null&&(!collect||b.shell)){
      return {path:path+routes[m.gate],pushes:b.pushes-start.pushes,visited:seen.size};
    }
    for(const x of b.boxes)for(let d=0;d<4;d++){
      const stand=m.neighbors[x][(d+2)%4],dest=m.neighbors[x][d];
      if(stand<0||stand===m.gate||routes[stand]==null||!m.live.has(dest)||b.boxes.includes(dest))continue;
      const next=moveMaze(m,{...b,at:stand},d);
      if(next)queue(next,path+routes[stand]+d);
    }
  }
  return null;
}
function mazeEncounter(i,s=S){
  const m=MAZES[i],z=m.z,c=COURTS[z],lv=m.lv,first=!s.mazes[i].best,boss=i%3===2;
  const enemies=m.foes.map((id,j)=>unit(id,{t:j===0&&boss?2:artLevel(lv),lv},positions[(i+1)%6][j],1,null,
    {boss:boss&&!j,factor:.8+.027*i,vitality:boss&&!j?1.48:1,energy:j?50:100}));
  return {i,kind:'maze',title:m.title,name:'回声迷宫',code:(z+1)+'-'+(i%3+1),subtitle:c.name+' · '+m.title,
    scene:'echoYard'+z,guard:-1,lv,first,boss,enemies,
    gift:first?{coin:920+i*185,gem:boss?40:14,shard:boss?15:6,drink:boss?12:5}:{coin:135+lv*9,fruit:2},
    skillTip:boss&&!s.pets[c.guardian]?'首胜后可与'+pname(c.guardian,0)+'结契。守门人初始气势为 100。':'对方领队初始气势为 100。点选精灵，看看它的绝技。'};
}
function mazeAtGate(i,s=S){
  if(!mazeAvailable(i,s))return false;
  const m=MAZES[i],b=readMaze(m,s.mazes[i]);
  return b&&b.at===m.gate&&mazeReady(m,b);
}
function finishMaze(enc,s=S){
  const m=MAZES[enc.i],r=s.mazes[enc.i],b=readMaze(m,r),id=COURTS[m.z].guardian;
  const first=!r.best,found=b.shell&&!r.shell;
  r.best=Math.min(r.best||Infinity,b.pushes);r.shell=b.shell;r.moves='';
  const caught=m.i%3===2&&!s.pets[id]?{id,msg:gainPet(id,enc.lv,s)}:null;
  enc.mazeResult={found,first,pushes:b.pushes,score:mazeScore(m.i,s),caught};
  return caught;
}

;
'use strict';
// Giants use the same damage log, action queue and end conditions as the rest
// of the adventure. Their visible signals are generated once at the round start.
const TITANS=[
  {name:'灯礁玄龟',epithet:'不熄的灯塔',e:1,min:5,lv:18,hp:16900,atk:472,def:154,
   normal:'拨浪',skill:'白浪越堤',pattern:[0,0,2,0],
   story:'它在云海里游了七百年。迷路的船以为那是座岛，便一直追着它头顶的灯。',tip:'白浪越堤对全队造成重击。用「坚守」分担伤害，雷系伙伴可以更快击破龟甲。',
   gift:{coin:2600,shard:10,gem:55,rune3:2}},
  {name:'春冠神鹿',epithet:'长青的庭院',e:2,min:15,lv:35,hp:42800,atk:1030,def:338,
   normal:'花枝踏歌',skill:'百花归根',pattern:[1,0,1,1],
   story:'春天只比它晚到一步。每当它折下一截鹿角，云海里便会多出一座开花的小岛。',tip:'百花归根会恢复大量生命。看到花瓣时选择「截断」阻止回复，尽量多带火系伙伴。',
   gift:{coin:4600,shard:18,gem:85,rune0:3}},
  {name:'蚀时钟鸮',epithet:'午夜的指针',e:4,min:25,lv:50,hp:95600,atk:2120,def:630,
   normal:'黄昏振翅',skill:'零时倒转',pattern:[2,1,0,2],
   story:'从来没有人听见过它胸前的钟声。就在响起的前一刻，它会把时针拨回昨天。',tip:'钟鸮会交替使用三种绝技。「齐鸣」能在倒转后重蓄气势，半血后要防范重击。',
   gift:{coin:8800,shard:25,gem:120,rune5:4}}
];
const OMENS=[
  ['白浪越堤','巨浪会重击全队，没有附加效果。','titan0'],
  ['百花归根','全队受到伤害，巨兽回复 14% 生命。','titan1'],
  ['零时倒转','全队受到伤害，再失去 60 气势。','titan2']
];
const ANSWERS=[
  ['坚守','本次伤害降低 80%','rune1'],
  ['截断','减伤 30%，阻止附加效果','rune4'],
  ['齐鸣','受击后全队气势 +80','rune5']
];
function titanEncounter(i,s=S){
  const spec=TITANS[i],{name,lv,hp,atk,def,e,tip}=spec,first=!s.titans[i];
  const u={key:14,id:-1-i,slot:4,side:1,e,t:2,lv,hp,max:hp,atk,def,mp:50,spd:1000,crit:0,power:Math.round(hp*.5+atk*4),
    boss:true,shield:0,heal:1,burst:1,burn:0,ember:0,frozen:0,up:0,weak:0,revived:false,alive:true,acted:false,
    colossus:true,giantId:i,faceKey:'titan'+i,unitName:name,awakened:false};
  return {kind:'titan',name:'星台巨兽',title:name,area:0,i,lv,first,boss:true,guard:-1,scene:'observatory',enemies:[u],
    rules:{rounds:8},skillTip:tip,gift:first?spec.gift:{coin:250+i*150,fruit:2+i}};
}
function makeOmen(d,e,boss){
  const spec=TITANS[boss.giantId];
  boss.awakened||=boss.hp<=boss.max*.5;
  boss.exposed=false;
  d.reply=null;
  if(d.round%2===0){
    const pattern=spec.pattern[(d.round>>1)-1];
    e.omen={pattern,pressure:50+boss.mp/2,awakened:boss.awakened};
    d.omen=e.omen;
  }else d.omen=null;
}
function resolveTitan(d,e,u){
  const spec=TITANS[u.giantId];
  const squad=d.team(0).sort((a,b)=>b.slot%3-a.slot%3||b.max-a.max);
  const atk=u.atk*(u.weak?.75:1)*(u.awakened?1.23:1);
  const damage=(t,k)=>{
    const aff=getAff(u.e,t.e);
    const n=Math.max(.46*atk,atk-t.def*.59)*k*aff*(.98+d.rand()*.04);
    d.hurt(e,t,n,{aff},u);
    if(t.alive)d.energy(t,25);
  };
  e.target=squad[0].key;
  if(!d.omen){
    e.ult=false;e.skill=spec.normal;
    damage(squad[0],1.38);
    if(u.awakened)for(const v of squad.slice(1))if(v.slot%3===squad[0].slot%3)damage(v,1.16);
    d.energy(u,75);
    return;
  }
  const {pattern,pressure}=d.omen;
  e.ult=true;e.skill=OMENS[pattern][0];e.omen=d.omen;e.automatic=d.reply===null;
  // Skipping chooses the conservative defence and never spends a bell charge.
  e.reply=d.reply??0;
  const mult=[2.45,1.36,1.14][pattern]*pressure/100*[.2,.7,1][e.reply];
  for(const v of squad){
    damage(v,mult);
    if(!v.alive)continue;
    if(pattern===2&&e.reply!==1){d.energy(v,-60);d.effect(e,v,'bad','气势↓')}
    if(e.reply===2){d.energy(v,80);d.effect(e,v,'nice','齐鸣↑')}
  }
  if(pattern===1&&e.reply!==1)d.heal(e,u,u.max*.14,u);
  if(e.reply===1&&pattern)d.effect(e,u,'bad','截断');
  u.exposed=e.reply===pattern;
  if(u.exposed)d.effect(e,u,'bad','破绽');
  d.omen=null;d.reply=null;u.mp=0;
}

;
'use strict';
// A small original music box score. Synthesised locally after the first gesture.
const Music=(()=>{
  let ctx,bus,events,noise,timer,track='town',step=0,time=0,phrase,playing=false,round=0;
  const scores={
    sailing:[112,[55,59,62,64,67,69,71,74,76,79],
      '2-34 5-67 6-45 3--2 4-56 7543 2--1 2--- 6-78 9-87 5-34 2--0 1234 6-52 4--3 4---',
      [43,50,40,47,48,43,45,50,40,47,48,43,45,50,43,43]],
    memory:[74,[55,57,60,62,64,67,69,71,72,74],
      '5-43 2-1- 3245 4--- 5-64 2-3- 2--1 0--- 8-57 6-45 3--2 4--- 5-43 2-31 0--- 2---',
      [48,45,41,43,40,45,41,43,48,45,38,43,40,41,43,48]],
    town:[104,[60,64,67,71,72,74,76,79,81,83,84],
      '4352 104- 6543 2-0- 2143 52-3 4621 0--- 4352 104- 6578 6-4- 5431 21-0 3245 4---',
      [48,43,45,40,41,48,41,43,48,43,45,40,41,48,43,48]],
    field:[95,[62,64,66,69,71,74,76,78,81,83],
      '5-34 6-53 20-2 3--- 1402 3-21 0-13 2--- 5-34 6-57 84-3 5--- 3210 14-2 3-12 0---',
      [38,45,47,42,43,38,40,45,38,45,47,42,43,38,45,38]],
    night:[80,[57,60,62,64,67,69,72,74,76,79],
      '5--3 2-13 4--1 0--- 3-45 6--5 4321 3--- 8--7 5-43 2--1 3-02 5--4 3--2 1--2 0---',
      [45,41,48,43,45,41,40,45,45,41,38,40,41,43,40,45]],
    battle:[146,[57,59,60,62,64,65,67,69,71,72],
      '4074 3-23 4134 7-64 5-32 4576 4-21 3-10 4-77 6-74 5897 4-34 52-5 6798 7431 0-30',
      [45,45,41,43,38,41,40,40,45,45,41,43,38,41,40,45]]
  };
  // A second 16-bar answer shares the first phrase's bass progression.
  const answers={
    town:'6545 3-10 2465 4-32 1042 34-5 6-54 5--- 8-76 54-3 6578 5-42 3546 5321 0453 4---',
    night:'8--- 7-54 3-45 7--- 6-54 5--3 21-3 5--- 6-78 5-34 3-21 0-21 3-45 2-13 2--0 0---',
    field:'2-31 2-34 5-65 4-2- 3576 5-34 2--0 2--- 5-68 7-86 5-42 3-21 4-32 1342 34-1 2---',
    sailing:'7-89 8-76 5-34 5--3 4-23 4567 5-31 2--- 3456 7--8 9-87 5-34 2-13 42-3 5-42 4---',
    memory:'2--- 1-02 3-42 1--- 3-46 7-65 4--3 2--- 5-76 5-42 3456 3--- 0-23 45-3 2--1 0---',
    battle:'7-67 5897 8-54 34-6 5-42 3135 2431 4-30 4074 7534 5876 5-32 3145 2065 4787 4-30'
  };
  const sounds={
    summon:[[47,0,.53,.08,'triangle'],[64,.025,.46,.09],[71,.1,.44,.085],[76,.19,.49,.09],[79,.26,.48,.09],[83,.34,.81,.105],[95,.345,.63,.025]],
    ...Object.fromEntries([74,78,81,83,86].map((note,i)=>['post'+i,[[note,0,.2,.09],[note+12,.034,.13,.036]]])),
    tap:[[76,0,.07,.11],[83,.028,.1,.05]],open:[[67,0,.11],[74,.055,.14],[79,.1,.22]],
    close:[[74,0,.08],[67,.05,.11]],coin:[[88,0,.12],[95,.07,.25]],
    level:[[72,0,.19],[76,.08,.22],[79,.16,.23],[84,.24,.35],[88,.36,.45]],
    skill:[[48,0,.35,.19],[72,.04,.3],[76,.095,.27],[83,.155,.27]],
    hit:[[45,0,.11,.22,'triangle'],[33,.03,.11,.18,'sine']],
    heal:[[76,0,.25],[83,.07,.24],[88,.16,.24]],guard:[[60,0,.17],[67,.03,.16],[72,.12,.28]],
    win:[[67,0,.2],[72,.1,.22],[76,.18,.26],[79,.26,.21],[76,.38,.19],[79,.46,.2],[84,.58,.62]],
    fail:[[62,0,.28],[60,.16,.32],[57,.32,.4],[52,.48,.69]],
    fish:[[86,0,.12],[81,.06,.12],[86,.14,.2]],bell:[[76,0,1.7,.16],[88,0,1.2,.08],[95,.01,.9,.045]]
  };
  function init(){
    if(!ctx){
      const AC=window.AudioContext||window.webkitAudioContext;
      if(!AC)return;
      try{
        ctx=new AC();bus=ctx.createGain();bus.gain.value=.42;bus.connect(ctx.destination);
        events=ctx.createGain();events.connect(bus);events.gain.value=S.settings.sfx?1:0;
      }catch{ctx=null;return}
    }
    if(events.gain.value!==Number(S.settings.sfx))events.gain.setTargetAtTime(Number(S.settings.sfx),ctx.currentTime,.01);
    if(ctx.state==='suspended'&&!document.hidden)ctx.resume().catch(()=>{});
    if(S.settings.music&&!timer)start();
  }
  function note(p,t,d,amp=.12,type='sine',out=events){
    if(!ctx||!out)return;
    const o=ctx.createOscillator(),g=ctx.createGain();
    o.type=type;o.frequency.value=440*2**((p-69)/12);
    o.connect(g);g.connect(out);
    g.gain.setValueAtTime(.0001,t);
    g.gain.exponentialRampToValueAtTime(amp,t+.012);
    g.gain.exponentialRampToValueAtTime(.0001,t+d+.015);
    o.start(t);o.stop(t+d+.035);
  }
  function fx(key){
    if(!S.settings.sfx||document.hidden||!ctx)return;
    for(const [p,delay,d,v,wave] of (sounds[key]||[]))note(p,ctx.currentTime+delay,d,v,wave);
  }
  // Frequency contours are synthesised locally. The six calls use the same
  // short shared breath sample, with a different resonant sweep for each.
  function glide(t,a,b,span,amp,breath=false,out=events){
    let src,node,pitch;
    if(breath){
      if(!noise){
        noise=ctx.createBuffer(1,Math.ceil(ctx.sampleRate),ctx.sampleRate);
        const data=noise.getChannelData(0);
        let seed=73691;
        for(let k=0;k<data.length;k++){seed=(Math.imul(1664525,seed)+1013904223)>>>0;data[k]=seed/2147483648-1}
      }
      src=ctx.createBufferSource();src.buffer=noise;
      node=ctx.createBiquadFilter();node.type='bandpass';node.Q.value=1.35;
      src.connect(node);pitch=node.frequency;
    }else{
      src=node=ctx.createOscillator();pitch=src.frequency;
    }
    pitch.setValueAtTime(a,t);pitch.exponentialRampToValueAtTime(b,t+span);
    const gain=ctx.createGain();node.connect(gain);gain.connect(out);
    gain.gain.setValueAtTime(.0001,t);
    gain.gain.linearRampToValueAtTime(amp,t+span*(breath?.23:.063));
    gain.gain.exponentialRampToValueAtTime(.0001,t+span);
    src.start(t);src.stop(t+span+.015);
  }
  function cast(e,speed=1){
    if(!S.settings.sfx||document.hidden||!ctx)return;
    const s=clamp(1/speed,.31,1.45),t=ctx.currentTime+.005;
    const [start,end,tones]=[
      [180,2500,[43,55,62,67]], [4900,350,[62,69,76,81]],
      [700,3100,[60,64,72,79]], [310,6000,[59,71,78,83]],
      [1050,110,[57,60,64,55]], [980,3500,[67,74,83,86]]
    ][e]||[600,1300,[60,67,72,76]];
    glide(t,start,end,.64*s,.172,true);
    tones.forEach((p,j)=>note(p,t+j*.071*s,.32*s+.095,.095-j*.009,e===0||e===4?'triangle':'sine'));
    if(e===0)glide(t,141,48,.47*s,.16);
    if(e===1)for(let i=0;i<4;i++)glide(t+i*.087*s,460+i*155,990+i*250,.115*s,.054);
    if(e===2)for(let i=0;i<2;i++)glide(t+i*.23*s,947,1774-i*255,.24*s,.034);
    if(e===3)for(let i=0;i<4;i++)glide(t+i*.078*s,6900,620,.094*s,.15,true);
    if(e===4)glide(t,208,55,.63*s,.13);
    if(e===5)for(let i=0;i<4;i++)note(91+i*2,t+i*.113*s,.35*s,.028);
  }
  function contact(ult){
    if(!S.settings.sfx||document.hidden||!ctx)return;
    const t=ctx.currentTime;
    glide(t,ult?166:116,42,ult?.27:.115,ult?.32:.23);
    glide(t,ult?3400:1900,230,ult?.21:.1,ult?.16:.125,true);
    if(ult)note(55,t+.02,.23,.07,'triangle');
  }
  function tick(){
    if(document.hidden||!ctx||!phrase)return;
    const [bpm,notes,line,bass]=scores[track],beat=30/bpm,seq=(round%2?answers[track]:line).replaceAll(' ','');
    if(time<ctx.currentTime-.1)time=ctx.currentTime+.02;
    while(time<ctx.currentTime+.2){
      const n=seq[step],root=bass[Math.floor(step/4)];
      if(n!=='-'){
        note(notes[+n],time,beat*2.5,.065,'sine',phrase);
        note(notes[+n]+12,time,beat*.95,.014,'sine',phrase);
      }
      if(step%4===0)note(root-12,time,beat*4,.066,'triangle',phrase);
      note(root+[0,7,12,7][step%4],time,beat*1.7,.035,'triangle',phrase);
      if(track==='battle'){
        if(step%4===0||step%8===5)glide(time,121,48,.17,.175,false,phrase);
        if(step%4===2)glide(time,2400,940,.15,.088,true,phrase);
        if(step%2===1)glide(time,7200,3900,.065,.031,true,phrase);
      }
      if(round%2&&step%4===0)note(root+19,time,beat*3,.024,'sine',phrase);
      time+=beat;step=(step+1)%seq.length;if(!step)round++;
    }
  }
  function stop(){
    clearInterval(timer);timer=null;
    if(phrase){
      const old=phrase;old.gain.setTargetAtTime(.0001,ctx.currentTime,.055);
      setTimeout(()=>old.disconnect(),350);phrase=null;
    }
  }
  function start(){
    if(!ctx||!S.settings.music||document.hidden||playing)return;
    stop();phrase=ctx.createGain();phrase.connect(bus);
    time=ctx.currentTime+.05;step=round=0;tick();timer=setInterval(tick,95);
  }
  function theme(name){
    if(name!==track){track=name;stop()}
    if(S.settings.music&&!timer)start();
    if(!S.settings.music&&timer)stop();
  }
  document.addEventListener('visibilitychange',()=>{
    if(!ctx)return;
    if(document.hidden){stop();ctx.suspend().catch(()=>{})}else init();
  });
  function recital(active){
    playing=active;
    if(active)stop();
    else if(S.settings.music&&!timer)start();
  }
  function tone(pitch,seconds=.52,gain=.09,wave='sine'){
    if(!ctx||document.hidden||!playing||!S.settings.sfx&&!S.settings.music)return;
    note(pitch,ctx.currentTime+.004,seconds,gain,wave,bus);
  }
  return {init,fx,cast,contact,theme,stop,recital,tone};
})();

;
'use strict';
const $=(sel,root=document)=>root.querySelector(sel);
const $$=(sel,root=document)=>Array.from(root.querySelectorAll(sel));
const el=id=>document.getElementById(id);
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Number(n).toLocaleString('zh-CN');
const pathOf=name=>pictureAddress[name+'.webp'];
const sceneURL=name=>new URL(pathOf(name),document.baseURI).href;
const lookKey=(look=S.look,frame=0)=>look?'sky'+look+['','a','b'][frame]:['hero','run1','run2'][frame];
const art=(key,cls='',alt='')=>`<img src="${pathOf(key)}" draggable="false" class="${cls}" alt="${esc(alt)}">`;
const paths={
  search:'M16 16L22 22M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0',
  close:'M6 6L18 18M6 18L18 6',back:'M13 5L6 12L13 19M7 12H21',
  right:'M9 5L16 12L9 19',left:'M15 5L8 12L15 19',down:'M5 9L12 16L19 9',up:'M5 15L12 8L19 15',
  plus:'M5 12H19M12 5V19',minus:'M5 12H19',check:'M4 12L10 18L21 6',
  pin:'M12 22C9 18 4.5 14 4.5 9a7.5 7.5 0 0 1 15 0C19.5 14 15 18 12 22ZM12 6.5a2.5 2.5 0 1 0 .01 5a2.5 2.5 0 0 0 0-5Z',
  gear:'M9.5 2h5l.5 2.7 2 .9 2.3-1.5 2.6 4.2-2.4 1.9v3.6l2.4 1.9-2.6 4.2-2.3-1.5-2 .9-.5 2.7h-5L9 19.3l-2-.9-2.3 1.5-2.6-4.2 2.4-1.9v-3.6L2.1 8.3l2.6-4.2L7 5.6l2-.9ZM12 8.7a3.3 3.3 0 1 0 .01 6.6a3.3 3.3 0 0 0 0-6.6Z',
  sound:'M11.5 4L6 9H3v6h3l5.5 5ZM15 9Q18 12 15 15M18 6Q24 12 18 18',
  mute:'M11.5 4L6 9H3v6h3l5.5 5ZM16 10l5 5M16 15l5-5',
  music:'M9 17V5l11-2v12M9 9l11-2M6 16a3 2.5 0 1 0 .01 5A3 2.5 0 0 0 6 16M17 14a3 2.5 0 1 0 .01 5A3 2.5 0 0 0 17 14',
  help:'M8.5 8a3.6 3.6 0 1 1 5.2 3.2Q12 12 12 14M12 18h.01M12 2a10 10 0 1 0 .01 20A10 10 0 0 0 12 2',
  full:'M4 9V4H9M15 4H20V9M4 15V20H9M15 20H20V15',
  swap:'M3 8H20L16 4M21 16H4L8 20',target:'M12 4a8 8 0 1 0 .01 16a8 8 0 0 0 0-16M12 1V7M12 17V23M1 12H7M17 12H23',
  scroll:'M5 18V6a3 3 0 0 1 3-3h12a2 2 0 0 0-2 2v12a4 4 0 0 1-4 4M13 17H2a4 4 0 0 0 4 4h9a4 4 0 0 1-2-4ZM9 8h5M9 12h4',
  eye:'M2 12Q12-3 22 12Q12 27 2 12ZM12 9a3 3 0 1 0 .01 6a3 3 0 0 0 0-6',
  lock:'M6 10h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2ZM7 10V7a5 5 0 0 1 10 0v3M12 14v3',
  play:'M7 4L20 12L7 20Z',pause:'M8 5V19M16 5V19',skip:'M4 6L13 12L4 18ZM19 5V19',
  star:'M12 2L15 8.5L22 9.5L17 14.5L18.2 22L12 18.2L5.8 22L7 14.5L2 9.5L9 8.5Z',
  diamond:'M12 1Q14 10 22 12Q14 14 12 23Q10 14 2 12Q10 10 12 1Z',
  shield:'M12 2L20 5V11Q20 18 12 22Q4 18 4 11V5Z',bolt:'M14 2L4 14H11L10 22L20 10H13Z',
  heart:'M12 21L4 13C-3 5 7-1 12 6C17-1 27 5 20 13Z',
  person:'M12 3a4 4 0 1 0 .01 8A4 4 0 0 0 12 3M4 21V19A8 6 0 0 1 20 19V21Z',
  boot:'M8 3l9 2-1 7 5 4v4H4v-6l2-2zM7 8l5 1M6 12l5 1',
  clock:'M12 2a10 10 0 1 0 .01 20A10 10 0 0 0 12 2M12 6V12L16 14',
  leaf:'M4 18Q1 6 21 3Q21 23 4 18ZM3 21L15 10',
  chat:'M3 5Q3 3 5 3h14q2 0 2 2v10q0 2-2 2H10l-6 4 .5-4Q3 17 3 15ZM8 10h.1M12 10h.1M16 10h.1',
  edit:'M5 16L17 4L21 8L9 20L4 21ZM14 7L18 11',
  save:'M4 3H17L21 7V21H4ZM8 3V10H16V3M8 21V14H16V21',
  undo:'M9 4L3 10L9 16M3 10h11Q21 10 21 19'
};
const glyph=(id,size=22,cls='')=>`<svg aria-hidden="true" class="glyph ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24"><path d="${paths[id]||paths.diamond}"/></svg>`;
const btn=(label,action,cls='btn',extra='')=>`<button type="button" class="${cls}" data-do="${action}" ${extra}>${label}</button>`;
const roundBtn=(name,action,tip,cls='')=>btn(glyph(name),action,'roundBtn '+cls,`title="${esc(tip)}" aria-label="${esc(tip)}"`);
const amount=(id,n,cls='')=>`<span class="amount ${cls}" title="${esc(ITEMS[id]?.[0]||'')}">${art(id)}${fmt(n)}</span>`;
const amounts=(pack,price=false)=>`<span class="amounts">${Object.entries(pack).map(([k,n])=>amount(k,n,price&&S.items[k]<n?'short':'')).join('')}</span>`;
const items=(pack,cls='')=>`<div class="loot ${cls}">${Object.entries(pack).filter(([k,n])=>n>0).map(([k,n])=>`<div title="${esc(ITEMS[k]?.[1]||'')}"><span class="itemArt">${art(k)}<b>×${fmt(n)}</b></span><small>${ITEMS[k]?.[0]||''}</small></div>`).join('')}</div>`;
const meter=(value,top,cls='')=>`<span class="meter ${cls}"><i style="width:${clamp(value/Math.max(1,top)*100,0,100)}%"></i></span>`;
const attribute=(e,mini='')=>`<span class="attr el${e} ${mini}">${ELEM[e][0]}</span>`;
const stars=(n,max=3)=>`<span class="stars">${range(max).map(i=>glyph('star',23,i<n?'lit':'')).join('')}</span>`;
const dot=yes=>yes?'<i class="redDot"></i>':'';
const face=(key,cls='')=>`<span class="portrait ${cls}">${art(key)}</span>`;
const powerTag=n=>`<span class="power">${glyph('bolt',20)}战力 <strong>${fmt(n)}</strong></span>`;
const budget=(...keys)=>`<div class="budget">${keys.map(k=>amount(k,S.items[k])).join('')}</div>`;
const tag=(text,cls='')=>`<span class="tag ${cls}">${text}</span>`;
const disable=b=>b?'disabled':'';
const prettyTime=ms=>ms<=0?'已完成':pad(Math.floor((ms+999)/60000))+':'+pad(Math.max(0,Math.ceil(ms/1000)%60));
const petIcon=(id,cls='')=>art(wornKey(id,S.pets[id]?.t||0),cls,pname(id,S.pets[id]?.t||0));
function tabs(labels,index,action='tab',cls=''){
  return `<div class="tabs ${cls}">${labels.map((label,i)=>btn(label,action+':'+i,i===index?'active':'')).join('')}</div>`;
}
const Pages={},ACT={};
let stack=[],onPageLeave=null,popLeave=null,popChoice=null,focusedBefore=null;
const current=()=>stack[stack.length-1];
const isModal=()=>!el('popup').hidden;
const inBattle=()=>!el('combat').hidden;
function toast(msg,ico=''){
  const node=document.createElement('div');node.className='toast';
  node.innerHTML=(ico?art(ico):'')+esc(msg);
  const root=el('notes');root.append(node);
  if(root.children.length>1)root.firstElementChild.remove();
  setTimeout(()=>node.remove(),msg.length>22?3900:2200);
  node.style.animationDuration=msg.length>22?'3.9s':'2.2s';
}
function frame(title,icon,body,opts={}){
  return `<div class="panel ${opts.cls||''}" role="dialog" aria-label="${esc(title)}">
    <div class="corners"></div><header class="panelHead">
      ${stack.length>1?roundBtn('back','back','返回','prev'):''}
      <h1>${art(icon)}${title}</h1>
      <div class="headSide">${opts.side||''}</div>
      ${roundBtn('close','close','关闭','cross')}
    </header><div class="panelBody">${body}</div>
  </div>`;
}
function clearPage(){
  if(onPageLeave){const fn=onPageLeave;onPageLeave=null;fn()}
}
function openPage(name,data={},mode='push'){
  if(!Pages[name])return;
  if(name==='folio'||name==='ending')el('notes').replaceChildren();
  stopWalking();
  dismiss();clearPage();
  const prev=current();
  if(prev)prev.scroll=$$('[data-scroll]',el('screens')).map(n=>n.scrollTop);
  if(mode==='replace')stack.pop();
  if(mode==='root')stack=[];
  if(mode==='push'&&stack.length>=2&&stack.at(-2).name===name&&Object.keys(data).length===0){
    stack.pop();Music.fx('close');refresh(false);return;
  }
  if(stack.length>30)stack.splice(1,1);
  stack.push({name,data,scroll:[]});Music.fx('open');refresh(false);
}
function refresh(preserve=true){
  const page=current(),host=el('screens');
  if(!page)return;
  const positions=preserve?$$('[data-scroll]',host).map(n=>n.scrollTop):page.scroll||[];
  clearPage();
  host.hidden=false;
  host.className='view-'+page.name;
  host.innerHTML=Pages[page.name](page.data);
  el('world').inert=true;
  $$('[data-scroll]',host).forEach((n,i)=>{n.scrollTop=positions[i]||0});
  if(page.after){const callback=page.after;page.after=null;callback()}
}
function closeAll(sound=true){
  if(Pier)quitPier();
  dismiss();clearPage();stack=[];el('screens').hidden=true;el('screens').innerHTML='';
  el('world').inert=false;
  if(sound)Music.fx('close');
  if(!inBattle()){drawHUD();syncActors();worldTheme()}
}
function previous(){
  if(isModal()){dismiss();return}
  if(stack.length<=1){closeAll();return}
  clearPage();stack.pop();Music.fx('close');refresh(false);
}
function dismiss(){
  if(popLeave){const f=popLeave;popLeave=null;f()}
  popChoice=null;
  const node=el('popup');node.hidden=true;node.innerHTML='';node.className='';
  if(focusedBefore?.isConnected)focusedBefore.focus?.({preventScroll:true});
  focusedBefore=null;
}
function popup(title,html,cls='',leave=null){
  dismiss();focusedBefore=document.activeElement;popLeave=leave;
  const node=el('popup');node.hidden=false;node.className=cls;
  node.innerHTML=`<div class="smallBox" role="dialog" aria-modal="true" aria-label="${esc(title)}">
    ${roundBtn('close','dismiss','关闭','cross')}<h2>${title}</h2>${html}</div>`;
  $('button',node)?.focus({preventScroll:true});
}
function ask(title,html,ok,yes='确认',no='取消',cls=''){
  popup(title,html+`<div class="buttons">${btn(no,'dismiss','btn muted')}${btn(yes,'accept','btn gold')}</div>`,cls);
  popChoice=ok;
}
function awarded(title,pack,extra='',after=null){
  popup(title,extra+items(pack)+`<div class="buttons">${btn('收 下','dismiss','btn gold big')}</div>`,'rewardPop',after);
  Music.fx('level');
}
function commit(msg='',redraw=true,ico=''){
  saveData();if(msg)toast(msg,ico);
  if(redraw){
    if(current())refresh();else {drawHUD();syncActors()}
  }
}
function action(raw,node,event){
  if(!raw)return;
  const [name,...params]=raw.split(':');
  const vals=params.map(v=>/^-?\d+(?:\.\d+)?$/.test(v)?Number(v):v);
  if(ACT[name])ACT[name](...vals);
  else console.warn('No action',raw);
}
Object.assign(ACT,{
  page:(name)=>openPage(name),back:previous,close:()=>current()?.data.pier?previous():closeAll(),dismiss,
  accept:()=>{const f=popChoice;dismiss();if(f)f()},
  tab:index=>{current().data.tab=index;current().scroll=[];refresh(false);Music.fx('tap')},
  full:async()=>{
    try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
    catch{toast('浏览器未允许全屏，可使用系统全屏键。')}
  }
});
document.addEventListener('click',e=>{
  const node=e.target.closest('[data-do]');
  if(!node||node.disabled||node.inert)return;
  if(isModal()&&!node.closest('#popup'))return;
  if(inBattle()&&!node.closest('#popup,#combat'))return;
  if(document.activeElement===node&&e.detail)node.blur();
  Music.init();
  if(!node.dataset.do.startsWith('page:')&&!node.dataset.do.startsWith('bt:'))Music.fx('tap');
  action(node.dataset.do,node,e);
});
el('popup').addEventListener('click',e=>{if(e.target===el('popup'))dismiss()});
el('screens').addEventListener('click',e=>{if(e.target===el('screens')){if(current()?.name==='lounge')ACT.pierExit();else previous()}});
document.addEventListener('keydown',e=>{
  if(!isModal()&&!inBattle()&&current()&&(campKeys(e)||studioKeys(e)||pierKeys(e)||slateKeys(e)))return;
  if(!isModal()&&inBattle()&&F?.demo&&stageKeys(e))return;
  if(!isModal()&&inBattle()&&F?.source&&replayKeys(e))return;
  if(!isModal()&&!inBattle()&&current()?.name==='folio'&&folioKeys(e))return;
  if(!isModal()&&!inBattle()&&current()?.name==='tideChart'&&chartKeys(e))return;
  if(!isModal()&&!inBattle()&&current()?.name==='tideFolio'&&tideFolioKeys(e))return;
  if(!isModal()&&!inBattle()&&current()?.name==='gateArt'&&gateArtKeys(e))return;
  if(!isModal()&&!inBattle()&&current()?.name==='maze'&&mazeKeys(e))return;
  if(!isModal()&&current()?.name==='concert'&&concertKeys(e))return;
  if(!isModal()&&current()?.name==='airmail'&&airmailKeys(e))return;
  if(e.key==='Escape'){
    if(isModal())dismiss();else if(inBattle())ACT.bt(F?.finished?'return':'pause');else if(current())previous();else openPage('settings');
    e.preventDefault();return;
  }
  if(e.key==='Tab'){
    const host=isModal()?el('popup'):inBattle()?el('combat'):current()?el('screens'):el('world');
    const nodes=$$('button:not(:disabled),input,select,[tabindex="0"]',host).filter(n=>n.offsetWidth&&n.offsetHeight);
    if(nodes.length&&(!host.contains(document.activeElement)||e.shiftKey&&document.activeElement===nodes[0]||!e.shiftKey&&document.activeElement===nodes.at(-1))){
      e.preventDefault();nodes[e.shiftKey?nodes.length-1:0].focus();
    }
    return;
  }
  if(e.target.matches('input,textarea,select')||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==='Enter'&&popChoice&&!e.target.closest('button')){e.preventDefault();ACT.accept();return}
  if(isModal())return;
  if(inBattle()){
    if(!F?.source&&!F?.finished&&!F.paused){
      if(e.key===' '&&F.waiting&&!F.needDecision){e.preventDefault();if(!e.repeat)ACT.bt('advance');return}
      if(!e.repeat&&!F.enc.fixed&&['c','r'].includes(e.key.toLowerCase())){
        e.preventDefault();ACT.bt(e.key.toLowerCase()==='c'?'duet':'strategy');return;
      }
    }
    if(F?.needDecision&&!e.repeat&&['1','2','3'].includes(e.key)){ACT.ward(Number(e.key)-1);e.preventDefault();return}
    if(e.key===' '&&!e.repeat&&e.target.tagName!=='BUTTON'){e.preventDefault();ACT.bt('pause')}
    return;
  }
  if(current()){
    if(current().name==='fishing'&&e.key===' '&&!e.repeat){e.preventDefault();ACT.castLine()}
    return;
  }
  if(!e.repeat){
    if(e.key.toLowerCase()==='n'){ACT.toggleNight();return}
    if(e.key.toLowerCase()==='v'){ACT.toggleRide();return}
    const target={m:'map',p:'pets',b:'bag',f:'formation',j:'quests',g:'dex',h:'home',t:'trials',y:'friends',k:'camp',o:'studio',l:'lounge',u:'ring',q:'slates','/':'finder'}[e.key.toLowerCase()];
    if(target){e.preventDefault();openPage(target)}
  }
});
const view={w:1440,h:810,scale:1,turn:false};
function sizeGame(){
  const turn=innerHeight>innerWidth*1.1;
  const w=turn?innerHeight:innerWidth,h=turn?innerWidth:innerHeight;
  const scale=Math.min(w/1440,h/810);
  Object.assign(view,{turn,scale,w:Math.min(1640,Math.round(w/scale)),h:Math.min(940,Math.round(h/scale))});
  const g=el('game');g.style.width=view.w+'px';g.style.height=view.h+'px';
  g.style.transform=`translate(-50%,-50%) rotate(${turn?90:0}deg) scale(${scale})`;
  document.body.classList.toggle('turned',turn);
  document.body.classList.toggle('compact',scale<.75);
  if(typeof weatherSize==='function')weatherSize();
}
function point(e){
  const {left,top,width,height}=el('game').getBoundingClientRect();
  return view.turn?{x:(e.clientY-top)/height*view.w,y:(1-(e.clientX-left)/width)*view.h}:
    {x:(e.clientX-left)/width*view.w,y:(e.clientY-top)/height*view.h};
}
function later(fn,delay){
  const id=setTimeout(fn,delay);const prior=onPageLeave;
  onPageLeave=()=>{clearTimeout(id);prior?.()};return id;
}

;
'use strict';
// Training fights lend the same level-10 pals to every player and fix the random seed.
const PUZZLES=[
  {name:'潮水成线',tip:'潮生贯穿一整横行。把涌浪蛟对准挤在一起的三只火狐，另一只交给烁火狐。',friends:[1,0],placed:[2,5],energy:[100,100],
    foes:[0,0,0,0],slots:[2,5,4,3],rate:.43,rules:{rounds:1}},
  {name:'蜂蜜接力',tip:'风帽蜂能给全队补充气势。让它先于花羽鸮行动，给群攻补齐最后 25 点。',friends:[12,8],placed:[2,6],energy:[75,100],
    foes:[3,3,3],slots:[8,7,4],rate:.34,rules:{rounds:1}},
  {name:'三路迎敌',tip:'火克木，水克火，雷克水。让卷卷的进化形态对上同一行的两只水龙。',friends:[13,0,1],placed:[0,3,6],energy:[100,100,100],
    foes:[2,0,1,1],slots:[2,5,8,7],rate:.395,rules:{rounds:1,safe:true}},
  {name:'前排的职责',tip:'冰狼的第一击会冻结对手。让青岩龟接下中路的攻击，给队友留出手的机会。',friends:[6,0,12],placed:[0,5,6],energy:[75,100,100],
    foes:[10,10,3],slots:[5,4,8],rate:.81,foeEnergy:[100,100,50],rules:{rounds:4,safe:true}},
  {name:'月影夺势',tip:'敌方准备好了绝技。让提灯灵先手压低全场气势，再靠蜂鸣和水龙接力。',friends:[1,11,8],placed:[2,3,8],energy:[75,100,100],
    foes:[0,0,9,0],slots:[5,4,3,2],rate:.68,foeEnergy:[100,100,75,100],rules:{rounds:2}},
  {name:'把夜色分开',tip:'避免挤成一列。把霜风狼放在上路冰封敌方的治疗，让黑龙的龙息同时打到两名敌人。',friends:[10,16,5,14],placed:[8,0,1,2],energy:[100,100,75,75],
    foes:[2,4,1,6],slots:[1,5,7,8],rate:.93,foeEnergy:[100,75,100,75],rules:{rounds:5,safe:true}}
];
const puzzleInitial=b=>range(9).map(i=>b.friends[b.placed.indexOf(i)]??null);
function trainingParty(b,team){
  return ORD.filter(slot=>team[slot]!==null).map(slot=>{
    const id=team[slot];return unit(id,{lv:10,t:1},slot,0,null,{energy:b.energy[b.friends.indexOf(id)]});
  });
}
function puzzleEncounter(i,s=S){
  const enc=makeEncounter('puzzle',i,0,s),b=PUZZLES[i];
  enc.enemies.forEach((u,j)=>{u.mp=b.foeEnergy?.[j]??50});
  return enc;
}
const rulesLine=b=>b.rules.rounds+' 回合内获胜'+(b.rules.safe?' · 全员存活':'');
Pages.puzzles=()=>frame('云端试炼','trophy',`<div class="trialWrap">${trialTabs(2)}
  <div class="trialInside puzzleMenu">${PUZZLES.map((b,i)=>`<article class="lesson">
    <div class="between"><h3>${pad(i+1)}　${b.name}</h3>${S.puzzles.includes(i)?tag('已完成','good'):tag('借用精灵')}</div>
    <div class="lineupIcons">${b.friends.map(id=>art(ppic(id,1))).join('')}</div>
    <div class="between"><b>${rulesLine(b)}</b>${btn('破 阵','lesson:'+i,'btn small gold')}</div>
  </article>`).join('')}</div></div>`,{cls:'wide',side:'固定等级与初始气势　·　不消耗道具　·　'+S.puzzles.length+' / '+PUZZLES.length+btn(art('rune3')+' 一手破阵　'+S.slates.length+'/48','page:slates','btn gold small glint')});
Pages.puzzle=d=>{
  const b=PUZZLES[d.i],enc=puzzleEncounter(d.i);
  d.sel??=null;d.team??=puzzleInitial(b);
  const foes=range(9).map(i=>b.foes[b.slots.indexOf(i)]??null);
  const mpTags=(entries)=>entries.map(u=>`<span>${art(ppic(u.id,1))}${u.mp}</span>`).join('');
  return frame(b.name,'formation',`<section class="puzzleBoard">
    <div class="puzzleNotice">${glyph('help',24)} ${b.tip}</div>
    <div class="battleBoards">
      <article><div class="between"><h3>我方　·　可换位</h3><div class="powerTags">气势 ${mpTags(trainingParty(b,d.team))}</div></div>
      ${gridMarkup(d.team,d.sel,'puzzleSlot',true)}</article>
      <b>VS</b>
      <article><div class="between"><h3>敌方</h3><div class="powerTags">气势 ${mpTags(enc.enemies)}</div></div>
      ${gridMarkup(foes,null,'ignore',true,true)}</article>
    </div>
    <div class="between"><p>仅调整站位，禁用临场指令。点击精灵选择，再点格子换位。</p><div class="row">
      ${btn('复原','lessonReset','btn muted')}${btn('开始挑战','lessonGo','btn gold big')}</div>
    </div></section>`,{cls:'wide',side:rulesLine(b)});
};
function puzzleMove(id,index){
  const d=current().data,old=d.team.indexOf(id);if(old===-1)return;
  [d.team[index],d.team[old]]=[id,d.team[index]];d.sel=null;refresh();
}
Object.assign(ACT,{
  lesson:i=>openPage('puzzle',{i}),
  puzzleSlot:index=>{const d=current().data;if(d.sel!==null)puzzleMove(d.sel,index);else{d.sel=d.team[index];refresh()}},
  lessonReset:()=>{const d=current().data;d.sel=null;d.team=puzzleInitial(PUZZLES[d.i]);refresh()},
  lessonGo:()=>{
    const d=current().data,enc=puzzleEncounter(d.i);
    startBattle(enc,trainingParty(PUZZLES[d.i],d.team),700+d.i);
  },ignore:()=>{}
});

;
'use strict';
const avatar={x:50,y:72,face:1,petX:42.7,petY:73.3,walking:false,dest:null,motion:0,frame:-1};
const keys=new Set();
let lastTick=0,worldPage=-1,weatherState=[],travelTimer=0,landmarks=[];
const worldTheme=()=>Music.theme(S.night||S.area>=4?'night':S.area?'field':'town');
const nameplate=(txt,tint='')=>`<span class="nameplate ${tint}">${txt}</span>`;
const areaFloor=()=>S.area?48:55.7;
function at(x,y,more=''){return `style="left:${x}%;top:${y}%;${more}"`}
function marker(text,act,x,y,cls='',icon=''){
  return btn((icon?art(icon):'')+`<span>${text}</span>`,act,'marker '+cls,at(x,y));
}
function character(key,x,y,h,cls='',goal='',label=''){
  const [who,job]=NPC[key];
  return btn(`<span class="shadow"></span><span class="bodySprite">${art(key)}${goal?'<i class="qmark">'+goal+'</i>':''}</span>
    ${nameplate(label||who,'npcName')}`,`npc:${key}:${x}:${y}`,'actor npc '+cls,
    at(x,y,`--h:${h}px;z-index:${Math.round(y*10)};`)+` title="${job} · ${who}"`);
}
function gadget(key,title,action,x,y,h){
  return btn(`<span class="shadow"></span><span class="bodySprite">${art(key)}</span>${title?nameplate(title,'pickName'):''}`,
    action,'actor prop '+key,at(x,y,`--h:${h}px;z-index:${Math.round(y*10)};`)+` aria-label="${ITEMS[key]?.[0]||title}"`);
}
// Keep each actor's anchor fixed while swapping independently drawn cels.
// Range checks, clicking and navigation always use the original ground point.
function fieldFrames(key,alt='',wild=false){
  let sprites=art(key,'fieldRest',alt);
  if(!S.settings.reduced)for(let k=0;k<(wild?1:2);k++){
    if(POSES[key]&(1<<k))sprites+=art('pose_'+key+'_'+k,'fieldMove move'+k);
  }
  return sprites;
}
function roaming(id,x,y,i){
  const nocturnal=SPECIES[id].nocturnal;
  const lv=nocturnal?nightLevel(id):1+(S.area-1)*5+i,t=artLevel(lv);
  const c=SPECIES[id],pic=ppic(id,t);
  if(nocturnal&&!nightAvailable(id))return sleepingStar(id,x,y);
  return btn(`<span class="shadow"></span><span class="bodySprite ${x>50?'mirror':''}">${fieldFrames(pic,'',true)}</span>
    ${nameplate(attribute(c.e,'mini')+' '+pname(id,t)+' <small>Lv.'+lv+'</small>','wildName')}
    ${!S.pets[id]?'<span class="wildNew">'+(nocturnal?'夜行 · ':'')+'可结契</span>':''}`,
    `roam:${id}:${x}:${y}`,'actor beast monster'+i+(nocturnal?' nightBeast':''),at(x,y,`--h:${95+t*18+i*3}px;z-index:${Math.round(y*10)};--delay:-${i*1.25}s`)+` title="挑战 ${pname(id,t)}"`);
}
function heroMarkup(){
  const ride=S.post.riding,body=ride>=0?art(rideKey(ride),'rideHero')+'<i class="rideWake">✦</i>':
    art(lookKey(),'idleHero')+art(lookKey(S.look,1),'runA')+art(lookKey(S.look,2),'runB');
  return `<div class="actor hero${ride>=0?' mounted':''}" id="player">
    <span class="shadow"></span><span class="bodySprite">${body}</span>
    ${nameplate(esc(S.name),'myName')}${S.title&&TITLES[S.title]?.[2]()?`<span class="wearTitle">${TITLES[S.title][0]}</span>`:''}</div>
    <button class="actor buddy" type="button" data-do="buddy" id="buddy" title="跟随精灵">
      <span class="shadow"></span><span class="bodySprite">${fieldFrames(wornKey(S.followed,S.pets[S.followed].t),campName(S.followed))}</span>
      <span class="tinyHeart">${glyph('heart',24,'filled')}</span></button>`;
}
function buildMarkers(){
  const a=S.area;
  let marks='';
  if(!a){
    marks+=marker('冒险公会','goto:quests:18:58',17.6,39,'sign','quests');
    marks+=marker('风铃驿站','goto:post:25:57',23.8,28.3,'sign','mail');
    marks+=marker('试炼之塔','goto:trials:87:57',89.3,37,'sign','tower');
    marks+=marker('钟楼乐坊','goto:concert:79:56',76.8,28.3,'sign bellHouse','relic6');
    marks+=marker('青芽森境','goto:field:52:55',52.4,42.5,'portal');
  }else{
    marks+=marker('风铃广场','goto:town:15:50',13.8,39,'sign','home');
    marks+=marker(a===2?'潮歌钓场':a===3?'刻印工坊':a===4?'破阵课堂':a===5?'传说契约':'风车牧场',
      'goto:'+(['','home','fishing','runes','puzzles','legend'][a])+':84:49',85,37.6,'sign',
      ['','plant','fish','rune0','formation','boss'][a]);
    marks+=marker('章节挑战','goto:chapter:50:49',50,37,'portal');
  }
  el('markers').innerHTML=marks;
}
function syncActors(){
  if(!S||!el('actors'))return;
  const a=S.area;
  let html=heroMarkup();
  if(!a){
    html+=character('captain',33.8,64,135,'captain',progress()<STORY.length?'!':'','希娅船长');
    html+=character('sage',71.5,62.8,128,'sage','','洛伯长老');
    if(S.night){
      html+=roaming(24,15.1,76.7,0)+roaming(25,84.7,76,3);
    }else{
      html+=character('merchant',15.1,78.8,123,'merchant','','旅行商人');
      html+=character('hana',84.7,78,121,'florist','','育灵师栀子');
    }
  }else{
    const coords=[[14,71],[33.5,57],[66.5,57.8],[85,72]];
    const pair=nightPair(a);
    html+=AREAS[a].wild.map((id,i)=>roaming(S.night&&i===0?pair[0]:S.night&&i===3?pair[1]:id,coords[i][0],coords[i][1],i)).join('');
    html+=character(AREAS[a].npc,50,50.5,102,'fieldNpc',progress()<a*5?'!':'');
  }
  if(!S.day.chests.includes(a)){
    const [x,y]=a?[72.5,80.5]:[66,79];
    html+=gadget('chest','','treasure:'+x+':'+y,x,y,61);
  }
  if(a){
    const pickPos=[[24,82],[76,50.7],[24,51.7]];
    const list=['clover','fruit',a===2?'shell':'clover'];
    for(let i=0;i<3;i++){
      const id=a*3+i,[x,y]=pickPos[i];
      if(!S.day.pickups.includes(id))html+=gadget(list[i],'',`pick:${id}:${x}:${y}:${list[i]}`,x,y,42);
    }
  }
  el('actors').innerHTML=html+taleNotes(a)+palWalker();
  landmarks=$$('.npc,.beast,.prop',el('actors')).map(n=>({
    x:parseFloat(n.style.left),y:parseFloat(n.style.top),size:n.matches('.prop')?5.1:8.7
  }));
  positionHero();startPalWalk();
}
function mainQuest(){
  const n=progress();
  if(n===0)return ['迟到的第一声','找希娅船长，调查钟声','guide'];
  if(n===1&&allyIds().length<5)return ['新伙伴来啦','去青芽森境结契精灵','guide'];
  if(n===STORY.length)return nextJourneyGoal();
  const st=STORY[n];return [st.title,st.code+'　'+AREAS[st.area].name,'guide'];
}
function trackCard(){
  const tale=S.tales[S.area].started;
  const after=progress()===STORY.length;
  const [title,tip,cmd]=tale?taleStep(S.area):mainQuest();
  if(!S.settings.track)return btn(art('quests')+'任务','track','closedTrack');
  return `<aside class="tracker">
    <div class="trackHead">${glyph('scroll',21)}任务追踪${btn(tale?(after?'探索':'主线'):after?'目标':'奇遇',tale?'untrackTale:'+S.area:after?'journeyGoals':'taleBook','trackTale')}${btn(glyph('left',18),'track','fold','aria-label="收起任务"')}</div>
    ${btn(`<span><b><em>${tale?'奇遇':after?'探索':'主线'}</em>${title}</b><small>${tip}</small></span><i>${glyph('right',22)}</i>`,cmd,'questLink')}
  </aside>`;
}
function topShortcut(key,label,name,badge=false){
  return btn(art(key)+`<strong>${label}</strong>`+dot(badge),'page:'+name,'topIcon');
}
function navButton(key,label,action,hotkey='',flag=false){
  return btn(`<span>${art(key)}${dot(flag)}</span><strong>${label}</strong>`,action,'navItem',`title="${label}${hotkey?'  ['+hotkey+']':''}"`);
}
function drawHUD(){
  if(!S)return;
  el('game').dataset.look=S.look;
  const a=S.area,h=heroLv(),progressXp=S.xp-heroThreshold(h),need=heroThreshold(h+1)-heroThreshold(h);
  const canEvo=Object.values(S.pets).some(p=>p.lv>=evoLv(p)&&canPay(evoCost(p)));
  const signReady=!S.day.claimed.includes(99),tasks=typeof questReady==='function'&&questReady();
  const readyNest=S.nest&&(S.nest.end<=Date.now()||S.nest.wins>=2);
  const readyCrops=S.garden.some(g=>g&&g.end<=Date.now());
  const resources=['coin','gem'].map(k=>{
    const n=S.items[k],label=n>=1000000?Math.floor(n/1000)/10+'万':fmt(n);
    return btn(`<span class="amount">${art(k)}${label}</span><i>${glyph('plus',17)}</i>`,
      'page:shop','hudMoney'+(n>=10000?' compactValue':''),`title="${ITEMS[k][0]} ${fmt(n)} · 打开集市"`);
  }).join('');
  el('hud').innerHTML=`
    <div class="skyShade"></div>
    ${btn(`<span class="nameStats"><b>${esc(S.name)}</b>${meter(h>=60?1:progressXp,h>=60?1:need,'hp')}${powerTag(rating(party()))}</span>
      ${face(lookKey(),'heroFace')}<span class="levelPin">Lv.${h}</span>`,'page:profile','idCard','aria-label="驭灵师资料"')}
    <div class="wallet">${resources}</div>
    ${btn(`<i></i><strong>${glyph('pin',22)}${AREAS[a].name}${glyph('down',17)}</strong>`,'page:map','location','title="打开世界地图  [M]"')}
    ${skyButtons()}
    <div class="shortcuts">
      ${topShortcut('gift','每日签到','daily',signReady)}
      ${topShortcut('shop','星铃集市','shop')}
      ${topShortcut('egg','孵化屋','nest',readyNest)}
      ${topShortcut('boss','传说挑战','legend',LEGENDS.some(c=>progress()>=c.min&&!S.contracts.includes(c.id)))}
    </div>
    <div class="utilities">
      ${roundBtn(S.settings.sfx||S.settings.music?'sound':'mute','audioToggle','声音','dark')}
      ${roundBtn('gear','page:settings','设置与存档','dark')}
      ${roundBtn('full','full','全屏','dark')}
    </div>
    ${btn(glyph('search',20)+' 云海向导','page:finder','finderEntry','title="搜索玩法、伙伴和物品  [/]"')}
    ${trackCard()}
    <div class="baseShade"></div>
    <div class="hudLeft">
      ${btn(art('logo'),'page:help','miniLogo','aria-label="星铃奇旅 · 帮助"')}
      <div>${btn(art('mail')+dot(hasMail()),'mail','roundBtn dark mailBtn','aria-label="岛间来信"')}${btn(art('friendBook'),'page:friends','roundBtn dark palShortcut','aria-label="云邮好友册" title="云邮好友册  [Y]"')}${roundBtn('chat','page:journal','旅行记录','dark')}${roundBtn('help','page:help','冒险指南','dark')}</div>
    </div>
    <nav class="dock" aria-label="快捷菜单">
      <svg class="dockPlate" viewBox="0 0 1000 108" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="dockGrad" x2="0" y2="1"><stop offset="0" stop-color="#307aca"/><stop offset=".37" stop-color="#204d91"/><stop offset=".6" stop-color="#163d7a"/><stop offset="1" stop-color="#0b285b"/></linearGradient>
          <linearGradient id="rim" x2="0" y2="1"><stop stop-color="#fff4aa"/><stop offset=".52" stop-color="#df9c27"/><stop offset="1" stop-color="#ffe688"/></linearGradient>
          <path id="bib" d="M4 7Q40 31 88 20Q500 8 912 20Q960 31 996 7L980 42L954 47L970 54L951 91L892 103H108L49 91L30 54L46 47L20 42Z"/>
        </defs>
        <use href="#bib" stroke="#723d1c" stroke-width="8" fill="url(#dockGrad)"/>
        <use href="#bib" fill="none" stroke="url(#rim)" stroke-width="5"/>
        <path fill="none" stroke="#98dfff" stroke-width="1.8" opacity=".56" d="M22 22Q46 33 94 27Q500 15 906 27Q954 33 978 22M60 83Q500 101 940 83"/>
        <path fill="#ffdf71" d="M20 19L64 31L57 61L44 39L29 35Z M980 19L936 31L943 61L956 39L971 35Z"/>
        <path stroke="#ffdf71" stroke-width="3" fill="#56eff7" d="M52 42L67 60L62 77L48 58Z M948 42L933 60L938 77L952 58Z"/>
      </svg>
      ${navButton('pets','精灵','page:pets','P',canEvo)}
      ${navButton('formation','布阵','page:formation','F')}
      ${navButton('bag','背包','page:bag','B')}
      ${navButton('dex','图鉴','page:dex','G')}
      ${navButton('quests','任务','page:quests','J',tasks)}
      ${navButton('home','家园','page:home','H',readyCrops)}
      ${navButton('trophy','试炼','page:trials','T')}
      ${navButton('mapIcon','地图','page:map','M')}
    </nav>
    ${btn(`<i class="aura"></i>${art('go')}<b>去冒险</b><i class="tw1">✦</i><i class="tw2">✦</i>`,'adventure','goQuest','aria-label="去冒险"')}
    ${tryout?btn('临时试玩 · 离开','tryInfo','tryBanner'):storageWarning?btn('临时存档 · 查看','page:settings','saveWarning'):''}
  `;
}
function stopWalking(){
  keys.clear();avatar.dest=null;avatar.walking=false;
  const p=el('player');if(p)p.classList.remove('moving');
  const buddy=el('buddy');
  if(buddy){buddy.classList.remove('moving');buddy.removeAttribute('data-phase');buddy.style.removeProperty('--hop')}
  avatar.petActive=false;avatar.stepTime=0;
  clearTimeout(travelTimer);
  $$('.destination').forEach(e=>e.remove());
}
function scene(area=S.area,flash=false){
  stopWalking();rollover();
  if(area!==S.area){S.area=area;saveData()}
  if(worldPage!==area||el('world').dataset.light!==(S.night?'night':'day')){
    const moved=worldPage!==area;
    worldPage=area;
    if(moved)Object.assign(avatar,{x:area?52:50,y:area?74:72,face:1,petX:area?44.7:42.7,petY:area?75:73.3});
    el('world').dataset.light=S.night?'night':'day';
    el('landscape').style.backgroundImage=`url("${pathOf(sceneArt(area))}")`;
    el('vistas').style.backgroundImage=`url("${pathOf(sceneArt(area))}")`;
    el('world').dataset.area=area;weatherSize();
  }
  buildMarkers();syncActors();drawHUD();worldTheme();
  if(flash){
    el('world').animate([{opacity:.35,scale:'1.045'},{opacity:1,scale:'1'}],{duration:S.settings.reduced?1:540});
    const a=AREAS[area];
    toast(a.name+'　·　'+(S.night?'星夜巡游':a.tag),'mapIcon');
  }
}
function groundTarget(x,y){
  y=clamp(y,areaFloor(),84);
  let edge=6+Math.max(0,y-75)*.9;
  return {x:clamp(x,edge,100-edge),y};
}
function walkTo(x,y,onReach=null,mark=true){
  stopWalking();
  const dest=groundTarget(x,y);
  if(mark){
    const n=document.createElement('i');n.className='destination';n.style.cssText='left:'+dest.x+'%;top:'+((dest.y-40)/.6)+'%';
    el('walk').append(n);
  }
  avatar.dest={...dest,onReach};
  if(S.settings.reduced){avatar.x=dest.x;avatar.y=dest.y;avatar.petX=dest.x-6;avatar.petY=dest.y+1}
}
// Arrive beside a sprite, with enough space for both nameplates and our companion.
function nearbyCost(x,y,extra=0){
  let n=0;
  for(const b of landmarks)n+=Math.max(0,b.size+extra-Math.hypot(x-b.x,(y-b.y)*.62))**2;
  return n;
}
function escortTarget(){
  const a=avatar,dir=a.x<15?-1:a.x>85?1:a.face;
  const gap=S.post.riding>=0?9.5:7.8;
  const candidates=[[-gap*dir,1.6],[gap*dir,1.6],[-7*dir,8],[7*dir,8],[-7*dir,-8],[7*dir,-8]];
  let best,cost=Infinity;
  for(const [i,[dx,dy]] of candidates.entries()){
    const x=clamp(a.x+dx,5,95),y=clamp(a.y+dy,areaFloor(),84);
    const n=nearbyCost(x,y)+i+Math.max(0,6-Math.abs(x-a.x))**2;
    if(n<cost){cost=n;best={x,y}}
  }
  return best;
}
function approach(x,y,fn){
  const dir=avatar.x>x?1:-1;
  const pts=[[10*dir,3],[10*-dir,3],[9*dir,10],[-9*dir,10],[11*dir,-9],[-11*dir,-9],[0,17]]
    .map(([dx,dy],i)=>{
      const pt=groundTarget(x+dx,y+dy);
      return {...pt,cost:i*2+nearbyCost(pt.x,pt.y,1)+Math.max(0,9-Math.hypot(pt.x-x,(pt.y-y)*.56))**2};
    }).sort((a,b)=>a.cost-b.cost);
  walkTo(pts[0].x,pts[0].y,()=>{avatar.face=x<avatar.x?-1:1;positionHero();fn()},false);
}
function positionHero(){
  const av=avatar,p=el('player'),f=el('buddy');
  if(!p||!f)return;
  const z=y=>Math.round(y*10);
  p.style.cssText=`left:${av.x}%;top:${av.y}%;z-index:${z(av.y)};--h:${109+(av.y-46)*1.82+(S.post.riding>=0?21:0)}px;--dir:${av.face}`;
  p.classList.toggle('moving',av.walking);
  p.classList.toggle('stepB',av.frame===1);
  const pet=S.pets[S.followed];
  f.style.cssText=`left:${av.petX}%;top:${av.petY}%;z-index:${z(av.petY)};--h:${69+(av.petY-49)*.92+pet.t*14}px;--dir:${av.petActive&&av.petFace?av.petFace:av.petX<av.x?1:-1}`;
  if(av.petActive&&!S.settings.reduced){
    const t=av.stepTime%1;
    f.classList.add('moving');
    const phase=t<.17||t>.86?'ready':'leap';
    if(f.dataset.phase!==phase)f.dataset.phase=phase;
    const airborne=clamp((t-.17)/.69,0,1);
    f.style.setProperty('--hop',(-4*airborne*(1-airborne)*(S.post.riding>=0?20:14))+'px');
  }else{f.classList.remove('moving');f.removeAttribute('data-phase')}
  p.classList.toggle('crowded',nearbyCost(av.x,av.y)>7);
  const hatY=av.y-(109+(av.y-46)*1.82+(S.post.riding>=0?38:0))*100/view.h;
  p.classList.toggle('lowTitle',!!S.title&&av.y<79&&landmarks.some(b=>Math.abs(b.x-av.x)<9&&Math.abs(b.y-hatY)<6));
  f.classList.toggle('crowded',nearbyCost(av.petX,av.petY)>3);
}
function advance(dt){
  const a=avatar;
  let vx=(keys.has('ArrowRight')||keys.has('d')?1:0)-(keys.has('ArrowLeft')||keys.has('a')?1:0);
  let vy=(keys.has('ArrowDown')||keys.has('s')?1:0)-(keys.has('ArrowUp')||keys.has('w')?1:0);
  const walk=vx||vy;
  if(view.turn&&walk)[vx,vy]=[vy,-vx];
  let done;
  if(walk||a.dest){
    let {x,y}=walk?groundTarget(a.x+vx*5,a.y+vy*6):a.dest;
    const dx=(x-a.x)*view.w/100,dy=(y-a.y)*view.h/70,dist=Math.hypot(dx,dy);
    const step=Math.min(1,dt*(walk?400:590)*(S.post.riding>=0?1.45:1)/Math.max(dist,.01));
    if(Math.abs(dx)>1)a.face=dx>0?1:-1;
    a.x+=(x-a.x)*step;a.y+=(y-a.y)*step;a.motion+=dt;
    a.walking=dist>1;a.frame=Math.floor(a.motion*8)%2;
    if(!walk&&step===1){done=a.dest.onReach;stopWalking()}
    positionHero();
  }else if(a.walking){a.walking=false;positionHero()}
  const target=escortTarget(),px=(target.x-a.petX)*view.w/100,py=(target.y-a.petY)*view.h/100;
  const active=!S.settings.reduced&&Math.hypot(px,py)>12;
  if(active){
    a.stepTime=(a.petActive?a.stepTime||0:0)+dt*(S.post.riding>=0?3.25:2.55);
    a.petFace=Math.abs(px)>7?Math.sign(px):(a.petX<a.x?1:-1);
  }
  a.petActive=active;
  if(Math.abs(target.x-a.petX)>.06||Math.abs(a.petY-target.y)>.06){
    const factor=S.settings.reduced?1:Math.min(1,dt*5.7);a.petX+=(target.x-a.petX)*factor;a.petY+=(target.y-a.petY)*factor;positionHero();
  }
  if(S.friends.walk>=0)stepPalWalk(dt);
  done?.();
}
function weatherSize(){
  if(!el('weather'))return;
  el('weather').width=view.w;el('weather').height=view.h;
  weatherState=range(S?.area===4?100:44).map(()=>({x:Math.random()*view.w,y:Math.random()*view.h,
    s:Math.random(),k:7*Math.random(),speed:Math.random()*18+14}));
}
function paintWeather(t,dt){
  const c=el('weather').getContext('2d');c.clearRect(0,0,view.w,view.h);
  if(S.settings.reduced)return;
  const a=S.area;
  c.save();
  for(const p of weatherState){
    p.y+=dt*p.speed*(a===4?2:a===3||a===1||S.night?-1:.9);
    p.x+=dt*(Math.sin(t*.0014+p.k)*18+(a===0?26:7));
    if(p.x>view.w+8)p.x=-6;if(p.x<-8)p.x=view.w;
    if(p.y>view.h)p.y=0;if(p.y<0)p.y=view.h;
    const f=t*.002+p.k;
    c.globalAlpha=.32+.54*(.5+.5*Math.sin(f));c.save();c.translate(p.x,p.y);
    if(S.night&&a===0&&p.s>.77&&p.y>45){
      c.rotate(Math.sin(f)*.25);
      c.shadowColor='#ff9f33';c.shadowBlur=10;c.fillStyle='#ffac31';
      c.beginPath();c.roundRect(-5,-7,10,13,3);c.fill();
      c.fillStyle='#fff3a9';c.fillRect(-3,-1,6,5);
    }else if(a===0&&!S.night&&p.s>.73&&p.y>45){
      c.rotate(f*.82);c.scale(.3+Math.abs(Math.cos(f))*.7,1);
      c.fillStyle=p.s>.84?'#8fc430':'#fdf4b0';c.beginPath();c.moveTo(-7,0);c.quadraticCurveTo(0,-7,7,0);c.quadraticCurveTo(0,7,-7,0);c.fill();
    }else{
      c.fillStyle=['#fffdcb','#fff560','#e8ffff','#ffba38','#fff','#fff4be'][a];
      c.shadowColor=c.fillStyle;c.shadowBlur=a===4?3:8;c.beginPath();c.arc(0,0,p.s*2.35+.6,0,Math.PI*2);c.fill();
      if(p.s>.87&&a!==4){c.fillRect(-6,-.68,12,1.36);c.fillRect(-.68,-6,1.36,12)}
    }
    c.restore();
  }
  c.restore();
}
function worldTick(t){
  const dt=clamp((t-lastTick)/1000,0,.055);
  if(!document.hidden&&!current()&&!isModal()&&!inBattle()){
    advance(dt);
    if(!S.settings.reduced||lastTick===0)paintWeather(t,dt);
  }
  lastTick=t;requestAnimationFrame(worldTick);
}
el('walk').addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  const p=point(e);Music.init();
  walkTo(p.x/view.w*100,p.y/view.h*100);
});
document.addEventListener('keydown',e=>{
  if(current()||isModal()||inBattle()||e.altKey||e.ctrlKey||e.metaKey)return;
  const k=e.key.length===1?e.key.toLowerCase():e.key;
  if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','w','a','s','d'].includes(k)){
    if(avatar.dest)stopWalking();keys.add(k);e.preventDefault();
  }
});
document.addEventListener('keyup',e=>keys.delete(e.key.length===1?e.key.toLowerCase():e.key));
window.addEventListener('blur',()=>keys.clear());
function talkTo(key){
  const who=NPC[key],a=S.area;
  const [speech,actions]={
    captain:['今天广场的钟没有响。跟着我上船吧，我们去找第一条线索。',[['继续冒险','adventure'],['公会任务','page:quests']]],
    merchant:['船舱里刚到了一批星露和契约球。要是你有漂亮的贝壳，咱们也能换些好东西。',[['逛逛集市','page:shop'],['去钓鱼','page:fishing']]],
    sage:['哎呀，你的伙伴们精神不错。想登塔前，先去破阵课堂试试站位。或者去钟楼听一听伙伴们的合奏。',[['试炼之塔','page:trials'],['破阵课堂','page:puzzles'],['钟楼乐坊','page:concert']]],
    hana:['精灵蛋喜欢有节奏的声音。带伙伴们赢两场战斗，它就会跟着脚步声破壳啦。',[['孵化屋','page:nest'],['风车牧场','page:home']]],
    cog:['别小看这些石头。两枚不同的刻印就能改变一场战斗，换下来也不会损失强化等级。',[['刻印工坊','page:runes'],['培养精灵','page:pets']]],
    luna:['雪会盖住脚印，却盖不住星光。我把你遇到的每一种精灵都记在手册里了。',[['查看图鉴','page:dex'],['破阵课堂','page:puzzles']]]
  }[key];
  let text=speech;
  if(key==='captain'&&progress()>0)text=progress()>=25?'你听到第六声了吗？谢谢你把她带回来。接下来，换我陪你寻找那些藏在云后的精灵。':'每次返航，我都要数上两遍才放心。谁也不能落下，哪怕它只是个刚刚破壳的小家伙。';
  if(a&&progress()<=a*5-1&&progress()>=(a-1)*5)actions.unshift(['主线冒险','adventure']);
  if(key===AREAS[a].npc)actions.push(['本地奇遇','tale:'+a]);
  const friend=AREAS.findIndex(zone=>zone.npc===key);
  popup(who[1]+' · '+who[0],`<div class="chatNPC">${art(key)}<div><p>${text}</p>
    ${postAvailable(friend)?btn('风铃驿站 '+postHearts(friend)+dot(postUnread(friend)),'postContact:'+friend,'postChat'):''}</div></div>
    <div class="buttons">${actions.map(([label,cmd],i)=>btn(label,cmd,'btn '+(!i?'gold':''))).join('')}</div>`,'npcPop');
}
Object.assign(ACT,{
  track(){S.settings.track=!S.settings.track;commit()},
  npc(key,x,y){approach(x,y,()=>talkTo(key))},
  guide(){
    if(progress()===1&&allyIds().length<5){
      if(S.area!==1)scene(1,true);
      const target=AREAS[1].wild.find(i=>!S.pets[i])??6;
      return preview('wild',target,1);
    }
    if(!S.area&&progress()===0)approach(33.8,64,()=>ACT.adventure());else ACT.adventure();
  },
  goto(name,x,y){
    walkTo(x,y,()=>{
      if(name==='town'||name==='field')scene(name==='town'?0:1,true);
      else if(name==='chapter')openPage('adventure',{chapter:S.area});
      else openPage(name);
    });
  },
  roam(id,x,y){approach(x,y,()=>preview('wild',id,S.area))},
  treasure(x,y){
    approach(x,y,()=>{
      if(S.day.chests.includes(S.area))return;
      const loot={coin:360+110*S.area,gem:5,fruit:2,orb:1};
      S.day.chests.push(S.area);addItems(loot);countStat('box');
      message('发现了'+AREAS[S.area].name+'的今日宝箱。');commit();awarded('发现宝箱',loot);
    })
  },
  pick(id,x,y,item){
    approach(x,y,()=>{
      if(S.day.pickups.includes(id))return;
      S.day.pickups.push(id);addItems({[item]:1});countStat('pick');Music.fx('coin');commit(ITEMS[item][0]+' ×1',true,item);
    })
  },
  buddy(){openPage('pets',{id:S.followed})}
});

;
'use strict';
function skyButtons(){
  return `<div class="dayDial">
    ${btn(S.night?'☀　回到白昼':'☾　星夜巡游','toggleNight','changeTime','title="自由切换白昼与星夜  [N]"')}
    ${S.night?btn(glyph('star',17,'filled')+' 观星','starsBook','readStars'):''}
  </div>`;
}
function sleepingStar(id,x,y){
  const a=nightArea(id);
  return btn(`<span class="shadow"></span><span class="bodySprite">${art(ppic(id,0))}<i>✦</i></span>
      ${nameplate('绘制'+CONSTELLATIONS[a].name,'wildName')}<span class="wildNew">星图未亮</span>`,
    'starAt:'+a+':'+x+':'+y,'actor beast sleepingStar',at(x,y,`--h:101px;z-index:${Math.round(y*10)}`)+` title="星图点亮后，${pname(id)}就会出现"`);
}
function switchTime(night,area=S.area){
  if(area>openArea())return;
  const old=el('landscape').style.backgroundImage;
  const changed=S.night!==night;
  if(current())closeAll(false);
  S.night=night;
  if(area===S.area&&changed)saveData();
  scene(area,true);
  if(!S.settings.reduced&&changed){
    const ghost=document.createElement('div');ghost.className='pastLight';
    ghost.style.backgroundImage=old;el('landscape').append(ghost);
    const fade=ghost.animate([{opacity:1},{opacity:0}],{duration:650,easing:'ease-in-out'});
    fade.onfinish=()=>ghost.remove();
  }
}
function skyProgress(a,path){
  const {edges,points,start}=CONSTELLATIONS[a],{used,last,options,done}=traceState(a,path);
  const links=edges.map(([p,q])=>{
    const [x1,y1]=points[p],[x2,y2]=points[q],on=used.has(edgeKey(p,q));
    return `<line class="${on?'litEdge':p===last||q===last?'readyEdge':''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" />`;
  }).join('');
  const active=path.length?last:start;
  const hint=current().data.hint;
  const nodes=points.map(([x,y],i)=>{
    let css='skyStar';
    if(path.includes(i))css+=' wasStar';
    if(i===active&&!done)css+=' cursorStar';
    if(options.includes(i))css+=' nextStar';
    if(i===hint&&!done)css+=' clueStar';
    const caption=done?'':i===hint?'下一颗':!path.length&&i===start?'从这里开始':'';
    return btn('<i></i><span>✦</span>','skyDot:'+i,css,
      at(x/8,y/4.8)+` aria-label="星点 ${i+1}${i===active?' 当前位置':''}${options.includes(i)?' 可连接':''}" ${disable(done)}`)+
      (caption?`<b class="skyCaption ${i===hint?'prompted':''} ${y>=392?'overStar':''}" ${at(x/8,y/4.8)}>${caption}</b>`:'');
  }).join('');
  const safe=skyPossible(a,path);
  const status=done?'星图已点亮，夜行精灵正在等你。':!safe?'余下的星线已断开。撤回几步，或点提示回到岔路。':
    !path.length?'点击绿色起点，然后沿虚线逐颗连接。':'跟着绿星继续走。星点可重复经过，每条线只能走一次。';
  return `<div class="skyLoom ${done?'skyDone':''}">
    <div class="weaveHint ${safe?'':'blocked'}" aria-live="polite">${status}</div>
    <div class="chartPaper">
      <svg viewBox="0 0 800 480" preserveAspectRatio="none" aria-hidden="true">${links}</svg>
      ${nodes}
    </div>
    <div class="skyLength">${glyph('star',20,'filled')} 已连接 ${used.size} / ${edges.length} ${meter(used.size,edges.length,'energy')}</div>
    <div class="skyTools">${done?
      btn('再画一次','skyPractice','btn muted')+btn('前往星夜','nightGo:'+a,'btn gold big'):
      btn(glyph('undo',19)+' 撤回','skyUndo','btn muted',disable(!path.length))+btn('重画','skyClear','btn muted',disable(!path.length))+
      btn(art('bell')+(safe?'提示下一颗':'退回岔路'),'skyClue','btn gold')}</div></div>`;
}
function nightFriends(a){
  return nightPair(a).map((id,k)=>{
    const spec=SPECIES[id],unlocked=nightAvailable(id),p=S.pets[id];
    return `<section class="moonCard el${spec.e} ${unlocked?'':'sealedMoon'}">
      <div>${attribute(spec.e)}<b>${pname(id,p?.t||0)}</b><span>${spec.role}</span></div>
      ${btn(art(ppic(id,p?.t||0)),'inspectDex:'+id,'nightForm',`title="查看${pname(id)}的进化图鉴"`)}
      <small>${p?'已结契　·　Lv.'+p.lv:unlocked?'出没等级　Lv.'+nightLevel(id):'完成左侧星图后出现'}</small>
      ${btn(unlocked?(p?'再次挑战':'前往结契'):glyph('lock',18)+' 绘图解锁','seekNight:'+id,'btn small '+(k||!p?'gold':''),disable(!unlocked))}
    </section>`;
  }).join('');
}
Pages.starsBook=d=>{
  d.a??=S.area;const a=d.a;
  const path=d.draft??S.skies[a];
  return `<section class="skyPage">
    ${mapTop('观星手册','已点亮 '+litSkies()+' / 6')}
    ${roundBtn('close','close','关闭','cross skyExit')}
    <div class="starTop"><h1>✦　${CONSTELLATIONS[a].name}　✦</h1><span>${d.draft?'练习模式　·　不影响星图进度':AREAS[a].name+'　·　星夜巡游'}</span></div>
    <div class="skyBody">
      <aside class="skyIslands">
        ${AREAS.map(({name,bg},i)=>btn(`<span style="background-image:url('${sceneURL(bg+'Night')}')"></span><div><b>${name}</b><small>${i>openArea()?'通过 '+(i-1)+'-5 开放':CONSTELLATIONS[i].name}</small></div>`+
          (i>openArea()?glyph('lock',19):skyLit(i)?glyph('star',21,'filled'):glyph('right',18)),'skyArea:'+i,i===a?'reading':'')).join('')}
        ${btn('玩法说明','starsHelp','btn muted')}
      </aside>
      <div id="skyDrawing">${skyProgress(a,path)}</div>
      <aside class="skyFriends">${nightFriends(a)}</aside>
    </div>
    <div class="skyFoot">${art('orb')}结契需要契约球　·　持有 ${S.items.orb} 颗 ${btn('补充','page:shop','btn muted small')}</div>
  </section>`;
};
function readDrawing(){
  const d=current().data,a=d.a;
  return {d,a,path:d.draft??S.skies[a]};
}
function drawStrokes(persist=true){
  const {d,a,path}=readDrawing();
  if(!d.draft&&persist)saveData();
  el('skyDrawing').innerHTML=skyProgress(a,path);
}
Object.assign(ACT,{
  toggleNight:()=>{
    if(current()||inBattle()||isModal())return;
    switchTime(!S.night);Music.fx('bell');
  },
  starsBook:()=>openPage('starsBook',{a:S.area}),
  starAt:(a,x,y)=>approach(x,y,()=>openPage('starsBook',{a})),
  nightGo:a=>switchTime(true,a),
  seekNight:id=>{
    const a=nightArea(id);
    if(a>openArea())return openPage('map');
    if(!nightAvailable(id))return openPage('starsBook',{a});
    switchTime(true,a);preview('wild',id,a);
  },
  skyArea:i=>{
    if(i>openArea())return toast('通过主线 '+(i-1)+'-5 后就能造访这里。');
    current().data={a:i};refresh(false);
  },
  skyPractice:()=>{
    const {d,a}=readDrawing();if(!skyLit(a))return;
    d.draft=[];d.hint=null;refresh(false);
  },
  skyDot:i=>{
    const {d,a,path}=readDrawing(),{options,done}=traceState(a,path);
    if(done)return;
    if(!options.includes(i))return toast(!path.length?'从绿色星点出发。':'请沿相连的虚线走，已经点亮的线不能再走。');
    path.push(i);d.hint=null;
    if(!traceState(a,path).done){drawStrokes();return}
    if(d.draft){refresh();Music.fx('level');toast('星图再次点亮。');return}
    const loot={orb:2,gem:10+3*a,drink:3+a,shard:4+a};
    const name=CONSTELLATIONS[a].name,who=pname(nightPair(a)[1]);
    addItems(loot);message('点亮了'+name+'，在'+AREAS[a].name+'发现了'+who+'。');
    commit();
    awarded(name+'亮起来了！',loot,'<p>'+who+'出现在'+AREAS[a].name+'的星夜里。点「前往结契」就能找到它。</p>');
  },
  skyClue:()=>{
    const {d,a,path}=readDrawing(),tip=skyHint(a,path);
    if(tip.undo)path.splice(-tip.undo);
    d.hint=tip.next;
    drawStrokes(!!tip.undo);
  },
  skyUndo:()=>{
    const {d,a,path}=readDrawing();if(!d.draft&&skyLit(a)||!path.length)return;
    d.hint=null;path.pop();drawStrokes();
  },
  skyClear:()=>{
    const {d,a,path}=readDrawing();if(!d.draft&&skyLit(a)||!path.length)return;
    d.hint=null;path.length=0;drawStrokes();
  },
  starsHelp:()=>popup('星夜巡游',`<div class="skyGuide">
    <h3>夜间有谁在等我？</h3><p>每座岛有两种夜行精灵。第一种会直接出现，另一种需要点亮星图。用契约球打赢遭遇战，它们就会成为伙伴。</p>
    <h3>怎样画一张星图？</h3><p>从绿色起点出发，点击与它有虚线相连的星点。走过的线会变成金色。星点可以反复经过，不能重复画同一条线。</p>
    <h3>星线断开了怎么办？</h3><p>点「撤回」回到上一步，或请提示带你退回岔路。没有时间限制。首次绘图的每一步都会保存。</p>
    <p>场景上方可以切换昼夜，键盘按 N 也可以。切换时段不影响现实时间、每日任务和作物生长。</p>
    </div><div class="buttons">${btn('开始观星','dismiss','btn gold')}</div>`)
});

;
'use strict';
const owned=()=>Object.keys(S.pets).map(Number);
const ownedForms=()=>total(owned().map(id=>1+S.pets[id].t));
function petList(sorted=true){
  const front=allyIds();
  return owned().sort((a,b)=>(sorted?Number(front.includes(b))-Number(front.includes(a)):0)||S.pets[b].lv-S.pets[a].lv||a-b);
}
function petTile(id,action,selected=false,drag=false){
  const c=SPECIES[id],p=S.pets[id];
  return btn(`<i class="shineBlob"></i>${attribute(c.e,'mini')}${petIcon(id)}
    ${S.team.includes(id)?'<span class="onTeam">战</span>':''}
    <span class="tileFoot">Lv.${p.lv}</span>${drag?airLifeTag(id):''}
    ${dot(!drag&&p.lv>=evoLv(p)&&canPay(evoCost(p)))}`,
    action+':'+id,`petTile el${c.e} ${selected?'selected':''} ${c.legend?'royal':''}`,
    `title="${pname(id,p.t)} · ${c.role}" aria-label="${pname(id,p.t)} Lv.${p.lv}" ${drag?'data-drag="'+id+'"':''}`);
}
function runeDesc(i,lv=S.runeLv[i]){
  const [,name,k,u]=RUNES[i];
  return name+' +'+k*lv+u;
}
function petStats(id){
  return unit(id,S.pets[id],0,0,{...S,tact:-1});
}
function statBlock(u){
  return `<div class="statBlock">${[['heart','生命',u.max],['bolt','攻击',u.atk],['shield','防御',u.def],['boot','速度',u.spd],['target','暴击',u.crit+'%'],['diamond','气势',u.mp]].map(
    ([i,k,v])=>`<div>${glyph(i,20)}${k}<strong>${fmtStat(v)}</strong></div>`).join('')}</div>`;
}
const fmtStat=n=>typeof n==='number'?fmt(n):n;
function moves(id){
  const c=SPECIES[id];
  return `<div class="skillCard"><h4>${tag('普攻')}${c.normal}</h4><p>优先攻击同一横行的前排敌人，获得 25 气势。</p></div>
    <div class="skillCard"><h4>${tag('绝技','warm')}${c.skill}</h4><p>${c.effect}</p></div>`;
}
function petSpot(id,form,cls=''){
  const own=S.pets[id],c=SPECIES[id];
  return `<div class="petSpot el${c.e} ${cls}">
    <div class="elementHalo"></div><div class="sunburst"></div>
    <div class="showcaseShadow"></div>${art(cls==='dexSpot'?ppic(id,form):wornKey(id,form),'petLarge',pname(id,form))}
    <div class="glimmers">${range(8).map(i=>`<i style="left:${[14,21,78,82,64,37,30,92][i]}%;top:${[56,19,66,21,10,76,28,43][i]}%;animation-delay:-${i*.47}s">✦</i>`).join('')}</div>
    ${c.legend||c.rare||c.nocturnal||c.maze||c.tide?'<span class="legendRibbon">'+(c.legend?'传 说':c.rare?'奇 遇':c.maze?'迷 宫':c.tide?'镜 潮':'夜 行')+'</span>':''}
    ${own&&own.t===form&&S.followed===id?'<div class="followTag">跟随中</div>':''}
  </div>`;
}
function feeding(id){
  const p=S.pets[id],u=petStats(id);
  return `${statBlock(u)}<div class="moveList">${moves(id)}</div>
    <div class="feedSet">
      ${p.lv===LV_MAX?'<strong class="green">已达到等级上限</strong>':`<div class="between"><b>喂养</b><small>经验果 +120 　·　 星露 +600</small></div>
      <div class="between">
      ${btn(art('fruit')+' ×1','feed:'+id+':fruit:1','btn',disable(!S.items.fruit))}
      ${btn(art('fruit')+' ×'+Math.max(1,Math.min(S.items.fruit,5)),'feed:'+id+':fruit:5','btn gold',disable(!S.items.fruit))}
      ${btn(art('drink')+' ×1','feed:'+id+':drink:1','btn aqua',disable(!S.items.drink))}</div>`}
    </div>`;
}
function evolution(id){
  const p=S.pets[id],c=SPECIES[id],u=petStats(id),form=Math.min(2,p.t+1);
  const next=unit(id,{...p,t:form},0,0,{...S,tact:-1});
  return `<h3>进化路线</h3>
    <div class="evoRoute">${c.names.map((n,i)=>`<div class="${i===p.t?'here':''}">${art(wornKey(id,i))}<small>${n}</small></div>`).join(glyph('right',18))}</div>
    ${p.t===2?`<div class="evolvedNote"><b>已达到最终形态</b><p>${c.bio}</p></div>`:`<div class="evoBonus">
      ${[['生命',u.hp,next.hp],['攻击',u.atk,next.atk],['防御',u.def,next.def]].map(([k,v,n])=>`<div>${k}<b>${fmt(v)}</b>${glyph('right',17)}<strong>${fmt(n)}</strong></div>`).join('')}
    </div><div class="evoPrice"><span class="${p.lv<evoLv(p)?'red':'green'}">需要 Lv.${evoLv(p)}</span>${amounts(evoCost(p),true)}</div>
    <div class="center">${btn('进 化','evolve:'+id,'btn gold big glint',disable(p.lv<evoLv(p)||!canPay(evoCost(p))))}</div>`}
    <div class="bondBox"><div class="between"><b>羁绊 Lv.${p.bond}</b><small>生命、攻击与防御 +${+(p.bond*3.5).toFixed(1)}%</small></div>
      <div class="between">${p.bond>=5?'<span class="green">羁绊已满</span>':`<small>重复结契或使用虹晶</small>${btn(amount('shard',5)+' 提升','bond:'+id,'btn muted small',disable(S.items.shard<5))}`}</div></div>`;
}
function petRunes(id){
  const p=S.pets[id];
  return `<div class="between"><h3>星光刻印　${p.runes.length}/2</h3>${btn('刻印工坊','page:runes','btn small muted')}</div>
    <p class="tip">点击刻印即可装卸。强化等级由同类刻印共享。</p>
    <div class="petRunes">${RUNES.map(([n],i)=>{
      const have=p.runes.includes(i);
      return btn(`${art('rune'+i)}<span><b>${n} · Lv.${S.runeLv[i]}</b><small>${runeDesc(i)}</small></span>
        <em>${have?'卸下':'×'+S.items['rune'+i]}</em>`,'equip:'+id+':'+i,'runePick '+(have?'equipped':''),disable(!have&&!S.items['rune'+i]));
    }).join('')}</div>
    ${statBlock(petStats(id))}
    <div class="tip textCenter">试炼之塔每层首次通关，都能获得一枚刻印。</div>`;
}
Pages.pets=d=>{
  if(!S.pets[d.id])d.id=S.followed;
  d.tab??=0;const id=d.id,p=S.pets[id],c=SPECIES[id];
  const info=petList().map(n=>petTile(n,'pet',n===id)).join('');
  const render=[feeding,evolution,petRunes][d.tab];
  const body=`<aside class="petList">
      <div class="between"><b>我的精灵</b><strong>${owned().length} / ${SPECIES.length}</strong></div>
      <div class="tileGrid scroll" data-scroll>${info}${btn(glyph('plus',35)+'<small>去结契</small>','page:map','getExtra')}</div>
      ${btn(art('picnic')+' 风铃野餐','picnic:'+id,'btn gold')}
      ${btn(art('dex')+' 精灵图鉴','page:dex','btn muted')}
    </aside>
    <article class="petMain">
      <div class="petName">${attribute(c.e)}<h2>${pname(id,p.t)}</h2>${tag(c.role,'warm')}</div>
      <div class="petPower">${powerTag(petStats(id).power)}${stageLink(id,p.t,true)}</div>
      ${petSpot(id,p.t)}
      <div class="expLine"><div class="between"><b>Lv.${p.lv}</b><small>${p.lv<LV_MAX?'经验　'+p.xp+' / '+xpFor(p.lv):'等级已满'}</small></div>
        ${meter(p.lv===LV_MAX?1:p.xp,p.lv===LV_MAX?1:xpFor(p.lv),'hp')}</div>
      <div class="buttons">
        ${btn(S.followed===id?'正在跟随':'设为跟随','follow:'+id,'btn muted',disable(S.followed===id))}
        ${btn(S.team.includes(id)?'调整站位':'安排行动','placePet:'+id,'btn')}
      </div>
    </article>
    <aside class="petRight">
      ${tabs(['培养','进化'+dot(p.lv>=evoLv(p)&&canPay(evoCost(p))),'刻印'],d.tab)}
      <div class="petTab scroll" data-scroll>${render(id)}</div>
    </aside>`;
  return frame('精灵背包','pets',body,{cls:'rosterPanel',side:(id<3?btn(art('honor')+' 礼装','cupShop:'+id,'btn muted small'):'')+btn(glyph('star',18,'filled')+' 星盘特训'+(pointsLeft(p)?'　+'+pointsLeft(p):''),'studyOpen:'+id,'btn small gold')+budget('coin','shard','fruit','drink')});
};
function revealPet(id,t,title,desc='',after=null){
  const c=SPECIES[id];
  popup(title,`${petSpot(id,t,'revealStage')}
    <div class="center">${attribute(c.e)}<h2>${pname(id,t)}</h2>${tag(c.role)}</div>
    <p>${esc(desc||c.bio)}</p>
    <div class="buttons">${btn('收 下','dismiss','btn gold big')}</div>`,'revealPopup',after);
  Music.fx('level');
}
function wherePet(id){
  if(SPECIES[id].tide){
    const z=Math.floor((id-42)/2);
    return {text:TIDE_REGIONS[z]+' · '+(id%2?'找齐本区 3 枚漂流螺':'双船接力首胜'),cmd:'tideSeek:'+z+':'+(id%2),label:'镜潮航记'};
  }
  if(SPECIES[id].maze){
    const z=Math.floor((id-36)/2);
    return {text:COURTS[z].name+' · '+(id%2?'收集本庭 3 枚回音螺':'通过本庭第三关'),cmd:'court:'+z,label:'回声迷宫'};
  }
  if(SPECIES[id].nocturnal){
    const a=nightArea(id),ready=nightAvailable(id);
    return {text:AREAS[a].name+' · 星夜'+(id%2?'，完成「'+CONSTELLATIONS[a].name+'」':'，野外结契'),cmd:'seekNight:'+id,label:a>openArea()?'查看地图':ready?'前往结契':'绘制星图'};
  }
  if(SPECIES[id].rare){
    const a=id-18;
    return {text:AREAS[a].name+' · 奇遇「'+TALES[a].title+'」',cmd:'tale:'+a,label:'奇遇手札'};
  }
  if(id>=15){
    const min=LEGENDS.find(a=>a.id===id).min;
    return {text:'传说挑战 · 通关主线 '+min+' 关后开启',cmd:'page:legend',label:'传说挑战'};
  }
  const dest=AREAS.findIndex(a=>a.wild?.includes(id));
  return {text:AREAS[dest].name+' · 野外结契或家园孵化',cmd:'findPet:'+id+':'+dest,label:openArea()>=dest?'前往结契':'查看地图'};
}
const dexMatches=(m,t)=>t===0||t===1&&S.pets[m.id]||t===2&&m.legend||t===9&&m.rare||t===10&&m.nocturnal||t===11&&m.maze||t===12&&m.tide||t===m.e+3;
Pages.dex=d=>{
  d.tab??=0;d.id??=S.followed;
  const c=SPECIES[d.id],p=S.pets[d.id],t=d.form??p?.t??0,source=wherePet(d.id);
  const list=SPECIES.filter(m=>dexMatches(m,d.tab));
  return frame('精灵图鉴','dex',`<div class="encyclopedia">
      ${tabs(['全部','已获得','传说',...ELEM.map(m=>m[0]),'奇遇','夜行','迷宫','镜潮'],d.tab,'typeFilter')}
    <div class="dexGrid scroll" data-scroll>${list.map(m=>{
      const pet=S.pets[m.id],f=pet?.t??0;
      return btn(`<b>${pad(m.id+1)}</b>${attribute(m.e,'mini')}${art(ppic(m.id,f))}<span>${m.names[f]}</span>
        <em>${pet?'已收集':'未结契'}</em>`,'dexPet:'+m.id,`dexTile el${m.e} ${pet?'':'unseen'} ${m.id===d.id?'selected':''}`);
    }).join('')}</div>
    <div class="dexProgress"><b>进化图鉴</b>${meter(ownedForms(),FORMS_TOTAL,'energy')}<strong>${ownedForms()} / ${FORMS_TOTAL}</strong>${btn('收集奖励','prizes','btn small gold')}</div>
    </div>
    <aside class="dexDetails">
      <div class="petName">${attribute(c.e)}<h2>${c.names[t]}</h2>${tag(c.role,'warm')}</div>
      ${petSpot(d.id,t,'dexSpot')}
      ${tabs(['初始','进阶','最终'].map((n,i)=>n+(p&&p.t>=i?' ✓':'')),t,'formView')}
      <p>${c.bio}</p>
      <div class="dexSkill"><b>${c.skill}</b>${c.effect}</div>
      <div class="tip">${source.text}</div>
      <div class="center">${p?btn('去培养','train:'+d.id,'btn'):''}${btn(source.label,source.cmd,'btn gold')}</div>
    </aside>`,{cls:'wide',side:stageLink(d.id,t)+'已结契　'+owned().length+' / '+SPECIES.length});
};
function equipRune(id,i){
  const pet=S.pets[id],k='rune'+i;
  if(pet.runes.includes(i)){pet.runes=pet.runes.filter(x=>x!==i);S.items[k]++;commit('已卸下刻印')}
  else if(pet.runes.length>=2)toast('请先卸下一枚刻印');
  else if(pay({[k]:1})){pet.runes.push(i);countStat('equip');Music.fx('coin');commit('已装备'+RUNES[i][0]+'刻印')}
}
const forgeCost=i=>({coin:480*S.runeLv[i],shard:S.runeLv[i]});
Pages.runes=d=>{
  d.i??=0;
  const i=d.i,lv=S.runeLv[i],name=RUNES[i][0],cost=forgeCost(i);
  return frame('刻印工坊','rune0',`<div class="forgePage">
    <div class="forgeChoices">${RUNES.map(([n],j)=>btn(`${art('rune'+j)}<b>${n}刻印</b>
      <span>Lv.${S.runeLv[j]}</span>`,'forgeTab:'+j,j===i?'selected':'')).join('')}</div>
    <div class="forgeMain">${art('rune'+i,'bigRune')}<h2>${name}刻印　Lv.${lv}</h2>
      <div class="center">${runeDesc(i)}${lv<5?glyph('right',21)+runeDesc(i,lv+1):' · 满级'}</div>
      <p>背包中有 ${S.items['rune'+i]} 枚，已装备 ${owned().filter(id=>S.pets[id].runes.includes(i)).length} 枚</p>
    </div>
    <div class="forgeSide">${art('cog')}<h2>工匠阿锤</h2><p>我会强化你所有的「${name}」刻印。今后找到的同类刻印，也会自动升到相同等级。</p>
      ${lv<5?amounts(cost,true)+btn('强化刻印','forge:'+i,'btn gold big',disable(!canPay(cost))):'<b>刻印已满级</b>'}
      <div class="buttons">${btn('购买','page:shop','btn small')}${btn('去装备','runePet','btn small muted')}</div>
    </div></div>`,{cls:'forgeBox',side:budget('coin','shard')});
};
Object.assign(ACT,{
  pet:id=>{const d=current().data;d.id=id;refresh()},
  train:id=>openPage('pets',{id}),
  follow:id=>{S.followed=id;commit(pname(id,S.pets[id].t)+' 会跟着你一起旅行。')},
  feed:(id,k,n)=>{
    const before=S.pets[id].lv,used=feed(id,k,n);
    if(!used)return;
    const level=S.pets[id].lv>before;
    Music.fx(level?'level':'coin');commit(level?'升级成功！Lv.'+S.pets[id].lv:'经验 +'+used*(k==='fruit'?120:600),true,k);
  },
  evolve:id=>{
    if(!evolve(id))return;
    commit();revealPet(id,S.pets[id].t,'进 化 成 功');
  },
  bond:id=>{if(S.pets[id].bond<5&&pay({shard:5})){S.pets[id].bond++;commit('羁绊提升！');Music.fx('level')}},
  equip:equipRune,
  dexPet:id=>{let d=current().data;d.id=id;d.form=null;refresh()},
  formView:i=>{current().data.form=i;refresh()},
  typeFilter:i=>{
    const p=current();p.data.tab=i;p.scroll=[];
    const m=SPECIES.find(c=>dexMatches(c,i));
    if(m){p.data.id=m.id;p.data.form=null}refresh(false);
  },
  findPet:(id,dest)=>{
    if(openArea()<dest)return openPage('map');
    if(S.night)switchTime(false,dest);
    else{closeAll(false);scene(dest)}
    preview('wild',id,dest);
  },
  prizes:()=>openPage('quests',{tab:2}),
  placePet:id=>openPage('formation',{sel:id}),
  runePet:()=>openPage('pets',{tab:2}),
  forgeTab:i=>{current().data.i=i;refresh()},
  forge:i=>{if(S.runeLv[i]<5&&pay(forgeCost(i))){S.runeLv[i]++;Music.fx('level');commit('所有同类刻印都已强化。')}}
});

;
'use strict';
const studyValue=(i,n)=>'+'+n*STUDY[i][2]+(i===5?'':'%');
function studyMenu(d){
  return `<aside class="studyMenu">
    <div class="between"><b>特训伙伴</b><small>${studyReady()} 已专精</small></div>
    <div class="scroll" data-scroll>
    ${petList().map(id=>{
      const p=S.pets[id],n=pointsLeft(p),f=focusOf(p);
      return btn(`<div>${petIcon(id)}</div>
        <span><b>${pname(id,p.t)}</b><small>Lv.${p.lv}　${n?'剩 '+n+' 点':f>=0?STUDY[f][3]:p.lv<5?'待成长':'已分配'}</small></span>
        ${f<0?'':art('focus'+f,'studied')}`,'studyPick:'+id,'studyPet '+(d.id===id?'chosen':''));
    }).join('')}
    </div>
  </aside>`;
}
function studyOrbit(d,p,plan){
  const center=286,rad=193;
  const pos=(i,r=rad)=>{
    const a=i*Math.PI/3-Math.PI/2;
    return [center+Math.cos(a)*r,center+Math.sin(a)*r];
  };
  const polygon=r=>range(6).map(i=>pos(i,r).join(',')).join(' ');
  const nodes=STUDY.map(([name,k,v,skill,info,tint],i)=>{
    const [x,y]=pos(i),n=plan.points[i],on=plan.focus===i,active=d.point===i;
    const handle=`<div>${art('focus'+i)}</div><span>${skill}　${n} / 5</span>`;
    return btn(handle,'studyInspect:'+i,'studyGem '+(active?'selected ':'')+(on?'lit':''),
      `style="left:${x}px;top:${y}px;--tint:${tint}" title="${name} · ${info}"`);
  }).join('');
  const paths=STUDY.map((entry,i)=>{
    const tint=entry[5];
    const axis=`<path d="M ${pos(i,97)} L ${pos(i,166)}" stroke="${tint}" opacity=".75"/>`;
    const lights=range(5).map(j=>{
      const [x,y]=pos(i,109+j*11);
      return `<circle cx="${x}" cy="${y}" r="3.6" stroke="${tint}" fill="${plan.points[i]>j?tint:'#0f2347'}"/>`;
    }).join('');
    return axis+lights;
  }).join('');
  return `<div class="studyScene" style="background-image:url('${sceneURL('trainingSky')}')">
    <div class="studyWheel">
      <svg viewBox="0 0 572 572" fill="none" stroke="#9de5ff">
        <g opacity=".46"><circle cx="286" cy="286" r="190" stroke="#fff8b1" stroke-width="4"/>
        <circle cx="286" cy="286" r="201" stroke-width="1.8" stroke-dasharray="2 8"/>
        <circle cx="286" cy="286" r="211"/><polygon points="${polygon(192)}"/></g>
        <g class="studyRose">${range(12).map(i=>`<path transform="rotate(${30*i} 286 286)" d="M 244 206 Q 272 201 286 186 Q 300 201 328 206 L 286 202 Z" fill="#8edfff52" stroke="#aee7ff"/>`).join('')}</g>
        <circle cx="286" cy="286" r="85" stroke="#ffe8a1"/>
        <circle cx="286" cy="286" r="80" stroke="#80ffff" fill="#23439677"/>
        ${paths}</svg>
      ${nodes}${petIcon(d.id,'starPupil')}
    </div>
    <div class="studyName">${attribute(SPECIES[d.id].e)} <b>${pname(d.id,p.t)}</b> Lv.${p.lv}　${tag(SPECIES[d.id].role,'warm')}</div>
    <div class="studyEffect">${plan.focus<0?'单项分满 5 点，点亮一种专精':art('focus'+plan.focus)+' 当前专精　'+STUDY[plan.focus][3]}</div>
  </div>`;
}
function studyControls(d,p,plan){
  const id=d.id,j=d.point,stats=petStats(id),before=unit(id,{...p,study:null},0,0,{...S,tact:-1});
  const left=pointsLeft(p),ceiling=studyCeiling(p);
  const [name,key,delta,title,desc]=STUDY[j],on=plan.focus===j,n=plan.points[j];
  const rows=STUDY.map(([label,k,inc,skill],i)=>{
    const count=plan.points[i],suffix=i===4?'%':'';
    return `<div class="studyRow ${j===i?'selected':''}">
      ${btn(art('focus'+i)+'<b>'+label+'</b><small>'+before[k]+suffix+'</small> '+glyph('right',15)+' <strong>'+stats[k]+suffix+'</strong>','studyInspect:'+i,'studyCompare')}
      ${roundBtnMinus(i,count)}
      <span class="studyMarks">${range(5).map(k=>'<i class="'+(k<count?'fill':'')+'"></i>').join('')}</span>
      ${btn(glyph('plus',18),'studyGrow:'+i+':1','studyStep',disable(!left||count>=5)+' aria-label="提高'+label+'"')}
    </div>`;
  }).join('');
  const lock=p.lv<5?'升到 5 级领取第一点':p.lv===50?'已达等级上限':'下次获得　Lv.'+(ceiling+1)*5;
  return `<section class="studyCoach">
    <div class="between"><h3>可用星点　<b>${left}</b> / ${ceiling}</h3><small>${lock}</small></div>
    <div class="studyRows">${rows}</div>
    <div class="studyDetail">
      <div class="between"><b>${name}　${title}</b> <small>每点${studyValue(j,1)}</small>
        ${btn(on?glyph('check',16)+' 已启用':n<5?'还差 '+(5-n)+' 点':'启用专精','studyApply:'+j,'btn small '+(n<5?'muted':'gold'),disable(n<5||on))}</div>
      <p>${desc}</p>
    </div>
    <div class="studyButtons">
      ${btn(glyph('undo',18)+' 撤回','studyUndo','btn muted',disable(!d.undo[id]?.length))}
      ${btn('重置星点','studyClear','btn',disable(ceiling===left))}
      ${btn('推荐加点','studyAuto','btn gold',disable(!ceiling))}
    </div>
  </section>`;
}
function roundBtnMinus(i,n){
  return btn('<span>−</span>','studyGrow:'+i+':-1','studyStep minus',disable(!n)+' aria-label="减少'+STUDY[i][0]+'"');
}
Pages.study=d=>{
  if(!S.pets[d.id])d.id=S.followed;
  const p=S.pets[d.id],plan=p.study||studyEmpty();
  d.undo??={};
  if(!STUDY[d.point])d.point=plan.focus>=0?plan.focus:Math.max(0,suggestedStudy(d.id,{...p,lv:25}).focus);
  if(!d.positioned){
    d.positioned=true;current().after=()=>$('.studyPet.chosen')?.scrollIntoView({block:'center'});
  }
  return frame('星盘特训','focus3',studyMenu(d)+studyOrbit(d,p,plan)+studyControls(d,p,plan),
    {cls:'wide',side:powerTag(petStats(d.id).power)+'<small>免费调整　·　即时保存</small>'+btn(glyph('help')+' 特训说明','studyHelp','btn small muted')});
};
function trainPet(plan,j,undo=false){
  const d=current().data,{id}=d,p=S.pets[id];
  const next=validStudy(plan,p.lv),last=p.study||studyEmpty();
  d.point=j;
  if(last.focus===next.focus&&last.points.every((n,i)=>n===next.points[i])){refresh();return}
  if(!undo){
    const history=d.undo[id]??=[];
    history.push(last);if(history.length>35)history.shift();
  }
  p.study=next;
  if(next.focus!==last.focus&&next.focus>=0){
    Music.fx('level');commit('已启用专精 · '+STUDY[next.focus][3],true,'focus'+next.focus);
  }else commit();
}
Object.assign(ACT,{
  studyOpen(id){openPage('study',{id})},
  studyInspect(i){current().data.point=i;refresh()},
  studyPick(id){
    if(!S.pets[id])return;
    const d=current().data;d.id=id;d.point=null;
    if(stack.at(-2)?.name==='pets')stack.at(-2).data.id=id;
    refresh();
  },
  studyGrow(i,diff){
    const p=S.pets[current().data.id],prev=p.study||studyEmpty(),points=prev.points.slice();
    if(diff===1&&pointsLeft(p)<=0||![-1,1].includes(diff))return;
    points[i]+=diff;
    trainPet({points,focus:prev.focus},i);
  },
  studyAuto(){
    const {id}=current().data,p=S.pets[id],plan=suggestedStudy(id,p);
    trainPet(plan,plan.focus>=0?plan.focus:plan.points.findIndex(v=>v>0));
  },
  studyUndo(){
    const d=current().data,plan=d.undo[d.id]?.pop();if(plan)trainPet(plan,plan.focus>=0?plan.focus:d.point,true);
  },
  studyClear(){trainPet(studyEmpty(),current().data.point)},
  studyApply(i){
    const p=S.pets[current().data.id];
    if(p.study?.points[i]===5)trainPet({...p.study,focus:i},i);
  },
  studyHelp(){
    popup('点亮精灵的星盘',`<div class="postRules">
      <p>每只精灵从 5 级开始，每升 5 级获得 1 点，最多 10 点。点击加减号分配星点，可以随时重置。</p>
      <p>单项加满 5 点，解锁一种专精。点星盘上的宝石查看效果。两项加满时，选择其中一个启用。每场战斗最多触发一次。</p>
      <p>面板比较特训前后的属性，含刻印，不计战术。初始气势最多 100 点。推荐加点会考虑职业和晨星刻印。借用的队伍不带特训效果。</p>
    </div>${btn('明白了','dismiss','btn gold')}`);
  }
});

;
'use strict';
const tacticPrice=i=>({coin:S.training[i]*500});
const effectName=i=>TACTICS[i][1]+' +'+(TACTICS[i][4]+(S.training[i]-1)*TACTICS[i][5])+(i===5?'':'%');
const slotNum=i=>ORD.indexOf(i)+1;
function airLifeTag(id){
  if(!S.flight||!stack.some(p=>p.name==='flight'))return '';
  const life=remainingLife(S.flight,id);
  return `<span class="woundTag ${life?'':'out'}">${life?Math.ceil(life/100)+'%':'休整'}</span>`;
}
function gridMarkup(team,sel,action='slot',fixed=false,foe=false,passive=false){
  return `<div class="squadGrid ${foe?'foeGrid':''}">
  ${team.map((id,i)=>{
    const occupied=id!==null,p=fixed?null:S.pets[id],t=fixed===2?2:fixed?1:p?.t;
    const card=occupied?`${art(fixed||foe?ppic(id,t):wornKey(id,t),'slotArt')}<span class="slotTag">${attribute(SPECIES[id].e,'mini')}${pname(id,t)}</span>`:'<i class="slotPlus">＋</i>';
    const label=(Math.floor(i/3)+1)+'行'+(i%3+1)+'列'+(occupied?pname(id,t):'空位');
    return btn(`<span class="slotNum">${slotNum(i)}</span>${card}${!fixed&&action==='slot'&&occupied?formationRibbon(id,i):''}${occupied&&!fixed?airLifeTag(id):''}`,action+':'+i,
      `formationSlot ${occupied?'filled':'open'} ${occupied&&sel===id&&!foe?'active':''}`,
      `aria-label="${label}" data-cell="${i}" ${occupied&&!foe&&!passive?'data-drag="'+id+'"':''} ${foe||passive?'tabindex="-1"':''}`);
  }).join('')}</div>`;
}
function formationSummary(d){
  const chosen=d.sel!==null,member=chosen&&S.team.includes(d.sel),m=SPECIES[d.sel];
  return `<div class="selectedInfo">${chosen?`<div class="between"><div class="row">${attribute(m.e)}<b>${pname(d.sel,S.pets[d.sel].t)}</b>${tag(m.role,'warm')}</div>
    ${btn('培养','train:'+d.sel,'btn small muted')}</div>
    <p>${m.effect}</p>
    ${member?btn('下阵','remove:'+d.sel,'btn small',disable(allyIds().length<=1)):btn('快速上阵','quick:'+d.sel,'btn small gold',disable(allyIds().length>=5))}`:
    `<p>选中精灵后点击格子，可上阵或换位。也可以直接拖动精灵。</p><p>前排先行动，守卫适合在前，治愈适合在后。</p>`}</div>`;
}
Pages.formation=d=>{
  d.sel??=null;
  const units=party(),act=S.tact;
  const body=`<aside class="tactList">
    <div class="between"><b>战术选择</b>${roundBtn('help','tactHelp','战斗规则','dark')}</div>
    <div class="tactBtns">${TACTICS.map(([n,,req,pattern],i)=>{
      const lock=req>progress();
      return btn(`<span class="miniGrid">${range(9).map(k=>`<i class="${pattern.includes(k)?'in':''}"></i>`).join('')}</span>
      <span><b>${n}</b><small>${lock?'通关第 '+req+' 关':effectName(i)}</small></span>
      ${lock?glyph('lock',18):act===i?glyph('check',22):''}`,'tact:'+i,(i===act?'selected':'')+(lock?' locked':''),`title="${lock?'通关主线第 '+req+' 关':effectName(i)}"`);
    }).join('')}</div>
  </aside>
  <section class="formationCenter">
    <div class="tactHead"><b>${TACTICS[act][0]}　Lv.${S.training[act]}</b>${tag(effectName(act),'warm')}<span class="spacer"></span>
      ${S.training[act]===5?'<b>已满级</b>':btn(amounts(tacticPrice(act),true)+' 升级','trainTact','btn gold small',disable(!canPay(tacticPrice(act))))}
    </div>
    <div class="rowLabels"><span>后排</span><span>中排</span><span>前排 ${glyph('right',17)}</span></div>
    ${gridMarkup(S.team,d.sel)}
    <div class="formationActions">
      ${btn('阵容预设','presets','btn muted')}
      ${btn('一键布阵','autoTeam','btn')}
      ${btn('完成布阵','back','btn gold')}
    </div>
  </section>
  <aside class="formationSide">
    <div class="between"><h3>精灵选择</h3>${tag('已上阵 '+units.length+' / 5','good')}</div>
    <div class="tileGrid scroll" data-scroll>${petList().map(id=>petTile(id,'selectMember',id===d.sel,true)).join('')}
      ${btn(glyph('plus',32)+'<small>结契</small>','page:map','getExtra')}</div>
    ${formationSummary(d)}
  </aside>`;
  return frame('九宫布阵','formation',body,{cls:'wide formationPanel',side:captainOpener()+gateOpener()+duetOpener()+powerTag(rating(units))+'<b>先手值 '+speedOf(units)+'</b>'+budget('coin')});
};
function moveToSlot(id,slot){
  if(!deploy(id,slot))return toast('最多出战五只，选择一名队员进行替换。');
  countStat('place');current().data.sel=null;commit();Music.fx('guard');
}
function pickSlot(slot){
  const d=current().data,id=S.team[slot];
  if(d.sel===null){
    if(id===null)return toast('先从右侧选择一只精灵。');
    d.sel=id;refresh();return;
  }
  if(id===d.sel){d.sel=null;refresh();return}
  moveToSlot(d.sel,slot);
}
function presetBox(){
  const list=S.presets.map((p,i)=>{
    const body=p?`<div class="lineupIcons">${p.team.filter(id=>id!==null).map(id=>petIcon(id)).join('')}</div>`:'<div class="tip">空白预设</div>';
    const duo=p?.duo.length?art('duetStar','savedDuet',duetScore(...p.duo.map(id=>SPECIES[id].e)).name):'';
    const spirit=GATES[p?.gate?.bound];
    return `<div class="presetLine"><strong>队伍 ${i+1}</strong>${body}${p?.captain>=0?art('heartCrown','savedDuet',pname(p.captain,S.pets[p.captain].t)):''}${duo}${spirit?art(spirit.image,'savedDuet',spirit.name):''}<div class="spacer"></div>${btn(p?'更新':'保存','recordPreset:'+i,'btn muted small')}${btn('采用','usePreset:'+i,'btn small gold',disable(!p))}</div>`;
  }).join('');
  popup('阵容预设',`<p>记录战术、站位、队长、开场合技和召唤设置。等级和刻印随培养变化。</p>${list}`,'wider');
}
function autoTeam(){
  const sorted=owned().sort((a,b)=>petStats(b).power-petStats(a).power);
  const picks=['守卫','治愈','强攻'].map(r=>sorted.find(id=>SPECIES[id].role===r)).filter(id=>id!=null);
  const all=[...new Set([...picks,...sorted])].slice(0,5);
  S.team=range(9).map(i=>all[i]??null);setTactic(S.tact);
  current().data.sel=null;countStat('place');commit('已根据当前战术安排出战。');
}
Object.assign(ACT,{
  selectMember:id=>{const d=current().data;d.sel=d.sel===id?null:id;refresh()},
  slot:pickSlot,
  quick:id=>{const slot=TACTICS[S.tact][3].find(i=>S.team[i]===null);if(slot!=null)moveToSlot(id,slot)},
  remove:id=>{
    const slot=S.team.indexOf(id);if(slot===-1||allyIds().length===1)return;
    S.team[slot]=null;current().data.sel=null;commit('已让精灵休息。');
  },
  tact:i=>{
    const t=TACTICS[i];if(progress()<t[2])return toast('通过主线第 '+t[2]+' 关解锁。');
    setTactic(i);countStat('place');current().data.sel=null;commit('已套用'+t[0]+'，仍可自由换位。');
  },
  trainTact:()=>{
    if(S.training[S.tact]<5&&pay(tacticPrice(S.tact))){S.training[S.tact]++;Music.fx('level');commit('战术升级！')}
  },
  tactHelp:()=>popup('站位与先手',`<div class="helpText"><p>双方出战精灵的速度之和为先手值。先手值高的一方先行动，随后交替出手。</p><p>每回合按格子上的数字从小到大行动。普攻优先击中同一横行最靠前的敌人，无人时就近换行。</p><p>切换战术自动排好站位，之后可自由移动，战术加成会保留。普攻和受击各获得 25 气势，达到 100 时下一次行动释放绝技。</p></div>`),
  autoTeam,presets:presetBox,
  recordPreset:i=>{
    const confirm=()=>{S.presets[i]={team:[...S.team],tact:S.tact,duo:S.duo.slice(),gate:gatePreset(),captain:S.camp.captain};commit('队伍 '+(i+1)+' 已保存。');presetBox()};
    if(S.presets[i])ask('更新预设','<p>用当前阵容替换队伍 '+(i+1)+' 的记录？</p>',confirm,'更新');else confirm();
  },
  usePreset:i=>{
    const p=S.presets[i];if(!p)return;
    dismiss();S.team=[...p.team];S.tact=p.tact;S.duo=p.duo.slice();S.camp.captain=safeCaptain(p.captain,S.team);if(p.gate)Object.assign(S.gate,p.gate);current().data.sel=null;commit('已切换队伍。');
  }
});
// Both drag and click feed the same placement transition.
let dragInfo=null;
document.addEventListener('pointerdown',e=>{
  const b=e.target.closest('[data-drag]');
  if(!b||isModal()||inBattle()||e.button!==0)return;
  const start=point(e),id=Number(b.dataset.drag);
  dragInfo={start,id,pointer:e.pointerId,ghost:null,b,cell:null};
});
document.addEventListener('pointermove',e=>{
  const q=dragInfo;if(!q||e.pointerId!==q.pointer)return;
  const pt=point(e);
  if(!q.ghost&&Math.hypot(q.start.x-pt.x,q.start.y-pt.y)<11)return;
  if(!q.ghost){
    q.ghost=document.createElement('div');q.ghost.className='dragGhost';
    q.ghost.innerHTML=art(['sparEdit','fleet','ring','slate'].includes(current()?.name)?ppic(q.id,2):current()?.name==='puzzle'?ppic(q.id,1):wornKey(q.id,S.pets[q.id]?.t||0));el('game').append(q.ghost);q.b.classList.add('dragging');
  }
  q.ghost.style.cssText=`left:${pt.x}px;top:${pt.y}px`;
  q.cell?.classList.remove('dropHere');
  q.cell=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-cell]');
  if(q.cell?.closest('.foeGrid'))q.cell=null;
  q.cell?.classList.add('dropHere');
});
function endDrag(e){
  const q=dragInfo;if(!q||e.pointerId!==q.pointer)return;
  dragInfo=null;if(!q.ghost)return;
  if(e.pointerType==='touch'&&e.type==='pointerup')lastFormationDrop=performance.now();
  q.ghost.remove();q.b.classList.remove('dragging');q.cell?.classList.remove('dropHere');
  // Suppress the synthetic click caused by this drag. A new click on
  // another control (or a keyboard activation) is a separate action.
  const noClick=event=>{
    if(!event.detail||Math.hypot(event.clientX-e.clientX,event.clientY-e.clientY)>12)return;
    event.stopImmediatePropagation();event.preventDefault();
  };
  document.addEventListener('click',noClick,{once:true,capture:true});
  setTimeout(()=>document.removeEventListener('click',noClick,true),50);
  if(!q.cell||e.type==='pointercancel')return;
  const index=Number(q.cell.dataset.cell);
  if(current()?.name==='formation')moveToSlot(q.id,index);
  else if(current()?.name==='slate')moveSlate(q.id,index);
  else if(current()?.name==='puzzle')puzzleMove(q.id,index);
  else if(current()?.name==='ring')ringMove(q.id,index);
  else if(current()?.name==='sparEdit')sparMove(q.id,index);
  else if(current()?.name==='fleet')fleetMove(q.id,index);
}
document.addEventListener('pointerup',endDrag);
document.addEventListener('pointercancel',endDrag);

// Some touch browsers interpret dropping a piece as a fling, and suppress
// the next click. Accept a fresh, stationary tap on the same enabled button.
// The screens root survives a full grid redraw after a drag.
let lastFormationDrop=-Infinity,followingTap=null;
const gridRoot=el('screens');
gridRoot.addEventListener('touchstart',e=>{
  followingTap=null;
  if(e.touches.length!==1||performance.now()-lastFormationDrop>800||isModal()||inBattle())return;
  const button=e.target.closest('button[data-do]');if(!button||button.disabled)return;
  const p=e.touches[0];
  followingTap={button,x:p.clientX,y:p.clientY};
},{passive:true});
gridRoot.addEventListener('touchcancel',()=>{followingTap=null},{passive:true});
gridRoot.addEventListener('touchend',e=>{
  const tap=followingTap;followingTap=null;
  if(!tap||e.touches.length||!e.cancelable||isModal()||inBattle())return;
  const {button,x,y}=tap,p=e.changedTouches[0];
  if(!button.isConnected||button.disabled||Math.hypot(p.clientX-x,p.clientY-y)>10)return;
  if(!button.contains(document.elementFromPoint(p.clientX,p.clientY)))return;
  lastFormationDrop=-Infinity;
  e.preventDefault();button.click();
},{passive:false});

;
'use strict';
function openStory(i){
  if(i<0||i>=STORY.length)return;
  if(i>progress())return toast('先完成上一关「'+STORY[i-1].title+'」。');
  preview('story',i);
}
function preview(kind,i,a=0,mode='push'){
  if(!allowedBattle(kind,i))return toast('尚未开启此挑战。');
  openPage('preview',{kind,i,a},mode);
}
function mapTop(title,small,extra=''){
  return `<div class="mapTop">${roundBtn('back','back','返回','dark')}<span><b>${title}</b><small>${small}</small></span>${extra}</div>`;
}
Pages.map=()=>{
  return `<div class="fullMap ${S.night?'nocturneMap':''}">
    ${mapTop('云海舆图',(S.night?'星夜':'白昼')+'　已探索 '+openArea()+' / 5')}
    ${roundBtn('close','close','关闭','cross mapExit')}
    ${AREAS.map((a,i)=>{
      const [x,y]=a.pos,lock=i>openArea(),here=i===S.area,stim=!i?'冒险、商店与家园':'Lv.'+(i*5-4)+' – '+(i===5?26:i*5);
      return btn(`<span class="isleCaption">${lock?glyph('lock',20):here?glyph('pin',23):''}${a.name}${!lock?glyph('right',19):''}</span>
        <small>${lock?'通关 '+(i-1)+'-5 解锁':here?'当前地点':S.night?CONSTELLATIONS[i].name+(skyLit(i)?' · 已点亮':' · 待绘制'):stim}</small>
        ${!lock&&(i||S.night)?`<span class="islePets">${(S.night?nightPair(i):a.wild).map(id=>art(ppic(id,0))).join('')}</span>`:''}`,
        'travel:'+i,`island ${lock?'sealed':''} ${here?'here':''}`,at(x,y,`--off:${i*-.4}s`));
    }).join('')}
    <div class="mapNav">${btn(art('treasureMap')+' 回声迷宫','page:mazes','btn muted')}${btn(art('p77')+' 观星手册','starsBook','btn muted')}${btn(art('home')+' 我的家园','page:home','btn muted')}${btn(art('p54')+' 奇遇手札','taleBook','btn')}${btn(art('go')+' 主线冒险','adventure','btn gold')}</div>
    <div class="mapLegend">${tideReady()?btn(art('boat0')+' 镜潮航记','tide','btn gold glint'):art('orb')+' 在野外点击精灵，可挑战并结契'}</div>
  </div>`;
};
const CHAPTERS=['第一章','第二章','第三章','第四章','终章'];
const TRAIL=[[10,57],[29.5,39],[49,56],[68.5,42],[88,54]];
Pages.adventure=d=>{
  const index=progress();d.chapter??=Math.min(5,1+Math.floor(index/5));
  const a=AREAS[d.chapter],start=(d.chapter-1)*5;
  const n=STORY.slice(start,start+5),bits=total(S.stars.slice(start,start+5));
  const active=index>=start&&index<start+5?index:start+4;
  const st=STORY[active];
  const done=index>=start+5;
  const passed=progress()>=25;
  return `<section class="adventureBook" style="--place:url('${sceneURL(sceneArt(d.chapter))}')">
    <div class="journeyHead">${roundBtn('back','back','返回','dark')}
      <div><h1>${a.name}</h1><p>${CHAPTERS[d.chapter-1]}　·　${a.tag}</p></div>
      <div class="spacer"></div>
      ${passed?btn(art('boat0')+' 镜潮航记','tide','btn gold glint'):''}
      <div class="starGift">${glyph('star',27,'filled')} ${bits} / 15 ${btn(art('chest')+' 星级奖励','chapterGift:'+d.chapter,'btn small gold')}</div>
      ${roundBtn('close','close','关闭','dark')}
    </div>
    <div class="chapterButtons">${AREAS.slice(1).map((z,j)=>btn((j+1>openArea()?glyph('lock',16):'')+z.name,'chapter:'+(j+1),j===d.chapter-1?'current':'')).join('')}</div>
    ${btn(art('dex')+(done?'本章绘卷':!index?'启航序章':'星铃绘卷'),done?'folio:'+d.chapter:!index?'folio:0:begin':'gallery','chapterFolio')}
    <div class="trail">
      <svg class="road" viewBox="0 0 1000 600" preserveAspectRatio="none">
        <path d="M100 342 Q198 347 295 234 C360 183 397 342 490 336 S620 208 685 252 Q770 329 880 324" stroke="#85543293" fill="none" stroke-width="14" stroke-linecap="round"/>
        <path d="M100 342 Q198 347 295 234 C360 183 397 342 490 336 S620 208 685 252 Q770 329 880 324" stroke="#fff6ab" fill="none" stroke-width="6" stroke-dasharray="6 11" stroke-linecap="round"/>
      </svg>
      ${n.map((q,j)=>{
        const locked=q.index>index,focus=q.index===index,t=q.boss?2:artLevel(q.level);
        return btn(`<i class="platform"></i>${art(ppic(q.ids[0],t),'guideMonster')}
          ${locked?glyph('lock',42,'stepLock'):focus?'<i class="nowMark">当前挑战</i>':''}
          <span class="stepTitle"><em>${q.code}</em>${q.title}</span>
          ${locked?'':stars(S.stars[q.index])}
          ${q.boss?'<b class="bossSeal">首领</b>':''}`,'story:'+q.index,
          `step ${locked?'unopened':''} ${focus?'focus':''} ${q.boss?'bossStep':''}`,at(...TRAIL[j]));
      }).join('')}
    </div>
    <div class="chapterFoot">
      ${art(st.npc,'chapterNPC')}
      <section><h3>${done?(passed&&d.chapter===5?'云海重逢':'章节已完成'):'下一站　'+st.code+'　'+st.title}</h3>
        <p>${done?st.outro:st.intro}</p></section>
      <div class="actions">${btn(art('mapIcon')+' 探索此岛','travel:'+d.chapter,'btn muted')}${done&&d.chapter<5?
        btn('下一章'+glyph('right'),'chapter:'+(d.chapter+1),'btn gold big'):
        btn(done?'重温首领':'前往挑战','story:'+active,'btn gold big glint')}</div>
    </div>
  </section>`;
};
function chapterLoot(a){
  const bits=total(S.stars.slice(a*5-5,a*5));
  return [5,10,15].map((need,i)=>{
    const k=150+(a-1)*3+i,pack=[{fruit:5,orb:2},{drink:3,gem:15},{shard:10,gem:30,egg:1}][i];
    return {need,k,pack,ok:bits>=need,got:S.rewards.includes(k)};
  });
}
function showChapterLoot(a){
  popup(AREAS[a].name+' · 星级奖励',`<div class="tip">战斗胜利、全员存活、六回合内获胜各计一星。保留单场最高星数。</div>
    ${chapterLoot(a).map((o,i)=>`<div class="starLine"><b>${glyph('star',22,'filled')} ${o.need}</b>${amounts(o.pack)}${btn(o.got?'已领取':'领取','claimStars:'+a+':'+i,'btn small gold',disable(!o.ok||o.got))}</div>`).join('')}`);
}
function showTeam(team,isEnemy,enc){
  const names=Object.fromEntries(team.map(u=>[u.slot,u]));
  const ahead=speedOf(team);
  return `<div class="sideTeam ${isEnemy?'their':'ours'}">
    <div class="between"><strong>${isEnemy?'敌方队伍':esc(S.name)}</strong>${powerTag(rating(team))}</div>
    <div class="previewGrid">${range(9).map(n=>{
      const k=isEnemy?n+2-2*(n%3):n,u=names[k];
      if(!u)return '<i></i>';
      return btn(`${art(unitPic(u))}${attribute(u.e,'mini')}<b>Lv.${u.lv}</b>${u.boss?'<small>首领</small>':''}${!isEnemy&&enc.kind==='flight'?meter(u.hp,u.max,'airHp hp'):''}`,'inspectUnit:'+u.key,'unitCard',`title="${titleOf(u)} · 点击查看技能"`);
    }).join('')}</div>
    <div class="between"><span>${isEnemy?enc.boss?'守护者':'对手':TACTICS[S.tact][0]+'　Lv.'+S.training[S.tact]}</span><span>先手值　${ahead}</span></div>
  </div>`;
}
function castPreviewTitle(enc){
  const {kind,i}=enc;
  if(kind==='maze')return `<div class="guideSpeech">${art(unitPic(enc.enemies[0]),'captureArt')}<div><b>${titleOf(enc.enemies[0])}　·　守门人</b><p>${MAZES[i].quote}</p></div></div>`;
  if(kind==='flight')return `<div class="guideSpeech">${face('captain')}<div><b>风铃号　·　耐久 ${S.flight.hull} / 3</b>
    <p>本次远征的遗物已生效。休整中的伙伴不会出战。失败会损失一点船身耐久。</p></div></div>`;
  if(kind==='story'){
    const st=STORY[i];
    return `<div class="guideSpeech">${face(st.npc)}<div><b>${NPC[st.npc][0]}</b><p>${st.intro}</p></div></div>`;
  }
  if(kind==='wild'){
    const id=enc.i;
    return `<div class="guideSpeech">${art(ppic(id,0),'captureArt')}<div><b>${pname(id,0)} · ${SPECIES[id].role}</b>
     <p>${SPECIES[id].bio}</p></div></div>`;
  }
  if(kind==='legend')return `<div class="guideSpeech">${art(ppic(LEGENDS[i].id,2),'captureArt')}<div><b>${enc.first?'首次获胜，缔结传说契约':'契约已经达成'}</b><p>${SPECIES[LEGENDS[i].id].bio}</p></div></div>`;
  if(kind==='tale')return `<div class="guideSpeech">${art(ppic(18+i,0),'captureArt')}<div><b>${enc.first?'首胜结契 · 无需契约球':'已结契 · 友好切磋'}</b><p>${TALES[i].invite}</p></div></div>`;
  if(kind==='rival')return `<div class="guideSpeech">${face(RIVALS[i][1])}<div><b>${RIVALS[i][0]}</b><p>这场友谊赛由我来带队。来，让我看看你和精灵的默契吧！</p></div></div>`;
  return `<div class="guideSpeech">${art('tower','captureArt')}<div><b>挑战第 ${i+1} 层</b><p>每五层都有守护者镇守。击败它，能获得星纹蛋和额外星钻。</p></div></div>`;
}
Pages.preview=d=>{
  const flight=d.kind==='flight',enc=makeEncounter(d.kind,d.i,d.a),allies=flight?flightParty():party(),foes=enc.enemies,first=speedOf(allies)>=speedOf(foes);
  d.capture??=enc.capture;enc.capture=d.capture&&S.items.orb>0;
  d.enc=enc;
  const wild=d.kind==='wild',story=d.kind==='story',star=story&&S.stars[d.i];
  return frame(enc.title,enc.boss?'boss':wild?'orb':'formation',`<section class="challenge">
    <div class="scout" style="--zone:url('${sceneURL(enc.scene)}')">
      ${showTeam(allies,false,enc)}<div class="versus"><strong>VS</strong>
        <span>${first?'我方先手':'敌方先手'}</span>
        ${btn('属性克制','elements','affGuide')}
        ${btn('调整布阵','page:formation','btn gold')}
      </div>${showTeam(foes,true,enc)}
    </div>
    <div class="scoutInfo">
      ${castPreviewTitle(enc)}
      <div class="battleHint">${glyph('diamond',22,'filled')}<span>${enc.skillTip||(allies.length<5?'可在野外结契补充队伍，最多 5 只精灵上阵。':'点击阵中精灵查看技能。战斗时可点敌方精灵集火。')}</span></div>
      <div class="lootLabel">${enc.first?'首胜奖励':'胜利奖励'}${story?stars(star):''}</div>
      ${items(enc.gift,'mini')}
      ${wild?btn(`<i class="tick ${enc.capture?'checked':''}">${enc.capture?glyph('check',18):''}</i>${art('orb')}${S.items.orb?'胜利后结契　消耗 1 / 持有 '+S.items.orb:'缺少契约球，前往购买'}`,S.items.orb?'capture':'page:shop','catchTick'):''}
      <div class="spacer"></div>
      <div class="buttons">
        ${star===3?btn('扫 荡','sweepPick:'+d.i,'btn muted'):btn('精灵培养','page:pets','btn muted')}
        ${allies.length?btn(glyph('play',22,'filled')+' 开始战斗','fight','btn gold big glint'):btn('调整队伍','page:formation','btn gold big')}
      </div>
    </div></section>`,{cls:'wide',side:`<b>${enc.subtitle}　·　Lv.${enc.lv}</b>${budget('orb','fruit')}`});
};
function inspectUnit(key){
  const d=current().data;
  const u=[...(d.kind==='flight'?flightParty():party()),...d.enc.enemies].find(v=>v.key===key);if(!u)return;
  popup(titleOf(u),`<div class="inspectBox"><div>${art(unitPic(u))}<div class="center">${attribute(u.e)}Lv.${u.lv}　${SPECIES[u.id].role}</div></div>${statBlock(u)}</div>
    <div class="inspectMoves">${moves(u.id)}</div>`,'wider');
}
function affinityHelp(){
  popup('六系克制',`<div class="affWheel">
    ${[0,2,3,1,0].map(i=>attribute(i)).join(glyph('right',23))}
  </div><div class="affWheel">${attribute(4)} ${glyph('swap',32)} ${attribute(5)}</div>
    <p>箭头指向被克制的一方，克制时伤害提高 33%，逆向降低 20%。光和暗互相克制，双方伤害都提高 33%。</p>`);
}
Object.assign(ACT,{
  travel:a=>{
    if(a>openArea())return toast('先通过主线 '+(a-1)+'-5。');
    closeAll(false);scene(a,true);
  },
  chapter:a=>{
    if(a>openArea())return toast('完成上一章的首领挑战后解锁。');
    current().data.chapter=a;refresh(false);
  },
  story:openStory,
  adventure:()=>openPage('adventure'),
  chapterGift:showChapterLoot,
  claimStars:(a,i)=>{
    const c=chapterLoot(a)[i];if(!c.ok||c.got)return;
    S.rewards.push(c.k);addItems(c.pack);commit();awarded('星级奖励',c.pack);
  },
  inspectUnit,elements:affinityHelp,
  capture:()=>{const d=current().data;d.capture=!d.capture;refresh()},
  fight:()=>{
    const d=current().data;
    startBattle(d.enc,d.kind==='flight'?flightParty():party());
  },
  sweepPick:i=>{
    if(S.stars[i]!==3)return;
    const enc=makeEncounter('story',i);
    popup('快速扫荡',`<h3>${STORY[i].code}　${enc.title}</h3>
      <p>已获三星。每次扫荡给当前出战队伍增加经验，也可加速孵化。</p>
      ${items(enc.gift,'mini')}<div class="tip">每次每位出战伙伴 +${Math.round((70+enc.lv*20)*.85)} 经验</div>
      <div class="buttons">${[1,3,5].map(n=>btn('扫荡 '+n+' 次','sweep:'+i+':'+n,n===5?'btn gold':'btn muted')).join('')}</div>`);
  },
  sweep:(i,n=1)=>{
    if(S.stars[i]!==3||![1,3,5].includes(n))return;
    const loot={};let exp=0;
    const before=allyIds().map(id=>S.pets[id].lv);
    for(let j=0;j<n;j++){
      const reply=takeWin(makeEncounter('story',i),{win:true,losses:0,round:6});
      exp+=reply.exp;
      for(const [k,v] of Object.entries(reply.loot))loot[k]=(loot[k]||0)+v;
    }
    const lev=allyIds().map((id,j)=>S.pets[id].lv>before[j]?`<span>${petIcon(id)} Lv.${S.pets[id].lv}↑</span>`:'').join('');
    commit();awarded('扫荡完成　×'+n,loot,`<p>每位出战精灵获得 ${fmt(exp)} 点经验。</p>${lev?'<div class="levels">'+lev+'</div>':''}`);
  }
});

;
'use strict';
function trialTabs(index){
  return tabs(['试炼之塔','友谊竞技','破阵课堂','传说契约','穿云远征','同屏对战','星台巨兽','群星杯','星门契灵','三岛擂台'],index,'trialNav','trialTabs');
}
Pages.trials=d=>{
  d.floor??=Math.min(S.tower+1,TOWER_MAX);
  const floor=d.floor,passed=S.tower>=floor,boss=floor%5===0,enc=makeEncounter('tower',floor-1),chief=enc.enemies[0];
  if(!d.init){
    d.init=true;
    current().after=()=>el('floorList')?.querySelector('.current')?.scrollIntoView({block:'center'});
  }
  return frame('云端试炼','trophy',`<div class="trialWrap">
    ${trialTabs(0)}
    <div class="trialInside towerPage">
      <div id="floorList" class="floorList scroll" data-scroll>${range(TOWER_MAX).map(j=>{
        const i=TOWER_MAX-j;
        return btn(`<span>第 ${i} 层</span>${i%5===0?art('boss'):''}<i class="spacer"></i>${i<=S.tower?glyph('check',22):i===S.tower+1?'挑战中':glyph('lock',19)}`,'floor:'+i,(floor===i?'current':'')+(i>S.tower+1?' locked':''));
      }).join('')}</div>
      <div class="towerHero">${art(ppic(chief.id,chief.t))}<h2>第 ${floor} 层　${titleOf(chief)}</h2>
      <p>${boss?GUARD_NAMES[enc.guard]:'云端守卫'}　·　Lv.${enc.lv}</p></div>
      <div class="trialInfo">
        <b>当前进度　${S.tower} / ${TOWER_MAX} 层</b>${meter(S.tower,TOWER_MAX,'energy')}
        <div class="between"><h3>${passed?'重返试炼':'下一场战斗'}</h3>${tag('敌方战力 '+fmt(rating(enc.enemies)),'warm')}</div>
        <div class="lineupIcons">${enc.enemies.map(u=>art(ppic(u.id,u.t))).join('')}</div>
        <small>${enc.skillTip||'击败本层守卫即可挑战更高一层，每五层都有一位守护者。'}</small>
        <h3>${passed?'胜利奖励':'首通奖励'}</h3>${items(enc.gift,'mini')}
        <div class="spacer"></div>
        ${btn(passed?'再次挑战':'挑战本层','challenge:tower:'+(floor-1),'btn gold big glint')}
      </div>
    </div></div>`,{cls:'wide',side:powerTag(rating(party()))});
};
Pages.rivals=()=>frame('云端试炼','trophy',`<div class="trialWrap">${trialTabs(1)}
  <div class="trialInside rivalGrid">${RIVALS.map(([label,npc,ids],i)=>{
    const enc=makeEncounter('rival',i);
    return `<article class="rival"><div>${art(npc,'rivalNpc')}<div><h3>${label}</h3><b>Lv.${enc.lv}　战力 ${fmt(rating(enc.enemies))}</b>
      <div class="lineupIcons">${enc.enemies.map(u=>art(ppic(u.id,u.t))).join('')}</div></div></div>
      <div class="between">${enc.first?amount('gem',enc.gift.gem):tag('已战胜','good')}${btn('发起挑战','challenge:rival:'+i,'btn gold small')}</div></article>`;
  }).join('')}</div></div>`,{cls:'wide',side:'本地模拟队伍　·　已战胜 '+RIVALS.filter((_,i)=>S.rewards.includes(100+i)).length+'/6'});
Pages.legend=()=>frame('云端试炼','trophy',`<div class="trialWrap">${trialTabs(3)}
  <div class="trialInside legendList">${LEGENDS.map(({id,lv,min,area,tip},i)=>{
    const locked=progress()<min,owned=S.contracts.includes(id);
    return `<div class="legendCard" style="--bg:url('${sceneURL(AREAS[area].bg)}')">
      <div class="between">${tag('Lv.'+lv,'warm')}${tag(owned?'已结契':'传说精灵',owned?'good':'')}</div>
      ${art(ppic(id,2),'legendImg')}<div class="center">${attribute(SPECIES[id].e)}<h2>${pname(id,2)}</h2></div>
      <p>${tip}</p>
      ${btn(locked?glyph('lock',20)+' 通过主线 '+STORY[min-1].code:owned?'再次切磋':'挑战并结契',locked?'storyRoute:'+min:'challenge:legend:'+i,'btn '+(locked?'muted':'gold glint'))}
    </div>`;
  }).join('')}</div></div>`,{cls:'wide',side:'获胜后直接获得该精灵的初始形态　·　'+S.contracts.length+' / 3'});
Object.assign(ACT,{
  trialNav:i=>{const name=['trials','rivals','puzzles','legend','flight','spar','titans','cup','gates','ring'][i];if(current().name!==name)openPage(name,{},i===4||i===8||i===9?'push':'replace')},
  challenge:(kind,i)=>preview(kind,i),
  floor:i=>{if(i>S.tower+1)return toast('先通过前一层。');current().data.floor=i;refresh()},
  storyRoute:min=>openPage('adventure',{chapter:Math.min(Math.ceil(min/5),openArea())})
});

;
'use strict';
const cupBalance=()=>art('honor')+' 勋章商店　'+fmt(S.cup.medals);
const cupSide=()=>btn('比赛说明','cupRules','btn muted small')+btn(cupBalance(),'cupShop','btn gold small');
Pages.cup=()=>frame('群星杯','cup2',`<section class="trialWrap">${trialTabs(7)}
  <div class="trialInside cupBody">${S.cup.run?cupBracket():cupLobby()}</div>
</section>`,{cls:'wide',side:cupSide()});
function cupLobby(){
  return `<div class="cupTiers">${CUPS.map(({name,min,lv,medals,bonus,bg,motto},i)=>{
    const locked=progress()<min,n=S.cup.crowns[i];
    return `<article class="cupTier tier${i}" style="--arena:url('${sceneURL(bg)}')">
      <div class="cupPainting">
        <div class="between">${tag('Lv.'+lv[0]+' – '+lv[2])}${tag('冠军 × '+n,n?'warm':'')}</div>
        ${art('cup'+i,'cupArt')}
        <h2>${name}</h2><p>${motto}</p>
      </div>
      <div class="cupPrizes">
        <div>${art('honor')}<span>每胜一场<b>+${medals}</b></span><span>夺冠额外<b>+${bonus}</b></span></div>
        <small>${locked?'主线 '+STORY[min-1].code+' 通关后开放':'八队单淘汰　·　已赢下 '+S.cup.wins[i]+' 场比赛'}</small>
        ${btn(locked?glyph('lock',21)+' 前往主线':n?'再次报名':'报名参赛',locked?'storyRoute:'+min:'cupEnter:'+i,'btn big '+(locked?'muted':'gold glint'))}
      </div>
    </article>`;
  }).join('')}</div>`;
}
function cupBracket(){
  const run=S.cup.run,{rows,matches,champion,active}=cupTree(run),cup=CUPS[run.tier];
  let lines='',nodes='';
  for(const r of range(3)){
    const x=r*285,stride=54*(1<<r);
    for(const [i,k] of rows[r].entries()){
      const j=i>>1,y=(i+.5)*stride,cap=matches[r][j],ready=k!=null;
      const won=cap.winner===k&&ready,lost=cap.winner!=null&&!won;
      const cls=(k===-1?' self':'')+(lost?' out':'')+(won?' won':'')+(cap===active?' facing':'');
      if(r<2){
        const ny=(j+.5)*stride*2;
        lines+=`<path d="M${x+199} ${y} H${x+244} V${ny}${won||cap.winner==null?' H'+(x+288):''}" class="${won?'advanced':''}"/>`;
      }
      const label=ready?esc(cupLeader(k)):'等待晋级';
      nodes+=btn(ready?`${art(cupAvatar(k))}<b>${label}</b>${won?glyph('check',19):k===-1?'<i>我</i>':glyph('right',18)}`:'<span>'+label+'</span>',
        'cupScout:'+r+':'+j,'cupNode'+cls,`style="left:${x}px;top:${y-23}px" aria-label="${CUP_ROUNDS[r]} · ${label}" ${disable(!ready)}`);
    }
  }
  const next=active?.right,champ=champion===-1;
  const focus=active?next:champion;
  const title=active?'下一位对手':champ?'恭喜夺冠':'本届冠军';
  const act=active?btn('赛前准备','cupScout:'+run.wins+':0','btn gold big glint'):btn('返回报名处','cupEnd','btn gold big');
  return `<div class="cupTable">
    <div class="cupScore">
      <div class="between"><h2>${art('cup'+run.tier)}${cup.name} <small>第 ${S.cup.entries} 届</small></h2>
      <span class="tip">点击队长侦察阵容或观战　·　${run.wins} 胜</span></div>
      <div class="cupLabels">${CUP_ROUNDS.slice(0,3).map((name,i)=>`<b class="${active?.r===i?'playing':''}">${name}</b>`).join('')}</div>
      <div class="cupTree"><svg width="778" height="432" aria-hidden="true">${lines}</svg>${nodes}</div>
    </div>
    <div class="cupFocus" style="--arena:url('${sceneURL(active&&run.wins!==2?'arena':'cupFinal')}')">
      <div class="cupFace">
        <h3>${title}　·　${esc(cupLeader(focus))}</h3>
        ${art(champ?'cup'+run.tier:cupAvatar(focus))}
        <strong>${champ?cup.name+'冠军':CAPTAINS[focus][1]}</strong>
      </div>
      <div class="cupActions">
        ${active?`<p>「${CAPTAINS[next][5]}」</p>
        <div class="between">${powerTag(rating(cupUnits(next,run.tier,run.wins,1)))}${tag(CUP_ROUNDS[run.wins]+' · Lv.'+cup.lv[run.wins],'warm')}</div>
        <div class="buttons">${btn('退出本届','cupEnd','btn muted')}${act}</div>`:
        `<p>${champ?'烟花越过钟楼，整座小镇都在为你欢呼！':'比赛结束。可以在左侧观战本届其他场次。'}</p>
        <div class="center">${art('honor')} 本届勋章 × ${run.wins*cup.medals+(champ?cup.bonus:0)}</div>
        <div class="buttons">${act}</div>`}
      </div>
    </div>
  </div>`;
}
function cupLineup(id,units,side){
  const rival=id!==-1,tactics=rival?CAPTAINS[id][2]:S.tact;
  return `<article class="cupTeam ${side?'right':''}">
    <div class="cupCoach">${face(cupAvatar(id))}<div><h3>${esc(cupLeader(id))}</h3>
      <small>${TACTICS[tactics][0]}　·　速度 ${fmt(speedOf(units))}</small></div>
    </div>
    <div class="cupField">${range(9).map(n=>{
      const slot=side?Math.floor(n/3)*3+2-n%3:n,u=units.find(v=>v.slot===slot);
      return !u?'<i></i>':btn(`<small>${slotNum(slot)}</small>${art(unitPic(u))}${attribute(u.e,'mini')}`,'cupUnit:'+u.key,'cupSlot',`title="${titleOf(u)} · Lv.${u.lv}"`);
    }).join('')}</div>
    ${powerTag(rating(units))}
  </article>`;
}
function cupUnitInfo(u){
  return `<div class="cupPlaybook">${art(unitPic(u))}
  <div><h3>${titleOf(u)}　Lv.${u.lv}　${tag(SPECIES[u.id].role)} ${u.focusTrait>=0?tag(STUDY[u.focusTrait][3],'good'):''}</h3>
    <p>${tag(SPECIES[u.id].skill,'warm')} ${SPECIES[u.id].effect}</p></div></div>`;
}
let cupPreview=null;
function showCupScout(r,j){
  const run=S.cup.run;if(!run)return;
  const tree=cupTree(run),m=tree.matches[r]?.[j];
  if(!m)return;
  const cup=CUPS[run.tier],watch=m.left!==-1,live=tree.active===m;
  if(m.left==null||m.right==null||!watch&&!live||watch&&m.winner==null){
    const known=m.left==null?m.right:m.left===-1?m.right:m.left;
    if(known==null)return;
    const units=cupUnits(known,run.tier,r,0);
    popup(CUP_ROUNDS[r]+' · '+CAPTAINS[known][1],
      (m.winner!=null?'<p>本场胜者　'+esc(cupLeader(m.winner))+'</p>':'<p>对手尚未确定，先看看这支队伍。</p>')+
      cupLineup(known,units,0)+`<div id="cupBook">${cupUnitInfo(units[0])}</div>`,'',()=>{cupPreview=null});
    cupPreview=units;return;
  }
  const {enc,team}=cupMatch(run,m),units=[...team,...enc.enemies],first=speedOf(team)>=speedOf(enc.enemies);
  popup(cup.name+' · '+CUP_ROUNDS[r],`<div class="cupVs">
    ${cupLineup(m.left,team,0)}<div class="cupV"><strong>VS</strong>${tag(first?'← 先手':'先手 →','warm')}<small>点击精灵<br>查看绝技</small></div>
    ${cupLineup(m.right,enc.enemies,1)}
  </div>
  <div id="cupBook">${cupUnitInfo(enc.enemies[0])}</div>
  <div class="buttons">
    ${watch?btn('返回赛表','dismiss','btn muted'):btn(art('formation')+' 调整阵容','page:formation','btn muted')}
    ${btn(watch?'观 战':'开始比赛','cupFight:'+r+':'+j,'btn gold big glint')}
  </div>`,'cupPopup',()=>{cupPreview=null});
  cupPreview=units;
}
function finishCup(f,result){
  const {enc}=f,win=result.win,watch=enc.kind==='cupView',cup=CUPS[enc.i];
  const champion=win&&enc.r===2&&!watch,who=win?enc.left:enc.right;
  const n=watch?0:recordCup(enc,win);
  if(!watch)saveData();
  Music.fx(watch||win?'win':'fail');
  const label=watch?'观战结束':champion?'冠军诞生':win?'晋级成功':'止步'+CUP_ROUNDS[enc.r];
  const medal=watch?'本场为观战场次，无个人奖励':win?art('honor')+' 勋章 +'+n+(champion?'　含冠军奖励 +'+cup.bonus:''):'本届已获得的勋章全部保留';
  const quote=watch?CAPTAINS[who][5]:!win?'这次与奖杯擦肩而过。先研究一下获胜队伍的布阵，再来试一回吧。':
    champion?'你和伙伴们一同捧起了'+cup.name+'！去勋章商店，为伙伴们挑一套礼装吧。':
    '已经进入'+CUP_ROUNDS[enc.r+1]+'。下一场可以重新布阵，别忘了看看对方的绝技。';
  const host=el('result');host.hidden=false;
  host.innerHTML=`<div class="resultPanel ${watch||win?'victory':'defeat'}">
    <div class="resultCrest">${art(win||watch?'cup'+enc.i:'formation')}<h1>${label}</h1></div>
    <div class="resultCaption">${cup.name}　·　${CUP_ROUNDS[enc.r]}　·　${result.round} 回合　·　${esc(cupLeader(who))} 胜</div>
    <div class="resultStory"><div>${art(cupAvatar(who))}<b>胜方队长</b></div><p>${quote}</p></div>
    <div class="cupWinnings">${medal}</div>
    <div class="buttons">${btn('战况','bt:report','btn muted')}${btn('返回赛表','bt:return','btn gold big')}</div>
  </div>`;
}
function cupShop(id=0){
  if(!COSTUMES[id])return;
  const c=S.cup,active=c.worn.includes(id),got=c.owned.includes(id);
  popup('勋章商店',`<div class="cupShopBar">${COSTUMES.map(([name],i)=>btn(art('suit'+i+'0')+name,'cupShop:'+i,i===id?'chosen':'')).join('')}</div>
    <div class="cupCostume el${SPECIES[id].e}" style="--arena:url('${sceneURL('cupFinal')}')">
      ${range(3).map(t=>`<div>${art('suit'+id+t)}<b>${pname(id,t)}</b></div>`).join('')}
    </div>
    <p>${COSTUMES[id][1]}</p>
    <div class="tip">兑换后自动换装，覆盖三种形态。礼装只改变外观，图鉴保留原貌。</div>
    <div class="center cupShopPay">${art('honor')} 现有勋章 ${c.medals}　${got?tag(active?'穿戴中':'已兑换','good'):'　兑换需要 '+SUIT_PRICE+' 枚'}</div>
    <div class="buttons">${btn('前往群星杯','cupHome','btn muted')}
    ${btn(active?'换回原貌':got?'穿戴礼装':c.medals>=SUIT_PRICE?'兑换并穿戴':'勋章不足','cupWear:'+id,'btn gold big',disable(!S.pets[id]||!got&&c.medals<SUIT_PRICE))}</div>`,'suitPopup');
}
function wearSuit(id){
  const c=S.cup;
  if(!S.pets[id]||!COSTUMES[id])return;
  const wearing=c.worn.includes(id);
  if(!c.owned.includes(id)){
    if(c.medals<SUIT_PRICE)return;
    c.medals-=SUIT_PRICE;c.owned.push(id);
  }
  if(wearing)c.worn=c.worn.filter(x=>x!==id);else c.worn.push(id);
  commit();cupShop(id);Music.fx('level');
}
Object.assign(ACT,{
  cupRules(){
    popup('群星杯 · 比赛说明',`<div class="cupRules">
    <p>${art('cup0')}<span><b>八支队伍，三场连胜</b>报名免费，抽签决定七支本地对手。每轮双方恢复生命，可以换人、变阵。离开页面会保留赛程。</span></p>
    <p>${art('capt1')}<span><b>侦察与观战</b>点击队长，看看对手怎么站位。你可以亲自集火、释放铃音。观战时，双方自动出招，不影响存档。</span></p>
    <p>${art('honor')}<span><b>把勋章带回家</b>每次胜利就能得到勋章，冠军还有额外奖励。输掉一场便会出局，已得勋章保留。勋章可以换取初始三位伙伴的专属礼装。</span></p>
    </div>${btn('明白了','dismiss','btn gold')}`);
  },
  cupEnter(i){
    if(S.cup.run||!CUPS[i]||progress()<CUPS[i].min)return;
    S.cup.entries++;
    S.cup.run={tier:i,seed:Math.floor(Math.random()*4294967296),wins:0,out:false};
    commit('抽签完毕 · '+CUPS[i].name+'开赛',true,'cup'+i);Music.fx('bell');
  },
  cupScout:showCupScout,
  cupUnit(key){
    const u=cupPreview?.find(v=>v.key===key);
    if(u&&el('cupBook'))el('cupBook').innerHTML=cupUnitInfo(u);
  },
  cupFight(r,j){
    const run=S.cup.run;
    if(!run||current()?.name!=='cup'||!cupPreview)return;
    const tree=cupTree(run),m=tree.matches[r]?.[j];
    if(!m||m.left==null||m.right==null||(m.left===-1?m!==tree.active:m.winner==null))return;
    const {enc,team,seed}=cupMatch(run,m);
    startBattle(enc,team,seed);
  },
  cupShop,
  cupWear(id){
    if(!COSTUMES[id])return;
    if(S.cup.owned.includes(id))return wearSuit(id);
    if(S.cup.medals>=SUIT_PRICE)ask('兑换礼装','<p>花费 '+SUIT_PRICE+' 枚勋章兑换「'+COSTUMES[id][0]+'」并立即穿戴？</p>',()=>wearSuit(id),'兑 换');
  },
  cupHome(){dismiss();if(current()?.name!=='cup')openPage('cup')},
  cupEnd(){
    const r=S.cup.run;if(!r)return;
    const end=()=>{S.cup.run=null;commit()};
    if(cupComplete(r))end();
    else ask('退出本届比赛？','<p>已获得的勋章可以保留。本届赛表将关闭，再次报名会重新抽签。</p>',end,'确认退出','继续参赛');
  }
});

;
'use strict';
function courtMember(z,guest){
  const c=COURTS[z],k=guest?c.guest:c.guardian,n=courtShells(z),got=!!S.pets[k];
  const label=got?'查看伙伴':guest?n===3?'唤醒伙伴':'收集回音螺':'通关第 3 重';
  const target=got?'train:'+k:guest?'courtGuest:'+z:'mazeOpen:'+(z*3+2);
  return `<div class="courtPal">${art(ppic(k,0))}
    <div><h3>${pname(k)}　${attribute(SPECIES[k].e,'mini')}</h3>
      ${btn(label,target,'btn small '+(got?'aqua':guest&&n===3?'gold glint':'muted'),disable(!got&&(guest?n!==3:!mazeAvailable(z*3+2))))}
    </div></div>`;
}
Pages.mazes=d=>{
  if(!COURTS[d.z]){
    const resume=S.mazes.findIndex(r=>r.moves.length),next=MAZES.findIndex(m=>mazeAvailable(m.i)&&!S.mazes[m.i].best);
    d.z=Math.max(0,Math.floor((resume>=0?resume:next)/3));
  }
  const z=d.z,c=COURTS[z],locked=progress()<c.min,n=courtShells(z);
  const menu=tabs(COURTS.map((v,i)=>v.name+(progress()<v.min?' '+glyph('lock',19):'')),z,'court','courtTabs');
  return frame('回声迷宫','treasureMap',`<section class="courtView" style="--court:url('${sceneURL('echoYard'+z)}')">
    <div class="courtVista">${menu}
      <div class="courtName"><small>第 ${z+1} 座庭院</small><h2>${c.epithet}</h2></div>
      ${art(ppic(c.guardian,2),'gateKeeper')}
      <div class="courtFriends">${courtMember(z,0)}${courtMember(z,1)}</div>
    </div>
    <div class="courtPaths">
      <div class="between"><h2>${c.name}　${tag('主线 '+STORY[c.min-1].code+' 后开放','warm')}</h2>
        <span class="courtCount">${art('conch')} 回音螺 ${n} / 3</span></div>
      <p>${n===3?S.pets[c.guest]?'螺壳的声音留在了这里。随时欢迎你回来。':'三枚回音螺正在共鸣。点击左下方的「唤醒伙伴」吧！':'推动鸣石点亮所有铃座，再去挑战门后的守卫。带回三枚回音螺，还能唤醒隐藏的朋友。'}</p>
      ${MAZES.slice(3*z,3*z+3).map(m=>{
        const i=m.i,r=S.mazes[i],ok=mazeAvailable(i),e=mazeEncounter(i).enemies[0];
        const todo=locked?'前往主线':!ok?'前一重未通':r.moves?'继续':r.best?'重游':'进入';
        return `<article class="courtLevel ${!ok?'sealed':''}">
          ${art(unitPic(e),'doorFace')}
          <div><h3>${i%3+1}　${m.title}　${tag('Lv.'+m.lv)}</h3><small>${r.best?'最少推动 '+r.best+' 次　·　':'巧推目标 '+m.par+' 次　·　'}${r.shell?'已获回音螺':r.moves?'在途中':'待寻宝'}</small>
            <div class="levelStars">${stars(mazeScore(i))}</div></div>
          ${btn(todo,locked?'storyRoute:'+c.min:'mazeOpen:'+i,'btn '+(r.best?'muted':ok?'gold':'muted'),disable(!locked&&!ok))}
        </article>`;
      }).join('')}
      <div class="tip">每关可得三颗星。战胜守卫、带回回音螺和达成巧推目标各计一星，可分次完成。</div>
    </div>
  </section>`,{cls:'wide',side:`<span>${mazeCount('best')} / 9 重　·　回音螺 ${mazeCount('shell')} / 9　·　巧推 ${mazePerfect()} / 9</span>`+btn('玩法说明','mazeHelp','btn small muted')});
};
function mazeTile(m,b,k){
  const c=m.tiles[k],wall=c==='#',level=m.z;
  const pattern=Math.abs((k%11)*13+Math.floor(k/11)*7+m.i*3+Math.floor(k/3))%5;
  const content=wall?art('hedge'+(pattern<2?level:3+level*3+pattern-2),'hedge'):c==='G'?art('chimeGate','mazePortal'):
    c==='O'?art('melodyPad','mazePad'):c==='C'?art('conch','mazePearl'):'';
  const label=wall?'墙壁':c==='C'?'回音螺':c==='G'?'回声门':c==='O'?'铃座':'石阶';
  return btn(content,'mazeWalkTo:'+k,'mazeTile '+(wall?'hedged':'path')+(c==='C'?' shellCell':c==='G'?' portalCell':c==='O'?' padCell':''),
    `aria-label="${label} · ${Math.floor(k/MAZE_W)+1}行${k%MAZE_W+1}列" data-index="${k}" ${wall?'disabled':'tabindex="-1"'}`);
}
const mazePosition=k=>`left:${100*(k%MAZE_W+.5)/MAZE_W}%;top:${100*(Math.floor(k/MAZE_W)+.5)/MAZE_H}%`;
const mazeLayer=(k,image,cls,id)=>`<span id="${id}" class="mazeSprite ${cls}" style="${mazePosition(k)}">${image}</span>`;
Pages.maze=d=>{
  const m=MAZES[d.i],r=S.mazes[d.i],b=readMaze(m,r),c=COURTS[m.z];
  d.b=b;d.timer=null;d.demo='';d.walk='';d.dir=1;
  onPageLeave=()=>stopMazeWalk(d);
  current().after=()=>mazePaint(d);
  return `<div class="mazeStage mazeStyle${m.z}" style="--court:url('${sceneURL('echoYard'+m.z)}')">
    <div class="mazeShell">
      <header class="mazeHead">${roundBtn('back','back','返回庭院','dark')}
        ${art('treasureMap')}<h1>${c.name}<i>${m.i%3+1}</i>${m.title}</h1>
        <span class="spacer"></span><span>${tag('守卫 Lv.'+m.lv,'warm')} 巧推目标 ≤ ${m.par} 次</span>
        ${btn('玩法说明','mazeHelp','btn muted small')}${btn('保存并离开','back','btn small gold')}
      </header>
      <div class="mazeBody">
        <section class="mazeSlate">
          <div class="mazeBoard" id="mazeBoard" aria-label="庭院迷宫">
            ${range(MAZE_W*MAZE_H).map(k=>mazeTile(m,b,k)).join('')}
            ${b.boxes.map((k,i)=>mazeLayer(k,art('melodyStone')+art('melodyOn'),'mazeBlock','mazeBlock'+i)).join('')}
            ${mazeLayer(b.at,art(lookKey())+art(lookKey(S.look,1))+art(lookKey(S.look,2)),'mazeMe','mazeMe')}
          </div>
        </section>
        <aside class="mazeControls">
          <div class="mazeState" id="mazeState"></div>
          <div class="mazeTip" id="mazeTip" role="status"></div>
          <div class="mazeDirections">${MAZE_ARROWS.map((arrow,i)=>btn(arrow,'mazeStep:'+i,'mazeD'+i,`aria-label="向${'上右下左'[i]}移动"`)).join('')}
            ${art('bell')}</div>
          <div class="mazeAid">${btn(glyph('undo',19)+' 撤一步','mazeUndo','btn muted')+btn('从头来','mazeReset','btn muted')}</div>
          <div id="mazeAdvice"></div>
        </aside>
      </div>
      <footer><span>点击空地走过去　 ·　 贴近鸣石再点击推动</span><span>方向键 / WASD 移动　　 Z 撤回　　 H 提示</span></footer>
    </div></div>`;
};
function mazeHelp(){
  if(current()?.name==='maze')stopMazeWalk(current().data);
  popup('回声迷宫 · 玩法说明',`<div class="cupRules mazeRules">
    <p>${art('melodyStone')}<span><b>把鸣石推到铃座</b>点击地面自动走过去。站在鸣石旁，点击它或向它走一步，就能向前推一格。每次只能推一块，不能拉。滚进死角时可以撤回。</span></p>
    <p>${art('conch')}<span><b>找到回音螺</b>经过粉色螺壳拾取它。每座庭院带回三枚不同的回音螺，就能唤醒一位隐藏伙伴。</span></p>
    <p>${art('chimeGate')}<span><b>点亮回声门</b>让全部鸣石同时落在铃座上，走到门口并战胜守卫。只有推石才计入巧推次数。提示和示范不影响奖励，退出后可以继续。</span></p>
  </div>${btn('明白了','dismiss','btn gold big')}`);
}
function mazePaint(d,msg=''){
  const m=MAZES[d.i],b=d.b,ready=mazeReady(m,b),arrived=b.at===m.gate,limit=m.par;
  const board=el('mazeBoard');if(!board)return;
  board.classList.toggle('ready',ready);board.classList.toggle('picked',b.shell);
  const place=(n,k)=>{
    n.style.left=100*(k%MAZE_W+.5)/MAZE_W+'%';n.style.top=100*(Math.floor(k/MAZE_W)+.5)/MAZE_H+'%';
    n.style.zIndex=10+Math.floor(k/MAZE_W);
  };
  const me=el('mazeMe');place(me,b.at);me.style.setProperty('--dir',d.dir);
  b.boxes.forEach((k,i)=>{
    const n=el('mazeBlock'+i);place(n,k);n.classList.toggle('lit',m.pad.includes(k));
  });
  $$('.mazeTile',board).forEach((tile,k)=>{
    tile.classList.remove('suggested','trail','around');delete tile.dataset.arrow;
    if(m.neighbors[b.at].includes(k)&&tile.classList.contains('path'))tile.classList.add('around');
    if(b.boxes.includes(k))tile.setAttribute('aria-label','鸣石');
    else if(tile.getAttribute('aria-label')==='鸣石')tile.setAttribute('aria-label',m.pad.includes(k)?'铃座':'石阶');
  });
  if(d.demo){
    let pos=b.at;
    for(const [idx,s] of Array.from(d.demo).entries()){
      const k=m.neighbors[pos][Number(s)],n=board.children[k];
      n.classList.add(idx===0?'suggested':'trail');if(!n.dataset.arrow)n.dataset.arrow=MAZE_ARROWS[s];pos=k;
    }
  }
  const lit=mazeLit(m,b);
  el('mazeState').innerHTML=`<div>${art('melodyOn')}<b>铃座</b><strong>${lit} / ${m.pad.length}</strong></div>
    <div>${art('melodyStone')}<b>推动</b><strong class="${b.pushes>limit?'over':''}">${b.pushes} 次</strong></div>
    <div>${art('conch')}<b>回音螺</b><strong>${S.mazes[m.i].shell?'已带回':b.shell?'已拾取':'待拾取'}</strong></div>`;
  const dead=b.boxes.some(k=>!m.live.has(k));
  el('mazeTip').textContent=msg||(arrived?'门已经打开。准备好了就挑战守卫吧！':
    ready?'所有铃座都亮了！点击回声门，走到门口。':dead?'鸣石进入了死角。试试撤回上一次推动。':
    b.pushes?'让每个蓝色铃座上都放一块鸣石。':'走到鸣石旁，再向前推一步。蓝色圆盘就是铃座。');
  $('[data-do="mazeUndo"]').disabled=!S.mazes[m.i].moves;
  $('[data-do="mazeReset"]').disabled=!S.mazes[m.i].moves;
  el('mazeAdvice').innerHTML=arrived?btn('挑战守卫','mazeDuel','btn gold big glint'):
    d.demo?btn('示范这一步','mazeDemo','btn aqua big glint'):dead?btn('撤回上次推动','mazeUndo:push','btn gold big'):btn('提示下一步','mazeHint','btn gold big');
}
function stopMazeWalk(d){
  clearTimeout(d.timer);clearTimeout(d.hop);
  d.timer=null;d.walk='';
  el('mazeMe')?.classList.remove('walk');
}
function advanceMaze(d,dir,tour=false){
  if(current()?.data!==d||current().name!=='maze'||isModal()||inBattle())return;
  const m=MAZES[d.i],r=S.mazes[d.i],b=d.b,v=moveMaze(m,b,dir);
  if(!v||r.moves.length>=4096){
    stopMazeWalk(d);
    const near=m.neighbors[b.at][dir];
    return mazePaint(d,r.moves.length>=4096?'已走满 4096 步，请从头再来。':near===m.gate?'还差几座铃座，请把鸣石推上去。':b.boxes.includes(near)?'这里推不动。试着绕到另一侧。':'这里被挡住了。');
  }
  if(dir===1||dir===3)d.dir=dir===3?-1:1;
  d.b=v;r.moves+=dir;d.demo='';
  saveData();
  if(v.shell&&!b.shell)Music.fx('coin');
  else if(!mazeReady(m,b)&&mazeReady(m,v))Music.fx('bell');
  else if(v.pushes!==b.pushes)Music.fx(mazeLit(m,v)>mazeLit(m,b)?'heal':'guard');
  const me=el('mazeMe');
  if(!S.settings.reduced){
    me.classList.add('walk');clearTimeout(d.hop);d.hop=setTimeout(()=>me.classList.remove('walk'),142);
  }
  mazePaint(d,v.shell&&!b.shell?'拾到了回音螺！打赢守卫，就能把它带回庭院。':'');
  if(tour&&d.walk){
    d.timer=setTimeout(()=>tickMazeWalk(d),S.settings.reduced?48:114);
  }else d.timer=null;
}
function tickMazeWalk(d){
  if(!d.walk||current()?.data!==d||isModal()||document.hidden){stopMazeWalk(d);return}
  const dir=Number(d.walk[0]);d.walk=d.walk.slice(1);
  advanceMaze(d,dir,true);
}
function runMazeWalk(d,path){
  stopMazeWalk(d);if(!path)return;
  d.walk=path;tickMazeWalk(d);
}
function mazeTarget(k){
  const d=current().data,m=MAZES[d.i],b=d.b;
  stopMazeWalk(d);
  if(k===b.at)return k===m.gate?ACT.mazeDuel():null;
  if(b.boxes.includes(k)){
    const dir=m.neighbors[b.at].indexOf(k);
    if(dir!==-1)return advanceMaze(d,dir);
    const paths=mazeWalk(m,b).routes;
    const spots=m.neighbors[k].filter(n=>n>=0&&paths[n]!=null);
    const stand=spots.sort((a,b)=>paths[a].length-paths[b].length)[0];
    if(stand!=null)return runMazeWalk(d,paths[stand]);
    return mazePaint(d,'请先绕到鸣石旁边。');
  }
  if(k===m.gate&&!mazeReady(m,b))return mazePaint(d,'要把所有鸣石都推到铃座上，才能打开回声门。');
  const path=mazeWalk(m,b).routes[k];
  if(path==null)return mazePaint(d,'路被挡住了。试着推开鸣石。');
  runMazeWalk(d,path);
}
function helpMazeStep(){
  const d=current().data,m=MAZES[d.i],b=d.b;
  stopMazeWalk(d);
  if(b.at===m.gate)return ACT.mazeDuel();
  const plan=solveMaze(m,b);
  if(!plan){
    const alt=solveMaze(m,b,false);
    if(alt){
      d.demo=mazeFirstMove(m,b,alt.path);
      return mazePaint(d,'本轮无法同时拾到回音螺。可先通关，或撤回几步再找它。');
    }
    d.demo='';mazePaint(d,'这里已经走不通了。试着撤回推动，或从头再来。');
    el('mazeAdvice').innerHTML=btn('撤回上次推动','mazeUndo:push','btn gold big');
    return;
  }
  d.demo=mazeFirstMove(m,b,plan.path);
  const hint=d.demo.length>1?'沿箭头走到下一处。':'向'+('上右下左'[d.demo[0]])+'走一步。';
  mazePaint(d,hint+(plan.pushes?'距离开门还需推 '+plan.pushes+' 次。':b.shell?'往回声门出发！':'别忘了捡回音螺。'));
}
function mazeFirstMove(m,b,path){
  let segment='';
  for(const c of path){
    const v=moveMaze(m,b,Number(c));if(!v)break;
    segment+=c;
    if(v.pushes!==b.pushes||v.shell!==b.shell)break;
    b=v;
  }
  return segment;
}
function undoMaze(kind){
  const d=current().data,m=MAZES[d.i],r=S.mazes[d.i];stopMazeWalk(d);
  if(!r.moves)return;
  const was=d.b.pushes;
  do{
    r.moves=r.moves.slice(0,-1);d.b=readMaze(m,r);
  }while(kind==='push'&&r.moves.length&&d.b.pushes===was);
  d.demo='';saveData();mazePaint(d);Music.fx('close');
}
function mazeKeys(e){
  if(e.ctrlKey||e.altKey||e.metaKey||e.target.matches('input,textarea,select'))return false;
  const command=({ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3,w:0,d:1,s:2,a:3,W:0,D:1,S:2,A:3})[e.key];
  if(command!=null){
    e.preventDefault();Music.init();ACT.mazeStep(command);return true;
  }
  if(e.key==='h'||e.key==='H'){e.preventDefault();if(!e.repeat)helpMazeStep();return true}
  if(e.key==='z'||e.key==='Z'){e.preventDefault();undoMaze();return true}
  return false;
}
function exitMazeBattle(enc){
  const m=MAZES[enc.i],r=enc.mazeResult;
  if(current()?.name==='preview')stack.pop();
  if(current()?.name==='maze')stack.pop();
  const hub=current()?.name==='mazes';
  if(hub)current().data.z=m.z;
  leaveBattle();if(!hub)openPage('mazes',{z:m.z});
  const wake=courtShells(m.z)===3&&!S.pets[COURTS[m.z].guest];
  popup(m.title+' · 庭院结算',`<div class="courtReport">
    ${art(r.caught?ppic(r.caught.id,0):r.found?'conch':'chimeGate')}
    <div>${stars(r.score)}
      <p>本次推动 ${r.pushes} 次　·　巧推目标 ${m.par} 次</p>
      <p>${r.found?'带回一枚新的回音螺！':S.mazes[m.i].shell?'已经带回本关的回音螺。':'重游本关还可以带回回音螺。'}</p>
    </div></div>
    <p>${r.caught?'守门精灵「'+pname(r.caught.id)+'」与你结契了！':m.i%3<2?'沿着回声，再往下一重庭院看看。':'谢谢你再次回来听钟。'}</p>
    <div class="buttons">${btn('返回庭院','dismiss','btn muted')}
      ${wake?btn('唤醒伙伴','courtGuest:'+m.z,'btn gold big glint'):m.i%3<2?btn('下一重','mazeOpen:'+(m.i+1),'btn gold big'):r.caught?btn('查看伙伴','train:'+r.caught.id,'btn gold big'):''}</div>`);
}
Object.assign(ACT,{
  court(z){
    if(!COURTS[z])return;
    if(current()?.name==='mazes'){current().data.z=z;refresh()}else openPage('mazes',{z});
  },
  courtGuest(z){
    const c=COURTS[z];
    if(!c||S.pets[c.guest]||courtShells(z)<3)return;
    const msg=gainPet(c.guest,MAZES[z*3+2].lv);
    message(pname(c.guest)+'听见了回音螺的呼唤，'+msg+'。');commit();
    revealPet(c.guest,0,'回声里的朋友',c.ending);
  },
  mazeOpen(i){
    if(!mazeAvailable(i))return;
    openPage('maze',{i});
  },
  mazeHelp,mazeHint:helpMazeStep,mazeUndo:undoMaze,mazeWalkTo:mazeTarget,
  mazeStep(dir){const d=current().data;stopMazeWalk(d);advanceMaze(d,dir)},
  mazeDemo(){const d=current().data;runMazeWalk(d,d.demo)},
  mazeReset(){
    const d=current().data;stopMazeWalk(d);
    ask('重新布置鸣石？','<p>本次移动和未带回的回音螺会复位，历次通关记录和已经带回的回音螺会保留。</p>',()=>{
      S.mazes[d.i].moves='';commit('鸣石已复位');
    },'重新开始');
  },
  mazeDuel(){
    const d=current().data;stopMazeWalk(d);
    if(mazeAtGate(d.i))preview('maze',d.i);
  }
});

;
'use strict';
Pages.titans=d=>{
  d.i??=Math.max(0,TITANS.findIndex((b,i)=>progress()>=b.min&&!S.titans[i]));
  const i=d.i,b=TITANS[i],e=titanEncounter(i),locked=!allowedBattle('titan',i);
  return frame('云端试炼','trophy',`<div class="trialWrap">
    ${trialTabs(6)}
    <div class="trialInside starDeck" style="--hall:url('${sceneURL('observatory')}')">
      <aside class="starSwitch">
        <h3>${art('relic11')} 云海观星台</h3>
        ${TITANS.map((c,j)=>btn(art('titan'+j)+`<span><b>${c.name}</b><small>${progress()<c.min?'通过 '+STORY[c.min-1].code+' 开放':S.titans[j]?'最佳 '+S.titans[j]+' 回合':'建议 Lv.'+c.lv}</small></span>`+
          (progress()<c.min?glyph('lock',19):S.titans[j]?glyph('check',20):''),'titanPick:'+j,j===i?'on':'')).join('')}
        <span class="spacer"></span>
        ${btn(glyph('help',20)+' 迎战须知','titanHelp','btn muted')}
      </aside>
      <div class="beastFront">
        <h3>✦　${b.epithet}　✦</h3>
        <h1>${attribute(b.e)}${b.name}</h1>
        ${art('titan'+i,'beastArt')}
        <p>${b.story}</p>
      </div>
      <article class="beastCard">
        <div class="between"><h2>巨兽讨伐</h2>${tag('限 8 回合','warm')}</div>
        <div class="between"><b>Lv.${b.lv}　${glyph('heart',18)} ${fmt(b.hp)}</b>${tag(S.titans[i]?'最佳 '+S.titans[i]+' 回合':'未击败',S.titans[i]?'good':'')}</div>
        <div class="beastIntel"><h3>${art('rune'+b.e)}${b.skill}</h3><p>${b.tip}</p></div>
        <h3>${e.first?'首次击败':'挑战奖励'}</h3>
        ${items(e.gift,'mini')}<div class="spacer"></div>
        <div class="between"><h3>上阵伙伴</h3>${powerTag(rating(party()))}</div>
        <div class="activeSquad">${party().map(u=>petIcon(u.id)).join('')}</div>
        <div class="buttons">${btn('布阵','page:formation','btn')}
          ${btn(locked?'前往主线':'开始挑战',locked?'storyRoute:'+b.min:'titanFight:'+i,'btn gold big glint')}</div>
      </article>
    </div></div>`,{cls:'wide',side:`击败全部巨兽可获称号「星台守望者」　${S.titans.filter(Boolean).length} / 3`});
};
function titanDetails(u){
  const b=TITANS[u.giantId];
  return `<div class="inspectBox"><div>${art(unitPic(u))}<h3>${b.name}　Lv.${u.lv}</h3></div>
    <div class="grow"><h3>生命 ${fmt(u.hp)} / ${fmt(u.max)}</h3>${statBlock(u)}</div></div>
    <div class="inspectMoves">
      <div class="skillCard"><h4>${tag('普攻')}${b.normal}</h4><p>攻击最前一列生命上限最高的目标，蓄积 75 气势。觉醒后波及整列。</p></div>
      <div class="skillCard"><h4>${tag('绝技','warm')}${b.skill}</h4><p>${b.tip}</p></div></div>
    <div class="tip">${u.awakened?'已觉醒，攻击提升 23%':'半血后于下一回合开始时觉醒'}　·　偶数回合绝技威力为 ${50+u.mp/2}%</div>`;
}
function showOmen(f,ev){
  const u=f.duel.get(14);
  const tip=el('btTip'),pad=el('omenBox');
  el('roundText').textContent='第 '+f.duel.round+' / 8 回合';
  el('teamCount1').textContent=u.awakened?'已觉醒':'巨兽先手';
  if(ev.omen&&ev.type==='round'){
    const {pattern,pressure,awakened}=ev.omen,[name,warn]=OMENS[pattern];
    if(f.source){
      tip.textContent='巨兽预警　·　'+name+'　威力 '+pressure+'%';
      return;
    }
    f.needDecision=true;
    pad.innerHTML=`<div class="omenTitle">${art('bell')}<b>${awakened?'觉醒 · ':''}${name}</b><span>威力 ${pressure}%</span>
      <small>已暂停　·　请选择应对</small></div>
      <p>${warn}</p>
      <div class="omenChoices">${ANSWERS.map(([label,detail,icon],i)=>btn(art(icon)+`<span><b>${label}</b><small>${detail}</small></span>`,'ward:'+i,'reply'+i)).join('')}</div>
      <small>正确应对会让巨兽本回合受到的直接伤害提高 30%　·　跳过时自动坚守</small>`;
    tip.textContent='';pad.hidden=false;
    Music.fx('bell');
  }else if(ev.type==='round'){
    tip.textContent=u.awakened?'巨兽觉醒！攻击提升 23%　·　普攻波及最前一列':'偶数回合留意巨兽预警　·　点击巨兽查看情报';
  }else if(ev.reply!=null){
    tip.textContent=(ev.automatic?'自动应对':'本次应对')+'　·　'+ANSWERS[ev.reply][0]+(u.exposed?'　·　破绽！伤害 +30%':'');
  }else tip.textContent='';
}
function titanOutcome(f,win){
  if(!win)return f.enc.skillTip;
  const last=f.tape.filter(r=>r.event.reply!=null).map(r=>ANSWERS[r.event.reply][0]);
  const earned=f.enc.first&&S.titans.every(Boolean);
  return (earned?'获得称号「星台守望者」！':'星台纪录　'+S.titans[f.enc.i]+' 回合。')+
    (last.length?'本次应对顺序为'+last.join('、')+'。':'巨兽尚未释放绝技，挑战就已结束。');
}
Object.assign(ACT,{
  titanPick:i=>{if(TITANS[i]){current().data.i=i;refresh()}},
  titanFight:i=>{if(allowedBattle('titan',i))startBattle(titanEncounter(i))},
  titanHelp:()=>popup('星台巨兽',`<div class="omenGuide">
    <p>巨兽先手，须在 8 回合内获胜。普攻优先命中最前一列生命上限最高的精灵，留一名守卫在前排可以保护队友。</p>
    <p>偶数回合，巨兽会发动全队攻击。削减它的气势可以降低本次绝技威力，最低为 50%。生命降至一半后，它会在下一轮觉醒，攻击提高 23%，普攻波及最前一列。</p>
    ${ANSWERS.map(([label,note,ico])=>`<div>${art(ico)}<b>${label}</b>${note}</div>`).join('')}
    <p>巨浪用坚守，回复用截断，倒转用齐鸣。应对恰当会让巨兽露出破绽，本回合承受的直接伤害提高 30%。应对不消耗铃音，跳过时自动坚守。</p>
  </div><div class="buttons">${btn('知道了','dismiss','btn gold')}</div>`),
  ward:i=>{
    if(!F?.needDecision||F.paused||F.source||F.finished||!ANSWERS[i])return;
    F.duel.reply=i;F.needDecision=false;F.at=0;
    el('omenBox').hidden=true;
    el('btTip').textContent='本轮应对　·　'+ANSWERS[i][0];
    paintStrategy(F);
    Music.fx('guard');
  }
});

;
'use strict';
// A journey only stores the choices, hull, relics and each companion's remaining HP.
// All future encounters and rewards are reconstructed from the course seed.
const AIRWAYS=[
  {name:'金风群岛',min:5,lv:6,rise:1,id:3,caption:'沿风车的影子，穿过第一片云。',boss:[6,7,14]},
  {name:'逆潮航道',min:15,lv:16,rise:1.4,id:10,caption:'追着逆行的潮水，找回旧航标。',boss:[9,10,15]},
  {name:'极星风眼',min:25,lv:29,rise:1.75,id:16,caption:'朝流星的来处，驶进风眼。',boss:[16,15,17]}
];
const RELICS=[
 ['引风罗盘','全队速度提高 22%。抢占先手。'],
 ['留光沙漏','每场战斗初始气势增加 25。'],
 ['观星镜','全队暴击率增加 20 个百分点。'],
 ['蓝羽笔','全队攻击提高 18%。'],
 ['晨歌唱机','每回合开始时，全队获得 10 气势。'],
 ['炽焰提琴','全队绝技造成的伤害提高 28%。'],
 ['紫晶竖琴','全队治疗与精灵技能的护盾量提高 45%。'],
 ['常青露','战斗获胜后，所有存活伙伴回复 12% 生命。'],
 ['云海瓶','每场开始时，全队获得 20% 生命上限的护盾。'],
 ['炉心灯','全队生命上限提高 24%，保留当前生命比例。'],
 ['霜雪胸针','全队防御提高 42%。'],
 ['飞空艇模型','每回合铃音回复提高到 50，两轮就能蓄满。']
];
const FLIGHT_LEN=9;
const altitude=(tier,n)=>AIRWAYS[tier].lv+Math.round(n*AIRWAYS[tier].rise);
const finalFlight=f=>!!f&&(f.stage>=FLIGHT_LEN||f.hull===0);
function readFlight(raw,s){
  if(!Number.isSafeInteger(raw.tier)||!AIRWAYS[raw.tier]||progress(s)<AIRWAYS[raw.tier].min||
    !Array.isArray(raw.routes)||!Array.isArray(raw.picks)||!Number.isSafeInteger(raw.seed))return null;
  const int=(v,max,def=0)=>Number.isSafeInteger(v)?clamp(v,0,max):def;
  const tier=raw.tier,stage=int(raw.stage,9),hull=int(raw.hull,3);
  if(raw.routes.length!==stage||raw.routes.some((r,i)=>r!==0&&(r!==1||i%3===2)))return null;
  if(raw.picks.length<stage||raw.picks.length>Math.min(9,stage+1))return null;
  const hp=Object.fromEntries(Object.keys(s.pets).filter(i=>raw.hp?.[i]!=null).map(i=>[i,int(raw.hp[i],10000,10000)]));
  const picks=[];
  for(const p of raw.picks){
    if(p===-1||Number.isInteger(p)&&RELICS[p]&&!picks.includes(p))picks.push(p);
    else return null;
  }
  return {tier,seed:raw.seed>>>0,stage,hull,picks,hp,routes:[...raw.routes],score:int(raw.score,9999)};
}
function launchFlight(tier,seed=Math.floor(Math.random()*4294967296),s=S){
  if(s.flight||!AIRWAYS[tier]||progress(s)<AIRWAYS[tier].min)return false;
  s.flight={tier,seed:seed>>>0,stage:0,hull:3,picks:[],hp:{},routes:[],score:0};
  message('启航！向'+AIRWAYS[tier].name+'前进。',s);return true;
}
function airRandom(f,salt){
  let n=(f.seed^Math.imul(f.stage+1,0x9e3779b1)^Math.imul(salt,0x85ebca77))>>>0;
  return ()=>{
    n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;
  };
}
function sampleAir(a,n,rnd){
  const copy=a.slice(),res=[];
  while(n-->0&&copy.length)res.push(copy.splice(Math.floor(rnd()*copy.length),1)[0]);
  return res;
}
const flightPending=f=>!!f&&!finalFlight(f)&&f.picks.length===f.stage;
const flightRewards=f=>sampleAir(range(RELICS.length).filter(i=>!f.picks.includes(i)),3,airRandom(f,17));
const remainingLife=(f,id)=>f.hp[id]??10000;
function recoverCrew(f,n,revive){
  for(const id in f.hp)if(f.hp[id]>0||revive){
    f.hp[id]=clamp(f.hp[id]+n,0,10000);
  }
}
function chooseRelic(id,s=S){
  const f=s.flight;
  if(!flightPending(f))return false;
  if(id===-1){
    if(f.stage===0)return false;
    recoverCrew(f,4700,true);
  }else{
    if(!flightRewards(f).includes(id))return false;
    if(!s.relicBook.includes(id))s.relicBook.push(id);
  }
  f.picks.push(id);return true;
}
function flightAllowed(i,s=S){
  const f=s.flight;
  return !!f&&!finalFlight(f)&&!flightPending(f)&&Math.floor(i/2)===f.stage&&(f.stage%3!==2||i%2===0);
}
function flightParty(s=S){
  const f=s.flight;
  if(!f)return party(s);
  const has=id=>f.picks.includes(id);
  return party(s).filter(u=>remainingLife(f,u.id)>0).map(u=>{
    const old={...u};
    if(has(0))u.spd=Math.round(u.spd*1.22);
    if(has(1))u.mp=Math.min(100,u.mp+25);
    if(has(2))u.crit+=20;
    if(has(3))u.atk=Math.round(u.atk*1.18);
    if(has(5))u.burst*=1.28;
    if(has(6))u.heal*=1.45;
    if(has(9))u.max=Math.round(u.max*1.24);
    if(has(10))u.def=Math.round(u.def*1.42);
    if(has(8))u.shield=Math.round(u.max*.20);
    u.hp=Math.max(1,Math.round(u.max*remainingLife(f,u.id)/10000));
    const weight=(u.max-old.max+u.shield)*.55+(u.atk-old.atk)*2.9+(u.def-old.def)*1.7+(u.spd-old.spd)*1.3+(u.crit-old.crit)*3;
    u.power+=Math.round(weight+old.power*((u.mp-old.mp)*.002+(has(5)?.06:0)+(has(6)?.03:0)));
    return u;
  });
}
const airNames=['斜阳浅滩','落羽长堤','晨风灯塔','薄云渡口','回声暖流','流星峡谷','雾中花园','飞鸟尽头','光的彼岸'];
function flightEncounter(i,s=S){
  const f=s.flight,boss=f.stage%3===2,elite=i%2===1,section=Math.floor(f.stage/3);
  const tier=f.tier,route=AIRWAYS[tier],n=f.stage,final=n===8;
  const rnd=airRandom(f,53+i);
  const area=1+Math.floor(rnd()*5),lv=altitude(tier,n)+(elite?1:0);
  const size=boss?5:Math.min(5,3+Math.floor((n+tier)/3)+(elite?1:0));
  const pool=AREAS[area].wild;
  const chief=boss?route.boss[section]:pool[Math.floor(rnd()*pool.length)];
  const support=sampleAir(range(tier===2?18:15).filter(id=>id!==chief),size-1,rnd);
  const ids=[chief,...support],layout=boss?positions[0]:positions[Math.floor(rnd()*positions.length)];
  const guard=boss?(section+tier*2)%5:-1;
  const force=.82+.03*tier+.013*n+(elite?.095:0);
  const enemies=ids.map((id,j)=>unit(id,{lv,t:boss&&!j?2:artLevel(lv)},layout[j],1,null,
    {factor:force,boss:boss&&!j,vitality:boss&&!j?1.55:1,force:boss&&!j?1.13:1,energy:boss&&!j?75:50}));
  const gift={coin:240+90*tier+60*n+(elite?350:0),fruit:elite?3:2};
  if(elite||boss)gift.shard=(boss?3:1)+tier;
  if(boss)gift.drink=2+tier;
  const first=final&&!s.airlog[tier].clears;
  if(final){
    gift.gem=first?60+tier*35:20+tier*5;
    if(first){gift.egg=2+tier;gift.shard+=10}
  }
  const kind='flight';
  return {kind,i,area,lv,guard,enemies,gift,first,boss,elite,code:'航段 '+(n+1),name:'穿云远征',
    title:airNames[n]+(elite?' · 逆风':''),subtitle:route.name+' · '+(n+1)+' / 9',scene:AREAS[area].bg,
    song:f.picks.includes(4)?10:0,resonance:f.picks.includes(11)?50:35,
    skillTip:boss?GUARD_NAMES[guard]+' · '+GUARD_TIPS[guard]:
    (elite?'逆风航路有额外的虹晶和金币。':'顺风航路敌人较弱。')+'队员当前生命会延续至下一场。'};
}
function resolveFlight(enc,result,s=S){
  const f=s.flight;
  if(enc.flightDone||!flightAllowed(enc.i,s))return;
  enc.flightDone=true;
  const log=s.airlog[f.tier];
  if(!result.win){
    f.hull=Math.max(0,f.hull-1);
    if(!f.hull)message('航船返港维修，本次抵达第 '+(f.stage+1)+' 航段。',s);
    return;
  }
  for(const u of result.crew)f.hp[u.id]=u.hp?Math.max(1,Math.round(u.hp/u.max*10000)):0;
  f.routes.push(enc.i%2);f.stage++;
  if(f.picks.includes(7))recoverCrew(f,1200,false);
  if(f.stage%3===0&&f.stage<9)recoverCrew(f,2500,true);
  f.score+=100+(enc.boss?75:enc.elite?60:0)+Math.max(0,10-result.round)*5+(!result.losses?25:0);
  countStat('airWin',1,s);
  log.best=Math.max(log.best,f.stage);log.score=Math.max(log.score,f.score);
  if(f.stage===9){
    log.clears++;countStat('airClear',1,s);
    message('成功穿越'+AIRWAYS[f.tier].name+'，航行评分 '+f.score+'。',s);
  }
}

;
'use strict';
function airTop(f){
  const extra=btn(art('dex')+' 遗物手册 '+S.relicBook.length+'/12','relicBook','btn muted')+roundBtn('help','airHelp','远征规则','dark');
  return mapTop('穿云远征',f?AIRWAYS[f.tier].name:'浮空港')+`<div class="airTools">${extra}</div>`+roundBtn('close','close','保存进度并关闭','cross mapExit');
}
function airLobby(){
  return `<div class="airLanding">
    <div class="airLead"><div class="airKicker">✦　风铃号 · 浮空港　✦</div><h1>选择一条航线</h1>
      <p>每次启程都是九段新的相遇。<br>收集遗物，带领伙伴一起穿越云海。</p></div>
    <div class="airCards">${AIRWAYS.map((a,i)=>{
      const item=S.airlog[i],lock=progress()<a.min;
      return `<article class="airTicket ticket${i} ${lock?'airLocked':''}">
        <div class="airTicketTop"><small>航线　0${i+1}</small><h2>${a.name}</h2><p>Lv.${a.lv} – ${altitude(i,8)}</p></div>
        <div class="airIllustration">${art(ppic(a.id,2))}</div>
        <div class="airTicketCopy"><p>${a.caption}</p>
          <div class="between"><small>最远航段</small><b>${item.best} / 9</b></div>${meter(item.best,9,'energy')}
          <div class="between"><small>最高分　${item.score}</small><small>通航 ${item.clears} 次</small></div>
          <div class="buttons">${btn(lock?glyph('lock',19)+' 通过 '+STORY[a.min-1].code:'扬帆起航',lock?'storyRoute:'+a.min:'airStart:'+i,'btn '+(lock?'muted':'gold glint'))}</div></div>
        </article>`;
    }).join('')}</div>
    <div class="harbourFoot">${art('captain')}<div><b>希娅船长</b><p>航船都备好了。出发前，先检查一下队伍吧。</p></div>
    ${btn('调整布阵','page:formation','btn muted')}${btn('查看规则','airHelp','btn gold')}</div>
  </div>`;
}
function airCrew(f){
  const crew=flightParty(),relics=f.picks.filter(x=>x>=0);
  return `<aside class="airLeft">
    <div class="boatCard">
      <div class="between"><h3>风铃号</h3><span class="shipHearts">耐久 ${range(3).map(i=>glyph('heart',25,i<f.hull?'filled':'')).join('')}</span></div>
      <div class="airCrew">${allyIds().map(id=>{
        const life=remainingLife(f,id);return btn(petIcon(id)+meter(life,10000,life>3500?'hp':'energy')+`<small>${life?Math.ceil(life/100)+'%':'休整中'}</small>`,'train:'+id,life?'':'resting');
      }).join('')}</div>
      <div class="between">${powerTag(rating(crew))}${btn('调整队伍','page:formation','btn small muted')}</div>
    </div>
    <div class="cargo"><div class="between"><b>本次航程的遗物</b><small>${relics.length} 件</small></div>
      <div>${relics.map(i=>btn(art('relic'+i),'relicSee:'+i,'airTrinket',`title="${RELICS[i][0]}"`)).join('')||'<p>从右侧选取一件随行遗物。</p>'}</div>
    </div>
  </aside>`;
}
function airOffering(f){
  const start=f.stage===0;
  return `<div class="airPrompt">
    <header><small>${start?'浮空港　·　启航礼':'完成航段 '+f.stage+'　·　发现补给'}</small>
      <h2>${start?'挑选第一件遗物':'带走一件遗物，或让伙伴们休整'}</h2>
      <p>${!start&&f.stage%3===0?'通过了守护者的考验！全队已回复 25% 生命，倒下的伙伴已经归队。':'遗物在本次远征中始终生效，可以叠加不同的效果。'}</p></header>
    <div class="airOptions">${flightRewards(f).map(i=>{
      const [name,detail]=RELICS[i];return btn(`<div class="relicPortrait">${art('relic'+i)}</div>
        <h3>${name}</h3><p>${detail}</p><span>选 择</span>${S.relicBook.includes(i)?'':'<i>全新</i>'}`,'airLoot:'+i,'airRelic');
    }).join('')}</div>
    ${start?'<p>先选遗物，再选择航段。离开远征界面后可以随时继续。</p>':
      btn(art('drink')+' 全队休整　·　回复 47% 生命，唤醒倒下的伙伴','airLoot:-1','btn aqua')}
  </div>`;
}
function airBranch(f){
  const n=f.stage,boss=n%3===2;
  return `<div class="airPrompt">
    <header><small>第 ${n+1} 航段　·　${AIRWAYS[f.tier].name}</small><h2>${airNames[n]}</h2>
      <p>${boss?(n===8?'最后一场考验。胜利后自动收取通航奖励。':'击败守护者后，全队回复 25% 生命，包括已倒下的伙伴。'):'选择路线，查看敌方阵型和属性，再决定是否挑战。'}</p></header>
    <div class="airOptions routes ${boss?'oneRoute':''}">${range(boss?1:2).map(k=>{
      const enc=flightEncounter(n*2+k);
      return `<article class="airBranch ${k?'rough':''}">
        <div class="between"><h3>${boss?'守护者':k?'逆风 · 精英':'顺风 · 巡游'}</h3>${tag('Lv.'+enc.lv,k||boss?'warm':'good')}</div>
        <div class="branchFoes">${enc.enemies.map(u=>`<div>${art(ppic(u.id,u.t))}${attribute(u.e,'mini')}</div>`).join('')}</div>
        <div class="between"><b>敌方战力　${fmt(rating(enc.enemies))}</b><small>${AREAS[enc.area].name}</small></div>
        <div class="routePay">${amounts(enc.gift)}</div>
        ${btn('查看阵容 '+glyph('right',18),'challenge:flight:'+(n*2+k),'btn '+(k||boss?'gold':''))}
      </article>`;
    }).join('')}</div>
    <p>${flightParty().length?'挑战失败会失去 1 点耐久。撤退不结算，已获得的物品会永久保留。':'出战成员都在休整，点击左侧的调整队伍，换上其他伙伴吧。'}</p>
  </div>`;
}
function airEpilogue(f){
  const won=f.stage>=9,rank=S.airlog[f.tier];
  return `<div class="airPrompt airEnd">
    ${art(won?'trophy':'relic11')}<h1>${won?'云海通航！':'风铃号，返航'}</h1>
    <h3>${AIRWAYS[f.tier].name}　·　完成 ${f.stage} / 9 航段　·　${f.score} 分</h3>
    <p>${won?'希娅把你的名字刻进了航线图，所有的伙伴都在甲板上等你。':'风暴暂时挡住了航路，先回港整修。一路得到的物资已经放进背包。'}</p>
    <p>逆风航段 ${total(f.routes)}　·　最高分 ${rank.score}　·　累计通航 ${rank.clears} 次</p>
    ${btn('回到浮空港','airEnd','btn big gold')}
  </div>`;
}
function airTimeline(f){
  return `<div class="airTimeline"><div><small>航行评分</small><b>${fmt(f.score)}</b></div>
    <div class="airLine">${range(9).map(i=>`<span class="${i<f.stage?'sailed':i===f.stage?'approaching':''}">
      ${i<f.stage?glyph('check',24):i%3===2?art('boss'):pad(i+1)}</span>`).join('')}</div>
    ${btn(finalFlight(f)?'回港':'结束远征','airEnd','btn muted small')}</div>`;
}
Pages.flight=()=>{
  const f=S.flight;
  return `<section class="airScene ${f?'atSea':'atPort'}">${airTop(f)}
    ${!f?airLobby():`<div class="airDeck">${airCrew(f)}${finalFlight(f)?airEpilogue(f):flightPending(f)?airOffering(f):airBranch(f)}</div>${airTimeline(f)}`}
  </section>`;
};
function relicBook(){
  popup('遗物手册　'+S.relicBook.length+' / 12',`<div class="relicShelf">${RELICS.map(([n,txt],i)=>`<div class="soft ${S.relicBook.includes(i)?'':'notFound'}">${art('relic'+i)}
    <div><b>${n} ${S.relicBook.includes(i)?glyph('check',19):''}</b><p>${txt}</p></div></div>`).join('')}</div><p>选择过的遗物会永久点亮。效果只在当次远征内生效。</p>`,'airBook');
}
function airHelp(){
  popup('穿云远征 · 航行须知',`<div class="airRules">
    <div>${art('relic11')}<p><b>九个航段</b>　通关主线第 1、3、5 章依次解锁三条航线。顺风敌人较弱，逆风物资更丰富。每三段挑战一次守护者。</p></div>
    <div>${art('fruit')}<p><b>生命延续</b>　胜利后按比例保留生命。倒下的伙伴需要休整后才能参战。可临时换上候补精灵，远征伤势不影响日常战斗。</p></div>
    <div>${art('relic8')}<p><b>遗物或补给</b>　起航和途中能三选一领取遗物。途中也可放弃遗物换取全队休整。通过第 3、6 段时，额外恢复 25% 生命。</p></div>
    <div>${art('relic0')}<p><b>随时续航</b>　失败会回到本场开始前的状态，扣 1 点耐久。耐久耗尽需返航。关闭窗口可保留航程，物品奖励直接发放。</p></div>
    </div>${btn('明白了','dismiss','btn gold') }`,'wider');
}
Object.assign(ACT,{
  airStart:i=>{if(launchFlight(i)){commit();Music.fx('bell')}},
  airLoot:i=>{if(chooseRelic(i)){commit(i<0?'伙伴们已恢复体力。':'获得遗物 · '+RELICS[i][0],true,i<0?'drink':'relic'+i);Music.fx('level')}},
  airEnd:()=>{
    const end=()=>{S.flight=null;commit('风铃号已回到港口。',true,'relic11')};
    if(finalFlight(S.flight))end();
    else ask('提前返航？','<p>本次未完成的航程和遗物会结束。已取得的物品、记录和手册不受影响。</p><p>如果只是暂时离开，请点右上角关闭，航程会保留。</p>',end,'确认返航','继续旅程');
  },
  airHelp,relicBook,
  relicSee:i=>popup(RELICS[i][0],art('relic'+i,'relicBig')+'<p>'+RELICS[i][1]+'</p>'+btn('查看手册','relicBook','btn gold'))
});

;
'use strict';
const TRADES=[
 ['orb',1,'coin',160],['fruit',1,'coin',120],['shard',1,'coin',380],['drink',1,'coin',550],['clover',1,'coin',210],
 ['egg',1,'gem',32],['orb',6,'gem',12],['shard',5,'gem',25],['drink',5,'gem',20],['coin',1200,'gem',10],
 ...RUNES.map((_,i)=>['rune'+i,1,'gem',22]),
 ['drink',2,'shell',3],['egg',1,'shell',9],['gem',8,'shell',5],['shard',3,'wheat',5],['fruit',8,'wheat',4],['orb',3,'wheat',3]
];
const SHOP_SECTIONS=[[0,1,2,3,4],[5,6,7,8,9],[10,11,12,13,14,15],[16,17,18,19,20,21]];
const TRADE_NAMES=['金币铺子','星钻奇货','刻印柜台','贝壳与麦穗'];
const WAYS={
 coin:'page:adventure',gem:'page:quests',fruit:'page:pets',drink:'page:pets',orb:'page:map',egg:'page:nest',shard:'toEvo',
 shell:'swapMarket',clover:'page:home',wheat:'swapMarket'
};
const USE_NAMES={coin:'去冒险',gem:'查看委托',fruit:'喂养精灵',drink:'喂养精灵',orb:'寻找精灵',egg:'前往孵化',shard:'前往进化',shell:'前往兑换',clover:'前往家园',wheat:'前往兑换'};
Pages.bag=d=>{
  d.tab??=0;
  const keys=Object.keys(ITEMS).filter(k=>(d.tab===0||d.tab===1&&['fruit','orb','egg','shard','drink','clover','wheat','shell'].includes(k)||d.tab===2&&k.startsWith('rune'))&&S.items[k]>0);
  if(!keys.includes(d.item))d.item=keys[0];
  const k=d.item;
  return frame('旅行背包','bag',`<div class="backpack">
    ${tabs(['全部物品','道具与材料','刻印'],d.tab)}
    <div class="bagGrid scroll" data-scroll>${keys.length?keys.map(id=>btn(`<span class="itemArt">${art(id)}<b>×${fmt(S.items[id])}</b></span><b>${ITEMS[id][0]}</b>`,'bagItem:'+id,id===k?'chosenItem':'')).join(''):'<div class="blank">这个口袋还是空的</div>'}</div>
    <div class="between tip"><span>已携带 ${keys.length} 种物品</span>${btn(art('shop')+' 星铃集市','page:shop','btn muted')}</div>
    </div>
    <div class="itemViewer">${k?`<div class="showItem">${art(k)}</div><h2>${ITEMS[k][0]}</h2>
      <div class="tip">拥有 ${fmt(S.items[k])} 件</div>
      <p>${ITEMS[k][1]}</p>
      ${k.startsWith('rune')?tag('当前 Lv.'+S.runeLv[+k.at(-1)]+' · '+runeDesc(+k.at(-1)),'good'):''}
      <div class="buttons">${btn(USE_NAMES[k]||'刻印工坊',WAYS[k]||'page:runes','btn gold big')}</div>`:
      `${art('bag')}<p>去试炼之塔或集市收集刻印吧。</p>${btn('前往试炼','page:trials','btn gold')}`}</div>`,{side:budget('coin','gem')});
};
Pages.shop=d=>{
  d.tab??=0;
  return frame('星铃集市','shop',`<div class="shopKeeper">
    ${art('merchant')}
    <div><b>满叔</b><p>${['金币可以从战斗和宝箱里获得。没带够契约球的话，出发前多拿几个！','每段航程攒下的星钻都能花在这里。星纹蛋可以孵出新的伙伴。','同一只精灵可以装备两种不同的刻印。在工坊强化一次，同类刻印就都会升级。','从潮歌海湾钓来的贝壳，还有家园新收的麦穗，我都愿意拿好东西换！'][d.tab]}</p></div>
    ${btn(d.tab===3?'前往钓场':'我的背包',d.tab===3?'page:fishing':'page:bag','btn muted')}
  </div>
  <div class="market">
    ${tabs(TRADE_NAMES,d.tab)}
    <div class="wares">${SHOP_SECTIONS[d.tab].map(i=>{
      const [k,n,cost,num]=TRADES[i];
      return `<article>
        <h3>${ITEMS[k][0]}${n>1?' ×'+fmt(n):''}</h3>
        ${art(k)}
        <small>${k.startsWith('rune')?runeDesc(+k.at(-1)):'已拥有 '+fmt(S.items[k])}</small>
        ${btn(amount(cost,num)+' 兑换','buy:'+i,'btn gold')}
      </article>`;
    }).join('')}</div>
  </div>`,{side:d.tab===3?budget('wheat','shell'):budget('coin','gem')});
};
function checkout(i,q=1){
  const [k,n,cost,num]=TRADES[i];
  const max=Math.min(99,Math.floor(S.items[cost]/num)),quantity=clamp(q,1,Math.max(max,1));
  const extra=k.startsWith('rune')?'　'+runeDesc(+k.at(-1)):'';
  popup('确认兑换',`<div class="checkout">
    <div class="tradeHead">${art(k)}<div><h3>${ITEMS[k][0]} ×${fmt(n*quantity)}</h3><p>${ITEMS[k][1]}${extra}</p></div></div>
    <div class="center quantity">${btn('−','buy:'+i+':'+(quantity-1),'roundBtn',disable(quantity<=1))}
      <b>${quantity}</b>${btn('＋','buy:'+i+':'+(quantity+1),'roundBtn',disable(quantity>=max))}
      ${btn('最多','buy:'+i+':'+max,'btn muted small',disable(!max))}</div>
    <div class="between"><b>合计　${amount(cost,num*quantity,!max?'short':'')}</b><small>持有　${amount(cost,S.items[cost])}</small></div>
    </div>${max?btn('确认兑换','purchase:'+i+':'+quantity,'btn gold big'):`<p class="red">${ITEMS[cost][0]}不足</p>
      ${btn('前往获取',({shell:'page:fishing',wheat:'page:home',coin:'adventure',gem:'page:quests'})[cost],'btn gold')}`}`);
}
Object.assign(ACT,{
  buy:checkout,
  purchase:(i,q)=>{
    const [k,n,cost,num]=TRADES[i];
    if(q<1||q>99||!pay({[cost]:num*q}))return;
    addItems({[k]:n*q});countStat('buy',q);dismiss();commit('获得 '+ITEMS[k][0]+' ×'+fmt(n*q),true,k);Music.fx('coin');
  },
  toEvo:()=>openPage('pets',{tab:1}),
  swapMarket:()=>openPage('shop',{tab:3}),
  bagItem:k=>{current().data.item=k;refresh()}
});
const SIGN_PRIZES=[
 {gem:20,fruit:4},{shard:6},{egg:1,clover:3},{coin:2000},{drink:6},{rune5:1,shard:2},{gem:60,egg:2}
];
Pages.daily=()=>{
  const done=S.day.claimed.includes(99),today=(S.sign+(done?6:0))%7;
  return frame('七日签到','gift',`<div class="signSheet">
    <div class="signHeader"><div><h2>远航补给</h2><p>每天都能领一份。累计签到七天后开始下一轮，中途不清零。</p></div>${art('gift')}</div>
    <div class="signDays">${SIGN_PRIZES.map((pack,i)=>`<div class="${i===today?'today':''} ${i===6?'lastPrize':''}">
      <h3>第 ${i+1} 天</h3>
      ${items(pack,'mini')}
      ${i<today||i===today&&done?tag('已收下','good'):i===today?tag('今日','warm'):glyph('lock',22)}
    </div>`).join('')}</div>
    <div class="center">${btn(done?'今天已签到':'领取今日奖励','signNow','btn gold big glint',disable(done))}</div>
  </div>`,{side:'已累计签到 '+S.sign+' 天'});
};
ACT.signNow=()=>{
  rollover();
  if(S.day.claimed.includes(99))return;
  S.day.claimed.push(99);const pack=SIGN_PRIZES[S.sign%7];S.sign++;
  addItems(pack);commit();awarded('今日补给',pack);
};

;
'use strict';
const dailyJobs=[
 ['远行的第一步','go','任何战斗胜利 3 场','wins',3,{coin:600,shard:2},'adventure'],
 ['林间偶遇','orb','在野外成功结契 1 次','capture',1,{gem:8,orb:2},'travel:1'],
 ['小小饲养家','fruit','给精灵喂食 3 个果子或星露','feed',3,{drink:2,coin:230},'page:pets'],
 ['闪亮的收藏','clover','在野外拾取 2 件物品','pick',2,{coin:400,fruit:3},'travel:1'],
 ['牧场的味道','wheat','收获 1 次作物','harvest',1,{gem:8,shard:1},'page:home'],
 ['来自海湾的礼物','fish','钓上 2 条鱼','fish',2,{shell:3,gem:10},'page:fishing'],
 ['破壳而出','egg','孵化 1 枚星纹蛋','hatch',1,{clover:2,shard:3},'page:nest'],
 ['钟楼练习生','relic6','钟楼乐坊演奏达标 1 次','concert',1,{gem:10,drink:2},'page:concert'],
 ['今天住哪儿','decor0','布置 1 次船舱','arrange',1,{coin:400,wheat:2},'page:cabin'],
 ['投递的喜悦','mail','在风铃驿站送达 1 封信','delivery',1,{coin:450,fruit:3},'page:post']
];
const honors=[
 ['初次远航','go','完成第 1 关',()=>progress(),1,{orb:3,fruit:4},'adventure'],
 ['伙伴集结','pets','结契 5 种精灵',()=>owned().length,5,{shard:5,drink:2},'page:map'],
 ['变化的脚步','shard','完成 1 次进化',()=>S.stats.evo||0,1,{gem:15,rune2:1},'toEvo'],
 ['初试锋芒','formation','调整 1 次阵容或战术',()=>S.stats.place||0,1,{coin:550,rune0:1},'page:formation'],
 ['青铜音瓣','bell','完成第一章',()=>progress(),5,{coin:1500,shard:5},'adventure'],
 ['潮声入梦','fish','发现 6 种鱼类',()=>S.fish.filter(Boolean).length,6,{gem:30,drink:2},'page:fishing'],
 ['星光印记','rune5','装备 2 次刻印',()=>S.stats.equip||0,2,{rune5:1,coin:700},'runePet'],
 ['高塔的风','tower','攻克第 10 层',()=>S.tower,10,{gem:25,drink:5},'page:trials'],
 ['光与影的见证','dex','收集 10 种精灵',()=>owned().length,10,{gem:35,egg:2},'page:dex'],
 ['追云逐电','star','累计 30 颗主线星星',()=>chartStar(),30,{shard:10,drink:4},'adventure'],
 ['独当一面','trophy','击败 6 支竞技队伍',()=>RIVALS.filter((_,i)=>S.rewards.includes(100+i)).length,6,{gem:65,shard:12},'page:rivals'],
 ['解阵能手','formation','破解全部站位谜题',()=>S.puzzles.length,6,{drink:10,rune4:2},'page:puzzles'],
 ['不落的星辰','bell','听见第六声钟响',()=>progress(),25,{coin:8000,gem:80,egg:3},'adventure'],
 ['钓场名人','fish11','收录全部 12 种鱼类',()=>S.fish.filter(Boolean).length,12,{gem:100,shard:15},'page:fishing'],
 ['云海挚友','boss','结契全部 '+SPECIES.length+' 种精灵',()=>owned().length,SPECIES.length,{gem:200,drink:18},'page:dex'],
 ['星穹之上','tower','登上试炼之塔第 35 层',()=>S.tower,TOWER_MAX,{coin:12000,gem:200},'page:trials'],
 ['繁星同行','trophy','主线取得全部 75 颗星',()=>chartStar(),75,{drink:30,gem:160},'adventure'],
 ['万象图鉴','dex','点亮 72 个精灵形态',()=>ownedForms(),72,{gem:300,coin:30000},'page:dex'],
 ['风的另一侧','relic11','首次完成一条远征航线',()=>S.stats.airClear||0,1,{gem:50,drink:6},'page:flight'],
 ['三海领航员','relic0','完成三条不同的远征航线',()=>S.airlog.filter(it=>it.clears).length,3,{gem:200,shard:20},'page:flight'],
 ['无价的行囊','relic8','收录全部 12 件远征遗物',()=>S.relicBook.length,12,{drink:12,shard:12},'page:flight'],
 ['献给风的歌','relic6','乐坊五首曲目全部达标',()=>S.tunes.filter(v=>v.best>=MUSIC_GOAL).length,5,{gem:50,drink:8},'page:concert'],
 ['天籁合奏','decor14','钟楼乐坊获得 15 颗星',()=>totalConcert(),15,{gem:120,egg:3},'page:concert'],
 ['云上设计师','decor13','收齐 16 件船舱家具',()=>S.cabin.stock.length,16,{gem:55,drink:10},'page:cabin'],
 ['第一声回应','p54','完成首个奇遇故事',()=>talesComplete(),1,{gem:15,shard:4},'taleBook'],
 ['云海寻音记','p71','完成六段岛屿奇遇',()=>talesComplete(),6,{gem:100,drink:16,shard:15},'taleBook'],
 ['点灯时分','p72','结契首只夜行精灵',()=>owned().filter(i=>SPECIES[i].nocturnal).length,1,{gem:15,orb:5,drink:3},'starsBook'],
 ['摘星的人','p83','绘完六张星图',()=>litSkies(),6,{gem:60,shard:15,drink:16},'starsBook'],
 ['夜的朋友','p98','收集 12 种夜行精灵',()=>owned().filter(i=>SPECIES[i].nocturnal).length,12,{gem:100,shard:25,drink:30},'starsBook'],
 ['拂晓之前','p107','点亮 108 个精灵形态',()=>ownedForms(),108,{gem:350,coin:38000},'page:dex'],
 ['群星交汇','titan2','击败三位星台巨兽',()=>S.titans.filter(Boolean).length,3,{gem:150,shard:36},'page:titans'],
 ['云游邮差','mount11','送达六条不同邮路',()=>postCount(),6,{gem:60,drink:12},'page:post'],
 ['第七把椅子','postcard5','收齐回信，参加钟楼晚宴',()=>Number(S.post.dinner),1,{gem:100,shard:16},'page:post'],
 ['信风吹过','mount22','六条邮路全部满环',()=>S.post.friends.filter(f=>f.best===16).length,6,{gem:150,coin:12000},'page:post'],
 ['六色星盘','focus1','为 5 只精灵启用专精',()=>studyReady(),5,{gem:40,drink:10},'page:study'],
 ['初登赛场','honor','在群星杯赢下 1 场比赛',()=>total(S.cup.wins),1,{gem:35,drink:8},'page:cup'],
 ['三冠加冕','cup2','获得三座不同的冠军奖杯',()=>S.cup.crowns.filter(Boolean).length,3,{gem:180,shard:36},'page:cup'],
 ['回声探路人','treasureMap','通过 9 重迷宫',()=>mazeCount('best'),9,{gem:110,drink:36},'page:mazes'],
 ['小小收藏家','conch','带回 9 枚回音螺',()=>mazeCount('shell'),9,{gem:125,shard:45},'page:mazes'],
 ['无声的舞步','melodyOn','完成全部 9 关的巧推目标',()=>mazePerfect(),9,{gem:100,coin:18000},'page:mazes'],
 ['万物有声','p125','点亮 126 个精灵形态',()=>ownedForms(),126,{gem:380,coin:43000},'page:dex'],
 ['万象合奏','duetHarp','收录 21 首合技',()=>S.verses.length,21,{gem:90,coin:12000},'page:formation'],
 ['回信满舱','tideShell','收集 9 枚漂流螺',()=>S.tide.shells.length,9,{gem:95,shard:30},'tide'],
 ['镜潮领航','boat2','收集全部 36 颗航海星',()=>total(S.tide.stars),36,{gem:200,drink:60},'tide'],
 ['写给明天','shuBai','收录两卷结局与隐藏尾声',()=>S.tide.endings.length,3,{gem:155,coin:26000},'tide'],
 ['群星图谱','p143','点亮全部 '+FORMS_TOTAL+' 个精灵形态',()=>ownedForms(),FORMS_TOTAL,{gem:420,coin:54000},'page:dex'],
 ['来自门后','gateBeast0','与第一位契灵缔约',()=>gateCount(),1,{gem:35,drink:6},'page:gates'],
 ['铃音相随','gateBeast2','召唤已缔约的契灵并获胜 12 次',()=>total(S.gate.calls),12,{gem:60,shard:15},'page:gates'],
 ['六门之约','gateBeast4','完成全部 6 份契约',()=>gateCount(),6,{gem:140,drink:30},'page:gates'],
 ['天穹之主','gateBeast5','让六位契灵全部共鸣',()=>gateCount(3),6,{gem:220,coin:24000},'page:gates'],
 ['来杯热茶','decor1','在好友小屋喝一次茶',()=>S.friends.visits,1,{coin:380,clover:3},'page:friends'],
 ['隔空切磋','friendBook','在名片切磋中获胜 3 次',()=>S.friends.wins,3,{gem:20,shard:10},'page:friends'],
 ['甲板上的伙伴','pairBell','完成双铃守望 6 关',()=>palCount(),6,{gem:65,fruit:20},'page:friends'],
 ['双子齐鸣','watch2','双铃守望集齐 18 颗星',()=>palStars(),18,{gem:125,coin:12000},'page:friends'],
 ['第一次野餐','picnic','与一位精灵完成三项营地互动',()=>trusted(),1,{fruit:8,coin:750},'page:camp'],
 ['草地上的约定','heartCrown','与六种不同属性的伙伴成为知己',()=>new Set(owned().filter(i=>isCaptain(i)).map(i=>SPECIES[i].e)).size,6,{drink:10,gem:65},'page:camp'],
 ['点心手帐','treat4','风铃野餐完成全部 9 种点心',()=>S.camp.treats.filter(Boolean).length,9,{clover:8,gem:40},'page:camp'],
 ['全员到齐','picnic','收录 48 份营地心声',()=>trusted(),48,{drink:40,gem:300},'page:camp'],
 ['去拍张照吧','camera','把第一张旅行合影收入相册',()=>shotCount(),1,{orb:3,fruit:6},'page:studio'],
 ['若能留住光','guestbook','完成全部十二项旅拍委托',()=>shotWins(),12,{drink:10,gem:90},'page:studio'],
 ['初试身手','cup0','打完一次三岛擂台赛程',()=>S.ring.finished,1,{orb:2,fruit:12},'page:ring'],
 ['三旗高悬','cup2','在三岛擂台同一赛程全胜',()=>S.ring.sweeps,1,{gem:80,drink:8},'page:ring'],
 ['一步之遥','rune3','解开 8 局一手破阵',()=>S.slates.length,8,{shard:8,gem:40},'page:slates'],
 ['云海棋圣','rune4','解开全部 48 局一手破阵',()=>S.slates.length,48,{gem:130,drink:15},'page:slates']
];
function jobs(tab){
  const daily=tab===1;
  return (daily?dailyJobs:honors).map(([name,image,info,key,max,pack,cmd],i)=>{
    const n=daily?S.day.stats[key]||0:key(),done=(daily?S.day.claimed:S.rewards).includes(i);
    return {name,image:image==='star'?'check':image,info,n,max,pack,cmd,done,ok:n>=max&&!done,i};
  });
}
const questReady=()=>[1,2].some(k=>jobs(k).some(o=>o.ok))||AREAS.slice(1).some((a,i)=>chapterLoot(i+1).some(o=>o.ok&&!o.got));
function questLog(d){
  const n=progress(),finished=n>=STORY.length,st=STORY[Math.min(n,24)];
  return `<div class="questPlot">
    <div class="plotIntro" style="--bg:url('${sceneURL(AREAS[st.area].bg)}')">
    ${art(st.npc)}<div>
      <small>${finished?'终章已完成':CHAPTERS[st.area-1]+'　·　'+AREAS[st.area].name}</small>
      <h2>${finished?'第六声，回家':st.title}</h2>
      <p>${finished?st.outro:st.intro}</p>
      ${btn(finished?'重看尾声':'继续冒险',finished?'page:ending':'story:'+st.index,'btn gold')}</div>
    </div>
    <div class="between"><h3>主线进度　${n} / 25</h3>${btn(glyph('scroll',19)+' 回顾故事','storyReview','btn muted small')}</div>
    <div class="chapterJobs">${AREAS.slice(1).map((a,i)=>{
      const val=total(S.stars.slice(i*5,i*5+5));
      return btn(`${art(a.bg)}<h4>${a.name}</h4><span>${glyph('star',19,'filled')} ${val} / 15</span><b>星级奖励</b>
        ${dot(chapterLoot(i+1).some(o=>o.ok&&!o.got))}`,'chapterGift:'+(i+1),'chapterJob');
    }).join('')}</div>
  </div>`;
}
Pages.quests=d=>{
  d.tab??=0;
  const opts=['主线任务','每日委托','收集成就','奇遇手札'];
  const q=d.tab===1||d.tab===2?jobs(d.tab):[],ok=q.filter(o=>o.ok).length,done=q.filter(o=>o.done).length;
  const list=q.sort((a,b)=>Number(b.ok)-Number(a.ok)||Number(a.done)-Number(b.done));
  const body=d.tab===3?taleBook():d.tab?`<div class="questList">
    <div class="between"><b>${d.tab===1?'每日零点刷新':'旅途成就'}　${done} / ${q.length}</b>${btn('全部领取'+(ok?' ('+ok+')':''),'claimAll','btn gold small',disable(!ok))}</div>
    <div class="list scroll" data-scroll>${list.map(o=>`<div class="jobRow soft ${o.done?'done':''}">
      ${art(o.image)}
      <div class="jobName"><h3>${o.name}</h3><p>${o.info}</p></div>
      <div class="jobProgress">${meter(o.n,o.max,'hp')}<small>${Math.min(o.n,o.max)} / ${o.max}</small></div>
      <div class="grow">${amounts(o.pack)}</div>
      ${btn(o.done?'已领取':o.ok?'领 取':'前 往',o.ok?'claimJob:'+o.i:o.cmd,'btn '+(o.ok?'gold':o.done?'muted':''),disable(o.done))}</div>`).join('')}</div></div>`:questLog(d);
  return frame('公会任务','quests',tabs(opts.map((n,i)=>n+dot(i===3?S.tales.some(t=>t.started&&t.found===7):i?jobs(i).some(o=>o.ok):AREAS.slice(1).some((a,j)=>chapterLoot(j+1).some(o=>o.ok&&!o.got)))),d.tab,'tab','vert')+body,
    {side:budget('coin','gem','shard')});
};
function collectJobs(all,index){
  rollover();const tab=current().data.tab,grant={};
  const picked=jobs(tab).filter(q=>q.ok&&(all||q.i===index));
  if(!picked.length)return;
  for(const item of picked){
    (tab===1?S.day.claimed:S.rewards).push(item.i);
    for(const [k,n] of Object.entries(item.pack))grant[k]=(grant[k]||0)+n;
  }
  addItems(grant);message('领取了 '+picked.length+' 份'+(tab===1?'委托':'成就')+'奖励。');
  commit();awarded('奖励已送达',grant);
}
const LETTERS=[
 [0,'captain','给新来的驭灵师','欢迎上船！舱门旁给你留了三张小吊床。火狐喜欢爬到最上面，小鹿睡下层。至于那条蓝色的小龙，找不到它时，记得去看看洗脸盆。',{orb:2,coin:500}],
 [5,'hana','夹在信里的花','谢谢你帮林子里的居民找回了安静。随信附上一枚精灵蛋，和三片今天刚采的四叶草。养累了就回来坐坐。',{egg:1,clover:3}],
 [10,'merchant','欠你的一顿鱼汤','今天收摊晚，没赶上你的船。锅底还留了一点鱼汤，我让港口的孩子们分了。贝壳送你换瓶好喝的星露吧。',{shell:8}],
 [15,'cog','关于昨天','你们走后，我把那个大齿轮调快了半秒。这样我就能比太阳早一步起床，看看那根红羽毛发光的样子。',{shard:8}],
 [20,'luna','等灯的人','等了十年，终于有人替我把信送了出去。今夜的灯也会亮着。是为了让你们在回来的路上能认出这座岛。',{drink:6}],
 [25,'sage','还有很长的路','我在钟楼上看见了一支新队伍。小小的火狐狸趴在你的肩头，身后是一整片亮起来的天空。船长，以后也要常回家啊。',{gem:100,rune5:2}]
];
const hasMail=()=>LETTERS.some(([n],i)=>n<=progress()&&!S.read.includes(i));
Pages.journal=d=>{
  d.tab??=0;
  const kind=d.tab;
  const list=kind===0?S.log.map((msg,i)=>`<div class="logEntry">${glyph('diamond',17,'filled')}<p>${esc(msg)}</p>${i===0?tag('最新','good'):''}</div>`).join(''):
    kind===1?STORY.slice(0,progress()).reverse().map(st=>`<div class="letter soft"><h3>${st.code}　${st.title}</h3><p>${st.intro}</p><p>${st.outro}</p><div class="between">${stars(S.stars[st.index])}${btn('重温挑战','story:'+st.index,'btn small muted')}</div></div>`).join(''):
    LETTERS.map(([need,npc,title,body,pack],i)=>need>progress()?'':`<div class="letter soft">
      <div class="row">${face(npc)}<div><h3>${title}</h3><b class="tip">${NPC[npc][1]} · ${NPC[npc][0]}</b></div></div>
      <p>${body}</p><div class="between">${amounts(pack)}${btn(S.read.includes(i)?'已收下':'收下附件','mailClaim:'+i,'btn small gold',disable(S.read.includes(i)))}</div></div>`).reverse().join('');
  return frame('旅行手记','mail',tabs(['旅途记录','故事回顾','岛间来信'+dot(hasMail()),'星铃绘卷','云海足迹'],d.tab,'tab','vert')+
    (kind===4?journeyGoalList():kind===3?folioIndex():`<div class="list journal scroll" data-scroll>${list||'<div class="blank">通关主线后，这里会记下每一段冒险。</div>'}</div>`),
    {cls:kind>=3?'wide':'narrow',side:kind===3?'已收藏　'+(lastFolio()+1)+' / 7':kind===4?'通关云海篇后，可在广场追踪任一未完成的目标':btn('云海足迹','tab:4','btn small muted')+btn('星铃绘卷','tab:3','btn small gold')});
};
Pages.ending=()=>`<div class="endingScene">
  <div class="finalLetter">${art('logo')}<h1>云海篇 · 终</h1>
    <p>第六声钟响的时候，广场上没有人说话。<br>一只小龙把耳朵贴在钟楼的门上，听见门里有人问它，<br>“今天，也一起去冒险吗？”</p>
    <div class="lineupIcons">${allyIds().map(id=>petIcon(id)).join('')}</div>
    <strong>${esc(S.name)}　与伙伴们　·　${chartStar()} 颗星</strong>
    <div class="buttons">${btn('回风铃广场','travel:0','btn muted')}${btn('挑战传说','page:legend')}${btn(art('boat0')+' 镜潮航记','tide','btn gold big')}</div>
  </div>
</div>`;
Object.assign(ACT,{
  claimJob:i=>collectJobs(false,i),claimAll:()=>collectJobs(true),
  storyReview:()=>openPage('journal',{tab:1}),
  mail:()=>openPage('journal',{tab:2}),
  mailClaim:i=>{
    const [need,,, ,pack]=LETTERS[i];if(need>progress()||S.read.includes(i))return;
    S.read.push(i);addItems(pack);commit();awarded('收到了来信',pack);
  }
});

;
'use strict';
// Progress comes from the activity itself. Pinning a goal never changes it.
function journeyGoals(){
  return [
    ['story','第六声，回家','主线关卡',progress(),STORY.length,'bell','adventure'],
    ['tide','镜潮航记','海图岛屿',tideDone(),12,'boat0','tide'],
    ['gates','门后的铃声','星门契约',gateCount(),6,'gateBeast0','page:gates'],
    ['unison','六曜同辉','契灵共鸣',gateCount(3),6,'gateBeast5','page:gates'],
    ['watch','双铃守望','飞船护航',palCount(),6,'pairBell','page:friends'],
    ['relay','双子齐鸣','守望星数',palStars(),18,'watch2','page:friends'],
    ['legends','星铃的回礼','传说守护者',S.contracts.length,3,'boss','page:legend'],
    ['tower','云海的顶点','试炼之塔',S.tower,TOWER_MAX,'tower','page:trials'],
    ['cups','三冠加冕','不同冠军奖杯',S.cup.crowns.filter(Boolean).length,3,'cup2','page:cup'],
    ['traces','寻音手札','岛屿奇遇',talesComplete(),AREAS.length,'p54','taleBook'],
    ['night','星夜巡游','完成星图',litSkies(),AREAS.length,'p83','starsBook'],
    ['titans','守望星台','击败巨兽',S.titans.filter(Boolean).length,3,'titan2','page:titans'],
    ['mazes','庭院回声','回音螺',mazeCount('shell'),9,'conch','page:mazes'],
    ['post','钟楼的邀请','收集回信',postCards(),6,'postcard0','postAlbumPage'],
    ['dinner','第七把椅子','参加钟楼晚宴',Number(S.post.dinner),1,'mount20','postAlbumPage'],
    ['forms','万象图鉴','精灵形态',ownedForms(),FORMS_TOTAL,'dex','page:dex'],
    ['sheets','万象合奏','合技曲谱',S.verses.length,21,'duetBook','page:formation'],
    ['shells','蓝色船票','漂流螺',S.tide.shells.length,9,'tideShell','tide'],
    ['endings','远航归来','镜潮结局',S.tide.endings.length,3,'shuBai','tide'],
    ['study','点亮星盘','专精伙伴',studyReady(),5,'focus5','page:study'],
    ['rivals','打个招呼','友谊竞技',RIVALS.filter((_,i)=>S.rewards.includes(100+i)).length,6,'trophy','page:rivals'],
    ['puzzles','破阵大师','破阵课堂',S.puzzles.length,6,'formation','page:puzzles'],
    ['voyage','环游云海','穿云远征',S.airlog.filter(e=>e.clears).length,3,'relic11','page:flight'],
    ['relics','旅行的纪念','远征遗物',S.relicBook.length,12,'relic3','page:flight'],
    ['stars','星光闪耀','主线星数',chartStar(),75,'check','adventure'],
    ['fish','浪尖收藏家','钓鱼图鉴',S.fish.filter(Boolean).length,FISH.length,'fish11','page:fishing'],
    ['cabin','小小设计师','收集家具',S.cabin.stock.length,16,'decor13','page:cabin'],
    ['music','天籁合奏','乐坊星数',totalConcert(),15,'relic6','page:concert'],
    ['picnic','草地上的约定','营地心声',trusted(),48,'picnic','page:camp'],
    ['treats','云朵甜点师','点心星数',total(S.camp.treats),27,'treat4','page:camp'],
    ['photo','若能留住光','旅行邮戳',shotWins(),12,'camera','page:studio'],
    ['perfect','穿风信使','满环邮路',S.post.friends.filter(f=>f.best===16).length,6,'mount01','page:post']
  ].map(([key,name,what,n,max,icon,go])=>({key,name,what,n:Math.min(n,max),max,icon,go,done:n>=max}));
}
function selectedGoal(goals){
  return goals.find(v=>!v.done&&v.key===S.goal)||goals.find(v=>!v.done);
}
function nextJourneyGoal(){
  const g=selectedGoal(journeyGoals());
  return g?[g.name,g.what+'  '+g.n+' / '+g.max,g.go]:['云海足迹','全部完成，重温旅程','journeyGoals'];
}
function journeyGoalList(){
  const list=journeyGoals(),picked=selectedGoal(list),complete=list.filter(g=>g.done).length,late=progress()===STORY.length;
  return `<div class="journeyGoalList">
    <div class="between"><h2>云海足迹　${complete} / ${list.length}</h2>${meter(complete,list.length,'hp')}<b>${late?picked?'追踪中 · '+picked.name:'所有足迹已点亮':'当前目标 · 完成云海篇'}</b></div>
    <div class="scroll" data-scroll>${list.map(g=>{
      const active=late&&picked===g;
      return `<article class="goalItem ${active?'watching':''}">
        ${art(g.icon)}<div><h3>${g.name}</h3><small>${g.what}　${g.n} / ${g.max}</small>${meter(g.n,g.max,g.done?'hp':'energy')}</div>
        ${g.done?tag('已完成','good'):late?btn(active?'追踪中':'追踪','pinGoal:'+g.key,'btn muted small',disable(active)):''}
        ${btn(glyph('right',21),g.go,'goalOpen','aria-label="前往'+g.what+'"')}</article>`;
    }).join('')}</div></div>`;
}
Object.assign(ACT,{
  journeyGoals:()=>openPage('journal',{tab:4}),
  postAlbumPage(){openPage('post');postAlbum()},
  pinGoal(key){
    const next=journeyGoals().find(g=>g.key===key);
    if(!next||next.done||progress()<STORY.length)return;
    S.goal=key;S.settings.track=true;
    commit(S.tales[S.area].started?'目标已记录，本岛奇遇结束后显示':'正在追踪 · '+next.name);
  }
});

;
'use strict';
/* A location, three pieces of a story, one bell network and a befriending duel. */
const TALES=[
  {
    title:'少一拍的合奏',lv:1,team:[18,8],
    intro:'昨晚的演出散场后，一只小猫还在敲谱架。船长说，乐谱被风吹散了，独奏的那一拍不知落到了哪里。',
    clues:[
      [17.4,50.8,'门下的铜片','铜片的背面刻着一只小小的爪印。正面是第一拍，哒。'],
      [39.7,27.2,'树梢的缎带','蓝缎带缠在树枝上，另一端系着一对小铃。再来一拍，叮。'],
      [90.5,23.1,'钟楼的光点','钟舌上粘着一页空白的乐谱。等一等，空白处画了一个休止符。']
    ],
    invite:'最后一拍，要安静地听。等小猫举起爪子，我们就开始！',
    ending:'休止符落下，广场上响起小小的一声“喵”。小指挥家鞠了一躬，跳上了你的肩膀。',
    tip:'指挥家会为同伴加气势。先集火它身旁的蜜糖球，或用护盾挡住第一轮攻击。',
    n:3,lines:[[4,1,0,3,6],[4,7,8,5,2]]
  },
  {
    title:'来年第一朵花',lv:4,team:[19,2,6],
    intro:'有人在栀子的花圃里留了半袋种子。袋口绣着一只蝴蝶，袋底有三个小孔，恰好够三颗种子溜出去。',
    clues:[
      [23.5,32.6,'瀑布边的种子','水珠一滴上来，种子就长出一片翠绿的叶子，上面写着“别把我种得太深”。'],
      [58.7,29.5,'长廊上的种子','石缝里躺着一颗粉红的种子，握在手里暖暖的。'],
      [84.4,22.8,'蘑菇下的种子','小小的种子用自己的壳替一只幼虫遮雨。雨停了，它才肯跟你走。']
    ],
    invite:'把种子种回家。一双翅膀在你身边展开，它想看看，你会怎样照顾它的小花园。',
    ending:'一场切磋过后，花全开了。花心儿把剩下的半袋种子悄悄放进了你的口袋。',
    tip:'蝶后能同时治疗和提供护盾。火系能克制三位对手，尽量优先击败蝶后。',
    n:3,lines:[[0,1,4,5,8,7],[4,3,6],[5,2]]
  },
  {
    title:'会唱歌的航图',lv:8,team:[20,7,1,5],
    intro:'满叔买到一张古怪的航图，每到退潮就唱起歌。有人发现，图上的三颗蓝星正在海湾里一闪一闪。',
    clues:[
      [31.6,27.4,'远帆的蓝星','船上传来一段长长的低音。它在等着谁回答。'],
      [62.8,31.8,'栈桥的蓝星','木板轻轻发颤，连成一片的水花把第二句歌送到了岸上。'],
      [85.5,23.2,'珊瑚门的蓝星','透过珊瑚门，远处的云变成了一条鲸的形状。它也在唱那支歌。']
    ],
    invite:'鲸群听到了回应。大鲸浮出云海，想和你比比谁能护住身后的小家伙。',
    ending:'云海里伸出一条小尾巴。带着蓝啵，航图上便永远多了一颗会游泳的星。',
    tip:'鲸王为同一行的伙伴施加护盾。雷系克制水系，集火治疗精灵可以缩短战斗。',
    n:4,lines:[[12,8,9,5,6,10,11,15],[8,4,0,1,2,3,7],[10,14,13]]
  },
  {
    title:'两份晚餐',lv:14,team:[21,9,0,13],
    intro:'工坊的大门突然关上了。门内传来挠门声，门外摆着两只饭盒。阿锤把一只饭盒递给你，里面装的全是钥匙。',
    clues:[
      [24.5,21.7,'落日里的钥匙','第一把钥匙刻着太阳。阿锤说，这是第一班矿工出门的时间。'],
      [44.4,35.2,'熔流里的钥匙','第二把钥匙有点烫，柄上挂着一块磨得发亮的狗牌。'],
      [85.4,22.8,'齿轮里的钥匙','最后一把钥匙在齿轮上转了整整一天。齿尖沾着一根红色的毛。']
    ],
    invite:'守门的獒犬叼起饭盒，又看了看你。想接它的班，得先让它放心。',
    ending:'大门终于打开了。炭豆把两盒饭一一摆开，等你坐下来才开始吃。',
    tip:'尽量错开列，减少灼烧影响。用水系克制火系，用净化铃音移除灼烧。',
    n:4,lines:[[5,4,8,9,13,12],[5,1,0],[5,6,2,3],[6,7,11,15,14,10]]
  },
  {
    title:'没有地址的信',lv:19,team:[22,11,10,5,4],
    intro:'弦月收到一封从未寄出的信。信纸上只有三枚羽印，每一枚都比上一枚更小。写信的人，似乎在试着学飞。',
    clues:[
      [24.2,27.6,'屋顶的羽印','“今天我从屋顶飞到门前。你的信箱怎么这么高？”'],
      [48.2,17.1,'浮岛的羽印','“第二次练习，我追着极光飞过了雪山。还是没看见你。”'],
      [91.5,24.1,'冰晶的羽印','“下次下雪的时候，能不能在门口等我？”冰里倒映着一只冻红了脚的雏鸦。']
    ],
    invite:'信使坚持要把信亲手交给你。在收信之前，先和这位认真的邮差比试一场。',
    ending:'小乌鸦收回羽毛笔，亲自在信封上补好了地址。收件人，等在门前的你。',
    tip:'信使优先袭击气势最高的精灵。等它偷取气势后再使用鼓舞铃音，光系可压制暗系。',
    n:5,lines:[[20,15,16,11,12,7,8,9,4],[16,21,22,23,18,19,24],[18,17],[11,10,5,0,1,2,3],[5,6],[8,13,14]]
  },
  {
    title:'风镜里的故乡',lv:24,team:[23,13,18,14,3],
    intro:'洛伯捡到一副裂开的风镜。透过镜片看去，圣庭的每座尖塔都变成了松树。把三枚碎片拼回去，或许就能找到失主。',
    clues:[
      [25.2,20.5,'月弧的镜片','第一块镜片里，有一座风吹不动的松林。树下藏着一颗松果。'],
      [53.6,19.1,'金钟的镜片','第二块镜片里，领航员正迎着闪电飞行。它的披风上破了一个小小的洞。'],
      [81.6,25.3,'云桥的镜片','最后一块镜片映出你的飞空船。桅杆上，毛茸茸的尾巴慌忙缩了回去。']
    ],
    invite:'“让我试飞一圈吧！”小领航员已经扣好了风镜。跟上它，这最后一圈可不慢。',
    ending:'雷光一路照到广场。栗球把风镜分给你戴，一低头，脚下已经是熟悉的松林。',
    tip:'领航员会连续攻击速度靠前的三名伙伴。用木系对付雷系，第一轮开护盾减轻压力。',
    n:5,lines:[[12,11,10,5,6,1,0],[12,7,2,3,4,9,8],[12,13,14,19,18,23,24],[12,17,22,21,20,15,16]]
  }
].map((t,i)=>({...t,id:18+i,area:i}));
const talesComplete=()=>TALES.filter(t=>S.pets[t.id]).length;
const notesFound=t=>range(3).filter(i=>t.found&(1<<i)).length;
function taleStep(a){
  const t=S.tales[a];
  return [TALES[a].title,t.solved?'切磋并结契':t.found===7?'旋转机关，点亮星路':'找发光音符  '+notesFound(t)+' / 3','tale:'+a];
}
function taleNotes(a){
  const t=S.tales[a];
  if(!t.started||t.found===7)return '';
  return TALES[a].clues.map(([x,y,n],j)=>t.found&(1<<j)?'':btn(
    `<i></i><span>♪</span><b>✦</b>`,'noteAt:'+a+':'+j,'echoNote',at(x,y,'--lag:-'+.42*j+'s')+' aria-label="'+n+'" title="'+n+'"'
  )).join('');
}
function taleBook(){
  return `<section class="taleBook"><div class="between"><h3>岛屿奇遇　${talesComplete()} / 6</h3><span>收集音符，点亮星路，结识各地的伙伴。</span></div>
    <div class="echoCards">${TALES.map((t,a)=>{
      const state=S.tales[a],have=S.pets[t.id],lock=a>openArea();
      return btn(`<span class="echoScene" style="--bg:url('${sceneURL(AREAS[a].bg)}')">
        <small>${AREAS[a].name}</small>${art(ppic(t.id,have?.t||0))}
        <b>${have?glyph('check',18)+' 已结契':lock?glyph('lock',16)+' 通过 '+(a-1)+'-5':'Lv.'+t.lv}</b>
        </span><strong>${t.title}</strong>
        <span class="echoStatus">${have?pname(t.id,have.t):lock?'尚未抵达':state.solved?'前往切磋':state.found===7?'点亮星路':state.found||state.started?'收集音符 '+notesFound(state)+' / 3':'查看故事'} ${glyph('right',18)}</span>`,
        'tale:'+a,'echoCard '+(have?'done':lock?'locked':''));
    }).join('')}</div></section>`;
}
function openTale(a){
  const t=TALES[a],v=S.tales[a],have=S.pets[t.id],locked=a>openArea();
  const label=locked?'前往主线':have?'再次切磋':v.solved?'切磋并结契':v.found===7?'点亮星路':v.found||v.started?'继续寻找':'去找音符';
  const target=locked?'adventure':v.solved?'echoDuel:'+a:v.found===7?'echoBoard:'+a:'trackTale:'+a;
  popup(t.title,`<div class="echoLead" style="--bg:url('${sceneURL(AREAS[a].bg)}')">
    ${art(ppic(t.id,have?.t||0))}<div><b>${AREAS[a].name} · ${pname(t.id)}　Lv.${t.lv}</b><p>${have?t.ending:t.intro}</p></div>
    </div>
    ${locked?`<p>先完成主线 ${a-1}-5，前往${AREAS[a].name}。</p>`:`<div class="echoList">
    ${t.clues.map(([,,n,s],j)=>{
      const yes=v.found&(1<<j);
      return `<div class="${yes?'found':''}"><b>${yes?'✓':'♪'}　${n}</b><p>${yes?s:'留意场景中的金色音符。'}</p></div>`;
    }).join('')}</div>`}
    <div class="buttons">${v.solved?btn('重玩机关','echoBoard:'+a,'btn muted'):v.started?btn('暂停追踪','untrackTale:'+a,'btn muted'):btn('稍后再看','dismiss','btn muted')}${btn(label,target,'btn gold big')}</div>`,'wider echoDialog');
}
// Each original layout is a tree. A mask stores the N E S W connectors at a cell.
// Connecting every cell therefore requires every connector to be paired.
const turnMask=(b,j)=>((b<<j)|(b>>>(4-j)))&15;
function echoLayout(a){
  const {n,lines}=TALES[a],root=lines[0][0],net=range(n*n).map(()=>0);
  const step=[-n,1,n,-1];
  for(const line of lines)for(let j=1;j<line.length;j++){
    const u=line[j-1],v=line[j],dir=step.indexOf(v-u);
    net[u]|=1<<dir;
    net[v]|=1<<((dir+2)%4);
  }
  const initial=net.map((b,i)=>i===root?0:((i+1)*7+(a+2)*13+Math.floor(i/n))%4);
  return {n,root,net,step,initial};
}
function echoFlow(layout,turns){
  const {n,root,net,step}=layout;
  const masks=net.map((b,i)=>turnMask(b,turns[i]||0)),live=new Set([root]);
  for(const i of live){
    for(let d=0;d<4;d++){
      if(!(masks[i]&(1<<d)))continue;
      const j=i+step[d];
      if(j<0||j>=n*n||Math.abs(j%n-i%n)>1)continue;
      if(masks[j]&(1<<((d+2)%4)))live.add(j);
    }
  }
  return {masks,live,complete:live.size===net.length};
}
function circuitTile(i,d,flow){
  const {root,n}=d.layout,b=flow.masks[i],live=flow.live.has(i),anchor=i===root;
  const path=['M50 50V-2','M50 50H102','M50 50V102','M50 50H-2'].filter((p,j)=>b&(1<<j)).join('');
  const cap=(b&(b-1))===0;
  const title='第 '+(Math.floor(i/n)+1)+' 行，第 '+(i%n+1)+' 列，'+(anchor?'星光源点':(live?'已点亮':'未点亮')+'，点击旋转');
  return btn(`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${path}" class="border"></path><path d="${path}" class="wire"></path>
    <circle cx="50" cy="50" r="${anchor?25:cap?18:10}"/></svg>${anchor?'★':cap?'✦':''}`,
    'turnEcho:'+i,'echoTile '+(live?'lit ':'')+(anchor?'origin ':'')+(cap?'terminal ':'')+(i===d.last?'latest':''),
    'aria-label="'+title+'" '+disable(anchor||flow.complete||b===15));
}
function circuitContents(d,flow){
  const t=TALES[d.a],v=S.tales[d.a],n=t.n,lit=flow.live.size;
  const label=flow.complete?'星路已接通':'点亮星路';
  return `<div class="echoPlay" style="--bg:url('${sceneURL(AREAS[d.a].bg)}')">
    <div class="echoBoard" style="--size:${n}">${range(n*n).map(i=>circuitTile(i,d,flow)).join('')}</div>
    <div class="echoGuide">
      <div class="echoMascot">${art(ppic(t.id,flow.complete?2:0))}</div>
      <h2>${label}　${lit} / ${n*n}</h2>
      ${meter(lit,n*n,'energy')}
      <p>${flow.complete?t.invite:'让金色星星的光，沿着银色线路传到每一格。点击可顺时针旋转，星星本身固定。'}</p>
      <div class="buttons">${flow.complete?btn(S.pets[t.id]?'再次切磋':'切磋并结契','echoDuel:'+d.a,'btn gold big glint'):
        btn('复位','resetEcho','btn muted')+btn('帮我转一格','hintEcho','btn gold')}</div>
      <small>${flow.complete?'再次挑战不会重复发放首胜奖励。':d.practice?'重玩模式 · 结契进度已保留':v.solved?'已解开':'自动保存　·　不限步数与时间'}</small>
    </div></div>`;
}
Pages.echo=d=>{
  d.layout??=echoLayout(d.a);
  const v=S.tales[d.a];
  if(!d.turns)d.turns=!d.practice&&v.turns.length===d.layout.net.length?v.turns.slice():d.layout.initial.slice();
  d.turns[d.layout.root]=0;
  const flow=echoFlow(d.layout,d.turns);
  return frame('奇遇 · '+TALES[d.a].title,'bell',circuitContents(d,flow),
    {side:`<b>${AREAS[d.a].name}　·　${d.layout.n} × ${d.layout.n}</b>`});
};
function changeEcho(d,i,how){
  const prev=echoFlow(d.layout,d.turns);
  if(prev.complete)return;
  if(how==='reset'){d.turns=d.layout.initial.slice();d.last=null}
  else{
    const k=how==='hint'?d.layout.net.findIndex((b,j)=>prev.masks[j]!==b):i;
    if(k<0||k===d.layout.root)return;
    d.turns[k]=how==='hint'?0:(d.turns[k]+1)%4;d.last=k;
  }
  const v=S.tales[d.a],flow=echoFlow(d.layout,d.turns);
  if(!d.practice){
    v.turns=d.turns.slice();
    if(flow.complete){
      v.solved=true;
      message('点亮了「'+TALES[d.a].title+'」的星路。');
    }
    saveData();
  }
  if(flow.complete)Music.fx('level');
  else if(flow.live.size>prev.live.size)Music.fx('coin');
  $('.view-echo .panelBody').innerHTML=circuitContents(d,flow);
  if(d.last!=null&&!flow.complete){
    const tile=$('.echoTile.latest');
    if(how!=='hint'&&!S.settings.reduced)tile.querySelector('svg').animate([{rotate:'-90deg'},{rotate:'0deg'}],{duration:160,easing:'ease-out'});
    if(how==='hint')toast('已调好发光边框内的这一格。','bell');
  }
}
Object.assign(ACT,{
  taleBook:()=>openPage('quests',{tab:3}),
  tale:openTale,
  untrackTale:a=>{
    S.tales[a].started=false;dismiss();commit('已暂停追踪，进度保留在奇遇手札。');
  },
  trackTale:a=>{
    if(a>openArea())return;
    const v=S.tales[a];v.started=true;
    closeAll(false);scene(a);saveData();toast('找一找散落在景物中的三个金色音符。','bell');
  },
  noteAt:(a,j)=>{
    const t=TALES[a],v=S.tales[a];
    if(a!==S.area||!v.started||v.found&(1<<j))return;
    const [x,y,n,s]=t.clues[j];
    approach(x,y,()=>{
      if(a!==S.area||!v.started||v.found&(1<<j))return;
      v.found|=1<<j;commit();Music.fx('coin');
      popup(n,`<div class="echoFragment">${art(ppic(t.id,0))}<p>${s}</p></div>
        <div class="center">${range(3).map(k=>`<span class="echoToken ${v.found&(1<<k)?'filled':''}">♪</span>`).join('')}</div>
        <div class="buttons">${v.found===7?btn('稍后再解','dismiss','btn muted')+btn('点亮星路','echoBoard:'+a,'btn gold big'):btn('继续寻找　'+notesFound(v)+' / 3','dismiss','btn gold')}</div>`,'echoFound');
    });
  },
  echoBoard:a=>{
    if(a>openArea()||S.tales[a].found!==7)return;
    openPage('echo',{a,practice:S.tales[a].solved});
  },
  echoDuel:a=>{
    if(!allowedBattle('tale',a))return;
    preview('tale',a,a,current()?.name==='echo'?'replace':'push');
  },
  turnEcho:i=>changeEcho(current().data,i,'turn'),
  resetEcho:()=>changeEcho(current().data,0,'reset'),
  hintEcho:()=>changeEcho(current().data,0,'hint')
});

;
'use strict';
// Progress is derived from the campaign. There is no second set of story rewards.
const FOLIOS=[
 ['序章','等风的早晨',[
  ['希娅','嗨，{name}！我还以为你也睡过头了。今早大家都迟到了，只有这三个小家伙准时来报到。'],
  ['希娅','你听，平时这个点儿，山那边也听得见广场的钟。可我在这儿站了好久，只听见风声。'],
  ['希娅','先去青芽森境看看吧。船票？驭灵师带着伙伴，走到哪儿都不用船票！']]],
 ['第一章','树根下的第一个音',[
  ['栀子','慢一点。看见它翅膀上的伤了吗？我刚才替它擦了药，可它一直不肯松开爪子。'],
  ['你','放心。我们不敲钟。你愿意把那封信给我看看吗？'],
  ['旅途手记','它用尾巴把信推过来。铜片上的金线爬过树根，向海湾游去。小龙想了想，跟上了我的脚步。']]],
 ['第二章','海底的摇篮曲',[
  ['旅途手记','海里没有风。星驹踩着一条光做的桥，走到钟前，轻轻哼了一句。'],
  ['你','这支曲子我听过。希娅收帆的时候，总唱到这里就不唱了。'],
  ['旅途手记','第二枚音瓣从裂缝里飘了出来，热得我险些松手。掌心留下一道浅浅的齿轮印。']]],
 ['第三章','红羽记得的事',[
  ['阿锤','嘘，别碰那根羽毛。你仔细听，炉火里还有一个人在说话。'],
  ['旧日的船长','睡吧。等你睡醒了，我就把最后那句歌教给你。咱们一起唱给希娅听。'],
  ['旅途手记','齿轮终于往前走了一格。希娅踮起脚，想把那人的样子看得再清楚些。火里只剩一句“弦月，别等我”。']]],
 ['第四章','隔着极光的灯',[
  ['弦月','十年前她说，只要船回来了，这盏灯就能熄。你瞧，我都换过三十根灯芯了。'],
  ['你','那边也有钟楼……等等，倒挂的广场上，有人朝我们挥手！'],
  ['旅途手记','小龙仰起头。风从两个世界的接缝吹过，灯焰弯了一下，稳稳地亮了起来。']]],
 ['第五章','十年后，见到你',[
  ['墨翼','那封“别再敲钟了”的信，是我写的。我怕第五声一响，她就又得在门外等一年。'],
  ['永夜龙皇','我知道。我也害怕过。可你听，云门外的脚步还在，门这边的朋友也越来越多了。'],
  ['墨翼','那就让我来唱最后一句吧。哪怕只剩一小会儿，也请大家听一听。']]],
 ['尾声','第六声，回家',[
  ['旅途手记','五声过去。安静了一小会儿。有人在云的另一边，接住了小龙唱出的最后一个音。'],
  ['希娅','我数过了。两艘船，六枚音瓣，还有……妈妈。'],
  ['旅途手记','我第一次听完这支歌。最后一句很短，只有四个字。欢迎回家。']]]
];
const lastFolio=()=>progress()===STORY.length?6:Math.floor(progress()/5);
function folioIndex(){
  const last=lastFolio();
  return `<section class="folioShelf">
    ${FOLIOS.map(([chapter,name],i)=>{
      const lock=i>last;
      return btn(`<span>${art(lock?AREAS[Math.min(i,5)].bg:'folio'+i)}${lock?glyph('lock',40):''}</span>
        <div><b>${chapter}</b>${lock?'通过 '+Math.min(i,5)+'-5 解锁':name}${glyph('right',19)}</div>`,
        lock?'storyRoute:'+Math.min(i,5)*5:'folio:'+i,'folioTile '+(lock?'locked':'')+(i?'':' coverTile'));
    }).join('')}</section>`;
}
function folioButton(d,end=false){
  if(!end)return '下一句';
  if(d.route==='begin')return '去冒险';
  if(d.route==='continue')return '下一章';
  if(d.i===6)return '看结局';
  return d.i<lastFolio()?'下一幅':'读 完';
}
function folioCaption(d){
  const [part,title,lines]=FOLIOS[d.i],idx=d.line,[who,words]=lines[idx];
  return `<div class="folioLabel"><span>${part}</span><b>${title}</b></div>
    <div class="folioWords" aria-live="polite"><h2>${who==='你'?esc(S.name):who}</h2>
      <p>${esc(words.replace('{name}',()=>S.name))}</p></div>
    <div class="folioFooter">
      <div class="folioDots">${lines.map((_,i)=>btn('', 'folioLine:'+i,i===idx?'now':'','aria-label="第 '+(i+1)+' 句"')).join('')}</div>
      ${btn(folioButton(d,idx===lines.length-1)+glyph('right',21),'folioNext','btn gold big')}
    </div>`;
}
Pages.folio=d=>{
  d.i=clamp(d.i??0,0,lastFolio());d.line??=0;
  Music.theme('memory');onPageLeave=()=>worldTheme();
  return `<section class="folioView">
    ${btn(art('folio'+d.i,'folioArt',FOLIOS[d.i][1]),'folioNext','artFrame','aria-label="继续阅读"')}
    <div class="folioControl">
      ${roundBtn('back','back','返回','dark')}
      <span class="spacer"></span>
      ${btn(glyph('eye',20)+' 欣赏插画','folioFocus','folioCommand')}
      ${btn((d.route?'跳过':'返回手记')+glyph('skip',19),'folioSkip','folioCommand')}
    </div>
    <div class="folioCaption">${folioCaption(d)}</div></section>`;
};
function folioFinish(d){
  if(d.route==='begin'||d.route==='continue'){
    const chapter=d.route==='begin'?1:d.i+1;
    if(stack.at(-2)?.name==='adventure'){stack.at(-2).data.chapter=chapter;previous()}
    else openPage('adventure',{chapter},'replace');
    return;
  }
  if(d.route==='ending'||d.i===6)return openPage('ending',{},'replace');
  previous();
}
function folioKeys(e){
  if(e.ctrlKey||e.altKey||e.metaKey||e.target.matches('input,textarea'))return false;
  const quiet=$('.folioView')?.classList.contains('quiet');
  if(e.key==='Escape'&&quiet){e.preventDefault();ACT.folioFocus();return true}
  const key=e.key;
  if(!['ArrowLeft','ArrowRight',' ','h','H'].includes(key))return false;
  if(key===' '&&e.target.tagName==='BUTTON'&&!quiet)return false;
  e.preventDefault();if(e.repeat)return true;
  if(quiet||key==='h'||key==='H')ACT.folioFocus();
  else if(key==='ArrowLeft'){
    const d=current().data;
    if(d.line>0)ACT.folioLine(d.line-1);
    else if(!d.route&&d.i>0)openPage('folio',{i:d.i-1,line:2},'replace');
  }else ACT.folioNext();
  return true;
}
Object.assign(ACT,{
  gallery:()=>openPage('journal',{tab:3}),
  folio:(i,route='')=>{if(i<=lastFolio())openPage('folio',{i,route})},
  folioFocus:()=>{
    const node=$('.folioView'),quiet=node.classList.toggle('quiet');
    $('.artFrame',node).setAttribute('aria-label',quiet?'显示文字':'继续阅读');
    if(quiet)toast('点击画面恢复文字。');
  },
  folioLine:i=>{
    const d=current().data;d.line=i;
    $('.folioCaption').innerHTML=folioCaption(d);
  },
  folioNext:()=>{
    const d=current().data;
    if($('.folioView').classList.contains('quiet'))return ACT.folioFocus();
    if(d.line<FOLIOS[d.i][2].length-1)return ACT.folioLine(d.line+1);
    if(d.route==='begin'||d.route==='continue'||d.i>=lastFolio())return folioFinish(d);
    if(d.i===5)Music.fx('bell');
    openPage('folio',{i:d.i+1,route:d.route},'replace');
  },
  folioSkip:()=>{
    const d=current().data;
    if(d.route)folioFinish(d);
    else if(stack.at(-2)?.name==='journal')previous();
    else openPage('journal',{tab:3},'replace');
  }
});

;
'use strict';
// Offline versus mode. No profile names, inventory or save bytes enter a team code.
const sideName=i=>i?'红方':'蓝方';
const SPAR_LEVEL=30;
const SPAR_TACTIC=3;
const sparTraining=TACTICS.map(()=>SPAR_TACTIC);
const fieldOf=(ids,tact)=>({tact,team:range(9).map(i=>ids[TACTICS[tact][3].indexOf(i)]??null)});
const homeSpar=side=>side?fieldOf([13,21,23,15,19],3):fieldOf([20,16,1,22,18],0);
function codeCheck(chars){
  let v=3;
  for(const c of chars)v=(v*43+c.charCodeAt(0))%997;
  return v.toString(36).padStart(2,'0').toUpperCase();
}
// 0 stays an empty square. The first 24 ids retain the original A through X.
const SPAR_CODES='ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789+';
function teamCode(plan){
  if(plan.team.some(id=>id>=SPAR_CODES.length)){
    const word=plan.team.map(id=>(id===null?0:id+1).toString(36).padStart(2,'0')).join('').toUpperCase();
    const core=(plan.tact+1)+word;
    return 'XL2-'+core.slice(0,1)+'-'+word.match(/.{6}/g).join('-')+'-'+codeCheck(core);
  }
  const layout=plan.team.map(id=>id===null?'0':SPAR_CODES[id]).join('');
  const core=(plan.tact+1)+layout;
  return 'XL1-'+core.slice(0,4)+'-'+core.slice(4,7)+'-'+core.slice(7)+'-'+codeCheck(core);
}
function parseTeamCode(text){
  if(typeof text!=='string'||text.length>64)return null;
  const code=text.toUpperCase().replace(/[\s-]/g,'');
  const v2=/^XL2[1-8][0-9A-Z]{20}$/.test(code);
  if(!v2&&!/^XL1[1-8][0-9A-Z+]{9}[0-9A-Z]{2}$/.test(code))return null;
  if(codeCheck(code.slice(3,-2))!==code.slice(-2))return null;
  const team=v2?code.slice(4,-2).match(/../g).map(c=>c==='00'?null:parseInt(c,36)-1):
    [...code.slice(4,-2)].map(c=>c==='0'?null:SPAR_CODES.indexOf(c));
  const ids=team.filter(v=>v!==null);
  if(ids.length!==5||new Set(ids).size!==5||ids.some(id=>!SPECIES[id]))return null;
  return {tact:Number(code[3])-1,team};
}
const getSparPlan=i=>parseTeamCode(S.spar[i])||homeSpar(i);
function sparUnits({team,tact},side){
  return ORD.filter(i=>team[i]!==null).map(i=>unit(team[i],{lv:SPAR_LEVEL,t:2},i,side,{tact,training:sparTraining}));
}
function sparEffect(i){
  const [,attr,,,base,level]=TACTICS[i];return attr+' +'+(base+(SPAR_TACTIC-1)*level)+(i===5?'':'%');
}
function randomSpar(){
  const take=role=>choose(SPECIES.filter(c=>role.includes(c.role))).id;
  const ids=[take(['守卫']),take(['强攻','奇袭']),take(['治愈','辅助'])];
  while(ids.length<5)ids.push(choose(range(SPECIES.length).filter(i=>!ids.includes(i))));
  return fieldOf(ids,choose(range(TACTICS.length)));
}
function makeSpar(){
  const plans=[getSparPlan(0),getSparPlan(1)];
  return {kind:'spar',name:'同屏对战',i:0,title:'自由切磋',plans,enemies:sparUnits(plans[1],1),
    skillTip:'双方自动行动。点击任一精灵可暂停查看状态。',fixed:{rules:{rounds:20}},scene:'arena',lv:SPAR_LEVEL,guard:-1};
}
function startSpar(){
  if(current()?.name!=='spar'||F)return;
  const enc=makeSpar();
  startBattle(enc,sparUnits(enc.plans[0],0));
}
function finishSpar(f,result){
  const d=current().data,duel=f.duel,champ=result.win?0:duel.team(0).length?null:1;
  if(champ!==null)d.score[champ]++;
  const mark=champ===null?'平 局':sideName(champ)+'获胜';
  const accounted=u=>(duel.dealt[u.key]||0)+(duel.healed[u.key]||0);
  const host=el('result');host.hidden=false;
  host.innerHTML=`<div class="resultPanel sparResult">
    <div class="resultCrest">${art('trophy')}<h1>${mark}</h1></div>
    <div class="resultCaption">自由切磋　·　${result.round} 回合　·　${sideName(duel.initiative)}先手</div>
    <div class="scoreTabs">${[0,1].map(k=>{
      const best=duel.all.filter(u=>u.side===k).sort((a,b)=>accounted(b)-accounted(a))[0];
      return `<section><h2>${sideName(k)}　${d.score[k]} 胜</h2>${art(ppic(best.id,2))}
        <h3>${titleOf(best)}</h3><small>伤害 ${fmt(duel.dealt[best.key]||0)}　治疗 ${fmt(duel.healed[best.key]||0)}</small></section>`;
    }).join('')}</div>
    <p class="tip">本轮比分保留到离开对战页。双方阵容已保存，不计入主线战绩。</p>
    <div class="buttons">${btn('返回布阵','bt:return','btn muted')}${btn('战况','bt:report','btn')}${btn('再战一局','bt:retry','btn gold big')}</div>
  </div>`;
  Music.fx('win');
}
function sparRules(){
  popup('自由切磋',`<div class="helpText">
    <p>两位玩家可以在这台设备上分别调整红蓝双方，也可以独自练习。每队选 5 位不同的伙伴，双方可用同一种精灵。</p>
    <p>试用全部 ${SPECIES.length} 种最终形态，统一 Lv.${SPAR_LEVEL}，无刻印与羁绊加成。战术统一 Lv.${SPAR_TACTIC}。战斗全自动，先手值相同时随机决定先攻。</p>
    <p>使用阵容码，就能在另一台设备上还原同一套布阵。导入前可预览，阵容码只含站位、精灵种类和战术。</p>
    <p>双方的阵容会单独保存。这里不消耗物品，也不发放奖励，试用精灵不会计入图鉴。</p></div>
    <div class="buttons">${btn('明白了','dismiss','btn gold')}</div>`,'wider');
}
Pages.spar=d=>{
  d.score??=[0,0];
  const teams=[getSparPlan(0),getSparPlan(1)],groups=teams.map(sparUnits),speeds=groups.map(speedOf);
  const lead=speeds[0]===speeds[1]?'同速 · 随机先手':sideName(Number(speeds[0]<speeds[1]))+'先手';
  const board=k=>`<article class="versusTeam team${k}">
    <div class="between"><h3>${sideName(k)}　${TACTICS[teams[k].tact][0]}</h3>${powerTag(rating(groups[k]))}<span>先手值 ${speeds[k]}</span></div>
    ${gridMarkup(teams[k].team,null,'ignore',2,!!k,true)}
    <div class="buttons">${btn('阵容码','teamKey:'+k,'btn muted')}${btn('随机阵容','randomSide:'+k,'btn')}${btn(sideName(k)+'布阵','sparEdit:'+k,'btn gold')}</div></article>`;
  return frame('云端试炼','trophy',`<div class="trialWrap">${trialTabs(5)}
    <div class="trialInside sparRoom">
      ${board(0)}
      <aside class="referee">
        <strong>VS</strong>
        <b>${d.score[0]} <em>∶</em> ${d.score[1]}</b><span>${lead}</span>
        ${btn(glyph('play',21,'filled')+' 对战','sparStart','btn gold big glint')}
        ${btn(glyph('swap',18)+' 换边','sparSwap','btn muted small')}
        <small>自动战斗<br>不消耗物品</small>
      </aside>
      ${board(1)}
    </div></div>`,{cls:'wide',side:'全精灵试用　·　Lv.'+SPAR_LEVEL+'　·　双方可轮流调整'+btn(glyph('help',20)+' 规则','sparRules','btn muted small')});
};
Pages.sparEdit=d=>{
  const {plan,sel,side}=d,team=plan.team,act=plan.tact,pet=SPECIES[sel],units=sparUnits(plan,side);
  return frame(sideName(side)+'布阵','formation',`<section class="sparPlan">
    <div class="between">${btn('换战术 '+glyph('down',19),'sparPatterns','btn small muted')}<b>${TACTICS[act][0]}　Lv.${SPAR_TACTIC}</b>${tag(sparEffect(act),'warm')}</div>
    <div class="rowLabels"><span>后排</span><span>中排</span><span>前排 ${glyph('right',17)}</span></div>
    ${gridMarkup(team,sel,'sparSlot',2)}
    <div class="buttons">${btn('撤销改动','sparRevert','btn muted')}${btn('随机一队','sparShuffle','btn')}${btn('确定布阵','sparDone','btn gold big')}</div>
  </section>
  <section class="sparReserve">
    <div class="between"><h3>借用精灵　${SPECIES.length} 种</h3><span>点选后替换，或直接拖到格子</span></div>
    <div class="sparMembers">${SPECIES.map((m,id)=>btn(`${art(ppic(id,2))}${attribute(m.e,'mini')}<span>${pname(id,2)}</span>${team.includes(id)?'<b>战</b>':''}`,
      'sparSelect:'+id,'reserveCard el'+m.e+(sel===id?' chosen':''),'data-drag="'+id+'"')).join('')}</div>
    <div class="sparNote soft">${pet?
      `<div><b>${pname(sel,2)} · ${pet.skill}</b>${tag(pet.role)}</div><p>${pet.effect}</p>`:
      `<b>每队 5 位伙伴</b><p>调整时一律以向右出战的视角显示。红方进入对战后会自动镜像。</p>`}</div>
  </section>`,{cls:'wide',side:powerTag(rating(units))+'<b>先手值 '+speedOf(units)+'</b>'+btn('克制关系','elements','btn small muted')});
};
function sparMove(id,slot){
  const d=current().data,{team}=d.plan,from=team.indexOf(id);
  if(from===-1&&team[slot]===null)return toast('已满五名伙伴，请选择一位阵中成员替换。');
  if(from!==-1)team[from]=team[slot];
  team[slot]=id;d.sel=null;refresh();Music.fx('guard');
}
function sparPatterns(){
  const d=current().data;
  popup('选择战术',`<div class="sparTactics">${TACTICS.map(([name,,,pattern],i)=>
    btn(`<span class="miniGrid">${range(9).map(k=>`<i class="${pattern.includes(k)?'in':''}"></i>`).join('')}</span>
      <span><b>${name}</b><small>${sparEffect(i)}</small></span>${i===d.plan.tact?glyph('check',20):''}`,
      'sparPattern:'+i,i===d.plan.tact?'active':'')).join('')}</div>
    <p>切换时会自动排列站位。随后仍可自由调整。</p>`,'wider');
}
function showCode(side){
  const v=teamCode(getSparPlan(side));
  popup(sideName(side)+'阵容码',`<div class="keyRows">
    <label for="formationCode">本队阵容码</label><div> <input readonly id="formationCode" value="${v}" spellcheck="false">
    ${btn('复制','copyTeamKey','btn small')}</div>
    <small>只记录精灵、站位与战术。不包含昵称、背包或主线进度。</small>
    <label for="challengeCode">导入一套阵容</label><div><input id="challengeCode" type="text" autocapitalize="characters" autocomplete="off" placeholder="粘贴阵容码" maxlength="64" spellcheck="false">
    ${btn('预览','readTeamKey:'+side,'btn small gold')}</div>
    <p id="codeStatus" role="status">确认前不会改变对战设置。</p>
    <div id="codePreview" hidden></div></div>`,'wider');
  const input=el('challengeCode');
  input.addEventListener('input',()=>{el('codePreview').hidden=true;el('codeStatus').textContent='确认前不会改变对战设置。'});
  input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();readTeamKey(side)}});
  el('formationCode').addEventListener('click',e=>e.target.select());
}
function readTeamKey(side){
  const plan=parseTeamCode(el('challengeCode').value),status=el('codeStatus'),preview=el('codePreview');
  preview.hidden=true;
  if(!plan){status.textContent='无法识别阵容码。请检查是否漏了字符或重复选择了精灵。';return}
  const units=sparUnits(plan,side);
  status.textContent=TACTICS[plan.tact][0]+'　·　战力 '+fmt(rating(units))+'　·　先手值 '+speedOf(units);
  preview.innerHTML=`<div class="lineupIcons">${units.map(u=>art(ppic(u.id,2),'',titleOf(u))).join('')}</div>
    ${btn('应用到'+sideName(side),'applyTeamKey:'+side,'btn gold')}`;
  preview.hidden=false;
}
Object.assign(ACT,{
  sparStart:startSpar,sparRules,sparPatterns,teamKey:showCode,readTeamKey,
  sparSwap:()=>{
    S.spar=[teamCode(getSparPlan(1)),teamCode(getSparPlan(0))];current().data.score.reverse();commit();
  },
  randomSide:i=>{S.spar[i]=teamCode(randomSpar());commit()},
  sparEdit:side=>openPage('sparEdit',{side,sel:null,plan:getSparPlan(side)}),
  sparSelect:id=>{const d=current().data;d.sel=d.sel===id?null:id;refresh()},
  sparSlot:slot=>{
    const d=current().data;
    if(d.sel===null){d.sel=d.plan.team[slot];refresh();return}
    sparMove(d.sel,slot);
  },
  sparRevert:()=>{const d=current().data;d.sel=null;d.plan=d.pier?pierCopyPlan(d.original):getSparPlan(d.side);refresh()},
  sparShuffle:()=>{const d=current().data;d.sel=null;d.plan=randomSpar();refresh()},
  sparPattern:i=>{
    const d=current().data,p=d.plan,ids=ORD.map(k=>p.team[k]).filter(id=>id!==null);
    const role=id=>['守卫','强攻','奇袭','灵术','辅助','治愈'].indexOf(SPECIES[id].role);
    ids.sort((a,b)=>role(a)-role(b));d.plan=fieldOf(ids,i);d.sel=null;dismiss();refresh();
  },
  sparDone:()=>{
    const d=current().data;
    if(d.pier)return pierEdited(d);
    S.spar[d.side]=teamCode(d.plan);saveData();previous();
  },
  copyTeamKey:async()=>{
    const node=el('formationCode');node.focus();node.select();
    try{await navigator.clipboard.writeText(node.value);toast('已复制本队阵容码。')}
    catch{toast('已选中阵容码，请手动复制。')}
  },
  applyTeamKey:side=>{
    const plan=parseTeamCode(el('challengeCode').value);
    if(!plan||el('codePreview').hidden)return;
    S.spar[side]=teamCode(plan);dismiss();commit('已应用到'+sideName(side)+'。');
  }
});

;
'use strict';
const CROPS=[
  {name:'金麦田',ico:'wheat',seconds:35,cost:0,loot:{wheat:3,coin:120}},
  {name:'甜果树',ico:'plant',seconds:65,cost:90,loot:{fruit:5,clover:1}},
  {name:'虹晶花',ico:'shard',seconds:150,cost:220,loot:{shard:3,drink:1}}
];
function clockPage(fn){
  const id=setInterval(()=>{if(!isModal()&&!document.hidden)fn()},500);
  const old=onPageLeave;onPageLeave=()=>{clearInterval(id);old?.()};
}
const nestReady=()=>S.nest&&(S.nest.end<=Date.now()||S.nest.wins>=2);
function plot(i){
  const g=S.garden[i],x=29+21*i,y=i===1?74:68;
  const c=g?CROPS[g.crop]:null,r=g?Math.max(0,g.end-Date.now()):0;
  const plant=c?art(c.ico,'crop'):'<span class="startSeed">＋</span>';
  return btn(`<div class="soil"></div>${plant}<span class="cropTime">${!g?'播种':r>0?prettyTime(r):'收获'}</span>`,'plot:'+i,
    'gardenPlot '+(g?r>0?'seeded':'ripe':''),at(x,y,'--growth:'+(g?.end&&r?Math.max(.35,1-r/c.seconds/1150):1)));
}
function nestStatus(){
  if(!S.nest)return '放入精灵蛋';
  return nestReady()?'等待破壳':prettyTime(S.nest.end-Date.now());
}
Pages.home=()=>{
  clockPage(()=>{
    S.garden.forEach((g,i)=>{
      if(!g)return;
      const n=$('.gardenPlot[data-do="plot:'+i+'"]');
      if(!n)return;
      const t=Math.max(0,g.end-Date.now());n.classList.toggle('ripe',!t);
      n.style.setProperty('--growth',Math.max(.35,1-t/CROPS[g.crop].seconds/1150));
      $('.cropTime',n).textContent=t?prettyTime(t):'收获';
    });
    const nest=$('.nestTime');if(nest)nest.textContent=nestStatus();
  });
  const buddies=petList().filter(id=>id!==S.followed).slice(0,2);
  return `<section class="homeScene">
    ${mapTop('风车牧场','我的家园')}
    <div class="farmBudget">${budget('coin','wheat','clover')}${btn(art('home')+' 我的船舱'+dot(!S.day.claimed.includes(98)),'page:cabin','btn gold')}</div>
    ${roundBtn('close','close','关闭','cross mapExit')}
    ${marker('风铃野餐','page:camp',31,26,'sign','picnic')}
    ${marker('潮歌钓场','page:fishing',17,34,'sign','fish')}
    ${marker('返回广场','travel:0',53,28,'portal')}
    ${btn(`${art('egg')}<span><b>星纹孵化屋</b><small class="nestTime">${nestStatus()}</small></span>`,'page:nest','nestPortal')}
    ${S.garden.map((_,i)=>plot(i)).join('')}
    ${btn(art('hana')+nameplate('栀子','npcName'),'gardenGuide','gardenKeeper','title="查看牧场手册"')}
    ${buddies.map((id,i)=>btn(petIcon(id),'train:'+id,'gardenFriend f'+i)).join('')}
    <div class="farmInfo">${petIcon(S.followed)}<div><b>${pname(S.followed,S.pets[S.followed].t)} 的小院</b><p>点击土地播种，离开后作物也会生长。</p></div></div>
    <div class="farmTools">
      ${btn('批量播种','plot:all','btn muted')}
      ${btn('一键收获','harvestAll','btn gold')}
      ${btn(art('shop')+' 兑换','swapMarket','btn')}
    </div>
  </section>`;
};
function pickPlot(i){
  if(i==='all'||!S.garden[i]){
    const n=i==='all'?S.garden.filter(v=>!v).length:1;
    if(!n)return toast('土地都已经播种了。');
    popup('选择种子',`<p>本次播种 ${n} 块地</p>${CROPS.map((c,j)=>`<div class="seedLine"><div>${art(c.ico)}<span><b>${c.name}</b><small>${c.seconds} 秒成熟</small></span></div>
    <span>${amounts(c.loot)}</span>${btn(c.cost?amount('coin',c.cost*n):'免费播种','seed:'+i+':'+j,'btn gold',disable(c.cost*n>S.items.coin))}</div>`).join('')}
    <small class="tip">中间一栏是每块地的收成。</small>`,'wider');return;
  }
  const g=S.garden[i],r=g.end-Date.now(),c=CROPS[g.crop];
  if(r<=0)return harvest([i]);
  popup(c.name,`<div class="tip">还有 ${prettyTime(r)} 成熟，预计收获</div>${items(c.loot)}
    <p>使用一片四叶草，让这块地的作物立即成熟。</p>
    ${btn(art('clover')+' ×1 立即成熟　('+S.items.clover+')','grow:'+i,'btn gold',disable(!S.items.clover))}`);
}
function harvest(indexes){
  const ready=indexes.filter(i=>S.garden[i]&&S.garden[i].end<=Date.now());
  if(!ready.length)return toast('还没有成熟的作物。');
  const loot={};
  for(const i of ready){
    const c=CROPS[S.garden[i].crop];
    for(const [k,n] of Object.entries(c.loot))loot[k]=(loot[k]||0)+n;
    S.garden[i]=null;
  }
  countStat('harvest',ready.length);addItems(loot);commit();awarded('丰收啦',loot);
}
function hatch(){
  if(!nestReady())return;
  const pool=range(15).filter(i=>!S.pets[i]),growing=range(15).filter(i=>S.pets[i]?.bond<5);
  const id=choose(pool.length?pool:growing.length?growing:range(15));
  const level=Math.max(2,Math.min(20,progress()));
  const msg=gainPet(id,level);
  S.nest=null;countStat('hatch');message('孵化屋里诞生了'+pname(id)+'。');commit();
  revealPet(id,0,'破壳而出',msg);
}
Pages.nest=()=>{
  const ready=nestReady(),remaining=S.nest?S.nest.end-Date.now():0;
  const known=range(15).filter(id=>!S.pets[id]);
  if(S.nest&&!ready)clockPage(()=>{
    if(nestReady()){refresh();Music.fx('bell');return}
    el('nestTick').textContent=prettyTime(S.nest.end-Date.now());
    el('nestProg').style.width=clamp(100*(1-(S.nest.end-Date.now())/120000),0,100)+'%';
  });
  return frame('星纹孵化屋','egg',`<div class="hatchRoom">
    <div class="nestScene">
      <div class="nestGlow"></div>${art('egg','nestEgg '+(ready?'hatching':!S.nest?'ghostEgg':''))}
      <div class="nestControl">${!S.nest?`<h2>等待一位新伙伴</h2>${S.items.egg?btn('放入星纹蛋','eggIn','btn gold big glint'):btn('前往集市','getEgg','btn gold big')}`:
        ready?`<h2>听！它在敲蛋壳</h2>${btn('轻触破壳','hatch','btn big gold glint')}`:
        `<h2>正在孵化　<span id="nestTick">${prettyTime(remaining)}</span></h2>
          <span class="meter energy"><i id="nestProg" style="width:${clamp(100*(1-remaining/120000),0,100)}%"></i></span>
          <p>战斗胜利 ${S.nest.wins} / 2</p>
          <div class="row">${btn('去冒险','adventure','btn')}${btn(art('clover')+' ×2 立即孵化','boostEgg','btn gold',disable(S.items.clover<2))}</div>`}
      </div>
    </div>
    <div class="eggGuide"><h2>${known.length?'可能遇见的精灵':'羁绊孵化'}</h2>
      <p class="tip">放入一枚星纹蛋，等待两分钟或赢两场战斗即可破壳。优先孵出未结契的普通精灵，重复孵出会提升羁绊。</p>
      <div class="possible">${(known.length?known:range(15)).map(id=>btn(art(ppic(id,0)),'inspectDex:'+id,'',`title="${pname(id)}"`)).join('')}</div>
      <div class="spacer"></div><div class="tip">星纹蛋可通过首领战、试炼之塔和集市获得。</div>
      <div class="row">${btn('去试炼','page:trials','btn muted')}${btn('购买星纹蛋','getEgg','btn')}</div>
    </div></div>`,{cls:'narrow',side:budget('egg','clover','gem')});
};
Object.assign(ACT,{
  gardenGuide:()=>popup('栀子的牧场手册',`<p>麦穗可以免费种植，收获后到集市换成经验果、契约球或虹晶。<br>甜果树还会结出四叶草，可以让作物立即成熟，也可以加速孵化。</p>${btn('去孵化屋','page:nest','btn gold')}`),
  plot:pickPlot,
  seed:(i,j)=>{
    const num=i==='all'?range(3).filter(k=>!S.garden[k]):S.garden[i]?[]:[i];
    const c=CROPS[j];if(!num.length||!pay({coin:c.cost*num.length}))return;
    for(const k of num)S.garden[k]={crop:j,end:Date.now()+c.seconds*1000};
    dismiss();countStat('plant',num.length);commit('播种完成 · '+c.name,true,c.ico);
  },
  grow:i=>{
    if(S.garden[i]&&S.garden[i].end>Date.now()&&pay({clover:1}))S.garden[i].end=Date.now();
    dismiss();commit();
  },
  harvestAll:()=>harvest(range(3)),
  eggIn:()=>{
    if(S.nest||!pay({egg:1}))return;
    S.nest={end:Date.now()+120000,wins:0};Music.fx('bell');commit('已放入孵化屋。',true,'egg');
  },
  boostEgg:()=>{
    if(!S.nest||nestReady()||!pay({clover:2}))return;
    S.nest.end=Date.now();commit();hatch();
  },
  hatch,getEgg:()=>openPage('shop',{tab:1}),
  inspectDex:id=>openPage('dex',{id,form:0})
});

;
'use strict';
let fishingGame=null;
const netSize=()=>S.fish.filter(Boolean).length;
const fishRarity=val=>['','寻常','灵巧','珍稀','传说'][val];
function floatSVG(){
  return `<svg id="lineLake" viewBox="0 0 1440 810" preserveAspectRatio="none">
    <path id="pole" d="M1130 402 Q1005 232 836 227" stroke="#653c28" stroke-width="8" fill="none"/>
    <path d="M1130 400 Q1005 230 836 225" stroke="#f3bf67" stroke-width="3" fill="none"/>
    <path id="lineFloat" d="M836 227 Q749 315 630 401" fill="none" stroke="#e7f7ff" stroke-width="2"/>
  </svg>`;
}
Pages.fishing=()=>{
  const g=fishingGame={phase:'ready',elapsed:0,last:0,q:0,goal:0,streak:0,raf:0};
  current().after=()=>{
    if(fishingGame!==g)return;
    g.raf=requestAnimationFrame(fishLoop);Music.theme('field');
  };
  onPageLeave=()=>{
    if(fishingGame!==g)return;
    cancelAnimationFrame(g.raf);fishingGame=null;worldTheme();
  };
  return `<div class="fishScene">
    ${mapTop('潮歌钓场','海湾休闲')}
    <div class="lakeTools">${budget('shell','coin')}${btn(art('dex')+' 鱼类手册 '+netSize()+'/12','fishBook','btn muted')}${btn('兑换','swapMarket','btn gold')}</div>
    ${roundBtn('close','close','关闭','cross mapExit')}
    <div class="lakeSprites">
      ${range(7).map(j=>`<i style="--x:${8+j*8}%;--y:${25+[17,0,29,10,39,24,45][j]}%;--delay:-${(j+1)*3.23}s">${art('fish'+[0,1,3,4,0,2,7][j])}</i>`).join('')}
    </div>
    <div class="angler">${art(lookKey())}</div>${floatSVG()}
    <div class="fishPet">${petIcon(S.followed)}</div>
    <button id="lineBob" data-do="castLine" aria-label="浮漂"><i></i>${art('float')}<b>!</b></button>
    <div class="catchPad">
      <div class="between"><b id="fishText">点击抛竿，等待浮漂下沉</b><span id="fishCombo">连续钓获 0</span></div>
      <div id="aimStrip"><i class="targetFish"></i><i class="needle"></i></div>
      <small>鱼上钩后，在绿色区域收竿。命中金色中心，更容易遇见稀有鱼。</small>
    </div>
    ${btn(art('fish')+'<b>抛 竿</b><small>空格 / 点击</small>','castLine','fishAction','id="fishAction"')}
    <aside id="fishResult" hidden></aside>
  </div>`;
};
function fishPhase(g,phase){
  g.phase=phase;g.elapsed=0;const line=el('lineBob');
  line.className=phase;el('aimStrip').className=phase;
  $('#fishAction b').textContent=({ready:'抛 竿',wait:'等待中',catch:'收 竿',done:'再抛竿'})[phase];
  if(phase==='wait'){
    el('fishText').textContent='浮漂轻轻晃动，耐心等一等…';
    el('fishResult').hidden=true;
    g.wait=950+Math.random()*1550;
    g.goal=28+Math.random()*46;g.half=15-Math.min(5,Math.floor(g.streak/2));
    const band=$('#aimStrip .targetFish');band.style.left=g.goal+'%';band.style.width=g.half*2+'%';
    const x=23+Math.random()*30,y=35+Math.random()*26;
    line.style.left=x+'%';line.style.top=y+'%';
    el('lineFloat').setAttribute('d',`M836 227 Q777 243 ${x*14.4} ${y*8.1}`);
    Music.fx('tap');
  }else if(phase==='catch'){
    el('fishText').textContent='咬钩了！对准绿色区域收竿';
    Music.fx('fish');
  }
}
function fishLoop(t){
  const g=fishingGame;if(!g)return;
  const dt=g.last?clamp(t-g.last,0,74):0;g.last=t;
  if(!isModal()&&!document.hidden){
    g.elapsed+=dt;
    if(g.phase==='wait'&&g.elapsed>g.wait)fishPhase(g,'catch');
    if(g.phase==='catch'){
      const cycle=1340-Math.min(270,g.streak*23);
      g.q=(1-Math.abs((g.elapsed/cycle)%2-1))*100;
      $('#aimStrip .needle').style.left=g.q+'%';
      if(g.elapsed>cycle*6.1)fishEnd(g,false);
    }
  }
  g.raf=requestAnimationFrame(fishLoop);
}
function fishEnd(g,success,perfect=false){
  fishPhase(g,'done');
  g.streak=success?g.streak+1:0;
  const panel=el('fishResult');
  if(!success){
    el('fishText').textContent='鱼儿溜走了，再试一次吧！';
    Music.fx('close');panel.hidden=true;
  }else{
    const luck=Math.random();
    let tier=perfect?(luck<.16?4:luck<.6?3:luck<.9?2:1):(luck<.025?4:luck<.15?3:luck<.53?2:1);
    if(g.streak>0&&g.streak%6===0&&perfect)tier=4;
    const options=FISH.map(([,k],i)=>k===tier?i:null).filter(i=>i!==null);
    const notCaught=options.filter(i=>!S.fish[i]),id=choose(notCaught.length?notCaught:options),fresh=!S.fish[id];
    const prize={shell:FISH_PRICE[tier],coin:60*tier};
    if(perfect)prize.clover=1;
    if(fresh)prize.gem=tier*3;
    S.fish[id]++;countStat('fish');addItems(prize);
    if(fresh)message('鱼类手册新记录 · '+FISH[id][0]);
    saveData();
    el('fishText').textContent=perfect?'完美收竿！':'钓到了！';
    el('fishCombo').textContent='连续钓获 '+g.streak;
    panel.className='tier'+tier;panel.hidden=false;
    panel.innerHTML=`${art('fish'+id)}<div><b>${FISH[id][0]}</b>${tag(fishRarity(tier),'warm')}${fresh?tag('新发现','good'):''}
      <div>${amounts(prize)}</div></div>`;
    $('.lakeTools .budget').outerHTML=budget('shell','coin');
    $('.lakeTools [data-do="fishBook"]').innerHTML=art('dex')+' 鱼类手册 '+netSize()+'/12';
    Music.fx(fresh?'level':'coin');
  }
  el('fishCombo').textContent='连续钓获 '+g.streak;
}
function castLine(){
  const g=fishingGame;if(!g)return;
  if(g.phase==='ready'||g.phase==='done')fishPhase(g,'wait');
  else if(g.phase==='catch'){
    const error=Math.abs(g.q-g.goal);fishEnd(g,error<=g.half,error<=g.half*.35);
  }
}
function fishBook(){
  popup('海湾手册　'+netSize()+' / 12',`<div class="fishBook">${FISH.map(([name,tier],id)=>`<div class="tier${tier} ${!S.fish[id]?'unseenFish':''}">
    ${art('fish'+id)}<b>${S.fish[id]?name:'？？？'}</b>
    <small>${fishRarity(tier)}　× ${S.fish[id]}</small></div>`).join('')}</div>
    <p class="tip">首次发现奖励星钻。连续钓获逢第 6 条，完美收竿必遇传说鱼。</p>`,'wider fishBookHost');
}
Object.assign(ACT,{castLine,fishBook});

;
'use strict';
// Sixteen household objects and as many as four invited pets share a 7 x 4 floor.
const DECOR=[
  ['晚星沙发',null,218,'软得像云一样。偶尔还能在靠垫后面捡到几撮火红的绒毛。'],
  ['午后茶桌',null,147,'杯子还冒着热气。今天是谁给你沏的茶呢？'],
  ['晴日盆栽',null,181,'向着阳光伸出新叶，风车牧场的作物也长高了吧。','page:home','去牧场'],
  ['远航行李箱',null,133,'想带在身边的东西，都放在这里了。','page:bag','打开背包'],
  ['星空单人床',{coin:1350},210,'把耳朵贴在枕头上，能听到浮空港夜里的潮声。'],
  ['金盏落地灯',null,196,'第一次走夜路时，船长把这盏灯留在了你的窗前。'],
  ['云帆书柜',{coin:800},213,'最下面一格，塞满了你和精灵们的旅行记录。','page:journal','翻看手记'],
  ['猫耳懒人椅',{wheat:3},121,'每次想坐下去，都发现有个小家伙已经在这里睡熟了。'],
  ['远星望远镜',{coin:1050},177,'转动镜筒，风眼深处闪着一点蓝光。','page:flight','去穿云远征'],
  ['云海地球仪',null,163,'用手指轻轻一拨，五座浮岛依次转到你面前。','page:map','查看地图'],
  ['白帆船模型',{wheat:6},155,'帆船永远朝着下一座浮岛。','adventure','继续冒险'],
  ['铜摆座钟',{gem:30},224,'整点时会发出轻轻的叮咚声。','page:daily','签到'],
  ['星泡鱼缸',{shell:5},135,'鱼尾划开的涟漪，像潮歌海湾的小小缩影。','page:fishing','去钓场'],
  ['暖橘壁炉',{coin:2200},196,'窗外的风很冷。屋里有火、有茶，还有正等你回来的伙伴。'],
  ['月光钢琴',{gem:35},187,'三个琴键上还印着小小的爪印。','page:concert','去钟楼乐坊'],
  ['星星抱枕',{shell:9},117,'一颗从梦里偷偷跑出来的星星。它知道你最近做了什么梦。']
];
const cabinGuests=()=>S.cabin.spots.filter(i=>i!=null&&i>16);
const cabinCount=()=>S.cabin.spots.filter(i=>i!=null&&i<16).length;
const cabinName=i=>i<16?DECOR[i][0]:i===16?S.name:pname(i-17,S.pets[i-17].t);
const cabinPic=i=>i<16?'decor'+i:i===16?lookKey():wornKey(i-17,S.pets[i-17].t);
function roomReward(){
  const n=cabinCount(),g=cabinGuests().length;
  return {coin:160+n*45,fruit:Math.max(1,g),...(n>=8?{clover:2}:{}),...(n>=13?{drink:2}:{})};
}
function roomSlot(i,item,d){
  const row=Math.floor(i/7),col=i%7,y=43+row*12.3+Math.abs(3-col)**2*.5,x=50+(col-3)*(12.1+row*.77);
  const selected=d.edit&&item!==null&&d.pick===item;
  const v=d.visiting,room=v||S.cabin;
  const form=item>16?(v?v.forms[item-17]:S.pets[item-17].t):0;
  const h=(item===null?88:item<16?DECOR[item][2]:item===16?154:97+form*18)*(.92+row*.06);
  const style=at(x,y,'--size:'+h+'px;z-index:'+(row*9+col+10)+';--face:'+(room.flip.includes(item)?-1:1));
  const label=item===null?'空地':v?visitingItem(v,item).name:cabinName(item);
  const icon=item===null?glyph('plus',29):art(v?visitingItem(v,item).image:cabinPic(item),'roomArt');
  return btn(`<span class="rug"></span>${icon}${selected?'':item===16&&!d.edit?nameplate(esc(label),'myName'):''}`,(v?'palRoomSpot:':'roomSpot:')+i,
    'roomItem '+(item===null?'roomFree':item>16?'roomVisitor':item===16?'roomSelf':'')+(selected?' chosen':''),
    style+` data-room="${i}" title="${esc(label)}" aria-label="${esc(label)}　${row+1}行${col+1}列" ${d.edit&&item!==null?'data-decor="'+item+'"':''}`);
}
Pages.cabin=d=>{
  const r=S.cabin;d.edit??=false;d.pick??=null;
  const pick=d.pick,chosen=pick!==null,isInside=chosen&&r.spots.includes(pick);
  const inRoom=r.spots.map((item,i)=>item===null&&!d.edit?'':roomSlot(i,item,d)).join('');
  const got=S.day.claimed.includes(98);
  return `<section class="cabinScene ${d.edit?'editing':''}">
    ${mapTop('风铃号船舱',esc(S.name)+' 的小屋')}
    <div class="farmBudget">${budget('coin','gem','shell','wheat')}${roundBtn('help','roomHelp','查看船舱说明','dark')}</div>
    ${roundBtn('close','close','关闭','cross mapExit')}
    ${inRoom}
    <div class="roomFoot">
      <div class="roomHint">${chosen?art(cabinPic(pick)):' ' }
        <div><h3>${chosen?esc(cabinName(pick)):d.edit?'选择伙伴或家具':'今天也看得见云海'}</h3>
          <p>${chosen?isInside?'点格子换位，或直接拖动。':'选择一个空位放下。':d.edit?'拖动换位，点选后可翻转或收纳。':'已摆放 '+cabinCount()+' 件家具　·　入住伙伴 '+cabinGuests().length+' / 4'}</p>
        </div></div>
      <div class="row">
        ${d.edit?btn(glyph('swap',20)+' 翻转','roomFlip','btn muted',disable(!isInside))+
        btn(pick!=null&&pick>16?'请回':'收纳','roomStore','btn muted',disable(!isInside||pick===16)):
        btn(art('gift')+(got?'今日已领':'小屋礼物')+dot(!got),'roomBonus','btn aqua',disable(got))}
        ${btn(art('decor0')+' 家具店','roomShop','btn muted')}
        ${btn(art('pets')+' 邀请伙伴','roomGuests','btn')}
        ${btn(d.edit?'布置完成':'布置小屋','roomEdit','btn gold big')}
      </div>
    </div>
  </section>`;
};
function roomShop(){
  const r=S.cabin;
  popup('家具店　'+r.stock.length+' / 16',`<div class="shopPurse">${budget('coin','gem','shell','wheat')}</div>
    <div class="decorGrid">${DECOR.map(([name,cost],i)=>{
      const inside=r.spots.includes(i),bought=r.stock.includes(i);
      return btn(art('decor'+i)+`<span><b>${name}</b>${bought?tag(inside?'已摆放':'去布置',inside?'good':'warm'):amounts(cost,true)}</span>`,'roomChoose:'+i,'displayDecor '+(inside?'inside':'' ));
    }).join('')}</div>
    <p class="tip">点选已拥有的家具可调整位置。麦穗来自牧场，幻彩贝来自钓场。</p>`,'roomShop');
}
function roomGuests(){
  const g=cabinGuests();
  popup('邀请伙伴　'+g.length+' / 4',`<div class="guestGrid scroll" data-scroll>${petList().map(id=>{
    const inside=g.includes(id+17);
    return btn(petIcon(id)+`<span>${pname(id,S.pets[id].t)}</span>${inside?tag('已入住','good'):tag('邀请')}`,'invite:'+id,'inviteCard '+(inside?'inside':''),disable(!inside&&g.length>=4));
  }).join('')}</div><p class="tip">点选已入住的伙伴可请它回背包。出战和跟随不受影响。</p>
  ${btn('完成','dismiss','btn gold')}`,'roomShop');
}
function chooseDecor(id){
  const r=S.cabin;
  const begin=()=>{
    dismiss();Object.assign(current().data,{edit:true,pick:id});refresh();
  };
  if(r.stock.includes(id))return begin();
  const [name,cost]=DECOR[id];
  if(!canPay(cost))return toast('材料不足。麦穗可在牧场收获，幻彩贝可从钓场获得。');
  ask('带回小屋',`${art('decor'+id,'relicBig')}<b>${name}</b>${amounts(cost)}`,()=>{
    if(r.stock.includes(id)||!pay(cost))return;
    r.stock.push(id);Music.fx('coin');saveData();begin();
  },'兑换并布置','取消');
}
function moveRoomItem(id,index){
  const r=S.cabin,old=r.spots.indexOf(id);
  if(index<0||index>=28||!Number.isInteger(index))return;
  if(old<0&&!r.stock.includes(id))return;
  if(old<0&&r.spots[index]!==null)return toast('选择一块空地放下家具。');
  if(old>=0)r.spots[old]=r.spots[index];
  r.spots[index]=id;
  current().data.pick=id;countStat('arrange');Music.fx('coin');commit();
}
function roomSpot(index){
  const d=current().data,item=S.cabin.spots[index];
  if(d.edit){
    if(d.pick!==null&&d.pick!==item)return moveRoomItem(d.pick,index);
    d.pick=item===d.pick?null:item;refresh();return;
  }
  if(item===null)return;
  if(item===16)return openPage('profile');
  if(item>16){
    const id=item-17,c=SPECIES[id];
    popup(cabinName(item),`${art(cabinPic(item),'relicBig')}<p>${c.bio}</p><div class="buttons">
      ${btn('互动','roomPet:'+id,'btn aqua')}${btn('培养精灵','train:'+id,'btn gold')}</div>`);return;
  }
  const [n,,,desc,cmd,action]=DECOR[item];
  popup(n,`${art('decor'+item,'relicBig')}<p>${desc}</p><div class="buttons">${btn('移动家具','roomChoose:'+item,'btn muted')}${cmd?btn(action,cmd,'btn gold'):''}</div>`);
}
Object.assign(ACT,{
  roomShop,roomChoose:chooseDecor,roomSpot,roomGuests,
  roomEdit(){
    const d=current().data;d.edit=!d.edit;d.pick=null;refresh();
  },
  roomFlip(){
    const i=current().data.pick,r=S.cabin;
    if(i===null||!r.spots.includes(i))return;
    r.flip=r.flip.includes(i)?r.flip.filter(j=>j!==i):[...r.flip,i];commit();
  },
  roomStore(){
    const d=current().data,i=d.pick,r=S.cabin,index=r.spots.indexOf(i);
    if(i===null||i===16||index<0)return;
    r.spots[index]=null;d.pick=null;commit(i>16?'伙伴回到背包休息了。':'已收纳，可在家具店重新摆放。');
  },
  invite(id){
    const r=S.cabin,item=id+17,index=r.spots.indexOf(item);
    if(index>=0)r.spots[index]=null;
    else if(cabinGuests().length<4&&S.pets[id]){
      const pos=[15,18,12,24,22,10,19,9,20,4,6,8,27,7,11,3,14,23,26,0,1,2,5,13,16,17,21,25].find(j=>r.spots[j]===null);
      if(pos===undefined)return;
      r.spots[pos]=item;Music.fx('bell');
    }else return;
    current().data.pick=null;commit();roomGuests();
  },
  roomBonus(){
    rollover();if(S.day.claimed.includes(98))return;
    const pack=roomReward();S.day.claimed.push(98);addItems(pack);
    commit();awarded('小屋的礼物',pack,'<p>摆放更多家具，邀请更多伙伴，明天的礼物会更丰富。</p>');
  },
  roomPet(id){
    dismiss();Music.fx('heal');
    const node=$('[data-room="'+S.cabin.spots.indexOf(17+id)+'"]');
    if(!node)return;
    const ping=document.createElement('div');ping.className='roomHeart';ping.innerHTML=glyph('heart',38,'filled');node.append(ping);
    setTimeout(()=>ping.remove(),1400);
    toast(pname(id,S.pets[id].t)+choose(['轻轻蹭了蹭你的手。','打了个哈欠，又靠近了你。','拉着你看窗外飘过的云。','把最软的靠垫让给了你。']));
  },
  roomHelp:()=>popup('欢迎回家',`<div class="helpText">
    <p>点「布置小屋」，再选家具或伙伴。点另一格可换位，也可以直接拖动。选中后再次点击即可取消选择。</p>
    <p>家具店会保留收纳的物品，不必再次兑换。邀请最多四只精灵入住，不影响出战与跟随。</p>
    <p>每天可领一次小屋礼物。每件家具增加 45 金币，伙伴越多，经验果越多。摆放 8 件和 13 件时还有额外奖励。</p></div>
    <h3>当前每日礼物</h3>${amounts(roomReward())}${btn('知道了','dismiss','btn gold')}`)
});
let decorDrag=null;
document.addEventListener('pointerdown',e=>{
  const b=e.target.closest('[data-decor]');
  if(!b||e.button!==0||isModal()||decorDrag)return;
  decorDrag={b,start:point(e),id:+b.dataset.decor,ptr:e.pointerId,node:null,target:null};
});
document.addEventListener('pointermove',e=>{
  const d=decorDrag;
  if(!d||e.pointerId!==d.ptr)return;
  const p=point(e);
  if(!d.node&&Math.hypot(d.start.x-p.x,d.start.y-p.y)<12)return;
  if(!d.node){
    d.node=document.createElement('div');d.node.className='dragGhost furnitureDrag';
    d.node.innerHTML=art(cabinPic(d.id));el('game').append(d.node);d.b.classList.add('dragging');
  }
  d.node.style.cssText='left:'+p.x+'px;top:'+p.y+'px';
  d.target?.classList.remove('drop');
  d.target=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-room]');
  d.target?.classList.add('drop');
});
function endDecorDrag(e){
  const d=decorDrag;if(!d||e.pointerId!==d.ptr)return;
  decorDrag=null;if(!d.node)return;
  d.node.remove();d.b.classList.remove('dragging');d.target?.classList.remove('drop');
  const swallow=event=>{event.preventDefault();event.stopImmediatePropagation()};
  document.addEventListener('click',swallow,{capture:true,once:true});
  setTimeout(()=>document.removeEventListener('click',swallow,true),55);
  if(e.type==='pointerup'&&d.target&&d.b.isConnected&&current()?.name==='cabin')moveRoomItem(d.id,+d.target.dataset.room);
}
document.addEventListener('pointerup',endDecorDrag);
document.addEventListener('pointercancel',endDecorDrag);

;
'use strict';
// Four-lane rhythm game. The note chart also supplies the lead melody for the synthesiser.
// Each group of eight eighth-notes is one bar. A dot is a rest.
const SCORES=[
  {title:'广场的早晨',area:0,bpm:92,pet:0,kind:'轻松',keys:[60,64,67,69],root:[48,45,41,43,48,45,43,48],
    sheet:'0...1... 2...1... 0...2... 1....... 0...1... 2...3... 2...1... 0.......'},
  {title:'树叶里的信',area:1,bpm:100,pet:2,kind:'悠闲',keys:[62,64,67,71],root:[43,45,47,50,43,45,50,43],
    sheet:'0.1.2... 3...2... 0.1.2... 1....... 2.3.2... 1...0... 0.1.3.2. 2.......'},
  {title:'海风圆舞曲',area:2,bpm:106,pet:1,kind:'轻快',keys:[62,66,69,71],root:[50,47,43,45,50,47,45,50,43,45,47,50],
    sheet:'2.1.0... 1.2.3... 2.0.1... 0....... 0...1.2. 3.2.1... 2.3.2.1. 0....... 3.2.1.0. 1...2.1. 3.2.1... 0.......'},
  {title:'发条与火花',area:3,bpm:120,pet:9,kind:'热烈',keys:[60,63,67,70],root:[48,44,46,43,48,44,46,43,44,46,43,48],
    sheet:'0.0.12.. 1.1.23.. 2.1.0.1. 2...3... 0.0.12.. 1.1.23.. 2.1.2.3. 0....... 3.21..0. 2.10..1. 2.3.2.1. 0.......'},
  {title:'第六声回响',area:5,bpm:130,pet:17,kind:'华彩',keys:[60,64,67,72],root:[48,43,45,41,48,43,41,43,45,41,48,43,45,41,43,48],
    sheet:'0.12..3. 2.10..1. 2.3.2.1. 0...12.. 3.21..2. 1.02..1. 3.2.1.0. 2....... 1.23..2. 1.20..1. 0.12..3. 2...3.2. 0.12..3. 2.31..0. 2.3.21.. 0.......'}
].map((s,i)=>{
  const seq=s.sheet.replaceAll(' ',''),pulse=30000/s.bpm;
  const hits=[...seq].map((v,k)=>v==='.'?null:{lane:+v,at:k*pulse}).filter(Boolean);
  return {...s,i,hits,seq,pulse,duration:seq.length*pulse,award:{coin:400+i*150,gem:10+i*3,drink:i+1}};
});
const AIR_KEYS=['D','F','J','K'];
const BEAT_COLORS=[0,1,2,4];
const MUSIC_GOAL=60000;
const rankConcert=n=>n===100000?'SS':n>=92000?'S':n>=81000?'A':n>=70000?'B':n>=MUSIC_GOAL?'C':'再练练';
const beatStars=n=>Number(n>=MUSIC_GOAL)+Number(n>=81000)+Number(n>=92000);
const totalConcert=()=>total(S.tunes.map(o=>beatStars(o.best)));
let performing=null;
function concertLobby(d){
  d.song??=0;
  const s=SCORES[d.song],mark=S.tunes[d.song];
  return `<section class="musicRoom lobby">
  ${mapTop('钟楼乐坊','旋律收藏　'+totalConcert()+' / 15 星')}
  ${roundBtn('close','close','关闭','cross mapExit')}
  <div class="songBook">
    <div class="songMenu">
      <div class="between"><h2>云海组曲</h2>${roundBtn('help','recitalHelp','演奏说明','dark')}</div>
      ${SCORES.map((v,i)=>btn(`<div class="songIcon" style="--art:url('${sceneURL(AREAS[v.area].bg)}')">${art(ppic(v.pet,i>=3?1:0))}</div>
        <div><h3>${pad(i+1)}　${v.title}</h3><div class="row">${stars(beatStars(S.tunes[i].best))}<small>${v.kind}　·　${v.bpm} BPM</small></div></div>
        ${glyph('right',25)}`,'songPick:'+i,'songLine '+(i===d.song?'selected':''))).join('')}
    </div>
    <div class="songCover">
      <div class="songIllustration" style="--art:url('${sceneURL(AREAS[s.area].bg)}')">
        ${art(ppic(s.pet,2))}
        <div class="songBadge">${tag(s.kind,'warm')} <h2>${s.title}</h2>
          <small>${s.hits.length} 个音符　·　约 ${Math.ceil((s.duration+2680)/1000)} 秒</small></div>
      </div>
      <div class="songData"><div><small>最高得分</small><b>${fmt(mark.best)}</b></div><div><small>最高连击</small><b>${mark.chain}</b></div>
        <div><small>演奏次数</small><b>${mark.plays}</b></div></div>
      <div class="concertPrize"><b>${mark.best>=MUSIC_GOAL?'首次奖励已领取':'首次达到 60,000 分'}</b>${amounts(s.award)}</div>
      <p>音符到达金线时点按对应轨道，或按键盘上的 <b>D F J K</b>。${!S.settings.sfx&&!S.settings.music?'当前已静音。':''}</p>
      <div class="buttons">${btn('观摩','recital:1','btn muted big')}${btn(glyph('music')+' 开始演奏','recital:0','btn big gold glint')}</div>
    </div>
  </div></section>`;
}
function concertEnd(r){
  const s=r.s;
  const rating=rankConcert(r.score);
  return `<section class="musicRoom recitalEnd">
    <div class="concertResult">
      <small>钟楼乐坊　·　${s.title}${r.demo?'　/　观摩':''}</small>
      <h1>${r.demo?'演示结束':r.score>=MUSIC_GOAL?r.best===s.hits.length?'全 连 击 ！':'演 奏 完 成':'再 试 一 次'}</h1>
      ${stars(beatStars(r.score))}
      <div class="concertPoints"><span>${fmt(r.score)} <em>分</em></span><b>${rating}</b></div>
      <div class="concertDetails">${['完美','不错','错过','最高连击'].map((k,i)=>`<div><b>${[r.perfect,r.good,r.miss,r.best][i]}</b>${k}</div>`).join('')}</div>
      ${r.reward?`<div class="concertPrize"><b>${r.first?'首演达标':'合奏礼物'}</b>${amounts(r.reward)}</div>`:
        `<p>${r.demo?'观摩不会记录分数。下一曲，换你登台！':'达到 60,000 分可以领取奖励。试着等音符落到金线上再按。'}</p>`}
      <div class="buttons">${btn('返回选曲','concertExit','btn muted')}${s.i<4&&r.score>=MUSIC_GOAL&&!r.demo?btn('下一曲','nextTune','btn'):''}
        ${btn(r.demo?'开始演奏':'再次演奏','recital:0','btn gold big')}</div>
    </div>
  </section>`;
}
function stagePlay(d){
  const s=SCORES[d.song],r=performing={s,demo:!!d.demo,paused:false,ended:false,zero:performance.now()+2250,now:-2250,phase:-1,raf:0,
    combo:0,best:0,perfect:0,good:0,miss:0,score:0,notes:s.hits.map(n=>({...n})),pulses:0};
  current().after=()=>{
    Music.recital(true);r.zero=performance.now()+2200;
    r.notes.forEach((n,i)=>n.node=el('beat'+i));
    r.buttons=$$('.pressLane');r.raf=requestAnimationFrame(recitalLoop);
  };
  onPageLeave=()=>{
    cancelAnimationFrame(r.raf);
    if(performing===r)performing=null;
    Music.recital(false);
  };
  return `<section class="musicRoom playing">
    <div class="roomScore">
      <small>${r.demo?'自动演示　·　观摩':s.kind+'　·　'+s.bpm+' BPM'}</small>
      <h2>${s.title}</h2><span class="songBar">${meter(0,1,'energy')}</span>
      <strong id="beatScore">0</strong><span>目标　60,000</span>
    </div>
    <div class="concertPals">${art(ppic(s.pet,2))}<b>${pname(s.pet,2)}</b></div>
    <main class="musicStage" aria-label="演奏轨道">
      <div class="musicalLanes">
        ${AIR_KEYS.map((key,i)=>`<button class="pressLane el${BEAT_COLORS[i]}" type="button" data-play="${i}" aria-label="演奏 ${key}">
          <span class="catchLine"></span><span class="pianoKey">${art('rune'+BEAT_COLORS[i])}<strong>${key}</strong></span>
        </button>`).join('')}
        <div class="judgementLine"></div>
        ${r.notes.map((n,i)=>`<span class="fallingNote el${BEAT_COLORS[n.lane]}" style="left:${n.lane*25+12.5}%" id="beat${i}" hidden>${glyph('diamond',24,'filled')}</span>`).join('')}
      </div>
      <div class="beatJudge" id="beatJudge"></div>
      <div class="beatStart" id="beatStart">准 备</div>
    </main>
    <div class="beatStats">
      <span>连续命中</span><b id="beatCombo">0</b>
      <div><span>完美</span><b id="nPerfect">0</b></div>
      <div><span>不错</span><b id="nGood">0</b></div>
      <div><span>错过</span><b id="nMiss">0</b></div>
    </div>
    <div class="recitalKeys"><b>${r.demo?'观摩演奏':'点击轨道或按 D F J K'}</b>${btn(glyph('pause')+' 暂停','pauseTune','btn muted')}</div>
    <div class="beatPause" hidden><div class="smallBox"><h2>演奏暂停</h2>
      <p>继续时会倒数两秒。中途离开不会计分。</p>
      <div class="buttons">${btn('退出演奏','concertExit','btn muted')}${btn('继续演奏','pauseTune','btn gold')}</div></div></div>
  </section>`;
}
Pages.concert=d=>d.done?concertEnd(d.done):d.play?stagePlay(d):concertLobby(d);
function finishTune(r){
  if(r.ended||r!==performing)return;
  r.ended=true;
  const record=S.tunes[r.s.i];
  if(!r.demo){
    record.plays++;record.chain=Math.max(record.chain,r.best);
    r.first=record.best<MUSIC_GOAL&&r.score>=MUSIC_GOAL;
    record.best=Math.max(r.score,record.best);
    if(r.score>=MUSIC_GOAL){
      r.reward=r.first?r.s.award:{fruit:2,coin:120};
      addItems(r.reward);countStat('concert');Music.fx('win');
      if(r.first)message('与伙伴合奏了「'+r.s.title+'」，获得 '+fmt(r.score)+' 分。');
    }
    saveData();
  }
  current().data.done={s:r.s,perfect:r.perfect,good:r.good,miss:r.miss,score:r.score,best:r.best,first:r.first,reward:r.reward,demo:r.demo};
  refresh();
}
function beatJudge(r,n,grade){
  if(n.judged)return;
  n.judged=grade;n.node.hidden=true;
  r[grade]++;
  r.combo=grade==='miss'?0:r.combo+1;r.best=Math.max(r.best,r.combo);
  r.score=Math.round(100000*(r.perfect+r.good*.7)/r.s.hits.length);
  el('beatCombo').textContent=r.combo;
  el('beatScore').textContent=fmt(r.score);
  el('nPerfect').textContent=r.perfect;el('nGood').textContent=r.good;el('nMiss').textContent=r.miss;
  const judge=el('beatJudge');
  judge.className='beatJudge '+grade;
  judge.textContent={perfect:'完 美',good:'不 错',miss:'错 过'}[grade];
  judge.style.opacity=1;r.notice=r.now;
  if(!S.settings.reduced)judge.animate([{scale:.7},{scale:1.24,offset:.4},{scale:1}],{duration:160});
  if(grade==='perfect'&&!r.demo)Music.tone(r.s.keys[n.lane]+12,.17,.052);
}
function blinkLane(r,lane){
  const b=r.buttons[lane];b.classList.add('glowing');b.until=r.now+115;
}
function playLane(lane){
  const r=performing;if(!r||r.demo||r.paused||r.ended||r.resuming)return;
  const t=performance.now()-r.zero;
  blinkLane(r,lane);
  const near=r.notes.filter(n=>!n.judged&&n.lane===lane&&Math.abs(n.at-t)<=196).sort((a,b)=>Math.abs(a.at-t)-Math.abs(b.at-t))[0];
  if(near)beatJudge(r,near,Math.abs(near.at-t)<=98?'perfect':'good');
  else if(t>0){r.combo=0;el('beatCombo').textContent=0}
}
function musicStep(r,i){
  const {s}=r,k=s.seq[i],root=s.root[Math.floor(i/8)];
  if(i%8===0)Music.tone(root-12,1.8,.11,'triangle');
  if(i%2===0)Music.tone(root+[0,7,12,7][i%8/2],.65,.064,'triangle');
  if(i%4===0)Music.tone(35,.09,.06,'triangle');
  if(k!=='.'){
    const lead=s.keys[+k];Music.tone(lead+12,.67,.138);
    Music.tone(lead+24,.29,.018);
  }
}
function recitalLoop(time){
  const r=performing;if(!r||r.ended)return;
  if(!r.paused&&!document.hidden){
    const start=el('beatStart');
    if(r.resuming){
      const wait=r.resuming-time;
      if(wait>0){start.hidden=false;start.textContent=Math.ceil(wait/1000);r.raf=requestAnimationFrame(recitalLoop);return}
      r.resuming=0;r.zero=time-r.now;
    }
    r.now=time-r.zero;
    const t=r.now,s=r.s;
    start.hidden=t>=-220;
    if(t<0)start.textContent=t<-1700?'准 备':t<-930?'2':'1';
    while(r.pulses<s.seq.length&&r.pulses*s.pulse<=t)musicStep(r,r.pulses++);
    for(const b of r.buttons)if(b.until<t)b.classList.remove('glowing');
    for(const n of r.notes){
      if(n.judged)continue;
      const p=t-n.at;if(p< -1790)break;
      if(r.demo&&p>=0){blinkLane(r,n.lane);beatJudge(r,n,'perfect');continue}
      if(p>196){beatJudge(r,n,'miss');continue}
      n.node.hidden=false;n.node.style.top=(78+p*.045)+'%';
    }
    if(t-r.notice>540)el('beatJudge').style.opacity=0;
    $('.songBar .meter i').style.width=clamp(100*t/s.duration,0,100)+'%';
    if(t>=s.duration+480){finishTune(r);return}
  }
  r.raf=requestAnimationFrame(recitalLoop);
}
function pauseTune(){
  const r=performing;if(!r||r.ended)return;
  r.paused=!r.paused;
  $('.beatPause').hidden=!r.paused;
  if(!r.paused)r.resuming=performance.now()+1800;
}
function concertKeys(e){
  if(!performing||e.ctrlKey||e.metaKey||e.altKey)return false;
  const k=AIR_KEYS.indexOf(e.key.toUpperCase());
  if(k<0&&![' ','Escape'].includes(e.key))return false;
  e.preventDefault();
  if(!e.repeat){
    if(k>=0)playLane(k);
    else pauseTune();
  }
  return true;
}
document.addEventListener('pointerdown',e=>{
  const key=e.target.closest('[data-play]');
  if(!key||e.button!==0||isModal())return;
  e.preventDefault();playLane(+key.dataset.play);
});
document.addEventListener('click',e=>{
  const key=e.target.closest('[data-play]');
  if(key&&e.detail===0&&performing&&!isModal())playLane(+key.dataset.play);
});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&performing&&!performing.paused)pauseTune();
});
Object.assign(ACT,{
  songPick:i=>{current().data.song=i;refresh()},
  recital:demo=>{Object.assign(current().data,{play:true,done:null,demo});refresh()},
  concertExit:()=>{Object.assign(current().data,{play:false,done:null});refresh()},
  nextTune:()=>{current().data.song++;ACT.recital(0)},
  pauseTune,
  recitalHelp:()=>popup('合奏小提示',`<div class="helpText"><p>看到音符从上方落下时，等它的中心对准金线，再点击整条轨道或按相应的 D、F、J、K 键。</p>
    <p>击中得分。越接近金线，评价越高。空格或 Esc 暂停，切换窗口也会自动暂停。静音时仍可按画面演奏。</p>
    <p>达到 60,000、81,000、92,000 分各得一星。每首曲子都有首次达标奖励，观摩模式仅作演示。</p></div>
    ${btn('开始练习','dismiss','btn gold')}`,'wider')
});

;
'use strict';
const TITLES=[
 ['初来乍到','抵达风铃广场',()=>true,'bell'],
 ['驯风使者','完成第一章',()=>progress()>=5,'go'],
 ['破壳见证人','孵化 3 枚星纹蛋',()=>S.stats.hatch>=3,'egg'],
 ['牧场好手','收获 5 次作物',()=>S.stats.harvest>=5,'wheat'],
 ['浪尖收藏家','发现 8 种鱼',()=>S.fish.filter(Boolean).length>=8,'fish8'],
 ['破阵大师','解开全部 6 课',()=>S.puzzles.length>=6,'formation'],
 ['听见第六声','完成云海篇',()=>progress()>=25,'check'],
 ['神话同行者','结契三位守护者',()=>S.contracts.length>=3,'boss'],
 ['云顶之星','攻克第 35 层',()=>S.tower>=35,'tower'],
 ['万灵知己','解锁 72 种形态',()=>ownedForms()>=72,'dex'],
 ['环游云海','三条航线全部通航',()=>S.airlog.every(a=>a.clears>0),'relic11'],
 ['金色乐章','乐坊获得 15 颗星',()=>totalConcert()===15,'decor14'],
 ['筑梦匠人','收齐 16 件船舱家具',()=>S.cabin.stock.length===16,'decor13'],
 ['寻音旅人','完成六段岛屿奇遇',()=>talesComplete()===6,'p56'],
 ['星台守望者','击败全部三位星台巨兽',()=>S.titans.every(Boolean),'titan2'],
 ['星夜绘师','绘完六张星图',()=>litSkies()===6,'p83'],
 ['与晨曦同行','解锁 108 种精灵形态',()=>ownedForms()>=108,'p107'],
 ['钟楼座上客','参加钟楼晚宴',()=>S.post.dinner,'postcard5'],
 ['穿风信使','六条邮路全部满环',()=>S.post.friends.every(f=>f.best===POST_GATES),'mount00'],
 ['群星之巅','夺得群星杯三座不同奖杯',()=>S.cup.crowns.every(Boolean),'cup2'],
 ['寻珠问路','找回 9 枚回音螺',()=>mazeCount('shell')===9,'conch'],
 ['云海百兽图','解锁 126 种精灵形态',()=>ownedForms()>=126,'p125'],
 ['万象指挥家','收录全部 21 首合技',()=>S.verses.length===DUETS.length,'duetHarp'],
 ['潮汐领航员','探索全部 12 座海岛',()=>tideDone()===12,'boat2'],
 ['第一千封信','读完镜潮隐藏尾声',()=>S.tide.endings.includes(3),'tideShell'],
 ['繁星入卷','解锁全部 '+FORMS_TOTAL+' 种形态',()=>ownedForms()===FORMS_TOTAL,'p143'],
 ['星门引路人','与六位契灵缔约',()=>gateCount()===6,'gateBeast2'],
 ['六曜同辉','通过全部六道共鸣试炼',()=>gateCount(3)===6,'gateBeast5'],
 ['同乘一阵风','通过双铃守望全部六关',()=>palCount()===6,'pairBell'],
 ['云上茶会','在好友小屋喝过茶',()=>S.friends.visits>0,'decor1'],
 ['心意相通','与任意 1 位精灵成为知己',()=>trusted()>=1,'heartCrown'],
 ['云朵甜点师','风铃野餐全部点心取得三星',()=>total(S.camp.treats)===27,'treat4'],
 ['追风球手','和任意伙伴接住一局内全部 6 球',()=>S.camp.best.includes(6),'playBall'],
 ['云海摄影师','完成六项旅拍委托',()=>shotWins()>=6,'camera'],
 ['光影收藏家','收齐十二枚旅行邮戳',()=>shotWins()===12,'guestbook'],
 ['临场指挥','完成一次三岛擂台赛程',()=>S.ring.finished>0,'cup0'],
 ['三岛擂主','在同一次三岛擂台赛程赢得三面旗帜',()=>S.ring.sweeps>0,'cup2'],
 ['云海棋圣','解开全部 48 局一手破阵',()=>S.slates.length===48,'rune4']
];
Pages.profile=()=>{
  const lv=heroLv(),max=lv>=60,xp=S.xp-heroThreshold(lv),next=heroThreshold(lv+1)-heroThreshold(lv);
  const badge=TITLES[S.title]?.[2]()?S.title:0;
  const stats=[
    ['check','主线星数',chartStar()+' / 75'],['tower','试炼之塔',S.tower+' 层'],['trophy','胜利场次',fmt(S.stats.wins||0)],
    ['pets','精灵伙伴',owned().length+' / '+SPECIES.length],['dex','进化形态',ownedForms()+' / '+FORMS_TOTAL],['fish','钓鱼图鉴',S.fish.filter(Boolean).length+' / 12']
  ];
  return frame('驭灵师资料','bell',`
    <section class="passport">
      <div class="passName"><strong>${esc(S.name)}</strong>${roundBtn('edit','rename','修改昵称','dark')}</div>
      <span class="passTitle">✦　${TITLES[badge][0]}　✦</span>
      <div class="passScene">${art(lookKey())}${petIcon(S.followed)}</div>
      <footer><div class="between"><b>驭灵师 Lv.${lv}</b><small>${max?'等级已满':xp+' / '+next}</small></div>${meter(max?1:xp,max?1:next,'hp')}
        <div class="between">${powerTag(rating(party()))}${btn('更换跟随','page:pets','btn small gold')}</div></footer>
    </section>
    <section class="passRight">
      <div class="passStats">${stats.map(([ico,title,n])=>`<div class="soft">${art(ico)}<div><small>${title}</small><b>${n}</b></div></div>`).join('')}</div>
      <div class="between"><h3>称号收藏　${TITLES.filter(t=>t[2]()).length} / ${TITLES.length}</h3><small>点选佩戴 · 初始称号在场景中隐藏</small></div>
      <div class="badgeWall scroll" data-scroll>${TITLES.map(([label,req,ok,icon],i)=>btn(art(icon)+`<div><b>${label}</b><small>${req}</small></div>${!ok()?glyph('lock',19):badge===i?glyph('check'):''}`,'titleWear:'+i,'titleTile '+(i===badge?'chosen':''),disable(!ok()))).join('')}</div>
    </section>`,{side:studioEntry()+btn(art('friendBook')+' 好友册','page:friends','btn small')+btn(glyph('heart')+' 信件与坐骑','page:post','btn small')+btn(glyph('person')+' 更换形象','looks','btn small gold')+btn(glyph('gear')+' 设置与存档','page:settings','btn small muted')});
};
const toggleLabel=(key,label,hint)=>`<div class="optionRow"><div><b>${label}</b><p class="tip">${hint}</p></div>
  ${btn(`<i></i>${S.settings[key]?'开':'关'}`,'flip:'+key,'optionToggle '+(S.settings[key]?'on':''),`role="switch" aria-checked="${S.settings[key]}" aria-label="${label}"`)}</div>`;
const formatSave=s=>{
  const d=new Date(s.time);
  if(!s.time||isNaN(+d))return '首次启程';
  return d.toLocaleString('zh-CN',{hour12:false});
};
Pages.settings=()=>{
  const q=S.settings;
  return frame('游戏设置','bag',`<div class="options">
    <section>${toggleLabel('music','背景音乐','广场、郊野、星夜、远航、绘卷与战斗乐曲')}
      ${toggleLabel('sfx','游戏音效','界面操作、攻击与收获音效')}
      ${toggleLabel('track','任务追踪','在画面左侧显示主线目标')}
      ${toggleLabel('tips','战斗提示','开战时显示集火和铃音提示')}
      ${toggleLabel('stepwise','逐回合指挥','每回合开始时等待我的指令')}
      ${toggleLabel('reduced','减少动态效果','关闭天气粒子，行走改为瞬移')}
      <div class="optionRow"><div><b>战斗速度</b><p class="tip">战斗中也可以切换</p></div>${tabs(['1×','2×','4×'],[1,2,4].indexOf(q.speed),'setSpeed')}</div>
    </section>
    <aside class="savePane soft">
      <div class="saveHead">${face(lookKey())}<div><h3>${esc(S.name)}　Lv.${heroLv()}</h3><p>${AREAS[S.area].name}　·　${progress()} / 25 关</p></div></div>
      ${tryout?tryoutSettings():`<div class="saveInfo">
      <div class="between"><h3>${glyph('save',23)}  旅程 ${saveSlot+1}</h3>${btn('切换旅程','slotBook','btn small muted')}</div>
      <p class="tip ${storageWarning?'red':''}">${storageWarning||'本机自动存档　'+formatSave(S)}</p>
      <p>进度保存在当前浏览器中。更换设备、移动游戏文件或清理浏览器数据前，请先导出备份。</p>
      <div class="buttons">${btn('导入存档','importSave','btn muted')}${btn('导出存档','exportSave','btn gold')}</div>
      </div>`}
      <div class="finePrint">《星铃奇旅》云海篇　·　网页版 1.0</div>
    </aside>
    </div>`,{cls:'narrow',side:btn(art('boat0')+' 体验旅程','travelStarts','btn small gold')+btn(glyph('help',20)+' 冒险指南','page:help','btn small muted')+btn(glyph('full',19)+' 全屏','full','btn small')});
};
const GUIDE=[
 ['初次出航','captain','从广场到第一支小队','adventure','去冒险',[
  ['go','接下第一份委托','点击希娅船长或右下角的「去冒险」，选择第一章第一关。获胜后点「去结契」，顺路认识新伙伴。'],
  ['mapIcon','找齐五人队','点地图前往青芽森境，挑战苔宝和蜜糖球。确认已装备契约球，胜利后它们会自动加入有空位的队伍。'],
  ['chest','记得领取补给','开场有三个伙伴、五个契约球和一枚蛋。广场和每座岛各有一个每日宝箱，左下角信封里还有补给。']]],
 ['精灵养成','hana','陪伴、进化与羁绊','page:pets','培养精灵',[
  ['fruit','升级与进化','战斗会给出战伙伴增加经验，也可以喂经验果或星露。达到 6 级、16 级时，用虹晶和金币进化。最高 50 级。'],
  ['rune0','提升战力','每只精灵可以装备两枚不同类型的刻印，同类共用强化级别。重复结契可提升羁绊，每级提升 3.5% 生命、攻击与防御。'],
  ['egg','获得更多伙伴','孵化优先获得未收集的普通精灵。通过第 2、3、5 章后，传说挑战会依次开放。点图鉴可查询每只精灵的去处。']]],
 ['站位与属性','sage','先手和目标选择','page:formation','进入布阵',[
  ['formation','先手与出招顺序','总速度较高的一方先手，双方交替行动。队内按前、中、后列顺序，每列从上到下出手。拖动或先选精灵再点格子可调整阵型。'],
  ['p20','把守卫放在队友前方','通常先攻击同一横行最靠前的对手，其次选最近一行。点击敌人可以集火，再点一次解除。部分绝技有自己的选取规则。'],
  ['rune3','属性克制','火克木，木克雷，雷克水，水克火。占优时伤害增加 33%，受克时减少 20%。光和暗互相克制，双方攻击都增加 33%。']]],
 ['战斗要诀','cog','把握铃音时机','page:puzzles','去破阵课堂',[
  ['bell','气势与绝技','正常开场有 50 气势，普攻或受击增加 25。气势蓄满 100 后，下次行动自动施展绝技。点击我方精灵可暂停查看状态。'],
  ['rune5','手动施放铃音','满 100 铃音时，在下方选择全队加气势、护盾或净化治疗。每过一轮回复 35。破阵课堂禁用铃音和集火，考验纯站位。'],
  ['trophy','如何拿满三颗星','胜利拿一星，无减员和六回合内获胜各加一星。主线三星后可扫荡。第七回合起伤害递增，一般战斗限 20 回合。']]],
 ['双人合技','luna','两人合奏的力量','page:formation','去布阵',[
  ['duetStar','选择搭档','在战斗中点「合技」暂停选人，也能在布阵页预设开场搭档。两位都出过招且能行动后，合技会自动发出。每战一次，预约期间可以改选。'],
  ['duetBook','收录合技','不同属性组合共 21 首，同属性也能合奏。用出合技并获胜后，在「布阵 → 合技谱 → 全部曲谱」领奖。固定队伍的比赛和破阵课堂禁用合技。'],
  ['duetHarp','逐回合指挥','在设置或战斗右下角打开。每回合先选集火目标、铃音与合技，再按空格或点「开始行动」。跳过会执行已下达的预约。']]],
 ['家园与试炼','merchant','收获云海的礼物','page:home','回家园',[
  ['plant','风车牧场','种下作物就能安心离开，四叶草可让作物立即成熟。放入孵化屋的蛋等待两分钟或赢下两场战斗即可破壳。'],
  ['fish','潮歌钓场','抛竿后等待鱼上钩，指针进入绿色区域再收竿。命中金色中心更容易钓到稀有鱼。到集市用幻彩贝或金麦穗换取补给。'],
  ['tower','挑战更高难度','试炼塔每五层都有带特殊能力的首领，竞技场可挑战岛上的六支队伍。奖励和图鉴进度永久保留。'],
  ['titan2','星台巨兽','完成第一、三、五章后解锁。巨兽先手，偶数回合出现预警，主动选择应对。控制它的气势能降低绝技伤害。八回合内获胜。']]],
 ['岛屿奇遇','captain','听见六座岛的声音','taleBook','奇遇手札',[
  ['p54','寻找乐谱','点任务追踪上的「奇遇」或与岛上向导对话。跟随故事，点击散落在景物上的三枚发光音符。收集进度会自动保存。'],
  ['rune5','唤醒机关','点击一块转盘，令它顺时针转动。让星光从起点流到每一块转盘。拿不准时可点击「帮我转一格」，提示没有次数限制。'],
  ['p68','回应伙伴','接通后可与守护乐谱的伙伴切磋。首次获胜即可结契，不消耗契约球。能重玩机关，或通过精灵面板提升羁绊。']]],
 ['船舱与远航','sage','飞空船上的日常','page:flight','穿云远征',[
  ['decor13','布置船舱','在家园进入船舱，可兑换家具、邀请四只精灵。点击或拖动布置，也可以翻转或收纳。别忘了每天领取小礼物。'],
  ['relic6','钟楼乐坊','去风铃广场钟楼演奏五首乐曲。用 D、F、J、K 或点击四条音轨，等音符落至判定线。可以先观摩，不计成绩。'],
  ['relic11','穿云远征','试炼里有三条航线，每条包含九段旅程。队员的生命会保留，选遗物或休整，抵达终点前记得保护船身。']]],
 ['星夜巡游','sage','从一颗星星出发','starsBook','打开星图',[
  ['p72','切换昼夜','点击地点名下方的「星夜巡游」或按 N 进入夜间。六处场景会出现不同的夜行精灵，白天与星夜的宝箱、作物、委托进度共享。'],
  ['p77','夜行伙伴','每处有两种新伙伴。第一种可以直接结契，绘制对应的星图才能找到另一种。带上契约球，让它们加入队伍。'],
  ['p107','观星手册','点击绿星后，沿着虚线依次点选星星。每一条线只能走一次，星点能重复经过。可随时离开，使用提示或撤回都不影响奖励。']]],
 ['切磋与回放','luna','和朋友试试新阵型','page:spar','同屏对战',[
  ['formation','自由切磋','点试炼里的「同屏对战」，两人轮流布阵，也可以自己挑战随机阵容。可试用全部最终形态，双方自动出战。'],
  ['p50','阵容码','在对战页点「阵容码」可复制队伍，或者输入朋友的阵容再预览。码里只记精灵、战术和站位，不包含昵称。'],
  ['trophy','战斗回放','在结算页点「回放」，可拖动时间条或用左右键逐招查看。空格暂停，Esc 返回结算。跳过的回合也能重看。']]],
 ['星盘特训','cog','让每只精灵找到方向','page:study','去特训',[
  ['focus0','等级与星点','在精灵背包右上角进入星盘。等级达到 5 的倍数时获得星点，一共可以分配 10 点。每项上限 5 点。'],
  ['focus1','选择专精','加满一项会自动开启它的专精，两项加满后可以选用其中一个。专精每场战斗至多触发一次。点战斗中的伙伴可以查看效果。'],
  ['focus3','试试不同搭配','前排守卫可以练防御，奇袭伙伴适合速度，绝技强的伙伴可以练攻击或气势。调整不消耗任何资源，随时可以重置。']]],
 ['风铃驿站','captain','给你的一封信','page:post','去驿站',[
  ['mount00','送信上门','从广场的驿站出发，移动鼠标、按住上下拖动或按 ↑ ↓ 调整高度。穿过 8 道星环即可送达，14 环多加一颗心。顺风模式更慢，星环更大。'],
  ['postcard2','收集回信','送达至少一次、好感度达到五颗心，就可以拆开这位朋友的回信。赠送特产能加快进度，也可以多送几次信。把六枚邮戳连起来读一读！'],
  ['mount21','骑乘出游','第一次送达获得红翼邮机，三条邮路送达获得潮音星鲸，赴宴后还能骑流光天马。点头像里的「信件与坐骑」选择，在场景按 V 上下坐骑。']]],
 ['回声迷宫','sage','带回螺壳里的声音','page:mazes','进入庭院',[
  ['treasureMap','三座庭院','主线 1-3、2-5、4-5 后分别开启。地图下方的「回声迷宫」可进入。点击地面自动走近，方向键或 WASD 每次前进一步。'],
  ['melodyStone','鸣石与铃座','站在鸣石旁，朝它走一步就能推动。让所有鸣石同时落在星形的铃座上，再前往发光的门。卡住了可撤回或查看提示。'],
  ['conch','隐藏的朋友','踩到粉色回音螺后再战胜守门人，才能带走它。每座庭院通关可获得守门精灵，带回三枚回音螺可以再结契一位伙伴。']]],
 ['群星杯','captain','从八强一路打进决赛','page:cup','前往赛场',[
  ['cup0','分组对战','完成第一、三、五章分别解锁初芽杯、云帆杯和星冠杯。每次报名，七支本地模拟队伍会和你一起参加淘汰赛。连胜三场便能捧杯。'],
  ['capt7','赛前侦察','点击对阵表中的队长，查看对手的站位、技能和先手顺序。还可以观战其他队伍的比赛，随时调整自己的阵容。'],
  ['suit02','换上新礼装','每次战胜对手可以获得勋章，夺冠有额外奖励。一套礼装涵盖伙伴的三种进化形态，可在勋章商店或精灵背包中换装。']]],
 ['镜潮航记','captain','两艘船，再次出发','tide','查看海图',[
  ['boat0','海图与漂流螺','通关云海篇后在主线或地图进入。点击岛屿自动掌舵，也可以用方向键行船。每片海域前三站各唤醒一枚漂流螺，集齐本区三枚结契新伙伴。'],
  ['compass','分队出航','晨风、暮光两支船队各 5 名不同伙伴。船队布阵独立保存。未结契的向导精灵可以免费借用，等级太低会临时提升到关卡等级。'],
  ['haven3','双船接力','每片海域最后一站由两队接力。前段越出色，后段初始护盾越高。完成前段后可以暂停，回来继续。每座主港的选择都会影响结局。']]],
 ['星门契灵','luna','来自星门的第六位伙伴','page:gates','进入星门',[
  ['gateBeast0','三次相遇','通关主线 1-3 后可进入第一扇星门。初遇时借用契灵，通过第二关即可缔约。完成第三关共鸣后，契灵的生命、攻击与防御都会提高。'],
  ['gateBeast1','选择引路人','在布阵页点上方的契灵头像，在九宫格里点选伙伴和空位。战斗中这名伙伴首次放出绝技，契灵就会加入。选自动引路时，谁先释放绝技谁引路。'],
  ['gateBeast5','每场战斗一次','召唤不会占用上阵名额，契灵离场也不会影响主线星级。远征、海战、杯赛、同屏对战和固定阵容的关卡不能召唤。']]],
 ['云邮好友','captain','一封跨旅程的信','page:friends','打开好友册',[
  ['friendBook','好友册','按 Y，或点场景左下方的插图小册子。可以邀请好友或岛上伙伴同行，去小屋喝茶，也可以用名片阵容互相切磋。'],
  ['mail','交换名片','点「我的名片」生成名片码。对方用「收录好友」输入名片码或选择文本文件。无需分享存档。名片是生成时的快照，更新时需要重新交换。'],
  ['pairBell','双铃守望','选三只自己的精灵和两只好友的精灵。调整出手顺序，轮流行动可以触发接力。精灵均为最终形态，战术均为 3 级。']]],
 ['风铃野餐','hana','只属于你们的约定','page:camp','一起野餐',[
  ['picnic','草地上的伙伴','从家园的风铃野餐进入，也可以在场景按 K。点伙伴摸摸头，做出它喜欢的点心，再接住三次追风球。三颗心全亮了，就能读到它的小秘密。'],
  ['treat4','两种材料刚刚好','选一种底料和一种水果做点心，点食谱可以直接配好材料。等指针到达金色区域时按空格。接球和烹饪都可以开启慢速。'],
  ['heartCrown','选一位队长','和伙伴成为知己后，到布阵里点「队长技」。队长首次出招后，会照顾自己和同排、同列或同属性的伙伴。每场一次。']]],
 ['旅行照相馆','captain','留一张合影吧','page:studio','去照相',[
  ['camera','摆好姿势','点头像里的照相馆，或在场景按 O。点空位邀请伙伴、岛民或契灵。选中精灵试试不同动作，拖到喜欢的位置。按方向键微调位置，按 + 或 − 改变大小。'],
  ['stamp2','收集邮戳','点「委托」选择一个地点和时段。拍下符合要求的照片，存入相册即可获得纪念邮戳。集齐十二枚可以选用金色回响相框。'],
  ['guestbook','留在身边','相册可以存放十二张合影，点一张可以翻页或重新布置。预览大图时点画面可隐藏工具。单文件版支持直接保存 PNG 图片。']]],
 ['招式演练','cog','还没遇见，也能试招','page:dex','打开图鉴',[
  ['p2','点亮之前也能看','在图鉴中选择任意精灵，点右上角「招式演练」。可自由切换形态、普攻和绝技。不会影响收集进度和真实战力。'],
  ['focus0','试出差别','点击对手换目标，可以调整战场和状态。看群攻怎么选人，遇到低血量的队友时，谁会获得治疗？'],
  ['duetHarp','停在关键一刻','拖动时间条、点击动作分段，或按空格暂停。方向键左右可换精灵，数字 1 和 2 切换普攻和绝技。']]],
 ['双人同游','captain','和旅伴一起登船','page:lounge','前往码头',[
  ['pairBell','进入房间','直接打开网页时使用同一个浏览器的两个窗口。在场景中按 L 创建房间，点「打开第二个窗口」，由旅伴在新窗口输入上面的八位房间号。'],
  ['formation','自由切磋','双方分别布阵，可借用全部精灵。房主在蓝方，旅伴在红方。双方点击准备后自动开战。两边可自行调速，各自跳过或重看。'],
  ['watch0','护航联练','房主可以挑选六场护航、三种接力方式。蓝方按顺序出前三位，红方出前两位。接力击败守卫后，两边都回到房间，星数才会更新。']]],
 ['三岛擂台','cog','临场选将，连战三岛','page:ring','进入擂台',[
  ['cup0','用同一份赛程切磋','场景按 U，或打开试炼的三岛擂台。每份赛程把全部 48 种伙伴分成三组。输入相同六位编号，朋友也能挑战相同的候选名单与岛主。'],
  ['formation','两边各禁一只，再轮流选','先看对手擅长的战术，点伙伴检查绝技。双方各禁用一只，然后从同一份候选名单轮流选满五只。开战前可以撤销上次选择。'],
  ['cup2','赢得三面旗帜','统一 30 级、3 级战术。自由换位，双方自动出招。每胜一场得到一面旗帜，全胜可解锁称号。最近五次完整赛程可再次观看。']]],
 ['一手破阵','sage','只换一次，也能翻盘','page:slates','翻开棋谱',[
  ['rune3','一局只换两格','在场景按 Q，或从试炼的破阵课堂进入。把我方一位伙伴移到空格，或和同伴交换一次。每局只有一组换位能取胜。'],
  ['formation','了解残阵','绿色是剩余生命，蓝色是气势。双方都是 30 级最终形态。伤害没有随机浮动或暴击，普通指挥、合技、队长和召唤暂停。'],
  ['rune4','看出第一步','可以先看原阵怎么输，再动手换位。提示有两层，先给思路，再标出具体格子。首次过关会得到补给，解开全部 48 局可佩戴称号。']]],
 ['操作与存档','luna','在这里留下你的足迹','page:settings','设置与存档',[
  ['mapIcon','移动和操作','点击地面移动，点击角色靠近交谈。键盘用方向键或 WASD。手机请横屏，竖屏时画面会自动转向。'],
  ['quests','快捷键','M 地图　P 精灵　F 布阵　B 背包　J 任务　G 图鉴　H 家园　T 试炼。Esc 返回或暂停战斗。空格可暂停战斗或钓鱼。'],
  ['bag','自动保存','设置里可切换三份旅程，每份单独保存。导入只替换当前选中的旅程。一次只用一个窗口玩同一份存档，换浏览器或移动游戏前请先导出备份。']]]
];
Pages.help=d=>{
  d.tab??=0;
  current().after=()=>$('.view-help .tabs.vert .active')?.scrollIntoView({block:'center'});
  const [,who,name,go,to,rows]=GUIDE[d.tab];
  return frame('冒险指南','dex',tabs(GUIDE.map(g=>g[0]),d.tab,'tab','vert')+`<div class="guideBook">
    <div class="guideTitle">${face(who)}<div><small>${NPC[who][1]} · ${NPC[who][0]}</small><h2>${name}</h2></div></div>
    <div class="guideRows scroll" data-scroll>${rows.map(([ico,title,words])=>`<div>${art(ico)}<div><h3>${title}</h3><p>${words}</p></div></div>`).join('')}</div>
    <div class="between">${btn('上一页','tab:'+(d.tab-1),'btn muted',disable(d.tab<1))}
    <small>${d.tab+1} / ${GUIDE.length}</small>${btn('下一页','tab:'+(d.tab+1),'btn muted',disable(d.tab+1>=GUIDE.length))}<div class="spacer"></div>${btn(to,go,'btn gold')}</div></div>`,{side:btn(glyph('search',22)+' 搜索玩法和精灵','page:finder','btn gold')});
};
let lastMix={sfx:true,music:false};
const LOOKS=['追风飞行员','花信使者','星象学徒','晴海领航员'];
function pickLook(i=S.look){
  popup('更换形象',`<div class="lookGrid">${LOOKS.map((name,j)=>btn(art(lookKey(j))+`<strong>${name}</strong>${j===S.look?tag('当前形象','good'):tag('可使用')}`,'looks:'+j,'lookCard '+(j===i?'picked':''))).join('')}</div>
    <p>形象会同步显示在场景、头像、战斗与钓场中。</p>
    <div class="buttons">${btn('取消','dismiss','btn muted')}${btn('换成此形象','setLook:'+i,'btn gold',disable(i===S.look))}</div>`,'lookPop');
}
function applyPreferences(){
  document.body.classList.toggle('reduced',S.settings.reduced);
  weatherSize();worldTheme();Music.init();
}
Object.assign(ACT,{
  looks:pickLook,
  setLook(i){
    if(!LOOKS[i])return;
    S.look=i;dismiss();commit('已换成「'+LOOKS[i]+'」。');
    syncActors();drawHUD();
  },
  titleWear(i){
    if(!TITLES[i]?.[2]())return;
    S.title=i;commit(i?'已佩戴「'+TITLES[i][0]+'」':'已隐藏场景称号');
  },
  rename(){
    popup('修改昵称',`<p>取一个最多 8 个字的名字吧。</p><input id="newName" aria-label="新昵称" value="${esc(S.name)}" autocomplete="off" maxlength="16">
      <div class="buttons">${btn('取 消','dismiss','btn muted')}${btn('保 存','changeName','btn gold')}</div>`);
    const input=el('newName');input.focus();input.select();
    input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();ACT.changeName()}});
  },
  changeName(){
    const input=el('newName'),name=cleanName(input.value);
    if(!name||[...input.value.trim()].length>8){toast('请输入 1 到 8 个字');input.focus();return}
    S.name=name;dismiss();commit('以后就叫你「'+name+'」啦！');
  },
  flip(key){
    if(typeof S.settings[key]!=='boolean')return;
    S.settings[key]=!S.settings[key];applyPreferences();
    if(key==='sfx')Music.fx('bell');commit();
  },
  audioToggle(){
    const o=S.settings;
    if(o.music||o.sfx){lastMix={sfx:o.sfx,music:o.music};o.music=o.sfx=false}
    else Object.assign(o,lastMix);
    applyPreferences();commit(o.music||o.sfx?'声音已开启':'已静音');
  },
  setSpeed(i){S.settings.speed=[1,2,4][i]||2;commit()},
  exportSave(){downloadSave();toast('已请求下载 JSON 存档，请保留备份。','bag')},
  importSave(){if(tryout)return tryoutPanel();el('saveFile').value='';el('saveFile').click()}
});
el('saveFile').addEventListener('change',async e=>{
  if(tryout)return;
  const file=e.target.files?.[0];if(!file)return;
  const owner=S;
  if(file.size>1024*1024){toast('文件过大，请选择游戏导出的 JSON 存档。');return}
  let next;
  try{next=validateData(JSON.parse(await file.text()))}
  catch{toast('无法识别这个存档，已保留当前进度。');return}
  if(current()?.name!=='settings'||inBattle()||S!==owner||isModal())return;
  ask('确认导入存档',`<div class="importCompare">${[S,next].map((s,i)=>`<div class="soft"><small>${i?'即将载入':'当前旅程'}</small><h3>${esc(s.name)}　Lv.${heroLv(s)}</h3>
    <b>${progress(s)} 关 · ${Object.keys(s.pets).length} 只精灵</b><p class="tip">${formatSave(s)}</p></div>`).join('')}</div>
    <p class="orange">导入会替换当前旅程 ${saveSlot+1}，请先保留备份。</p>${btn('导出当前存档','exportSave','btn small muted') }`,()=>{
      if(S!==owner)return;
      if(!confirmImport(next)){toast(storageWarning);refresh();return}
      resumeJourneyWorld();
      toast(storageWarning||'欢迎回来，'+S.name+'！','bell');
  },'确认替换','取消','wider');
});

;
'use strict';
// Three earned routes. See README for the starting points.
const JOURNEY_STARTS=[
  {"schema":1,"xp":425,"followed":0,"pets":{"0":{"lv":12,"t":1,"xp":32,"bond":0,"runes":[5,2]},"1":{"lv":11,"t":1,"xp":2,"bond":0,"runes":[]},"2":{"lv":12,"t":1,"xp":32,"bond":0,"runes":[2,1]},"6":{"lv":11,"t":1,"xp":265,"bond":0,"runes":[0,1]},"8":{"lv":9,"t":1,"xp":182,"bond":0,"runes":[0,5]},"18":{"lv":2,"xp":0,"t":0,"bond":0,"runes":[]}},"team":[null,8,6,null,null,0,null,2,1],"tact":1,"training":[1,3,1,1,1,1,1,1],"presets":[{"team":[null,8,6,null,null,0,null,2,1],"tact":1},null,null],"items":{"coin":7591,"gem":220,"fruit":0,"drink":6,"orb":14,"egg":3,"shard":23,"shell":0,"clover":4,"wheat":0,"rune0":0,"rune1":0,"rune2":0,"rune3":0,"rune4":0,"rune5":0},"stars":[3,3,3,3,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"tower":0,"contracts":[],"puzzles":[],"stats":{"wins":9,"story":5,"wild":2,"capture":2,"place":1,"feed":42,"evo":5,"equip":8,"tale":1},"rewards":[0,1,2,3,4,6,24],"sign":1,"garden":[null,null,null],"nest":null,"fish":[0,0,0,0,0,0,0,0,0,0,0,0],"read":[0,1],"runeLv":[1,1,1,1,1,1],"title":0,"airlog":[{"best":0,"clears":0,"score":0},{"best":0,"clears":0,"score":0},{"best":0,"clears":0,"score":0}],"flight":null,"relicBook":[],"cabin":{"stock":[0,1,2,3,5,9],"flip":[1,19],"spots":[5,0,null,null,null,2,9,null,1,null,null,null,null,3,null,null,17,16,18,null,null,null,null,null,null,null,19,null]},"tunes":[{"best":0,"chain":0,"plays":0},{"best":0,"chain":0,"plays":0},{"best":0,"chain":0,"plays":0},{"best":0,"chain":0,"plays":0},{"best":0,"chain":0,"plays":0}],"tales":[{"started":false,"found":7,"turns":[0,0,0,0,0,2,0,0,0],"solved":true},{"started":false,"found":0,"turns":[],"solved":false},{"started":false,"found":0,"turns":[],"solved":false},{"started":false,"found":0,"turns":[],"solved":false},{"started":false,"found":0,"turns":[],"solved":false},{"started":false,"found":0,"turns":[],"solved":false}],"titans":[0,0,0],"skies":[[],[],[],[],[],[]],"spar":[null,null]},
  {"schema":1,"xp":12896,"followed":0,"pets":{"0":{"lv":50,"t":2,"xp":0,"bond":0,"runes":[5,0]},"1":{"lv":50,"t":2,"xp":0,"bond":0,"runes":[0,5]},"2":{"lv":50,"t":2,"xp":0,"bond":0,"runes":[2,0]},"3":{"lv":20,"t":2,"xp":90,"bond":0,"runes":[]},"4":{"lv":18,"t":2,"xp":0,"bond":0,"runes":[]},"5":{"lv":20,"t":2,"xp":345,"bond":0,"runes":[]},"6":{"lv":50,"t":2,"xp":0,"bond":0,"runes":[1,2]},"7":{"lv":19,"t":2,"xp":185,"bond":0,"runes":[]},"8":{"lv":50,"t":2,"xp":0,"bond":0,"runes":[0,5]},"9":{"lv":21,"t":2,"xp":375,"bond":0,"runes":[]},"10":{"lv":16,"t":2,"xp":0,"bond":0,"runes":[]},"11":{"lv":17,"t":2,"xp":0,"bond":0,"runes":[]},"12":{"lv":18,"t":2,"xp":355,"bond":0,"runes":[]},"13":{"lv":22,"t":2,"xp":480,"bond":0,"runes":[]},"14":{"lv":21,"t":2,"xp":0,"bond":0,"runes":[]},"15":{"lv":19,"t":2,"xp":0,"bond":0,"runes":[]},"16":{"lv":25,"t":2,"xp":0,"bond":0,"runes":[]},"17":{"lv":32,"t":2,"xp":0,"bond":0,"runes":[]},"18":{"lv":18,"t":2,"xp":120,"bond":0,"runes":[]},"19":{"lv":18,"t":2,"xp":115,"bond":0,"runes":[]},"20":{"lv":18,"t":2,"xp":405,"bond":0,"runes":[]},"21":{"lv":21,"t":2,"xp":480,"bond":0,"runes":[]},"22":{"lv":19,"t":2,"xp":0,"bond":0,"runes":[]},"23":{"lv":24,"t":2,"xp":0,"bond":0,"runes":[]}},"team":[null,0,null,1,null,6,2,8,null],"tact":0,"training":[5,5,1,1,1,1,1,1],"presets":[{"team":[null,8,6,null,null,0,null,2,1],"tact":1},null,null],"items":{"coin":145154,"gem":3074,"fruit":0,"drink":186,"orb":12,"egg":28,"shard":157,"shell":8,"clover":4,"wheat":0,"rune0":4,"rune1":7,"rune2":7,"rune3":8,"rune4":10,"rune5":7},"stars":[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],"tower":35,"contracts":[15,16,17],"puzzles":[0,1,2,3,4,5],"stats":{"wins":316,"story":220,"wild":12,"capture":12,"place":6,"feed":549,"evo":48,"equip":15,"tale":6,"airWin":27,"airClear":3},"rewards":[0,1,2,3,4,6,24,9,18,7,8,20,12,16,100,101,102,103,104,105,10,11,15,25,19,17],"sign":1,"garden":[null,null,null],"nest":null,"fish":[0,0,0,0,0,0,0,0,0,0,0,0],"read":[0,1,2,3,4,5],"runeLv":[5,5,5,1,5,5],"title":9,"airlog":[{"best":9,"clears":1,"score":1875},{"best":9,"clears":1,"score":1850},{"best":9,"clears":1,"score":1850}],"flight":null,"relicBook":[3,1,4,7,8,6,9,5,2,11,10,0],"cabin":{"stock":[0,1,2,3,5,9],"flip":[1,19],"spots":[5,0,null,null,null,2,9,null,1,null,null,null,null,3,null,null,17,16,18,null,null,null,null,null,null,null,19,null]},"tunes":[{"best":0,"chain":0,"plays":0},{"best":0,"chain":0,"plays":0},{"best":0,"chain":0,"plays":0},{"best":0,"chain":0,"plays":0},{"best":0,"chain":0,"plays":0}],"tales":[{"started":false,"found":7,"turns":[0,0,0,0,0,2,0,0,0],"solved":true},{"started":false,"found":7,"turns":[0,0,0,0,0,0,0,0,0],"solved":true},{"started":false,"found":7,"turns":[0,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0],"solved":true},{"started":false,"found":7,"turns":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"solved":true},{"started":false,"found":7,"turns":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"solved":true},{"started":false,"found":7,"turns":[0,0,0,0,0,0,0,0,0,0,0,2,0,0,0,0,0,0,0,0,0,2,0,0,0],"solved":true}],"titans":[0,0,0],"skies":[[],[],[],[],[],[]],"spar":[null,null]},
  {"schema":1,"xp":16016,"followed":0,"pets":{"0":{"lv":50,"t":2,"xp":0,"bond":0,"runes":[5,0],"study":{"points":[5,0,0,0,0,5],"focus":5}},"1":{"lv":50,"t":2,"xp":0,"bond":0,"runes":[0,5],"study":{"points":[5,5,0,0,0,0],"focus":0}},"2":{"lv":50,"t":2,"xp":0,"bond":0,"runes":[2,0],"study":{"points":[0,0,0,5,5,0],"focus":3}},"3":{"lv":20,"t":2,"xp":303,"bond":0,"runes":[]},"4":{"lv":20,"t":2,"xp":243,"bond":0,"runes":[]},"5":{"lv":22,"t":2,"xp":488,"bond":0,"runes":[]},"6":{"lv":50,"t":2,"xp":0,"bond":0,"runes":[1,2],"study":{"points":[5,5,0,0,0,0],"focus":0}},"7":{"lv":19,"t":2,"xp":398,"bond":0,"runes":[]},"8":{"lv":50,"t":2,"xp":0,"bond":0,"runes":[0,5],"study":{"points":[0,0,0,0,5,5],"focus":4}},"9":{"lv":30,"t":2,"xp":108,"bond":0,"runes":[]},"10":{"lv":16,"t":2,"xp":0,"bond":0,"runes":[]},"11":{"lv":17,"t":2,"xp":213,"bond":0,"runes":[]},"12":{"lv":18,"t":2,"xp":355,"bond":0,"runes":[]},"13":{"lv":22,"t":2,"xp":480,"bond":0,"runes":[]},"14":{"lv":21,"t":2,"xp":213,"bond":0,"runes":[]},"15":{"lv":19,"t":2,"xp":0,"bond":0,"runes":[]},"16":{"lv":25,"t":2,"xp":0,"bond":0,"runes":[]},"17":{"lv":38,"t":2,"xp":135,"bond":0,"runes":[]},"18":{"lv":18,"t":2,"xp":120,"bond":0,"runes":[]},"19":{"lv":18,"t":2,"xp":115,"bond":0,"runes":[]},"20":{"lv":18,"t":2,"xp":405,"bond":0,"runes":[]},"21":{"lv":21,"t":2,"xp":480,"bond":0,"runes":[]},"22":{"lv":19,"t":2,"xp":0,"bond":0,"runes":[]},"23":{"lv":24,"t":2,"xp":0,"bond":0,"runes":[]},"24":{"lv":17,"t":2,"xp":0,"bond":0,"runes":[]},"25":{"lv":16,"t":2,"xp":90,"bond":0,"runes":[]},"26":{"lv":16,"t":2,"xp":90,"bond":0,"runes":[]},"27":{"lv":16,"t":2,"xp":425,"bond":0,"runes":[]},"28":{"lv":17,"t":2,"xp":60,"bond":0,"runes":[]},"29":{"lv":17,"t":2,"xp":45,"bond":0,"runes":[]},"30":{"lv":16,"t":2,"xp":170,"bond":0,"runes":[]},"31":{"lv":17,"t":2,"xp":0,"bond":0,"runes":[]},"32":{"lv":21,"t":2,"xp":0,"bond":0,"runes":[]},"33":{"lv":30,"t":2,"xp":705,"bond":0,"runes":[]},"34":{"lv":28,"t":2,"xp":0,"bond":0,"runes":[]},"35":{"lv":30,"t":2,"xp":0,"bond":0,"runes":[]},"36":{"lv":17,"t":2,"xp":45,"bond":0,"runes":[]},"37":{"lv":17,"t":2,"xp":45,"bond":0,"runes":[]},"38":{"lv":23,"t":2,"xp":0,"bond":0,"runes":[]},"39":{"lv":23,"t":2,"xp":0,"bond":0,"runes":[]},"40":{"lv":45,"t":2,"xp":115,"bond":0,"runes":[]},"41":{"lv":45,"t":2,"xp":115,"bond":0,"runes":[]},"42":{"lv":31,"t":2,"xp":0,"bond":0,"runes":[]},"43":{"lv":28,"t":2,"xp":0,"bond":0,"runes":[]},"44":{"lv":36,"t":2,"xp":0,"bond":0,"runes":[]},"45":{"lv":33,"t":2,"xp":0,"bond":0,"runes":[]},"46":{"lv":42,"t":2,"xp":0,"bond":0,"runes":[]},"47":{"lv":38,"t":2,"xp":0,"bond":0,"runes":[]}},"team":[null,0,null,1,null,6,2,8,null],"tact":0,"training":[5,5,1,1,1,1,1,1],"presets":[{"team":[null,8,6,null,null,0,null,2,1],"tact":1,"duo":[]},{"team":[null,0,null,1,null,6,2,8,null],"tact":0,"duo":[]},null],"duo":[],"verses":[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],"items":{"coin":186750,"gem":4417,"fruit":90,"drink":389,"orb":17,"egg":28,"shard":256,"shell":7,"clover":3,"wheat":0,"rune0":4,"rune1":7,"rune2":7,"rune3":8,"rune4":10,"rune5":7},"stars":[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],"tower":35,"contracts":[15,16,17],"puzzles":[0,1,2,3,4,5],"stats":{"wins":372,"story":241,"wild":24,"capture":24,"place":61,"feed":592,"evo":96,"equip":15,"tale":6,"airWin":27,"airClear":3,"delivery":7,"cupWins":15,"tide":13},"rewards":[0,1,2,3,4,6,24,9,18,7,8,20,12,16,100,101,102,103,104,105,10,11,15,25,14,19,17,26,27,28,120,121,122],"sign":1,"garden":[null,null,null],"nest":null,"fish":[0,0,0,0,0,0,0,0,0,0,0,0],"read":[0,1,2,3,4,5],"runeLv":[5,5,5,1,5,5],"title":25,"airlog":[{"best":9,"clears":1,"score":1885},{"best":9,"clears":1,"score":1845},{"best":9,"clears":1,"score":1870}],"flight":null,"relicBook":[3,5,9,7,8,1,6,4,2,10,11,0],"cabin":{"stock":[0,1,2,3,5,9],"flip":[1,19],"spots":[5,0,null,null,null,2,9,null,1,null,null,null,null,3,null,52,17,16,18,null,null,null,null,null,null,null,19,null]},"tunes":[{"best":0,"chain":0,"plays":0},{"best":0,"chain":0,"plays":0},{"best":0,"chain":0,"plays":0},{"best":0,"chain":0,"plays":0},{"best":0,"chain":0,"plays":0}],"tales":[{"started":false,"found":7,"turns":[0,0,0,0,0,2,0,0,0],"solved":true},{"started":false,"found":7,"turns":[0,0,0,0,0,0,0,0,0],"solved":true},{"started":false,"found":7,"turns":[0,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0],"solved":true},{"started":false,"found":7,"turns":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"solved":true},{"started":false,"found":7,"turns":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"solved":true},{"started":false,"found":7,"turns":[0,0,0,0,0,0,0,0,0,0,0,2,0,0,0,0,0,0,0,0,0,2,0,0,0],"solved":true}],"titans":[0,0,0],"skies":[[4,3,2,1,0,9,8,7,6,5,4,6],[0,1,2,3,4,5,1,6,7,8,9,1,10],[3,0,1,2,3,4,2,5,6,7,10,8,9,5,10],[0,1,7,2,3,6,7,5,0,4,5,8,6,4,3],[1,0,2,1,12,11,0,3,4,0,5,6,0,7,8,0,9,10,0,12],[0,1,2,3,4,5,6,7,8,9,0,14,10,1,14,9,10,3,5,7,10,5,13,4,11,2,10,8,12,6,13]],"cup":{"run":null,"entries":6,"wins":[3,3,9],"crowns":[1,1,1],"medals":39,"owned":[0,1,2],"worn":[0,1,2]},"mazes":[{"best":2,"shell":true,"moves":""},{"best":4,"shell":true,"moves":""},{"best":4,"shell":true,"moves":""},{"best":9,"shell":true,"moves":""},{"best":9,"shell":true,"moves":""},{"best":12,"shell":true,"moves":""},{"best":13,"shell":true,"moves":""},{"best":14,"shell":true,"moves":""},{"best":21,"shell":true,"moves":""}],"tide":{"welcomed":true,"ship":2,"x":57.8,"y":52.0741,"stars":[3,3,3,3,3,3,3,2,3,2,3,3],"choices":[0,1,0,0,0,1,0,1,0,1,0,1],"shells":[0,1,2,3,4,5,6,7,8],"crews":[{"team":[null,0,null,1,null,6,2,8,null],"tact":0},{"team":[null,41,9,null,33,null,17,null,40],"tact":0}],"pass":null,"endings":[1,3,2]},"post":{"riding":2,"favorite":2,"assist":false,"dinner":true,"friends":[{"best":16,"deliveries":1,"hearts":5,"gift":true,"read":true},{"best":16,"deliveries":1,"hearts":5,"gift":true,"read":true},{"best":16,"deliveries":1,"hearts":5,"gift":true,"read":true},{"best":16,"deliveries":1,"hearts":5,"gift":true,"read":true},{"best":16,"deliveries":1,"hearts":5,"gift":true,"read":true},{"best":16,"deliveries":2,"hearts":5,"gift":false,"read":true}]},"spar":[null,null]}
];

;
'use strict';
/* Journeys are independent saves. The original save remains in the first
   slot. The game never erases a slot and never silently reuses a damaged one. */
let shownSlots=null,boarding=null;
function resumeJourneyWorld(){
  clearTimeout(travelTimer);stopWalking();keys.clear();worldPage=-1;
  lastMix=S.settings.music||S.settings.sfx?{music:S.settings.music,sfx:S.settings.sfx}:{music:false,sfx:true};
  el('notes').replaceChildren();
  closeAll(false);applyPreferences();scene(S.area);
}
function showSlotBook(){
  if(tryout)return tryoutPanel();
  const slots=range(SLOT_TOTAL).map(readSlot);
  const label={blocked:'浏览器未允许存储',corrupt:'这份存档暂时无法读取',empty:'空白旅程'};
  const cards=slots.map(({i,type,data:s})=>{
    const here=i===saveSlot;
    const photo=s?AREAS[s.area].bg+(s.night?'Night':''):'town';
    const photoBody=s?art(lookKey(s.look),'journeyAvatar')+art(wornKey(s.followed,s.pets[s.followed].t,s),'journeyBuddy'):
      glyph(type==='empty'?'plus':'lock',60);
    return `<article class="journeyCard ${type}">
      <header style="--sky:url('${sceneURL(photo)}')"><b>旅程 ${i+1}</b>${photoBody}</header>
      ${s?`<h3>${esc(s.name)}</h3><span>Lv.${heroLv(s)}　·　${AREAS[s.area].name}</span>
        <div class="journeyFacts"><div>主线 <b>${progress(s)}/25</b></div><div>精灵 <b>${Object.keys(s.pets).length}</b></div></div>
        <small>${here&&storageWarning?'临时进度，请先导出':formatSave(s)}</small>`:
        `<h3>${label[type]}</h3><p>${type==='empty'?'带上伙伴去云海探险，进度保存在这个位置。':type==='corrupt'?'保留了原数据，此位置不会被自动覆盖。':'请检查浏览器的本地存储权限。'}</p>`}
      ${btn(here?'正在游玩':s?'继续旅程':type==='empty'?'新建旅程':'暂不可用','chooseJourney:'+i,'btn '+(here?'aqua':s?'gold':'muted'),disable(here||['blocked','corrupt'].includes(type)))}
    </article>`;
  }).join('');
  popup('我的旅程',`<div class="choiceCards">${cards}</div>
    <p class="tip">每份旅程独立保存。打开网页时，默认回到上一次选择的旅程。</p>
    <div class="buttons">${btn('返回设置','dismiss','btn muted')}${btn('体验旅程','travelStarts','btn')}${btn('导出当前旅程','exportSave','btn gold')}</div>`,
    'slotBook',()=>{shownSlots=null});
  shownSlots=slots;
}
function startNewJourney(slot){
  const draft={slot,name:'云海旅人',look:slot.i,followed:slot.i};
  const looks=LOOKS.map((name,i)=>btn(art(lookKey(i))+`<b>${name}</b>`,'boardChoice:look:'+i,'ticketLook'+(i===draft.look?' selected':''))).join('');
  const team=range(3).map(i=>btn(art(ppic(i,0))+pname(i),'boardChoice:followed:'+i,'ticketBuddy'+(i===draft.followed?' selected':''))).join('');
  popup('旅程 '+(slot.i+1)+' · 登船卡',`<label class="ticketName">我的昵称 <input type="text" maxlength="16" autocomplete="off" id="ticketName" value="${draft.name}" aria-label="新旅程昵称"><small>1 至 8 个字</small></label>
    <div class="ticketLooks">${looks}</div>
    <b>选一只跟在身边，三只伙伴都会加入队伍</b>
    <div class="ticketPals">${team}</div>
    <div class="buttons">${btn('返回选择','slotBook','btn muted')}${btn('出 发','boardShip','btn gold big glint')}</div>`,
    'slotBook',()=>{boarding=null});
  boarding=draft;
  el('ticketName').addEventListener('keydown',e=>{
    if(e.key==='Enter'&&!e.isComposing){e.preventDefault();ACT.boardShip()}
  });
}
function embark(slot,init){
  const res=activateSlot(slot,init);
  if(!res.ok){dismiss();refresh();showSlotBook();toast(res.error);return}
  resumeJourneyWorld();toast((init?'初次见面，':'欢迎回来，')+S.name+'！　旅程 '+(saveSlot+1),'bell');return true;
}
function chooseJourney(i){
  const slot=shownSlots?.[i];
  if(!slot||!['empty','saved'].includes(slot.type)||i===saveSlot)return;
  const go=()=>slot.type==='empty'?startNewJourney(slot):embark(slot);
  if(storageWarning){
    ask('离开当前临时旅程？',`<p>当前窗口的进度尚未写入本地存储，切换后未保存的进度将丢失。请先导出备份。</p>${btn('导出当前存档','exportSave','btn small')}`,go,'离开并切换','取消');
  }else go();
}
function boardChoice(k,i){
  if(!boarding||!['look','followed'].includes(k))return;
  const cards=$$(k==='look'?'.ticketLook':'.ticketBuddy');
  if(!cards[i])return;
  boarding[k]=i;
  cards.forEach((n,j)=>n.classList.toggle('selected',i===j));
}
function boardShip(){
  if(!boarding)return;
  const n=el('ticketName'),name=cleanName(n.value);
  if(!name||[...n.value.trim()].length>8){toast('请输入 1 至 8 个字的昵称');n.focus();return}
  const s=startingData();s.name=name;s.look=boarding.look;s.followed=boarding.followed;
  embark(boarding.slot,s);
}
Object.assign(ACT,{slotBook:showSlotBook,chooseJourney,boardChoice,boardShip});

const BOARDING_ROUTES=[
  ['初访海湾','第一章已完成','潮歌旅人','reef','p4','从第二章开始，带着刚组好的五人队去海边。','adventure','继续主线'],
  ['镜潮启航','主线已完成','听潮船长','tidePort0','boat0','刚收到蓝船票。可以从头探索海图与两队接力。','tide','阅读序章'],
  ['图鉴大师','全形态已收集','云海向导','astralNight','p140','自由搭配最终形态，翻阅全部合技和镜潮绘卷。','page:dex','查看图鉴']
];
let routeDraft=null;
function travelStarts(){
  const slots=range(SLOT_TOTAL).map(readSlot),empty=slots.filter(v=>v.type==='empty');
  const allowed=empty.length>0&&!storageWarning;
  const cards=BOARDING_ROUTES.map(([label,state,name,bg,pic,hint],i)=>{
    const data=JOURNEY_STARTS[i];
    return `<article class="journeyCard tripCard">
      <header style="--sky:url('${sceneURL(bg)}')"><b>${state}</b>${art(pic,'tripArt')}</header>
      <h3>${label}</h3><div class="journeyFacts"><div>主线 <b>${progress(data)}/25</b></div><div>精灵 <b>${Object.keys(data.pets).length}</b></div></div>
      <p>${hint}</p><div class="tripActions">
        ${btn('临时试玩 ↗','openTryout:'+i,'btn small muted')}
        ${tryout?'':btn('创建旅程','startPoint:'+i,'btn small gold',disable(!allowed))}</div></article>`;
  }).join('');
  const note=tryout?'点击临时试玩会新开页面，刷新后重置。可在设置中导出。':storageWarning?'存档遇到问题，请先导出备份。临时试玩可在新窗口中打开。':!empty.length?'没有空位，正式旅程全部保留。临时试玩会新开一个不存档的窗口。':'临时试玩会新开窗口，刷新后重置。创建旅程会保存到下方空位。';
  popup('体验旅程',`<div class="choiceCards">${cards}</div>
    <div class="tripSelect">${tryout?btn('返回','dismiss','btn small muted'):btn(glyph('back',18)+' 我的旅程','slotBook','btn small muted')}
    <div><p>${note}</p>${allowed?`<div class="pickStart">${empty.map(({i},n)=>btn('旅程 '+(i+1)+'　·　空白','routeTo:'+i,
        'btn small '+(!n?'gold':'muted'),'aria-pressed="'+(!n)+'"')).join('')}</div>`:''}</div></div>`,
    'slotBook',()=>{routeDraft=null});
  if(allowed)routeDraft={slots,slot:empty[0]};
}
function routeTo(i){
  if(!routeDraft||routeDraft.slots[i]?.type!=='empty')return;
  routeDraft.slot=routeDraft.slots[i];
  for(const b of $$('.pickStart button')){
    const on=b.dataset.do==='routeTo:'+i;
    b.classList.toggle('gold',on);b.classList.toggle('muted',!on);b.setAttribute('aria-pressed',on);
  }
}
function startPoint(i){
  if(!routeDraft||!BOARDING_ROUTES[i]||!Number.isInteger(i)||storageWarning)return;
  const {slot}=routeDraft;
  if(slot.type!=='empty'||slot.i===saveSlot)return;
  const [label,,name,,pic,,action,go]=BOARDING_ROUTES[i];
  const init=validateData(JOURNEY_STARTS[i]);
  init.name=name;init.area=0;init.night=false;init.look=i;init.goal=i===1?'tide':'';
  init.settings={...S.settings};
  init.log=['从「'+label+'」开始了一次新旅程。'];
  const warning=i?'此进度含有已经通关的剧情。':'可从第二章继续探索。';
  const html=`<div class="startWarning">${art(pic)}<p>将「${label}」保存至空白的旅程 ${slot.i+1}。${warning}创建后可以继续游玩和导出。当前旅程 ${saveSlot+1} 将保留。</p></div>`;
  ask('创建体验旅程？',html,()=>{
    if(!embark(slot,init))return;
    popup('欢迎登船，'+name,`<div class="startWarning">${art('compass')}<p>旅程 ${saveSlot+1} 已就绪。点右上角的齿轮，选择「切换旅程」，随时可以回到先前的进度。</p></div>
      <div class="buttons">${btn('留在广场','dismiss','btn muted')}${btn(go,action,'btn gold big')}</div>`);
  },'创建并进入','暂不创建');
}
Object.assign(ACT,{travelStarts,routeTo,startPoint});

;
'use strict';
const postUnread=a=>postReady(a)&&!S.post.friends[a].read;
const postHearts=a=>`<span class="postHearts" aria-label="好感 ${S.post.friends[a].hearts} / 5">${range(5).map(i=>glyph('heart',19,i<S.post.friends[a].hearts?'filled':'')).join('')}</span>`;
const postName=a=>NPC[AREAS[a].npc][0];
const postStamps=()=>`<div class="postStamps">${S.post.friends.map((f,i)=>`<b class="${f.read?'marked':''}">${f.read?MAIL_ROUTES[i].stamps:'·'}</b>`).join('')}</div>`;
const postDineCTA=()=>btn(S.post.dinner?'回味晚宴':'去赴约'+dot(true),'postDine','btn gold');
const postRideLabel=()=>S.post.riding>=0?MOUNTS[S.post.riding]:postCount()?'步行中':'借用邮机';
const replyButton=a=>btn((postUnread(a)?'拆开回信':'重读回信')+dot(postUnread(a)),'postReply:'+a,'btn '+(postUnread(a)?'gold':'muted'));
function contactTabs(a){
  return `<nav class="postContacts" aria-label="收信人">
    <h3>岛屿通信录<small>${postCount()} / 6</small></h3>
    ${AREAS.map(({npc,name},i)=>{
      const open=postAvailable(i),f=S.post.friends[i];
      return btn(`${face(npc)}<div><strong>${postName(i)}</strong><small>${open?name:'通关 '+(i-1)+'-5'}</small>
        ${open?postHearts(i):''}</div>${open?(f.read?art('mail','received'):f.deliveries?glyph('check',22):''):glyph('lock',23)}${dot(postUnread(i))}`,
        'postPick:'+i,'postPerson '+(i===a?'selected':''),disable(!open));
    }).join('')}
  </nav>`;
}
Pages.post=d=>{
  if(!postAvailable(d.a))d.a=S.post.friends.findIndex((f,i)=>postUnread(i));
  if(!postAvailable(d.a))d.a=S.area;
  const a=d.a,friend=S.post.friends[a],r=MAIL_ROUTES[a],npc=AREAS[a].npc,g=r.gift,first=!friend.deliveries;
  const gift=friend.gift?'已赠礼':friend.hearts===5?'好感已满':'赠送 '+ITEMS[g][0];
  const active=S.post.favorite;
  return frame('风铃驿站','mail',`
    <div class="postLobby" style="background-image:url('${sceneURL('postHome')}')">
      ${contactTabs(a)}
      <div class="postWindow">
        <div class="postWho"><b>${NPC[npc][1]}　·　${postName(a)}</b>${postHearts(a)}</div>
        ${art(npc,'postNpc')}
        <div class="postDesk">
          <p>${postReady(a)?postUnread(a)?'给你的回信到了！听说邮戳里藏着秘密。':'「我把想说的话，都写在那张明信片上啦。」':friend.gift?'「'+r.thanks+'」':'送信积满五颗心就能收到回信，赠礼也能加心。'}</p>
          <div>
            ${btn(art(g)+gift,'postGiftAsk:'+a,'btn postGive',disable(friend.gift||friend.hearts>=5))}
            ${postReady(a)?replyButton(a):btn(art('mail')+' 回信 '+friend.hearts+'/5','postAlbum','btn muted')}
          </div>
        </div>
      </div>
      <section class="postLetter">
        <div class="between"><span>空邮　·　0${a+1}</span>${first?'首封委托':'已送达 '+fmt(friend.deliveries)+' 次'}</div>
        <h2>${r.name}</h2>
        <h4>${glyph('pin',20)} ${AREAS[a].name}　/　收件人　${postName(a)}</h4>
        <p>${r.request}</p>
        <div class="postLine"><b>${glyph('star',22,'filled')} 最高纪录　${friend.best} / 16</b><span>8 环送达　14 环加心</span></div>
        <div class="postVehicle">${art(rideKey(active))}<div><b>${MOUNTS[active]}</b><small>${postCount()?'出发时搭乘':'首次送达后可骑乘'}</small></div>
          ${btn('坐骑','postStable','btn small')}</div>
        <div class="postFlightFooter">
          ${btn(glyph('help')+' 规则','postHelp','btn muted')}
          ${btn(glyph('play',23,'filled')+' 出发送信','postLaunch:'+a,'btn big gold')}
        </div>
      </section>
    </div>`,{cls:'wide',side:btn(glyph('boot')+postRideLabel(),'postStable','btn small muted')+
      btn(glyph('scroll')+' 回信册　'+postCards()+' / 6'+dot(S.post.friends.some((_,i)=>postUnread(i))||postCards()===6&&!S.post.dinner),'postAlbum','btn small gold')});
};
function postStable(){
  const active=S.post.riding;
  popup('我的坐骑',`<div class="rideGallery">
    ${MOUNTS.map((name,m)=>{
      const unlocked=rideOpen(m);
      return `<div class="rideTile ${active===m?'current':''}">
        ${art(rideKey(m))}<h3>${name}</h3>
        <p>${rideInfo(m)}</p>
        ${btn(!unlocked?'尚未获得':active===m?'正在骑乘':'骑上它','ride:'+m,'btn '+(active===m?'muted':'gold'),disable(!unlocked||active===m))}
      </div>`;
    }).join('')}</div>
    <p class="tip">场景中骑乘可提速 45%　·　按 V 上下坐骑　·　飞行时使用上次选中的坐骑</p>
    <div class="buttons">${btn('换回步行','ride:-1','btn muted',disable(active<0))}${btn('回驿站','dismiss','btn')}</div>`,'wider postStable');
}
function postAlbum(){
  popup('岛屿回信册',`<div class="postShelf">${AREAS.map(({npc},a)=>{
    const ready=postReady(a),f=S.post.friends[a];
    return btn(`<span>${ready&&f.read?art('postcard'+a):ready?art('mail'):face(npc)}</span>
      <div><b>${postName(a)}</b><small>${f.read?'邮戳　'+MAIL_ROUTES[a].stamps:ready?'拆开回信':postAvailable(a)?'好感　'+f.hearts+' / 5':'尚未通航'}</small></div>${dot(postUnread(a))}`,
      ready?'postReply:'+a:'postPick:'+a,'postTile '+(f.read?'read':''),disable(!postAvailable(a)));
  }).join('')}</div>
  ${postStamps()}
  ${postCards()===6?postDineCTA():'<p>送信给每一位朋友并集满五颗心，就能读到他们的回信。</p>'}`,'wider postAlbum');
}
function postReply(a){
  if(!postReady(a))return;
  if(current()?.name==='airmail')previous();
  const f=S.post.friends[a];
  if(!f.read){
    f.read=true;message('收到'+postName(a)+'的明信片，邮戳上写着「'+MAIL_ROUTES[a].stamps+'」。');
    commit();Music.fx('level');
  }
  popup('来自'+AREAS[a].name+'的明信片',`<div class="postReplyBody">
    <figure>${art('postcard'+a)}<figcaption>${MAIL_ROUTES[a].name}</figcaption></figure>
    <section><b>给${esc(S.name)}</b>${MAIL_ROUTES[a].reply.split('\n').map(line=>'<p>'+line+'</p>').join('')}
    <footer><i>${MAIL_ROUTES[a].stamps}</i>${postName(a)}</footer></section></div>
    <div class="postReplyFoot">${btn('回信册','postAlbum','btn muted')}${postStamps()}${postCards()===6?postDineCTA():btn('收好','dismiss','btn gold')}</div>`,'postReplyBox');
}
function postGiftAsk(a){
  const f=S.post.friends[a],r=MAIL_ROUTES[a],k=r.gift;
  if(!postAvailable(a)||f.gift||f.hearts>=5)return;
  if(!S.items[k]){
    const [label,go]={shell:['去钓鱼','page:fishing'],clover:['去采集','travel:1'],wheat:['去种植','page:home'],
      fruit:['去集市','page:shop'],drink:['去集市','page:shop'],shard:['去集市','page:shop']}[k];
    return popup('还缺一个'+ITEMS[k][0],items({[k]:1})+'<p>'+ITEMS[k][1]+'<br>也可以继续送信来提高好感。</p><div class="buttons">'+btn('返回','dismiss','btn muted')+btn(label,go,'btn gold')+'</div>');
  }
  const delta=Math.min(5-f.hearts,2);
  ask('送给'+postName(a)+'的礼物',items({[k]:1})+`<p>消耗 1 个${ITEMS[k][0]}，好感度提高 ${delta} 颗心。</p><small>现有 ${S.items[k]} 个　·　每位朋友可以收下一次礼物</small>`,()=>{
    if(!postGift(a))return;
    commit();Music.fx('coin');
    popup(postName(a)+'收下了礼物',`<div class="chatNPC">${art(AREAS[a].npc)}<div><p>${r.thanks}</p>${postHearts(a)}</div></div>
      <div class="buttons">${postReady(a)?replyButton(a):btn('知道啦','dismiss','btn gold')}</div>`);
  },'送出礼物');
}
function postDine(){
  if(postCards()<6)return;
  const first=!S.post.dinner;
  if(first){
    S.post.dinner=true;S.post.riding=S.post.favorite=2;
    message('钟楼里多了一把椅子。朋友们送来了流光天马。');saveData();
  }
  openPage('postFeast',{first});
}
Pages.postFeast=d=>{current().after=()=>{Music.theme('memory');onPageLeave=worldTheme};
  return `<div class="postFeast" style="background-image:url('${sceneURL('postDinner')}')">
    <div>${roundBtn('back','back','返回风铃驿站','dark')}<h2>钟楼的第七把椅子</h2></div>
    <section><p>「${esc(S.name)}，快坐！我们猜了半天，最后一封信会是谁送到的。」<br>
      桌上放着一封新的信。打开一看，只蹦出来一串热腾腾的面包屑。</p>
      <div>${art(rideKey(2))}<b>${d.first?'获得坐骑':'晚宴纪念'} · 流光天马</b>${btn('回到驿站','back','btn gold')}</div>
    </section></div>`;
};
Object.assign(ACT,{
  postContact(a){if(postAvailable(a))openPage('post',{a})},
  postPick(a){if(postAvailable(a)){dismiss();current().data.a=a;refresh()}},
  postGiftAsk,postStable,postReply,postAlbum,postDine,
  postHelp(){
    popup('云上送信',`<div class="postRules">
      <p>沿着金色星轨飞行，让坐骑前端的光点穿过星环。移动鼠标、触屏上下拖动，或按 ↑ ↓、W S 控制高度。</p>
      <p>每条邮路有 16 环。穿过 8 环送达，加 2 颗心。穿过 14 环及以上，加 3 颗心。顺风模式速度较慢，判定范围更大，奖励相同。</p>
      <p>首次送达每条邮路获额外金币、15 星钻和 4 个经验果。赠送一次特产能再加 2 颗心，集齐五颗心后记得拆开回信。</p></div>
      ${btn('明白了','dismiss','btn gold')}`);
  },
  ride(m){
    if(m!==-1&&!rideOpen(m))return;
    if(m!==-1)S.post.favorite=m;
    S.post.riding=m;dismiss();commit(m===-1?'切换为步行':'骑上了'+MOUNTS[m],true,m===-1?lookKey():rideKey(m));
  },
  toggleRide(){
    if(!postCount())return openPage('post');
    stopWalking();ACT.ride(S.post.riding>=0?-1:S.post.favorite);
  },
  postLaunch(a){if(postAvailable(a))openPage('airmail',{a})}
});

;
'use strict';
// Side view flight. Input and the course are stored in fractions of the stage,
// so the route survives display rotation and changes of the browser window.
let courier=null;
function mailCourse(a){
  const interval=[1.46,1.38,1.32,1.24,1.17,1.1][a];
  return MAIL_ROUTES[a].line.map((n,i)=>({at:2+i*interval,y:.5+(n-5)*.065}));
}
function flightLayer(r){
  const n=postName(r.a);
  if(r.phase==='flying')return '';
  if(r.phase==='pause'){
    return `<div class="postBrief"><h2>暂停飞行</h2><p>已飞过 ${r.next} / 16 道星环，收集 ${r.hits} 道。</p>
      <div class="buttons">${btn('返回驿站','back','btn muted')}${btn('重新起飞','retryAir')}${btn('继续飞行','toggleAir','btn gold')}</div></div>`;
  }
  if(r.result){
    const {ok,first,pack,best,hearts,mount,reply}=r.result;
    const title=!ok?'信件被风吹回来了':r.hits===16?'满环送达！':r.hits>=14?'漂亮的飞行！':'信件已送达';
    return `<div class="postBrief airReceipt">
      <h2>${title}</h2>
      <div class="postResult">${art(AREAS[r.a].npc)}
        <div><h3>${n}　${postHearts(r.a)}</h3>
        <p>穿越星环　<b>${r.hits} / 16</b>　${best?'新纪录！':'连穿 '+r.bestChain+' 环'}</p>
        <p>${ok?(hearts?'好感 +'+hearts:'好感已满')+(reply?'　·　收到一封回信！':first?'　·　首次送达':'　·　信件签收'):`还差 ${POST_GOAL-r.hits} 环，再试一次吧。`}</p></div>
      </div>
      ${mount>=0?`<div class="airNewRide">${art(rideKey(mount))}<div><b>获得坐骑 · ${MOUNTS[mount]}</b><small>${mount===0?'已自动骑乘，场景中按 V 切换步行':'在驿站的「坐骑」中切换'}</small></div></div>`:''}
      ${ok?items(pack):'<p class="tip">可以开启顺风模式。移动到星环的高度，等它飞过来。</p>'}
      <div class="buttons">${btn('返回驿站','back','btn muted')}${btn('再飞一次','retryAir','btn '+(reply||mount===0?'':'gold'))}
        ${reply?replyButton(r.a):mount===0?btn('骑回广场','airToPlaza','btn gold'):''}</div></div>`;
  }
  return `<div class="postBrief airStart">
    <small>${AREAS[r.a].name}　/　给${n}的信</small>
    <h2>${MAIL_ROUTES[r.a].name}</h2>
    <div class="postBriefing">${art(rideKey(r.mount))}<div><b>让前端的光点穿过星环</b>
      <p>移动鼠标或手指上下拖动<br>也可使用方向键 ↑ ↓ 或 W S</p></div>
    </div>
    <div class="airTarget"><b>8 环　送达</b><b>14 环　好感 +3</b><b>16 环　满环</b></div>
    <div class="airEasy">${btn((S.post.assist?glyph('check',19):'')+' 顺风模式 · '+(S.post.assist?'开启':'关闭'),'airAssist','btn small '+(S.post.assist?'gold':'muted'),'aria-pressed="'+S.post.assist+'"')}<span>减慢航速，放宽判定</span></div>
    <div class="buttons">${btn('返回驿站','back','btn muted')}${btn(glyph('play',23,'filled')+' 起飞','beginAir','btn gold big')}</div>
  </div>`;
}
function airUpdate(r){
  if(r!==courier)return;
  const fly=r.phase==='flying';
  el('airVeil').innerHTML=flightLayer(r);
  el('airVeil').hidden=fly;
  el('airTop').inert=!fly;el('airPause').hidden=!fly;
  r.keys.clear();r.aim=null;r.dy=0;r.last=performance.now();
  if(fly)el('airTrack').focus({preventScroll:true});
}
function airPause(){
  if(!courier||courier.phase!=='flying')return;
  courier.phase='pause';airUpdate(courier);
}
function airmailKeys(e){
  if(!courier||e.metaKey||e.altKey||e.ctrlKey)return false;
  const r=courier,k=e.key.toLowerCase();
  if(k==='escape'||k===' '&&e.target.tagName!=='BUTTON'){
    e.preventDefault();
    if(!e.repeat){
      if(r.phase==='pause'||r.phase==='flying')ACT.toggleAir();
      else if(k===' '&&r.phase==='ready')ACT.beginAir();
      else if(k==='escape')previous();
    }
    return true;
  }
  if(r.phase!=='flying'||!['w','s','arrowup','arrowdown'].includes(k))return false;
  e.preventDefault();r.aim=null;r.keys.add(k);return true;
}
function moveCourier(r,dt){
  // A small fixed step keeps keyboard controls stable on low-frequency touch displays.
  const dir=(r.keys.has('s')||r.keys.has('arrowdown')?1:0)-(r.keys.has('w')||r.keys.has('arrowup')?1:0);
  const thrust=r.aim===null?dir*.86:clamp((r.aim-r.y)*11,-1.14,1.14);
  r.dy+=(thrust-r.dy)*(1-Math.exp(-dt*22));
  r.y=clamp(r.y+dt*r.dy,.17,.83);
  if(r.y===.17||r.y===.83)r.dy=0;
  r.t+=dt*r.rate;
  const gate=r.gates[r.next];
  if(gate&&r.t>=gate.at){
    const delta=Math.abs(r.y-gate.y),ok=delta<=r.radius;
    if(ok){
      r.hits++;r.chain++;
      r.bestChain=Math.max(r.bestChain,r.chain);
      Music.fx('post'+(r.chain-1)%5);
    }else{r.chain=0;Music.fx('close')}
    gate.hit=ok;r.next++;
    r.events.push({ok,y:gate.y,t:r.t,chain:r.chain});
    el('airCount').textContent=r.hits;
    el('airStatus').textContent=r.hits>=POST_GREAT?'好感 +3':r.hits>=POST_GOAL?'可以送达':'还差 '+(POST_GOAL-r.hits)+' 环';
    el('airFlags').children[r.next-1].className=ok?'passed':'missed';
  }
}
function advanceCourier(r,t){
  if(r!==courier)return;
  if(r.cv.width!==view.w||r.cv.height!==view.h){
    r.cv.width=view.w;r.cv.height=view.h;r.draw=true;
  }
  if(r.phase==='flying'){
    const dt=(t-r.last)/1000;
    if(dt>.55||document.hidden){airPause()}
    else{
      let left=Math.min(.12,dt);
      while(left>0){
        const tick=Math.min(left,1/120);moveCourier(r,tick);left-=tick;
      }
      if(r.t>=r.duration){
        r.phase='done';settleMail(r);airUpdate(r);
        Music.fx(r.result.ok?'level':'close');
      }
      r.draw=true;
    }
  }
  r.last=t;
  if(r.draw){paintCourier(r);r.draw=false}
  r.raf=requestAnimationFrame(n=>advanceCourier(r,n));
}
function startCourier(a){
  const cv=el('airTrack'),img=el('airRider'),mount=S.post.favorite,gates=mailCourse(a);
  const r=courier={
    a,cv,img,mount,gates,ctx:cv.getContext('2d'),phase:'ready',keys:new Set(),events:[],wake:[],draw:true,
    rate:1,radius:.086,t:0,y:.5,dy:0,hits:0,chain:0,bestChain:0,next:0,aim:null,duration:gates.at(-1).at+.96
  };
  function steer(e){
    if(r.phase!=='flying'||e.isPrimary===false)return;
    if(e.type==='pointermove'&&e.pointerType==='mouse'&&!e.movementX&&!e.movementY)return;
    if(e.type==='pointerdown')cv.setPointerCapture(e.pointerId);
    r.keys.clear();r.aim=clamp(point(e).y/view.h,.17,.83);
  }
  function release(e){r.keys.delete(e.key.toLowerCase())}
  function background(){if(document.hidden)airPause()}
  cv.addEventListener('pointerdown',steer);cv.addEventListener('pointermove',steer);
  window.addEventListener('keyup',release);window.addEventListener('blur',airPause);
  document.addEventListener('visibilitychange',background);
  img.addEventListener('load',()=>r.draw=true,{once:true});
  Music.theme('field');
  onPageLeave=()=>{
    cancelAnimationFrame(r.raf);window.removeEventListener('keyup',release);
    window.removeEventListener('blur',airPause);document.removeEventListener('visibilitychange',background);
    courier=null;worldTheme();
  };
  airUpdate(r);advanceCourier(r,performance.now());
}
Pages.airmail=d=>{
  if(!postAvailable(d.a))d.a=0;
  current().after=()=>startCourier(d.a);
  return `<section class="airGame">
    <div id="airSky" style="background-image:url('${sceneURL('postRoad')}')"></div>
    <img id="airRider" src="${pathOf(rideKey(S.post.favorite))}" alt="" hidden>
    <canvas id="airTrack" tabindex="-1" aria-label="上下调整飞行高度"></canvas>
    <div id="airTop">
      <div class="airRecipient">${face(AREAS[d.a].npc)}<div><small>${AREAS[d.a].name}　/　${postName(d.a)}</small><b>${MAIL_ROUTES[d.a].name}</b></div></div>
      <div class="airPath"><div id="airFlags">${range(16).map(()=>'<i></i>').join('')}</div>
        <div class="airRail"><div id="airDistance">${art('mail')}</div></div></div>
      <div class="airScore">${glyph('star',38,'filled')}<div><b><strong id="airCount">0</strong> / 16</b><small id="airStatus">还差 8 环</small></div></div>
      <div id="airPause">${roundBtn('pause','toggleAir','暂停飞行','dark')}</div>
    </div>
    <div class="airHints">${glyph('up',17)} ${glyph('down',17)}　调整高度　·　空格暂停　·　穿过 8 环送达</div>
    <div id="airVeil"></div></section>`;
};
Object.assign(ACT,{
  airAssist(){
    if(courier?.phase!=='ready')return;
    S.post.assist=!S.post.assist;saveData();airUpdate(courier);
  },
  beginAir(){
    const r=courier;if(!r||r.phase!=='ready')return;
    r.phase='flying';r.rate=S.post.assist ? .74 : 1;r.radius=S.post.assist ? .116 : .086;
    airUpdate(r);Music.fx('open');
  },
  toggleAir(){
    if(courier?.phase==='flying')airPause();
    else if(courier?.phase==='pause'){courier.phase='flying';airUpdate(courier)}
  },
  retryAir(){if(['pause','done'].includes(courier?.phase))refresh(false)},
  airToPlaza(){if(courier?.result?.mount===0){closeAll();scene(0,true)}}
});

;
'use strict';
function mailSpark(c,x,y,size,color,sy=1){
  c.fillStyle=color;c.beginPath();
  c.moveTo(x-size,y);c.quadraticCurveTo(x,y,x,y-size*sy);
  c.quadraticCurveTo(x,y,x+size,y);c.quadraticCurveTo(x,y,x,y+size*sy);
  c.quadraticCurveTo(x,y,x-size,y);c.fill();
}
function postCloud(c,x,y,s,alpha){
  c.save();c.globalAlpha=alpha;c.translate(x,y);c.scale(s,s);
  const g=c.createLinearGradient(0,-60,0,20);
  g.addColorStop(0,'#fffdfa');g.addColorStop(.47,'#d7f8ff');g.addColorStop(1,'#c8f3ff00');
  c.fillStyle=g;
  c.beginPath();c.moveTo(-155,12);
  c.quadraticCurveTo(-142,-20,-95,-10);c.bezierCurveTo(-80,-45,-45,-41,-36,-29);
  c.bezierCurveTo(-7,-77,59,-66,70,-22);c.quadraticCurveTo(107,-32,123,-11);c.quadraticCurveTo(172,-15,181,18);c.closePath();c.fill();
  c.fillStyle='#fff9ee';c.beginPath();c.ellipse(56,-44,20,3,0,0,Math.PI*2);c.fill();
  c.restore();
}
function mailRing(c,x,y,rad,t,front,gate,upNext){
  const off=gate.hit===false;
  c.save();c.translate(x,y);
  if(off)c.globalAlpha=.42;
  const ry=rad,rx=rad*.4;
  // Rear and front edges are drawn in separate passes, with the rider between.
  function loop(col,w){
    c.beginPath();c.ellipse(0,0,rx,ry,0,-Math.PI/2,Math.PI/2,!front);
    c.strokeStyle=col;c.lineWidth=w;c.stroke();
  }
  const g=c.createLinearGradient(0,-ry,0,ry);
  g.addColorStop(0,'#fff587');g.addColorStop(.31,'#ffa72f');g.addColorStop(.65,'#ffd557');g.addColorStop(1,'#ff9c1c');
  if(!front){
    const bloom=c.createRadialGradient(0,0,0,0,0,ry*1.28);
    bloom.addColorStop(0,'#fff0975e');bloom.addColorStop(.6,'#fff9c72c');bloom.addColorStop(1,'#fff5c400');
    c.fillStyle=bloom;c.fillRect(-ry*1.4,-ry*1.4,ry*2.8,ry*2.8);
    if(upNext){
      c.lineWidth=2;c.strokeStyle='#fffdacbb';c.beginPath();c.ellipse(0,0,rx+12,ry+13,0,0,Math.PI*2);c.stroke();
      c.setLineDash([4,8]);c.lineDashOffset=t*32;c.beginPath();c.ellipse(0,0,rx+18,ry+19,0,0,Math.PI*2);c.stroke();c.setLineDash([]);
    }
  }
  const passed=gate.hit===true;
  loop(passed?'#226d65':'#a05120',15);
  loop(passed?'#42e1c1':g,12);loop(passed?'#efffff':'#fff8b3',5);
  if(!front&&gate.hit===undefined){
    c.fillStyle='#bc5b1b';c.beginPath();
    for(let i=0;i<10;i++){
      const a=i*.6283185-Math.PI*.5,s=i%2?9:19;
      c.lineTo(Math.cos(a)*s,Math.sin(a)*s);
    }
    c.closePath();c.lineJoin='round';c.lineWidth=5;c.strokeStyle='#a5521a';c.stroke();c.fillStyle='#ffdc45';c.fill();
    c.strokeStyle='#fffed5';c.lineWidth=2;c.stroke();
  }
  if(front){
    for(const sign of [-1,1]){
      const yy=ry*sign;
      c.save();c.translate(0,yy);c.rotate(Math.PI/4);
      c.fillStyle='#ffa334';c.fillRect(-10,-10,20,20);c.strokeStyle='#fff3aa';c.lineWidth=2.4;c.strokeRect(-10,-10,20,20);
      c.fillStyle=passed?'#65faba':'#39dcff';c.fillRect(-6,-6,12,12);c.restore();
    }
    const a=t*3+gate.at*4;
    mailSpark(c,Math.abs(Math.cos(a))*rx,Math.sin(a)*ry,10,'#fff',1.4);
  }
  c.restore();
}
function mailTrail(c,r,x,y,w,h){
  if(S.settings.reduced)return;
  r.wake=r.wake.filter(p=>r.t-p.t<.95);
  if(!r.wake.length||r.t-r.wake.at(-1).t>.017)r.wake.push({y:y/h,t:r.t});
  const colors=[['#ffffff','#ffdf72','#fa5235'],['#ffffff','#76faff','#3474f8'],['#fffacb','#ffbbff','#7882ff']][r.mount];
  const tailX=x-h*.135;
  for(let i=2;i>=0;i--){
    const g=c.createLinearGradient(tailX-w*.31,0,tailX,0);
    g.addColorStop(0,colors[i]+'00');g.addColorStop(1,colors[i]+'c9');
    c.strokeStyle=g;c.lineJoin=c.lineCap='round';c.lineWidth=8+i*8;c.beginPath();
    for(const p of r.wake)c.lineTo(tailX-(r.t-p.t)*w*.35,p.y*h+i*4);
    c.stroke();
  }
  for(let i=0;i<12;i++){
    const n=(i/12+r.t*1.6)%1,p=r.wake[Math.max(0,Math.floor((r.wake.length-1)*(1-.72*n)))];
    if(p)mailSpark(c,tailX-n*w*.22,p.y*h+(7+n*30)*Math.sin(46*i),7*(1-n),colors[i%3],1.4);
  }
}
function postFlightFX(c,r,x,h,vel){
  r.events=r.events.filter(e=>r.t-e.t<.77);
  for(const e of r.events){
    const elapsed=r.t-e.t,life=1-elapsed/.77,y=e.y*h;
    c.save();c.globalAlpha=clamp(life*2,0,1);
    if(e.ok&&!S.settings.reduced){
      for(let i=0;i<22;i++){
        const a=i*2.3999632,s=(45+elapsed*(120+i*7));
        mailSpark(c,x+Math.cos(a)*s-vel*elapsed*.68,y+s*Math.sin(a)+elapsed*elapsed*90,life*(4+i%7),['#fff','#e5fbff','#ffdb38'][i%3],1.5);
      }
    }
    const atY=y<270?y+105:y-110-(S.settings.reduced?0:elapsed*33),label=e.ok?(e.chain>1?e.chain+' 连环！':'+1'):'错过了';
    c.textAlign='center';c.font='900 32px "Microsoft YaHei", sans-serif';c.lineWidth=6;
    c.lineJoin='round';c.strokeStyle=e.ok?'#954220':'#214583';c.fillStyle=e.ok?'#ffed79':'#fff';
    c.strokeText(label,x+116,atY);c.fillText(label,x+116,atY);c.restore();
  }
}
function paintCourier(r){
  const {ctx:c,gates,t}=r,{w,h}=view,less=S.settings.reduced;
  const y=r.y*h,x=w*.25,vel=w*.273,rad=h*r.radius;
  c.clearRect(0,0,w,h);
  const distance=clamp(t/r.duration,0,1),flow=less?0:t;
  el('airDistance').style.width=distance*100+'%';
  el('airSky').style.transform='translate3d('+(-distance*(less?0:12))+'%,0,0)';
  if(!less){
    for(let i=0;i<14;i++){
      const speed=12+(i%5)*8;
      postCloud(c,w+280-((i*593.1+speed*t)%(w+560)),h*(.17+(i*13%15)*.048),.43+(i%6)*.19,.11+i%3*.067);
    }
    c.lineCap='round';
    for(let i=0;i<44;i++){
      const px=w+115-((i*371.3+t*(211+i*11))%(w+230));
      const py=h*(.09+(i*3571%87)/100);
      c.strokeStyle=i%4?'#d9fbff70':'#fff8bcb0';c.lineWidth=1+i%3*.6;
      c.beginPath();c.moveTo(px,py);c.lineTo(px-31-i%9*7,py);c.stroke();
    }
  }
  const pos=gate=>x+(gate.at-t)*vel;
  const visible=gates.filter(g=>pos(g)>-100&&pos(g)<w+100);
  c.save();c.lineCap=c.lineJoin='round';
  for(let i=0;i<gates.length-1;i++){
    const g=gates[i],b=gates[i+1],a=pos(g),z=pos(b);
    if(z<x-120||a>w)continue;
    c.beginPath();c.moveTo(a,g.y*h);
    c.bezierCurveTo(a+(z-a)*.46,g.y*h,z-(z-a)*.46,b.y*h,z,b.y*h);
    c.lineWidth=3;c.strokeStyle='#64ddfeae';c.stroke();c.setLineDash([2,17]);
    c.lineWidth=6;c.strokeStyle='#fff599';c.stroke();c.setLineDash([]);
  }
  for(const g of visible)mailRing(c,pos(g),g.y*h,rad,flow,false,g,g===gates[r.next]);
  if(r.aim!==null&&r.phase==='flying'&&Math.abs(r.y-r.aim)>.04){
    c.beginPath();c.moveTo(x,r.aim*h);c.lineTo(x,y);c.strokeStyle='#ffffffa8';c.lineWidth=3;c.setLineDash([5,9]);c.stroke();c.setLineDash([]);
    mailSpark(c,x,r.aim*h,12,'#fff');
  }
  mailTrail(c,r,x,y,w,h);
  const rideH=h*.213;
  c.save();c.translate(x,y);
  c.rotate(less?0:clamp(r.dy*.24,-.21,.21));
  if(r.img.complete&&r.img.naturalWidth){
    const rideW=rideH*r.img.naturalWidth/r.img.naturalHeight;
    c.drawImage(r.img,-rideW-8,-rideH*.565,rideW,rideH);
  }
  c.restore();
  for(const g of visible)mailRing(c,pos(g),g.y*h,rad,flow,true,g,g===gates[r.next]);
  c.lineWidth=3;c.strokeStyle='#16678f';c.fillStyle='#fff';c.beginPath();c.arc(x,y,8,0,2*Math.PI);c.fill();c.stroke();
  c.fillStyle='#ffc900';c.beginPath();c.arc(x,y,4,0,2*Math.PI);c.fill();
  postFlightFX(c,r,x,h,vel);
  c.restore();
}

;
'use strict';
// Real-time effects are drawn in stage coordinates and never alter the source sprites.
const MAGIC=[
  ['#ff3715','#ffb530','#fffee3'],['#2167fa','#26edff','#e6ffff'],['#1fa340','#baff49','#ffffcd'],
  ['#f9940f','#ffe91f','#fffff5'],['#7620dd','#d572ff','#f6edff'],['#ff9e00','#fff2ac','#ffffff']
];
const PI2=Math.PI*2;
const ease=x=>1-(1-x)**3;
const mix=(a,b,p)=>a+(b-a)*p;
function ray(c,pts,color,w){
  c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);
  c.strokeStyle=color;c.lineWidth=w;c.lineJoin='round';c.lineCap='round';c.stroke();
}
function ring(c,x,y,r,color,width=2,h=1){
  c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.ellipse(x,y,Math.max(0,r),Math.max(0,r*h),0,0,PI2);c.stroke();
}
function flare(c,x,y,r,palette){
  if(r<=0)return;
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,'#ffffff');g.addColorStop(.16,palette[2]);g.addColorStop(.45,palette[1]+'e2');g.addColorStop(1,palette[0]+'00');
  c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
}
function shard(c,x,y,w,h,color,angle){
  c.save();c.translate(x,y);c.rotate(angle);
  c.fillStyle=color;c.beginPath();c.moveTo(0,-h);c.lineTo(w,0);c.lineTo(0,h*.45);c.lineTo(-w,0);c.closePath();c.fill();c.restore();
}
function magicSeal(c,p,col,phase,r){
  c.save();c.translate(p.x,p.foot-21);c.scale(1,.235);c.rotate(phase);
  c.shadowColor=col[0];c.shadowBlur=9;
  ring(c,0,0,r,col[1],5);ring(c,0,0,r*.94,col[2],2);ring(c,0,0,r*.62,col[2],2);
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4,b=(i+1)*Math.PI/4,h=(i+.5)*Math.PI/4;
    ray(c,[[Math.cos(a)*r*.6,Math.sin(a)*r*.6],[Math.cos(h)*r*.91,Math.sin(h)*r*.91],[Math.cos(b)*r*.6,Math.sin(b)*r*.6]],col[1],3);
    shard(c,Math.cos(a)*r*.8,Math.sin(a)*r*.8,3,12,col[2],a+Math.PI/2);
  }
  c.restore();
}
function spellTravel(c,from,to,t,col,ult){
  const loc=q=>[mix(from.x,to.x,q),mix(from.y,to.y,q)-Math.sin(q*Math.PI)*(ult?118:57)];
  const [x,y]=loc(t);
  c.save();c.shadowColor=col[0];c.shadowBlur=14;
  for(let i=8;i>=0;i--){
    const a=Math.max(0,t-.027*i);
    c.globalAlpha=(10-i)/10;
    ray(c,[loc(Math.max(0,a-.028)),loc(a)],col[1],(ult?21:12)*(1-i/10));
    ray(c,[loc(Math.max(0,a-.028)),loc(a)],col[2],(ult?10:6)*(1-i/10));
  }
  c.globalAlpha=1;flare(c,x,y,ult?65:37,col);
  c.restore();
}
function lightning(c,p,phase,col){
  const {x,y}=p;
  for(let j=0;j<3;j++){
    const points=[];
    for(let i=0;i<=10;i++){
      const d=Math.sin(i*212.41+(j+1)*73+Math.floor(phase*13)*11);
      points.push([x+((j-1)*90+d*50)*(10-i)/10,y-(10-i)*39]);
    }
    ray(c,points,col[0],10);ray(c,points,col[1],7);ray(c,points,col[2],3);
  }
}
function impact(c,target,t,e,ult,mode,phase,subject){
  if(t<0||t>1)return;
  const {x,y,foot}=target,col=mode==='heal'?MAGIC[2]:mode==='shield'?MAGIC[1]:MAGIC[e];
  const radius=ult?138:79,exp=ease(t),fade=Math.min(1,(1-t)*2.25);
  c.save();c.globalAlpha=fade;c.shadowColor=col[0];c.shadowBlur=10;
  if(mode!=='hit'){
    const origin=mode==='heal'?foot-27:y+8;
    magicSeal(c,target,col,t*2,81*exp);
    if(mode==='shield')ring(c,x,y,86*exp,col[1],5,1.07);
    for(let j=0;j<13;j++){
      const d=(j*31.74)%1,fx=x+Math.sin(j*83.1)*67,fy=origin-135*t-d*38;
      if(mode==='heal'){
        ray(c,[[fx,fy-7],[fx,fy+7]],col[1],4);ray(c,[[fx-7,fy],[fx+7,fy]],col[2],4);
      }else shard(c,fx,fy,4,14,col[2],.11);
    }
    if(mode==='heal'&&[2,5,19,27,29,43].includes(subject))bloom(c,x,y,t,[5,27,29].includes(subject));
    c.restore();return;
  }
  if(ult){
    if(e===3&&t<.63)lightning(c,target,t,col);
    if(e===0){
      for(let j=0;j<9;j++){
        const a=Math.sin(j*7.1),k=j%3;
        const px=x+a*77,py=foot-t*(130+30*k);
        c.beginPath();c.moveTo(px-22,foot-10);
        c.quadraticCurveTo(px+26*a,py-27,px+33*a,py-110*(1-t));
        c.quadraticCurveTo(px+19,py+64,px+20,foot-10);
        c.fillStyle=k?col[1]+'d1':col[0]+'d1';c.fill();
      }
    }
    if(e===1)for(let i=0;i<5;i++)ring(c,x,y+50-i*27,exp*(67+i*11),i%2?col[2]:col[1],7-i,.38);
    if(e===2||e===5){
      for(let j=-2;j<=2;j++){
        const px=x+j*30,py=foot-220-90*Math.cos(j);
        ray(c,[[px,py],[px,foot]],col[1]+'87',21);
        ray(c,[[px,py+20],[px,foot]],col[2]+'d2',4);
      }
    }
    if(e===4){
      c.save();c.translate(x,y);c.rotate(t*5);
      for(let i=0;i<3;i++){
        c.rotate(PI2/3);c.beginPath();c.arc(0,0,114*exp,.1,1.85);
        c.quadraticCurveTo(133*exp,64*exp,114*exp,8);c.fillStyle=i%2?col[0]:col[1];c.fill();
      }
      c.restore();
    }
    magicSeal(c,target,col,phase*3,exp*119);
  }
  ring(c,x,y,radius*exp,col[2]+'a8',5*(1-t));
  const n=ult?26:13;
  c.shadowBlur=3;
  for(let j=0;j<n;j++){
    const a=(j/n)*PI2+Math.sin(j*123.8)*.1;
    const distance=radius*(.71+(j*13%17)/23)*exp;
    const px=x+Math.cos(a)*distance,py=y+Math.sin(a)*distance+102*t*t-54*t;
    shard(c,px,py,(ult?7:4)*(1-t)+1,(ult?42:24)*(1-t),col[j%3],a+Math.PI/2+t);
  }
  if(!ult){
    const a=phase%2===0?1:-1;
    ray(c,[[x-55*a*exp,y+54*exp],[x+71*a*exp,y-65*exp]],col[1],8*(1-t));
    ray(c,[[x-48*a*exp,y+52*exp],[x+73*a*exp,y-61*exp]],col[2],4*(1-t));
  }
  c.shadowBlur=0;c.globalAlpha*=.86;flare(c,x,y,(1-t)*radius*.81,col);
  if(ult)crest(c,subject,x,y,t,col);
  c.restore();
}
function renderSpells(f,ev,t){
  const c=f.canvas.getContext('2d');
  c.clearRect(0,0,view.w,view.h);
  if(S.settings.reduced||ev.type==='round')return;
  if(ev.type==='duet')return duetSpells(c,f,ev,t);
  if(ev.type==='arrival')return gateRays(c,f,ev,t);
  const m=ev.actor!=null?f.duel.get(ev.actor):null,origin=m&&arenaPoint(m);
  const tone=ev.signal==='guard'?1:ev.signal==='heal'?2:ev.signal==='boost'?5:m?.e??3;
  const col=MAGIC[tone];
  const hitAt=f.cut;
  if(ev.pass!=null&&t<.69)relayTrail(c,f,ev,t/.69);
  if(m&&ev.type==='move'){
    const a=clamp(t/hitAt,0,1),end=arenaPoint(f.duel.get(ev.target)),ang=m.side?-1:1;
    const jump=!ev.ult&&!m.colossus&&['强攻','守卫','奇袭'].includes(spiritSpec(m).role);
    actorTravel(f,c,m,origin,end,jump,t,hitAt);
    if(ev.ult)magicSeal(c,origin,col,t*5,(m.colossus?225:105)*Math.sin(t*Math.PI));
    if(t<hitAt&&ev.ult){
      c.save();c.globalAlpha=Math.sin(a*Math.PI);
      flare(c,origin.x+45*ang,origin.y,70+a*45,col);
      for(let n=0;n<12;n++){
        let u=(a*2+n/12)%1;
        shard(c,origin.x+120*Math.cos(n*617)*(1-u),origin.y+124*Math.sin(n*617)*(1-u),4,19,col[n%3],n*617+1.57);
      }
      c.restore();
    }
    if(t<hitAt&&!jump&&a>.4&&ev.effects.some(o=>o.type==='hit')){
      for(const o of ev.effects.filter(h=>h.type==='hit'&&!h.burn)){
        const dest=arenaPoint(f.duel.get(o.key));
        spellTravel(c,origin,dest,(a-.4)/.6,col,ev.ult);
      }
    }
  }
  if(t>=hitAt){
    const phase=(t-hitAt)/(1-hitAt);
    for(const o of ev.effects){
      if(['bad'].includes(o.type)||o.type==='nice'&&ev.type!=='command')continue;
      const dest=arenaPoint(f.duel.get(o.key));
      impact(c,dest,phase,o.burn?0:tone,ev.ult||ev.type==='command',o.type,f.duel.turns,o.burn?null:m?.id);
    }
  }
}
function duetSpells(c,f,ev,t){
  const [a,b]=ev.pair.map(k=>f.duel.get(k));
  const pair=[a,b],scope=t/f.cut;
  const center={x:view.w*.50,y:view.h*.46,foot:view.h*.67};
  c.save();
  if(scope<1){
    for(const [i,u] of pair.entries()){
      const p=arenaPoint(u),col=MAGIC[u.e];
      magicSeal(c,p,col,(1-2*i)*t*4,119*Math.sin(Math.PI*t));
      if(scope>.48){
        const q=(scope-.48)/.52;
        const arc=p=>[mix(center.x,view.w*(i?.94:.06),p),center.y+Math.sin(p*Math.PI*2+.6)*83*(i?1:-1)];
        for(let j=1;j<=19;j++){
          const from=clamp(1-q+j*.016,0,1),to=clamp(from-.016,0,1);
          ray(c,[arc(from),arc(to)],col[1],22-j);
          ray(c,[arc(from),arc(to)],col[2],(22-j)*.54);
        }
        const [x,y]=arc(1-q);
        flare(c,x,y,82,col);
      }
    }
  }else{
    const q=(t-f.cut)/(1-f.cut);
    c.globalAlpha=Math.min(1,(1-q)*2.4);
    for(const [i,u] of pair.entries()){
      const col=MAGIC[u.e],angle=Math.PI*i+q*PI2,r=ease(q)*view.w*.47;
      ring(c,center.x,center.y,Math.max(0,r-i*18),col[1],5-3*q,.43);
      for(let k=0;k<17;k++){
        const p=angle+k*PI2/17;
        shard(c,center.x+Math.cos(p)*r,center.y+Math.sin(p)*r*.44,6,26*(1-q),col[k%3],p+Math.PI/2);
      }
    }
    const shown=new Set();
    for(const o of ev.effects){
      if(shown.has(o.key))continue;
      shown.add(o.key);
      const end=arenaPoint(f.duel.get(o.key)),u=pair[shown.size%2];
      if(q<.27)spellTravel(c,center,end,q/.27,MAGIC[u.e],true);
      impact(c,end,clamp((q-.16)/.84,0,1),u.e,true,o.type,f.duel.turns,u.id);
    }
    flare(c,center.x,center.y,240*Math.max(0,1-3*q),MAGIC[b.e]);
  }
  c.restore();
}
function bloom(c,x,y,t,gold){
  c.save();c.shadowBlur=0;
  for(let j=0;j<9;j++){
    const a=j*PI2/9+t*2.2,far=32+(70+j%3*14)*ease(t);
    const px=x+Math.cos(a)*far,py=y+Math.sin(a)*far-32*t;
    c.save();c.translate(px,py);c.rotate(a+t*2);c.scale(1-.5*t,1-.4*t);
    c.fillStyle=gold?'#fff2a9':j%2?'#ff90be':'#fdffed';
    c.beginPath();c.moveTo(0,-17);c.bezierCurveTo(-22,-4,-7,20,0,11);
    c.bezierCurveTo(8,19,20,-2,0,-17);c.fill();c.restore();
  }
  c.restore();
}
// Each motif is constructed at the point of contact. Particle angles are
// functions of the playback fraction, so seeking backwards keeps the shapes.
function crest(c,id,x,y,t,col){
  c.save();c.translate(x,y);c.globalAlpha*=Math.min(1,t*13);
  const h=83*ease(t),a=PI2/6;
  if(id===10||id===33){
    c.rotate(-t);
    for(let j=0;j<6;j++){
      c.rotate(a);
      ray(c,[[0,0],[0,-h*1.65]],'#35c8ff',10);
      ray(c,[[0,0],[0,-h*1.65]],'#edffff',5);
      for(const k of [.56,.99]){
        ray(c,[[-h*.42,-h*(k+.33)],[0,-h*k],[h*.42,-h*(k+.33)]],'#bbfbff',6);
      }
    }
  }else if([0,4,14,21,28,31,32,35,36,40,44,45].includes(id)){
    c.rotate(id===4?-.7:.67);
    for(let i=-1;i<2;i++){
      c.save();c.translate(i*28,-i*18);
      c.beginPath();c.moveTo(0,-h*1.89);c.quadraticCurveTo(h*.65,-h*.24,0,h*1.83);
      c.quadraticCurveTo(h*.24,h*.15,0,-h*1.89);
      c.fillStyle=col[2];c.fill();c.strokeStyle=col[1];c.lineWidth=2;c.stroke();c.restore();
    }
  }else if([11,16,22,25,39,47].includes(id)){
    c.rotate(-.6+1.8*t);
    c.fillStyle=col[0]+'b0';c.beginPath();c.arc(0,0,h*1.09,0,PI2);c.fill();
    c.fillStyle='#ffeeaf';c.beginPath();c.arc(0,0,h,-.26*Math.PI,1.26*Math.PI);
    c.bezierCurveTo(-h*.92,h*.92,h*.92,h*.92,h*.68,-h*.73);c.fill();
    ring(c,0,0,h*1.35,col[1],4,.29);
  }else if([12,15,17,18,23,24,26,30,34,37,42,43,46].includes(id)){
    for(let j=0;j<7;j++){
      const rad=.65+Math.sin(j*19.7)*.15;
      const r=h*(1.3+rad*.7),angle=j*PI2/7+t*.76;
      c.save();c.translate(Math.cos(angle)*r,Math.sin(angle)*r-25*t);c.rotate(Math.cos(j+t*4)*.42);
      if(id===18){
        c.fillStyle=j%2?'#e74590':'#2a78c9';
        c.beginPath();c.ellipse(-6,8,12,8,-.4,0,PI2);c.fill();
        ray(c,[[4,8],[4,-24],[21,-15],[17,-9]],c.fillStyle,5);
      }else if(id===15||id===12||id===34||id===26){
        c.rotate(angle);c.fillStyle=id===15?'#ffe891':'#dbffa4';
        c.beginPath();c.moveTo(-22,2);c.quadraticCurveTo(-10,-16,24,0);c.quadraticCurveTo(-1,18,-22,2);c.fill();
        ray(c,[[-19,1],[6,-1]],col[0],2);
      }else{
        shard(c,0,0,6,25,col[2],0);shard(c,0,0,6,25,col[2],Math.PI);
        shard(c,0,0,4,17,'#ffcb46',Math.PI/2);shard(c,0,0,4,17,'#ffcb46',-Math.PI/2);
      }
      c.restore();
    }
  }
  c.restore();
}

;
'use strict';
// Windup, release and recoil bit masks by original sprite. Generated by tools/pack.cjs.
const POSES={"p0":7,"p3":7,"p6":7,"p1":7,"p4":7,"p7":7,"p2":7,"p5":7,"p8":7,"p9":7,"p12":7,"p15":7,"p18":7,"p21":7,"p24":7,"p11":7,"p14":7,"p17":7,"p20":7,"p23":7,"p26":7,"p29":7,"p32":7,"p35":7,"p38":7,"p41":7,"p44":7,"p47":7,"p50":7,"p53":7,"p56":7,"p59":7,"p62":7,"p65":7,"p68":7,"p71":7,"p74":7,"p77":7,"p80":7,"p83":7,"p86":7,"p89":7,"p92":7,"p95":7,"p98":7,"p101":7,"p104":7,"p107":7,"p110":7,"p113":7,"p116":7,"p119":7,"p122":7,"p125":7,"p128":7,"p131":7,"p134":7,"p137":7,"p140":7,"p143":7,"p10":7,"p13":7,"p16":7,"p19":7,"p22":7,"p25":7,"p27":7,"p30":7,"p33":7,"p28":7,"p31":7,"p34":7,"p36":7,"p39":7,"p42":7,"p37":7,"p40":7,"p43":7,"p45":7,"p48":7,"p51":7,"p46":7,"p49":7,"p52":7,"p54":7,"p57":7,"p60":7,"p55":7,"p58":7,"p61":7,"p63":7,"p66":7,"p69":7,"p64":7,"p67":7,"p70":7,"p72":7,"p75":7,"p78":7,"p73":7,"p76":7,"p79":7,"p81":7,"p84":7,"p87":7,"p82":7,"p85":7,"p88":7,"p90":7,"p93":7,"p96":7,"p91":7,"p94":7,"p97":7,"p99":7,"p102":7,"p105":7,"p100":7,"p103":7,"p106":7,"p108":7,"p111":7,"p114":7,"p109":7,"p112":7,"p115":7,"p117":7,"p120":7,"p123":7,"p118":7,"p121":7,"p124":7,"p126":7,"p129":7,"p132":7,"p127":7,"p130":7,"p133":7,"p135":7,"p138":7,"p141":7,"p136":7,"p139":7,"p142":7,"suit00":7,"suit10":7,"suit20":7,"suit01":7,"suit11":7,"suit21":7,"suit02":7,"suit12":7,"suit22":7,"gateBeast0":7,"gateBeast1":7,"gateBeast2":7,"gateBeast3":7,"gateBeast4":7,"gateBeast5":7,"watch0":7,"watch1":7,"watch2":7};

;
'use strict';
// Each cel is a separate original drawing. The battle clock (including replay
// seeks) chooses the pose. Only rigid body travel is interpolated between cels.
function fighterCels(u){
  const key=unitPic(u),mask=S.settings.reduced?0:POSES[key];
  let s=art(key,'poseRest');
  if(!mask)return s;
  for(let k=0;k<3;k++)if(mask&(1<<k))s+=art('pose_'+key+'_'+k,'cel cel'+k);
  return s;
}
function poseAt(n,frame){
  if(!n)return;
  if(frame<0){
    if(n.hasAttribute('data-cel'))n.removeAttribute('data-cel');
  }else if(n.dataset.cel!==String(frame)){
    const image=$('.cel'+frame,n);
    if(image?.complete&&image.naturalWidth)n.dataset.cel=frame;
    else n.removeAttribute('data-cel');
  }
}
function resetPose(n){
  poseAt(n,-1);
  $('.fighterMotion',n).style.transform='';
  const shadow=$('.unitShadow',n);
  if(shadow){shadow.style.transform='';shadow.style.opacity=''}
}
function actorTravel(f,c,m,origin,end,jump,t,hitAt){
  const a=clamp(t/hitAt,0,1),b=clamp((t-hitAt)/(1-hitAt),0,1);
  const dir=m.side?-1:1;
  const n=el('combatant'+m.key);
  if(!n)return;
  const actor=$('.fighterMotion',n),shadow=$('.unitShadow',n);
  const target=f.duel.get(f.ev.target);
  const before=t<hitAt;
  let x=0,y=0,angle=0,lift=0,floor=0;
  const draw=before?(a<.045?-1:a<(jump?.37:.56)?0:1):b<.42?1:b<.58&&jump?0:-1;
  poseAt(n,draw);
  if(jump){
    const span=end.x-origin.x-dir*(target.colossus?198:97);
    const height=end.y-origin.y;
    const spanLength=Math.hypot(span,height);
    const fly=clamp((a-.32)/.68,0,1);
    const back=clamp((b-.115)/.5,0,1);
    const k=before?fly*(2-fly):1-back*(2-back);
    const wind=before?Math.sin(Math.min(1,a/.46)*Math.PI):0;
    const u=before?fly:back;
    lift=4*u*(1-u)*(before?clamp(37+spanLength*.075,57,115):46);
    floor=(end.foot-origin.foot)*k;
    x=k*span-dir*wind*13;
    y=k*height-lift;
    angle=dir*((before?fly:1-back)*6-wind*7);
    if(before&&fly>0&&fly<1){
      const col=MAGIC[m.e];
      c.save();
      c.globalAlpha=.54*Math.sin(fly*Math.PI);
      c.globalCompositeOperation='lighter';
      for(let i=0;i<4;i++){
        const u2=clamp(fly-.23-i*.036,0,1);
        const j=u2*(2-u2);
        const y2=4*u2*(1-u2)*clamp(37+spanLength*.075,57,115);
        const cy=origin.y+14*i-18;
        ray(c,[[origin.x+span*j-dir*48,cy+height*j-y2],[origin.x+x-dir*38,cy+y]],col[i%3],4+i%2*3);
      }
      c.restore();
    }
  }else{
    const build=before?Math.sin(a*Math.PI):0;
    const fire=before?ease(clamp((a-.5)*2,0,1)):1-ease(clamp((b-.12)/.72,0,1));
    const recoil=b>0?Math.sin(Math.min(1,b/.4)*Math.PI):0;
    x=dir*(44*fire-12*build-18*recoil);
    lift=(f.ev.ult?30:14)*Math.sin(Math.PI*clamp(t/.88,0,1));
    y=-lift;angle=dir*(-build*5+fire*3);
  }
  actor.style.transform=`translate3d(${x}px,${y}px,0) rotate(${angle}deg)`;
  shadow.style.transform=`translate(${x}px,${floor}px) scale(${1-lift*.0035})`;
  shadow.style.opacity=String(1-lift*.005);
}
function recoilParty(f,t){
  const ev=f.ev;
  if(S.settings.reduced||!ev||t<f.cut||!ev.effects.length)return;
  const b=clamp((t-f.cut)/(1-f.cut),0,1);
  for(const hit of ev.effects){
    if(hit.type!=='hit'||hit.burn||hit.key===ev.actor||hit.value<=hit.absorb)continue;
    const n=el('combatant'+hit.key);if(!n)continue;
    const body=$('.fighterMotion',n),u=f.duel.get(hit.key);
    poseAt(n,b<.53?2:-1);
    const k=clamp(b/.57,0,1),push=4*k*(1-k)**2*1.7;
    const dir=u.side?1:-1;
    body.style.transform=b>=.58?'':`translate(${dir*(u.colossus?9:ev.ult?30:16)*push}px,${-push*8}px) rotate(${dir*5*push}deg)`;
  }
}

;
'use strict';
/*
 * The only recorder is attached to the live duel. The instant-resolution path
 * uses the same event stream and therefore records commands and all skipped turns.
 * The viewer owns a separate display model. It never advances combat or rewards.
 */
function recordFrames(f){
  f.tape=[];
  f.duel.observe=(event,d)=>{
    f.tape.push({event,round:d.round,turns:d.turns,focus:d.focus,charge:d.charge,
      queue:d.queue.slice(),all:d.all.map(u=>({...u}))});
  };
}
function offerReplay(f){
  f.duel.observe=null;
  const report=$('[data-do="bt:report"]',el('result'));
  if(f.tape.length&&report)report.insertAdjacentHTML('afterend',btn(glyph('undo',19)+' 回放','bt:replay','btn replayBtn'));
}
function beginReplay(source){
  if(F!==source||!source.finished||!source.tape.length||source.source)return;
  const f=F={...source,source,duel:new Duel(source.team,source.enc,source.seed),cursor:-1,
    elapsed:0,at:0,history:[],ev:null,painted:false,paused:false,finished:false,planned:null,raf:0};
  const host=el('combat');
  host.classList.remove('resolved','paused');host.classList.add('replaying');
  el('result').hidden=true;
  const bar=$('.battleBar',host);
  const controls=$('.controls',bar);
  controls.hidden=true;$('.bellCommands',bar).hidden=true;
  controls.insertAdjacentHTML('beforebegin',`<div class="reviewTools" id="reviewTools">
    <span>${glyph('undo',18)} 战斗回放</span>
    ${roundBtn('left','bt:step:-1','上一招  [←]','dark')}
    ${roundBtn('pause','bt:pause','暂停回放  [空格]','dark replayToggle')}
    ${roundBtn('right','bt:step:1','下一招  [→]','dark')}
    <input id="reviewRange" type="range" min="0" max="${f.tape.length-1}" value="0" aria-label="回放进度">
    <b id="reviewTime"></b>
    ${btn('×'+f.speed,'bt:speed','speedControl')}
    ${btn('退出回放','bt:skip','skipControl')}
  </div>`);
  el('reviewRange').addEventListener('input',e=>seekReplay(+e.target.value));
  paintUnits(f);loadReplayFrame(f,0);
  f.raf=requestAnimationFrame(battleLoop);
}
function loadReplayFrame(f,i){
  const snap=f.tape[i];
  const d=f.duel;
  d.all=snap.all;d.turns=snap.turns;d.round=snap.round;d.focus=snap.focus;d.queue=snap.queue;d.charge=snap.charge;
  el('castShade').style.opacity=0;
  showEvent(f,snap.event);
  f.cursor=i;el('reviewRange').value=String(i);
  el('reviewTime').textContent=(i+1)+' / '+f.tape.length;
  for(const u of d.all)el('combatant'+u.key).classList.toggle('focused',u.key===d.focus);
}
function toggleReview(f,pause){
  f.paused=pause;f.at=0;
  el('combat').classList.toggle('paused',pause);
  const t=$('.replayToggle');
  t.innerHTML=glyph(pause?'play':'pause',22,pause?'filled':'');
  t.title=pause?'继续回放  [空格]':'暂停回放  [空格]';t.setAttribute('aria-label',t.title);
}
function seekReplay(i){
  const f=F;if(!f?.source)return;
  toggleReview(f,true);
  f.seeking=true;
  loadReplayFrame(f,clamp(i,0,f.tape.length-1));
  const t=f.ev.type==='arrival'?.49:f.cut+.33*(1-f.cut);
  if(f.ev.type==='arrival')paintUnits(f);
  f.elapsed=t*f.duration;paintBattleFrame(f,t);f.seeking=false;
}
function endReplay(){
  const f=F;if(!f?.source)return;
  cancelAnimationFrame(f.raf);
  F=f.source;
  const host=el('combat');
  host.classList.remove('replaying','paused','showBurst');host.classList.add('resolved');
  el('fightPause').hidden=true;el('ultimate').hidden=true;el('castShade').style.opacity=0;
  if(f.enc.guest)el('gateCurtain').hidden=true;
  if(f.enc.conductor)el('captainCue').hidden=true;
  el('reviewTools').remove();$('.controls',host).hidden=false;$('.bellCommands',host).hidden=false;
  f.canvas.getContext('2d').clearRect(0,0,f.canvas.width,f.canvas.height);
  for(const n of $$('.combatant',host)){
    n.classList.remove('acting','struck','restored');
    resetPose(n);
  }
  for(const p of $$('.floating:not(:empty)',host))p.replaceChildren();
  paintUnits(F);el('roundText').textContent='第 '+F.duel.round+' 回合';
  el('result').hidden=false;
}
function replayCommand(act,key){
  const f=F;
  if(!f?.source)return;
  if(act==='skip'||act==='quit'||act==='return')return endReplay();
  if(act==='step')return seekReplay(f.cursor+key);
  if(act==='pause')return toggleReview(f,!f.paused);
  if(act==='unit'){
    toggleReview(f,true);
    const u=f.duel.get(key);
    if(u)popup('回放 · '+titleOf(u),unitDetails(u),'wider');
    return;
  }
  if(act==='speed'){
    f.speed=f.speed===4?1:f.speed*2;
    $('#reviewTools .speedControl').textContent='×'+f.speed;
  }
}
function replayKeys(e){
  if(e.ctrlKey||e.altKey||e.metaKey)return false;
  const key=e.key;
  if(!['ArrowLeft','ArrowRight',' ','Escape'].includes(key))return false;
  if(key===' '&&e.target.tagName==='BUTTON')return false;
  e.preventDefault();
  if(key==='Escape')endReplay();
  else if(key===' '){if(!e.repeat)replayCommand('pause')}
  else replayCommand('step',key==='ArrowLeft'?-1:1);
  return true;
}

;
'use strict';
let F=null;
const RINGS={
  guard:['涟漪护盾','护盾','rune1','全队获得最大生命 21.5% 的护盾'],
  boost:['雷鸣鼓舞','鼓舞','rune3','全队气势 +40'],
  heal:['清泉净化','治愈','rune2','全队恢复 19% 生命并驱散异常']
};
function fighterSize(u){
  if(u.colossus)return 405;
  const row=Math.floor(u.slot/3);
  return u.boss?[154,163,143][row]:(111+u.t*12)*(1+.037*(row-1));
}
function arenaPoint(u){
  if(u.colossus)return {x:view.w*.732,y:view.h*.747-194,foot:view.h*.747};
  const row=Math.floor(u.slot/3),col=u.slot%3;
  const x=.097+.139*col+.024*(1-row);
  // Every row leaves room for its health and energy bars, even with a large guardian.
  const foot=(row===0?(F?.midChief ? .338 : .365):row===1 ? .595 : .826)*view.h;
  return {x:view.w*(u.side?1-x:x),y:foot-fighterSize(u)*.47,foot};
}
function fighter(u){
  const p=arenaPoint(u),height=fighterSize(u),face=titleOf(u);
  return `<button type="button" class="combatant ${u.side?'enemy':'friend'} ${u.boss?'chief':''} ${u.colossus?'giant':''} ${u.spirit!=null?'spiritUnit':''} ${u.owner===1?'palFighter':''}" id="combatant${u.key}"
    style="left:${p.x/view.w*100}%;top:${p.foot/view.h*100}%;--fh:${height}px;--dir:${u.side?-1:1};z-index:${Math.floor(u.slot/3)+2}"
    data-do="bt:unit:${u.key}" title="${face} · ${F.demo?(u.side?'设为演练目标':'查看状态'):u.side&&!u.colossus&&!F.enc.fixed?'点击集火':'查看详情'}" aria-label="${u.side?'敌方':'我方'}${face}">
    ${F.enc.conductor?.key===u.key?art('heartCrown','leadPin'):''}<span class="unitShadow"></span><i class="underRing"></i>
    <span class="fighterMotion"><span class="battleSprite">${fighterCels(u)}</span></span>
    <span class="infoUnit"><span class="stateIcons"></span>
      <span class="fighterLabel">${attribute(u.e,'mini')}${face}<small>${u.lv}</small></span>
      <span class="unitVitals"><i class="life"></i><i class="shieldBar"></i></span>
      <span class="unitMagic"><i></i></span>
    </span>
    <span class="lockedOn">${glyph('target',25)}集火</span>
  </button>
  <span class="floating" id="fxText${u.key}" style="left:${100*p.x/view.w}%;bottom:calc(${100-100*p.foot/view.h}% + ${height*(u.colossus ? .68 : .71)}px)" data-rise="${Math.max(0,p.foot-108-height*.71)}"></span>`;
}
function teamBanner(side,f){
  const enc=f.enc,enemy=side===1;
  const name=enc.kind==='pier'?pierSide(enc,side):enemy&&enc.kind==='card'?esc(enc.pal.name):enc.captains?esc(cupLeader(enc.captains[side])):enc.kind==='spar'?sideName(side)+' · '+TACTICS[enc.plans[side].tact][0]:enemy?enc.title:esc(S.name);
  const icon=enc.kind==='pier'?pierPortrait(enc,side):enemy&&enc.kind==='card'?palPic(enc.pal):enc.captains?cupAvatar(enc.captains[side]):enc.kind==='spar'?ppic((enemy?enc.enemies:f.team)[0].id,2):enemy?unitPic(enc.enemies[0]):lookKey();
  return `<div class="teamBanner ${enemy?'redTeam':'blueTeam'}">
    ${face(icon)}<div class="bannerVitals"><div class="between"><b>${name}</b><small id="teamCount${side}"></small></div>
      <span class="teamHp" id="teamHp${side}"><i></i></span><span class="teamNums" id="teamNums${side}"></span></div>
  </div>`;
}
function startBattle(enc,team=party(),seed=Math.floor(Math.random()*4294967295)){
  if(F||enc.settled||!team.length||!allowedBattle(enc.kind,enc.i))return;
  if(enc.kind==='wild'&&enc.capture&&S.items.orb<1)return toast('请先补充契约球。');
  dismiss();stopWalking();clearPage();el('notes').replaceChildren();el('screens').hidden=true;el('world').inert=true;
  enc.guest=gateSetup(team,enc);
  enc.conductor=GATE_BATTLES.includes(enc.kind)&&!enc.fixed?pickCaptain(team,S.camp.captain):null;
  const duel=new Duel(team,enc,seed),host=el('combat');
  if(!enc.fixed)duel.booked=duoKeys(team.filter(v=>!v.borrowed),S.duo);
  const f=F={enc,duel,seed,team,elapsed:0,at:0,duration:0,ev:null,cut:0,painted:false,paused:false,finished:false,planned:null,raf:0,
    history:[],speed:S.settings.speed,info:null,midChief:duel.all.some(u=>u.boss&&Math.floor(u.slot/3)===1),
    stepwise:!enc.fixed&&S.settings.stepwise,waiting:false,choosing:false};
  host.hidden=false;host.className=enc.kind==='spar'?'sparMatch':enc.kind==='titan'?'titanMatch':'';
  host.innerHTML=`<div id="battleScene">
    <div class="floorArt" style="background-image:url('${sceneURL(enc.scene)}')"></div>
    <div id="castShade"></div>
    ${duel.all.map(fighter).join('')}
    ${enc.guest?gateBeacon(duel):''}
    <canvas id="magicCanvas" width="${view.w}" height="${view.h}"></canvas>
    <div id="ultimate" hidden></div>
    ${enc.conductor?'<div id="captainCue" hidden></div>':''}
    ${enc.guest?gateCurtain(enc.guest.e):''}
  </div>
  <div class="battleTop">${teamBanner(0,f)}
    <div class="roundCounter"><small>${enc.name}${enc.code?'　'+enc.code:''}</small><b id="roundText">准备</b></div>
    ${teamBanner(1,f)}
  </div>
  <div id="btTip"></div><section id="omenBox" role="dialog" aria-label="应对巨兽绝技" hidden></section>
  ${enc.fixed?'':btn(glyph('play',21,'filled')+' 开始行动','bt:advance','btn gold glint','id="advance" title="开始本回合行动 [空格]" hidden')}
  <div class="battleBar">
    <div class="turnInfo"><div id="turnText"></div><div id="turnOrder"></div></div>
    <div class="bellCommands">${enc.fixed?'':btn(art('duetStar')+'<b>合技</b>','bt:duet','signalBtn','id="duetKey" title="选择合技搭档 [C]"')}
      ${enc.fixed?`<h3>${enc.kind==='pier'?(enc.pair?'护航联练 · '+RELAYS[enc.relay][0]+'接力':'双人切磋　·　你在'+sideName(enc.seat)):(enc.kind==='ring'||enc.kind==='spar'||enc.kind==='card')?'公平对战　·　双方自动出招':enc.kind==='cupView'?'观战模式　·　双方自动出招':rulesLine(enc.fixed)}</h3>`:`<div class="resonance">${art('bell')}<span><b id="chargeText">铃音 100</b><span class="meter energy"><i id="chargeBar"></i></span></span></div>
        ${Object.entries(RINGS).map(([k,[,label,ico,desc]])=>btn(art(ico)+'<b>'+label+'</b>','bt:signal:'+k,'signalBtn',`id="sig-${k}" title="${desc}"`)).join('')}`}
    </div>
    <div class="controls">${enc.fixed?'':btn('自动','bt:strategy','speedControl','id="strategy" title="切换逐回合指挥 [R]"')}${roundBtn('pause','bt:pause','暂停与战况','dark')}
      ${btn('×'+f.speed,'bt:speed','speedControl','title="调整战斗速度"')}
      ${btn(glyph('skip',21,'filled')+' 跳过','bt:skip','skipControl','title="直接结算余下回合"')}
    </div>
  </div>
  <div id="fightPause" hidden></div><div id="result" hidden></div>`;
  f.canvas=el('magicCanvas');
  recordFrames(f);
  Music.theme('battle');Music.fx('bell');
  paintUnits(f);showEvent(f,f.duel.next());f.raf=requestAnimationFrame(battleLoop);
}
function paintUnits(f){
  for(const u of f.duel.all){
    const n=el('combatant'+u.key);if(!n)continue;
    if(u.summoned){
      n.hidden=!!u.dormant;
      el('gateBeacon').hidden=!u.dormant;
      if(u.dormant&&u.guide!==-1&&!f.duel.team(0).some(x=>x.id===u.guide))el('gateBeacon').hidden=true;
      if(u.dormant)continue;
    }
    n.classList.toggle('fallen',!u.alive);n.disabled=!u.alive;
    n.classList.toggle('focused',u.key===f.duel.focus);
    n.classList.toggle('armored',u.shield>0);
    n.classList.toggle('readySuper',u.mp>=100);
    if(u.colossus)n.classList.toggle('awakened',!!u.awakened);
    $('.life',n).style.width=100*u.hp/u.max+'%';
    $('.shieldBar',n).style.width=100*u.shield/u.max+'%';
    $('.unitMagic i',n).style.width=u.mp+'%';
    $('.stateIcons',n).innerHTML=[[u.burn,'灼烧','burning'],[u.frozen,'冰封','ice'],[u.weak,'弱化','weak'],[u.up,'攻击↑','boost'],[u.shield,'护盾','guard'],[u.exposed,'破绽 +30%','burning']].filter(([v])=>v>0).map(([v,label,c])=>`<i class="${c}">${label}</i>`).join('');
  }
  if(f.demo)return;
  for(const side of [0,1]){
    const a=f.duel.all.filter(u=>u.side===side&&!u.dormant);
    const now=total(a.map(u=>u.hp)),max=total(a.map(u=>u.max));
    el('teamCount'+side).textContent=a[0].colossus?(a[0].awakened?'已觉醒':'巨兽先手'):f.duel.team(side).length+' / '+a.length+' 存活';
    $('i',el('teamHp'+side)).style.width=(100*now/max)+'%';
    el('teamNums'+side).textContent=fmt(now)+' / '+fmt(max);
  }
  paintCommand(f);
}
function paintCommand(f){
  if(f.enc.fixed||f.source)return;
  paintStrategy(f);
  el('chargeText').textContent=f.planned?'已蓄势':'铃音 '+f.duel.charge;
  el('chargeBar').style.width=f.duel.charge+'%';
  for(const k of Object.keys(RINGS)){
    el('sig-'+k).classList.toggle('queued',f.planned===k);
    el('sig-'+k).disabled=f.duel.charge<100;
  }
}
function writeTurn(f,ev){
  const d=f.duel;
  const who=ev.actor==null?null:d.get(ev.actor);
  const remain=d.queue.filter(k=>d.get(k).alive);
  const queue=who?[ev.actor,...remain]:remain;
  const side=f.enc.kind==='cupView'?cupLeader(f.enc.captains[d.initiative]):(f.enc.kind==='spar'||f.enc.kind==='pier'&&!f.enc.pair)?sideName(d.initiative):(d.initiative?'敌方':'我方');
  const label=ev.type==='round'?'第 '+d.round+' 回合　'+side+'先手':ev.type==='command'?RINGS[ev.signal][0]:
    ev.type==='duet'?'双人合技  ·  '+ev.skill:titleOf(who)+'  ·  '+(ev.skill||'行动中断');
  el('turnText').innerHTML=`<b class="${who?.side?'foeTurn':''}">${label}</b>`;
  el('turnOrder').innerHTML=queue.map((key,i)=>{
    const u=d.get(key);return `<i class="${u.side?'redGem':''} ${i===0?'currentTurn':''}">${art(unitPic(u))}</i>`;
  }).join('');
  el('roundText').textContent='第 '+d.round+' 回合';
  if(f.source)el('btTip').textContent='';
  else if(ev.type==='round'){
    const tip=f.enc.fixed?(d.round===1?f.enc.skillTip:''):d.round===1&&S.settings.tips?'点击敌人集火　·　下方可预约合技、施放铃音':d.round===7?'激战！双方伤害开始逐回合增长':f.enc.boss&&f.enc.skillTip?f.enc.skillTip:'';
    el('btTip').textContent=tip;
  }
  if(ev.type!=='round'&&(d.round>1||ev.ult))el('btTip').textContent='';
  if(f.enc.kind==='titan')showOmen(f,ev);
  if(ev.reply!=null)el('turnText').firstElementChild.textContent=label+'　·　'+(ev.automatic?'自动':'')+ANSWERS[ev.reply][0];
  const detail=ev.effects.filter(o=>o.type==='hit'||o.type==='heal'||o.trait!=null).map(o=>titleOf(d.get(o.key))+(o.trait!=null?' · ':o.type==='heal'?' +':' −')+o.value).join('、');
  const call=ev.order?'队长技「'+CAPTAIN_GIFTS[ev.order.e][0]+'」 · '+ev.order.targets.length+' 位　':'';
  f.history.unshift({side:who?.side,label,detail:call+(ev.reply==null?'':ANSWERS[ev.reply][0]+'　')+detail});if(f.history.length>120)f.history.pop();
}
function showEvent(f,ev){
  if(!ev)return;
  f.ev=ev;f.elapsed=0;f.painted=false;
  const host=el('combat'),banner=el('ultimate');
  for(const n of $$('.combatant',host)){
    n.classList.remove('acting','struck','restored','unitFlash');
    resetPose(n);
  }
  for(const p of $$('.floating:not(:empty)',host))p.replaceChildren();
  banner.hidden=true;host.classList.remove('showBurst');
  if(f.enc.conductor)el('captainCue').hidden=true;
  f.duration=ev.type==='round'?1040:ev.type==='command'?1250:ev.ult?2110:ev.type==='skip'?960:1250;
  if(S.settings.reduced)f.duration*=.67;
  f.cut=ev.type==='round'?0:ev.type==='command'?.18:ev.type==='skip'?.26:ev.ult?.49:.38;
  if(f.enc.guest)el('gateCurtain').hidden=true;
  if(ev.type==='arrival')showGateEvent(f,ev);
  if(ev.type==='duet')showDuetEvent(f,ev,banner);
  if(ev.type==='round')paintUnits(f);
  if(ev.actor!=null){
    const u=f.duel.get(ev.actor);el('combatant'+u.key).classList.add('acting');
    if(ev.ult){
      if(!f.seeking)Music.cast(u.e,f.speed);host.classList.add('showBurst');banner.hidden=false;
      banner.className='el'+u.e+(u.side?' fromRight':'');
      banner.innerHTML=`<span class="bannerLine"></span>${art(unitPic(u))}<b>${ev.skill}</b>`;
    }
  }
  if(!f.demo)writeTurn(f,ev);
  if(ev.type==='round'&&!f.source&&!f.enc.fixed){
    f.waiting=f.stepwise;paintStrategy(f);
  }
}
function impactEvent(f){
  const ev=f.ev;f.painted=true;
  if(ev.order)showCaptain(f,ev.order);
  if(ev.cancelDuo&&!f.source)toast(regularParty(f.duel).length>=2?'搭档已离场，仍可改选合技。':'搭档已离场，合技预约取消。','duetStar');
  const hasHits=ev.effects.some(o=>o.type==='hit');
  if(ev.type==='round'){return}
  if(!f.seeking){
    if(hasHits)Music.contact(ev.ult||ev.type==='duet');
    else if(ev.effects.some(o=>o.type==='heal'))Music.fx('heal');else Music.fx('guard');
  }
  paintUnits(f);
  for(const o of ev.effects){
    const n=el('combatant'+o.key),hit=o.type==='hit';
    if(hit)n.classList.add('struck');else if(o.type==='heal')n.classList.add('restored');
    const label=hit?(o.burn?'灼烧 ':o.crit?'暴击 ':o.aff>1?'克制 ':o.aff<1?'抵抗 ':'')+o.value:
      o.type==='heal'?(typeof o.value==='number'?'+'+o.value:o.value):
      o.type==='shield'?'盾 +'+o.value:o.value;
    const p=document.createElement('i');p.className=o.type+(o.crit?' critical':'');p.textContent=label;
    el('fxText'+o.key).append(p);
  }
}
function battleLoop(now){
  const f=F;if(!f||f.finished)return;
  const dt=f.at?Math.min(70,now-f.at):0;f.at=now;
  if(!f.paused&&!f.choosing&&!f.waiting&&!f.needDecision&&!document.hidden){
    if(f.canvas.width!==view.w||f.canvas.height!==view.h){f.canvas.width=view.w;f.canvas.height=view.h}
    if(!f.ev&&f.source){
      if(f.cursor+1>=f.tape.length)return endReplay();
      loadReplayFrame(f,f.cursor+1);
    }
    if(!f.ev){
      let ev=null;
      if(f.planned){ev=f.duel.cast(f.planned);f.planned=null;paintCommand(f)}
      ev??=f.duel.next();
      if(!ev){settle();return}
      showEvent(f,ev);
    }
    f.elapsed+=dt*f.speed;
    const t=clamp(f.elapsed/f.duration,0,1);
    paintBattleFrame(f,t);
    if(t>=1){f.ev=null;el('castShade').style.opacity=0}
  }
  f.raf=requestAnimationFrame(battleLoop);
}
function paintBattleFrame(f,t){
    if(!f.painted&&t>=f.cut)impactEvent(f);
    renderSpells(f,f.ev,t);
    recoilParty(f,t);
    if(f.ev.type==='arrival')paintGateEvent(f,t);
    else if(f.ev.type==='duet')paintDuetEvent(f,t);
    else if(f.ev.ult){
      const k=Math.sin(Math.min(1,t*1.72)*Math.PI);
      el('ultimate').style.opacity=Math.min(1,k*3);
      el('ultimate').style.transform=`translateX(${(1-k)*(f.ev.actor>=10?1:-1)*110}px)`;
      el('castShade').style.opacity=k*.7;
    }
    if(f.painted){
      const offset=clamp((t-f.cut)/(1-f.cut),0,1);
      if(f.ev.order)el('captainCue').style.opacity=clamp((1-offset)*5,0,1);
      for(const p of $$('.floating:not(:empty)',el('combat'))){
        const scale=1+.2*Math.sin(Math.min(1,offset*3)*Math.PI);
        const room=+p.dataset.rise-44-23*(p.childElementCount-1);
        p.style.transform=`translateY(${-Math.min(room,ease(offset)*49)}px) scale(${scale})`;
        p.style.opacity=Math.min(1,(1-offset)*4);
      }
    }
}
function unitDetails(u){
  if(u.colossus)return titanDetails(u);
  if(u.spirit!=null)return gateSpiritDetails(u);
  if(u.keeper!=null)return keeperDetails(u);
  const p=SPECIES[u.id];
  return `<div class="inspectBox"><div>${art(unitPic(u))}<h3>${titleOf(u)}　Lv.${u.lv}</h3></div>
    <div class="grow"><h3>生命 ${u.hp} / ${u.max}　护盾 ${u.shield}</h3>${statBlock(u)}</div></div>
      <div class="inspectMoves">${moves(u.id)}</div>
      ${u.focusTrait>=0?`<div class="unitStudy">${art('focus'+u.focusTrait)}<b>${STUDY[u.focusTrait][3]} · ${u.traitUsed?'已触发':'待触发'}</b><span>${STUDY[u.focusTrait][4]}</span></div>`:''}
    <div class="tip">${p.role}　·　${F?.enc.kind==='pier'?pierSide(F.enc,u.side):F?.enc.captains?esc(cupLeader(F.enc.captains[u.side])):F?.enc.kind==='spar'?sideName(u.side):u.side?'敌方':u.borrowed?'借用精灵':'我方'}　·　${u.alive?'气势达到 100 时释放绝技':'已离场'}</div>`;
}
function pauseBattle(mode='main',key){
  const f=F;if(!f||f.finished)return;
  const host=el('fightPause');host.hidden=false;f.paused=true;
  el('combat').classList.add('paused');
  let content='';
  if(mode==='unit')content=unitDetails(f.duel.get(key));
  else if(mode==='retreat')content='<p>现在离开将结束这场战斗，不消耗契约球，也不发放奖励。</p>';
  else content=`<div class="pauseRule">${f.enc.fixed||['titan','gate','tide','watch'].includes(f.enc.kind)?f.enc.skillTip:'每'+(f.enc.resonance===50?'两':'三')+'回合可使用一次铃音技能。点击敌方精灵集火，再点一次取消。'}</div>
    <div class="pauseLogs scroll" data-scroll>${f.history.map(r=>`<div class="${r.side?'opponentLog':''}"><b>${r.label}</b><span>${r.detail}</span></div>`).join('')}</div>`;
  host.innerHTML=`<div class="smallBox battlePauseBox"><h2>${mode==='retreat'?'离开战斗？':mode==='unit'?'精灵状态':'战斗暂停'}</h2>${content}
    <div class="buttons">${mode==='retreat'?btn('确认离开','bt:quit','btn redBtn'):btn('撤 退','bt:retreat','btn muted')}
    ${btn('继续战斗','bt:resume','btn gold big')}</div></div>`;
}
function continueBattle(){
  if(!F||F.finished)return;
  F.paused=false;F.at=0;el('combat').classList.remove('paused');el('fightPause').hidden=true;
}
function leaveBattle(){
  if(!F)return;
  cancelAnimationFrame(F.raf);F=null;el('combat').hidden=true;el('combat').innerHTML='';el('combat').className='';
  el('world').inert=false;worldTheme();
  if(current())refresh();else scene();
}
function settle(){
  const f=F;
  if(!f||f.finished)return;
  if(f.planned&&!f.duel.result)f.duel.cast(f.planned);
  const result=f.duel.run();f.finished=true;cancelAnimationFrame(f.raf);
  f.waiting=false;
  const learned=collectDuet(f.duel);noteSpirit(f);
  if(f.enc.guest)el('gateCurtain').hidden=true;
  f.needDecision=false;el('omenBox').hidden=true;
  const d=f.duel,enc=f.enc;
  el('fightPause').hidden=true;el('combat').classList.remove('paused');el('combat').classList.add('resolved');
  el('castShade').style.opacity=0;el('ultimate').hidden=true;
  f.canvas.getContext('2d').clearRect(0,0,f.canvas.width,f.canvas.height);
  for(const n of $$('.combatant',el('combat')))resetPose(n);
  paintUnits(f);
  if(f.enc.conductor)el('captainCue').hidden=true;
  if(learned)toast('合技谱收录「'+DUETS[d.duet].name+'」　'+S.verses.length+' / '+DUETS.length,'duetBook');
  if(enc.kind==='slate'){finishSlate(f,result);offerReplay(f);return}
  if(enc.kind==='ring'){finishRing(f,result);offerReplay(f);return}
  if(enc.kind==='pier'){pierFinish(f,result);offerReplay(f);return}
  if(enc.kind==='spar'){finishSpar(f,result);offerReplay(f);return}
  if(enc.kind==='tide'){tideResult(f,result);offerReplay(f);return}
  if(enc.kind==='gate'){gateResult(f,result);offerReplay(f);return}
  if(enc.kind==='watch'||enc.kind==='card'){friendResult(f,result);offerReplay(f);return}
  if(enc.kind==='cup'||enc.kind==='cupView'){finishCup(f,result);offerReplay(f);return}
  const win=result.win;
  const reward=win?takeWin(enc,result):null;f.reward=reward;
  if(enc.kind==='flight'&&!win){resolveFlight(enc,result);saveData()}
  if(win){saveData();Music.fx('win')}else Music.fx('fail');
  const isStory=enc.kind==='story',isPuzzle=enc.kind==='puzzle',finalStory=isStory&&enc.i===STORY.length-1;
  const hasNext=isStory&&!finalStory||enc.kind==='tower'&&enc.i<TOWER_MAX-1||isPuzzle&&enc.i<PUZZLES.length-1;
  const i=enc.i;
  const best=f.team.map(u=>({u,n:(d.dealt[u.key]||0)+(d.healed[u.key]||0)})).sort((a,b)=>b.n-a.n)[0].u;
  const quote=enc.kind==='flight'?(win?(S.flight.stage===9?'穿越了最后的风暴，航线已打通！现在，让我们回家。':'航段通过！伙伴的生命会保留，下一步可以选择遗物或全员休整。'):S.flight.hull?'船身耐久剩下 '+S.flight.hull+' 点。保留开战时的生命，调整队伍后再来挑战。':'航船需要维修，已获得的物资都还在。先回到港口吧。'):
    win?(isStory?STORY[i].outro:enc.kind==='tale'?TALES[i].ending:reward.caught?reward.caught.msg:enc.kind==='wild'?'精灵留在了野外，下次可使用契约球结契。':isPuzzle?'漂亮的布阵！你完成了「'+enc.title+'」。':'挑战完成，奖励已放入背包。'):
    isPuzzle?enc.skillTip:allyIds().length<5?'前往青芽森境结契更多精灵，凑满五名队员再来挑战吧。':enc.skillTip||'试试让守卫站在同一行的前排，保护治愈伙伴，或强化刻印与战术。';
  const updates=win&&reward.levels.length?reward.levels.map(v=>`<span>${petIcon(v.id)} Lv.${v.lv}↑</span>`).join(''):'';
  const starLine=win&&isStory?`<div class="resultStars">${stars(reward.stars)}</div>`:'';
  let extra='';
  if(win&&reward.caught){
    const id=reward.caught.id;
    extra=`<div class="newArrival">${petIcon(id)}<b>${pname(id,S.pets[id].t)}　·　结契成功</b></div>`;
  }else if(win&&!isPuzzle){
    extra=`<div class="levels"><b>出战经验 +${reward.exp}</b>${updates}${reward.hero?tag('驭灵师升至 Lv.'+heroLv(),'warm'):''}</div>`;
  }
  const options=[
    btn(isPuzzle?'返回课堂':'返 回','bt:return','btn muted'),
    btn('战况','bt:report','btn muted'),
    !win?btn(isPuzzle?'重新布阵':'调整阵容','bt:adjust','btn gold big'):
    finalStory&&enc.first?btn('钟声回响','bt:ending','btn gold big'):
    hasNext?btn(isStory&&enc.i===0&&allyIds().length<5?'去结契':isPuzzle?'下一课':'下一关','bt:next','btn gold big glint'):
    reward.caught?btn('查看伙伴','bt:pet','btn gold big'):btn('再战一次','bt:retry','btn gold big')
  ];
  if(win&&isStory&&enc.boss&&!finalStory)options.splice(2,0,btn('本章绘卷','bt:album','btn'));
  if(enc.kind==='flight'){
    options.splice(0,options.length,btn('战 况','bt:report','btn muted'),btn(finalFlight(S.flight)?'航行结算':win?'选择补给':'返回航线','bt:return','btn gold big'));
  }
  if(enc.kind==='maze'&&win)options.splice(0,options.length,btn('战 况','bt:report','btn muted'),btn('庭院结算','bt:return','btn gold big'));
  const host=el('result');host.hidden=false;
  host.innerHTML=`<div class="resultPanel ${win?'victory':'defeat'}">
    <div class="resultCrest">${art(win?'trophy':'formation')}<h1>${win?'战 斗 胜 利':'再 接 再 厉'}</h1></div>
    ${starLine}
    <div class="resultCaption">${enc.title}　·　${result.round} 回合　·　${regularParty(d).length} / ${f.team.length} 存活 ${result.reason?' · '+result.reason:''}</div>
    <div class="resultStory"><div>${art(unitPic(best))}<b>${win?'最佳伙伴':'奋战伙伴'}</b></div><p>${enc.kind==='titan'?titanOutcome(f,win):quote}</p></div>
    ${extra}
    ${win?items(reward.loot,'mini'):'<p class="noLoss">本次挑战未消耗道具</p>'}
    <div class="buttons">${options.join('')}</div>
  </div>`;
  offerReplay(f);
}
function damageReport(){
  const d=F.duel;
  const hi=Math.max(1,...Object.values(d.dealt));
  popup('战斗统计',`<div class="reports ${d.all.some(u=>u.summoned&&!u.dormant)?'spiritReports':''}">${[0,1].map(s=>`<div><h3>${F.enc.kind==='pier'?pierSide(F.enc,s):F.enc.captains?esc(cupLeader(F.enc.captains[s])):F.enc.kind==='spar'?sideName(s):s?'敌方':'我方'}</h3>${d.all.filter(u=>u.side===s&&!u.dormant).sort((a,b)=>(d.dealt[b.key]||0)-(d.dealt[a.key]||0)).map(u=>{
    const n=d.dealt[u.key]||0,h=d.healed[u.key]||0;
    return `<div class="reportEntry">${art(unitPic(u))}<div class="grow"><div class="between"><b>${u.owner===1?'友 · ':''}${titleOf(u)}</b><b>${fmt(n)}</b></div>${meter(n,hi,s?'energy':'')}<small>治疗 ${fmt(h)}　${u.alive?'剩余生命 '+fmt(u.hp):'已离场'}</small></div></div>`;
  }).join('')}</div>`).join('')}</div><div class="tip">伤害包括护盾吸收的部分，治疗只计实际回复量。</div>`,'wider');
}
function battleBack(action){
  if(!F)return;
  const {enc,reward}=F,stage=enc.i;
  if(enc.kind==='slate')return exitSlateBattle(action);
  if(enc.kind==='ring')return leaveBattle();
  if(enc.kind==='pier')return pierLeaveBattle(F);
  if(enc.kind==='tide')return exitTideBattle(F,action);
  if(enc.kind==='gate')return exitGateBattle(F,action);
  if(enc.kind==='watch'||enc.kind==='card')return exitFriendBattle(F,action);
  if(enc.kind==='maze'&&enc.mazeResult)return exitMazeBattle(enc);
  if(enc.kind==='cup'||enc.kind==='cupView'){leaveBattle();return}
  if(enc.kind==='titan'){
    leaveBattle();
    if(action==='retry')ACT.titanFight(stage);
    if(action==='adjust')openPage('formation');
    return;
  }
  if(enc.kind==='spar'){
    leaveBattle();
    if(action==='retry')startSpar();
    return;
  }
  if(enc.kind==='flight'&&action!=='quit'){
    if(current()?.name==='preview')stack.pop();
    leaveBattle();
    if(current()?.name!=='flight')openPage('flight');
    return;
  }
  leaveBattle();
  if(action==='quit'||(enc.kind==='puzzle'&&action==='adjust'&&current()?.name==='puzzle'))return;
  if(current()?.name==='preview'||current()?.name==='puzzle'){
    if(stack.length>1)previous();else closeAll(false);
  }
  if(action==='return')return;
  if(action==='album')return openPage('folio',{i:1+Math.floor(stage/5),route:'continue'});
  if(action==='ending')return openPage('folio',{i:5,route:'ending'});
  if(action==='pet')return openPage('pets',{id:reward.caught.id});
  if(action==='next'){
    if(enc.kind==='story'&&!stage&&allyIds().length<5){
      closeAll(false);scene(1,true);preview('wild',S.pets[6]?8:6,1);return;
    }
    if(enc.kind==='story'&&current()?.name==='adventure'){
      current().data.chapter=STORY[stage+1].area;refresh();
    }
    if(enc.kind==='puzzle')return openPage('puzzle',{i:stage+1});
    if(enc.kind==='tower'&&current()?.name==='trials'){current().data.floor=stage+2;current().data.init=false;refresh()}
    return preview(enc.kind,stage+1,enc.area);
  }
  if(enc.kind==='puzzle')return openPage('puzzle',{i:stage});
  preview(enc.kind,stage,enc.area);
  if(action==='adjust')openPage('formation');
}
ACT.bt=(act,key)=>{
  const f=F;if(!f)return;
  if(f.demo)return stageCommand(act,key);
  if(f.source)return replayCommand(act,key);
  if(f.finished){
    if(act==='replay')return beginReplay(f);
    if(act==='report')return damageReport();
    if(['return','adjust','retry','next','pet','ending','album'].includes(act))battleBack(act);
    return;
  }
  if(act==='pause')return f.paused?continueBattle():pauseBattle();
  if(act==='resume')return continueBattle();
  if(act==='retreat')return pauseBattle('retreat');
  if(act==='quit')return battleBack('quit');
  if(f.paused)return;
  if(act==='duet')return openDuetBook(f);
  if(act==='strategy')return changeStrategy(f);
  if(act==='advance'&&!f.needDecision&&f.waiting){
    f.waiting=false;f.at=0;paintStrategy(f);Music.fx('guard');return;
  }
  if(act==='skip')return settle();
  if(act==='speed'){
    f.speed=f.speed===4?1:f.speed*2;
    if(f.enc.kind!=='cupView'&&f.enc.kind!=='pier'&&f.enc.kind!=='ring'){S.settings.speed=f.speed;saveData()}
    $('.controls [data-do="bt:speed"]').textContent='×'+f.speed;return;
  }
  if(act==='unit'){
    const u=f.duel.get(key);
    if(!u?.alive)return;
    if(!u.side||f.enc.fixed||u.colossus)return pauseBattle('unit',key);
    f.duel.focus=f.duel.focus===key?null:key;
    for(const x of f.duel.all)el('combatant'+x.key).classList.toggle('focused',x.key===f.duel.focus);
    Music.fx('tap');return;
  }
  if(act==='signal'&&f.duel.charge===100&&!f.duel.result&&!f.enc.fixed){
    f.planned=f.planned===key?null:key;paintCommand(f);
    if(f.planned)Music.fx('guard');
  }
};

;
'use strict';
let duetDraft=null;
const duetGiftReady=(r,i)=>S.verses.length>=r[0]&&!S.rewards.includes(120+i);
const sameDuo=(pair,keys)=>pair.every(u=>keys?.includes(u.key));
const duetName=duo=>duetScore(...duo.map(id=>SPECIES[id].e)).name;
function duetOpener(){
  const label=S.duo.length?'合技 · '+duetName(S.duo):'合技谱';
  return btn(art('duetBook')+label+dot(DUET_REWARDS.some(duetGiftReady)),'duetBook','btn small gold openDuets');
}
function availablePairs(team){
  const result=[];
  for(const [i,a] of team.entries())for(const b of team.slice(i+1)){
    result.push({pair:[a,b],score:duetScore(a.e,b.e)});
  }
  return result;
}
function openDuetBook(f=null){
  if(f&&(F!==f||f.source||f.paused||f.enc.fixed||f.finished||f.duel.result||f.duel.duet!=null))return;
  const team=f?regularParty(f.duel):party();
  const booked=f?f.duel.booked:duoKeys(team,S.duo);
  const options=availablePairs(team);
  const index=Math.max(0,options.findIndex(p=>sameDuo(p.pair,booked)));
  popup(f?'合技指挥':'星铃合技谱','<div id="duetDesk"></div>','duetPage',()=>{
    if(f){f.choosing=false;f.at=0;el('combat').classList.remove('pickingDuo')}
    duetDraft=null;
  });
  if(f){f.choosing=true;el('combat').classList.add('pickingDuo')}
  duetDraft={f,team,booked,options,index,score:options[index]?.score.i??0,tab:0};
  drawDuets();
}
function duetScene(a,b,photoA,photoB){
  return `<div class="arcPair">${[a,b].map((element,i)=>`<div class="duoArc" style="background-image:url('${sceneURL('arc'+element)}')">${art(i?photoB:photoA)}</div>`).join('')}<i></i></div>`;
}
function duetPreview(score,pair=null){
  const [a,b]=pair||[{e:score.a},{e:score.b}];
  const known=S.verses.includes(score.i);
  const ready=duetDraft.f&&pair?.every(canPerform);
  return `<div class="scorePreview">
    <div class="scoreArt ${pair?'':'noPartners'}">
      ${duetScene(a.e,b.e,pair?unitPic(a):'stone'+a.e,pair?unitPic(b):'stone'+b.e)}
      <div class="scoreTags">${attribute(a.e)}${pair?titleOf(a):'　'}　×　${pair?titleOf(b):'　'}${attribute(b.e)}</div>
      ${known?'<span class="knownScore">已收录</span>':''}
    </div>
    <div class="scoreTitle">${art('duetStar')}<h2>${score.name}</h2>${tag(ready?'可以发动':known?'已收录':'未收录',ready||known?'good':'warm')}</div>
    <p class="scoreEffect">${score.text}</p>
    <small>伤害按搭档当前平均攻击计算，无视防御，不会暴击或增加敌方气势。回复与护盾按各自生命上限计算。</small>
  </div>`;
}
function scrollScores(){
  const host=el('duetScroll'),chosen=$('.pickedScore',host);
  if(!chosen)return;
  const top=chosen.offsetTop;
  if(top<host.scrollTop||top+chosen.offsetHeight>host.scrollTop+host.clientHeight)
    host.scrollTop=clamp(top-host.clientHeight/2,0,host.scrollHeight);
}
function availableScores(d){
  if(!d.options.length)return `<div class="soloDuo">${art('duetStar')}<h3>还缺一位搭档</h3><p>布阵时至少上阵两只精灵，就能演奏合技。</p>${btn('知道了','dismiss','btn gold')}</div>`;
  const {pair,score}=d.options[d.index];
  const armed=sameDuo(pair,d.booked),ready=pair.every(canPerform);
  const list=d.options.map(({pair:p,score:s},i)=>{
    const chosen=sameDuo(p,d.booked);
    const status=chosen?(d.f?'已预约':'开场合技'):d.f?(p.every(canPerform)?'可发动':'可预约'):S.verses.includes(s.i)?'已收录':'待收录';
    return btn(`<span class="performers">${p.map(u=>art(unitPic(u),'',titleOf(u))).join('')}</span>
      <span class="performerText"><b>${s.name}</b><small>${p.map(u=>ELEM[u.e][0]).join(' · ')}　${status}</small></span>`,
      'pickDuo:'+i,'scoreTile'+(d.index===i?' pickedScore':'')+(chosen?' marked':''),`title="${p.map(titleOf).join(' × ')}"`);
  }).join('');
  const command=d.f?ready?'发动合技':'预约合技':'设为开场合技';
  const tip=d.f?pair.map(u=>titleOf(u)+' · '+(u.frozen?'冰封中':u.played?'已就绪':'尚未出招')).join('　　'):
    d.booked?'当前开场合技　'+d.options.find(p=>sameDuo(p.pair,d.booked)).score.name:'可预设一对开场搭档，战斗中还能改选。';
  return `<div class="scoreBody">${duetPreview(score,pair)}
    <div class="duetOptions">
      <div class="between"><h3>选择两名搭档</h3>${tag(d.options.length+' 种搭配','warm')}</div>
      <div class="duetList" id="duetScroll">${list}</div>
      ${d.team.length<4?`<div class="duetLesson">
        <div>${art('duetBook')}<span><b>同属性也能搭档</b>两只不同的火系精灵可以演奏「双日流火」。</span></div>
        <div>${art('duetHarp')}<span><b>合技与铃音互不消耗</b>可以先用「鼓舞」加气势，再让搭档发动合技。</span></div>
      </div>`:''}
    </div>
  </div>
  <div class="scoreBottom"><b>${tip}</b><div class="row">
    ${d.booked?btn(d.f?'取消预约':'取消开场合技','clearDuo','btn muted'):btn('返 回','dismiss','btn muted')}
    ${btn(armed?d.f?'保持预约':'保持设置':command,armed?'dismiss':'setDuo','btn gold big')}
  </div></div>`;
}
function manuscript(d){
  const score=DUETS[d.score];
  const here=d.options.find(({score:s})=>s.i===d.score);
  const list=DUETS.map(s=>btn(`<span>${art('stone'+s.a)}${art('stone'+s.b)}</span>
    <b>${s.name}</b>${S.verses.includes(s.i)?glyph('check',18):'<i></i>'}`,'pickScore:'+s.i,'manuscriptTile'+(s.i===d.score?' pickedScore':''))).join('');
  const rewards=DUET_REWARDS.map(([n,pack],i)=>{
    const claimed=S.rewards.includes(120+i),ready=duetGiftReady([n],i);
    const label=claimed?'已领取':ready?'领取':'差 '+(n-S.verses.length)+' 首';
    return `<div class="duetGift"><strong>${n} 首</strong>${amounts(pack)}${btn(label,'duetGift:'+i,'btn small '+(ready?'gold':'muted'),disable(!ready))}</div>`;
  }).join('');
  const see=here?btn('查看当前搭档','findDuo','btn small gold'):'<small>缺少对应属性的出战伙伴</small>';
  return `<div class="scoreBody">${duetPreview(score,here?.pair)}
    <div class="duetOptions allScores">
      <div class="between"><h3>曲谱一览</h3>${see}</div>
      <div class="manuscript scroll" id="duetScroll" data-scroll>${list}</div>
    </div>
  </div><div class="scoreRewards">${rewards}</div>`;
}
function drawDuets(keep=false){
  const d=duetDraft;if(!d)return;
  const pos=(keep&&el('duetScroll')?.scrollTop)||0;
  el('duetDesk').innerHTML=`<div class="between scoreTabs">
    ${d.f?tag('已暂停 · 每战限一次','good'):tabs(['当前队伍','全部曲谱'+dot(DUET_REWARDS.some(duetGiftReady))],d.tab,'duetTab')}
    <div class="verseCount">${art('duetHarp')} 已收录 <b>${S.verses.length} / ${DUETS.length}</b></div></div>
    ${d.tab?manuscript(d):availableScores(d)}
    <div class="duetHint">${d.tab?'发动合技并获胜即可收录。集齐全部曲谱，解锁「万象指挥家」称号。':'两位搭档都出过招、存活且未冰封时发动。每战一次，优先命中集火目标，跳过也会执行预约。'}</div>`;
  if(el('duetScroll')){el('duetScroll').scrollTop=pos;scrollScores()}
}
function applyDuo(clear=false){
  const d=duetDraft;if(!d)return;
  const option=d.options[d.index];if(!clear&&!option)return;
  const {f}=d;
  if(f){
    if(f!==F||f.finished||f.source||f.enc.fixed||f.duel.duet!=null||f.duel.result)return dismiss();
    f.duel.booked=clear?null:option.pair.map(u=>u.key);
    dismiss();paintStrategy(f);Music.fx(clear?'close':'bell');return;
  }
  S.duo=clear?[]:option.pair.map(u=>u.id);
  dismiss();commit(clear?'已取消开场合技':'开战自动预约「'+option.score.name+'」');
}
Object.assign(ACT,{
  duetBook:()=>openDuetBook(),
  duetTab:i=>{const d=duetDraft;if(!d||d.f)return;d.tab=i;drawDuets()},
  pickDuo:i=>{const d=duetDraft;if(!d?.options[i])return;d.index=i;d.score=d.options[i].score.i;drawDuets(true)},
  pickScore:i=>{const d=duetDraft;if(!d?.tab||!DUETS[i])return;d.score=i;drawDuets(true)},
  findDuo:()=>{const d=duetDraft;if(!d?.tab)return;const i=d.options.findIndex(p=>p.score.i===d.score);if(i>=0){d.tab=0;d.index=i;drawDuets()}},
  setDuo:()=>applyDuo(),clearDuo:()=>applyDuo(true),
  duetGift:i=>{
    if(!duetDraft?.tab||duetDraft.f||!DUET_REWARDS[i]||!duetGiftReady(DUET_REWARDS[i],i))return;
    const [n,pack]=DUET_REWARDS[i];S.rewards.push(120+i);addItems(pack);saveData();
    drawDuets(true);Music.fx('level');toast('已领取 '+n+' 首合技收录奖励','duetHarp');
    if(current()?.name==='formation')refresh();
  }
});
function paintStrategy(f){
  if(f.enc.fixed||f.source)return;
  const mode=el('strategy'),advance=el('advance'),duo=el('duetKey');
  const d=f.duel,waiting=f.waiting&&!f.needDecision&&!f.finished;
  mode.classList.toggle('tactical',f.stepwise);
  mode.setAttribute('aria-pressed',String(f.stepwise));
  mode.textContent=f.stepwise?'逐回合':'自动';
  mode.title=f.stepwise?'切为自动行动 [R]':'每回合开始时暂停，手动指挥 [R]';
  advance.hidden=!waiting;
  el('combat').classList.toggle('commandStep',waiting);
  const used=d.duet!=null,pair=duetPair(d),ready=!used&&regularParty(d).filter(canPerform).length>=2;
  duo.disabled=used||!!d.result||regularParty(d).length<2;
  duo.classList.toggle('primed',!!pair);duo.classList.toggle('sparked',ready&&!pair);
  $('b',duo).textContent=used?'已合奏':pair?'已预约':'合技';
  duo.title=used?'已发动「'+DUETS[d.duet].name+'」':pair?'已预约「'+duetScore(pair[0].e,pair[1].e).name+'」，点击改选 [C]':'暂停选择两位搭档 [C]';
}
function changeStrategy(f){
  if(f.enc.fixed||f.source||f.finished||f.duel.result)return;
  S.settings.stepwise=f.stepwise=!f.stepwise;
  if(!f.stepwise)f.waiting=false;
  else if(f.ev?.type==='round')f.waiting=true;
  else toast('下个回合开始时等你指挥','duetHarp');
  f.at=0;saveData();paintStrategy(f);Music.fx('tap');
}
function showDuetEvent(f,ev,banner){
  const [a,b]=ev.pair.map(k=>f.duel.get(k));
  f.duration=S.settings.reduced?1630:2960;f.cut=.59;
  for(const k of ev.pair)el('combatant'+k).classList.add('acting');
  el('combat').classList.add('showBurst');banner.hidden=false;
  if(!f.source)paintStrategy(f);
  banner.className='duetCut';
  banner.innerHTML=duetScene(a.e,b.e,unitPic(a),unitPic(b))+
    `<div class="duetName"><span>${titleOf(a)}　×　${titleOf(b)}</span><strong>${ev.skill}</strong><small>双 人 合 技</small></div>`;
  if(!f.seeking){Music.fx('bell');Music.fx('skill')}
}
function paintDuetEvent(f,t){
  const banner=el('ultimate');
  const phase=clamp(t/f.cut,0,1);
  const strength=Math.min(1,phase*5,(1-phase)*4);
  el('castShade').style.opacity=strength*.69;
  banner.style.opacity=strength;
  banner.style.transform='none';
  if(S.settings.reduced||phase===1)return;
  banner.style.setProperty('--sweep',(1-ease(strength))*410+'px');
  banner.style.setProperty('--wind',(phase-.5)*40+'px');
}

;
'use strict';
// Coordinates for the sea and its fixed collision silhouettes use a 1440 by
// 810 reference surface. DOM actors use percentages and the wake is canvas.
const seaPoint=(x,y)=>({x:x*14.4,y:y*8.1});
const SEA_ZONES=TIDE_DOCKS.map(p=>({...seaPoint(p.x,p.y),rx:p.relay?94:81,ry:p.relay?91:80}));
const seaDist=(p,q)=>Math.hypot(q.x-p.x,q.y-p.y);
const seaVector=(p,q)=>({x:q.x-p.x,y:q.y-p.y});
const seaBounds=p=>({x:clamp(p.x,52,1388),y:clamp(p.y,131,680)});
const harborPos=i=>({x:SEA_ZONES[i].x,y:SEA_ZONES[i].y+(TIDE_DOCKS[i].y<50?159:-129)});
const pearlPos=i=>seaPoint(TIDE_BOTTLES[i][0],TIDE_BOTTLES[i][1]);
function seaClear(a,b){
  // The closest point on the segment to an island, in normalized ellipse space.
  const delta=seaVector(a,b);
  for(const o of SEA_ZONES){
    const x=(a.x-o.x)/o.rx,y=(a.y-o.y)/o.ry,v=delta.x/o.rx,w=delta.y/o.ry;
    const h=clamp(-(x*v+y*w)/(v*v+w*w||1),0,1);
    if((x+h*v)**2+(y+h*w)**2<1)return false;
  }
  return true;
}
function nearWater(p){
  const q=seaBounds(p);
  if(seaClear(q,q))return q;
  // Touching an island's coast should land the boat near it, never in it.
  for(let d=8;d<160;d+=8){
    for(let j=0;j<16;j++){
      const k=j*Math.PI/8,r=seaBounds({x:q.x+Math.cos(k)*d,y:q.y+Math.sin(k)*d});
      if(seaClear(r,r))return r;
    }
  }
  return harborPos(0);
}
let seaGrid=null,helm=null;
function seaNetwork(){
  if(seaGrid)return seaGrid;
  const nodes=[];
  for(const o of SEA_ZONES)for(let j=0;j<12;j++){
    const a=j*Math.PI/6,p=seaBounds({x:o.x+1.08*o.rx*Math.cos(a),y:o.y+1.08*o.ry*Math.sin(a)});
    if(seaClear(p,p))nodes.push(p);
  }
  const arcs=nodes.map(()=>[]);
  for(const [i,p] of nodes.entries())for(let j=i+1;j<nodes.length;j++){
    const q=nodes[j],d=seaDist(p,q);
    if(d<480&&seaClear(p,q)){arcs[i].push([j,d]);arcs[j].push([i,d])}
  }
  return seaGrid={nodes,arcs};
}
function seaPath(p,q){
  if(seaClear(p,q))return [q];
  const {nodes,arcs}=seaNetwork();
  const g=nodes.map(n=>seaClear(p,n)?seaDist(p,n):Infinity);
  const prev=nodes.map(()=>-1),closed=new Set();
  let end=-1;
  while(closed.size<nodes.length){
    let i=-1,dist=Infinity;
    nodes.forEach((v,j)=>{
      const score=g[j]+seaDist(v,q);
      if(!closed.has(j)&&score<dist){dist=score;i=j}
    });
    if(i<0)break;
    if(seaClear(nodes[i],q)){end=i;break}
    closed.add(i);
    for(const [j,w] of arcs[i])if(!closed.has(j)&&g[i]+w<g[j]){g[j]=g[i]+w;prev[j]=i}
  }
  if(end<0)return [];
  const route=[q];for(let i=end;i>=0;i=prev[i])route.unshift(nodes[i]);return route;
}
function voyageEntry(goal=null){
  if(!tideReady())return ask('镜潮航记',`<div class="voyageInvite">${art('tideBook0')}<b>远航船长又收到了一张空白船票。</b>
    <p>完成云海篇 5-5，即可乘船探索 12 座海岛，和六种新精灵相遇。</p>${meter(progress(),25,'hp')}<span>主线　${progress()} / 25</span></div>`,
    ()=>ACT.adventure(),'去冒险');
  const first=!S.tide.welcomed;
  if(first)return openPage('tideFolio',{i:0,begin:true,goal});
  if(!S.tide.crews){tideBegin();saveData()}
  openPage('tideChart',{goal});
}
function dockCard(p){
  const lock=!tideCanSail(p.i),n=S.tide.stars[p.i],active=tideLead()===p.i&&(!n||S.tide.pass);
  const badge=lock?glyph('lock',15):n?'<i>'+glyph('star',16,'filled')+n+'</i>':glyph('right',17);
  return btn(`<span class="shoreRing"></span>${art('haven'+p.i)}
    <span class="seaCaption"><em>${tideCaption(p.i)}</em>${p.port}${badge}</span>${active?'<b class="harborArrow">◆</b>':''}`,
    'sail:dock:'+p.i,'seaDock'+(lock?' farDock':'')+(active?' nextDock':'')+(p.relay?' bigDock':''),
    at(p.x,p.y)+` aria-label="${tideCaption(p.i)} ${p.port} ${lock?'未解锁':active?'当前目的地':'前往'}"`);
}
function tideShortcut(){
  const open=tideDone(),active=tideLead(),p=TIDE_DOCKS[active];
  if(open===12&&!S.tide.pass)return btn(art('compass')+' 查看航海日志','tideLog','chartLead');
  const detail=S.tide.pass?'继续接力':'下一站';
  return btn(art('compass')+`<span><small>${detail}　·　${TIDE_REGIONS[p.z]}</small><b>${tideCaption(active)}　${p.port}</b></span>${glyph('right',24)}`,'sail:dock:'+active,'chartLead');
}
Pages.tideChart=d=>{
  if(!S.tide.welcomed||!tideReady())return btn('返回云海','close','btn gold');
  const t=S.tide;
  current().after=()=>startHelm(d);
  return `<div class="seaChart" style="background-image:url('${sceneURL('tideRoad')}')">
    <canvas id="wake" width="1440" height="810" aria-label="镜潮海面，点击或用方向键航行"></canvas>
    ${TIDE_DOCKS.map(dockCard).join('')}
    ${TIDE_BOTTLES.map(([x,y,name],i)=>tideBottleOpen(i)&&!t.shells.includes(i)?btn(art('tideShell'),'sail:shell:'+i,'seaLoot',at(x,y)+` aria-label="拾取漂流螺 · ${name}"`):'').join('')}
    <div class="boatHull" id="sailBoat">${art('boat'+t.ship)}</div>
    <div class="seaTop">
      <div class="chartTitle">${roundBtn('back','back','返回','dark')}<div><h1>镜潮航记</h1><small>海岛 ${tideDone()} / 12　${glyph('star',16,'filled')} ${total(t.stars)} / 36</small></div>
        ${roundBtn('help','chartHelp','如何航行','dark')}</div>
      ${tideShortcut()}
      <div class="chartCorner">${btn(art('formation')+' 船队布阵','editFleet','btn')}
        ${btn(art('quests')+' 日志'+dot(tideBonus()&&!t.endings.includes(3)),'tideLog','btn muted')}${roundBtn('close','close','离开海图','dark')}</div>
    </div>
    <div class="seaDepts">${TIDE_REGIONS.map((name,i)=>{
      const open=tideDone()>=4*i,n=tideCount(i);
      const label=!open?'解锁下一海域':n===3?'已集齐':'寻找漂流螺';
      return btn(`<span>${open?art('tideShell'):glyph('lock',23)}${n} / 3</span>${name}`,'tideTrace:'+i,'chartRegion '+(open?'':'closedRegion'),`title="${label}"`);
    }).join('')}</div>
    <div class="seaFoot">
      ${btn(art('boat'+t.ship)+' '+TIDE_SHIPS[t.ship]+glyph('swap',19),'shipyard','seaShip')}
      <div id="steerHint" aria-live="polite"></div>
      ${btn(art('spyglass')+' 寻找漂流螺','traceAny','btn gold')}
    </div>
  </div>`;
};
function updateDeck(h,save=false){
  const p=h.pos,boat=h.boat;
  boat.style.left=p.x/14.4+'%';boat.style.top=p.y/8.1+'%';
  boat.style.setProperty('--dir',h.sign);
  boat.classList.toggle('afloat',h.sailing&&!S.settings.reduced);
  if(save){
    const t=S.tide;
    const x=Number((p.x/14.4).toFixed(4)),y=Number((p.y/8.1).toFixed(4));
    if(t.x!==x||t.y!==y){t.x=x;t.y=y;saveData()}
  }
}
function startHelm(d){
  el('notes').replaceChildren();
  const pos=nearWater(seaPoint(S.tide.x,S.tide.y));
  const h=helm={pos,sign:1,boat:el('sailBoat'),canvas:el('wake'),t:0,last:0,keys:new Set(),motion:{x:0,y:0},sailing:false,
    target:null,path:[],wake:[],hint:'',stamp:0};
  h.c=h.canvas.getContext('2d');
  Music.theme('sailing');
  const release=e=>h.keys.delete(e.key.toLowerCase());
  const clear=()=>{h.keys.clear();h.motion={x:0,y:0};h.last=0};
  window.addEventListener('keyup',release);window.addEventListener('blur',clear);
  document.addEventListener('visibilitychange',clear);
  h.canvas.addEventListener('click',e=>{
    if(isModal()||helm!==h)return;
    const p=point(e);navigateTide(h,{kind:'point',p:nearWater({x:p.x/view.w*1440,y:p.y/view.h*810})});
  });
  onPageLeave=()=>{
    cancelAnimationFrame(h.raf);
    window.removeEventListener('keyup',release);window.removeEventListener('blur',clear);
    document.removeEventListener('visibilitychange',clear);
    if(helm===h){updateDeck(h,true);helm=null}
    worldTheme();
  };
  updateDeck(h);showHelmHint(h);sailingLoop(h,performance.now());
  if(d.goal){
    const g=d.goal;d.goal=null;
    if(g.kind==='shell')traceShell(g.z);
    else if(g.kind==='seek')selectHarbor(g.z);
    else if(g.kind==='log')tideLog(g.tab||0);
    else if(g.kind==='go')ACT.sail('dock',g.i);
  }
}
function navigateTide(h,goal){
  if(!h||isModal())return;
  const path=seaPath(h.pos,goal.p);
  if(!path.length)return toast('附近有浅滩，请先往开阔的海面航行。');
  h.keys.clear();h.motion={x:0,y:0};h.path=path;h.target=goal;
  if(S.settings.reduced){h.pos=goal.p;return finishRoute(h)}
  h.sailing=true;Music.fx('fish');showHelmHint(h);
}
function finishRoute(h){
  if(h!==helm)return;
  const goal=h.target;
  h.path=[];h.target=null;h.sailing=false;updateDeck(h,true);showHelmHint(h);
  if(!goal||goal.kind==='point')return;
  if(goal.kind==='shell')return landShell(goal.i);
  if(goal.kind==='dock')return landAtDock(goal.i);
}
function closeContact(h){
  const shell=TIDE_BOTTLES.findIndex((_,i)=>tideBottleOpen(i)&&!S.tide.shells.includes(i)&&seaDist(h.pos,pearlPos(i))<79);
  if(shell>=0)return {kind:'shell',i:shell,text:'拾取漂流螺'};
  const dock=SEA_ZONES.findIndex((p,i)=>tideCanSail(i)&&seaDist(h.pos,p)<174);
  if(dock>=0)return {kind:'dock',i:dock,text:'靠岸 · '+TIDE_DOCKS[dock].port};
  return null;
}
function showHelmHint(h){
  const goal=h.target,near=!h.sailing&&closeContact(h);
  const html=goal?btn(glyph('pause',19)+' 正在驶向'+(goal.kind==='dock'?TIDE_DOCKS[goal.i].port:goal.kind==='shell'?'漂流螺':'指定海面')+'　·　停船','stopBoat','helmAction'):
    near?btn(glyph('pin',19)+' '+near.text+'　[空格]','sail:'+near.kind+':'+near.i,'helmAction gold'):
    '点击海岛自动航行　·　也可用方向键掌舵';
  if(html!==h.hint){el('steerHint').innerHTML=html;h.hint=html}
}
function sailStep(h,dt){
  const keys=h.keys,p=h.pos,prev={...p};
  if(h.path.length){
    let distance=dt*482;
    while(distance>0&&h.path.length){
      const q=h.path[0],d=seaDist(p,q);
      if(d<=distance){distance-=d;p.x=q.x;p.y=q.y;h.path.shift()}
      else {p.x+=(q.x-p.x)*distance/d;p.y+=(q.y-p.y)*distance/d;distance=0}
    }
  }else{
    const vx=Number(keys.has('arrowright')||keys.has('d'))-Number(keys.has('arrowleft')||keys.has('a'));
    const vy=Number(keys.has('arrowdown')||keys.has('s'))-Number(keys.has('arrowup')||keys.has('w'));
    const speed=338/Math.max(1,Math.hypot(vx,vy)),factor=1-Math.exp(-dt*16);
    h.motion.x+=(vx*speed-h.motion.x)*factor;h.motion.y+=(vy*speed-h.motion.y)*factor;
    if(!vx&&!vy&&Math.hypot(h.motion.x,h.motion.y)<9)h.motion={x:0,y:0};
    const next=seaBounds({x:p.x+h.motion.x*dt,y:p.y+h.motion.y*dt});
    if(seaClear(p,next))Object.assign(p,next);
    else if(seaClear(p,{x:next.x,y:p.y}))p.x=next.x;
    else if(seaClear(p,{x:p.x,y:next.y}))p.y=next.y;
  }
  const moving=seaDist(prev,p)>.005;
  if(moving){
    if(S.settings.reduced)h.drew=false;
    if(Math.abs(p.x-prev.x)>.1)h.sign=Math.sign(p.x-prev.x);
    if(h.t>h.stamp&&!S.settings.reduced){
      h.wake.push({x:p.x-17*h.sign,y:p.y+17,birth:h.t});h.stamp=h.t+.023;
    }
  }
  const stopped=h.sailing&&!moving;
  h.sailing=moving;updateDeck(h,stopped);
  if(!h.path.length&&h.target)finishRoute(h);
  else if(!moving||h.keys.size)showHelmHint(h);
}
function sailingLoop(h,now){
  if(helm!==h)return;
  const dt=h.last?Math.min(.08,(now-h.last)/1000):0;h.last=now;
  if(!document.hidden&&!isModal()){
    h.t+=dt;
    if(h.path.length||h.keys.size||h.sailing||h.motion.x||h.motion.y)sailStep(h,dt);
    if(helm!==h)return;
    if(!S.settings.reduced||!h.drew){paintSea(h);h.drew=true}
  }else if(h.keys.size){h.keys.clear();h.motion={x:0,y:0}}
  h.raf=requestAnimationFrame(n=>sailingLoop(h,n));
}
function chartKeys(e){
  if(e.ctrlKey||e.metaKey||e.altKey||!helm)return false;
  const h=helm,k=e.key.toLowerCase();
  if(['arrowleft','arrowright','arrowup','arrowdown','w','a','s','d'].includes(k)){
    h.path=[];h.target=null;h.keys.add(k);e.preventDefault();return true;
  }
  if(k===' '&&e.target.tagName!=='BUTTON'){
    e.preventDefault();
    if(!e.repeat){
      const near=closeContact(h);
      if(h.target)ACT.stopBoat();else if(near)ACT.sail(near.kind,near.i);
      else ACT.sail('dock',tideLead());
    }
    return true;
  }
  if(k==='escape'&&h.target){e.preventDefault();ACT.stopBoat();return true}
  return false;
}
function paintSea(h){
  const c=h.c,now=h.t;
  c.clearRect(0,0,1440,810);
  // Each archipelago has a warm dotted shipping lane. Currents below the
  // route and widening eddies behind the hull track elapsed sailing time.
  c.save();c.lineCap='round';
  for(const [i,q] of SEA_ZONES.entries()){
    if(!i)continue;
    const p=SEA_ZONES[i-1];
    const ready=tideCanSail(i),axis=p.x===q.x;
    c.beginPath();c.moveTo(p.x,p.y);
    c.quadraticCurveTo((p.x+q.x)*.5+(axis?55:0),(p.y+q.y)*.5+(axis?0:i%4?-47:52),q.x,q.y);
    c.setLineDash([]);c.strokeStyle=ready?'#2b4a7b77':'#11204033';c.lineWidth=8;c.stroke();
    c.setLineDash([3,13]);c.lineDashOffset=S.settings.reduced?0:-now*13;
    c.lineWidth=ready?5:4;c.strokeStyle=ready?'#ffe29a':'#b8ddff70';c.stroke();
  }
  c.restore();
  if(h.path.length){
    const end=h.path.at(-1);
    c.save();c.setLineDash([10,7]);c.strokeStyle='#fffbda';c.lineWidth=3;
    c.beginPath();c.moveTo(h.pos.x,h.pos.y);for(const q of h.path)c.lineTo(q.x,q.y);c.stroke();c.restore();
    ring(c,end.x,end.y,14+Math.sin(now*7)*5,'#ffe889',3,.53);
  }
  if(!S.settings.reduced){
    c.save();
    for(let j=0;j<74;j++){
      const phase=now*(.5+j%4*.12)+j*93.1;
      const x=(j*647+42+Math.cos(phase)*6)%1440,y=(j*253+45)%810;
      c.globalAlpha=.09+Math.max(0,Math.sin(phase))**5*.61;
      if(j%5)ray(c,[[x-11,y],[x-4,y+1],[x+7,y-1]],'#cefffd',1.5);
      else {shard(c,x,y,1.6,7,'#fff4cf',0);shard(c,x,y,1.4,9,'#fff4cf',Math.PI/2)}
    }
    h.wake=h.wake.filter(v=>now-v.birth<.89);
    h.wake.forEach((v,j)=>{
      const age=(now-v.birth)/.89;
      c.globalAlpha=.58*(1-age);
      c.beginPath();c.ellipse(v.x,v.y,6+age*33,2+age*13,.04,.09,Math.PI-.09);
      c.strokeStyle=j%3?'#c5ffff':'#ffffff';c.lineWidth=1.4;c.stroke();
    });
    c.restore();
  }
  const x=h.pos.x,y=h.pos.y+17;
  c.beginPath();c.ellipse(x,y,51,12,0,0,PI2);c.fillStyle='#06285761';c.fill();
  ring(c,x,y,49,'#c0feffb5',2,.18);
}

;
'use strict';
function selectHarbor(z){
  if(!helm)return;
  const i=z*4+3;
  if(!tideCanSail(i))toast('先跟随航线，抵达「'+TIDE_DOCKS[i].port+'」。');
  ACT.sail('dock',tideCanSail(i)?i:tideLead());
}
function traceShell(z){
  if(!helm)return;
  const list=range(9).filter(i=>(z==null||Math.floor(i/3)===z)&&!S.tide.shells.includes(i));
  if(!list.length)return tideLog(1);
  const i=list.find(k=>tideBottleOpen(k));
  if(i==null){
    const step=Math.floor(list[0]/3)*4+list[0]%3;
    ask('潮水还没退',`<div class="lockSail">${art('spyglass')}<p>通过海岛 ${tideCaption(step)}「${TIDE_DOCKS[step].port}」后，新的漂流螺就会浮出水面。</p></div>`,
      ()=>ACT.sail('dock',tideLead()),'前往下一站');return;
  }
  ACT.sail('shell',i);
}
function landShell(i){
  const gift=pickTideShell(i);if(!gift)return;
  const {newPet}=gift;
  Music.fx(newPet!=null?'level':'coin');saveData();refresh();
  const z=Math.floor(i/3),[,,title,note]=TIDE_BOTTLES[i],n=tideCount(z);
  popup('漂流螺 · '+title,`<div class="shorePresent">${art('tideShell')}<p>${note}</p></div>
    ${items(gift.gift,'mini')}
    ${newPet!=null?`<div class="aboardPal">${petIcon(newPet)}<span>集齐本区的漂流螺<b>${pname(newPet)} 和你结契了！</b></span></div>`:tag(TIDE_REGIONS[z]+'　'+n+' / 3','good')}
    <div class="buttons">${btn('继续航行','dismiss','btn muted')}
    ${tideBonus()&&!S.tide.endings.includes(3)?btn('读隐藏尾声','readSea:3','btn gold'):newPet!=null?btn('查看伙伴','train:'+newPet,'btn gold'):btn('查看日志','tideLog','btn gold')}</div>`,'wider');
}
function landAtDock(i){
  if(!tideCanSail(i))return;
  if(!tideCast(i))return confirmRelay();
  const next=S.tide.pass?.i===i;
  const choice=next?S.tide.pass.choice:Math.max(0,S.tide.choices[i]);
  openPage('tidePort',{i,line:0,choice,ready:next});
}
function confirmRelay(){
  const pass=S.tide.pass;if(!pass)return;
  const p=TIDE_DOCKS[pass.i];
  ask('还有一段接力',`<div class="lockSail">${art('haven'+pass.i)}<p>晨风队已在${p.port}完成前段。暮光队的伙伴还在等你，完成接力后可以挑战其他岛屿。</p></div>`,
    ()=>ACT.sail('dock',pass.i),'继续接力');
}
function shipyard(){
  const t=S.tide;
  popup('选择帆船',`<div class="shipChoice">${TIDE_SHIPS.map((name,i)=>{
    const lock=tideDone()<4*i;
    return btn(art('boat'+i)+`<h3>${name}</h3><span>${lock?'完成 '+i+'-4':t.ship===i?'正在驾驶':'换乘'}</span>`,'boardBoat:'+i,'tideBoatCard'+(i===t.ship?' chosen':''),disable(lock));
  }).join('')}</div>
  <p class="tip">帆船外观不会影响航速或战斗属性。</p>`,'wider');
}
function chartHelp(){
  popup('镜潮领航手册',`<div class="seaHelp">
    <section>${art('boat0')}<div><h3>点选海岛即可自动靠岸</h3><p>点海面可自由航行，方向键或 WASD 手动掌舵。空格靠岸或停船。顶部指南针会带你去下一站。</p></div></section>
    <section>${art('tideShell')}<div><h3>每片海域有两种新伙伴</h3><p>前三站各会唤醒一枚漂流螺，点击右下角的望远镜可以找到它们。找齐三枚和通过本区接力战各能结契一只精灵。</p></div></section>
    <section>${art('formation')}<div><h3>两支船队，各五名伙伴</h3><p>每区第一、三站由晨风队挑战，第二站由暮光队挑战。主港由两队接力。每战获胜、全员存活、六回合内获胜各得一星，接力取两队中较低的一次。</p></div></section>
    <section>${art('compass')}<div><h3>航线由你决定</h3><p>主港留灯或扬帆的票数决定结局。重访并获胜可更改投票，已收录的结局会保留。全航线完成并集齐九枚漂流螺可看隐藏尾声。</p></div></section>
  </div><div class="buttons">${btn('我知道了','dismiss','btn gold big')}</div>`,'wider');
}
function sail(kind,i){
  const h=helm;
  if(!h||!Number.isInteger(i)||isModal())return;
  if(kind==='dock'){
    if(!tideCanSail(i)){
      const n=tideLead();
      return ask('前方有雾',`<div class="lockSail">${art('haven'+n)}<p>先前往 ${tideCaption(n)}「${TIDE_DOCKS[n].port}」，逐站点亮航线。</p></div>`,()=>ACT.sail('dock',n),'自动领航');
    }
    if(!tideCast(i))return confirmRelay();
    navigateTide(h,{kind,i,p:harborPos(i)});
  }else if(kind==='shell'&&tideBottleOpen(i)&&!S.tide.shells.includes(i))navigateTide(h,{kind,i,p:pearlPos(i)});
}
function tideTalk(d,p){
  const [lines]=SEA_TALES[d.i],[who,text]=lines[d.line],[name,role,image]=TIDE_ROLES[who];
  const last=d.line===lines.length-1;
  return `<div class="portDebate">
    ${art(image,'sailVoice',name)}
    <div class="sailSpeech">
      <div class="between"><div class="row"><h2>${name}</h2>${tag(role)}</div><span>${d.line+1} / ${lines.length}</span></div>
      <p>${seaWords(text)}</p>
      <div class="between">
        ${btn('上一句','dockLine:-1','btn muted small',disable(d.line===0))}
        ${btn((last?'准备挑战':'下一句')+glyph('right',19),'dockLine:1','btn gold big')}
      </div>
    </div>
  </div>`;
}
function crewFilm(team,enemies=false){
  return `<div class="crewFilm">${team.map(u=>btn(art(unitPic(u))+attribute(u.e,'mini')+
    `<b>${titleOf(u)}</b><small>Lv.${u.lv}</small>${u.borrowed?'<em>借</em>':u.boss?'<em>首</em>':''}`,
    'seaUnit:'+Number(enemies)+':'+u.key,'crewPhoto el'+u.e,`title="查看${titleOf(u)}的技能"`)).join('')}</div>`;
}
function dockBrief(d,p){
  const {enc,team}=tideEncounter(d.i,d.choice),t=S.tide;
  const [weather,tip]=TIDE_LAWS[enc.law],phase=!!enc.phase;
  const first=!t.stars[d.i],gift=p.relay&&first?'结契 '+pname(42+p.z*2):'';
  const chosen=phase?enc.choice:d.choice;
  const headline=phase?'接力后段 · 已选择'+TIDE_BLESSINGS[chosen][0]:p.relay?'决定主港的航向':'选择航行祝福';
  const hint=phase?'前段 '+t.pass.star+' 星，额外获得 '+(t.pass.star*5)+'% 生命护盾。':p.relay?'接力胜利后，选择将计入结局。':'本次选择仅影响这场战斗。';
  return `<div class="dockBrief">
    <aside class="dockWish">
      <h2>${headline}</h2><p>${hint}</p>
      ${TIDE_BLESSINGS.map(([type,text],j)=>btn(art(j?'boat0':'haven3')+`<span>
        <b>${SEA_TALES[d.i][1][j]}</b><small>${type}　·　${text}</small></span>${chosen===j?glyph('check',22):''}`,
        'chooseWind:'+j,'blessingCard'+(chosen===j?' active':''),disable(phase&&chosen!==j))).join('')}
      <div class="seaPrize"><b>${p.relay?'接力完成 · ':''}${first?'首胜奖励':'重游奖励'}</b>
        ${gift?tag(gift,'warm'):''}</div>${amounts(enc.gift)}
    </aside>
    <section class="dockDetail">
      <div class="between"><h3>${art('compass')}${weather}</h3><span>${tip}</span></div>
      <div class="between"><b>${phase?'后段':p.relay?'前段':'守岛'}精灵</b><small>先手值 ${speedOf(enc.enemies)}</small>${powerTag(rating(enc.enemies))}</div>
      ${crewFilm(enc.enemies,true)}
      <div class="between"><b>${TIDE_CREWS[enc.crew]}　·　${TACTICS[t.crews[enc.crew].tact][0]}</b><small>先手值 ${speedOf(team)}</small>${powerTag(rating(team))}</div>
      ${crewFilm(team)}
      <p class="tip">点击查看精灵技能。本关伙伴临时提升至至少 Lv.${p.lv}，以最终形态出战。</p>
    </section>
  </div><div class="dockBar">${phase?btn('重来接力','resetRelay','btn muted'):btn('回看对话','dockRead','btn muted')}
    ${btn(art('formation')+' 船队布阵','editFleet:'+enc.crew)}
    ${btn(phase?'接力后段':p.relay?'接力前段':'出 战','castOff','btn gold big glint')}
  </div>`;
}
Pages.tidePort=d=>{
  if(!tideCast(d.i))return btn('返回海图','back');
  const p=TIDE_DOCKS[d.i];
  if(S.tide.pass){d.ready=true;d.choice=S.tide.pass.choice}
  Music.theme('sailing');onPageLeave=()=>worldTheme();
  return `<section class="harborScene ${d.ready?'briefing':''}" style="background-image:url('${sceneURL('tidePort'+p.z)}')">
    <div class="harborHead">${roundBtn('back','back','返回海图','dark')}
      <div><small>${TIDE_REGIONS[p.z]}　·　${tideCaption(p.i)}　${p.port}</small><h1>${p.name}</h1></div>
      ${S.tide.stars[d.i]?stars(S.tide.stars[d.i]):tag(p.relay?'双船接力':'海岛故事','warm')}</div>
    ${d.ready?dockBrief(d,p):tideTalk(d,p)+`<div class="portSkip">${btn('跳过对话 '+glyph('skip',19),'dockSkip','folioCommand')}</div>`}
  </section>`;
};
function tideResult(f,result){
  const {enc}=f,{port:p,i}=enc,win=result.win;
  const reward=f.reward=win?finishSailing(enc,result):null;
  if(win)saveData();
  Music.fx(win?'win':'fail');
  const part=reward?.part,exit=reward?.ending;
  const banner=!win?'调整航向':part?'前段通过':p.relay?'接力成功':'顺利靠岸';
  const line=!win?(enc.phase?'前段星级保留，调整暮光队后可以继续接力。':'点击伙伴查看技能，试试调整战术或更换祝福。'):
    part?'晨风队交棒！暮光队将获得 '+reward.rating*5+'% 生命的额外护盾。两队的奖励将在接力完成后一起发放。':SEA_TALES[i][2][enc.choice];
  const newPet=reward?.newPet;
  const extra=!reward?'':part?'前段星级已保存':newPet!=null?petIcon(newPet)+pname(newPet)+' · 结契成功'+(reward.ship!=null?'　解锁 '+TIDE_SHIPS[reward.ship]:''):
    `自有出战伙伴经验 +${reward.exp}${reward.levels.length?'　'+reward.levels.length+' 名伙伴升级':''}`;
  const host=el('result');host.hidden=false;
  const go=exit?'翻开结局':part?'前往后段':!win?'调整阵容':i===11?'航海日志':'下一站';
  host.innerHTML=`<div class="resultPanel portResult ${win?'victory':'defeat'}">
    <div class="resultCrest">${art('haven'+i)}<h1>${banner}</h1></div>
    ${win?`<div class="resultStars">${stars(part?reward.rating:reward.stars)}</div>`:''}
    <div class="resultCaption">${p.name}　·　${TIDE_CREWS[enc.crew]}　·　${result.round} 回合</div>
    <div class="resultStory"><div>${art(unitPic(f.team[0]))}<b>${TIDE_BLESSINGS[enc.choice][0]}</b></div><p>${line}</p></div>
    ${extra?`<div class="sailEarned">${extra}</div>`:''}
    ${reward?.gift?items(reward.gift,'mini'):''}
    <div class="buttons">${btn('海图','bt:return','btn muted')}${btn('战况','bt:report','btn muted')}${!win?btn('再试一次','bt:retry'):''}
      ${btn(go,win?'bt:next':'bt:adjust','btn gold big')}</div>
  </div>`;
}
function exitTideBattle(f,action){
  const {enc,reward}=f,i=enc.i;
  leaveBattle();
  if(action==='quit')return;
  if(action==='retry')return ACT.castOff();
  if(action==='adjust')return editFleet(enc.crew);
  if(action==='next'&&reward?.part)return;
  if(current()?.name==='tidePort')previous();
  if(action!=='next'||!reward)return;
  if(reward.ending)return ACT.readSea(reward.ending);
  if(i===11)return tideLog(2);
  if(helm)ACT.sail('dock',i+1);
}
Object.assign(ACT,{
  tide:()=>voyageEntry(),tideSeek:(z,odd)=>voyageEntry({kind:odd?'shell':'seek',z}),
  chartHelp,shipyard,sail,
  traceAny:()=>traceShell(),tideTrace:z=>traceShell(z),
  stopBoat:()=>{if(helm){helm.keys.clear();helm.target=null;helm.motion={x:0,y:0};finishRoute(helm)}},
  boardBoat:i=>{
    if(!helm||!TIDE_SHIPS[i]||tideDone()<4*i)return;
    S.tide.ship=i;dismiss();saveData();$('img',helm.boat).src=pathOf('boat'+i);
    $('.seaShip').innerHTML=art('boat'+i)+' '+TIDE_SHIPS[i]+glyph('swap',19);
    Music.fx('bell');
  },
  dockLine:j=>{
    const d=current().data;
    if(d.line+j>=SEA_TALES[d.i][0].length)d.ready=true;
    else d.line=Math.max(0,d.line+j);
    if(d.ready)refresh();else $('.portDebate').outerHTML=tideTalk(d,TIDE_DOCKS[d.i]);
  },
  dockSkip:()=>{current().data.ready=true;refresh()},
  dockRead:()=>{const d=current().data;d.line=0;d.ready=false;refresh()},
  chooseWind:j=>{if(!S.tide.pass&&[0,1].includes(j)){current().data.choice=j;refresh()}},
  seaUnit:(side,k)=>{
    const d=current().data,{enc,team}=tideEncounter(d.i,d.choice);
    const u=(side?enc.enemies:team).find(v=>v.key===k);
    if(u)popup(titleOf(u)+'　·　Lv.'+u.lv,unitDetails(u),'wider');
  },
  castOff:()=>{
    const d=current().data,match=tideEncounter(d.i,d.choice);
    if(match)startBattle(match.enc,match.team);
  },
  resetRelay:()=>ask('从前段重新开始？','<p>这次接力的前段成绩将清除。已经取得的海岛星级、伙伴和故事不受影响。</p>',()=>{
    S.tide.pass=null;commit('两队都可以重新布阵了。');
  },'重新开始')
});

;
'use strict';
// Two independent nine-cell boards share one reserve. Only the confirm button
// writes them to the save. A hand-off freezes the entire first board.
function editFleet(crew){
  if(!S.tide.crews)return;
  const dock=current()?.name==='tidePort'?current().data:null;
  const i=dock?.i??tideLead(),slot=S.tide.pass?1:crew===1?1:0;
  openPage('fleet',{i,slot,choice:S.tide.pass?.choice??dock?.choice,plans:readCrews(S.tide.crews,S),sel:null});
}
function fleetMove(id,slot){
  const d=current().data,here=d.plans[d.slot],other=d.plans[1-d.slot];
  if(!tideRoster().includes(id)||!Number.isInteger(slot)||slot<0||slot>=9||!d.slot&&S.tide.pass)return;
  const from=here.team.indexOf(id),across=other.team.indexOf(id),prior=here.team[slot];
  if(across>=0&&S.tide.pass)return toast('晨风队已经完成前段，后段只能使用其他伙伴。');
  if(from===-1&&prior===null)return toast('每队需要五名伙伴。请点一名队员与它交换。');
  if(from!==-1)here.team[from]=prior;
  if(across!==-1)other.team[across]=prior;
  here.team[slot]=id;d.sel=null;refresh();Music.fx('guard');
}
function fleetBoard(d,id){
  const m=SPECIES[id],by=d.plans.findIndex(c=>c.team.includes(id)),locked=by===0&&S.tide.pass;
  const badge=by!==-1?'<b class="leg'+by+'">'+(locked?'锁':by?'暮':'晨')+'</b>':!S.pets[id]?'<b class="legLoan">借</b>':'';
  return btn(art(ppic(id,2))+attribute(m.e,'mini')+'<span>'+pname(id,2)+'</span>'+badge,'fleetPick:'+id,
    'reserveCard el'+m.e+(d.sel===id?' chosen':'')+(locked?' atAnchor':''),'data-drag="'+id+'"');
}
Pages.fleet=d=>{
  const {plans,sel,slot}=d,{team,tact}=plans[slot],pet=SPECIES[sel],lv=TIDE_DOCKS[d.i].lv;
  const members=tideMembers(plans[slot],lv,d.choice),roster=tideRoster();
  const hint=S.tide.pass?'接力中，晨风队已锁定。点击或拖动其他伙伴到有人的格子就能替换。':'每队五人，点选伙伴再点格子。选择另一队的伙伴就能跨队交换。';
  return frame('船队布阵','formation',`<section class="sparPlan fleetPlan">
    <div class="between">${btn('换战术 '+glyph('down',19),'fleetTactics','btn small muted')}<b>${TACTICS[tact][0]}　Lv.${S.training[tact]}</b>${tag(effectName(tact),'warm')}</div>
    <div class="rowLabels"><span>后排</span><span>中排</span><span>前排 ${glyph('right',17)}</span></div>
    ${gridMarkup(team,sel,'fleetSlot',2)}
    <div class="buttons">${btn('撤销改动','revertFleet','btn muted')}${btn('一键布阵','autoFleet','btn')}${btn('保存两队','saveFleet','btn gold big')}</div>
  </section>
  <section class="sparReserve fleetList">
    <div class="between"><div class="row">${TIDE_CREWS.map((n,k)=>btn((S.tide.pass&&k===0?glyph('lock',18):'')+n,'changeFleet:'+k,
      'btn '+(slot===k?'gold':'muted'),disable(!k&&S.tide.pass))).join('')}</div><span>自有优先　·　借用伙伴不获得经验</span></div>
    <div class="sparMembers">${roster.map(id=>fleetBoard(d,id)).join('')}</div>
    <div class="sparNote soft">${pet?
      `<div><b>${pname(sel,2)} · ${pet.skill}</b>${tag(pet.role)}${tag(S.pets[sel]?'自有 Lv.'+S.pets[sel].lv:'船队借用','good')}</div><p>${pet.effect}</p>`:
      `<b>${TIDE_CREWS[slot]}　·　两队共用的伙伴不能重复</b><p>${hint}</p>`}</div>
  </section>`,{cls:'wide',side:tag('本岛最低 Lv.'+lv,'good')+powerTag(rating(members))+'<b>先手值 '+speedOf(members)+'</b>'+btn('克制关系','elements','btn small muted')});
};
Object.assign(ACT,{
  editFleet,
  changeFleet:i=>{
    if(![0,1].includes(i)||i===0&&S.tide.pass)return;
    const d=current().data;d.sel=null;d.slot=i;refresh();
  },
  fleetPick:id=>{
    const d=current().data,here=d.plans[d.slot].team;
    const index=d.sel===null?-1:here.indexOf(d.sel);
    if(index!==-1&&!here.includes(id))return fleetMove(id,index);
    d.sel=d.sel===id?null:id;refresh();
  },
  fleetSlot:i=>{
    const d=current().data,id=d.plans[d.slot].team[i];
    if(d.sel===null){if(id!=null)ACT.fleetPick(id);return}
    fleetMove(d.sel,i);
  },
  fleetTactics:()=>{
    const d=current().data;
    popup('选择战术 · '+TIDE_CREWS[d.slot],`<div class="sparTactics">${TACTICS.map(([name,,,pattern],i)=>
      btn(`<span class="miniGrid">${range(9).map(k=>`<i class="${pattern.includes(k)?'in':''}"></i>`).join('')}</span>
        <span><b>${name}</b><small>${effectName(i)}</small></span>${i===d.plans[d.slot].tact?glyph('check',20):''}`,
        'fleetTactic:'+i,i===d.plans[d.slot].tact?'active':'')).join('')}</div>
      <p>使用已有的战术等级，只改变当前船队的阵型。</p>`,'wider');
  },
  fleetTactic:i=>{
    if(!Number.isInteger(i)||!TACTICS[i])return;
    const d=current().data,copy={...S,team:d.plans[d.slot].team.slice()};
    setTactic(i,copy);d.plans[d.slot]={tact:i,team:copy.team};d.sel=null;dismiss();refresh();
  },
  autoFleet:()=>{
    const d=current().data,other=d.plans[1-d.slot];
    d.plans[d.slot]=tideAuto(tideRoster().filter(id=>!other.team.includes(id)),d.plans[d.slot].tact);
    d.sel=null;refresh();
  },
  revertFleet:()=>{
    const d=current().data;d.plans=readCrews(S.tide.crews,S);d.sel=null;refresh();toast('已恢复上次保存的两队布阵。');
  },
  saveFleet:()=>{
    const d=current().data,plans=readCrews(d.plans,S);
    if(!plans||S.tide.pass&&JSON.stringify(plans[0])!==JSON.stringify(S.tide.crews[0]))return toast('请检查两队伙伴和站位。');
    S.tide.crews=plans;saveData();previous();Music.fx('bell');toast('船队布阵已保存。');
  }
});

;
'use strict';
const SEA_FOLIOS=[
  ['序　章','一张蓝船票',[
    ['希娅','{name}！快看，那只小鳐鱼又绕回来了。它叼着一张船票，收信人是……明天？'],
    ['澜音','是我的字。十年前，我答应带希娅去看灯会。我说，等明天风小了，咱们就出发。'],
    ['希娅','那就今天去吧。风有点大，正好让帆吃个饱。你来掌舵，我给你读海图！']]],
  ['结局 · 留灯','长明的一晚',[
    ['桂婆婆','我就知道你俩还会回来。你们走后，小狮子每天都把这盏灯从架子上叼下来，怕我给卖了。'],
    ['澜音','当年我教你折这盏莲花，你还够不到灯架。来，最后一瓣留给你。'],
    ['希娅','妈妈，别急着松手。再陪我托一会儿吧。'],
    ['航海日志','桥上，两个人的手一直托着那点亮光。灯市里的钟走得很准，那天晚上，我们还是多待了好久。']]],
  ['结局 · 扬帆','没有终点的图',[
    ['希娅','下一站定在哪儿？灯塔以东，海图上全是空白。'],
    ['澜音','有点怕吗？我第一次掌舵的时候，偷偷把手套缝在了舵轮上。'],
    ['希娅','那你得帮我把针线找出来。我想把两张海图缝到一起，背面还能再画一程。'],
    ['航海日志','纸船飞过桅顶，成了天边的云。母女俩每人握着半圈舵轮，第一次一起驶出了海图。']]],
  ['隐藏尾声','给送信的人',[
    ['书白','所有船票都送到了。多谢你们替我走这一趟。等最后一颗星熄灭，我也该……'],
    ['希娅','还有一封！瞧，蓝色的蝴蝶结，是整片海上最好认的颜色。这次请你自己读。'],
    ['书白','“收信人，书白。明早六点，白帆埠。船上备了热面，加两个荷包蛋。” 这张票，我可以留着吗？'],
    ['航海日志','九枚螺壳在月下发亮。那位只会把人送走的绘图员把船票叠好，第一次走上了跳板。']]]
];
// speaker index, story beats, actions and their consequences. Only the three
// lighthouse decisions affect the main ending. Any cleared port can be revisited.
const SEA_TALES=[
  [[[2,'欢迎光临白帆埠。我叫书白，给这片海画航线。快把票放在太阳底下，不然字一会儿又要游走了。'],
    [1,'这里写着“灯会，明天”。可背面有十个日期，每年一个！是谁改了这么多次？'],
    [2,'先把守在岸边的潮水精灵哄开。你们想怎么带走这张怕水的票？']],
    ['夹进船长的旧日记','折成一只小纸船'],
    ['纸页上的盐粒拼成了珊瑚拱门的轮廓。日记里有个小姑娘，年年都在等船。','纸船被风推着，朝珊瑚拱门漂去。它在水里留下十道小小的波纹。']],
  [[[0,'这道拱门，我来过。每次云门关上，我都回到这里，请人把船票再往后改一年。'],
    [1,'你看，拱门下的小船还在原地打转。它们也在等一个明天吗？'],
    [2,'每艘船都装着一个没来得及赴的约。潮头要过来了！']],
    ['用缆绳把小船系好','帮小船调转船头'],
    ['系好最后一根缆绳时，一只松鼠从船舱里钻出来，塞给你一片画着星星的树叶。','小船顺着潮水排成一条航线，像海面上的星座。最亮的那颗就在望风台。']],
  [[[2,'望远镜借你们。朝西北看，数到第七座岛就停。'],
    [1,'第七座岛只有一半！还有半条街、一扇窗，窗里摆着半碗面。'],
    [2,'那是我漏画的。一个地方要有人记得，还得有人想去，才能画得全。']],
    ['画上妈妈记得的窗台','画上希娅想去的码头'],
    ['窗台上多了一盆花。望远镜里，一个老婆婆踮起脚，朝我们招了招手。','新的码头刚刚画好，远方就有彩灯亮起来。书白收好笔，悄悄松了口气。']],
  [[[0,'灯塔有两面镜子。十年前，我常对着岸上的那一面讲故事。我猜，对岸有个孩子愿意听。'],
    [1,'你每回讲到小鳐鱼越过灯塔就停了。我一直想问，它后来去哪儿了？'],
    [2,'打赢领航鳐，两支船队就能替灯塔转动镜子。一束光照得到过去，也照得到前路。']],
    ['照亮当年的小窗','照向灯市的入口'],
    ['灯光照见窗台上那本日记。最后一页，希娅自己画完了小鳐鱼的故事。','光芒穿过两面镜子。领航鳐张开双翼，领着船队飞向远处的万家灯火。']],
  [[[3,'进灯市先对鼓点。跟着我，一、二……哎呀，后头有只小鼓蛙怎么也跟不上。'],
    [1,'它背上驮着全家人的鼓呢！{name}，咱们和它一起走吧。'],
    [3,'那就请暮色里的鼓师们听听，新来的船队有什么好节奏。']],
    ['放慢半拍等它','替它背一面鼓'],
    ['鼓声慢了下来，卖花的、挑担的、拄拐杖的，都跟着鼓声过了桥。','小鼓蛙轻轻一蹦，敲出一个漂亮的重音。灯市大门应声打开。']],
  [[[3,'十年了，每年这天我都替一个小姑娘留一碗面。今天可好，锅里本来够十碗，偏偏又有人多拿了个碗来。'],
    [1,'那是书白的。他总说自己不饿，可他刚才一直盯着锅看。'],
    [3,'那孩子一坐上船就会晕，连闻热汤都晕。请守着灶火的小家伙把火候降一降吧。']],
    ['把面温在灶边','把面送去画室'],
    ['桂婆婆揭开碗盖，里面有两只荷包蛋。书白低下头，连耳朵都红了。','书白的画室只有一张凳子。希娅索性把碗搁在窗台上，两个人站着分吃了面。']],
  [[[0,'树枝上全是许愿的灯纸。希娅，你这张怎么年年都只有五个字？'],
    [1,'“明天风小点。” 我每天晚上都写，后来学会掌舵，风大也能出门了。'],
    [3,'庙里有只醒狮不肯让我们收摊。快去看看，它守着的灯纸背面是不是还有一行字。']],
    ['把褪色的字描清楚','把空白的一面翻过来'],
    ['墨迹显出来，是澜音的笔迹。“明天，我一定到。”','空白的一面贴上了两个人的剪影。纸那么薄，隔着十年也能碰见。']],
  [[[3,'照规矩，点亮万灯楼要在灯上写个名字。有了名字，走再远的路也认得回来。'],
    [2,'我替人写过九百九十九次。你们那盏大红的莲花灯，打算放在哪儿？'],
    [1,'醒狮和鼓师已经摆好了阵势。两支船队一前一后，千万别漏了最后一个鼓点！']],
    ['挂在旧桥边等人','让它随水去远方'],
    ['桥边亮起一小团红光。两张写着同一日期的船票，终于在桥上碰了头。','莲花灯漂过九百九十九扇窗，停在了书白的窗前。那是唯一一扇没有挂灯的窗。']],
  [[[1,'这道楼梯看起来通向月亮。怎么一踩上去，就看见海底的星星了？'],
    [2,'镜海的两边都有人走。一步踩在月光上，另一步就会踏进别人的梦里。'],
    [0,'跟紧些。夜里的羊群要穿过台阶，我们得先让它们认出船上的灯。']],
    ['举起船头的油灯','跟着羊角的星光走'],
    ['油灯映出一串很小的脚印。那是希娅第一次来接船时，留在码头的。','羊角划亮了一串星星，最前头那颗像个小小的句号。书白把它收进衣袋。']],
  [[[0,'水晶里的影子全在往回走。只有书白走得越来越快。'],
    [1,'他的围巾还在，人却快看不见了！书白，你到底要去哪儿？'],
    [2,'画完最后一座岛，地图就不需要绘图员了。这是老规矩。别担心，我记得回去的路。']],
    ['把围巾系在桅杆上','请他再画一座岛'],
    ['迎着风，那抹蓝色牢牢系在船上。书白说，再陪你们走一站。','书白提笔画了一张小小的餐桌。桌边有四张椅子，还有一副没摆好的碗筷。']],
  [[[2,'刻星仪能把航线钉在天上。每一张送达的船票，都会留下一颗星。'],
    [1,'九百九十九……这里怎么还空着一个位置？它连收信人的名字都没有。'],
    [0,'听说镜海的螺壳会把忘了说出口的话捎回来。等仪器转起来，咱们再听一次。']],
    ['放进航海日志','把空票装进螺壳'],
    ['日志的最后一页渗出蓝墨水。希娅说，等收齐九枚漂流螺，我们就知道该写谁了。','螺壳里先传来一声轻轻的叹息，接着是热汤沸腾的声音。']],
  [[[1,'到啦！妈妈，这回是我先到。你看，咱们的船票上终于有了同一个日期。'],
    [0,'你小时候总要我许诺明天。现在轮到你掌舵了，船长。过了月轮宫，你想把我们带到哪儿？'],
    [2,'两支队伍要一起穿过月影和日光，才能在海图上落下最后一笔。']],
    ['让灯市夜夜都亮','画一条新的航线'],
    ['月轮宫朝西开了一扇窗。那头，桂婆婆正给一盏莲花灯补上最后一瓣。','地图右边长出一片空白，正好盛得下一整个明天。']]
];
function seaWords(words){return esc(words.replace('{name}',()=>S.name))}
function seaFolioText(d){
  const [part,title,lines]=SEA_FOLIOS[d.i],idx=d.line,[who,speech]=lines[idx];
  const end=idx===lines.length-1;
  const go=!end?'下一句':d.begin?'出　航':d.i===3?'收下船票':'读　完';
  return `<div class="folioLabel"><span>${part}</span><b>${title}</b></div>
    <div class="folioWords" aria-live="polite"><h2>${who}</h2><p>${seaWords(speech)}</p></div>
    <div class="folioFooter">
      <div class="folioDots">${lines.map((_,i)=>btn('','atSeaLine:'+i,i===idx?'now':'','aria-label="第 '+(i+1)+' 句"')).join('')}</div>
      ${btn(go+glyph('right',21),'moreSea','btn gold big')}
    </div>`;
}
Pages.tideFolio=d=>{
  if(!tideReady()||d.i!==0&&!S.tide.endings.includes(d.i)&&!(d.i===3&&tideBonus()))return btn('返回','back');
  d.line??=0;
  el('notes').replaceChildren();Music.theme('memory');onPageLeave=()=>worldTheme();
  return `<section class="folioView">
    ${btn(art('tideBook'+d.i,'folioArt',SEA_FOLIOS[d.i][1]),'moreSea','artFrame','aria-label="继续阅读"')}
    <div class="folioControl">
      ${roundBtn('back','back','返回','dark')}<span class="spacer"></span>
      ${btn(glyph('eye',20)+' 欣赏插画','folioFocus','folioCommand')}
      ${btn((d.begin?'直接出航':'跳过')+glyph('skip',19),'endSea','folioCommand')}
    </div>
    <div class="folioCaption">${seaFolioText(d)}</div></section>`;
};
function tideFolioKeys(e){
  if(e.ctrlKey||e.altKey||e.metaKey)return false;
  const k=e.key;
  if(k==='Escape'&&$('.folioView')?.classList.contains('quiet')){ACT.folioFocus();e.preventDefault();return true}
  if(!['ArrowLeft','ArrowRight',' ','h','H'].includes(k)||k===' '&&e.target.tagName==='BUTTON')return false;
  e.preventDefault();
  if(e.repeat)return true;
  if(k.toLowerCase()==='h'||$('.folioView')?.classList.contains('quiet'))ACT.folioFocus();
  else if(k==='ArrowLeft')ACT.atSeaLine(Math.max(0,current().data.line-1));
  else ACT.moreSea();
  return true;
}
function tideLog(tab=0){openPage('tideLog',{tab})}
function logDestinations(){
  return `<div class="portIndex">${TIDE_REGIONS.map((name,z)=>`<section><h3>${name}　<small>${total(S.tide.stars.slice(4*z,4*z+4))} / 12 ★</small></h3>
    ${TIDE_DOCKS.slice(z*4,z*4+4).map(({i,port,name,title,relay})=>{
      const lock=!tideCanSail(i),n=S.tide.stars[i],pass=S.tide.pass?.i===i;
      const label=lock?'待探索':pass?'接力中':n?relay?TIDE_BLESSINGS[S.tide.choices[i]][0]:'已通过':'前往';
      return btn(art('haven'+i)+`<div><b>${tideCaption(i)}　${port}</b><small>${lock?'尚未解锁':name}</small></div>
        <span><b>${label}</b>${n?stars(n):lock?glyph('lock',21):glyph('right',21)}</span>`,'seekPort:'+i,'portLeaf',disable(lock));
    }).join('')}</section>`).join('')}</div>`;
}
function logShells(){
  return `<div class="shellIndex">${TIDE_BOTTLES.map(([, ,title,words],i)=>{
    const z=Math.floor(i/3),done=S.tide.shells.includes(i),ready=tideBottleOpen(i);
    return `<article class="shellEntry ${done?'found':''}">
      <div class="between"><b>${art('tideShell')}${pad(i+1)}　${done?title:TIDE_REGIONS[z]}</b>
      ${done?glyph('check',20):ready?btn('去打捞','seekShell:'+i,'btn small gold'):glyph('lock',20)}</div>
      <p>${done?words:ready?'漂流螺已浮上海面，点击「去打捞」自动航行。':'完成海岛 '+tideCaption(z*4+i%3)+' 后，漂流螺会出现在海面上。'}</p></article>`;
  }).join('')}</div>`;
}
function logIllustrations(){
  const t=S.tide,unlocked=i=>!i||t.endings.includes(i)||i===3&&tideBonus();
  const lines=['首次航行','三个主港中至少两次选择留灯，并完成航程。','三个主港中至少两次选择扬帆，并完成航程。','完成航程并集齐全部 9 枚漂流螺。'];
  return `<div class="seaShelf">${SEA_FOLIOS.map(([part,title],i)=>{
    const lock=!unlocked(i);
    return btn(`<span>${art(lock?'tidePort'+Math.min(2,i):'tideBook'+i)}${lock?glyph('lock',43):''}</span>
    <div><b>${part}</b>${lock?lines[i]:title}${glyph('right',21)}</div>`,'readSea:'+i,'folioTile'+(lock?' locked':''),disable(lock));
  }).join('')}</div>`;
}
Pages.tideLog=d=>{
  d.tab??=0;Music.theme('sailing');onPageLeave=()=>worldTheme();
  const count=S.tide.shells.length;
  return frame('航海日志','compass',`<div class="logDeck">
    <div class="between">
      ${tabs(['海岛航线','漂流螺 '+count+'/9','故事绘卷'+dot(tideBonus()&&!S.tide.endings.includes(3))],d.tab)}
      <div class="row">${[3,7,11].map(i=>tag(TIDE_DOCKS[i].port+' · '+(S.tide.stars[i]?TIDE_BLESSINGS[S.tide.choices[i]][0]:'待抵达'),S.tide.choices[i]===0?'good':'warm')).join('')}</div>
    </div>
    ${[logDestinations,logShells,logIllustrations][d.tab]()}
    <div class="logFoot"><span>${['点击岛屿前往。再次赢下接力战可更改主港选择，保留已收录的结局。','每片海域集齐三枚，额外结契一名伙伴。找齐九枚并完成航程可读隐藏尾声。','主港的最近一次选择决定结局。航程结束后，在任一主港改选即可重新判定。'][d.tab]}</span>
      ${tideBonus()&&!S.tide.endings.includes(3)?btn(art('tideShell')+' 隐藏尾声','readSea:3','btn gold glint'):btn('返回海图','back','btn muted')}</div>
  </div>`,{cls:'wide',side:tag('航海星 '+total(S.tide.stars)+' / 36','warm')});
};
function portOrShell(kind,i){
  previous();
  if(!helm)return;
  ACT.sail(kind,i);
}
Object.assign(ACT,{
  tideLog:()=>tideLog(),
  readSea:i=>{if(i===0||S.tide.endings.includes(i)||i===3&&tideBonus())openPage('tideFolio',{i})},
  atSeaLine:i=>{const d=current().data;if(!SEA_FOLIOS[d.i][2][i])return;d.line=i;$('.folioCaption').innerHTML=seaFolioText(d)},
  moreSea:()=>{
    if($('.folioView').classList.contains('quiet'))return ACT.folioFocus();
    const d=current().data;
    if(d.line+1<SEA_FOLIOS[d.i][2].length)ACT.atSeaLine(d.line+1);
    else ACT.endSea();
  },
  endSea:()=>{
    const d=current().data;
    if(d.begin){
      if(!tideBegin())return previous();
      saveData();openPage('tideChart',{goal:d.goal},'replace');return;
    }
    if(d.i===3&&tideBonus()&&!S.tide.endings.includes(3)){
      S.tide.endings.push(3);saveData();previous();
      toast('解锁称号「第一千封信」','tideShell');Music.fx('level');return;
    }
    previous();
    if(tideBonus()&&!S.tide.endings.includes(3)&&current()?.name==='tideChart')
      ask('还有一张船票',`<p>九枚漂流螺在船舱里发亮。最后一封信，该送到谁手里？</p>`,()=>ACT.readSea(3),'读隐藏尾声','稍后再读');
  },
  seekPort:i=>portOrShell('dock',i),seekShell:i=>portOrShell('shell',i)
});

;
'use strict';
let gateDraft=null;
function gateOpener(){
  const current=GATES[S.gate.bound],ok=gateCount()>0;
  return btn(art(current?.image||'gateBeast0')+(current?.name||'星门契灵'),ok?'gateConfig':'page:gates','btn small gateOpener');
}
function gateStudy(g){
  return `<div class="skillCard"><h4>${tag('普攻')}${g.normal}</h4><p>优先攻击同一横行的前排敌人，获得 25 气势。</p></div>
    <div class="skillCard"><h4>${tag('绝技','warm')}${g.skill}</h4><p>${g.effect}</p></div>`;
}
function gateSpiritDetails(u){
  const g=GATES[u.spirit];
  return `<div class="inspectBox"><div>${art(g.image)}<h3>${g.name}　Lv.${u.lv}</h3></div>
    <div class="grow"><h3>生命 ${u.hp} / ${u.max}　护盾 ${u.shield}</h3>${statBlock(u)}</div></div>
    <div class="inspectMoves">${gateStudy(g)}</div>
    <div class="tip">${g.role}　·　${u.side?'守门者':u.rank===2?'共鸣契灵':'召唤契灵'}　·　${u.dormant?'正在等待引路人':u.alive?'气势达到 100 时释放绝技':'已离场'}</div>`;
}
function gateIndex(e){
  return `<aside class="gateIndex">${GATES.map(g=>{
    const n=S.gate.marks[g.i],locked=progress()<g.min[0];
    const status=locked?STORY[g.min[0]-1].code+' 后开启':n===3?'已共鸣':n>=2?'已缔约':n?'待缔约':'可挑战';
    return btn(art(g.image)+`<span><b>${g.name}</b><small>${status}</small></span>${S.gate.bound===g.i?art('bell','tiedBell'):locked?glyph('lock',19):attribute(g.e,'mini')}`,
      'gatePick:'+g.i,'gateLeaf'+(e===g.i?' on':'')+(locked?' locked':''),`style="--aura:${g.color}"`);
  }).join('')}</aside>`;
}
function gateBoard(d){
  const {e,j}=d,g=GATES[e],n=S.gate.marks[e];
  const {enc,team}=gateEncounter(e*3+j),guest=gateSetup(team,enc);
  const why=progress()<g.min[j]?'main':n<j?'trial':'';
  const msg=why==='main'?'通过主线 '+STORY[g.min[j]-1].code+' 开启':why?'先通过「'+GATE_NAMES[j-1]+'」':enc.first?'开始挑战':'再次挑战';
  const cmd=why==='main'?'storyRoute:'+g.min[j]:why?'gateStep:'+n:'gateFight';
  const forecast=j===1?'我方最低 Lv.'+enc.lv:'双方统一 Lv.'+enc.lv;
  const caption=j===0?'试用 '+g.name:guest?'召唤 '+GATES[guest.e].name:j===2&&n<2?'先完成本门契约':S.gate.bound===-1?'未携带契灵':'引路人未上阵';
  const prize=j===0?'下一关可缔约':j===1?g.name+' 的契约':'提升召唤属性';
  return `<div class="gateBoard">
    <div class="between"><h2>${g.gate}</h2><b>${n} / 3</b></div>
    ${tabs(GATE_LESSONS.map((a,k)=>(k<n?glyph('check',17):'')+a),j,'gateStep','gateSteps')}
    <div class="gateTeach"><b>${GATE_STAGES[j]}</b><p>${enc.skillTip}</p></div>
    <div class="between"><b>守门阵容</b><small>Lv.${enc.lv}</small>${powerTag(rating(enc.enemies))}</div>
    <div class="gateEnemy">${enc.enemies.map(u=>btn(art(unitPic(u))+attribute(u.e,'mini')+`<small>${titleOf(u)}</small>`,
      'gateLook:'+u.key,'gateOpponent el'+u.e)).join('')}</div>
    <div class="between"><b>${forecast}</b>${powerTag(rating(team))}</div>
    <div class="gateLeader">${art(guest?GATES[guest.e].image:'formation')}<div><b>${caption}</b>
      <small>最终形态出战，战力不计契灵</small></div>
      ${btn('布阵','page:formation','btn small muted')}</div>
    <div class="gateAward">
      <div class="between"><h3>${enc.first?'首次通过':'再战奖励'}</h3>${enc.first?tag(prize,'warm'):tag('已完成','good')}</div>
      ${amounts(enc.gift)}
    </div>
    ${btn((why?glyph('lock',19):'')+msg,cmd,'btn big '+(why?'muted':'gold glint'))}
  </div>`;
}
Pages.gates=d=>{
  d.e??=Math.max(0,S.gate.bound);d.j??=Math.min(S.gate.marks[d.e],2);
  const g=GATES[d.e],n=S.gate.marks[d.e];
  const status=S.gate.bound===d.e?'召唤设置':n>=2?'设为契灵':'查看档案';
  return `<section class="gateHub" style="--aura:${g.color}">
    <header class="gateHead">
      ${roundBtn('back','back','返回','dark')}<h1>星门契灵</h1>${roundBtn('help','gateHelp','召唤规则','dark')}
      <div class="gateTotal">契约 <b>${gateCount()} / 6</b>　共鸣 <b>${gateCount(3)} / 6</b></div>
      <span class="spacer"></span>
      ${btn(art('formation')+' 召唤设置','gateConfig','btn',disable(!gateCount()))}
      ${btn(art('dex')+' 契灵绘卷','gateAlbum','btn muted')}
      ${roundBtn('close','close','回到场景','dark')}
    </header>
    <div class="gateBody">
      ${gateIndex(d.e)}
      <main class="gateShow">
        <div class="gateName">${attribute(g.e)}<h1>${g.name}</h1><span>${g.role}</span></div>
        <div class="gateFocus"><div class="gateCircle"></div>${btn(art(g.image,'',g.name),'gateInfo:'+d.e,'gateFigure','title="查看技能与故事"')}</div>
        <div class="gateSpeak">
          <h3>${glyph('star',20,'filled')} ${g.skill}</h3><p>${g.effect}</p>
          <div class="between">
            ${n?btn(glyph('eye',21)+' 欣赏绘卷','viewGate:'+d.e,'folioCommand'):btn(glyph('help',21)+' 试炼说明','gateHelp','folioCommand')}
            ${btn((n>=2?art('bell'):'')+status,n>=2?'gateConfig:'+d.e:'gateInfo:'+d.e,'btn '+(n>=2?'gold':'muted'))}
          </div>
        </div>
      </main>
      ${gateBoard(d)}
    </div>
  </section>`;
};
function gateHelp(){
  popup('契灵如何参战',`<div class="seaHelp">
    <section>${art('gateBeast0')}<div><h3>先初遇，再缔约，最后共鸣</h3><p>每扇门的三次挑战依次开启。初遇会借你一位契灵，战胜门后的守护者就能缔约。通过共鸣后，契灵的生命、攻击和防御从同等级基础值的 90% 升至 105%。</p></div></section>
    <section>${art('gateBeast1')}<div><h3>引路人首次释放绝技时打开星门</h3><p>在「布阵」或这里选择契灵、引路人和空格。选「自动」时，最先放出绝技的伙伴会引路。指定的引路人未上阵或提前离场，本场就没有召唤。敌人已全部离场时也不会召唤。</p></div></section>
    <section>${art('gateBeast2')}<div><h3>第六位伙伴</h3><p>契灵不影响先手，入场后立即施放绝技，之后按格子顺序行动。每场只能召唤一次。契灵不能参与合技，离场不扣全员存活星。</p></div></section>
    <section>${art('gateBeast5')}<div><h3>哪些场合生效</h3><p>主线、野外、奇遇、传说、友谊竞技、试炼之塔、回声迷宫、星台巨兽与星门。固定阵容、杯赛、远征、海战和同屏对战各自独立。</p></div></section>
  </div><div class="buttons">${btn('知道了','dismiss','btn gold big')}</div>`,'wider');
}
function gateInfo(e){
  const g=GATES[e],n=S.gate.marks[e];
  popup(g.name+'　·　'+g.role,`<div class="archiveGuest">
    ${art(g.image)}<aside><h3>${attribute(g.e)}　${g.gate}</h3><p>${g.echo}</p>
    ${tag(n>=3?'星辉共鸣':n===2?'已经缔约':n===1?'已经相遇':'尚未相遇','warm')}　${tag('一同获胜 '+S.gate.calls[e]+' 次','good')}</aside>
    </div><div class="inspectMoves">${gateStudy(g)}</div>
    <div class="buttons">${btn('返回','dismiss','btn muted')}${n>=2?btn('召唤设置','gateConfig:'+e,'btn gold'):''}
    ${n>=1?btn('欣赏绘卷','viewGate:'+e,'btn'):''}</div>`,'wider');
}
function gateAlbum(){
  popup('星门绘卷',`<div class="guestGallery">${GATES.map(g=>{
    const found=S.gate.marks[g.e]>0;
    return btn(`<span>${art(found?g.painting:'gateHall')}${found?'':glyph('lock',30)}</span>
      <div><b>${g.gate}</b>${found?g.name:'完成初遇开启'}${glyph('right',18)}</div>`,
      'viewGate:'+g.e,'folioTile'+(found?'':' locked'),disable(!found));
  }).join('')}</div><p class="tip">每扇星门第一次相遇的插画都会留在这里。</p>`,'slotBook');
}
Pages.gateArt=d=>{
  const g=GATES[d.e];if(!g||!S.gate.marks[d.e])return btn('返回','back');
  return `<section class="folioView gateArtPage">
    ${btn(art(g.painting,'folioArt',g.name),'folioFocus','artFrame','aria-label="切换插画与文字"')}
    <div class="folioControl">${roundBtn('back','back','返回','dark')}<span class="spacer"></span>
      ${btn(glyph('eye',20)+' 欣赏插画','folioFocus','folioCommand')}
    </div>
    <div class="folioCaption"><div class="between"><h2>${g.name}　·　${g.gate}</h2>
    <div class="row">${btn(glyph('left',19)+' 上一卷','flipGate:-1','btn muted small',disable(!S.gate.marks[d.e-1]))}
    ${btn('下一卷 '+glyph('right',19),'flipGate:1','btn small',disable(!S.gate.marks[d.e+1]))}</div></div>
    <p>${g.voice}</p></div>
  </section>`;
};
function gatePick(e){
  const d=current().data;d.e=e;d.j=Math.min(S.gate.marks[e],2);refresh();Music.fx('bell');
}
function gateFight(){
  const d=current().data,i=d.e*3+d.j;if(!gateEnabled(i))return toast('先通过前置挑战。');
  const {enc,team}=gateEncounter(i);
  startBattle(enc,team);
}
function gateResult(f,result){
  const {enc}=f,{e,lesson}=enc,g=GATES[e],win=result.win;
  const reward=f.reward=win?gateClear(enc):null;
  if(win)saveData();
  Music.fx(win?'win':'fail');
  const fresh=reward?.first;
  const banner=!win?'再接再厉':fresh?['星门开启','缔约成功','共鸣达成'][lesson]:'再战胜利';
  const rewardLine=[g.name+' 的初遇绘卷已收录','已可在布阵里选择 '+g.name,'召唤时基础生命、攻击和防御提升至 105%'][lesson];
  const text=win?[g.echo,g.voice,g.line][lesson]:'可以在布阵里换人，也可以升级已有战术、调整刻印和星盘特训。'+enc.skillTip;
  const next=lesson===0?'下一关':lesson===1?'设为契灵':'欣赏绘卷';
  const host=el('result');host.hidden=false;
  host.innerHTML=`<div class="resultPanel gateResult ${win?'victory':'defeat'}">
    <div class="resultCrest">${art(g.image)}<h1>${banner}</h1></div>
    <div class="resultCaption">${enc.title}　·　${result.round} 回合　·　${regularParty(f.duel).length} / ${f.team.length} 伙伴存活</div>
    <div class="resultStory"><div>${art(g.image)}<b>${g.name}</b></div><p>${text}</p></div>
    ${win?`<div class="sailEarned">${fresh?rewardLine:'出战伙伴经验 +'+reward.exp}</div>${items(reward.gift,'mini')}`:''}
    <div class="buttons">${btn('返回星门','bt:return','btn muted')}${btn('战况','bt:report','btn muted')}
      ${win?'':btn('调整阵容','bt:adjust')}
      ${btn(win?next:'再试一次',win?'bt:next':'bt:retry','btn gold big')}</div>
  </div>`;
}
function exitGateBattle(f,act){
  const d=current().data,{e,lesson}=f.enc;
  if(f.reward&&act!=='retry')d.j=Math.min(2,lesson+1);
  leaveBattle();
  if(act==='retry')return gateFight();
  if(act==='adjust')return openPage('formation');
  if(act!=='next'||!f.reward)return;
  if(lesson===1)gateConfig(e);
  else if(lesson===2)ACT.viewGate(e);
}
Object.assign(ACT,{
  gatePick,gateFight,gateHelp,gateInfo,gateAlbum,
  gateStep:j=>{current().data.j=j;refresh()},
  gateLook:key=>{
    const d=current().data,u=gateEncounter(d.e*3+d.j).enc.enemies.find(v=>v.key===key);
    if(u)popup(titleOf(u)+'　·　Lv.'+u.lv,unitDetails(u),'wider');
  },
  viewGate:e=>{if(GATES[e]&&S.gate.marks[e])openPage('gateArt',{e})},
  flipGate:j=>{const d=current().data;if(S.gate.marks[d.e+j]){d.e+=j;refresh()}}
});

function gateConfig(e){
  if(!gateCount())return openPage('gates');
  const g=S.gate,chosen=g.marks[e]>=2?e:g.bound!==-1?g.bound:g.marks.findIndex(n=>n>=2);
  const draft={e:chosen,lead:S.team.includes(g.lead)?g.lead:-1,place:gateSlot(party(),g.place)};
  popup('召唤设置','<div id="gateDesk"></div>','slotBook',()=>{gateDraft=null});
  gateDraft=draft;refreshContract();
}
function refreshContract(){
  const {e,lead,place}=gateDraft,g=GATES[e],rank=S.gate.marks[e]===3?2:1;
  const u=dormantGuest(party(),{e,place,lead,rank});
  const cards=GATES.map(q=>{
    const n=S.gate.marks[q.i],lock=n<2;
    return btn(art(q.image)+'<span>'+q.name+'</span>'+(lock?glyph('lock',20):n===3?glyph('star',18,'filled'):''),
      'gateSelect:'+q.i,'callCard el'+q.e+(q.i===e?' picked':''),disable(lock));
  }).join('');
  const cells=S.team.map((id,i)=>{
    const on=id!==null,host=on&&id===lead,chosen=i===place;
    const label=on?pname(id,S.pets[id].t):chosen?g.name:'选空位';
    const content=on?petIcon(id):chosen?art(g.image):glyph('plus',21);
    return btn(`<i>${slotNum(i)}</i>${content}<small>${label}</small>${host?'<em>引</em>':chosen?'<em>召</em>':''}`,
      'gateCell:'+i,'beaconCell'+(on?' ally':'')+(host?' lead':'')+(chosen?' picked':''),'title="'+(on?'选择'+label+'作为引路人':'召唤位置')+'"');
  }).join('');
  const name=lead<0?'最先释放绝技的伙伴':pname(lead,S.pets[lead].t);
  el('gateDesk').innerHTML=`<div class="callCards">${cards}</div>
    <div class="callWork"><section>
      <div class="between"><b>引路人　${lead<0?'自动':name}</b>
        ${btn('自动引路','gateAuto','btn small '+(lead<0?'gold':'muted'))}</div>
      <div class="beaconGrid">${cells}</div>
      <div class="tip">点伙伴指定引路人，点空格安排契灵站位。</div>
    </section><aside>
      <div class="between"><h2>${attribute(e)}　${g.name}</h2>${tag(rank===2?'已共鸣':'已缔约','warm')}</div>
      <p class="callInfo">${name}打开星门，${g.name} 会在 ${slotNum(place)} 号位加入战斗，并立即施放绝技。</p>
      <div class="between"><b>Lv.${u.lv}　${g.role}</b><small>${lead<0?'采用队伍平均等级':'采用引路人的等级'}</small></div>
      ${statBlock(u)}
      <div class="callSkill"><b>${g.skill}</b><p>${g.effect}</p></div>
      <p class="tip">每场一次。换阵后优先保留指定空位，已占用时顺延至第一个空位。指定伙伴离队后，契灵暂时休息。</p>
    </aside></div>
    <div class="between gateDecide">${current().name==='gates'?btn('召唤说明','gateHelp','btn muted'):btn('前往星门','page:gates','btn muted')}
      ${btn('解除召唤','gateOff','btn muted',disable(S.gate.bound<0))}<span class="spacer"></span>
      ${btn('取消','dismiss','btn muted')}${btn('确认召唤','gateBind','btn big gold')}</div>`;
}
Object.assign(ACT,{
  gateConfig,
  gateSelect:e=>{if(!gateDraft||S.gate.marks[e]<2)return;gateDraft.e=e;refreshContract()},
  gateAuto:()=>{gateDraft.lead=-1;refreshContract()},
  gateCell:i=>{
    const id=S.team[i];if(id===null)gateDraft.place=i;
    else gateDraft.lead=gateDraft.lead===id?-1:id;
    refreshContract();
  },
  gateBind:()=>{
    const q=gateDraft;
    if(!q||!GATES[q.e]||S.gate.marks[q.e]<2||q.lead!==-1&&!S.team.includes(q.lead)||S.team[q.place]!==null)return;
    Object.assign(S.gate,{bound:q.e,lead:q.lead,place:q.place});dismiss();Music.fx('bell');
    commit('已选择 '+GATES[q.e].name+'，等待引路人释放绝技。',true,GATES[q.e].image);
  },
  gateOff:()=>{
    S.gate.bound=-1;S.gate.lead=-1;dismiss();commit('已解除召唤，随时可以重新选择。');
  }
});

;
'use strict';
// In a recorded round the same reserved position toggles from a luminous
// marker to a real sprite. The time source is the battle playhead throughout.
function gateBeacon(d){
  const u=d.all.find(a=>a.dormant),g=GATES[u.spirit],p=arenaPoint(u);
  const lead=u.guide<0?'等待绝技':titleOf(d.all.find(q=>!q.summoned&&!q.side&&q.id===u.guide))+' 引路';
  return `<div id="gateBeacon" style="left:${p.x/view.w*100}%;top:${p.foot/view.h*100}%;--aura:${g.color}">
    <div class="beaconHalo"></div>${art(g.image)}<small>${lead}</small></div>`;
}
function gateCurtain(e){
  const g=GATES[e];
  return `<div id="gateCurtain" class="el${e}" style="--aura:${g.color}" hidden>
    ${art(g.painting,'insetPainting')}
    <div class="gateShade"></div>
    <div class="gateCall">
      <span>${glyph('star',21,'filled')}<b>星 门 召 唤</b>${glyph('star',21,'filled')}</span>
      <h1>${g.name}</h1>
      <p>${g.line}</p>
      <small></small>
    </div>
    <canvas width="1440" height="700"></canvas>
  </div>`;
}
function showGateEvent(f,ev){
  const node=el('gateCurtain'),p=f.duel.get(ev.host);
  f.duration=S.settings.reduced?1130:3220;f.cut=.685;
  node.hidden=false;node.style.opacity=0;
  $('.gateCall small',node).textContent=titleOf(p)+'　·　开启星门';
  if(!f.seeking)Music.fx('summon');
}
function paintGateEvent(f,t){
  const node=el('gateCurtain'),a=clamp(t/f.cut,0,1);
  const amount=Math.min(a*6,1,(1-a)*6);
  node.style.opacity=amount;
  if(S.settings.reduced)return;
  const edge=(1-ease(amount))*49;
  node.style.clipPath='inset('+edge+'% 0)';
  $('.gateCall',node).style.transform='translateX('+(-94*(1-ease(amount)))+'px)';
  el('castShade').style.opacity=amount*.57;
  if(!amount)return;
  const c=$('canvas',node).getContext('2d'),color=GATES[f.enc.guest.e].color;
  c.clearRect(0,0,1440,700);c.save();c.globalCompositeOperation='lighter';
  // Glints in the deep field advance at different angular velocities.
  for(let j=0;j<62;j++){
    const k=j%4,phase=(j*.93+a*.26*(k+1))%1;
    c.globalAlpha=.74*Math.sin(phase*Math.PI);
    const x=29+(j*433%1364)+Math.sin(phase*4+j)*28,y=720-840*phase;
    const size=(k===2?7:3.6)*Math.sin(phase*Math.PI);
    shard(c,x,y,size*.42,size*1.85,j%3?'#ffffdc':color,.19);
    shard(c,x,y,size*.31,size*1.32,'#fff4a4',1.77);
  }
  for(const dir of [-1,1]){
    const h=dir===1?693:7;
    c.globalAlpha=.8;
    const x=(dir>0?a:1-a)*1690-100;
    const grad=c.createLinearGradient(x-260,0,x+260,0);
    grad.addColorStop(0,'#fff0');grad.addColorStop(.5,color);grad.addColorStop(1,'#fff0');
    c.fillStyle=grad;c.fillRect(x-260,h-6,520,12);
    c.globalAlpha=.8;flare(c,x,h,62,[color,'#fff6b1','#fff']);
  }
  c.restore();
}
function gateRays(c,f,ev,t){
  const u=f.duel.get(ev.actor),p=arenaPoint(u),from=arenaPoint(f.duel.get(ev.host)),col=MAGIC[u.e];
  const start=clamp(t/.22,0,1);
  const end=clamp((t-f.cut)/(1-f.cut),0,1);
  c.save();
  c.globalAlpha=clamp(1-end*end,0,1);
  magicSeal(c,p,col,t*4,120*ease(start));
  if(start<1)spellTravel(c,from,p,start,col,true);
  if(t>=f.cut){
    const step=ease(end);
    c.globalCompositeOperation='lighter';
    ring(c,p.x,p.foot,42+130*step,col[1],6*(1-end),.28);
    ring(c,p.x,p.foot-183*step,115*(1-step)+37,col[2],3*(1-end),.26);
    for(let j=0;j<40;j++){
      const a=j*.835+end*.83,r=106*(j%5*.08+.7);
      const y=p.foot-9-(137+j%7*17)*step;
      const x=p.x+Math.sin(a)*r*(1+end*.26);
      const z=Math.cos(a)*15;
      const h=(1-end)*(16+j%4*6);
      shard(c,x,y+z,3*(1-end),h,col[j%3],Math.sin(a)*.46);
    }
    flare(c,p.x,p.y,154*(1-step),col);
  }
  c.restore();
}
function gateArtKeys(e){
  if(e.altKey||e.metaKey||e.ctrlKey)return false;
  if(e.key==='Escape'&&$('.gateArtPage.quiet')){e.preventDefault();ACT.folioFocus();return true}
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();if(!e.repeat)ACT.flipGate(e.key==='ArrowLeft'?-1:1);return true}
  if(e.key===' '&&e.target.tagName!=='BUTTON'||e.key.toLowerCase()==='h'){e.preventDefault();if(!e.repeat)ACT.folioFocus();return true}
  return false;
}

;
'use strict';
const friendPage=()=>current()?.name==='friends'?current().data:null;
const palAlias=p=>'<bdi>'+esc(p.name)+'</bdi>';
const palTag=p=>p.local?p.job:'名片好友';
const palRugCount=p=>p.spots.filter(k=>k!==null&&k<16).length;
const palGuestCount=p=>p.spots.filter(k=>k>16).length;
function cloudCard(p,preview=false){
  return `<article class="cloudCard${preview?' cardMini':''}">
    <div class="palPhoto">
      ${art(AREAS[p.cover].bg,'palSky')}
      <span class="palStamp">${glyph('pin',16)}${AREAS[p.cover].name}</span>
      <div class="palStand">${art(palPic(p))}${art(palPet(p,p.followed))}</div>
      <div class="palCaption"><h2>${palAlias(p)}</h2><b>Lv.${p.level}</b></div>
    </div>
    <div class="palPaper">
      <p>“${PAL_LINES[p.phrase]}”</p>
      <div class="between"><b>${TACTICS[p.tact][0]}</b><small>${palRugCount(p)} 件家具　·　${palGuestCount(p)} 位室友</small></div>
      <div class="palLineup">${ORD.filter(i=>p.team[i]!=null).map(i=>{
        const id=p.team[i];
        return `<span class="el${SPECIES[id].e}" title="${pname(id,2)}">${art(palPet(p,id,2))}${attribute(SPECIES[id].e,'mini')}</span>`;
      }).join('')}</div>
    </div>
  </article>`;
}
function palMenu(p,i){
  const active=S.friends.walk===i;
  return `<aside class="palChoices">
    <div class="palActivities">
      <div class="between"><h2>${p.local?'岛上伙伴':'名片好友'}</h2>
        ${p.local?tag(p.job,'warm'):btn('管理名片','palManage','btn small muted')}</div>
      ${[
        ['home','拜访小屋',S.day.claimed.includes(97)?'看看船舱和伙伴':'今天还可以收一次茶点','palVisit'],
        [active?'check':'go',active?'结束同行':'邀请同行',active?'和伙伴在这里分别':'让伙伴陪你探索浮岛','palWalk:'+i],
        ['formation','名片切磋','双方 Lv.30，使用各自阵容','palVS']
      ].map(([key,label,msg,cmd])=>btn(art(key)+`<span><b>${label}</b><small>${msg}</small></span>`+glyph('right',23),cmd,'palOption')).join('')}
    </div>
    ${btn(art('pairBell')+`<span><b>双铃守望</b><small>借两名队友，一起守住飞船</small></span>
      <div class="pairBest">${glyph('star',20,'filled')} ${palStars()} / 18</div>
      <div class="row">${[0,1,2].map(i=>art('watch'+i)).join('')}</div>`,'palWatch','palTogether')}
  </aside>`;
}
Pages.friends=d=>{
  const list=friendsList();
  d.i??=S.friends.walk<0?0:S.friends.walk;
  if(!list[d.i])d.i=0;
  const p=list[d.i];
  const rows=list.map((q,i)=>{
    const on=i===d.i,walking=S.friends.walk===i;
    return btn(face(palPic(q))+`<span><b>${palAlias(q)}</b><small>Lv.${q.level}　${palTag(q)}</small></span>`+
      (walking?glyph('heart',21,'filled'):on?glyph('right',21):''),'palPick:'+i,'palRow'+(on?' picked':''));
  }).join('');
  if(d.center){
    d.center=false;
    current().after=()=>$('.palRow.picked')?.scrollIntoView({block:'nearest'});
  }
  return `<section class="palHub">
    <header class="palHeader">
      ${roundBtn('back','back','返回','dark')}${art('friendBook','friendsLogo')}<h1>云邮好友册</h1>
      ${roundBtn('help','palHelp','名片与组队说明','dark')}
      <div class="spacer"></div>
      ${btn(art('pairBell')+' 双人同游','page:lounge','btn gold','title="双人同游  [L]"')}
      ${btn(art('mail')+' 我的名片','palMine','btn muted')}
      ${btn(glyph('plus',21)+' 收录好友','palReceive','btn gold')}
      ${roundBtn('close','close','回到场景','dark')}
    </header>
    <div class="palShelves">
      <aside class="addressBook">
        <div class="between"><b>伙伴与好友</b><small>名片 ${S.friends.book.length} / ${FRIEND_MAX}</small></div>
        <div class="palRows scroll" data-scroll>
          ${rows}
          ${btn(glyph('plus',22)+' 添加名片','palReceive','palAdd')}
        </div>
        ${btn(art('spyglass')+' 本机旅程','palLocal','btn muted')}
      </aside>
      ${cloudCard(p)}
      ${palMenu(p,d.i)}
    </div>
    <div class="palHint">${glyph('heart',17,'filled')} 名片保存在当前旅程中，好友离线也能一起出战。更新小屋或阵容后可以重新交换。</div>
  </section>`;
};
function palHelp(){
  popup('名片和伙伴',`<div class="seaHelp friendHelp">
    <section>${art('friendBook')}<div><h3>岛上伙伴和名片好友</h3><p>棠梨、风屿和栖白一直在这里等你。「我的名片」生成一段名片码，可以自己交给朋友。点「收录好友」粘贴收到的名片码，或者选择一份本机旅程的名片。</p></div></section>
    <section>${art('home')}<div><h3>做客和同行</h3><p>好友名片会记住生成时的房间、宠物和队伍。你可以去小屋看看，或邀请伙伴出现在场景里。点身边的伙伴能结束同行。每天第一次在好友小屋喝茶可得小礼物。</p></div></section>
    <section>${art('pairBell')}<div><h3>切磋和双铃守望</h3><p>和好友自动切磋，也可以让自己的三只精灵与好友的两只精灵并肩作战。伙伴使用名片上的阵容，不消耗双方的物品或次数。</p></div></section>
    <section>${art('bag')}<div><h3>只在本地生效</h3><p>名片是离线快照，不会自动发送、更新或通知别人。切勿把完整存档当作名片。每份旅程可收录 ${FRIEND_MAX} 张。</p></div></section>
  </div>${btn('知道了','dismiss','btn gold')}`,'wider');
}
function palMine(){
  const p=myPassport();
  popup('我的云邮名片',`<div id="palEditor" class="palWorkbench">
    ${cloudCard(p,true)}
    <aside>
      <h3>选择一张风景</h3>
      <div class="palCovers">${AREAS.map((a,i)=>btn(art(a.bg)+`<span>${a.name}</span>`,'palCover:'+i,'palCover'+(i===p.cover?' on':''))).join('')}</div>
      <h3>见面问候</h3>
      <div class="palPhrases scroll">${PAL_LINES.map((s,i)=>btn(s+(p.phrase===i?glyph('check',19):''),'palPhrase:'+i,'palPhrase'+(p.phrase===i?' on':''))).join('')}</div>
      <div class="palEditButtons">${btn('返回','dismiss','btn muted')}${btn('生成名片码','palExport','btn gold')}</div>
    </aside>
  </div><p class="tip">只展示昵称、等级、形象、跟随精灵、战术阵容、船舱陈设、风景和问候。请自行保管名片。</p>`,'slotBook');
  $('.palPhrases .on')?.scrollIntoView({block:'center'});
}
function palExport(){
  const p=myPassport(),code=palCode(p);
  popup('带走我的名片',`<div class="palPreview">${face(palPic(p))}<b>${palAlias(p)}　·　Lv.${p.level}</b>${art(palPet(p,p.followed))}</div>
    <p>把这段名片码或下载的文本文件交给朋友。<br>好友可在「云邮好友册 → 收录好友」里预览和保存。</p>
    <textarea id="palCode" aria-label="我的名片码" class="palCode" readonly spellcheck="false">${code}</textarea>
    <div class="tip">名片含昵称和小屋快照，不含背包、货币、日志或其他旅程。分享前请核对。</div>
    <div class="buttons">${btn('上一步','palMine','btn muted')}${btn('下载名片','palFile','btn')}${btn('复制名片码','palCopy','btn gold')}</div>`,'wider');
  el('palCode').addEventListener('click',e=>e.target.select());
}
async function palCopy(){
  const field=el('palCode');if(!field)return;
  field.focus();field.select();
  try{await navigator.clipboard.writeText(field.value);toast('已复制名片码。','friendBook')}
  catch{toast('名片码已选中，可以手动复制或下载名片。')}
}
function palFile(){
  const code=el('palCode')?.value;
  if(!code||code!==palCode(myPassport()))return;
  const url=URL.createObjectURL(new Blob([code+'\r\n'],{type:'text/plain;charset=utf-8'}));
  const n=document.createElement('a');
  n.href=url;n.download='星铃奇旅-好友名片-'+dayKey()+'.txt';n.click();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
}
function palReceive(replace=-1){
  if(!friendPage())return;
  const old=replace>=3?friendAt(replace):null;
  if(!old&&S.friends.book.length>=FRIEND_MAX){
    return popup('名片册已满','<p>你已经收录了 '+FRIEND_MAX+' 张名片。点一位名片好友的「管理名片」可以更新或移除它。</p>'+btn('知道了','dismiss','btn gold'));
  }
  popup(old?'更新名片　·　'+palAlias(old):'收录好友',`<p>粘贴以 XH1- 开头的名片码，或打开朋友交给你的名片文本。<br>请勿上传完整的游戏存档。</p>
    <textarea id="palInput" class="palCode" placeholder="XH1-" maxlength="384" aria-label="好友名片码" spellcheck="false" autocomplete="off"></textarea>
    <input hidden type="file" id="palFileInput" accept=".txt,text/plain">
    <div class="palReadStatus" id="palReadStatus" role="status">${old?'预览并确认后，当前名片会被替换。':'在预览中确认后才会保存。'}</div>
    <div class="buttons">${btn('本机旅程','palLocal:'+replace,'btn muted')}${btn('选择文件','palChoose','btn')}${btn('预览名片','palImport:'+replace,'btn gold')}</div>`,'wider');
  const f=el('palFileInput');
  f.addEventListener('change',async()=>{
    const file=f.files[0];if(!file)return;
    const report=el('palReadStatus');
    if(file.size>512){report.textContent='文件过大。请选择好友名片文本。';f.value='';return}
    try{
      const code=await file.text();
      if(!f.isConnected)return;
      el('palInput').value=code;palImport(replace);
    }catch{report.textContent='读取失败，请粘贴名片码。'}
    f.value='';
  });
}
function palLocal(replace=-1){
  if(tryout)return toast('临时试玩不会读取正式旅程。可以通过名片码收录伙伴。','friendBook');
  const data=range(SLOT_TOTAL).filter(i=>i!==saveSlot).map(i=>readSlot(i));
  const rows=data.map(o=>{
    const p=o.type==='saved'?myPassport(o.data):null;
    return btn((p?face(palPic(p)):art('friendBook'))+`<span><small>旅程 ${o.i+1}</small>
      <b>${p?palAlias(p)+'　Lv.'+p.level:o.type==='empty'?'空白位置':'当前不可用'}</b></span>`+
      (p?art(palPet(p,p.followed))+glyph('right',25):''),'palFromLocal:'+o.i+':'+replace,'localPal',disable(!p));
  }).join('');
  popup('本机旅程',`<p>选一份其他旅程，预览并收录这位驭灵师的名片。<br>不会切换旅程或修改对方的存档。</p>
    <div class="localPals">${rows}</div>
    <div class="buttons">${btn('返回','dismiss','btn muted')}${btn('输入名片码','palReceive:'+replace,'btn gold')}</div>`,'wider');
}
function palImport(replace=-1){
  const p=readPalCode(el('palInput')?.value);
  if(!p){el('palReadStatus').textContent='没有识别出名片。请核对开头、大小写和结尾是否完整。';return}
  previewPal(p,replace);
}
function previewPal(p,replace=-1){
  const d=friendPage();if(!d)return;
  const code=palCode(p),book=S.friends.book;
  if(!readPalCode(code))return toast('这张名片无法收录。');
  const index=book.indexOf(code);
  if(index>=0){
    return ask('已经收录',`<p>好友册里已经有 ${palAlias(p)} 的这张名片。</p>`,()=>{d.i=index+3;d.center=true;refresh()},'查看名片');
  }
  const prior=replace>=3?friendAt(replace):null;
  if(!prior&&book.length>=FRIEND_MAX)return palReceive();
  const tip=prior?'确认后会用此名片替换 '+palAlias(prior)+'。':'收录后即可拜访小屋、切磋和邀请同行。';
  ask('预览名片',cloudCard(p,true)+'<div class="tip">'+tip+'</div>',()=>{
    if(d!==friendPage()||book!==S.friends.book||book.includes(code))return;
    if(prior){book[replace-3]=code;d.i=replace}
    else{if(book.length>=FRIEND_MAX)return;book.push(code);d.i=book.length+2}
    d.center=true;commit(prior?'名片已更新。':'欢迎新朋友！',true,'friendBook');Music.fx('level');
  },prior?'替换名片':'收录好友','取消','palConfirm');
}
function palManage(){
  const d=friendPage(),p=friendAt(d.i);if(!p||p.local)return;
  popup('管理名片',`<div class="palPreview">${face(palPic(p))}<b>${palAlias(p)}　·　Lv.${p.level}</b></div>
    <p>这里的名片只保存在当前旅程。你可以用朋友给你的新名片替换它。移除名片会同时结束与这位好友的同行。</p>
    <div class="buttons">${btn('移除名片','palForget','btn muted')}${btn('返回','dismiss','btn muted')}${btn('更新名片','palReceive:'+d.i,'btn gold')}</div>`);
}
function palForget(){
  const d=friendPage(),i=d.i,p=friendAt(i);
  if(!p||p.local)return;
  ask('移除名片',`<p>从当前旅程移除 ${palAlias(p)} 的名片？<br>之后可以凭名片码重新收录。</p>`,()=>{
    if(d!==friendPage()||d.i!==i)return;
    const f=S.friends;f.book.splice(i-3,1);
    if(f.walk===i)f.walk=-1;else if(f.walk>i)f.walk--;
    d.i=0;d.center=true;commit('已移除名片。');
  },'确认移除','保留');
}
Object.assign(ACT,{
  palHelp,palMine,palExport,palFile,palCopy,palReceive,palImport,palLocal,palManage,palForget,
  palPick:i=>{const d=friendPage();if(!d||!friendAt(i))return;d.i=i;refresh()},
  palPhrase:i=>{if(PAL_LINES[i]){S.friends.phrase=i;saveData();palMine()}},
  palCover:i=>{if(AREAS[i]){S.friends.cover=i;saveData();palMine()}},
  palChoose:()=>el('palFileInput')?.click(),
  palFromLocal:(i,replace=-1)=>{
    const a=readSlot(i);
    if(a?.type!=='saved')return toast('这份旅程当前不可用。');
    previewPal(myPassport(a.data),replace);
  }
});

const TEA_PLATE=[
  ['果酱小饼','fruit',{fruit:6,coin:300},'吃剩的饼干碎被窗外的云雀叼走了。'],
  ['青芽花茶','clover',{clover:3,wheat:3},'杯里的薄荷叶绕着圈游，就像两条小鱼。'],
  ['星芒蜜露','drink',{drink:2,shard:4},'杯底有一轮小小的月亮，轻轻一晃就不见了。']
];
function visitingItem(p,item){
  if(item===16)return {name:p.name,image:palPic(p),info:PAL_LINES[p.phrase]};
  if(item<16)return {name:DECOR[item][0],image:'decor'+item,info:DECOR[item][3]};
  const id=item-17;return {name:pname(id,p.forms[id]),image:palPet(p,id),info:SPECIES[id].bio};
}
Pages.palRoom=d=>{
  const p=d.visiting,ready=!S.day.claimed.includes(97);
  return `<section class="cabinScene visitRoom">
    ${mapTop('拜访小屋',palAlias(p)+' 的船舱')}
    ${roundBtn('close','close','回到场景','cross mapExit')}
    ${p.spots.map((item,i)=>item!==null?roomSlot(i,item,d):'').join('')}
    <div class="roomFoot">
      <div class="roomHint">${face(palPic(p))}<div><h3>${palAlias(p)}</h3><p>${PAL_LINES[p.phrase]}</p></div></div>
      <div class="row">
        ${btn('返回好友册','back','btn muted')}
        ${btn(S.friends.walk===d.i?'结束同行':'邀请同行','palWalk:'+d.i,'btn')}
        ${btn(art('decor1')+(ready?'一起喝茶':'今日已喝茶')+dot(ready),'palTea','btn gold big',disable(!ready))}
      </div>
    </div>
  </section>`;
};
function palVisit(){
  const d=friendPage(),p=friendAt(d?.i);
  if(p)openPage('palRoom',{i:d.i,visiting:p});
}
function palRoomSpot(i){
  const p=current().data.visiting,item=p.spots[i];
  if(item==null)return;
  const q=visitingItem(p,item);
  popup(esc(q.name),art(q.image,'relicBig')+`<p>${q.info}</p>
    <div class="buttons">${btn('返回','dismiss','btn muted')}
      ${btn('一起喝茶','palTea','btn gold',disable(S.day.claimed.includes(97)))}</div>`);
}
function palTea(){
  if(S.day.claimed.includes(97))return;
  const p=current().data.visiting;
  popup('今天喝点什么？',`<p>${palAlias(p)} 准备了三份茶点。每天可以在任意一间小屋选一份。</p>
    <div class="teaPlate">${TEA_PLATE.map(([name,pic,gift],i)=>btn(art(pic)+`<b>${name}</b>`+amounts(gift),'palTaste:'+i,'teaChoice')).join('')}</div>
    <div class="tip">这份茶点由风铃驿站招待，不会消耗好友的物品。</div>`,'wider');
}
function palTaste(i){
  if(current()?.name!=='palRoom'||S.day.claimed.includes(97)||!TEA_PLATE[i])return;
  const [name,,gift,line]=TEA_PLATE[i];
  S.day.claimed.push(97);S.friends.visits++;addItems(gift);dismiss();commit();
  awarded(name,gift,`<p>${line}</p>`);
}
// The pal walks on the side opposite the player's creature. Choose a landing
// point that keeps important NPCs, props, and the interaction zone accessible.
let palTrail=null;
function palWalker(){
  const p=friendAt(S.friends.walk);if(!p)return '';
  const run=p.local?'':art(lookKey(p.look,1),'runA')+art(lookKey(p.look,2),'runB');
  const klass=p.local?'islander':'hero';
  return btn(`<span class="shadow"></span><span class="bodySprite">${art(palPic(p),'idleHero')}${run}</span>${nameplate(glyph('heart',14,'filled')+palAlias(p),'palName')}`,
    'palHello','actor travelPal '+klass,'id="travelPal" title="同行 · '+esc(p.name)+'"');
}
function palTarget(){
  const a=avatar;
  const dir=a.petX<a.x?1:-1,gap=S.post.riding>=0?14:11.2;
  const trials=[[dir*gap,-2],[dir*gap,6],[dir*gap,-9],[-dir*gap,-8],[dir*(gap+7),0],[-dir*(gap+7),0],[0,-15],[0,13]];
  let score=Infinity,best;
  for(const [i,[dx,dy]] of trials.entries()){
    const q=groundTarget(a.x+dx,a.y+dy);
    const away=(x,y,k)=>Math.max(0,k-Math.hypot(q.x-x,(q.y-y)*.6))**2;
    const loss=nearbyCost(q.x,q.y,1.4)+nearbyCost(q.x,q.y+3,2)*1.3+away(a.x,a.y,gap)*2+away(a.petX,a.petY,9)+i*2;
    if(loss<score){score=loss;best=q}
  }
  return best;
}
function startPalWalk(){
  palTrail=null;
  const node=el('travelPal');if(!node)return;
  palTrail={node,...palTarget(),moving:false};stepPalWalk(0,true);
}
function stepPalWalk(dt,force=false){
  const a=palTrail;if(!a||!a.node.isConnected)return;
  const q=palTarget(),dx=q.x-a.x,dy=q.y-a.y;
  const distance=Math.hypot(dx*view.w/100,dy*view.h/100);
  const speed=450*(S.post.riding>=0?1.5:1);
  const k=force||S.settings.reduced||distance<=1?1:Math.min(1,dt*speed/distance);
  const moving=distance>2&&k<1;
  if(!force&&distance<.02&&!a.moving&&!avatar.walking)return;
  a.x+=dx*k;a.y+=dy*k;
  const dir=moving?dx>0?1:-1:a.x>avatar.x?-1:1;
  const n=a.node;
  n.style.cssText=`left:${a.x}%;top:${a.y}%;z-index:${Math.round(a.y*10)-3};--h:${90+(a.y-45)*1.45}px;--dir:${dir}`;
  n.classList.toggle('moving',moving);
  n.classList.toggle('stepB',Math.floor(performance.now()/125)%2===1);
  n.classList.toggle('crowded',nearbyCost(a.x,a.y,1)>3||Math.hypot(a.x-avatar.x,(a.y-avatar.y)*.62)<7.9);
  a.moving=moving;
}
function palWalk(i){
  const p=friendAt(i);if(!p)return;
  const end=S.friends.walk===i;S.friends.walk=end?-1:i;
  saveData();closeAll(false);Music.fx('bell');
  toast(end?'下次见，'+p.name+'！':p.name+' 加入了旅行。','friendBook');
}
function palHello(){
  const i=S.friends.walk,p=friendAt(i);if(!p)return;
  stopWalking();
  popup(esc(p.name),art(palPic(p),'relicBig')+`<p>${PAL_LINES[p.phrase]}</p><div class="buttons">
    ${btn('结束同行','palWalk:'+i,'btn muted')}${btn('查看名片','palReturn','btn gold')}</div>`);
}
Object.assign(ACT,{palVisit,palRoomSpot,palTea,palTaste,palWalk,palHello,
  palReturn:()=>openPage('friends',{i:S.friends.walk,center:true})
});

;
'use strict';
function palVS(){
  const d=friendPage(),p=friendAt(d?.i);if(!p)return;
  const {team,enc}=cardSpar(p);
  const banner=(card,party)=>`<div class="vsFriend">
    ${face(palPic(card))}<div class="between"><b>${palAlias(card)}</b><small>${TACTICS[card.tact][0]}</small></div>
    <div class="vsLineup">${party.map(u=>`<span>${art(unitPic(u))}<small>${titleOf(u)}</small></span>`).join('')}</div>
    ${powerTag(rating(party))}
  </div>`;
  popup('名片切磋',`<div class="vsBoard">${banner(myPassport(),team)}<i>VS</i>${banner(p,enc.enemies)}</div>
    <p>用当前阵容对战好友名片上的阵容。统一为 Lv.30 最终形态与 3 级战术。<br>双方自动出招，同速时随机先手。切磋不消耗资源，不计入主线胜场。</p>
    <div class="buttons">${btn('返回','dismiss','btn muted')}${btn('调整阵容','page:formation','btn')}${btn('开始切磋','palDuel','btn gold big')}</div>`,'slotBook');
}
function palDuel(){
  const p=friendAt(friendPage()?.i);if(!p)return;
  const {team,enc}=cardSpar(p);startBattle(enc,team);
}
function palWatch(){
  const d=friendPage();if(d&&friendAt(d.i))openPage('watch',watchStart(d.i));
}
function watchTabs(i){
  return `<aside class="watchRoutes">${WATCHES.map(r=>{
    const q=KEEPERS[r.k],n=S.friends.stamps[r.i],lock=!watchEnabled(r.i);
    const gold=r.i>2;
    return btn(art(q.image)+`<div><small>${gold?'进阶':'启程'}　${pad(r.i+1)}</small><b>${r.title}</b>
        ${lock?'<span>'+glyph('lock',16)+'　通过上一关</span>':stars(n)}</div>`,
      'watchStep:'+r.i,'watchRoute'+(i===r.i?' on':'')+(gold?' hard':''));
  }).join('')}</aside>`;
}
function keeperSkills(q){
  return `<div class="skillCard"><h4>${tag('普攻')}${q.normal}</h4><p>优先攻击同一横行的前排对手，获得 25 气势。</p></div>
    <div class="skillCard"><h4>${tag('绝技','warm')}${q.skill}</h4><p>${q.effect}</p></div>`;
}
function keeperDetails(u){
  const q=KEEPERS[u.keeper];
  return `<div class="inspectBox"><div>${art(q.image)}<h3>${q.name}　Lv.30</h3></div>
    <div class="grow"><h3>生命 ${u.hp} / ${u.max}　护盾 ${u.shield}</h3>${statBlock(u)}</div></div>
    <div class="inspectMoves">${keeperSkills(q)}</div><p>${q.tip}</p>`;
}
function watchGuardian(d,enc){
  const q=KEEPERS[WATCHES[d.i].k];
  return `<section class="watchChief">
    <div class="watchTitle">${attribute(q.e)}<h1>${q.name}</h1></div>
    <div class="keeperPortrait">${btn(art(q.image),'watchLook:0','watchFace','title="查看守卫技能"')}</div>
    <div class="watchTeach">
      <div class="between"><h3>${q.skill}</h3>${powerTag(rating(enc.enemies))}</div>
      <p>${q.effect}</p>
      <div class="watchFoes">${enc.enemies.slice(1).map((u,i)=>btn(art(unitPic(u))+attribute(u.e,'mini')+'<small>'+titleOf(u)+'</small>','watchLook:'+(i+1),'gateOpponent el'+u.e)).join('')}</div>
      <div class="between"><b>${enc.first?'首胜奖励':'再战奖励'}</b>${amounts(enc.reward)}</div>
    </div>
  </section>`;
}
function watchTiles(d){
  return `<div class="watchCells">${d.spots.map((q,i)=>{
    const name=q?pname(q.id,2):'空位',icon=q?palPet(q.owner?d.p:myPassport(),q.id,2):'';
    return btn(`<i>${slotNum(i)}</i>${q?art(icon)+'<em>'+(q.owner?'友':'我')+'</em><small>'+name+'</small>':glyph('plus',21)}`,
      'watchCell:'+i,'watchCell'+(q?(q.owner?' visitor':' mine'):' empty')+(d.select===i?' chosen':''),
      `aria-label="${slotNum(i)} 号位 ${q?(q.owner?'好友的':'我的'):''}${name}"`);
  }).join('')}</div>`;
}
function watchControls(d,team){
  const n=d.spots[d.select],locked=!watchEnabled(d.i);
  return `<aside class="watchPlan">
    <div class="watchOwners">
      ${face(lookKey())}<div><small>我方 · 3 名</small><b>${esc(S.name)}</b></div>
      ${art('pairBell')}
      <div><small>好友 · 2 名</small><b>${palAlias(d.p)}</b></div>${face(palPic(d.p))}
    </div>
    <div class="between"><b>全员 Lv.30</b>${powerTag(rating(team))}${btn('更换成员','watchEdit','btn small')}</div>
    ${watchTiles(d)}
    <p class="watchTip">${n?'已选 '+pname(n.id,2)+'，点其他格子换位，再点一次换人。':'点两格可以交换位置。按编号交替出手，触发接力。'}</p>
    <div class="relaySelect">${RELAYS.map(([name,,pic],i)=>btn(art(pic)+name,'watchRelay:'+i,'btn small '+(d.mode===i?'gold':'muted'))).join('')}</div>
    <p class="relayHint">${RELAYS[d.mode][1]}</p>
    ${btn(locked?glyph('lock',21)+' 先去第 '+pad(palCount()+1)+' 关':S.friends.stamps[d.i]?'再次挑战':'组队出发',locked?'watchStep:'+palCount():'watchFight','btn big '+(locked?'muted':'gold glint'))}
  </aside>`;
}
Pages.watch=d=>{
  const enc=watchEncounter(d),team=watchParty(d);
  return `<section class="palHub watchHub">
    <header class="palHeader">
      ${roundBtn('back','back','返回好友册','dark')}${art('pairBell','friendsLogo')}<h1>双铃守望</h1>
      ${roundBtn('help','watchHelp','接力与布阵说明','dark')}
      <span class="watchScore">${glyph('star',23,'filled')}　${palStars()} / 18</span>
      <span class="spacer"></span>
      ${btn(art('friendBook')+' 更换好友','watchChoose','btn muted')}
      ${roundBtn('close','close','回到场景','dark')}
    </header>
    <div class="watchLayout">${watchTabs(d.i)}${watchGuardian(d,enc)}${watchControls(d,team)}</div>
  </section>`;
};
function watchHelp(){
  popup('两只铃铛，五位伙伴',`<div class="seaHelp">
    <section>${art('friendBook')}<div><h3>我方三名，好友两名</h3><p>我方可以从背包任选三只，好友从名片阵容里选两只。两队可以各带一只同种精灵。好友少于两名队员时，临时补入跟随伙伴或护航精灵。</p></div></section>
    <section>${art('formation')}<div><h3>按顺序交棒</h3><p>同一回合内，如果我方和好友的精灵交替行动，就能触发接力。忽略对手行动，冰封或离场的伙伴跳过。试试按「我、友、我、友、我」的顺序排出队伍。</p></div></section>
    <section>${art('pairBell')}<div><h3>可用铃音和合技</h3><p>精灵统一为 Lv.30 最终形态，各自采用所属队伍的 3 级战术，不计训练、刻印和契灵。进入战斗后，可以预约自己和好友精灵的合技。</p></div></section>
    <section>${art('gem')}<div><h3>一共 18 颗星</h3><p>十回合内获胜得一星，全员存活、五回合内获胜各加一星。每多一颗星就获得 10 星钻。离开守望后，下次会从最新阵容重新组队。</p></div></section>
  </div>${btn('知道了','dismiss','btn gold')}`,'wider');
}
function watchChoose(){
  const d=current().data;
  popup('选择组队好友',`<div class="chooseCrew scroll">${friendsList().map((p,i)=>btn(face(palPic(p))+
    '<div><b>'+palAlias(p)+'</b><small>'+TACTICS[p.tact][0]+'</small></div>'+art(palPet(p,p.followed)),
    'watchCrew:'+i,'localPal'+(i===d.friendId?' selected':''))).join('')}</div><p>切换后保留本方站位，替换好友队员。</p>`,'slotBook');
}
function watchCrew(i){
  const d=current().data,p=friendAt(i);
  if(!p)return;
  if(i!==d.friendId){
    const list=watchRoster(p)[1];
    for(const k of ORD)if(d.spots[k]?.owner)d.spots[k]=list.shift();
    d.p=p;d.friendId=i;d.select=-1;
    const prev=stack.at(-2);
    if(prev?.name==='friends'){prev.data.i=i;prev.data.center=true}
  }
  dismiss();refresh();
}
function watchEdit(){
  const d=current().data;
  if(!d.spots[d.select])d.select=ORD.find(i=>d.spots[i]);
  popup('更换队员','<div id="relayRoster"></div>','slotBook',()=>{d.select=-1;refresh()});
  drawWatchEdit();
}
function drawWatchEdit(){
  const d=current().data,q=d.spots[d.select],p=q.owner?d.p:myPassport();
  const line=ORD.filter(i=>d.spots[i]).map(i=>{
    const v=d.spots[i],card=v.owner?d.p:myPassport();
    return btn(art(palPet(card,v.id,2))+'<small>'+(v.owner?'友':'我')+' · '+pname(v.id,2)+'</small>','chooseRelay:'+i,
      'relayPerson'+(v.owner?' visitor':'')+(i===d.select?' on':''));
  }).join('');
  const bench=watchRoster(d.p)[q.owner];
  const picks=bench.map((v,i)=>{
    const used=d.spots.some(a=>a?.owner===v.owner&&a.id===v.id);
    return btn(art(palPet(p,v.id,2))+`<b>${pname(v.id,2)}</b>${attribute(SPECIES[v.id].e,'mini')}<small>${used?'已上阵':v.extra?'护航精灵':SPECIES[v.id].role}</small>`,
      'relaySwap:'+i,'relayReserve el'+SPECIES[v.id].e,disable(used));
  }).join('');
  el('relayRoster').innerHTML=`<div class="relayOwners">${line}</div>
    <div class="between"><h3>${palAlias(p)} 的${q.owner?'名片阵容':'精灵背包'}</h3>${tag(TACTICS[p.tact][0]+' · '+sparEffect(p.tact),'warm')}</div>
    <div class="relayReserves scroll">${picks}</div>
    <div class="between"><div class="tip">点击上方一名队员，再点下方的同队精灵就能换人。</div>${btn('完成','dismiss','btn gold')}</div>`;
}
function watchCell(i){
  const d=current().data;
  if(d.select<0){if(!d.spots[i])return toast('先选择想移动的精灵。');d.select=i}
  else if(i===d.select)return watchEdit();
  else{
    [d.spots[d.select],d.spots[i]]=[d.spots[i],d.spots[d.select]];
    d.select=-1;Music.fx('guard');
  }
  refresh();
}
function relaySwap(i){
  const d=current().data,item=d.spots[d.select];
  if(!item)return;
  const v=watchRoster(d.p)[item.owner][i];
  if(!v||d.spots.some(q=>q?.owner===v.owner&&q.id===v.id))return;
  d.spots[d.select]=v;drawWatchEdit();Music.fx('guard');
}
function watchFight(){
  const d=current().data;if(!watchEnabled(d.i))return;
  d.select=-1;
  const team=watchParty(d);
  if(team.length!==5||team.filter(u=>u.borrowed&&u.owner).length!==2)return;
  startBattle(watchEncounter(d),team);
}
function friendResult(f,result){
  const {enc}=f,p=enc.pal,win=result.win,card=enc.kind==='card';
  const reward=f.reward=card?null:watchWin(f);
  if(card&&win){S.friends.wins++;countStat('palduel')}
  if(win)saveData();
  Music.fx(win?'win':'fail');
  const base=card?'名片切磋':'双铃守望',detail=card?'切磋结束，不消耗任何资源。':'连续交棒 '+(f.duel.transfers||0)+' 次';
  const banner=card?win?'切磋获胜':'再接再厉':win?'守望成功':'守望失利';
  const hint=card?win?'下次再试一种阵型吧。我会在云邮好友册等你。':'换一换阵型和出手顺序，再来一场吧。':
    win?WATCHES[enc.i].word:KEEPERS[WATCHES[enc.i].k].tip+' 用不同队员交替出招，就能激活双铃的力量。';
  const next=!card&&win&&enc.i<5;
  const host=el('result');host.hidden=false;
  host.innerHTML=`<div class="resultPanel watchResult ${win?'victory':'defeat'}">
    <div class="resultCrest">${art(card?'friendBook':'pairBell')}<h1>${banner}</h1></div>
    <div class="resultCaption">${base}　·　${result.round} 回合　·　${detail}</div>
    ${reward?'<div class="stampScore">'+stars(reward.stars)+(reward.gain?'新获 '+reward.gain+' 星':'已完成')+'</div>':''}
    <div class="resultStory"><div>${art(palPic(p))}<b>${palAlias(p)}</b></div><p>${hint}</p></div>
    ${reward?items(reward.gift,'mini'):''}
    <div class="buttons">${btn(card?'返回好友册':'回到甲板','bt:return','btn muted')}${btn('战况','bt:report','btn muted')}
      ${card?btn('调整阵容','bt:adjust','btn'):''}${btn(next?'下一关':'再来一次',next?'bt:next':'bt:retry','btn gold big')}</div>
  </div>`;
}
function exitFriendBattle(f,action){
  const card=f.enc.kind==='card';
  if(!card&&action==='next'&&f.reward)current().data.i=Math.min(f.enc.i+1,5);
  leaveBattle();
  if(action==='retry')return card?palDuel():watchFight();
  if(action==='adjust')return card?openPage('formation'):watchEdit();
}
Object.assign(ACT,{
  palVS,palDuel,palWatch,watchChoose,watchCrew,watchEdit,watchCell,watchFight,watchHelp,relaySwap,
  watchStep:i=>{const d=current().data;d.i=i;d.select=-1;refresh()},
  watchRelay:i=>{current().data.mode=i;refresh();Music.fx('bell')},
  watchLook:i=>{
    const u=watchEncounter(current().data).enemies[i];
    popup(titleOf(u)+'　·　Lv.30',unitDetails(u),'wider');
  },
  chooseRelay:i=>{current().data.select=i;drawWatchEdit()}
});

// Two complementary ribbon arcs make transfers visible at ordinary battle speed.
function relayTrail(c,f,ev,t){
  const from=arenaPoint(f.duel.get(ev.pass)),to=arenaPoint(f.duel.get(ev.actor));
  const bend=Math.min(72,Math.hypot(to.x-from.x,to.y-from.y)*.26);
  const progress=Math.min(1,t*1.91),reach=Math.sin(Math.PI*t);
  const warm=f.duel.get(ev.actor).owner;
  const palette=warm?['#ff8440','#ffee79','#fff9db']:['#2285ff','#5af7ff','#fff'];
  c.save();
  c.globalCompositeOperation='lighter';
  const pos=(a,s)=>[mix(from.x,to.x,a)+Math.sin(a*Math.PI)*bend*.51*s,mix(from.y,to.y,a)-Math.sin(a*Math.PI)*bend];
  const transparent=clamp((1-t)*2,0,1);
  for(const d of [-1,1]){
    const tail=Math.max(0,progress-(1-t)*.67);
    const line=range(21).map(i=>pos(mix(tail,progress,i/20),d));
    c.globalAlpha=.86*transparent;ray(c,line,palette[0],9*reach);
    c.globalAlpha=transparent;ray(c,line,palette[1],3*reach);
    for(let i=3;i<21;i+=4){
      const [x,y]=line[i];
      shard(c,x,y,3*reach,13*reach,palette[2],t*6+d);
    }
    const [x,y]=pos(progress,d);flare(c,x,y,31*reach,palette);
  }
  c.restore();
}

;
'use strict';
// One isolated, reproducible turn using the regular combat rules. No settlement,
// progression, purchases, contracts, or writes to a player's party or settings.
const PRACTICE_FIELDS=[['训练场','arena'],['青芽森境','grove'],['潮歌海湾','reef'],['赤霞熔谷','forge'],['极光雪原','snow'],['星落圣庭','astral'],['夜港','friendPort']];
const stageLink=(id,form,suit=false)=>btn(glyph('play',19,'filled')+' 招式演练','stage:'+id+':'+form+':'+Number(suit),'btn small gold stageLink');
ACT.stage=(id,t,suit)=>{
  if(F||!SPECIES[id])return;
  dismiss();stopWalking();clearPage();el('notes').replaceChildren();
  el('screens').hidden=true;el('world').inert=true;
  playExample({id,t,suit,ult:1,condition:0,target:15,field:0,speed:1,repeat:false});
};
function prepareExample(opts){
  const {id,t,suit,ult,target,condition,field}=opts;
  const lead=unit(id,{lv:30,t},5,0,null,{energy:ult?100:0});
  if(suit)lead.faceKey=wornKey(id,t);
  lead.hp=Math.round(lead.max*.75);
  const crew=[1,2,5].filter(k=>id!==k).slice(0,2);
  const team=[lead,...crew.map((k,i)=>unit(k,{lv:30,t:2},[3,8][i],0))];
  const enemies=[6,4,8,3,7].map((k,i)=>unit(k,{lv:30,t:2},[5,4,3,2,8][i],1));
  const enc={kind:'demo',fixed:true,title:'演练同伴',scene:PRACTICE_FIELDS[field][1],enemies};
  const d=new Duel(team,enc,4516);
  d.initiative=0;d.focus=target;d.next();
  const pal=d.get(3),other=d.get(8),foe=d.get(target);
  pal.hp=Math.round(pal.max*.28);other.hp=Math.round(other.max*.54);
  if(condition){
    // Toggle a prepared position so conditional skills are easy to compare.
    foe.burn=2;foe.ember=80;foe.up=1;foe.mp=100;foe.acted=true;
    foe.shield=Math.round(foe.max*.12);foe.hp=Math.round(foe.max*.39);
    pal.weak=1;pal.acted=true;pal.shield=Math.round(pal.max*.12);
    other.burn=1;other.ember=80;other.shield=Math.round(other.max*.12);
  }
  const before=d.all.map(u=>({...u})),ev=d.next(),after=d.all;
  d.all=before;d.focus=target;
  return {duel:d,team,enc,before,after,ev};
}
function stageControls(f){
  const {id,t,ult,condition,field}=f.demo,c=SPECIES[id];
  return `<div class="lessonHead">
    <div class="exampleName">
      ${roundBtn('back','bt:return','结束演练 [Esc]','dark')}
      <div><small>招式演练　/　${pad(id+1)}　·　Lv.30</small>
      <b>${attribute(c.e,'mini')} ${pname(id,t)} <em>${c.role}</em></b></div>
    </div>
    <div class="lessonSwitch">
      ${roundBtn('left','bt:change:-1','上一只 [←]','dark')}
      ${['初始','进阶','最终'].map((s,i)=>btn(art(f.demo.suit?wornKey(id,i):ppic(id,i))+s,'bt:form:'+i,'lessonForm '+(i===t?'picked':''),'aria-pressed="'+(i===t)+'"')).join('')}
      ${roundBtn('right','bt:change:1','下一只 [→]','dark')}
    </div>
    <div class="lessonOptions">
      ${btn(glyph('pin',19)+PRACTICE_FIELDS[field][0],'bt:field','speedControl','title="更换场景"')}
      ${btn(glyph('bolt',19)+(condition?'特殊战况':'常规战况'),'bt:state','speedControl '+(condition?'on':''),'title="切换战况，比较条件技能"')}
      ${roundBtn('help','bt:help','演练说明','dark')}
    </div></div>
    <div id="lessonHint">${glyph('target',20)} 点击敌方设置集火　·　特殊招式按技能规则选人</div>
    <div class="lessonBar">
      <div class="lessonMove">
        ${btn('普攻','bt:kind:0','btn '+(!ult?'gold':'muted'),'aria-pressed="'+!ult+'"')}
        ${btn('绝技','bt:kind:1','btn '+(ult?'gold':'muted'),'aria-pressed="'+!!ult+'"')}
      </div>
      <div class="lessonInfo"><b>${f.ev.skill}</b><span>${ult?c.effect:'攻击集火目标。出手后获得 25 气势。'}</span></div>
      <div class="lessonTiming">
        ${roundBtn('undo','bt:restart','从头播放','dark')}
        ${btn(glyph('pause',23),'bt:pause','roundBtn dark','id="stageToggle" title="暂停或继续 [空格]" aria-label="暂停"')}
        <div class="stageScrub">
          <input type="range" id="stageRange" min="0" max="1000" step="1" value="0" aria-label="招式进度">
          <div>${['蓄势','出招','命中','收势'].map((s,i)=>btn(s,'bt:mark:'+i,'lessonMark')).join('')}</div>
        </div>
        ${btn('×'+f.speed,'bt:speed','speedControl','title="切换速度"')}
        ${btn(glyph('swap',20)+'循环','bt:repeat','speedControl '+(f.demo.repeat?'on':''),'id="stageRepeat" aria-pressed="'+f.demo.repeat+'"')}
      </div>
    </div>`;
}
function playExample(opts){
  if(F?.demo)cancelAnimationFrame(F.raf);
  const host=el('combat');
  const f=F={...prepareExample(opts),demo:opts,speed:opts.speed,at:0,elapsed:0,paused:false,painted:false,raf:0};
  host.hidden=false;host.className='training';
  host.innerHTML=`<div id="battleScene">
    <div class="floorArt" style="background-image:url('${sceneURL(f.enc.scene)}')"></div>
    <div id="castShade"></div>${f.before.map(fighter).join('')}
    <canvas id="magicCanvas" width="${view.w}" height="${view.h}"></canvas>
    <div id="ultimate" hidden></div></div>${stageControls(f)}`;
  f.canvas=el('magicCanvas');
  el('stageRange').addEventListener('input',e=>stageSeek(f,Number(e.target.value)/1000));
  Music.theme('battle');
  exampleReset(f);
  f.raf=requestAnimationFrame(exampleLoop);
}
function exampleReset(f,silent=false){
  f.duel.all=f.before;f.duel.focus=f.demo.target;
  f.seeking=silent;f.at=0;f.rest=0;
  paintUnits(f);showEvent(f,f.ev);exampleDraw(f,0);
  f.seeking=false;stagePause(f,false);
}
function exampleDraw(f,t){
  if(f.canvas.width!==view.w||f.canvas.height!==view.h){f.canvas.width=view.w;f.canvas.height=view.h}
  f.duel.all=t>=f.cut?f.after:f.before;
  paintBattleFrame(f,t);
  el('stageRange').value=String(Math.round(t*1000));
  const phase=t<f.cut*.5?0:t<f.cut?1:t<f.cut+(1-f.cut)*.5?2:3;
  if(phase!==f.phase){
    f.phase=phase;
    for(const [i,n] of $$('.lessonMark').entries())n.classList.toggle('now',i===phase);
  }
}
function stagePause(f,paused){
  f.paused=paused;f.at=0;
  const n=el('stageToggle');
  n.innerHTML=glyph(paused?'play':'pause',22,paused?'filled':'');
  n.setAttribute('aria-label',paused?'播放':'暂停');
  el('combat').classList.toggle('paused',paused);
}
function stageSeek(f,t){
  if(f!==F||!f.demo)return;
  const pos=clamp(t,0,1);
  exampleReset(f,true);
  stagePause(f,true);f.seeking=true;
  f.elapsed=pos*f.duration;exampleDraw(f,pos);
  f.seeking=false;
}
function exampleLoop(now){
  const f=F;if(!f?.demo)return;
  const dt=f.at?clamp(now-f.at,0,70):0;f.at=now;
  if(!document.hidden&&!isModal()){
    if(!f.paused){
      f.elapsed=Math.min(f.duration,f.elapsed+dt*f.speed);
      exampleDraw(f,f.elapsed/f.duration);
      if(f.elapsed>=f.duration){
        if(!f.demo.repeat)stagePause(f,true);
        else if((f.rest+=dt)>610)exampleReset(f);
      }
    }else if(f.canvas.width!==view.w||f.canvas.height!==view.h)stageSeek(f,f.elapsed/f.duration);
  }
  f.raf=requestAnimationFrame(exampleLoop);
}
function stageCommand(act,key){
  const f=F;if(!f?.demo)return;
  const o=f.demo;
  const fresh=change=>playExample({...o,...change});
  switch(act){
    case 'return':case 'quit':leaveBattle();return;
    case 'change':fresh({id:(SPECIES.length+o.id+key)%SPECIES.length});return;
    case 'form':fresh({t:key});return;
    case 'kind':fresh({ult:key});return;
    case 'state':fresh({condition:1-o.condition});return;
    case 'field':fresh({field:(o.field+1)%PRACTICE_FIELDS.length});return;
    case 'speed':
      f.speed=o.speed=f.speed===1?.5:f.speed===.5?.25:1;
      $('.lessonTiming [data-do="bt:speed"]').textContent='×'+f.speed;return;
    case 'pause':if(f.elapsed>=f.duration)exampleReset(f);else stagePause(f,!f.paused);return;
    case 'restart':exampleReset(f);return;
    case 'repeat':
      o.repeat=!o.repeat;el('stageRepeat').classList.toggle('on',o.repeat);
      el('stageRepeat').setAttribute('aria-pressed',String(o.repeat));
      if(o.repeat&&f.elapsed>=f.duration)exampleReset(f);
      return;
    case 'mark':stageSeek(f,[f.cut*.24,f.cut*.81,f.cut+(1-f.cut)*.19,.91][key]);return;
    case 'unit':{
      const u=f.duel.get(key);if(!u)return;
      if(u.side)return fresh({target:key});
      return popup('当前状态',unitDetails(u),'wider');
    }
    case 'help':return popup('招式演练',`<div class="lessonHelp">
      <p>这里的伙伴统一为 30 级，不带刻印、战术和特训。可以试用全部形态。演练不会消耗物品或记录战绩。</p>
      <p><b>对比技能</b>　点击敌人更换集火目标。选择普攻或绝技，各演练一次。治疗、追击等招式有自己的选人规则。点己方精灵可以查看状态。</p>
      <p><b>特殊战况</b>　集火目标已行动，气势已满，残血且带有攻击强化、护盾和灼烧。两位同伴都有护盾和异常状态，其中一位已经行动。</p>
      <p><b>观察动作</b>　拖动进度或点下方四个阶段停住画面。空格播放或暂停，方向键左右换精灵，1 切普攻，2 切绝技，Esc 返回。${S.settings.reduced?'当前已减少动态效果，可在设置中恢复。':''}</p>
      </div>${btn('了解了','dismiss','btn gold')}`,'wider');
  }
}
function stageKeys(e){
  if(e.altKey||e.ctrlKey||e.metaKey)return false;
  if(e.target.matches('input')&&e.key.startsWith('Arrow'))return false;
  if(e.target.matches('button')&&e.key===' ')return false;
  const cmd=({Escape:['return'],' ':['pause'],ArrowLeft:['change',-1],ArrowRight:['change',1],1:['kind',0],2:['kind',1]})[e.key];
  if(!cmd)return false;
  e.preventDefault();if(!e.repeat)stageCommand(...cmd);return true;
}

;
'use strict';
const campName=id=>pname(id,S.pets[id].t);
const morningSnack=id=>PICNIC_TREATS[snackOf(id)];
const campImage=(id,frame=0)=>{
  const key=wornKey(id,S.pets[id].t);
  return frame&&!S.settings.reduced&&(POSES[key]&(1<<(frame-1)))?'pose_'+key+'_'+(frame-1):key;
};
function heartsAt(id){
  return `<span class="campLove" aria-label="默契 ${campLv(id)} / 3">${range(3).map(i=>glyph('heart',24,i<campLv(id)?'filled':'')).join('')}</span>`;
}
function campRoster(d){
  const list=petList();
  const i=list.indexOf(d.id);
  const show=list.length>7?range(7).map(j=>list[(i-3+j+list.length)%list.length]):list;
  return `<div class="campPicks">
    ${roundBtn('left','campStep:-1','上一只 [←]','dark')}
    ${show.map(k=>btn(petIcon(k)+(isCaptain(k)?art('heartCrown','pocketCrown'):''),'campPick:'+k,'tinyCamp '+(k===d.id?'chosen':''),'aria-label="'+campName(k)+'"')).join('')}
    ${roundBtn('right','campStep:1','下一只 [→]','dark')}
    ${btn('选择伙伴','campChoose','btn small muted')}
    </div>`;
}
function heartLetter(id,extra=''){
  if(!isCaptain(id))return;
  const c=SPECIES[id],selected=S.camp.captain===id,member=S.team.includes(id);
  popup(extra?'心意相通':'给你的话',`<div class="memoScroll">
    <div class="memoPic">${petIcon(id)}${art('heartCrown','memoBadge')}</div>
    <div><h3>${campName(id)} ${heartsAt(id)}</h3>
    <p>${CAMP_MEMOS[id][1]}</p>
    <div>${attribute(c.e,'mini')} 队长技 · ${CAPTAIN_GIFTS[c.e][0]}　${extra||''}</div></div></div>
    <div class="tip">${CAPTAIN_GIFTS[c.e][1]}。影响自己和同一行、同一列或同属性的上阵伙伴。</div>
    <div class="buttons">${btn('知道了','dismiss','btn muted')}
    ${!selected&&member?btn('任命队长','makeCaptain:'+id,'btn gold'):btn('查看布阵','campFormation:'+id,'btn gold')}</div>`,'wider');
  if(extra)Music.fx('level');
}
function noticeMark(id,prize){
  if(!prize)return;
  if(isCaptain(id))heartLetter(id,prize);
  else toast(campName(id)+'　'+prize+'　('+campLv(id)+' / 3)','heartCrown');
}
function showCampHelp(){
  popup('风铃野餐',`<div class="lessonHelp"><p>在营地选择伙伴。初始就能参加，食材、玩球和重试都免费，互动不会更换跟随精灵。</p>
    <p><b>摸摸头</b>　点草地上的伙伴。<br><b>做点心</b>　把它最想吃的那道点心端上桌，几颗星都可以。<br><b>追风球</b>　一局接住至少 3 球。可以打开慢速辅助。</p>
    <p>每项第一次完成都能增加一颗心。三颗心成为知己，羁绊升一级，已满则获得 2 枚虹晶。伙伴会留下一段话，还能担任队长。</p>
    <p>点「选择伙伴」找已经结契的精灵。点有皇冠的头像，可以回到草地再读它的留言。</p></div>
    <div class="buttons">${btn('继续野餐','dismiss','btn gold')}</div>`,'wider');
}
Pages.camp=d=>{
  if(!S.pets[d.id])d.id=S.followed;
  const id=d.id,p=S.pets[id],mark=S.camp.marks[id],c=SPECIES[id],favorite=snackOf(id);
  const hint=d.note||(!(mark&1)?'来摸摸我的头吧！':!(mark&2)?'我想尝尝'+morningSnack(id)+'。':!(mark&4)?'我来接球，你来发球！':'我有一句话，想悄悄告诉你。');
  const captain=S.camp.captain===id;
  const cards=[
    [petIcon(id),'摸摸头','轻点草地上的伙伴','campPat'],
    [art('treat'+favorite),'做点心','最爱'+morningSnack(id),'cookBook'],
    [art('playBall'),'追风球','单局最佳　'+S.camp.best[id]+' / 6','tossSetup']
  ];
  return `<section class="campScene">
    <div class="campTop">
      ${roundBtn('back','back','返回','dark')}
      ${art('picnic')}<h1>风铃野餐</h1><small>知己　${trusted()} / ${owned().length}</small>
      <span class="spacer"></span>
      ${studioEntry()}${btn(art('treat4')+' 点心册　'+total(S.camp.treats)+' / 27','cookBook','btn muted')}
      ${btn(art('heartCrown')+' 队长技','captainBook','btn gold')}
      ${roundBtn('help','campHelp','野餐说明','dark')}
      ${roundBtn('close','close','回到场景','cross')}
    </div>
    ${campRoster(d)}
    <div class="campMeeting">
      <div class="campHero">${art(lookKey())}</div>
      ${btn(art(campImage(id), 'petInMeadow',campName(id))+'<span class="campSpeech">'+esc(hint)+'</span><i class="patSpark">'+glyph('heart',42,'filled')+'</i>','campPat','patFriend','aria-label="摸摸'+campName(id)+'"')}
      ${art('picnic','myBasket')}${art('treat'+(d.justMade??favorite),'mySnack')}
    </div>
    <aside class="friendNote soft">
      <div class="petName">${attribute(c.e)}<h2>${campName(id)}</h2></div>
      <div class="between"><b>默契</b>${heartsAt(id)}</div>
      <div class="between"><span>羁绊　Lv.${p.bond}</span>${tag(c.role,'warm')}</div>
      <div class="friendWish">${art('treat'+favorite)}<span><small>最喜欢</small>${morningSnack(id)}</span></div>
      <div class="myOrder"><b>${art('heartCrown')} ${CAPTAIN_GIFTS[c.e][0]}</b><p>${CAPTAIN_GIFTS[c.e][1]}。</p></div>
      ${mark===7?btn(art('mail')+' 重读心声','campLetter','btn'):'<div class="campLock">'+glyph('lock',18)+' 集齐三颗心解锁心声</div>'}
      ${mark===7?captain?btn('已任队长','captainBook','btn gold'):S.team.includes(id)?btn('任命队长','makeCaptain:'+id,'btn gold'):btn('去布阵','campFormation:'+id,'btn gold'):''}
    </aside>
    <div class="campActions">${cards.map(([im,label,sub,cmd],i)=>btn(`${im}<div><b>${label}</b><small>${sub}</small></div><span class="${mark&(1<<i)?'got':''}">${glyph('heart',29,'filled')}</span>`,cmd,'campAct')).join('')}</div>
  </section>`;
};
function campChoose(){
  const d=current().data;
  popup('邀请伙伴',`<div class="chooseFriend scroll">${petList().map(id=>btn(petIcon(id)+'<b>'+campName(id)+'</b>'+heartsAt(id),'campPick:'+id,'soft '+(id===d.id?'chosen':''))).join('')}</div><p>有三颗心的伙伴可以任命为队长。</p>`,'wider');
}
function campPat(){
  const d=current().data,id=d.id;
  const gain=campPoint(id,1);
  d.tap=(d.tap||0)+1;
  d.note=['再来一次！','好舒服……','呀，挠到痒痒肉了！'][d.tap%3];
  if(gain)saveData();refresh();Music.fx('heal');
  const n=$('.patFriend'),im=$('.petInMeadow',n);
  if(!S.settings.reduced){
    n.classList.add('patted');
    im.src=pathOf(campImage(id,1));
    const first=setTimeout(()=>{im.src=pathOf(campImage(id,2))},245);
    const second=setTimeout(()=>{im.src=pathOf(campImage(id));n.classList.remove('patted')},760);
    onPageLeave=()=>{clearTimeout(first);clearTimeout(second)};
  }
  noticeMark(id,gain);
}
function campKeys(e){
  if(e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,textarea'))return false;
  const name=current().name;
  if(name==='camp'&&['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();if(!e.repeat)ACT.campStep(e.key==='ArrowLeft'?-1:1);return true;
  }
  if(name==='toss'&&e.key==='Escape'){
    e.preventDefault();if(!e.repeat)ACT.tossPause();return true;
  }
  if(e.key===' '&&(name==='toss'||name==='kitchen'&&current().data.heating)){
    e.preventDefault();
    if(!e.repeat){if(name==='toss')ACT.tossHit();else ACT.cookStop()}
    return true;
  }
  return false;
}
Object.assign(ACT,{
  picnic:id=>openPage('camp',{id}),
  campLetter:()=>heartLetter(current().data.id),campHelp:showCampHelp,campPat,campChoose,
  campPick:id=>{
    if(!S.pets[id])return;
    dismiss();current().data={id};refresh();
  },
  campStep:n=>{
    const all=petList();ACT.campPick(all[(all.indexOf(current().data.id)+n+all.length)%all.length]);
  },
  campFormation:id=>{
    dismiss();
    if(stack.at(-2)?.name==='formation'){previous();return}
    openPage('formation',{sel:id});
  },
  cookBook:()=>openPage('kitchen',{id:current().data.id,a:-1,b:-1,heating:false})
});

let heatRaf=0;
const dishOf=d=>d.a<0||d.b<0?-1:3*d.a+d.b;
function runKitchen(d){
  let at=0;d.pos=0;d.time=0;
  const period=S.camp.slow||S.settings.reduced?3100:2100;
  function turn(now){
    if(current()?.data!==d||!d.heating)return;
    if(at&&!isModal()&&!document.hidden)d.time+=clamp(now-at,0,60);
    at=now;
    const t=(d.time/period)%2;
    d.pos=t>1?2-t:t;
    el('cookNeedle').style.left=(d.pos*100)+'%';
    el('cookTracker').dataset.valid=Math.abs(d.pos-.50)<=.13?'1':'0';
    if(d.time>=period*3)return ACT.cookStop();
    heatRaf=requestAnimationFrame(turn);
  }
  heatRaf=requestAnimationFrame(turn);
  onPageLeave=()=>{cancelAnimationFrame(heatRaf);heatRaf=0};
}
function slowSwitch(){
  if(S.settings.reduced)return btn(glyph('clock',21)+' 慢速辅助已开启（简化动画）','campSlow','btn small muted','disabled');
  return btn(glyph('clock',21)+' 慢速辅助 '+(S.camp.slow?'开':'关'),'campSlow','btn small '+(S.camp.slow?'gold':'muted'),'aria-pressed="'+S.camp.slow+'"');
}
Pages.kitchen=d=>{
  const target=snackOf(d.id),dish=dishOf(d),mode=d.heating;
  if(mode)runKitchen(d);
  const info=dish<0?'选一份主料和一种水果':PICNIC_TREATS[dish];
  return frame('野餐点心册','picnic',`<div class="prepTable">
    <div class="chefWish">${petIcon(d.id)}<div><strong>${campName(d.id)}想吃${morningSnack(d.id)}</strong>
      <p>${PICNIC_FOODS[Math.floor(target/3)]} ＋ ${PICNIC_FOODS[3+target%3]}</p></div>${art('treat'+target)}</div>
    <div class="foodChoose">
    ${[0,1].map((g)=>`<div class="plateRow"><b>${g?'水果':'主料'}</b>${range(3).map(i=>{
      const n=g*3+i,active=(g?d.b:d.a)===i;
      return btn(art('food'+n)+'<span>'+PICNIC_FOODS[n]+'</span>'+(active?glyph('check',22):''),'foodItem:'+n,'soft ingredient '+(active?'picked':''),disable(mode));
    }).join('')}</div>`).join('')}
    </div>
    <div class="kitchenFoot soft">
      <div class="chefFinish">${art(dish<0?'picnic':'treat'+dish)}<div><h3>${info}</h3>
      <p>${mode?'金色区域停下得三星，蓝色区域得两星。':'食材由营地提供。点右边的配方也能选好材料。'}</p></div></div>
      ${mode?`<div class="heatTiming"><div id="cookTracker"><i id="cookNeedle"></i></div>${btn('完成！','cookStop','btn gold big')}</div>`:
        `<div class="between">${slowSwitch()}${btn('开始制作','cookStart','btn gold big',disable(dish<0))}</div>`}
    </div>
    </div><aside class="recipes"><div class="between"><h2>九味小食</h2><b>${glyph('star',22,'filled')} ${total(S.camp.treats)} / 27</b></div>
      <div class="dishGrid">${PICNIC_TREATS.map((v,i)=>btn(art('treat'+i)+'<b>'+v+'</b>'+stars(S.camp.treats[i])+(target===i?'<i>最爱</i>':''),'dishCard:'+i,'soft dishCard '+(i===dish?'picked':''),disable(mode))).join('')}</div>
      <p>制作和重试都不消耗物品。自动停下也有一星，完成最爱点心就能增加默契。</p></aside>`,{cls:'wide meadowKitchen',side:mode?'空格完成　·　离开将取消本次制作':'点心收录　'+S.camp.treats.filter(Boolean).length+' / 9'});
};
function finishDish(d){
  const i=dishOf(d),id=d.id;
  if(!d.heating||i<0)return;
  cancelAnimationFrame(heatRaf);
  const diff=Math.abs(d.pos-.5),rank=diff<=.13?3:diff<=.3?2:1;
  d.heating=false;
  const record=S.camp.treats[i];
  S.camp.treats[i]=Math.max(record,rank);
  const favorite=i===snackOf(id),extra=favorite?campPoint(id,2):null;
  countStat('kitchen');saveData();
  const prev=stack.at(-2);
  if(prev?.name==='camp'){
    prev.data.justMade=i;
    prev.data.note=favorite?'这就是我最喜欢的味道！':'明天能试试'+morningSnack(id)+'吗？';
  }
  refresh();Music.fx('level');
  const message=favorite?'太好吃了！这就是我想吃的。':'这个味道很新鲜！我还想吃'+morningSnack(id)+'。';
  popup(PICNIC_TREATS[i],`<div class="dishMoment">${petIcon(id)}${art('treat'+i)}</div>
    <div class="center">${stars(rank)} ${rank>record?tag('新纪录','warm'):''}</div>
    <p>${campName(id)}　「${message}」</p>
    <div class="tip">${extra?'获得 '+extra+'　·　默契 '+campLv(id)+' / 3':'历史最佳　'+S.camp.treats[i]+' 星'}</div>
    <div class="buttons">${btn('再做一份','dismiss','btn muted')}${btn('返回草地','backToLawn','btn gold')}</div>`,'',()=>{
      if(extra&&isCaptain(id))queueMicrotask(()=>{if(current()?.name==='kitchen'&&!isModal())heartLetter(id,extra)});
    });
  d.prize=extra&&isCaptain(id)?extra:'';
}
Object.assign(ACT,{
  foodItem:n=>{
    const d=current().data;if(d.heating)return;
    d[n<3?'a':'b']=n%3;refresh();
  },
  dishCard:i=>{
    const d=current().data;if(d.heating)return;
    d.a=Math.floor(i/3);d.b=i%3;refresh();
  },
  cookStart:()=>{
    const d=current().data;if(d.heating||dishOf(d)<0)return;
    d.heating=true;refresh();
  },
  cookStop:()=>{if(current()?.name==='kitchen')finishDish(current().data)},
  backToLawn:()=>{
    const d=current().data;dismiss();previous();
    if(d.prize)heartLetter(d.id,d.prize);
  },
  campSlow:()=>{
    S.camp.slow=!S.camp.slow;saveData();
    if(isModal())ACT.tossSetup();else refresh();
  }
});

const captainOpener=()=>btn(art('heartCrown')+(S.camp.captain>=0?'队长 · '+ELEM[SPECIES[S.camp.captain].e][0]:'队长技'),'captainBook','btn small gold leadButton');
function formationRibbon(id,i){
  const lead=S.camp.captain;
  if(lead<0)return '';
  if(id===lead)return art('heartCrown','formationCrown','队长');
  const eligible=sameBanner({slot:S.team.indexOf(lead),e:SPECIES[lead].e},{slot:i,e:SPECIES[id].e});
  return eligible?'<span class="formationBenefit" title="队长技覆盖">'+glyph('heart',20,'filled')+'</span>':'';
}
function captainBook(active){
  const line=party();
  const chosen=line.find(u=>u.id===active)||line.find(u=>u.id===S.camp.captain)||line.find(u=>isCaptain(u.id))||line[0];
  const id=chosen.id,ability=CAPTAIN_GIFTS[chosen.e],plan=pickCaptain(line,id),ready=isCaptain(id);
  const currentLead=S.camp.captain;
  popup('伙伴队长',`<div class="orderChoices">${line.map(u=>btn(art(unitPic(u))+`<span>${attribute(u.e,'mini')}${campName(u.id)}</span><small>${currentLead===u.id?'现任队长':isCaptain(u.id)?'可以任命':'默契　'+campLv(u.id)+' / 3'}</small>`,'captainBook:'+u.id,'soft '+(u.id===id?'selected':''))).join('')}</div>
    <div class="leaderPreview soft"><div class="badgeGrid">${range(9).map(i=>{
      const u=line.find(v=>v.key===i);
      return `<div class="${plan.targets.includes(i)?'receiving':''}">${u?art(unitPic(u)):''}${i===chosen.key?art('heartCrown','chipCrown'):''}</div>`;
    }).join('')}</div>
    <div class="grow"><h3>${attribute(chosen.e)} ${ability[0]}　${tag('覆盖 '+plan.targets.length+' 位','warm')}</h3>
    <p>队长第一次成功出招后，自己及同一行、同一列或同属性的上阵伙伴${ability[1]}。每场一次。</p>
    <p>${ready?'换位可改变受益名单。队长下阵会取消任命。':'在风铃野餐集齐这位伙伴的三颗心，即可任命。'}</p></div></div>
    <div class="tip">主线、野外、竞技、传说、奇遇、试炼塔、迷宫、巨兽和星门生效。契灵独立行动。</div>
    <div class="buttons">${currentLead>=0?btn('解除任命','makeCaptain:-1','btn muted'):''}
    ${btn('去野餐','inviteLead:'+id,'btn')}
    ${btn(currentLead===id?'正在带队':'任命队长','makeCaptain:'+id,'btn gold',disable(!ready||currentLead===id))}</div>`,'wider leaderBox');
}
Object.assign(ACT,{
  captainBook,
  makeCaptain:id=>{
    if(id!==-1&&safeCaptain(id,S.team)!==id)return;
    dismiss();S.camp.captain=id;commit(id<0?'已解除队长任命':campName(id)+' 将带领队伍！',true,'heartCrown');
  },
  inviteLead:id=>{
    dismiss();
    if(current().name==='camp')ACT.campPick(id);
    else ACT.picnic(id);
  }
});
function showCaptain(f,banner){
  const n=el('captainCue');if(!n)return;
  const info=CAPTAIN_GIFTS[banner.e];
  n.innerHTML=art('heartCrown')+'<b>队长技 · '+info[0]+'</b><span>'+banner.targets.length+' 位伙伴</span>';
  n.hidden=false;
  if(!f.seeking)Music.fx('guard');
}

;
'use strict';
// This minigame uses a 1000 x 560 design field. The player times the catch
// as the ball drops. The return arc starts at its actual contact position.
const TOSS_STEPS=[
  [1.43,171,312],[1.18,126,330],[1.51,198,310],
  [1.04,95,335],[1.3,153,307],[1.11,158,339]
];
let ballGame=null;
function tossSetup(){
  const id=current().data.id;
  popup('追风球',`<div class="tossOffer">${petIcon(id)}${art('playBall')}</div>
    <p>等球落进金色圆环，按空格或点草地接球。每球一次机会。接住 3 球就能增加默契。</p>
    <div class="between"><b>${campName(id)}　最佳 ${S.camp.best[id]} / 6</b>${slowSwitch()}</div>
    <div class="buttons">${btn('稍后再玩','dismiss','btn muted')}${btn('开始发球','beginToss','btn gold big')}</div>`);
}
function arcPoint(from,to,rise,time){
  const x=from.x+(to.x-from.x)*time;
  const y=from.y+(to.y-from.y)*time-4*rise*time*(1-time);
  return {x,y};
}
function startTossPitch(g){
  const [speed,height,y]=TOSS_STEPS[g.index];
  g.origin={x:207,y:323};g.target={x:752,y};g.rise=height;
  g.duration=speed*(g.assisted?1.6:1);
  g.phase='waiting';g.timer=0;g.catchable=false;
  g.ui.ring.style.top=(y/5.6)+'%';g.ui.ring.style.left=g.target.x/10+'%';
  g.ui.ring.className='catchRing'+(g.assisted?' bigRing':'');
  g.ui.track.setAttribute('d',`M 207 323 Q 479.5 ${(323+y)*.5-height*2} 752 ${y}`);
  g.ui.ball.hidden=false;g.ui.track.style.opacity='1';
  for(const [i,n] of $$('.pitchSpot').entries())n.classList.toggle('current',i===g.index);
  g.ui.cue.textContent=(g.index+1)+' / 6　准备接球';
  g.ui.pet.style.translate='';tossPose(g,0);moveTossBall(g,g.origin);
}
function tossPose(g,i){
  if(g.pose===i)return;
  g.pose=i;g.ui.pet.src=pathOf(campImage(g.id,i));
}
function moveTossBall(g,p){
  g.point=p;
  const {ball,shade}=g.ui,air=clamp((416-p.y)/320,0,1);
  ball.style.left=p.x/10+'%';ball.style.top=p.y/5.6+'%';
  if(!S.settings.reduced)ball.style.transform='rotate('+(p.x-200)*1.75+'deg)';
  shade.style.left=p.x/10+'%';shade.style.opacity=String(1-air*.78);
  shade.style.scale=String(1-air*.53);
}
function showCatch(g,success){
  g.phase=success?'return':'miss';g.timer=0;g.catchable=false;
  g.start={...g.point};
  g.ui.track.style.opacity='.16';g.ui.ring.className='catchRing '+(success?'strike':'failed');
  const n=$$('.pitchSpot')[g.index];
  n.className='pitchSpot '+(success?'perfect':'missed');
  n.innerHTML=glyph(success?'check':'close',24);
  if(success){
    g.jump={x:g.point.x-g.target.x,y:Math.min(0,g.point.y-346)};
    g.count++;g.ui.cue.textContent='接住啦！　'+g.count+' / 6';Music.fx('post'+Math.min(4,g.count-1));
    tossPose(g,2);
  }else{
    g.ui.cue.textContent=g.point.x<g.target.x?'早了一点':'晚了一点';
    Music.fx('close');tossPose(g,0);
  }
}
function tossHit(){
  const g=ballGame;
  if(!g||g.paused||isModal()||g.phase!=='fly'||document.hidden)return;
  showCatch(g,g.catchable);
}
function finishToss(g){
  if(g!==ballGame||g.phase==='done')return;
  g.phase='done';g.catchable=false;cancelAnimationFrame(g.raf);
  const best=S.camp.best[g.id]=Math.max(g.count,S.camp.best[g.id]);
  const gift=g.count>=3?campPoint(g.id,4):null;
  countStat('catchBall',g.count);saveData();
  const r=stack.at(-2);if(r?.name==='camp')r.data.note=g.count>=3?'接得好！还要再玩一次吗？':'咱们试试慢速辅助吧。';
  previous();
  if(g.count>=3)Music.fx('win');else Music.fx('bell');
  popup(g.count===6?'全 部 接 住':g.count>=3?'配合默契':'再试一次',`<div class="tossOffer">${petIcon(g.id)}${art('playBall')}</div>
    <h3>接住 ${g.count} / 6　·　最佳 ${best} / 6</h3>
    <p>${gift?'获得 '+gift+'　·　默契 '+campLv(g.id)+' / 3':g.count<3?'等球进入金圈，提示变成「现在接球」再点按。':'你们已经学会了追风球。'}</p>
    <div class="buttons">${btn('回到草地','dismiss','btn muted')}${btn('再玩一局','tossAgain','btn gold')}</div>`,'',()=>{
      if(gift&&isCaptain(g.id))queueMicrotask(()=>{if(current()?.name==='camp'&&!isModal())heartLetter(g.id,gift)});
    });
}
function tossLoop(now){
  const g=ballGame;if(!g||g.phase==='done')return;
  const dt=g.at?clamp((now-g.at)/1000,0,.05):0;g.at=now;
  if(!g.paused&&!document.hidden&&!isModal()){
    g.timer+=dt;
    if(g.phase==='waiting'&&g.timer>=(g.index?.46:.84)){
      g.timer=0;g.phase='fly';g.ui.cue.textContent='等球入圈';Music.fx('tap');tossPose(g,1);
    }else if(g.phase==='fly'){
      const t=g.timer/g.duration;
      const p=arcPoint(g.origin,g.target,g.rise,t);moveTossBall(g,p);
      const d=Math.hypot(p.x-g.target.x,p.y-g.target.y);
      const can=d<=(g.assisted?125:92);
      if(g.catchable!==can){
        g.catchable=can;g.ui.ring.classList.toggle('lit',can);
        g.ui.cue.textContent=can?'现在接球！':'等球入圈';
      }
      if(p.y>=412||t>1&&d>(g.assisted?125:92))showCatch(g,false);
    }else if(g.phase==='return'||g.phase==='miss'){
      const returned=g.phase==='return',t=clamp(g.timer/(returned?.73:.64),0,1);
      if(returned){
        moveTossBall(g,arcPoint(g.start,g.origin,131,t));
        if(!S.settings.reduced){
          const u=Math.min(t/.68,1),reach=1-u;
          g.ui.pet.style.translate='calc(-50% + '+(g.jump.x*view.w/1000*reach)+'px) '+((g.jump.y*reach-140*u*(1-u))*view.h/560)+'px';
        }
        if(t>.42)tossPose(g,0);
      }else{
        const p=arcPoint(g.start,{x:Math.min(965,g.start.x+120),y:412},24,t);
        moveTossBall(g,p);
      }
      if(t===1){
        g.index++;
        if(g.index===6)return finishToss(g);
        startTossPitch(g);
      }
    }
  }
  if(ballGame===g)g.raf=requestAnimationFrame(tossLoop);
}
function tossPause(){
  const g=ballGame;if(!g||g.paused||g.phase==='done')return;
  g.paused=true;
  popup('追风球暂停',`<p>已经接住 ${g.count} 球。中途离开不会记录本局成绩。</p>
    <div class="buttons">${btn('退出本局','tossExit','btn muted')}${btn('继续接球','dismiss','btn gold')}</div>`,'',()=>{g.paused=false;g.at=0});
}
Pages.toss=d=>{
  const g=ballGame={id:d.id,count:0,at:0,raf:0,paused:false,phase:'init',index:0,pose:0,assisted:S.camp.slow||S.settings.reduced};
  current().after=()=>{
    g.ui={pet:el('fetchPet'),ball:el('fetchBall'),ring:el('catchRing'),cue:el('catchCue'),track:el('throwPath'),shade:el('groundBall')};
    startTossPitch(g);g.raf=requestAnimationFrame(tossLoop);
  };
  onPageLeave=()=>{cancelAnimationFrame(g.raf);if(ballGame===g)ballGame=null};
  return `<section class="campScene ballScene">
    <div class="campTop">${art('playBall')}<h1>追风球</h1>
      <div class="pitchScore">${range(6).map(i=>'<span class="pitchSpot">'+(i+1)+'</span>').join('')}</div>
      <span class="spacer"></span><b>${g.assisted?'慢速辅助　·　':''}接住 3 球增加默契</b>
      ${roundBtn('pause','tossPause','暂停 [Esc]','dark')}
    </div>
    <button type="button" data-do="tossHit" class="ballField" aria-label="接球">
      <svg viewBox="0 0 1000 560" preserveAspectRatio="none" class="arcPath"><path id="throwPath"></path></svg>
      <i class="chaseShadow"></i><i class="catchShadow"></i>
      ${art(lookKey(),'ballHero')}<img src="${pathOf(campImage(d.id))}" id="fetchPet" alt="${campName(d.id)}">
      <i id="groundBall"></i><i id="catchRing" class="catchRing"></i>
      <img src="${pathOf('playBall')}" id="fetchBall" alt="">
      <span id="catchCue"></span><span class="catchNote">球进金圈时，点草地或按空格　·　每球一次机会</span>
    </button></section>`;
};
Object.assign(ACT,{tossSetup,tossHit,tossPause,
  beginToss:()=>openPage('toss',{id:current().data.id}),
  tossAgain:()=>{dismiss();tossSetup()},
  tossExit:()=>{dismiss();previous()}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&ballGame)tossPause()});

;
'use strict';
// This canvas is the in-game stage, including its own backgrounds, actors,
// lighting, stamps and inscriptions. The saved PNG is a render of that stage.
const shotTextures=new Map();
function loadLensImage(key){
  if(!shotTextures.has(key)){
    const im=new Image();im.src=pathOf(key);
    shotTextures.set(key,im.decode().then(()=>im));
    if(shotTextures.size>72)shotTextures.delete(shotTextures.keys().next().value);
  }
  return shotTextures.get(key);
}
function activePhotoKeys(shot){
  const bg=sceneArt(shot.area,shot);
  return [bg,...shot.cast.map(shotKey),...(shot.frame===1?['stamp'+shot.area]:[]),...(shot.frame===4?['heartCrown']:[])];
}
function subjectRect(p,im){
  const max=Math.max(im.naturalWidth,im.naturalHeight);
  const w=im.naturalWidth*p.len/max,h=im.naturalHeight*p.len/max;
  return {x:p.x-w/2,y:p.y-h,w,h};
}
function photoStar(c,x,y,r,color){
  c.save();c.translate(x,y);c.fillStyle=color;c.beginPath();
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4,d=i%2?r*.31:r;
    c.lineTo(Math.cos(a)*d,Math.sin(a)*d*1.15);
  }
  c.closePath();c.fill();c.restore();
}
function paintShotBorder(c,shot,get){
  const {area:a,night,frame,line,sign}=shot;
  if(frame===3)return;
  const label=AREAS[a].name+(night?'  ·  星夜':'  ·  白昼');
  const writing=(str,x,y,size,max,fill,align='left',family='Microsoft YaHei UI')=>{
    c.font='800 '+size+'px "'+family+'", "PingFang SC", "Microsoft YaHei", sans-serif';
    c.textBaseline='middle';c.textAlign=align;c.fillStyle=fill;c.fillText(str,x,y,max);
  };
  const edge=(inset,border,tint)=>{
    c.strokeStyle=tint;c.lineWidth=border;c.strokeRect(inset,inset,LENS_W-inset*2,LENS_H-inset*2);
  };
  c.save();
  if(frame===1){
    edge(0,47,'#fff8de');
    c.strokeStyle='#c7904a';c.lineWidth=3;c.strokeRect(23,23,1554,854);
    c.setLineDash([20,45]);c.lineWidth=12;c.strokeStyle='#ca5946';
    c.strokeRect(12,12,1576,876);c.lineDashOffset=32;c.strokeStyle='#346691';c.strokeRect(12,12,1576,876);c.setLineDash([]);
    c.fillStyle='#fff6dc';c.fillRect(23,786,1554,91);
    c.fillStyle='#c9954a';c.fillRect(23,783,1554,4);
    const stamp=get('stamp'+a);
    c.save();c.translate(1467,133);c.rotate(.197);
    c.shadowColor='#48231996';c.shadowBlur=8;c.shadowOffsetY=5;c.drawImage(stamp,-84,-88,168,176);c.restore();
    c.save();c.translate(1343,175);c.rotate(-.22);c.globalAlpha=.8;
    for(const r of [51,58]){
      c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.strokeStyle='#5a361f';c.lineWidth=3;c.stroke();
    }
    photoStar(c,0,-17,14,'#583927');writing('云海邮局',0,17,20,95,'#54381d','center');
    for(let i=0;i<3;i++){const y=i*14-15;c.beginPath();c.moveTo(56,y);c.bezierCurveTo(94,y-22,113,y+21,157,y);c.stroke()}
    c.restore();
    writing(label,57,834,29,243,'#945322');
    writing(line||'一张从浮岛寄来的照片',348,835,34,sign?882:1170,'#29496e','left','KaiTi');
    if(sign)writing('—— '+sign,1532,833,30,275,'#815331','right');
  }else if(frame===2){
    c.fillStyle='#0d182b';c.fillRect(0,0,1600,43);c.fillRect(0,801,1600,99);
    for(let i=0;i<40;i++){
      c.fillStyle='#eee7d3';c.beginPath();c.roundRect(i*40+8,10,23,22,4);c.roundRect(i*40+8,869,23,21,4);c.fill();
    }
    writing('◆   '+label,48,835,25,285,'#efbd6d');
    writing(line||'星铃奇旅',366,833,32,838,'#fff3ce','left');
    writing(sign||'STAR BELL    /    '+String(a+1).padStart(2,'0'),1558,835,25,302,'#f8d186','right');
  }else{
    const dark=frame===4?'#632338':'#0d3458',gold=frame===4?'#ffe366':'#ffdf8d';
    const bg=c.createLinearGradient(0,693,0,882);
    bg.addColorStop(0,'#081b4400');bg.addColorStop(1,'#0a1d46eb');
    c.fillStyle=bg;c.fillRect(0,690,1600,210);
    edge(0,32,dark);edge(15,4,gold);edge(24,1.9,'#fff4b1db');
    for(const [x,y,dx,dy] of [[0,0,1,1],[1600,0,-1,1],[1600,900,-1,-1],[0,900,1,-1]]){
      c.save();c.translate(x,y);c.scale(dx,dy);
      c.beginPath();c.moveTo(12,114);c.quadraticCurveTo(28,52,45,45);c.quadraticCurveTo(52,28,114,12);c.lineTo(12,12);c.closePath();
      c.fillStyle=dark;c.fill();c.lineWidth=3;c.strokeStyle=gold;c.stroke();
      photoStar(c,28,28,14,gold);photoStar(c,91,24,7,gold);photoStar(c,24,91,7,gold);
      if(frame===4){
        for(let j=0;j<10;j++){
          const px=57+Math.abs(Math.sin(j*11.3))*304,py=43+Math.abs(Math.cos(j*7.9))*141;
          photoStar(c,px,py,j%3===0?12:5,j%2?gold:'#fff');
        }
      }
      c.restore();
    }
    c.save();c.translate(63,54);
    c.fillStyle=dark+'da';c.beginPath();c.roundRect(0,0,294,68,37);c.fill();c.lineWidth=2;c.strokeStyle=gold;c.stroke();
    photoStar(c,33,34,12,gold);writing(label,164,36,27,212,'#fffadc','center');c.restore();
    if(frame===4){
      c.drawImage(get('heartCrown'),729,18,142,116);
      photoStar(c,690,69,13,gold);photoStar(c,910,69,13,gold);
    }
    c.shadowColor='#091132';c.shadowBlur=8;c.shadowOffsetY=2;
    if(line)writing(line,800,sign?788:815,42,1248,'#fff8d9','center');
    if(sign)writing('✧　'+sign+'　✧',800,840,27,520,gold,'center');
  }
  c.restore();
}
function drawPrint(canvas,shot,images){
  const c=canvas.getContext('2d',{alpha:false});
  c.save();c.scale(canvas.width/LENS_W,canvas.height/LENS_H);
  const get=k=>images.get(k);
  const bg=get(sceneArt(shot.area,shot));
  const scale=Math.max(LENS_W/bg.naturalWidth,LENS_H/bg.naturalHeight);
  const w=bg.naturalWidth*scale,h=bg.naturalHeight*scale;
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  c.drawImage(bg,(LENS_W-w)*.5,(LENS_H-h)*.5,w,h);
  const rects=[];
  for(const p of shot.cast){
    const im=get(shotKey(p)),b=subjectRect(p,im);
    c.save();c.translate(p.x,p.y);c.scale(Math.min(b.w*1.26,p.len),p.len*.145);
    const gradient=c.createRadialGradient(0,0,0,0,0,.5);
    gradient.addColorStop(0,'#1c172795');gradient.addColorStop(.5,'#1a17306a');gradient.addColorStop(1,'#17122c00');
    c.fillStyle=gradient;c.fillRect(-.5,-.5,1,1);c.restore();
    c.save();
    c.translate(p.x,p.y);
    c.shadowColor=shot.night?'#65e4ffcc':'#442d244d';c.shadowBlur=shot.night?11:4;c.shadowOffsetY=3;
    c.scale(p.flip?-1:1,1);c.drawImage(im,-b.w/2,-b.h,b.w,b.h);c.restore();
    rects.push(b);
  }
  paintShotBorder(c,shot,get);c.restore();
  return rects;
}
async function renderPrint(canvas,shot,done){
  const token=canvas.renderNumber=(canvas.renderNumber||0)+1,keys=activePhotoKeys(shot);
  try{
    const images=await Promise.all(keys.map(loadLensImage));
    if(canvas.renderNumber!==token||!canvas.isConnected)return;
    const table=new Map(keys.map((k,i)=>[k,images[i]]));
    const rects=drawPrint(canvas,shot,table);
    canvas.dataset.ready='1';
    done?.(rects,table);
  }catch(err){
    if(canvas.isConnected){canvas.dataset.ready='0';toast('布景未载入，请返回重进。')}
  }
}
function downloadPortrait(){
  const canvas=el('photoLarge');
  if(!canvas||canvas.dataset.ready!=='1')return toast('稍等，画面还在准备。');
  const unavailable=()=>popup('保存无界面画面',`<p>浏览器限制了当前文件读取本地图片。点「隐藏工具」后，可以右键画面选择保存图片，或截屏保存。使用单文件版可以直接下载 PNG。</p>
    <div class="buttons">${btn('知道了','dismiss','btn gold')}</div>`);
  try{
    canvas.toBlob(blob=>{
      if(!blob)return unavailable();
      const a=document.createElement('a'),url=URL.createObjectURL(blob);
      a.href=url;a.download='星铃奇旅-合影-'+Date.now()+'.png';
      document.body.append(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),30000);
    },'image/png');
  }catch(e){unavailable()}
}

;
'use strict';
const studioEntry=()=>btn(art('camera')+' 照相馆','page:studio','btn small gold','title="旅行照相馆  [O]"');
const photoMode=shot=>(shot.night?'星夜':'白昼')+' · '+AREAS[shot.area].name;
function resetStudio(d,shot,sel=0,slot=-1){
  d.shot=shotCopy(shot);d.sel=sel;d.slot=slot;
  d.history=[];d.future=[];
  d.saved=JSON.stringify(d.shot);
}
function shotModified(d){return JSON.stringify(d.shot)!==d.saved}
function editShot(d,fn){
  const before={shot:shotCopy(d.shot),sel:d.sel};
  fn(d.shot.cast[d.sel],d.shot);
  if(JSON.stringify(before.shot)===JSON.stringify(d.shot))return;
  saveUndoPoint(d,before);refresh();
}
function saveUndoPoint(d,before){
  d.history.push(before);if(d.history.length>25)d.history.shift();d.future=[];
}
function rewindPortrait(undo){
  const d=current().data,a=undo?d.history:d.future,b=undo?d.future:d.history;
  const p=a.pop();if(!p)return;
  b.push({shot:d.shot,sel:d.sel});d.shot=p.shot;d.sel=p.sel;refresh();
}
function editingFrame(d){
  const shot=d.shot,actor=shot.cast[d.sel];
  const active=shotReady(shot),done=shotClaimed(shot),p=actor.kind==='pet',canPose=p||actor.kind==='gate';
  const parts=range(8).map(i=>{
    const u=shot.cast[i];
    return btn(u?art(shotKey(u)):glyph('plus',26),u?'photoSelect:'+i:'photoCast','castTile '+(i===d.sel?'selected':!u?'vacant':''),'aria-label="'+(u?shotName(u):'加入合影')+'"');
  }).join('');
  let variant='';
  if(p){
    const hasSuit=S.cup.owned.includes(actor.id);
    variant=btn('形态 '+(actor.form+1)+' / '+(S.pets[actor.id].t+1),'photoNudge:form','btn small muted',disable(!S.pets[actor.id].t));
    if(hasSuit)variant+=btn(actor.suit?'礼装':'原装','photoNudge:suit','btn small gold');
  }
  if(actor.kind==='self'){
    variant=btn('换装','photoNudge:look','btn small muted');
    if(rideOpen(0))variant+=btn('坐骑','photoNudge:ride','btn small gold');
  }
  if(actor.kind==='host')variant=tag(NPC[PHOTO_HOSTS[actor.id]][1],'warm');
  if(actor.kind==='gate')variant=tag('星门契灵','warm');
  const poses=canPose?SHOT_POSES.map((label,i)=>btn(label,'photoPose:'+i,actor.pose===i?'chosen':'')).join(''):'<span>可拖动角色，也可用方向键调整位置</span>';
  return `<div class="shotOrder soft">
    ${art('stamp'+shot.area)}<div><div class="between"><b>${shotTask(shot)[0]}</b>${tag(done?'已盖章':active?'可交付':'委托中',done||active?'good':'warm')}</div>
    <p>${shotTask(shot)[1]}</p></div></div>
    <div class="between castHeader"><b>合影成员　${shot.cast.length} / 8</b>${btn('整队入镜','photoGroup','btn small muted')}</div>
    <div class="castBar">${parts}</div>
    <div class="subjectTools soft">
      <div class="subjectHeader"><strong>${shotName(actor)}</strong>${variant}</div>
      <div class="poseRow">${poses}</div>
      <div class="adjustRow">${roundBtn('minus','photoNudge:smaller','缩小 [-]','dark')}
        <span>${Math.round(actor.len/3.6)}%</span>${roundBtn('plus','photoNudge:bigger','放大 [+]','dark')}
        ${btn(glyph('swap',20)+' 转身','photoNudge:flip','btn small muted')}
        ${btn('移到前面','photoNudge:front','btn small muted',disable(d.sel===shot.cast.length-1))}</div>
      <div class="between">${btn('摆好队形','photoNudge:lineup','btn small muted')}
        ${btn('替换','photoSwap','btn small muted')}
        ${btn('离镜','photoNudge:leave','btn small muted',disable(shot.cast.length===1))}</div>
    </div>
    <div class="studioSave">
      ${btn(glyph('eye',24)+' 预览','photoInspect','btn')}
      ${btn(art('camera')+(active&&!done?' 拍照交付':' 拍照留念'),'photoCapture','btn big gold glint')}</div>`;
}
Pages.studio=d=>{
  if(!d.shot)resetStudio(d,makePortrait());
  const shot=d.shot;
  current().after=()=>setupLens(d);
  return `<section class="studioScene">
    <header class="campTop">${roundBtn('back','photoExit','返回','dark')}${art('camera')}<h1>旅行照相馆</h1>
      <small id="editStatus">${d.slot<0?'新合影':'相册 · 第 '+(d.slot+1)+' 页'}${shotModified(d)?'　编辑中':''}</small><span class="spacer"></span>
      ${d.slot<0?'':btn(glyph('plus',20)+' 新合影','photoFresh','btn muted')}
      ${btn(art('stamp'+shot.area)+' 委托　'+shotWins()+' / 12','photoRequests','btn muted')}
      ${btn(art('guestbook')+' 相册　'+shotCount()+' / 12','photoBook','btn gold')}
      ${roundBtn('help','photoHelp','拍照说明','dark')}
      ${roundBtn('close','photoExit:all','关闭','cross')}
    </header>
    <div class="studioInner">
      <div class="photoBoard">
        <div class="finderInfo"><b>${glyph('pin',21)} ${photoMode(shot)}</b>
          <span>选择或拖动角色　·　虚线框不会出现在照片里</span>
          ${btn(glyph('undo',20)+' 撤销','photoUndo','btn small muted',disable(!d.history.length))}
          ${btn('重做','photoRedo','btn small muted',disable(!d.future.length))}
        </div>
        <div class="viewFinder">
          <canvas width="1440" height="810" id="printArea" aria-label="合影布景，可在画面内拖动角色"></canvas>
          <div id="photoFocus" hidden><i></i><i></i><i></i><i></i></div>
        </div>
        <div class="studioLine">
          ${btn(art('prints')+' 换场景','photoPlaces','btn muted')}
          ${btn(shot.night?'切换白昼':'切换星夜','photoTime','btn')}
          ${btn('相框 · '+SHOT_FRAMES[shot.frame],'photoMat','btn muted')}
          ${btn(glyph('edit',21)+' 题字','photoWrite','btn muted',disable(shot.frame===3))}
        </div>
      </div>
      <aside class="studioTools" id="castTools">${editingFrame(d)}</aside>
    </div>
  </section>`;
};
function setupLens(d){
  const cv=el('printArea'),focus=el('photoFocus');
  let hit,assets,drag=null,raf=0;
  function updateFocus(){
    const b=hit?.[d.sel];
    if(!b){focus.hidden=true;return}
    focus.hidden=false;
    focus.style.cssText=`left:${b.x/16}%;top:${b.y/9}%;width:${b.w/16}%;height:${b.h/9}%`;
  }
  function redraw(){
    raf=0;if(!cv.isConnected||!assets)return;
    hit=drawPrint(cv,d.shot,assets);updateFocus();
  }
  renderPrint(cv,d.shot,(rects,images)=>{hit=rects;assets=images;updateFocus()});
  function relative(e){
    const b=cv.getBoundingClientRect();
    const u=(e.clientX-b.left)/b.width,v=(e.clientY-b.top)/b.height;
    return view.turn?{x:v*LENS_W,y:(1-u)*LENS_H}:{x:u*LENS_W,y:v*LENS_H};
  }
  cv.onpointerdown=e=>{
    if(e.button!==0||drag||isModal()||!hit)return;
    const m=relative(e);
    const idx=hit.findLastIndex(b=>m.x>=b.x-4&&m.y>=b.y-4&&m.x<=b.x+b.w+4&&m.y<=b.y+b.h+4);
    if(idx<0){focus.hidden=true;return}
    if(e.pointerType==='mouse')e.preventDefault();
    cv.setPointerCapture(e.pointerId);
    const u=d.shot.cast[idx];d.sel=idx;
    drag={pid:e.pointerId,dx:m.x-u.x,dy:m.y-u.y,u,before:{shot:shotCopy(d.shot),sel:idx}};
    el('castTools').innerHTML=editingFrame(d);updateFocus();
  };
  cv.onpointermove=e=>{
    if(!drag||drag.pid!==e.pointerId)return;
    const m=relative(e);drag.u.x=m.x-drag.dx;drag.u.y=m.y-drag.dy;
    fitSubject(drag.u);
    if(!raf)raf=requestAnimationFrame(redraw);
  };
  const finish=e=>{
    if(!drag||e.pointerId!==drag.pid)return;
    const old=drag;drag=null;
    if(e.type==='pointercancel'){d.shot=old.before.shot;redraw();return}
    if(JSON.stringify(old.before.shot)===JSON.stringify(d.shot))return;
    // Keep the touch target alive until the gesture has completely ended.
    saveUndoPoint(d,old.before);
    $('[data-do="photoUndo"]').disabled=false;
    $('[data-do="photoRedo"]').disabled=true;
    el('editStatus').textContent=(d.slot<0?'新合影':'相册 · 第 '+(d.slot+1)+' 页')+(shotModified(d)?'　编辑中':'');
    redraw();
  };
  cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=finish;
  // A flick can suppress the following browser click. A tap immediately
  // after a drag still counts, but multi-touch and sliding off a button don't.
  const panel=cv.closest('.studioInner');
  let lifted=-Infinity,tap;
  cv.addEventListener('touchend',()=>{lifted=performance.now()},{passive:true});
  panel.addEventListener('touchstart',e=>{
    const b=e.target.closest('button');
    tap=null;
    if(e.touches.length===1&&b&&!b.disabled&&performance.now()-lifted<750){
      const q=e.touches[0];tap={b,x:q.clientX,y:q.clientY};
    }
  },{passive:true});
  panel.addEventListener('touchend',e=>{
    if(!tap||e.touches.length||!e.cancelable)return;
    const {b,x,y}=tap,q=e.changedTouches[0];tap=null;
    if(!b.isConnected||Math.hypot(q.clientX-x,q.clientY-y)>10)return;
    if(!b.contains(document.elementFromPoint(q.clientX,q.clientY)))return;
    e.preventDefault();b.click();
  },{passive:false});
  onPageLeave=()=>{if(raf)cancelAnimationFrame(raf)};
}
function photoCast(mode='add',tab=0){
  const d=current().data,shot=d.shot;
  if(mode==='add'&&shot.cast.length>=8)return toast('合影已经满员。选中一位后点「替换」。');
  const petIds=petList();
  const group=[['伙伴',petIds.map(i=>photoActor('pet',i))],['驭灵师与岛民',[photoActor('self',0),...range(openArea()+1).map(i=>photoActor('host',i))]],['星门契灵',GATES.filter(v=>S.gate.marks[v.i]>=2).map(v=>photoActor('gate',v.i))]];
  const heads=group.map(([k],i)=>btn(k,'photoCast:'+mode+':'+i,i===tab?'active':'')).join('');
  const picks=group[tab][1].map(o=>{
    const here=inShot(o,shot.cast),hint=o.kind==='pet'?attribute(SPECIES[o.id].e,'mini'):'';
    return btn(art(shotKey(o))+'<b>'+hint+' '+shotName(o)+'</b>'+(here?'<i>已入镜</i>':''),'photoJoin:'+mode+':'+o.kind+':'+o.id,'castPick soft',disable(here));
  }).join('');
  popup(mode==='add'?'邀请入镜':'替换 · '+shotName(shot.cast[d.sel]),`<div class="tabs">${heads}</div>
    ${picks?'<div class="inviteGrid scroll">'+picks+'</div>':'<div class="blank">'+art('gateBeast4')+'在星门试炼获得契约后，就能邀请契灵入镜了。</div>'}
    <small>可邀请已经结契的伙伴、开放岛屿的居民，以及已经缔约的契灵。</small>`,'studioPopup');
}
function photoRequests(){
  const d=current().data;
  popup('云海旅拍委托',`<div class="orderBook scroll">${AREAS.map((a,i)=>{
    const unsealed=i<=openArea();
    return `<section class="isleSheet soft">${art('stamp'+i)}
      <div><h3>${a.name} ${!unsealed?tag('第 '+(i-1)+' 章通关后开放','warm'):''}</h3>
      ${[0,1].map(j=>{
        const [who,req]=SHOT_TASKS[i][j];
        const done=!!(S.photo.stamps[i]&(1<<j)),now=d.shot.area===i&&j===+d.shot.night;
        return btn(`<div><b>${j?'星夜':'白昼'}　${who}</b><small>${req}</small></div>
          ${done?tag('已盖章','good'):now?tag('当前','warm'):glyph('right')}`,'photoScene:'+i+':'+j,'orderLine',disable(!unsealed));
      }).join('')}</div></section>`;
  }).join('')}</div>
    <p>拍照存入相册，即可领取当次委托奖励。完成全部 12 项解锁「金色回响」相框。点选委托可换景。</p>`,'studioPopup orders');
  const row=$$('.isleSheet')[d.shot.area];if(row)row.scrollIntoView({block:'nearest'});
}
function photoPlaces(){
  const d=current().data;
  popup('选择布景',`<div class="sceneOptions">${AREAS.map((v,i)=>btn(
    art(sceneArt(i,d.shot))+'<span>'+v.name+'</span>'+(i>openArea()?glyph('lock',27):''),'photoScene:'+i+':'+(+d.shot.night),'soft '+(i===d.shot.area?'picked':''),disable(i>openArea()))).join('')}</div>
    <p>可使用抵达过的章节布景。切换布景不会移动场景中的驭灵师。</p>`,'studioPopup');
}
function photoWrite(){
  const q=current().data.shot;
  popup('相片题字',`<div class="writeShot"><input type="text" maxlength="46" id="printText" placeholder="写一段留念的话" value="${esc(q.line)}">
    <div class="between">${btn('使用风景寄语','photoQuote','btn small muted')}<label><input type="checkbox" id="signPic" ${q.sign?'checked':''}> 署名　${esc(S.name)}</label></div></div>
    <p>最多 23 个字。勾选署名后，游戏里的昵称也会显示在照片上。</p>
    <div class="buttons">${btn('取消','dismiss','btn muted')}${btn('确定','photoSign','btn gold')}</div>`);
  el('printText').focus();
}

function offerExposure(d){
  const i=d.slot<0?S.photo.cards.indexOf(null):d.slot;
  if(i<0||S.photo.cards[i])return photoBook('store');
  printAt(i);
}
function printAt(i){
  const d=current().data;
  if(current().name!=='studio'||!Number.isInteger(i)||i<0||i>=PHOTO_PAGES)return;
  dismiss();
  const capture=()=>{
    const old=shotWins(),shot=d.shot;
    const prize=savePortrait(i,shot);
    d.slot=i;d.saved=JSON.stringify(shot);
    refresh();Music.fx('post4');
    if(!prize){
      popup('已收入相册',`<div class="smallPrint">${art('guestbook')}<b>第 ${i+1} 页　·　${photoMode(shot)}</b></div>
        <p>${shotClaimed(shot)?'这个地点的委托已经完成。':'本页可从相册再次打开，重新布置。'}</p>
        <div class="buttons">${btn('继续布置','dismiss','btn muted')}${btn('欣赏合影','photoView:'+i,'btn gold')}</div>`);
      return;
    }
    popup('旅拍委托完成',`<div class="smallPrint">${art('stamp'+shot.area)}<div><h3>${shotTask(shot)[0]}</h3>
      <p>第 ${i+1} 页　·　${photoMode(shot)}</p>
      <b>纪念邮戳　${old+1} / 12</b></div></div>
      ${items(prize,'mini')}${old+1===12?'<b class="orange">获得纪念相框「金色回响」！</b>':''}
      <div class="buttons">${btn('继续布置','dismiss','btn muted')}${btn('欣赏合影','photoView:'+i,'btn gold')}</div>`);
  };
  if(S.photo.cards[i])ask('替换第 '+(i+1)+' 页','<p>这一页已有「'+photoMode(S.photo.cards[i])+'」合影，替换后旧照片不再保留。已得到的纪念邮戳会保留。</p>',capture,'确定替换');
  else capture();
}
function photoBook(mode='read'){
  const replace=mode==='store';
  const cells=S.photo.cards.map((s,i)=>{
    const contents=s?`<canvas width="352" height="198" id="thumb${i}"></canvas>`:glyph('plus',32);
    return btn(`<div>${contents}</div><b>${pad(i+1)}　${s?photoMode(s):'空白页'}</b>`,(replace?'photoStore:':'photoView:')+i,'thumbCard soft',disable(!s&&!replace));
  }).join('');
  popup(replace?'选择存入的页面':'我的旅行相册',`<div class="albumSheet">${cells}</div>
    <div class="between albumFoot">${replace?'选择已有相片的页面时会再次确认。':'点任意合影即可翻阅或重新布置。'}
    ${replace?btn('取消','dismiss','btn muted'):btn('另拍一张','photoFresh','btn gold')}</div>`,'albumPopup');
  S.photo.cards.forEach((s,i)=>{if(s)renderPrint(el('thumb'+i),s)});
}
Pages.picture=d=>{
  const preview=d.slot<0,card=preview?d.shot:S.photo.cards[d.slot];
  current().after=()=>renderPrint(el('photoLarge'),card);
  return `<section class="photoTheatre">
    <canvas width="1920" height="1080" id="photoLarge" data-do="photoToggle" aria-label="单击切换工具栏"></canvas>
    <div class="matteTools">
      ${roundBtn('back','back','返回照相馆','dark')}
      <span>${preview?'预览':'第 '+(d.slot+1)+' 页'}　·　${photoMode(card)}</span>
      ${!preview&&shotCount()>1?roundBtn('left','photoScroll:-1','上一张','dark')+roundBtn('right','photoScroll:1','下一张','dark'):''}
      <i class="spacer"></i>
      ${btn('隐藏工具','photoToggle','btn muted','title="点击画面重新显示"')}
      ${preview?btn('存入相册','photoConfirm','btn'):btn('重新布置','photoRedoCard','btn')}
      ${btn(glyph('save',22)+' 保存 PNG','photoDownload','btn gold')}</div>
    </section>`;
};
function photoRedirect(fn){
  const d=current().data;
  if(!shotModified(d))return fn();
  ask('保留当前布置吗？','<p>当前布置尚未存入相册，继续会放弃这些调整。</p>',fn,'放弃调整','留在这里');
}
function photoHelp(){
  popup('旅行照相馆',`<div class="lessonHelp">
    <p><b>邀请合影</b>　点「＋」邀请伙伴或岛民。选中头像后可以调动作、大小、形态、礼装和朝向，点「移到前面」让伙伴站到最前。最多 8 位。</p>
    <p><b>摆好队形</b>　用鼠标或手指拖动成员，方向键微调，按住 Shift 加大步长。按 + 或 - 调整大小。点「整队入镜」带上所有出战伙伴。</p>
    <p><b>旅行委托</b>　每个地点有白昼、星夜两份委托。按要求布置后拍照，存入相册即可盖章领取礼物。每张照片都可以重新布置。</p>
    <p><b>保存图片</b>　点「预览」或相册里的照片可欣赏全图。点画面隐藏或恢复工具栏。照片仅保存在本地，不会自动发送。</p></div>
    <div class="buttons">${btn('开始拍照','dismiss','btn gold')}</div>`,'wider');
}
function studioKeys(e){
  const page=current();
  if(!page||!['studio','picture'].includes(page.name)||e.target.matches('input,textarea'))return false;
  const k=e.key.toLowerCase(),preview=page.name==='picture',d=page.data;
  if(k==='escape'){
    if(!e.repeat){if(preview)previous();else ACT.photoExit()}
  }else if(preview){
    if(k===' '||k==='h'){if(!e.repeat)ACT.photoToggle()}
    else if(k==='arrowleft'||k==='arrowright')ACT.photoScroll(k==='arrowleft'?-1:1);
    else return false;
  }else if((e.ctrlKey||e.metaKey)&&['z','y'].includes(k))rewindPortrait(k==='z'&&!e.shiftKey);
  else if(e.altKey||e.ctrlKey||e.metaKey)return false;
  else if(k==='='||k==='+')ACT.photoNudge('bigger');
  else if(k==='-'||k==='_')ACT.photoNudge('smaller');
  else if(k==='arrowup'||k==='arrowleft'||k==='arrowdown'||k==='arrowright'){
    let dx=+(k==='arrowright')-(k==='arrowleft'),dy=+(k==='arrowdown')-(k==='arrowup');
    if(view.turn)[dx,dy]=[dy,-dx];
    editShot(d,p=>{p.x+=dx*(e.shiftKey?30:7);p.y+=dy*(e.shiftKey?30:7);fitSubject(p)});
  }else return false;
  e.preventDefault();return true;
}
Object.assign(ACT,{
  photoSelect:i=>{const d=current().data;d.sel=i;refresh()},
  photoPose:n=>editShot(current().data,p=>{p.pose=n}),
  photoUndo:()=>rewindPortrait(true),photoRedo:()=>rewindPortrait(false),
  photoGroup:()=>{
    const d=current().data;
    editShot(d,(p,q)=>{q.cast=makePortrait(true).cast;d.sel=q.cast.findIndex(a=>a.kind==='self')});
  },
  photoNudge:mode=>{
    const d=current().data;
    editShot(d,(p,q)=>{
      switch(mode){
        case 'flip':p.flip=!p.flip;break;
        case 'front':q.cast.splice(d.sel,1);q.cast.push(p);d.sel=q.cast.length-1;break;
        case 'leave':
          if(q.cast.length>1){q.cast.splice(d.sel,1);d.sel=Math.min(d.sel,q.cast.length-1)}
          break;
        case 'lineup':d.arc=!d.arc;arrangeCast(q.cast,d.arc);break;
        case 'bigger':case 'smaller':p.len+=mode==='bigger'?32:-32;fitSubject(p);break;
        case 'form':p.form=(p.form+1)%(S.pets[p.id].t+1);break;
        case 'suit':p.suit=!p.suit;break;
        case 'look':p.look=(p.look+1)%LOOKS.length;break;
        case 'ride':{
          const modes=[-1,...range(3).filter(i=>rideOpen(i))];
          p.mount=modes[(modes.indexOf(p.mount)+1)%modes.length];break;
        }
      }
    });
  },
  photoCast,photoSwap:()=>photoCast('swap'),photoHelp,photoPlaces,
  photoJoin:(mode,kind,id)=>{
    const d=current().data;dismiss();
    editShot(d,(p,q)=>{
      const list=q.cast;
      if(inShot({kind,id},list))return;
      if(mode==='swap'){
        list[d.sel]={...photoActor(kind,id,p.x,p.y,p.len),flip:p.flip};return;
      }
      if(list.length>=8)return;
      const spots=[[293,676],[1298,674],[803,541],[478,494],[1129,453],[870,737],[238,428],[1370,444]];
      const merit=([x,y])=>Math.min(...list.map(t=>Math.hypot(t.x-x,t.y-y)));
      const [x,y]=spots.sort((a,b)=>merit(b)-merit(a))[0];
      const u=photoActor(kind,id,x,y,kind==='host'||kind==='self'?391:304);
      d.sel=list.push(fitSubject(u))-1;
    });
  },
  photoRequests,photoTime:()=>ACT.photoScene(current().data.shot.area,+!current().data.shot.night),
  photoScene:(a,night)=>{
    if(a>openArea())return;
    dismiss();editShot(current().data,(p,q)=>{
      const useDefault=q.line===shotLine(q);
      q.area=a;q.night=!!night;if(useDefault)q.line=shotLine(q);
    });
  },
  photoMat:()=>editShot(current().data,(p,q)=>{q.frame=(q.frame+1)%(shotWins()===12?5:4)}),
  photoWrite,photoQuote:()=>{el('printText').value=shotLine(current().data.shot)},
  photoSign:()=>{
    const line=cleanLine(el('printText').value),sign=el('signPic').checked?S.name:'';
    dismiss();editShot(current().data,(p,q)=>{q.line=line;q.sign=sign});
  },
  photoCapture:()=>offerExposure(current().data),photoBook,photoStore:printAt,
  photoView:slot=>{if(S.photo.cards[slot])openPage('picture',{slot})},
  photoInspect:()=>openPage('picture',{slot:-1,shot:shotCopy(current().data.shot)}),
  photoDownload:downloadPortrait,
  photoToggle:()=>$('.photoTheatre').classList.toggle('clean'),
  photoConfirm:()=>{previous();offerExposure(current().data)},
  photoScroll:n=>{
    const d=current().data;if(d.slot<0||shotCount()<2)return;
    do{d.slot=(d.slot+n+PHOTO_PAGES)%PHOTO_PAGES}while(!S.photo.cards[d.slot]);
    const quiet=$('.photoTheatre').classList.contains('clean');refresh();
    if(quiet)$('.photoTheatre').classList.add('clean');
  },
  photoFresh:()=>{
    dismiss();photoRedirect(()=>{resetStudio(current().data,makePortrait());refresh()});
  },
  photoRedoCard:()=>{
    const slot=current().data.slot;previous();
    photoRedirect(()=>{resetStudio(current().data,S.photo.cards[slot],0,slot);refresh()});
  },
  photoExit:mode=>photoRedirect(()=>mode==='all'?closeAll():previous())
});

;
'use strict';
// Entries point to the same public routes as the HUD. Search text is ephemeral,
// kept on the current page and never used as markup, a route or a filename.
const FINDER_SECTIONS=['全部','玩法','精灵','契灵','合技','物品','指南'];
const ITEM_GUIDE={
  coin:['主线胜利、星级奖励、场景宝箱和公会任务都能获得金币。','挑战主线','adventure'],
  gem:['首次过关、达成成就、领取图鉴奖励。贝壳柜台也能用幻彩贝兑换星钻。','查看成就','showJobs:2'],
  fruit:['在主线战斗、任务、家园种植或星铃集市中取得。','去家园','page:home'],
  drink:['在试炼、远征、成就或集市取得。','前往试炼','page:trials'],
  orb:['开局赠送五个。完成首战成就、每日结契委托或在集市购买可以补充。','每日委托','showJobs:1'],
  egg:['可从签到、成就奖励、星钻柜台和贝壳柜台获得。','每日签到','page:daily'],
  shard:['主线、试炼之塔、成就与集市都有机会获得虹晶。','前往试炼','page:trials'],
  shell:['前往潮歌钓场钓鱼，再去集市的贝壳与麦穗柜台兑换。','前往钓场','page:fishing'],
  wheat:['在风车牧场播种，作物成熟后收获。','去家园','page:home'],
  clover:['可从野外发光的拾取点、收获、钓鱼或集市获得。','查看地图','page:map']
};
const FIND_ROUTES=[
  ['go','主线冒险','五章故事 · 关卡与扫荡','adventure','剧情 故事 启程 去冒险 公会 首领 章节 三星 战斗'],
  ['mapIcon','世界地图','旅行、探索与野外结契','page:map','场景 岛 采集 野怪 捕捉 抓精灵 野外 抓宠物'],
  ['quests','公会委托','追踪任务和星级奖励','page:quests','日常 成就 主线 奖励'],
  ['pets','精灵背包','喂养、进化与羁绊','page:pets','提升 升级 培养 变强 跟随 宠物'],
  ['dex','精灵图鉴','查找伙伴 · 预览形态','page:dex','图册 收集 捕捉 获得 结契'],
  ['formation','九宫布阵','站位、战术与预设','page:formation','阵型 阵容 战力 队长 编队 上阵 下阵 先手'],
  ['heartCrown','队长技','选择队长 · 查看加成','finderLeads','默契 知己 属性 行列 增益'],
  ['duetBook','双人合技','预约合技 · 查看曲谱','duetBook','合击 配合 连携 预设 搭档'],
  ['gateBeast0','星门契灵','第六位伙伴 · 召唤','page:gates','星门 引路人 援军 契约 共鸣 召唤师 绘卷'],
  ['focus1','星盘特训','分配星点 · 开启专精','page:study','训练 加点 潜力 速度'],
  ['rune2','刻印工坊','提升全队的刻印等级','page:runes','强化 装备 属性 提升'],
  ['p2','招式演练','练习普攻与绝技','finderStage','试招 训练 试用 体验 预览 技能 特效'],
  ['trophy','公会成就','查看目标和奖励','showJobs:2','成就奖 里程碑'],
  ['check','每日委托','达成目标，领取补给','showJobs:1','日常 任务'],
  ['shop','星铃集市','消耗品、刻印与兑换','page:shop','商店 道具 材料 购买 物品'],
  ['gift','每日签到','领取今天的礼物','page:daily','礼包 福利 补给'],
  ['bag','旅行背包','查看材料与道具','page:bag','物品 库存 收纳'],
  ['mail','岛间来信','信箱里的补给','mail','邮箱 邮件 资源 奖励'],
  ['guestbook','旅行手记','回看旅程的足迹','page:journal','故事 邮件 绘卷 日志 记录'],
  ['compass','云海足迹','个人目标 · 进度追踪','journeyGoals','收集 进度 成就 完成度 全通'],
  ['bell','星铃绘卷','回看已解锁的插画','finderArt','剧情 故事 回顾 图册 结局'],
  ['p72','观星手册','一笔连线 · 夜行精灵','starsBook','昼夜 白天 黑夜 夜晚 星夜 星座 星图 星夜巡游'],
  ['p54','岛屿奇遇','寻找音符 · 机关解谜','taleBook','转盘 寻物 支线 奇遇手札 收集'],
  ['treasureMap','回声迷宫','推鸣石 · 找回音螺','page:mazes','推箱子 庭院 解谜 寻宝'],
  ['tideShell','镜潮航记','双船接力 · 寻找漂流螺','tide','海图 第二部 海战 船队 结局 接力 出海'],
  ['tower','试炼之塔','挑战 35 层守卫','page:trials','爬塔 闯关 挑战'],
  ['cup2','三岛擂台','轮流选将 · 每日不同的赛程','page:ring','选将 选秀 禁用 禁选 赛程编号 竞技 全精灵 每日 擂台 旗帜 竞技场'],
  ['capt7','友谊竞技','挑战六支岛民队伍','page:rivals','竞技场 PK 切磋 对手'],
  ['rune5','破阵课堂','固定阵容 · 巧换站位','page:puzzles','益智 破阵 谜题 教学'],
  ['rune3','一手破阵','48 局残局 · 只换一次','page:slates','棋盘 棋局 益智 布阵 换位 破阵课堂 解谜 棋谱'],
  ['boss','传说契约','与三位守护者结契','page:legend','传说挑战 传说精灵'],
  ['relic6','穿云远征','长途旅行 · 收集遗物','page:flight','航线 远征 肉鸽 补给 遗物'],
  ['titan2','星台巨兽','应对预警 · 八回合速战','page:titans','boss 试炼 巨兽 首领'],
  ['cup1','群星杯','侦察与观战 · 赢取礼装','page:cup','淘汰赛 比赛 竞赛 勋章 皮肤 衣服 换装'],
  ['pairBell','双人同游','结伴走动、切磋与护航','page:lounge','联机 连线 双人 PK 同游 房间 组队 对战 网络 双窗'],
  ['pairBell','同屏对战','双方选队 · 阵容码','page:spar','PK 双人 PVP 切磋 练习'],
  ['friendBook','云邮好友册','名片、同行与好友互访','page:friends','双铃守望 朋友 组队 合作 接力 分享 好友'],
  ['mount00','风铃驿站','送信、赠礼与坐骑','page:post','好感 晚宴 回信 邮局 信件 飞行 明信片'],
  ['picnic','风铃野餐','摸摸头、点心与追风球','page:camp','营地 烹饪 蛋糕 接球 默契 心声 配方 队长技'],
  ['camera','旅行照相馆','拍合影 · 相册与邮戳','page:studio','照片 照相 拍照 相机 拍摄 摄影 旅拍 纪念 PNG'],
  ['plant','风车牧场','种植作物 · 收获材料','page:home','家园 农场 种地 花园'],
  ['decor13','个人船舱','家具布置 · 邀请精灵','page:cabin','家园 房间 装修 小屋'],
  ['egg','孵化屋','孵化星纹蛋','page:nest','孵蛋 破壳 家园'],
  ['fish','潮歌钓场','等鱼上钩 · 收集鱼图鉴','page:fishing','钓鱼 幻彩贝 收竿 休闲'],
  ['relic11','钟楼乐坊','聆听或演奏五首乐曲','page:concert','音游 音乐 节奏 打歌 钢琴 演出 钟楼'],
  ['hero','驭灵师资料','改名、称号和更换形象','page:profile','外观 换装 头像 坐骑 昵称 资料'],
  ['boat0','体验旅程','临时试玩或在空位创建旅程','travelStarts','新档 通关档 满级 图鉴大师 全精灵 体验存档'],
  ['compass','设置与存档','切换旅程 · 导入与导出','page:settings','音乐 静音 速度 逐回合 备份 保存 读档 画面 全屏'],
  ['captain','冒险指南','向岛上的朋友请教','page:help','帮助 规则 怎么玩 教程 快捷键']
];
const finderText=x=>String(x).normalize('NFKC').toLowerCase().trim();
function finderEntries(terms){
  const list=[];
  const put=(section,image,title,desc,cmd,alias='',extra='',label='')=>{
    const core=finderText(title),key=finderText(alias),detail=finderText(desc+' '+extra);
    // Keep the original order for equally good matches. The command is always
    // taken from the local directory, never reconstructed from the query.
    let score=0;
    for(const q of terms){
      const hit=core===q?30:core.startsWith(q)?21:core.includes(q)?16:key.split(' ').includes(q)?12:key.includes(q)?7:detail.includes(q)?2:0;
      if(!hit)return;score+=hit;
    }
    list.push({section,image,title,desc,cmd,score,label});
  };
  for(const [image,title,desc,cmd,alias] of FIND_ROUTES)put(1,image,title,desc,cmd,alias);
  for(const [i,a] of AREAS.entries()){
    const open=i<=openArea(),guide=NPC[a.npc][0];
    put(1,'stamp'+i,a.name,open?'出发 · '+guide:'通关 '+(i-1)+'-5 后开放',open?'travel:'+i:'page:map','岛屿 场景 地图 '+guide+' '+CONSTELLATIONS[i].name,a.tag,open?'地图':'未开放');
  }
  for(const m of SPECIES){
    const {id,e,names,role,skill,effect,normal}=m,p=S.pets[id],source=wherePet(id);
    const f=names.findIndex(n=>terms.some(q=>q===n)),part=names.findIndex(n=>terms.some(q=>n.includes(q)));
    const form=f>=0?f:part>=0?part:p?.t??0;
    const type=m.legend?'传说':m.nocturnal?'夜行':m.maze?'迷宫':m.tide?'镜潮':m.rare?'奇遇':id<3?'初始':'野外';
    const status=p?'已收集':'未结契';
    put(2,ppic(id,form),names[form],ELEM[e][0]+'系 '+role+' · '+skill,'seekSpecies:'+id+':'+form,
      [...names,normal,skill,ELEM[e][0]+'系',role,type,status,'精灵'].join(' '),effect+' '+source.text,status);
  }
  for(const g of GATES)put(3,g.image,g.name,g.gate+' · '+g.skill,'seekGate:'+g.i,ELEM[g.e][0]+'系 '+g.role+' 星门 契灵 '+g.normal,g.effect);
  for(const d of DUETS){
    const a=ELEM[d.a][0],b=ELEM[d.b][0];
    put(4,'duetHarp',d.name,a+' ＋ '+b+'　·　'+(S.verses.includes(d.i)?'已收录':'未收录'),'seekDuet:'+d.i,
      '合技 合击 '+a+b+' '+b+a+' '+a+'系 '+b+'系',d.text);
  }
  for(const [key,[name,what]] of Object.entries(ITEMS)){
    put(5,key,name,'持有 '+fmt(S.items[key]||0)+' 件 · 查看来源','seekItem:'+key,'道具 物品 材料 '+(key==='orb'?'精灵球 捕捉 抓宠 抓精灵':''),what);
  }
  GUIDE.forEach(([title,who,detail,,,rows],i)=>{
    put(6,rows[0][0],title,detail,'seekGuide:'+i,'教程 帮助 指南 '+NPC[who].join(' '),rows.flat().join(' '));
  });
  return list.sort((a,b)=>b.score-a.score);
}
function finderResult(v){
  const label=v.label||FINDER_SECTIONS[v.section];
  return btn(art(v.image)+`<span><b>${v.title}</b><small>${v.desc}</small></span><i>${label}</i>`,v.cmd,'searchCard soft');
}
function paintDirectory(d,reset=true){
  const q=finderText(d.query),terms=q?q.split(/\s+/g):[],pool=finderEntries(terms);
  const rows=pool.filter(x=>!d.part||x.section===d.part);
  const shelf=el('findList');
  el('findTabs').innerHTML=FINDER_SECTIONS.map((k,i)=>{
    const count=i?pool.filter(x=>x.section===i).length:pool.length;
    return btn(k+'<em>'+count+'</em>','findSection:'+i,i===d.part?'active':'','aria-pressed="'+(i===d.part)+'"');
  }).join('');
  shelf.innerHTML=rows.length?rows.map(finderResult).join(''):`<div class="findEmpty">${art('captain')}
    <b>这个分类里没找到。</b><small>可以试试「火系 强攻」「合技」或「捕捉」。</small>
    ${btn(pool.length?'查看全部分类':'清空搜索',pool.length?'findSection:0':'findClear','btn gold')}</div>`;
  if(reset)shelf.scrollTop=0;
  el('findReset').hidden=!d.query;
  el('resultTotal').textContent='找到 '+rows.length+' 项';
}
function finderAside(){
  const n=progress(),start=allyIds().length<5;
  const main=n===STORY.length?['看看新目标','journeyGoals']:n&&start?['集合五人队','travel:1']:['继续冒险','adventure'];
  const suggestion=!n?'广场的钟停了。先和我一起去青芽森境，找回失踪的钟声吧。':
    start?'守卫苔宝能撑起护盾，蜜糖球能让大家鼓足气势。带上契约球去青芽森境找它们吧。':
    n===STORY.length?'海图上还有很多秘密。想换个心情？去给伙伴拍张照，或者来找我一起喝杯茶。':
    n<5?'新的朋友到了！去风铃野餐和伙伴玩一会儿，熟悉了就能请它担任队长。':
    '新招式不一定要等到结契才能看。在这里查找一个精灵名字，从图鉴里直接试招吧。';
  return `<aside class="finderAside"><div class="finderHero">${art('captain')}<b>希娅船长</b></div>
    <section><small>云海篇　·　${n} / 25 关</small>${meter(n,25,'energy')}<p>${suggestion}</p>
    ${btn(main[0],main[1],'btn big gold') }${btn('冒险指南','page:help','btn muted')}</section></aside>`;
}
Pages.finder=d=>{
  d.query??='';d.part??=0;
  current().after=()=>{
    const field=el('findText');
    paintDirectory(d,false);
    el('findList').scrollTop=d.pos||0;
    el('findList').onscroll=e=>{d.pos=e.currentTarget.scrollTop};
    field.oninput=()=>{d.query=field.value;paintDirectory(d)};
    field.onkeydown=e=>{
      if(e.isComposing||e.keyCode===229){e.stopPropagation();return}
      if(e.key==='Enter'){
        e.stopPropagation();e.preventDefault();
        if(!e.repeat)$('#findList .searchCard')?.click();
      }
      if(e.key==='Escape'&&field.value){
        e.stopPropagation();e.preventDefault();ACT.findClear();
      }
    };
    if(!d.visited&&matchMedia('(pointer:fine)').matches)field.focus({preventScroll:true});
    d.visited=true;
  };
  return frame('云海向导','compass',finderAside()+`<section class="directory">
    <div class="searchWrap"><label for="findText">${glyph('search',26)}</label>
      <input id="findText" type="text" value="${esc(d.query)}" autocomplete="off" spellcheck="false" maxlength="36"
        aria-label="搜索玩法、精灵、属性或道具" placeholder="搜索玩法、精灵名、绝技或道具，多个关键词用空格隔开">
      <button type="button" id="findReset" data-do="findClear" aria-label="清空">${glyph('close',21)}</button>
      <small id="resultTotal" role="status"></small>
    </div>
    <div id="findTabs" class="tabs"></div>
    <div id="findList" class="scroll"></div>
    </section>`,{cls:'wide',side:`<span class="finderTip">按 / 从场景打开　·　回车前往第一项</span>${btn(art('boat0')+' 体验旅程','travelStarts','btn small gold')}`});
};
function findItem(key){
  if(!Object.hasOwn(ITEMS,key))return;
  const [title,intro]=ITEMS[key],n=S.items[key]||0;
  const [where,label,route]=ITEM_GUIDE[key]||['可从试炼之塔、成就与集市的刻印柜台取得。','前往试炼','page:trials'];
  const tab=SHOP_SECTIONS.findIndex(row=>row.some(i=>TRADES[i][0]===key));
  popup('物品来源',`<div class="findItem">${art(key)}<div><div class="between"><h3>${title}</h3>${tag('拥有 '+fmt(n),'warm')}</div>
    <p>${intro}</p></div></div><p>${where}</p>
    <div class="buttons">${btn('我的背包','finderBag:'+key,'btn muted',disable(!n))}
    ${tab>=0?btn('集市柜台','finderShop:'+tab,'btn'):''}${btn(label,route,'btn gold')}</div>`,'wider');
}
Object.assign(ACT,{
  findSection:i=>{const d=current().data;d.part=i;paintDirectory(d)},
  findClear(){
    const d=current().data;el('findText').value=d.query='';d.part=0;paintDirectory(d);
    el('findText').focus({preventScroll:true});
  },
  seekSpecies:(id,form)=>{
    openPage('dex',{id,form});
    $('.dexTile.selected')?.scrollIntoView({block:'nearest'});
  },
  seekGate:e=>openPage('gates',{e}),
  seekDuet:i=>{openDuetBook();ACT.duetTab(1);ACT.pickScore(i);$('.manuscriptTile.pickedScore')?.scrollIntoView({block:'nearest'})},
  seekItem:findItem,
  seekGuide:tab=>openPage('help',{tab}),
  showJobs:tab=>openPage('quests',{tab}),
  finderLeads:()=>{openPage('formation');captainBook()},
  finderStage:()=>ACT.stage(S.followed,S.pets[S.followed].t,1),
  finderArt:()=>openPage('journal',{tab:3}),
  finderBag:item=>openPage('bag',{item}),
  finderShop:tab=>openPage('shop',{tab})
});

;
'use strict';
// A two-seat room has no connection to a save. Both modes speak the same
// small message protocol. Local files never make a network request.
const PIER_SERVICE=false;
const PIER_CHARS='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const PIER_FORMAT=/^[A-HJ-NP-Z2-9]{8}$/;
const PIER_WORDS=[
  ['bell','你好呀！'],['check','我准备好了！'],['heartCrown','好厉害！'],['formation','换一下阵型吧'],
  ['playBall','来切磋一场？'],['pairBell','组队去护航！'],['trophy','再来一局！'],['treat4','先休息一下'],['mail','下次再见啦！']
];
const PIER_SCENES=[['夕照码头','friendPort'],['风铃广场','town'],['灯火长街','townNight'],
  ['青芽森境','grove'],['潮歌海湾','reef'],['星落圣庭','astralNight'],['极光雪原','snowNight']];
const PIER_OWNERS=['风铃队','潮歌队'];
const pierToken=()=>[...crypto.getRandomValues(new Uint8Array(8))].map(n=>PIER_CHARS[n&31]).join('');
const pierInt=(v,hi,lo=0)=>Number.isSafeInteger(v)&&v>=lo&&v<=hi;
const pierLabel=v=>v.slice(0,4)+' '+v.slice(4);
const pierCopyPlan=p=>({team:p.team.slice(),tact:p.tact});
const pierOrder=plan=>ORD.map(k=>plan.team[k]).filter(id=>id!==null);
let Pier=null;
function pierMember(side){
  const plan=homeSpar(side);
  return {name:side?'小海星':'小风铃',look:side,plan,request:0,ready:false,pose:0,
    x:side?68:32,y:58,toX:side?68:32,toY:58,direction:side?-1:1};
}
function pierPayload(p){return [p.name,p.look,teamCode(p.plan)]}
function validPierMember(o){
  if(!Array.isArray(o)||o.length!==3||typeof o[0]!=='string'||o[0].length>20||!pierInt(o[1],3))return;
  const name=cleanName(o[0]),plan=parseTeamCode(o[2]);if(name&&plan)return {name,plan,look:o[1]};
}
function roomActive(r){return r&&r===Pier&&stack.includes(r.page)&&!r.stopped}
function quitPier(message=''){
  const r=Pier;if(!r)return;
  if(!r.stopped)r.send?.(['bye']);
  clearInterval(r.pulse);clearTimeout(r.timer);clearTimeout(r.move);
  r.stop?.();r.stopped=true;
  if(message){
    r.notice=message;r.seated=false;r.connected=false;
    if(!inBattle()&&current()===r.page){dismiss();refresh()}
    if(!inBattle())toast(message,'bell');
  }else Pier=null;
}
function roomFailure(r,text='连线已断开。可重新建房继续玩。'){
  if(roomActive(r))quitPier(text);
}
function freeChannel(r){
  if(!window.BroadcastChannel)return roomFailure(r,'浏览器没有开启同机通信，请换用新版浏览器。');
  const bus=new BroadcastChannel('starbell.together.1.'+r.key);
  const me=pierToken()+pierToken();
  let peer='';
  const send=(to,payload)=>bus.postMessage({from:me,to,payload});
  r.send=value=>{if(peer)send(peer,value)};
  r.stop=()=>bus.close();
  bus.onmessage=e=>{
    const {from,to,payload}=e.data||{};
    if(!roomActive(r)||typeof from!=='string'||from.length!==16||!Array.isArray(payload))return;
    if(to&&to!==me)return;
    if(!r.side&&payload[0]==='hello'){
      if(peer&&peer!==from){send(from,['full']);return}
      peer=from;send(peer,['seat']);return;
    }
    if(r.side&&!peer&&payload[0]==='full')return roomFailure(r,'房间已经满员，试试另一个房间号。');
    if(r.side&&!peer&&payload[0]==='seat'){
      peer=from;r.send(['helloBack']);pierPaired(r);return;
    }
    if(!peer||peer!==from)return;
    if(!r.side&&payload[0]==='helloBack'){pierPaired(r);return}
    receivePier(r,payload);
  };
  if(r.side)send('',['hello']);
  else{r.waiting=true;paintPier(r,true)}
}
function startPier(side){
  if(current()?.name!=='lounge'||inBattle()||Pier&&!Pier.stopped)return;
  const key=side?(el('pierEntry')?.value||'').toUpperCase().replace(/[\s-]/g,''):pierToken();
  if(!PIER_FORMAT.test(key))return toast('请输入八位房间号，不含数字 0、1 或字母 I、O。');
  quitPier();
  el('notes').replaceChildren();
  const r=Pier={side,key,waiting:false,connected:false,seated:false,stopped:false,page:current(),
    players:[pierMember(0),pierMember(1)],arena:0,backdrop:0,mode:0,epoch:0,match:0,score:[0,0],stars:range(6).map(()=>0),
    fight:[false,false],lastMove:0,lastSpeech:0,lastPacket:performance.now(),wordUntil:0};
  r.pulse=setInterval(()=>{
    if(!roomActive(r))return;
    if(r.seated&&performance.now()-r.lastPacket>90000)return roomFailure(r,'旅伴长时间没有回应，房间已关闭。');
    if(r.seated)r.send(['ping']);
  },4500);
  r.timer=setTimeout(()=>roomFailure(r,side?'没有收到回应，请确认两边使用同一浏览器和同一份网页，或进入相同的局域网地址。':'房间已过期，可以重新创建。'),side?12000:15*60000);
  paintPier(r,true);
  try{freeChannel(r)}catch{roomFailure(r,'浏览器暂时无法建立房间。')}
}
function pierPaired(r){
  if(!roomActive(r)||r.seated)return;
  r.seated=true;r.lastPacket=performance.now();
  r.send(['actor',pierPayload(r.players[r.side])]);
}
function paintPier(r,full=false){
  if(!roomActive(r)||current()!==r.page||inBattle())return;
  if(full)refresh();else repaintHarbor(r);
}
function pierReady(r){
  return r.connected&&!r.stopped&&!r.fight.some(Boolean);
}
function receivePier(r,m){
  if(!roomActive(r)||!r.seated||!Array.isArray(m)||typeof m[0]!=='string'||m.length>9)return;
  const [kind,v,a,b,c]=m,other=1-r.side,member=r.players[other];
  r.lastPacket=performance.now();
  if(kind==='bye')return roomFailure(r,'旅伴已离开，下次再一起玩吧。');
  if(kind==='actor'){
    if(member.ready||r.fight[other])return;
    const profile=validPierMember(v);if(!profile)return;
    Object.assign(member,profile);
    const fresh=!r.connected;
    if(fresh){r.connected=true;clearTimeout(r.timer);Music.fx('bell')}
    paintPier(r,fresh);return;
  }
  if(!r.connected)return;
  if(kind==='move'&&pierInt(v,88,12)&&pierInt(a,64,43)){
    member.toX=v;member.toY=a;return;
  }
  if(kind==='word'&&pierInt(v,PIER_WORDS.length-1)&&performance.now()>=r.wordUntil){
    r.wordUntil=performance.now()+480;showPierWord(other,v);return;
  }
  if(kind==='view'&&r.side&&pierInt(v,PIER_SCENES.length-1)){
    r.backdrop=v;paintPier(r);return;
  }
  if(kind==='rules'&&r.side&&pierInt(v,1e7,1)&&v>r.epoch&&pierInt(a,6)&&pierInt(b,2)){
    r.epoch=v;r.arena=a;r.mode=b;
    for(const p of r.players)p.ready=false;
    paintPier(r);return;
  }
  if(kind==='withdraw'&&!r.side&&v===r.epoch&&a===r.match&&pierReady(r)){
    member.ready=false;r.send(['withdrawn',r.epoch,r.match]);paintPier(r);return;
  }
  if(kind==='withdrawn'&&r.side&&v===r.epoch&&a===r.match&&pierReady(r)){
    r.players[r.side].ready=false;paintPier(r);return;
  }
  if(kind==='ready'&&v===r.epoch&&typeof a==='boolean'&&b===r.match&&pierReady(r)){
    member.ready=a;paintPier(r);offerPierMatch(r);return;
  }
  if(kind==='play'&&r.side&&v===r.epoch&&a===r.match+1&&pierInt(b,4294967295,1)&&
    pierReady(r)&&r.players.every(p=>p.ready)&&pierPack(r)===c){
    if(current()!==r.page||isModal()||inBattle())return roomFailure(r,'房间状态已改变，请重新连接。');
    beginPierBattle(r,b);return;
  }
  if(kind==='back'&&v===r.match&&r.fight[other]){
    r.fight[other]=false;
    if(typeof a==='string'&&a.length<=42)r.otherReport=a;
    comparePierReports(r);paintPier(r);
  }
}
function pierPack(r){
  return [r.arena,r.mode,...r.players.map(p=>teamCode(p.plan))].join('/');
}
function offerPierMatch(r){
  if(r.side||!pierReady(r)||!r.players.every(p=>p.ready))return;
  if(current()!==r.page||isModal()||inBattle())return;
  const seed=crypto.getRandomValues(new Uint32Array(1))[0]||1;
  r.send(['play',r.epoch,r.match+1,seed,pierPack(r)]);beginPierBattle(r,seed);
}
function pierConfig(arena,mode){
  const r=Pier;
  if(!roomActive(r)||r.side||!pierReady(r)||!pierInt(arena,6)||!pierInt(mode,2))return;
  dismiss();if(arena===r.arena&&mode===r.mode)return;
  r.epoch++;r.mode=mode;r.arena=arena;
  for(const p of r.players)p.ready=false;
  r.send(['rules',r.epoch,arena,mode]);paintPier(r);
}
function confirmPierReady(){
  const r=Pier;if(!roomActive(r)||!pierReady(r)||current()!==r.page)return;
  const p=r.players[r.side];
  if(p.ready)return;
  dismiss();p.ready=true;
  r.send(['ready',r.epoch,true,r.match]);paintPier(r);offerPierMatch(r);
}
function pierChange(myPlan=null,name=null,look=null){
  const r=Pier;
  if(!roomActive(r)||!r.connected||r.players[r.side].ready||r.fight[r.side])return;
  const me=r.players[r.side];
  if(myPlan)me.plan=pierCopyPlan(myPlan);
  if(name)me.name=name;
  if(look!==null)me.look=look;
  r.send(['actor',pierPayload(me)]);paintPier(r);
}
function pierEdit(){
  const r=Pier;
  if(!roomActive(r)||!r.connected||r.players[r.side].ready)return;
  const me=r.players[r.side];
  openPage('sparEdit',{plan:pierCopyPlan(me.plan),original:pierCopyPlan(me.plan),side:r.side,sel:null,pier:true});
}
function pierEdited(d){
  const r=Pier;
  if(!roomActive(r)||!r.connected){previous();return}
  pierChange(d.plan);previous();toast('房间阵容已更新。','formation');
}
function comparePierReports(r){
  if(r.fight.some(Boolean))return;
  if(!r.report||r.otherReport!==r.report){
    r.note='本场双方战报未能核对，未记入房间成绩。';
  }else{
    const a=r.summary;
    if(r.arena===0){if(a.winner>=0)r.score[a.winner]++}
    else r.stars[r.arena-1]=Math.max(r.stars[r.arena-1],a.stars);
    r.note='第 '+r.match+' 场　'+a.title+'　·　'+a.turns+' 回合';
  }
}
function pierLeaveBattle(f){
  const r=Pier;
  if(roomActive(r)&&r.connected){
    r.fight[r.side]=false;r.send(['back',r.match,r.report||'']);
    comparePierReports(r);
  }
  leaveBattle();
}
window.addEventListener('pagehide',()=>quitPier());

;
'use strict';
// A match is fully specified by two valid five-unit codes, the selected
// scenario and a common seed. No combat playback state travels over the bus.
function pierForces(r){
  const plans=r.players.map(p=>p.plan);
  if(!r.arena){
    return {team:sparUnits(plans[0],0),enc:{title:'友谊对决',scene:'arena',lv:30,guard:-1,
      enemies:sparUnits(plans[1],1),skillTip:'蓝方在左，红方在右。双方同时进入战斗，播放速度各自控制。'}};
  }
  const roster=plans.map(pierOrder),cells=[2,5,8,4,0];
  const team=cells.map((slot,n)=>{
    const owner=n%2,id=roster[owner][Math.floor(n/2)],tact=plans[owner].tact;
    return {...unit(id,{lv:30,t:2},slot,0,{tact,training:sparTraining}),owner};
  });
  const draft=watchEncounter({i:r.arena-1,mode:r.mode});
  const enc={title:draft.title,scene:draft.scene,lv:30,guard:-1,rules:{rounds:10},enemies:draft.enemies,
    skillTip:'蓝方三位、红方两位交替接力。'+RELAYS[r.mode][0]+' · '+RELAYS[r.mode][1],
    pair:true,boss:true,relay:r.mode};
  return {team,enc};
}
const pierSide=(enc,side)=>enc.pair?(side?enc.title:'同游小队'):sideName(side)+' · '+esc(enc.tags[side]);
const pierPortrait=(enc,side)=>enc.pair?(side?unitPic(enc.enemies[0]):'pairBell'):lookKey(enc.faces[side]);
function beginPierBattle(r,seed){
  const {team,enc}=pierForces(r);
  r.match++;r.report='';r.otherReport='';r.summary=null;r.note='';
  for(const p of r.players)p.ready=false;
  r.fight=[true,true];
  Object.assign(enc,{kind:'pier',name:r.arena?'护航联练':'双人切磋',i:0,fixed:{rules:{rounds:r.arena?10:20}},
    code:'第 '+r.match+' 场',tags:r.players.map(p=>p.name),faces:r.players.map(p=>p.look),seat:r.side});
  startBattle(enc,team,seed);
}
function pierFinish(f,result){
  const d=f.duel,enc=f.enc,r=Pier,pair=!!enc.pair;
  const winner=result.win?0:d.team(0).length?-1:1;
  const win=pair?result.win:winner===enc.seat;
  const count=pair&&win?1+Number(result.losses===0)+Number(result.round<=5):0;
  const title=pair?(win?'护航成功':'守卫获胜'):winner===-1?'势均力敌':sideName(winner)+'获胜';
  const line=pair?enc.title+'　·　接力 '+(d.transfers||0)+' 次':sideName(d.initiative)+'先手　·　你在'+sideName(enc.seat);
  const contribution=u=>(d.dealt[u.key]||0)+(d.healed[u.key]||0);
  const heroes=[0,1].map(k=>{
    const candidates=d.all.filter(u=>pair?!u.side&&u.owner===k:u.side===k);
    const top=candidates.sort((a,b)=>contribution(b)-contribution(a))[0];
    return `<section><h3>${sideName(k)} · ${esc(enc.tags[k])}</h3>${art(unitPic(top))}
      <b>${titleOf(top)}</b><small>伤害 ${fmt(d.dealt[top.key]||0)}　治疗 ${fmt(d.healed[top.key]||0)}</small></section>`;
  }).join('');
  if(roomActive(r)){
    const digest=JSON.stringify([f.seed,r.arena,r.mode,result,d.dealt,d.healed,d.all.map(u=>[u.key,u.id,u.hp,u.shield])]);
    let n=2166136261;for(const ch of digest)n=Math.imul(n^ch.charCodeAt(0),16777619)>>>0;
    r.report=r.match+'-'+n.toString(36);
    r.summary={winner,stars:count,title,turns:result.round};
  }
  el('result').hidden=false;
  el('result').innerHTML=`<div class="resultPanel sparResult">
    <div class="resultCrest">${art(win?'trophy':'pairBell')}<h1>${title}</h1></div>
    <div class="resultCaption">${line}　·　${result.round} 回合</div>
    ${pair?stars(count):''}
    <div class="scoreTabs">${heroes}</div>
    <p class="tip">${roomActive(r)?'双方返回后核对战报，更新房间成绩。':'连接已结束，可继续查看本场战报。'}本场不消耗物品。</p>
    <div class="buttons">${btn('战况','bt:report','btn')}${btn('返回房间','bt:return','btn gold big')}</div>
  </div>`;
  Music.fx(win?'win':'bell');
}

;
'use strict';
const roomBadge=()=>PIER_SERVICE?'家庭房间':'同机房间';
function pierHeader(caption,extra=''){
  return `<header class="portTop">${roundBtn('back','pierExit','返回','dark')}${art('pairBell')}<h1>双人同游</h1>
    ${roundBtn('help','pierGuide','双人说明','dark')}
    <span>${caption}</span><div class="spacer"></div>${extra}
    ${btn(Pier&&!Pier.stopped?'离开房间':'回到场景','pierExit:all','btn muted small')}</header>`;
}
function entryPort(){
  const text=PIER_SERVICE?'在同一网络中，让伙伴用浏览器打开相同的游戏地址。':'可以在同一台电脑的两个窗口里一起玩。请使用同一个浏览器配置和同一份游戏文件。';
  return `<section class="pierPlace">
    ${pierHeader(roomBadge())}
    <div class="pierEntryPanel">
      <div class="entryPoster">
        <h2>在云海，碰个面吧</h2>
        <p>带上五位伙伴，来一场友谊赛。<br>也可以并肩作战，一起护送飞船。</p>
        <div>${art('sky1')}${art('hero')}${art('p1')}${art('p0')}</div>
      </div>
      <aside class="roomDesk">
        <div class="between"><h2>${roomBadge()}</h2>${btn('怎么玩？','pierGuide','btn small muted')}</div>
        <p>${text}</p>
        <div class="roomPath">${art('compass')} <span>${PIER_SERVICE?esc(location.origin):'双击打开的网页仅限同机双窗'}</span></div>
        ${btn(art('pairBell')+' 创建双人房间','pierOpen','btn big gold glint')}
        <div class="orLine"><b>或</b></div>
        <div class="joinBar"><input type="text" id="pierEntry" placeholder="输入 8 位房间号" maxlength="16" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="房间号">
          ${btn('加 入','pierJoin','btn')}</div>
        <small>只同步房间昵称、形象、房内阵容、移动、快捷问候与对局信息。使用临时身份，不会写入主线存档。</small>
      </aside>
    </div>
    <div class="pierFoot">${glyph('heart',18,'filled')} 和认识的伙伴一起玩。离开房间后，本次成绩会清空。</div>
  </section>`;
}
function pierWaiting(r){
  const host=!r.side&&r.waiting&&!r.stopped;
  const title=r.stopped?'航程已结束':host?'等待旅伴加入':'正在寻找房间…';
  return `<section class="pierPlace">${pierHeader(roomBadge())}
    <article class="waitDesk soft">${art(r.stopped?'mail':'pairBell')}
      <h1>${title}</h1>
      ${host?`<small>告诉旅伴这个临时房间号</small><div class="roomNumber" id="roomNumber">${pierLabel(r.key)}</div>
        <p>${PIER_SERVICE?'在另一台设备上打开同一个地址<br>'+esc(location.origin)+'，按 L 后输入房间号。':'打开第二个窗口，输入上面的房间号。把两个窗口并排放好，就可以同游了。'}</p>
        <div class="buttons">${btn('打开第二个窗口','pierWindow','btn gold big')}${btn('取消','pierReset','btn muted')}</div>`:
        `<p>${r.stopped?esc(r.notice||'旅伴已经离开。'):'正在连接，请保持两个窗口打开。'}</p>
        ${btn(r.stopped?'重新出发':'取 消','pierReset','btn gold')}`}
    </article>
  </section>`;
}
function pierStage(r){
  return `<section class="pierPlace livePort" id="livePort">
    <div class="pierField" id="pierField"></div>
    ${pierHeader('第 '+(r.match+1)+' 场　·　'+sideName(r.side)+(r.side?'旅伴':'房主'),
      '<div id="pierSpot"></div>'+btn(glyph('eye',21)+' 阵容预览','pierPreview','btn small muted','id="portCheck"'))}
    <div class="pierTips"><span id="portCaption"></span><span>点场地走动，按 1－9 问候旅伴</span></div>
    <div id="dolls"></div>
    <nav class="wordBar">${PIER_WORDS.map(([ico,title],i)=>btn(art(ico)+'<small>'+(i+1)+'</small>','pierSpeak:'+i,'sendWord','title="'+title+'" aria-label="'+title+'"')).join('')}</nav>
    <footer class="pierTeams"><aside id="portSide0" class="portSide"></aside>
      <div id="portPlay"></div><aside id="portSide1" class="portSide portRed"></aside></footer>
  </section>`;
}
Pages.lounge=d=>{
  const r=Pier;
  if(!r){
    current().after=()=>{
      const field=el('pierEntry');
      field.onkeydown=e=>{
        if(e.key==='Enter'&&!e.isComposing&&!e.repeat){e.preventDefault();ACT.pierJoin()}
      };
    };
    return entryPort();
  }
  if(!r.connected||r.stopped)return pierWaiting(r);
  current().after=()=>openHarbor(r);
  return pierStage(r);
};
function portPlayer(r,i){
  const p=r.players[i],my=r.side===i,order=pierOrder(p.plan),quota=r.arena?(i===0?3:2):5;
  const busy=r.fight[i];
  const status=busy?'战斗中':p.ready?'已准备':my?'我':'未准备';
  return `<div class="portName"><b>${sideName(i)} · ${esc(p.name)}</b>
    ${tag(status,p.ready?'good':'warm')}<span class="spacer"></span>${TACTICS[p.plan.tact][0]}</div>
    <div class="portRoster">${order.map((id,k)=>`<span class="${k>=quota?'reserve':''}">${art(ppic(id,2))}<b>${k<quota?k+1:'候补'}</b></span>`).join('')}</div>
    <div class="portActions">${my?
      btn('形象与昵称','pierLook','btn small muted',disable(p.ready||busy))+btn('调整布阵','pierEdit','btn small gold',disable(p.ready||busy)):
      `<small>${r.arena?'按出手顺序选取前 '+quota+' 位':'队伍战力 '+fmt(rating(sparUnits(p.plan,i)))}</small>
       ${btn('查看阵容','pierPreview','btn small muted',disable(r.players[r.side].ready))}`}</div>`;
}
function portControls(r){
  const ready=r.players[r.side].ready,can=!ready&&!r.fight.some(Boolean)&&!r.side;
  const mode=r.arena?'护航 '+r.arena+' · '+WATCHES[r.arena-1].title:'自由切磋　5 对 5';
  const score=r.arena?('接力 · '+RELAYS[r.mode][0]+'　护航星数 '+total(r.stars)+' / 18'):('蓝方 '+r.score[0]+'　∶　'+r.score[1]+' 红方');
  return `<div class="portMode">${btn(mode+' '+glyph('down',17),'pierMode','pickMode',disable(!can))}</div>
    <b>${score}</b>
    <div class="readyRow">${btn(ready?'取消准备':r.fight.some(Boolean)?'等待战报':'准备出战',ready?'pierCancel':'pierReady','btn big '+(ready?'muted':'gold glint'),disable(r.fight.some(Boolean)))}</div>
    <small>${ready?'正在等待对方准备':r.fight.some(Boolean)?'等对方返回后，自动核对战报':r.side?'房主选择玩法，双方准备后自动开战':'点上方玩法可切换切磋和护航'}</small>`;
}
function repaintHarbor(r){
  const field=el('pierField');if(!field||!r.connected)return;
  const [title,asset]=PIER_SCENES[r.backdrop],ready=r.players[r.side].ready;
  field.style.backgroundImage=`url("${sceneURL(asset)}")`;
  el('pierSpot').innerHTML=r.side?'<b>'+title+'</b>':btn(glyph('pin',18)+' '+title+' '+glyph('swap',17),'pierView','btn small',disable(ready));
  el('portCheck').disabled=ready;
  el('portCaption').textContent=r.note||'统一 Lv.30，全部精灵可用';
  for(const i of [0,1]){
    el('portSide'+i).innerHTML=portPlayer(r,i);
    const p=r.players[i],first=pierOrder(p.plan)[0],hash=[p.name,p.look,first].join('_');
    let actor=el('doll'+i);
    if(actor?.dataset.person!==hash){
      if(!actor){actor=document.createElement('div');actor.id='doll'+i;actor.className='portDoll actor hero'+(i?' redDoll':'');el('dolls').append(actor)}
      actor.dataset.person=hash;
      actor.innerHTML=`<span class="shadow"></span><span class="bodySprite">
        ${art(lookKey(p.look),'idleHero')}${art(lookKey(p.look,1),'runA')}${art(lookKey(p.look,2),'runB')}</span>
        <span class="pierName">${i===r.side?'我 · ':''}${esc(p.name)}</span>
        <i class="roomSpeech" id="roomSpeech${i}" hidden></i>
        ${art(ppic(first,2),'roomBuddy')}`;
      setDoll(p,i,0,true);
    }
  }
  el('portPlay').innerHTML=portControls(r);
}
function setDoll(p,i,dt,force=false){
  const actor=el('doll'+i);if(!actor)return;
  const dx=p.toX-p.x,dy=p.toY-p.y,dist=Math.hypot(dx,dy*1.18);
  if(!force&&!dist&&!p.running)return;
  const step=dist>0&&!S.settings.reduced?Math.min(1,dt*30/dist):1;
  if(Math.abs(dx)>.15)p.direction=dx>0?1:-1;
  if(step===1){p.x=p.toX;p.y=p.toY}
  else{p.x+=dx*step;p.y+=dy*step}
  p.running=step<1;p.pose=(p.pose+dt*9)%2;
  actor.classList.toggle('moving',p.running);actor.classList.toggle('stepB',p.pose>1);
  actor.style.cssText=`left:${p.x}%;top:${p.y}%;z-index:${Math.round(p.y*10)};--dir:${p.direction};--h:${135+(p.y-43)*2.3}px;--along:${p.x<20?1:p.x>80?-1:-p.direction}`;
}
function moveDoll(r,x,y){
  if(!pierReady(r)&&r.fight[r.side]||!roomActive(r))return;
  const px=Math.round(clamp(x,12,88)),py=Math.round(clamp(y,43,64)),p=r.players[r.side];
  p.toX=px;p.toY=py;
  if(!r.move)r.move=setTimeout(()=>{
    r.move=null;if(roomActive(r))r.send(['move',p.toX,p.toY]);
  },65);
}
function openHarbor(r){
  repaintHarbor(r);
  const field=el('pierField');
  field.onpointerdown=e=>{
    if(e.button||isModal())return;
    const v=point(e);moveDoll(r,v.x*100/view.w,v.y*100/view.h);
  };
  let time=0,frame;
  function walk(t){
    const dt=time?Math.max(0,Math.min((t-time)/1000,.08)):0;time=t;
    if(!field.isConnected||!roomActive(r))return;
    for(const i of [0,1])setDoll(r.players[i],i,dt);
    frame=requestAnimationFrame(walk);
  }
  frame=requestAnimationFrame(walk);
  onPageLeave=()=>cancelAnimationFrame(frame);
}
function showPierWord(i,k){
  const box=el('roomSpeech'+i);
  if(!box||current()?.name!=='lounge'||inBattle())return;
  const [pic,word]=PIER_WORDS[k];
  box.innerHTML=art(pic)+'<span>'+word+'</span>';box.hidden=false;
  if(!S.settings.reduced)box.animate([{opacity:.2,transform:'translateY(15px)'},{opacity:1,transform:'translateY(0)'}],{duration:210});
  clearTimeout(box.clock);box.clock=setTimeout(()=>{box.hidden=true},2800);Music.fx('post2');
}
function pierSpeak(i){
  const r=Pier;if(!roomActive(r)||!r.connected||!PIER_WORDS[i]||Date.now()-r.lastSpeech<530)return;
  r.lastSpeech=Date.now();r.send(['word',i]);showPierWord(r.side,i);
}
function pierKeys(e){
  if(current()?.name!=='lounge'||isModal()||inBattle()||e.ctrlKey||e.metaKey||e.altKey)return false;
  const r=Pier,k=e.key.toLowerCase();
  if(k==='escape'){e.preventDefault();if(!e.repeat)ACT.pierExit();return true}
  if(!r?.connected||e.target.matches('input,textarea'))return false;
  if(/^[1-9]$/.test(k)){if(!e.repeat)pierSpeak(+k-1);e.preventDefault();return true}
  let dx=Number(k==='arrowright'||k==='d')-Number(k==='arrowleft'||k==='a');
  let dy=Number(k==='arrowdown'||k==='s')-Number(k==='arrowup'||k==='w');
  if(!dx&&!dy)return false;
  if(view.turn)[dx,dy]=[dy,-dx];
  const p=r.players[r.side];moveDoll(r,p.toX+dx*(e.repeat?2:6),p.toY+dy*(e.repeat?1:4));
  e.preventDefault();return true;
}

function pierGuide(){
  const r=Pier;if(r?.connected&&r.players[r.side].ready)return;
  popup('双人同游',`<div class="seaHelp">
    <section>${art('compass')}<div><h3>两边各自打开游戏</h3><p>${PIER_SERVICE?'两位伙伴打开同一个家庭房间地址。房主创建房间，旅伴按 L 后输入房间号。请只在信任的网络内使用。':'直接打开文件时，可用同一浏览器的两个窗口。创建房间后，点「打开第二个窗口」，在新窗口输入八位房间号。使用不同设备时，可用源码包内的家庭房间服务。'}</p></div></section>
    <section>${art('hero')}<div><h3>一起逛逛</h3><p>点场地、方向键或 WASD 走动，点右边的问候按钮或按数字 1 到 9。房主可以切换景色。默认使用房间昵称和借用队伍，可以在房间里自由修改。</p></div></section>
    <section>${art('formation')}<div><h3>自由切磋</h3><p>房主在左侧蓝方。两边可以借用全部精灵和战术，等级分别为 30 级和 3 级。双方都准备好后自动开战。可以各自暂停、跳过、回看。</p></div></section>
    <section>${art('pairBell')}<div><h3>护航联练</h3><p>房主选择护航关卡和接力方式。按各自的出手顺序，由蓝方前三位、红方前两位伙伴轮流出战。十回合内获胜得一星，全员存活、五回合内获胜各加一星。</p></div></section>
    </div><p>双方都返回后才计分。离开房间会结束连线，主线存档和物品保持原样。</p>
    ${btn('知道了','dismiss','btn gold')}`,'wider');
}
function pierLook(){
  const r=Pier;if(!roomActive(r)||!r.connected)return;
  const p=r.players[r.side];if(p.ready)return;
  popup('换个形象',`<label class="portAlias">房间昵称 <input type="text" id="portAlias" value="${esc(p.name)}" maxlength="16" autocomplete="off"></label>
    <div class="lookGrid">${LOOKS.map((name,i)=>btn(art(lookKey(i))+'<strong>'+name+'</strong>','pierChoose:'+i,'lookCard '+(p.look===i?'picked':''))).join('')}</div>
    <p>房间内可见，最多 8 个字。请使用游戏昵称。</p>
    <div class="buttons">${btn('取 消','dismiss','btn muted')}${btn('应用到房间','pierApply','btn gold')}</div>`,'lookPop');
}
function pierMode(){
  const r=Pier;if(!roomActive(r)||!pierReady(r)||r.side||r.players[r.side].ready)return;
  const tests=WATCHES.map((v,i)=>btn(art(KEEPERS[v.k].image)+`<div><small>护航 ${i+1}</small><b>${v.title}</b>${stars(r.stars[i])}</div>`,'pierPick:'+(i+1),'roomTrial soft '+(r.arena===i+1?'active':''))).join('');
  popup('选择同游玩法',`<div class="pierMenu">
    ${btn(art('trophy')+'<div><h3>自由切磋　5 对 5</h3><small>双方全部伙伴出场 · 自动行动</small></div>','pierPick:0','roomTrial soft portVS '+(!r.arena?'active':''))}
    <div class="testRows">${tests}</div>
    <div class="between"><b>护航接力</b>${tabs(RELAYS.map(v=>v[0]),r.mode,'pierRelay')}</div>
    <div class="tip" id="passInfo">${RELAYS[r.mode][1]}</div>
    <div class="between"><small>更换玩法会重置双方准备状态。</small>${btn('确认玩法','pierConfirm','btn gold')}</div>
    </div>`,'slotBook');
}
function pierPreview(){
  const r=Pier;if(!roomActive(r)||!r.connected||r.players[r.side].ready)return;
  const {team,enc}=pierForces(r);
  const group=(side,party)=>`<div class="portGrid">
    <div class="between"><h3>${enc.pair?side?enc.title:'双人护航':sideName(side)+' · '+esc(r.players[side].name)}</h3>${powerTag(rating(party))}</div>
    <div class="portCells ${side?'mirrored':''}">${range(9).map(j=>{
      const u=party.find(v=>v.slot===j);
      return `<span class="${u?.owner===1?'redMate':''}">${u?art(unitPic(u))+'<b>'+titleOf(u)+'</b>':''}</span>`;
    }).join('')}</div></div>`;
  popup('阵容预览',`<div class="portPreview">${group(0,team)}<b>VS</b>${group(1,enc.enemies)}</div>
    <p>${enc.pair?'左侧蓝底是房主的精灵，红底是旅伴的精灵。<br>':''}${enc.skillTip}</p>
    <div class="buttons">${btn('返 回','dismiss','btn muted')}${btn('调整阵容','pierEdit','btn gold')}</div>`,'slotBook');
}
Object.assign(ACT,{
  pierOpen:()=>startPier(0),pierJoin:()=>startPier(1),pierReset:()=>{quitPier();refresh()},
  pierView:()=>{
    const r=Pier;if(!roomActive(r)||r.side||!r.connected||r.players[r.side].ready)return;
    r.backdrop=(r.backdrop+1)%PIER_SCENES.length;r.send(['view',r.backdrop]);paintPier(r);
  },
  pierExit:mode=>{
    const r=Pier;
    const leave=()=>{quitPier();if(mode==='all')closeAll();else previous()};
    if(!roomActive(r)||!r.connected||r.players[r.side].ready)return leave();
    ask('离开双人房间？','<p>连线将结束，本次房间成绩会清空。两边的单人旅程照常保留。</p>',leave,'离开房间','继续同游');
  },
  pierWindow:()=>window.open(location.href.split('#')[0]+(tryout?'#try/room':'#together'),'_blank','noopener,noreferrer'),
  pierGuide,pierLook,pierEdit,pierMode,pierPreview,pierSpeak,
  pierChoose:i=>$$('.lookGrid .lookCard').forEach((v,k)=>v.classList.toggle('picked',i===k)),
  pierApply:()=>{
    const n=cleanName(el('portAlias').value);
    const look=$$('.lookGrid .lookCard').findIndex(v=>v.classList.contains('picked'));
    if(!n||[...el('portAlias').value.trim()].length>8||look<0)return toast('请输入 1 至 8 个字的房间昵称。');
    dismiss();pierChange(null,n,look);
  },
  pierPick:i=>$$('.pierMenu .roomTrial').forEach((v,k)=>v.classList.toggle('active',k===i)),
  pierRelay:i=>{
    $$('.pierMenu .tabs button').forEach((v,k)=>v.classList.toggle('active',k===i));
    el('passInfo').textContent=RELAYS[i][1];
  },
  pierConfirm:()=>pierConfig($$('.pierMenu .roomTrial').findIndex(b=>b.classList.contains('active')),
    $$('.pierMenu .tabs button').findIndex(b=>b.classList.contains('active'))),
  pierReady:confirmPierReady,
  pierCancel:()=>{
    const r=Pier;if(!roomActive(r)||!pierReady(r))return;
    if(!r.side){r.players[0].ready=false;r.send(['ready',r.epoch,false,r.match]);paintPier(r)}
    else r.send(['withdraw',r.epoch,r.match]);
  }
});

;
'use strict';
// Six digits describe the whole three-island draw, including opponents and
// coin flips. Only human decisions are persisted. Never import executable
// events, damage or unit attributes from a previously recorded battle.
const RING_STOPS=['青芽林台','珊瑚圆庭','云巅王座'];
const RING_FIELDS=['grove','reef','cupFinal'];
const ringFresh=()=>({series:null,book:[],entered:0,wins:0,sweeps:0,finished:0});
const ringNumber=n=>String(n).padStart(6,'0');
const ringToday=()=>{
  const d=new Date();return Math.max(1,d.getFullYear()%100*10000+(d.getMonth()+1)*100+d.getDate());
};
const ringValid=n=>Number.isInteger(n)&&n>=1&&n<=999999;
const ringRank=id=>['守卫','强攻','奇袭','灵术','辅助','治愈'].indexOf(SPECIES[id].role);
const ringWinCount=r=>r.done.filter(m=>m.win).length;
const ringPoints=r=>total(r.done.map(m=>m.win?1000+30*m.left+10*(20-m.turns):0));
function ringHash(a){
  a=(a^a>>>16)>>>0;
  a=Math.imul(a,0x7feb352d);
  a=Math.imul(a^a>>>15,0x846ca68b);
  return (a^a>>>16)>>>0;
}
function ringDraw(seed){
  // Mix each role separately and deal continuously. The number of guards
  // or healers in any two pools can differ by at most one.
  let n=seed;
  const shuffled=items=>{
    const list=items.slice();
    for(let k=list.length-1;k>0;k--){
      const p=ringHash(++n)%(k+1);
      [list[p],list[k]]=[list[k],list[p]];
    }
    return list;
  };
  const lists=[[],[],[]];
  const ids=range(48);
  let dealt=0;
  for(const role of shuffled(range(6))){
    for(const id of shuffled(ids.filter(i=>ringRank(i)===role)))lists[dealt++%3].push(id);
  }
  const coaches=shuffled(range(CAPTAINS.length));
  return lists.map((list,i)=>{
    const first=i%2;
    return {i,coach:coaches[i],pool:shuffled(list),seed:ringHash(seed+137*i+581),
      sequence:[1-first,first,first,1-first,1-first,first,first,1-first,1-first,first,first,1-first]};
  });
}
function ringPriority(id,state,side,ban=false){
  const {teams,draw,log}=state,m=SPECIES[id];
  const own=teams[side],opp=teams[1-side];
  const pref=side?CAPTAINS[draw.coach][4]:[];
  const roles=own.map(j=>SPECIES[j].role);
  const same=roles.filter(e=>e===m.role).length;
  const guards=roles.includes('守卫'),aid=roles.some(e=>['辅助','治愈'].includes(e));
  const hits=roles.filter(e=>['灵术','强攻','奇袭'].includes(e)).length;
  const counters=opp.filter(j=>getAff(m.e,SPECIES[j].e)>1);
  const exposed=opp.filter(j=>getAff(SPECIES[j].e,m.e)>1);
  const score=ringHash(draw.seed+id*233+log.length*41+side*97)%9+
    (m.legend?10:0)+(pref.includes(id)?7:0);
  if(ban)return {score:score+(['灵术','治愈','辅助'].includes(m.role)?6:1),text:'封锁后双方都不能使用。'};
  let value=score+11*counters.length-8*exposed.length-5*own.filter(j=>SPECIES[j].e===m.e).length-9*same;
  if(m.role==='守卫'&&!guards)value+=14+own.length*3;
  if(!aid&&['辅助','治愈'].includes(m.role))value+=10+own.length*3;
  if(hits<2&&['强攻','灵术','奇袭'].includes(m.role))value+=12;
  if(own.length===4&&hits===1&&['强攻','灵术','奇袭'].includes(m.role))value+=22;
  let text='擅长'+m.role+'，可以补足队伍的分工。';
  if(counters.length)text='能克制对面的'+counters.map(k=>pname(k,2)).slice(0,2).join('、')+'。';
  else if(m.role==='守卫'&&!guards)text='队里还缺守卫，可以让它在前排吸收伤害。';
  else if(m.role==='治愈'&&!aid)text='队里还缺支援，给它留一个安全的后排位置。';
  else if(m.role==='辅助'&&!aid)text='让辅助尽早出招，给整支队伍创造机会。';
  else if(same)text='已有同类定位，记得留出位置给其他伙伴。';
  return {score:value,text};
}
function ringSuggest(state,side=0){
  const ban=state.log.length<2;
  return state.available.map(id=>({id,...ringPriority(id,state,side,ban)}))
    .sort((a,b)=>b.score-a.score||a.id-b.id)[0];
}
function ringReadRound(draw,input){
  if(!draw||!Array.isArray(input)||input.length>6)return null;
  const st={draw,teams:[[],[]],ban:[null,null],log:[],available:draw.pool.slice()};
  let count=0;
  for(const [k,side] of draw.sequence.entries()){
    if(!side&&count===input.length)break;
    const id=side?ringSuggest(st,1).id:input[count++];
    const loc=st.available.indexOf(id);if(loc<0)return null;
    st.available.splice(loc,1);
    if(k<2)st.ban[side]=id;else st.teams[side].push(id);
    st.log.push({side,id,ban:k<2});
  }
  if(count!==input.length)return null;
  st.full=st.log.length===draw.sequence.length;
  return st;
}
function ringAuto(ids,tact){
  const team=ids.slice().sort((a,b)=>ringRank(a)-ringRank(b));
  const front=TACTICS[tact][3].slice().sort((a,b)=>ORD.indexOf(a)-ORD.indexOf(b));
  return {tact,team:range(9).map(i=>team[front.indexOf(i)]??null)};
}
function ringCheckPlan(state,code){
  const plan=parseTeamCode(code);
  if(!plan||!state.full||!state.teams[0].every(id=>plan.team.includes(id)))return null;
  return plan;
}
function ringFormation(state,code){
  if(!state.full)return null;
  const leader=CAPTAINS[state.draw.coach];
  const plans=[ringCheckPlan(state,code)||ringAuto(state.teams[0],0),ringAuto(state.teams[1],leader[2])];
  const sides=plans.map(sparUnits),speeds=sides.map(speedOf);
  return {plans,sides,speeds,first:speeds[0]===speeds[1]?state.draw.seed%2:Number(speeds[0]<speeds[1])};
}
function ringPrepare(number,i,record,viewOnly=false){
  const draw=ringDraw(number)[i],state=ringReadRound(draw,record.input);
  if(!state?.full)return;
  const {sides}=ringFormation(state,record.code);
  const enc={kind:'ring',name:viewOnly?'擂台重演':'三岛擂台',code:'第 '+(i+1)+' 场',i,title:RING_STOPS[i],
    enemies:sides[1],scene:RING_FIELDS[i],guard:-1,fixed:{rules:{rounds:20}},lv:30,captains:[-1,draw.coach],
    number,viewOnly,skillTip:viewOnly?'重演已记录的阵容，不改变成绩。':'双方统一 30 级，自动行动。限时 20 回合，点精灵查看状态。'};
  return {team:sides[0],enc,seed:draw.seed};
}
function ringSummarize(duel,result){
  return {win:result.win,turns:result.round,left:duel.team(0).length};
}
function loadRing(raw){
  const safe=ringFresh(),count=n=>Number.isSafeInteger(n)?clamp(n,0,SAVE_MAX):0;
  if(!raw||typeof raw!=='object')return safe;
  safe.entered=count(raw.entered);safe.finished=Math.min(safe.entered,count(raw.finished));
  safe.sweeps=Math.min(safe.finished,count(raw.sweeps));
  safe.wins=Math.min(safe.entered*3,count(raw.wins));
  function readSeries(r,archived=false){
    if(!ringValid(r?.number)||!Array.isArray(r.done)||r.done.length>3||archived&&r.done.length!==3)return null;
    const draw=ringDraw(r.number);
    const run={number:r.number,done:[],input:[],code:''};
    for(const [i,m] of r.done.entries()){
      const st=ringReadRound(draw[i],m?.input);
      if(!st?.full||!ringCheckPlan(st,m.code))return null;
      const data=ringPrepare(r.number,i,m,true),duel=new Duel(data.team,data.enc,data.seed);
      const stats=ringSummarize(duel,duel.run());
      run.done.push({input:m.input.slice(),code:m.code,...stats});
    }
    if(run.done.length===3)return run;
    const state=ringReadRound(draw[run.done.length],r.input);
    if(state){
      run.input=r.input.slice();
      if(state.full)run.code=teamCode(ringFormation(state,r.code).plans[0]);
    }
    return run;
  }
  safe.series=readSeries(raw.series);
  if(Array.isArray(raw.book))safe.book=raw.book.slice(0,5).map(r=>readSeries(r,true)).filter(Boolean);
  return safe;
}
function ringState(r=S.ring.series){
  if(!r||r.done.length>=3)return null;
  return ringReadRound(ringDraw(r.number)[r.done.length],r.input);
}
function ringLock(result,f,s=S){
  const c=s.ring,r=c.series,enc=f.enc;
  if(enc.viewOnly||enc.settled||!r||r.number!==enc.number||r.done.length!==enc.i)return false;
  enc.settled=true;
  const record={input:r.input,code:r.code,...ringSummarize(f.duel,result)};
  r.done.push(record);r.input=[];r.code='';
  if(result.win)c.wins=Math.min(SAVE_MAX,c.wins+1);
  if(r.done.length===3){
    c.finished=Math.min(SAVE_MAX,c.finished+1);
    const wins=ringWinCount(r);if(wins===3)c.sweeps=Math.min(SAVE_MAX,c.sweeps+1);
    c.book.unshift(structuredClone(r));c.book.length=Math.min(c.book.length,5);
    message('三岛擂台 · '+ringNumber(r.number)+' 号赛程，赢得 '+wins+' 面旗帜，获得 '+ringPoints(r)+' 分。',s);
  }
  return true;
}

;
'use strict';
function ringHeader(text,section){
  const exit=section==='lobby'?'back':'ringHome';
  return `<header class="rgHeader">
    ${roundBtn('back',exit,section==='lobby'?'返回':'回到擂台大厅','dark')}
    ${art('cup2')}<h1>三岛擂台</h1>${roundBtn('help','ringHelp','擂台规则','dark')}
    <span>${text}</span><div class="spacer"></div>
    ${btn('属性克制','elements','btn small muted')}
    ${section==='book'?btn('回到擂台','ringHome','btn small'):btn(art('guestbook')+' 赛程回顾','ringBook','btn small')}
    ${roundBtn('close','close','回到场景','dark')}</header>`;
}
function ringHelp(){
  popup('三岛擂台 · 三战夺旗',`<div class="seaHelp">
    <section>${art('compass')}<div><h3>同一份赛程，一样的 48 位伙伴</h3>
    <p>三个赛场各有 16 位候选伙伴。编号相同，出场名单和岛主也相同。每天有新编号，也能自选六位数字。可以随时离开，回到擂台继续。</p></div></section>
    <section>${art('formation')}<div><h3>各禁一位，再选满五人</h3>
    <p>先选人的一方后禁用。选人时先选一位，然后双方轮流连选两位，最后一方选一位。第一、三场你先选，第二场对方先选。双方不能选用同一只。开战前可撤回。</p></div></section>
    <section>${art('focus3')}<div><h3>战术和站位决定先机</h3>
    <p>精灵统一 30 级最终形态，战术均为 3 级。双方自动出招。只有伙伴、战术和站位影响队伍实力。速度相同由赛程决定先手，20 回合内未取胜即未夺旗。</p></div></section>
    <section>${art('cup2')}<div><h3>旗帜与积分</h3>
    <p>每场获胜得到一面旗帜和 1,000 分，每位在场队员加 30 分，每提早一轮加 10 分。三场全胜可解锁称号。最近五次完整赛程可重新观看。</p></div></section>
    </div>${btn('知道了','dismiss','btn gold')}`,'wider');
}
function ringLobby(d){
  const c=S.ring,r=c.series,ongoing=!d.replace&&r&&r.done.length<3;
  const n=ongoing?r.number:d.number||ringToday(),draw=ringDraw(n);
  return `${ringHeader('临场选将　·　同级对决','lobby')}<div class="rgSpace rgLobby">
    <article class="rgPost">
      <div class="rgOverline"><i></i> 三 岛 邀 请 赛 <i></i></div>
      <h2>一岛一战，连夺三旗</h2>
      <p>48 位伙伴分赴三岛。与岛主轮流选队，<br>每位伙伴只有一次登场机会。</p>
      <div class="rgBanner">${art('p62')}${art('cup2')}${art('p65')}</div>
      <div class="rgStats">${[[c.finished,'完成赛程'],[c.wins,'累计夺旗'],[c.sweeps,'三战全胜']].map(([v,k])=>`<div><b>${fmt(v)}</b><span>${k}</span></div>`).join('')}</div>
    </article>
    <article class="rgTicket">
      <div class="between"><h2>${ongoing?'赛程进行中':n===ringToday()?'今日赛程':'自选赛程'}</h2><b>编号　${ringNumber(n)}</b></div>
      <p>将六位编号告诉朋友，就能各自挑战相同的三座擂台。</p>
      <div class="rgItinerary">${draw.map(({coach,i})=>{
        const [name,club,tact]=CAPTAINS[coach],match=ongoing?r.done[i]:null;
        return `<div class="rgStop" style="--field:url('${sceneURL(RING_FIELDS[i])}')">
          ${art(cupAvatar(coach))}<div><b>${RING_STOPS[i]}</b><small>${name} · ${club}</small></div>
          <div>${match?tag(match.win?'已夺旗':'已完成',match.win?'warm':''):tag(TACTICS[tact][0])}<small>第 ${i+1} 场</small></div>
        </div>`;
      }).join('')}</div>
      ${ongoing?`<div class="buttons">${btn('另选赛程','ringReplace','btn muted')}${btn('继续第 '+(r.done.length+1)+' 场','ringResume','btn gold big glint')}</div>`:
        `<div class="buttons">${btn('今日','ringToday','btn small muted')}${btn('换一组','ringRandom','btn small muted')}${btn('输入编号','ringNumber','btn small muted')}${btn('登上擂台','ringEnter','btn big gold glint')}</div>`}
      <small>${d.replace?btn('返回当前赛程','ringHome','btn small muted'):ongoing?'可以随时离开，跨天也能继续。':'可借用所有精灵，不消耗物品。'}</small>
    </article>
  </div>`;
}
function ringWing(st,k){
  const who=k?st.draw.coach:-1,team=st.teams[k],ban=st.ban[k];
  const speaker=k?TACTICS[CAPTAINS[who][2]][0]:'出战队伍';
  const chip=(id,n,lock=false)=>{
    if(id==null)return `<div class="rgBlank ${lock?'stamp':''}"><i>${lock?glyph('lock',19):n+1}</i> ${lock?'未禁用':'等待选择'}</div>`;
    const featured=st.log.slice(-2).some(m=>m.id===id&&m.side===k);
    return btn(art(ppic(id,2))+`<div><b>${pname(id,2)}</b><small>${lock?'本场禁用':SPECIES[id].role+'　·　'+ELEM[SPECIES[id].e][0]+'系'}</small></div>`,
      'ringSee:'+id,'rgMini '+(lock?'stamp ':'')+(featured?'lit':''));
  };
  return `<aside class="rgWing rgTint${k}">
    <div class="rgFace">${art(cupAvatar(who))}<div><strong>${esc(cupLeader(who))}</strong><small>${speaker}　${team.length}/5</small></div></div>
    ${range(5).map(i=>chip(team[i],i)).join('')}
    ${chip(ban,0,true)}</aside>`;
}
function ringBar(r,i){
  return ringHeader(`<b>第 ${i+1} 场　${RING_STOPS[i]}</b>　编号 ${ringNumber(r.number)}　 ${ringWinCount(r)} 面旗帜`,'round');
}
function ringBrief(id){
  const m=SPECIES[id];return `<article class="rgBrief">
    <div>${attribute(m.e)}<strong>${m.names[2]}</strong>${tag(m.role,'warm')}<b>绝技 · ${m.skill}</b></div>
    <p>${m.effect}</p></article>`;
}
function ringDraft(d,r,st){
  const {log,available,draw}=st,ban=log.length<2,sug=ringSuggest(st);
  const pick=draw.pool.includes(d.pick)?d.pick:sug.id;
  d.pick=pick;
  const used=log.find(v=>v.id===pick),owner=used?.side?'岛主':'我方';
  const guide=used?owner+(used.ban?'已禁用':'已选用'):ringPriority(pick,st,0,ban).text;
  const will=ban?'禁用一位伙伴':draw.sequence[log.length+1]===0?'可连续选 2 位':'选 1 位伙伴';
  return `${ringBar(r,draw.i)}<div class="rgSpace rgDraft">
    ${ringWing(st,0)}
    <section class="rgPool">
      <div class="rgChoosing"><b>轮到你了　·　${will}</b>
        <div class="rgTurns">${draw.sequence.map((side,k)=>`<i class="rgTint${side} ${k===log.length?'now':k<log.length?'past':''}">${k<2?glyph('lock',15):k-1}</i>`).join('')}</div>
      </div>
      <div class="rgPoolCards">${draw.pool.map(id=>{
        const m=SPECIES[id],taken=log.find(v=>v.id===id),label=taken?(taken.ban?'已禁用':taken.side?'岛主':'我方'):'';
        return btn(`${art(ppic(id,2),'rgArt')}${attribute(m.e,'mini')}<small>${m.role}</small>
          <strong>${m.names[2]}</strong>${taken?`<b class="rgTint${taken.side} ${taken.ban?'sealed':''}">${label}</b>`:''}`,
          'ringSee:'+id,'rgChoice el'+m.e+(taken?' taken':'')+(id===pick?' focused':''),'aria-pressed="'+(id===pick)+'" aria-label="'+m.names[2]+' '+label+'"');
      }).join('')}</div>
    </section>
    ${ringWing(st,1)}
    <div class="rgBottom">
      ${ringBrief(pick)}
      <div class="rgAdvice"><p>${guide}</p>
        ${btn(glyph('undo',16)+' 撤回','ringUndo','btn small muted',disable(!r.input.length))}
        ${btn('推荐一位','ringSuggest','btn small')}</div>
      ${btn(used?'已被选定':ban?'确认禁用':'选入队伍','ringPick:'+pick,'btn big '+(ban?'redBtn':'gold glint'),disable(!available.includes(pick)))}
    </div>
    </div>`;
}
function ringSetup(d,r,st){
  const {draw,teams}=st,{plans,sides,speeds,first}=ringFormation(st,r.code);
  const board=k=>{
    const p=plans[k],t=p.tact,who=k?draw.coach:-1;
    return `<section class="rgBoard rgTint${k}">
      <div class="rgFace">${art(cupAvatar(who))}<div><strong>${esc(cupLeader(who))}</strong><small>先手值 ${speeds[k]}</small></div>${powerTag(rating(sides[k]))}</div>
      <div class="rgRow"><b>${TACTICS[t][0]} · Lv.3</b><span>${sparEffect(t)}</span>${!k?btn('换战术','ringTactics','btn small muted'):''}</div>
      ${gridMarkup(p.team,d.sel,k?'ringRival':'ringSlot',2,!!k)}
      <div class="rgColumns">${k?'前排　　　　　　 中排　　　　　　 后排':'后排　　　　　　 中排　　　　　　 前排'}</div>
    </section>`;
  };
  const id=d.info??d.sel??teams[0][0];
  return `${ringBar(r,draw.i)}<div class="rgSpace rgSetup">
    ${board(0)}
    <section class="rgReferee">
      <strong>VS</strong><b>${first?'岛主':'我方'}先手</b>
      <div>${art(ppic(id,2))}${ringBrief(id)}</div>
      <p>点选或拖动我方精灵换位。<br>点对方精灵查看技能。</p>
      ${btn('出 战','ringFight','btn gold big glint')}
      <div class="buttons">${btn('重新排列','ringArrange','btn muted small')}${btn('撤回选人','ringUndo','btn small')}</div>
    </section>
    ${board(1)}
  </div>`;
}
function ringBook(d){
  const c=S.ring;
  if(!c.book.length)return `${ringHeader('最近的五份赛程','book')}<div class="rgSpace rgVacant">
    ${art('guestbook')}<h2>擂台册还等着你的第一份记录</h2><p>打完一份赛程的三场比赛，就能在这里回顾。</p>
    ${btn('回到大厅','ringHome','btn gold big')}</div>`;
  d.archive=clamp(d.archive||0,0,c.book.length-1);
  const r=c.book[d.archive],draw=ringDraw(r.number),wins=ringWinCount(r);
  return `${ringHeader('赛程回顾　·　最近五份','book')}<div class="rgSpace rgBook">
    <div class="rgPrevious"><h3>过往赛程</h3>
      ${c.book.map((run,j)=>btn(`<b>${ringNumber(run.number)}${j===0?'　最新':''}</b>
        <small>${ringWinCount(run)} 面旗帜　·　${fmt(ringPoints(run))} 分</small>`,'ringView:'+j,j===d.archive?'chosen':'')).join('')}
      <div class="spacer"></div>${btn('返回擂台','ringHome','btn muted')}
    </div>
    <div class="rgReport"><div class="between"><h2>${wins===3?'三岛擂主':wins?'夺得 '+wins+' 面旗帜':'挑战完成'}</h2>
       <span>赛程 ${ringNumber(r.number)}　·　${fmt(ringPoints(r))} 分</span>${stars(wins)}</div>
      ${r.done.map((m,i)=>{
        const state=ringReadRound(draw[i],m.input),{sides}=ringFormation(state,m.code);
        return `<div class="rgRecord">
          <div>${art(cupAvatar(draw[i].coach))}<b>${RING_STOPS[i]}</b></div>
          <div class="rgRecordTeams">${sides.map((members,k)=>`<div><b>${k?'岛主':'我方'}</b>${members.map(u=>art(unitPic(u),'',titleOf(u))).join('')}</div>`).join('')}</div>
          <section><b>${m.win?'夺旗成功':'未能夺旗'}</b><span>${m.turns} 回合　·　在场 ${m.left} 位</span>
          ${btn(glyph('eye',18)+' 观看比赛','ringWatch:'+i,'btn small')}</section>
        </div>`;
      }).join('')}
      <div class="between"><span>以当时的选人、战术与站位重演，成绩保持不变。</span>
        ${btn('再战此赛程','ringAgain','btn gold')}</div></div></div>`;
}
Pages.ring=d=>{
  const r=S.ring.series,st=ringState(r);
  const live=d.section==='round'&&st;
  const bg=live?RING_FIELDS[st.draw.i]:'cupFinal';
  const body=d.section==='book'?ringBook(d):live?st.full?ringSetup(d,r,st):ringDraft(d,r,st):ringLobby(d);
  return `<section class="rgPlace ${live?'rgLive':''}" style="--venue:url('${sceneURL(bg)}')">${body}</section>`;
};

function ringSelectNumber(){
  const d=current().data;
  popup('自选赛程',`<div class="rgInput">
    ${art('cup0')}<input type="text" id="ringInput" value="${ringNumber(d.number||ringToday())}" inputmode="numeric" spellcheck="false" maxlength="6" autocomplete="off" aria-label="六位赛程编号">
    <p>输入 000001 到 999999 之间的六位编号，预览参赛岛主。编号不包含任何玩家资料。</p></div>
    <div class="buttons">${btn('取消','dismiss','btn muted')}${btn('查看赛程','ringCheck','btn gold')}</div>`);
  const input=el('ringInput');input.focus();input.select();
  input.onkeydown=e=>{if(e.key==='Enter'&&!e.repeat&&!e.isComposing){e.preventDefault();ACT.ringCheck()}};
}
function ringClearChoice(d){d.pick=null;d.sel=null;d.info=null}
function ringBegin(n){
  if(!ringValid(n)||current()?.name!=='ring')return;
  const d=current().data,c=S.ring;
  const go=()=>{
    c.series={number:n,done:[],input:[],code:''};c.entered=Math.min(SAVE_MAX,c.entered+1);
    ringClearChoice(d);d.number=null;d.replace=false;d.section='round';commit();Music.fx('open');
  };
  if(c.series&&c.series.done.length<3){
    ask('开始另一份赛程？','<p>当前 '+ringNumber(c.series.number)+' 号赛程还没结束。开始新的赛程将放弃这一次的选人和场次进度，已经得到的累计旗帜保留。</p>',go,'重新开赛','保留进度');
  }else go();
}
function ringMove(id,index){
  const d=current().data,r=S.ring.series,st=ringState(r);
  if(!st?.full||!st.teams[0].includes(id)||!Number.isInteger(index)||index<0||index>8)return;
  const p=ringFormation(st,r.code).plans[0],from=p.team.indexOf(id);
  [p.team[from],p.team[index]]=[p.team[index],id];
  d.sel=null;d.info=id;r.code=teamCode(p);Music.fx('guard');commit();
}
function ringReplacePattern(tact){
  const r=S.ring.series,st=ringState();
  if(!st?.full||!TACTICS[tact])return;
  r.code=teamCode(ringAuto(st.teams[0],tact));ringClearChoice(current().data);dismiss();commit();
}
function ringOpenMatch(viewOnly,index){
  if(inBattle()||current()?.name!=='ring')return;
  const d=current().data,r=viewOnly?S.ring.book[d.archive]:S.ring.series;
  if(!r||viewOnly&&d.section!=='book'||!viewOnly&&d.section!=='round')return;
  const i=viewOnly?index:r.done.length,record=viewOnly?r.done[i]:r;
  if(!record||!parseTeamCode(record.code))return;
  const match=ringPrepare(r.number,i,record,viewOnly);
  if(match)startBattle(match.enc,match.team,match.seed);
}
function finishRing(f,result){
  const d=current().data,enc=f.enc,r=S.ring.series,won=result.win,old=enc.viewOnly;
  const left=f.duel.team(0).length,final=enc.i===2;
  if(ringLock(result,f)){
    ringClearChoice(d);
    if(final){d.section='book';d.archive=0}
    saveData();
  }
  const merit=won?1000+30*left+10*(20-result.round):0;
  const marks=f.duel.all.filter(u=>u.side===0).map(u=>{
    const points=(f.duel.dealt[u.key]||0)+(f.duel.healed[u.key]||0);
    return {u,points};
  }).sort((a,b)=>b.points-a.points);
  const description=old?'历史赛程回顾，成绩不变。':final?'三岛赛程结束，本次共夺得 '+ringWinCount(r)+' 面旗帜。':'下一站 · '+RING_STOPS[enc.i+1];
  el('result').hidden=false;
  el('result').innerHTML=`<div class="resultPanel rgEnd">
    <div class="resultCrest">${art(won?'cup2':'cup0')}<h1>${old?'赛程回顾':won?'夺旗成功':'岛主守擂'}</h1></div>
    <div class="resultCaption">${RING_STOPS[enc.i]}　·　${won?'胜利':'未能夺旗'}　·　${result.round} 回合　·　${fmt(merit)} 分</div>
    <div class="rgMarks">${marks.map(({u,points})=>`<div>${art(unitPic(u))}<b>${titleOf(u)}</b><small>${fmt(points)}</small></div>`).join('')}</div>
    <small>我方各位伙伴的伤害与治疗总和</small>
    <p>${description}</p><div class="buttons">
    ${btn('战况','bt:report','btn muted')}${btn(old||final?'查看赛程':'下一场','bt:return','btn gold big')}</div></div>`;
  Music.fx(won?'win':'bell');
}
Object.assign(ACT,{
  ringHelp,ringNumber:ringSelectNumber,
  ringHome:()=>{Object.assign(current().data,{section:'lobby',replace:false});refresh()},
  ringResume:()=>{current().data.section='round';refresh()},
  ringToday:()=>{current().data.number=ringToday();refresh()},
  ringRandom:()=>{current().data.number=1+Math.floor(Math.random()*999999);refresh()},
  ringCheck:()=>{
    const v=el('ringInput').value.trim().normalize('NFKC');
    if(!/^\d{6}$/.test(v)||!ringValid(+v))return toast('需要六位数字，不能全为 0。');
    current().data.number=Number(v);dismiss();el('notes').replaceChildren();refresh();
  },
  ringBook:()=>{Object.assign(current().data,{section:'book',archive:0});refresh()},
  ringView:i=>{if(S.ring.book[i]){current().data.archive=i;refresh()}},
  ringWatch:i=>ringOpenMatch(true,i),
  ringAgain:()=>ringBegin(S.ring.book[current().data.archive]?.number),
  ringReplace:()=>{const d=current().data;d.replace=true;d.number=ringToday();refresh()},
  ringEnter:()=>ringBegin(current().data.number||ringToday()),
  ringSee:id=>{current().data.pick=id;refresh()},
  ringSuggest:()=>{
    const st=ringState();if(!st||st.full)return;
    current().data.pick=ringSuggest(st).id;refresh();Music.fx('post1');
  },
  ringPick:id=>{
    const d=current().data,r=S.ring.series,st=ringState();
    if(!st||st.full||d.pick!==id||!st.available.includes(id))return;
    r.input.push(id);
    const next=ringState();
    if(next.full)r.code=teamCode(ringFormation(next,'').plans[0]);
    ringClearChoice(d);commit();Music.fx(next.full?'level':'guard');
  },
  ringUndo:()=>{
    const r=S.ring.series;if(!r?.input.length)return;
    const d=current().data;
    ringClearChoice(d);d.pick=r.input.pop();r.code='';commit();Music.fx('close');
  },
  ringSlot:i=>{
    const st=ringState();if(!st?.full)return;
    const d=current().data,member=ringFormation(st,S.ring.series.code).plans[0].team[i];
    if(d.sel!=null)return ringMove(d.sel,i);
    d.sel=d.info=member;refresh();
  },
  ringRival:i=>{
    const st=ringState();if(!st?.full)return;
    const d=current().data;d.sel=null;d.info=ringFormation(st,S.ring.series.code).plans[1].team[i];refresh();
  },
  ringTactics:()=>{
    const st=ringState();if(!st?.full)return;
    const act=ringFormation(st,S.ring.series.code).plans[0].tact;
    popup('选择擂台战术',`<div class="sparTactics">${TACTICS.map(([name,,,pattern],i)=>
      btn(`<span class="miniGrid">${range(9).map(k=>`<i class="${pattern.includes(k)?'in':''}"></i>`).join('')}</span>
      <span><b>${name}</b><small>${sparEffect(i)}</small></span>${i===act?glyph('check',20):''}`,
      'ringPattern:'+i,i===act?'active':'')).join('')}</div>
      <p>会按新战术自动排好站位。之后可自由交换位置。</p>`,'wider');
  },
  ringPattern:ringReplacePattern,
  ringArrange:()=>ringReplacePattern(parseTeamCode(S.ring.series.code)?.tact),
  ringFight:()=>ringOpenMatch(false)
});

;
'use strict';
// [species, slot, initial energy, remaining health percent]
const SLATES=[
  {"blue":[[1,2,100,25],[13,1,50,65]],"red":[[17,6,75,30],[21,2,50,25]],"rounds":2,"safe":false,"answer":[2,8]},
  {"blue":[[0,2,100,35],[8,7,75,45]],"red":[[21,0,100,35],[23,3,100,20]],"rounds":1,"safe":false,"answer":[2,6]},
  {"blue":[[6,0,100,55],[3,4,75,35]],"red":[[5,3,75,60],[14,0,75,35]],"rounds":2,"safe":false,"answer":[0,4]},
  {"blue":[[13,5,100,65],[3,4,75,55]],"red":[[7,6,100,60],[8,5,75,30]],"rounds":2,"safe":true,"answer":[5,8]},
  {"blue":[[16,6,100,75],[7,4,75,65]],"red":[[0,0,50,30],[4,1,50,35]],"rounds":1,"safe":false,"answer":[6,8]},
  {"blue":[[10,0,100,35],[5,8,75,35]],"red":[[14,5,50,45],[4,0,50,50]],"rounds":2,"safe":false,"answer":[0,8]},
  {"blue":[[20,3,100,50],[3,5,75,35]],"red":[[18,5,50,35],[10,4,100,30]],"rounds":1,"safe":false,"answer":[3,2]},
  {"blue":[[9,2,100,45],[22,3,100,35]],"red":[[11,2,50,35],[16,7,75,50]],"rounds":2,"safe":true,"answer":[2,3]},
  {"blue":[[7,1,100,35],[3,5,100,85],[4,2,100,35]],"red":[[11,7,100,25],[19,4,50,35],[2,0,100,35]],"rounds":1,"safe":false,"answer":[1,2]},
  {"blue":[[3,3,100,25],[22,5,50,65],[21,2,75,35]],"red":[[19,1,100,20],[17,2,75,60],[0,6,100,30]],"rounds":2,"safe":false,"answer":[3,2]},
  {"blue":[[2,7,100,45],[0,5,100,35],[8,6,100,45]],"red":[[22,1,100,25],[6,2,75,45],[5,7,50,20]],"rounds":2,"safe":false,"answer":[7,2]},
  {"blue":[[4,8,100,65],[20,0,100,75],[17,4,100,35]],"red":[[5,0,100,45],[18,7,50,60],[23,2,100,30]],"rounds":3,"safe":true,"answer":[8,0]},
  {"blue":[[5,5,100,85],[22,1,75,50],[13,6,50,45]],"red":[[9,4,75,30],[7,5,50,45],[11,6,75,50]],"rounds":3,"safe":false,"answer":[5,6]},
  {"blue":[[11,0,100,85],[7,2,100,45],[22,8,75,45]],"red":[[3,3,100,50],[13,1,50,45],[5,7,100,30]],"rounds":2,"safe":false,"answer":[0,5]},
  {"blue":[[8,4,100,45],[7,5,75,25],[9,8,75,55]],"red":[[12,4,100,45],[3,6,75,30],[18,1,75,35]],"rounds":2,"safe":false,"answer":[4,8]},
  {"blue":[[12,1,100,85],[7,2,50,50],[17,8,100,25]],"red":[[3,6,100,45],[2,1,100,20],[8,8,100,45]],"rounds":1,"safe":true,"answer":[1,2]},
  {"blue":[[14,0,100,50],[18,7,50,65],[4,4,75,35]],"red":[[45,4,100,60],[41,3,75,20],[6,1,75,35]],"rounds":2,"safe":false,"answer":[0,5]},
  {"blue":[[17,8,100,45],[40,2,100,75],[29,3,100,45]],"red":[[31,5,75,45],[13,6,100,60],[5,8,100,35]],"rounds":4,"safe":false,"answer":[8,2]},
  {"blue":[[15,1,100,75],[34,0,50,25],[5,4,75,35]],"red":[[30,6,50,35],[23,8,75,45],[28,0,100,20]],"rounds":2,"safe":false,"answer":[1,3]},
  {"blue":[[21,6,100,25],[0,4,100,50],[19,2,50,55]],"red":[[14,2,50,20],[42,6,50,20],[7,1,100,60]],"rounds":4,"safe":true,"answer":[6,1]},
  {"blue":[[23,3,100,75],[0,2,75,65],[4,0,75,75]],"red":[[43,3,100,60],[46,2,75,25],[36,7,75,50]],"rounds":2,"safe":false,"answer":[3,2]},
  {"blue":[[18,5,100,50],[7,7,50,50],[46,4,50,75]],"red":[[0,3,75,30],[16,6,100,50],[26,7,100,20]],"rounds":3,"safe":false,"answer":[5,8]},
  {"blue":[[22,0,100,55],[16,2,75,55],[6,3,100,35]],"red":[[47,0,75,45],[21,8,100,45],[38,4,100,50]],"rounds":2,"safe":false,"answer":[0,2]},
  {"blue":[[19,2,100,55],[29,7,50,50],[21,8,100,65]],"red":[[30,0,50,45],[13,4,100,35],[4,6,75,50]],"rounds":3,"safe":true,"answer":[2,8]},
  {"blue":[[24,2,100,55],[34,3,100,65],[18,0,75,35],[46,1,75,45]],"red":[[22,4,100,45],[4,0,100,60],[41,5,75,60],[10,3,75,20]],"rounds":2,"safe":false,"answer":[2,5]},
  {"blue":[[26,5,100,25],[20,1,100,65],[0,6,75,25],[40,3,75,65]],"red":[[28,5,100,35],[25,1,75,25],[32,2,50,35],[16,6,75,20]],"rounds":2,"safe":true,"answer":[5,0]},
  {"blue":[[27,0,100,50],[35,2,75,55],[16,1,75,35],[18,4,75,35]],"red":[[39,1,75,50],[11,2,75,25],[9,6,75,30],[29,7,75,50]],"rounds":2,"safe":false,"answer":[0,2]},
  {"blue":[[28,8,100,35],[6,2,75,50],[42,3,50,85],[9,1,75,35]],"red":[[36,7,50,45],[29,3,50,20],[43,8,50,25],[3,4,50,35]],"rounds":2,"safe":true,"answer":[8,1]},
  {"blue":[[30,0,100,55],[5,5,50,35],[15,1,50,50],[40,7,75,35]],"red":[[2,2,75,20],[42,7,75,60],[21,3,100,30],[0,5,100,50]],"rounds":3,"safe":false,"answer":[0,8]},
  {"blue":[[33,6,100,55],[18,0,75,45],[46,2,100,45],[9,4,50,85]],"red":[[31,4,75,60],[38,0,75,20],[32,1,50,35],[15,3,75,35]],"rounds":2,"safe":true,"answer":[6,2]},
  {"blue":[[32,0,100,75],[41,5,100,55],[31,1,75,50],[16,2,75,50]],"red":[[12,7,100,25],[23,0,75,50],[47,1,100,30],[21,6,100,25]],"rounds":3,"safe":false,"answer":[0,2]},
  {"blue":[[29,2,100,55],[38,0,50,75],[20,4,100,65],[33,3,100,25]],"red":[[0,6,100,50],[15,2,50,35],[45,5,75,30],[43,7,100,60]],"rounds":3,"safe":true,"answer":[2,0]},
  {"blue":[[25,6,100,75],[36,1,50,75],[31,7,50,65],[9,4,75,85],[24,8,100,45]],"red":[[35,5,75,35],[27,7,100,20],[15,8,75,35],[10,3,100,30],[2,2,50,30]],"rounds":2,"safe":false,"answer":[6,8]},
  {"blue":[[31,1,100,85],[1,3,50,25],[45,2,75,85],[17,5,75,85],[32,6,75,35]],"red":[[2,6,100,60],[13,3,100,35],[9,0,50,35],[38,4,75,45],[16,7,50,50]],"rounds":4,"safe":true,"answer":[1,7]},
  {"blue":[[34,8,100,35],[47,4,75,25],[11,0,50,45],[5,3,50,55],[14,1,75,65]],"red":[[37,1,100,35],[30,3,75,60],[19,6,50,20],[21,0,75,20],[8,8,50,60]],"rounds":3,"safe":false,"answer":[8,4]},
  {"blue":[[35,1,100,35],[14,0,75,55],[24,4,50,85],[11,8,75,65],[7,3,75,35]],"red":[[33,5,50,50],[44,1,100,60],[43,8,50,45],[1,4,100,45],[12,2,75,25]],"rounds":2,"safe":true,"answer":[1,8]},
  {"blue":[[36,4,100,55],[8,8,75,50],[1,0,75,25],[47,6,50,65],[27,1,50,35]],"red":[[20,6,100,30],[31,2,100,30],[12,3,50,30],[25,5,75,30],[19,1,75,60]],"rounds":3,"safe":false,"answer":[4,5]},
  {"blue":[[37,5,100,25],[8,7,50,75],[13,3,100,65],[31,2,75,85],[39,0,75,35]],"red":[[18,3,100,35],[44,0,100,45],[45,5,75,60],[27,4,50,60],[36,1,75,20]],"rounds":3,"safe":true,"answer":[5,1]},
  {"blue":[[39,7,100,25],[19,2,50,50],[44,0,50,55],[21,3,50,25],[5,1,75,65]],"red":[[45,2,100,60],[18,0,75,25],[29,5,75,45],[6,7,100,25],[8,6,75,30]],"rounds":3,"safe":false,"answer":[7,1]},
  {"blue":[[38,4,100,50],[37,7,75,85],[15,8,75,35],[34,3,100,25],[24,5,75,25]],"red":[[19,4,75,30],[12,0,75,30],[42,5,100,60],[17,1,75,25],[2,6,75,45]],"rounds":2,"safe":true,"answer":[4,2]},
  {"blue":[[40,8,100,75],[17,0,100,35],[36,1,100,45],[30,2,75,55],[2,6,100,65]],"red":[[21,5,100,35],[43,2,100,35],[33,8,75,45],[25,7,100,35],[20,4,100,60]],"rounds":4,"safe":false,"answer":[8,7]},
  {"blue":[[42,4,100,55],[8,6,50,50],[16,3,75,45],[22,0,100,25],[34,2,100,25]],"red":[[32,2,75,45],[43,7,50,20],[38,3,75,30],[14,5,75,50],[0,1,75,50]],"rounds":3,"safe":true,"answer":[4,2]},
  {"blue":[[41,6,100,35],[46,8,100,50],[24,5,75,55],[14,4,50,55],[37,0,100,55]],"red":[[4,6,100,20],[20,5,75,50],[27,1,75,45],[6,4,100,30],[30,3,100,25]],"rounds":3,"safe":false,"answer":[6,2]},
  {"blue":[[43,2,100,65],[0,1,75,45],[13,5,50,45],[30,3,100,65],[4,4,100,75]],"red":[[17,4,50,30],[16,0,75,60],[38,7,100,25],[37,8,75,30],[36,1,100,45]],"rounds":3,"safe":true,"answer":[2,3]},
  {"blue":[[44,3,100,25],[34,2,50,65],[40,1,75,75],[5,0,50,75],[1,5,75,50]],"red":[[10,5,100,50],[20,7,75,45],[22,3,75,25],[13,6,100,45],[18,2,100,60]],"rounds":4,"safe":false,"answer":[3,2]},
  {"blue":[[45,5,100,65],[32,6,75,25],[43,0,75,55],[14,7,75,55],[39,8,75,75]],"red":[[35,2,100,25],[25,5,75,45],[17,8,100,25],[1,0,100,25],[38,7,75,45]],"rounds":4,"safe":true,"answer":[5,1]},
  {"blue":[[46,3,100,25],[27,2,75,50],[30,7,100,50],[26,1,50,25],[18,6,75,85]],"red":[[45,5,75,25],[35,3,50,20],[15,6,75,30],[6,4,100,20],[12,1,100,45]],"rounds":4,"safe":false,"answer":[3,0]},
  {"blue":[[47,1,100,25],[20,0,75,25],[38,4,100,45],[43,6,100,45],[16,8,50,45]],"red":[[33,3,75,45],[40,8,100,20],[22,7,50,35],[36,2,100,60],[46,4,75,30]],"rounds":3,"safe":true,"answer":[1,8]}
];

;
'use strict';
// Opening clue and after-action commentary. Kept separate from the moves
// so re-authoring a position cannot quietly overwrite the teaching text.
const SLATE_NOTES=[
  ['潮声向南','上路第一击太重，换一位耐打的伙伴去接。让水系精灵留意下路的织星者。','万钧角王扛下烈牙，碧海龙君压低织星者的生命。第二轮水珠收尾，角王的雷声也正好赶到。'],
  ['慢一步的火','谁能受得住火门长啸，还能把挨打换成满气势？给它先行动的机会。','蜂后挡下第一击，攒满气势抢先送走领航员。炎狐躲到了蜂后身后，正好用赤霞焚野结束战斗。'],
  ['听雷之前','天鹰差 25 气势。试试让它挨一下曙光爪，再发动第一次攻击。','山灵先撞向圣使。天鹰在上路吃到一次攻击，立刻用逐电奔袭击倒君王，第二轮再与山灵夹击圣使。'],
  ['借来的蜂鸣','不要先打蜂后。天鹰只差一次受击就能放出绝技。','角王转向下路的水系对手。蜂后失去受击加气的机会，改用普攻击中天鹰，反倒帮天鹰提前放出了绝技。'],
  ['谁来殿后','将军的水系绝技留给炎狐。要做到这一点，得先请另一位伙伴清开挡路的影豹。','龙皇在下路前排先出手，解决影豹。将军挨过攻击后气势刚好满格，接着单独对上怕水的炎狐。'],
  ['越过晨光','先解决白昼君王。两位伙伴都很虚弱，把圣使留到狼王之后再治疗。','狼王替圣使挨下第一击，马上用冰川断流收掉君王。圣使后手治疗，第二轮两位伙伴联手解决影豹。'],
  ['回声先到','对面两人挤在同一行。让鲸王先打，天鹰等敌人行动过再接力。','鲸王在上路抢先，深海回声仍能覆盖中路。天鹰接到铃尾拍后气势满格，紧接着一次打倒两位对手。'],
  ['把月亮借来','信使要趁龙皇还没出手偷走它的气势。谁更适合留在中路承受第二击？','信使率先削掉龙皇的气势，山王挡下裂空。到了第二轮，双方都来得及在龙皇蓄满之前出手。'],
  ['最后的追猎','让影豹把追猎留给最后一位敌人。先找谁能帮天鹰把两个目标的生命都压低。','将军先钳住鹿灵，天鹰趁机带走鹿灵和引路人。影豹改在最后行动，用残月追猎解决剩下的蝶后。'],
  ['破晓俯冲','蝶后若开出春眠摇篮，事情就麻烦了。把能同时攻击两个目标的精灵放在第一位。','天鹰率先出击，一招击倒蝶后与炎狐。织星者失去同伴，三位伙伴就能合力围攻它。'],
  ['叶落之前','第一击若打向山灵，反而帮它蓄满气势。让治疗先行动，同时挡住它的去路。','鹿灵先施放万木回春，山灵只能普攻。炎狐随即反击，第二轮飞叶收掉山灵，队友各自解决剩下的对手。'],
  ['让开前路','影豹躲不开第一波群攻，倒是能让鲸王替它挨下铃尾拍。让影豹最后行动试试。','鲸王扛下铃尾拍，织星者打低圣使的生命。影豹在后排等到最后，第一轮就追上圣使，第三轮带走指挥家。'],
  ['迟来的祝祷','圣使何时治疗才不会浪费？试着先让角王站在前面，等它吃到攻击再补血。','角王和信使先后攻击将军。圣使等角王挨过两击再治疗，第三轮三位伙伴都能赶上最后一次出手。'],
  ['今夜无声','将军可以先动。想让信使把墨羽留给天鹰，得赶在信使前面解决残血的圣使。','长夜默咒赶在信使之前击倒圣使。信使转向天鹰，第二轮引路人收掉天鹰，信使接着对付角王。'],
  ['甜蜜的先机','对方天鹰的绝技就要发动。蜂后若能抢在它之前行动，也许就不用承受这一击。','将军先攻，蜂后紧接着用蜜糖急送击倒天鹰。山王从容接手先知，剩下的指挥家已经挡不住第二轮进攻。'],
  ['群星初醒','敌方的治疗马上就到。让群星萌动先打倒鹿灵，再由另一位伙伴收尾。','先知抢到我方第一动，群星萌动打倒鹿灵。没有万木回春，织星者的天河共鸣正好把另外两位一起带走。'],
  ['开场别敲鼓','先盯住惊雷大鼓师。让白昼君王走到可以直接瞄准它、又比影豹先动的位置。','正午王座压低鼓师的生命，影豹赶在鼓师出招前补上踏影。指挥家接着带走仙鹤，第二轮便可专心围攻山灵。'],
  ['织星者先行','烛天龙先打时，火光都落在大兜身上。试试让另一位伙伴先削弱全体。','织星者先铺开天河共鸣，烛天龙随即打倒圣使。缺少持续治疗的对手只能分头应战，角王到第四轮也挡不住烛光。'],
  ['余烬留给谁','天凰晚一点出手也无妨。让圣使先治疗，给孔雀王一次受击蓄气的机会。','圣使先治疗，孔雀王接到翻潮奇袭后用百花开屏打倒斥候。天凰最后铺开灼烧，余烬在下一轮解决穿行者。'],
  ['蝶翼护航','门卫和炎狐的出手次序很关键。让门卫先解决白昼君王，炎狐去找将军。','蝶后起手消耗，紧接着门卫带走君王。炎狐把绝技留给将军，蝶后在第二轮补上治疗，队伍撑到了终局。'],
  ['掠过云巅','若炎狐先动，后面的攻击就赶不上旅者的治疗。让领航员对全场发起第一击。','领航员先带走日华。守钟人打中炎狐，使它及时放出赤霞焚野，旅者来不及使用口袋丰收。'],
  ['指挥棒向南','指挥家第一拍落在炎狐身上，会帮它攒满气势。把旋律引到堡主那一路。','指挥家移向下路，起拍改打堡主。炎狐使出普攻，反倒让日华能立刻开屏，剩下两位伙伴逐个解决守敌。'],
  ['赶在潮水前','七重潮汐一来，队友就危险了。让信使抢先找到赤珊瑚龙。','信使到了上路前排，第一个出手，用月食偷光直接带走珊瑚龙。龙皇解决盘羊，下一轮再与信使合拍。'],
  ['春眠别太早','前排很快就会遭到雷击。让门卫先打出灼烧，等对方回手之后再施放春眠摇篮。','门卫顶住角王的雷击，蝶后后手治疗。伞姬补掉影豹，接下来两轮，灼烧陆续带走穿行者和角王。'],
  ['一封急信','这一封信要送到仙鹤那里。谁能在孔雀王之前，先把它的生命压下来？','邮差到中路，一开始就把信交给仙鹤。日华和孔雀王先后开屏，让最危险的两位对手在第一轮离场。'],
  ['篱笆与鲸','斥候专找有护盾的对手。让鲸王先发动深海回声，堡主随后盯住猎手。','鲸王先招来翻潮奇袭，堡主躲开这一击，再用青叶篱笆击倒猎手。全队扛过了伯爵的群攻。'],
  ['赶在长夜前','如果第一下就打在长夜引路人身上，全队的气势都会受损。让萤光先亮起来。','引路使抢先使出星火接力。对方只用出鬼火，伙伴得以保住气势。第二轮龙皇一次击倒两人，麒麟补上最后一击。'],
  ['让山王挡路','斥候太脆弱，撑不住松果和竹节掌的夹击。让耐打的伙伴接手下路。','山王转到前面，挺过两次攻击并解决旅者。斥候把绝技转给天鹰，领航鳐击倒伞姬，守钟人孤立无援。'],
  ['熔心迎浪','保住能持续输出的两只火系伙伴。让穿行者走到最前，直面下路的水系对手。','穿行者率先缠住领航鳐，也替队友吃下门卫的攻击。天凰留下的灼烧解决两人，穿行者再拿下最后一个目标。'],
  ['先唱后开屏','对方天凰的群攻很危险。在它开出丹霞万里之前，先用一曲长夜极光。','歌者抢先解决珊瑚龙。日华在后排撑过群攻，再用旭日开屏反击。第二轮，指挥家和山王一起处理天凰。'],
  ['雪上足迹','猎手擅长追击刚刚行动过的敌人。谁最先出手？要在它的同伴行动之前追上去。','盘羊出手之后，猎手马上用踏雪无痕追击。大兜把万钧一闪留给领航员，龙皇保住生命，独自完成最后两轮。'],
  ['撑伞的时机','若治疗太早，鲸王会撑不住后续攻击。让珊瑚龙替伞姬先走一步。','珊瑚龙受击后抢先卷浪，鲸王也吃到鼓声。伞姬这才施放庇佑，保住全队，第三轮再用虹泡送走炎狐。'],
  ['开席两次','伯爵要赶上第一轮的群攻，才能在第二轮再开一次盛宴。试试和最早行动的那位换换。','伯爵提到下路前排，两轮各开一次莓果盛宴。队友先后清理被削弱的敌人，最后由大兜击倒引路使。'],
  ['闪电向南','猎手的身板承受不了龙皇的连击。把万钧一闪移到能直接对上龙皇的那一路。','大兜接下裂空，立刻用万钧一闪回击，龙皇当场离场。猎手保住生命，第二轮抢在鹿灵再次治疗前完成追击。'],
  ['开屏正中央','蜂后独占一行，拿群攻去打它有点可惜。找一处能让开屏同时打中三人的位置。','孔雀王来到中路，把百花开屏分给门卫、穿行者和蝶后。门卫与蝶后立即离场，盘羊接下来就能安心行动。'],
  ['麒麟换道','先带走会治疗的旅者，再想想上路谁只差一次受击，便能把全场气势压下来。','麒麟前移击倒旅者，引路人接到叶羽，气势正好满格。长夜默咒一出，醒狮只能普攻，全队撑到第二轮。'],
  ['竹叶挡雷','第一道闪电会落在引路使身上。让守钟人在它落下前先动，帮队友多撑过一击。','守钟人抢先施放万竹听风。引路使挡住万钧一闪，成功留到星火接力，队伍终于有机会撑过伯爵的盛宴。'],
  ['把钟倒拨','报时官的位置太危险。换到大兜瞄准的那条路，让角王抵住中路的攻击。','角王挡下鼓声与萤光。报时官则接在大兜之后击倒守钟人，司书紧跟着解决醒狮，五位伙伴都能坚持到最后。'],
  ['泼墨封伞','伞姬出招前，我方有两次行动。让司书拿到第二次机会。','司书站到上路，在晴光庇佑来临前击倒伞姬。圣使接过山灵的进攻，司书留到第二、三轮逐个收尾。'],
  ['潮汐救信','邮差受不住开场连续两击。看看织星者那一列，谁能一出手就打到它和蝶后？','珊瑚龙率先用七重潮汐带走一整列。邮差免去第二次受击，天凰、报时官和孔雀王便能接力清场。'],
  ['长明灯慢一步','让灯火稍晚一点再亮。若歌者先用碎冰，第一轮就没有机会放出长夜极光。','烛天龙在下路退后一格，等歌者出过手再施放长明千灯。织星者接着打倒歌者和伯爵，全队得以围攻鲸王。'],
  ['借风给花冠','孔雀王接不住两次连续攻击。找一个能替它站在上路最前面、又能及时开盾的伙伴。','领航鳐替孔雀王扛住猎手与炎狐，借风满帆先削弱猎手。孔雀王、信使、龙皇接连得手，第二轮就能结束。'],
  ['晨光先归巢','第一下飞信会送给鲸王恰好够用的气势。换成不攻击对手的招式开场。','仙鹤以扶光归巢开局，鲸王只能喷水。邮差受击后凑足气势，队友相继解决影豹、鲸王和引路使。'],
  ['迟到的丰收','第一轮的潮汐会撞上一整列。找个伙伴顶上前线，等浪退下去，再轮到旅者回补。','穿行者在前排牵制守钟人。角王和穿行者扛过七重潮汐，旅者随即开出口袋丰收，第二轮角王便有机会反击。'],
  ['花火照冰川','狼王出手前，要让它挨一次攻击再吃到灼烧。谁能一招点燃它和指挥家？','醒狮的花火同时打到两人，龙君再补一颗水珠。狼王倒在灼烧里，第四轮角王也被最后一簇火花带走。'],
  ['挡住第一颗星','旅者挨不住麒麟开场的绝技。让鼓师替它接招，也让司书抢先拿下织星者。','鼓师移到上路中排。司书率先解决织星者，鼓师接下麒麟一击并反击。旅者有机会治疗，第二轮全员存活。'],
  ['黎明前的鼓声','日华挨过鼓声就撑不住群星萌动。让能把这次受击化成治疗的伙伴接手中路。','引路使被鼓声击中后立即发动星火接力。日华留在上路后排，挺过群攻后打倒麒麟，最后一轮与指挥家合力收尾。'],
  ['群星入梦','盘羊必须躲过第一击，还得赶在烛天龙行动前吸取气势。让两条龙中更耐打的那位来替它挡路。','龙皇挡下万竹听风。盘羊从下路抢先击倒烛天龙，珊瑚龙接着带走信使。第二轮鲸王和旅者结束了这场终局。']
];

;
'use strict';
// A check is a partial battle. Both sides have fixed health and energy.
// Slots use the normal party numbering, including the mirrored red field.
// Neither current progression, luck, nor save preferences change the answer.
const SLATE_BOOKS=[
  ['青芽初局','grove','两位伙伴，先学会看横行。'],
  ['海风落子','reef','同一排里，谁该站在最前？'],
  ['熔谷争先','forge','把关键的绝技提到前面。'],
  ['雪线营救','snowNight','看清余下的生命和气势。'],
  ['钟楼棋会','townNight','五位伙伴，一次交换。'],
  ['云端终盘','astral','仔细推演最后一个回合。']
];
const slateBook=i=>Math.floor(i/8);
const slateCount=(book,s=S)=>s.slates.filter(i=>slateBook(i)===book).length;
const slateTitle=i=>'第 '+(i+1)+' 局';
const slateSpot=i=>(['上','中','下'][Math.floor(i/3)]+'路'+['后','中','前'][i%3]+'排');
const slateCrew=(board,side,move=null)=>{
  const flip=spot=>!move?spot:move[0]===spot?move[1]:move[1]===spot?move[0]:spot;
  return (side?board.red:board.blue).map(([id,slot,mp,pct])=>{
    const u=unit(id,{lv:30,t:2},side?slot:flip(slot),side,null,{energy:mp});
    u.hp=Math.max(1,Math.round(u.max*pct/100));u.crit=0;
    return u;
  }).sort((a,b)=>ORD.indexOf(a.slot)-ORD.indexOf(b.slot));
};
function slateSetup(b,i,move){
  const rules={rounds:b.rounds,safe:b.safe};
  const enc={kind:'slate',name:'一手破阵',code:String(i+1),title:SLATE_BOOKS[slateBook(i)][0],
    scene:SLATE_BOOKS[slateBook(i)][1],lv:30,i,move:move?.slice()||null,guard:-1,rules,fixed:{rules},
    skillTip:move?'换位推演　·　'+(rules.safe?'不可减员':'在时限内击败对手'):'原阵试演　·　观察谁先倒下、谁没来得及出招',
    enemies:slateCrew(b,1)};
  return {team:slateCrew(b,0,move),enc};
}
// Record a short comparison of what actually happened with each placement.
// This simulation has no UI observer, resources, or rewards.
function slateLine(b,i,move,detail=false){
  const {team,enc}=slateSetup(b,i,move),duel=new Duel(team,enc,1);
  const actions=[];
  if(detail)duel.observe=e=>{
    if(!['move','skip'].includes(e.type))return;
    const u=duel.get(e.actor),target=duel.get(e.target);
    const hit=e.effects.filter(t=>t.type==='hit').map(v=>duel.get(v.key).id);
    const removed=e.fallen.map(k=>duel.get(k)?.id);
    actions.push({round:duel.round,side:u.side,id:u.id,slot:u.slot,skill:e.skill||'未能出手',
      target:target?.id,hit,removed,kind:e.type});
  };
  const result=duel.run();
  return {win:result.win,round:result.round,actions,losses:duel.losses,
    left:duel.team(0).length,right:duel.team(1).length,reason:result.reason};
}
function slateSwaps(b){
  const filled=new Set(b.blue.map(u=>u[1])),moves=[];
  for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)if(filled.has(i)||filled.has(j))moves.push([i,j]);
  return moves;
}

;
'use strict';
const slateBg=k=>'style="--chess:url(\''+sceneURL(SLATE_BOOKS[k][1])+'\')"';
const slateName=i=>SLATE_NOTES[i][0];

const slateSolved=i=>S.slates.includes(i);
const slateGift=i=>({coin:250+slateBook(i)*50,fruit:3,...(i%8===7?{shard:3}:{})});
const slateNext=i=>range(SLATES.length).map(n=>(n+i+1)%SLATES.length).find(j=>!slateSolved(j));
const slateLead=i=>SLATES[i].blue[0][0];
function slateHeader(extra){
  return `<header class="rgHeader chessHeader">
    ${roundBtn('back','back','返回','dark')}${art('rune3')}<h1>一手破阵</h1>
    ${roundBtn('help','slateHelp','破阵说明','dark')}${extra}
    ${roundBtn('close','close','回到场景','dark')}</header>`;
}
function slateHelp(){
  popup('只换两格，扭转战局',`<div class="seaHelp">
    <section>${art('formation')}<div><h3>先看原阵</h3><p>我方在左，对手在右。每局原阵都会输。可以先点「原阵试演」，找出哪次攻击让队伍陷入困境。</p></div></section>
    <section>${art('rune3')}<div><h3>只走一步</h3><p>把我方一位伙伴移到空位，或和队友交换。点选或拖动都可以。每局只有一组正确换位。撤销和重试不限次数，提示会先讲思路，再标出两格。</p></div></section>
    <section>${art('rune1')}<div><h3>残阵的规则</h3><p>双方统一 30 级最终形态，伤害固定，没有暴击。绿条代表剩余生命，蓝条代表气势。数字越小越先动。普攻和受击各加 25 气势，满 100 就能施放绝技。</p></div></section>
    <section>${art('rune4')}<div><h3>看看哪里不同</h3><p>点击敌人或选中伙伴可查看招式。战后能比较两种摆法的出手顺序，或逐招回放。首胜获得补给，48 局全部解开可佩戴「云海棋圣」。</p></div></section>
    </div>${btn('开始推演','dismiss','btn gold')}`,'wider');
}
Pages.slates=d=>{
  const next=slateNext(-1);
  d.book??=next==null?0:slateBook(next);
  const k=d.book,[title,,sub]=SLATE_BOOKS[k];
  const volumes=SLATE_BOOKS.map(([name,bg],index)=>btn(`<i style="background-image:linear-gradient(90deg,#091a38c9,#092d4888),url('${sceneURL(bg)}')"></i>
    <div><b>${name}</b><small>${slateCount(index)} / 8</small></div>${meter(slateCount(index),8,'xp')}`,'slateVol:'+index,'chVol '+(index===k?'active':''),'aria-pressed="'+(index===k)+'"')).join('');
  const cards=range(8).map(j=>{
    const i=k*8+j,b=SLATES[i],id=slateLead(i),ready=slateSolved(i);
    return btn(`<small><i>${pad(i+1)}</i>${ready?tag('已解','good'):tag(b.blue.length+' 对 '+b.red.length)}</small>
      <div>${art(ppic(id,2))}</div><strong>${slateName(i)}</strong>
      <span>${b.rounds} 回合${b.safe?'　全员存活':'　限时取胜'}</span>`,'slateOpen:'+i,'chTile '+(ready?'clear':''),'aria-label="'+slateTitle(i)+' '+slateName(i)+'"');
  }).join('');
  return `<section class="chessPlace" ${slateBg(k)}>
    ${slateHeader('<span>棋谱收藏　<b>'+S.slates.length+' / '+SLATES.length+'</b></span><div class="spacer"></div>'+btn('破阵课堂','page:puzzles','btn muted small')+btn('玩法说明','slateHelp','btn small'))}
    <div class="chRoom chShelf">
      <aside><div class="chMotto">${art('rune4')}<b>六卷棋谱</b></div>${volumes}</aside>
      <article class="chIvory">
        <div class="between"><h2>${title}</h2><p>${sub}　每局只换一次站位。</p>${btn('出手规则','tactHelp','btn small muted')}</div>
        <div class="chCards">${cards}</div>
        <div class="between chEnd">
          <p>${art('trophy')}${next==null?'六卷全部解开。到个人资料里佩戴「云海棋圣」吧！':'本卷已解 '+slateCount(k)+' / 8　·　六卷均可自由挑战，首胜获得补给。'}</p>
          ${next==null?btn('佩戴称号','page:profile','btn gold'):btn('继续第 '+(next+1)+' 局 '+glyph('right',21),'slateOpen:'+next,'btn gold glint')}
        </div>
      </article>
    </div>
  </section>`;
};
function slateOwn(k){
  const d=current().data,b=SLATES[d.i],u=slateCrew(b,0,d.move).find(v=>v.slot===k);
  if(d.move){
    if(!u)return toast('本局只能走一步。想换其他位置，可先撤销。');
    d.focus=d.focus===u.id?null:u.id;refresh();return;
  }
  if(d.sel!=null)return moveSlate(d.sel,k);
  if(!u)return toast('先选我方一位伙伴。');
  d.sel=d.focus=u.id;refresh();
}
function moveSlate(id,k){
  const d=current().data,b=SLATES[d.i];if(d.move||k<0||k>8)return;
  const v=b.blue.find(u=>u[0]===id);if(!v)return;
  if(k===v[1]){d.sel=d.focus=null;refresh();return}
  d.move=[v[1],k];d.sel=null;d.focus=id;d.last=null;
  Music.fx('tap');refresh();
}
function slateUndo(){
  const d=current().data;
  Object.assign(d,{move:null,focus:null,sel:null,last:null,marks:false});refresh();
}
function slateTip(){
  const i=current().data.i,[name,clue]=SLATE_NOTES[i];
  const star=slateLead(i);
  popup('思路提示　·　'+name,`<div class="chClue">
    <div>${art(ppic(star,2))}<b>${pname(star,2)}</b></div>
    <p>${clue}</p>
  </div>
  <p class="tip">标出答案会复原当前摆法。可以反复尝试，不影响奖励。</p>
  <div class="buttons">${btn('标出答案','slateShow','btn muted')}${btn('让我试试','dismiss','btn gold')}</div>`,'wider');
}
function slateShow(){
  dismiss();
  const d=current().data;
  Object.assign(d,{move:null,focus:null,sel:null,last:null,marks:true});
  refresh();
}
function slateOrder(){
  const d=current().data,{team,enc}=slateSetup(SLATES[d.i],d.i,d.move);
  const duel=new Duel(team,enc,1);
  duel.next();
  const list=duel.order.map((key,j)=>{
    const u=duel.get(key);
    return `<div class="chSeq ${u.side?'isRed':''}">
      <i>${j+1}</i>${art(unitPic(u))}<span><b>${titleOf(u)}</b><small>${u.side?'对手':'我方'} ${slotNum(u.slot)} 号　气势 ${u.mp}</small></span>
    </div>`;
  }).join('');
  popup('第一回合的出手顺序',`<p class="tip">${duel.initiative?'对手':'我方'}先行动，轮流出手。伙伴若先离场或被冰封，就会跳过这一步。</p>
    <div class="chSequence">${list}</div>
    <div class="buttons">${btn('回到棋局','dismiss','btn gold')}</div>`,'wider');
}
function slateCompare(){
  const d=current()?.data;
  if(!d?.move)return;
  const b=SLATES[d.i],l=slateLine(b,d.i,null,true),r=slateLine(b,d.i,d.move,true);
  const mark=x=>[x?.side,x?.id,x?.skill,x?.target,x?.removed?.join('/')].join(',');
  const first=range(Math.max(l.actions.length,r.actions.length)).find(k=>mark(l.actions[k])!==mark(r.actions[k]));
  const panel=(result,label)=>`<article>
    <h3>${label}　·　${result.win?'破阵成功':result.reason||'队伍离场'}</h3>
    ${result.actions.map((a,k)=>{
      const target=a.kind==='skip'?'本次行动跳过':a.removed.length?'离场 · '+a.removed.map(id=>pname(id,2)).join('、'):
        a.hit.length?'命中 · '+a.hit.map(id=>pname(id,2)).join('、'):'治疗或支援';
      return `<div class="chMoment ${k===first?'chHighlight':''}"><i class="${a.side?'isRed':''}">${a.side?'红':'蓝'} ${a.round}</i>
        ${art(ppic(a.id,2))}
        <div><strong>${pname(a.id,2)} · ${a.skill}</strong><small>${target}</small></div></div>`;
    }).join('')}
  </article>`;
  popup('两阵对照',`<p class="tip">${first==null?'两种摆法的出手和目标相同。':'第一处出招或目标变化在第 '+(first+1)+' 步，已用金色标出。'}　数字代表回合数。</p>
    <div class="chReview scroll">${panel(l,'原阵')}${panel(r,'换位后')}</div>
    <div class="buttons">${btn('返回','dismiss','btn gold')}</div>`,'wider chessPop');
}
function slateStart(changed){
  if(current()?.name!=='slate'||F)return;
  const d=current().data;if(changed&&!d.move)return;
  const {enc,team}=slateSetup(SLATES[d.i],d.i,changed?d.move:null);
  startBattle(enc,team,1);
}
function finishSlate(f,result){
  const enc=f.enc,i=enc.i,d=current().data;
  const demo=!enc.move,win=!demo&&result.win,first=win&&!slateSolved(i);
  const pack=slateGift(i),id=slateLead(i);
  if(!demo){d.tries++;d.last={win,round:result.round}}
  if(first){
    S.slates.push(i);addItems(pack);
    message('解开「'+slateName(i)+'」　·　一手破阵 '+S.slates.length+' / 48');
    saveData();
  }
  const title=demo?'原阵试演':win?'破阵成功':'再想一步';
  const tip=win?SLATE_NOTES[i][2]:demo?'这正是需要改变的局面。看看是谁赶不上出手，或是谁替队友接下攻击。试着移动一位伙伴，改变攻击目标和行动先后。':
    result.reason==='需全员存活'?'有伙伴提前离场。看看对手打中了谁，试着用另一位伙伴分担伤害，或让治疗提早行动。':
    result.reason?'对手还剩 '+f.duel.team(1).length+' 位。试着换一个出手顺序，别让对方赶在你前面治疗或发动绝技。':
    '这一步没能反超。试试把最危险的敌人留给克制它的伙伴，或让守卫顶到前面去。';
  const next=win?slateNext(i):null;
  const state=win?!first?'已解过本局，本次不重复发放奖励。':'首胜补给已放入背包。':
    demo?'试演不消耗物品，不计入破阵进度。':'可查看两阵对照，或回到棋局再试一次。';
  const outcome=el('result');outcome.hidden=false;
  outcome.innerHTML=`<div class="resultPanel chResult ${win?'':'defeat'}">
    <div class="resultCrest">${art(win?'rune4':'rune3')}<h1>${title}</h1></div>
    <div class="resultCaption">${slateTitle(i)}　·　${slateName(i)}　·　${result.round} 回合${demo?'':'　·　第 '+d.tries+' 次推演'}　·　${win?'已解 '+S.slates.length+' / 48':result.reason||'我方离场'}</div>
    <div class="resultStory"><div>${art(ppic(id,2))}<b>${win?'破阵心得':'棋局笔记'}</b></div><p>${tip}</p></div>
    ${first?items(pack,'mini'):''}
    <p class="tip">${first&&S.slates.length===48?'六卷棋谱全部解开！已获得称号「云海棋圣」。':state}</p>
    <div class="buttons">
      ${btn('返回棋局','bt:return','btn muted')}
      ${btn('战况','bt:report','btn muted')}
      ${!demo?btn('两阵对照','slateCompare','btn'):''}
      ${win?btn(next==null?'返回棋谱':'下一局','bt:next','btn gold big'):btn(demo?'动手破阵':'再试一次','bt:adjust','btn gold big')}
    </div>
  </div>`;
  Music.fx(win?'win':'tap');
}
function exitSlateBattle(action){
  const i=F.enc.i,done=F.finished;
  leaveBattle();
  if(done&&action==='adjust')return slateUndo();
  if(done&&action==='next'){
    const j=slateNext(i);
    if(j==null)return previous();
    slateOpen(j,true);
  }
}
function slateKeys(e){
  if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing||!['slates','slate'].includes(current()?.name))return false;
  const k=e.key.toLowerCase(),menu=current().name==='slates',d=current().data;
  let action=null;
  if(k==='arrowleft'||k==='arrowright'){
    const dir=k==='arrowleft'?-1:1;
    action=()=>menu?ACT.slateVol((d.book+6+dir)%6):ACT.slateStep(dir);
  }else if(!menu){
    if(k==='z')action=slateUndo;
    if(k==='h')action=slateTip;
    if(k===' '&&e.target.tagName!=='BUTTON')action=()=>slateStart(!!d.move);
    if(/^[1-9]$/.test(k))action=()=>slateOwn(ORD[Number(k)-1]);
  }
  if(!action)return false;
  e.preventDefault();if(!e.repeat)action();return true;
}
Object.assign(ACT,{
  slateOpen,slateHelp,slateUndo,slateShow,slateStart,slateOrder,slateHint:slateTip,slateCompare,
  slateVol:k=>{current().data.book=k;refresh()},
  slateStep:dir=>slateOpen((current().data.i+dir+SLATES.length)%SLATES.length,true),
  ownSlate:slateOwn,
  foeSlate:k=>{
    const d=current().data,u=SLATES[d.i].red.find(p=>p[1]===k);if(!u)return;
    d.focus=d.focus===u[0]?null:u[0];d.sel=null;refresh();
  }
});
function slateOpen(i,replace=false){
  if(!SLATES[i])return;
  const page=stack.at(replace?-2:-1);if(page?.name==='slates')page.data.book=slateBook(i);
  openPage('slate',{i,sel:null,focus:null,move:null,marks:false,last:null,tries:0},replace?'replace':'push');
}
function slateCells(d,crew,foe){
  const b=SLATES[d.i],chosen=d.sel;
  return `<div class="chBoard ${foe?'foeGrid':''}">${range(9).map(j=>{
    const k=foe?Math.floor(j/3)*3+2-j%3:j,u=crew.find(v=>v.slot===k);
    const active=u&&chosen===u.id,studied=u&&d.focus===u.id,marked=!foe&&!d.move&&d.marks&&b.answer.includes(k);
    const attr=(foe?'敌方':'我方')+slotNum(k)+'号位　'+(u?pname(u.id,2)+'，生命'+u.hp+'，气势'+u.mp:'空位');
    const cls='chCell '+(u?'taken':'gap')+(active?' selected':studied?' inspected':'')+
      (marked?' helpGlow':'')+(!foe&&d.move?.includes(k)?' shifted':'');
    const handle=foe?'foeSlate:'+k:'ownSlate:'+k;
    const drag=!foe&&u&&!d.move?' data-drag="'+u.id+'"':'';
    const move=!foe&&!u&&chosen!=null;
    return btn(`<i class="chNo">${slotNum(k)}</i>${u?`${attribute(u.e,'mini')}${art(ppic(u.id,2),'chPiece')}
      <strong>${pname(u.id,2)}</strong>
      <div class="chBars">${meter(u.hp,u.max,'hp')}<small>${Math.round(100*u.hp/u.max)}%</small>${meter(u.mp,100,'energy')}<small>${u.mp}</small></div>`:move?glyph('plus',28):'<i class="chDiamond"></i>'}`,handle,cls,'data-cell="'+k+'" aria-label="'+attr+'"'+drag+(foe&&!u?' disabled':''));
  }).join('')}</div>`;
}
function slateInfo(d,focus){
  const b=SLATES[d.i];
  if(!focus)return `<div class="chThink">
    ${art('rune3')}
    <h2>换位一次</h2><p>移到空格<br>或与队友交换。</p>
    <div><b>绿色　剩余生命</b><b>蓝色　当前气势</b></div>
    <small>点精灵查看绝技<br>数字越小越先出手</small>
    </div>`;
  const spec=SPECIES[focus.id];
  return `<div class="chInspect">
    <strong>${attribute(focus.e,'mini')}${titleOf(focus)}</strong>
    <small>${focus.side?'敌方':'我方'} · ${spec.role}　气势 ${focus.mp}</small>
    ${art(unitPic(focus))}
    <div class="chLife">生命 ${focus.hp} / ${focus.max}</div>
    <h3>${spec.skill}</h3><p>${spec.effect}</p>
    </div>`;
}
function slateCall(d){
  if(d.move){
    const name=pname(SLATES[d.i].blue.find(v=>v[1]===d.move[0])[0],2);
    return `<b>${name}　${slotNum(d.move[0])} 号 → ${slotNum(d.move[1])} 号</b><p>${d.last?'已推演。可以对照原阵，或撤销后再走一步。':'已完成这一步。开战验证，或撤销后重新选择。'}</p>`;
  }
  if(d.marks)return '<b>看两处金色标记</b><p>选择标记中的我方伙伴，再点另一格。也可以拖过去。</p>';
  if(d.sel!=null)return '<b>已选中 '+pname(d.sel,2)+'</b><p>点我方另一格换位。再点它一次取消选择。</p>';
  return '<b>每局仅有一组正确换位</b><p>点选或拖动我方伙伴。想先看看哪里出了问题，可以试演原阵。</p>';
}
Pages.slate=d=>{
  const b=SLATES[d.i],blue=slateCrew(b,0,d.move),red=slateCrew(b,1);
  const lead=speedOf(blue)>=speedOf(red)?0:1;
  const board=(units,side)=>`<article class="chHand ${side?'chRed':''}">
    <div class="chFaction"><h2>${side?'对手':'我方'}</h2>
      <span>先手值 ${speedOf(units)}</span>${side===lead?'<b>先手</b>':''}
      <div class="spacer"></div><small>${side?'前排　→　后排':'后排　→　前排'}</small></div>
    ${slateCells(d,units,side)}
    </article>`;
  const focus=blue.concat(red).find(u=>u.id===d.focus);
  const pageTools=`<span>${slateTitle(d.i)}　·　<b>${slateName(d.i)}</b>　${slateSolved(d.i)?'已解':''}</span>
    <div class="spacer"></div>${btn('出手顺序','slateOrder','btn muted small')}
    ${roundBtn('left','slateStep:-1','上一局 [←]','dark')}<b>${d.i+1} / 48</b>${roundBtn('right','slateStep:1','下一局 [→]','dark')}`;
  return `<section class="chessPlace chPlay" ${slateBg(slateBook(d.i))}>
    ${slateHeader(pageTools)}
    <div class="chRoom chArea">
      ${board(blue,0)}
      <div class="chCenter">
        <div class="chGoal"><small>过关目标</small><h2>${b.rounds} 回合内获胜</h2><b>${b.safe?'必须全员存活':'允许伙伴离场'}</b></div>
        <div class="chIvory chStudy">${slateInfo(d,focus)}</div>
        <div class="buttons">${btn('思路提示','slateHint','btn gold')}${btn('原阵试演','slateStart:0','btn muted')}</div>
      </div>
      ${board(red,1)}
      <div class="chBar">
        ${btn(glyph('undo',21)+' 撤销','slateUndo','btn muted',disable(!d.move&&d.sel==null&&!d.marks&&d.focus==null))}
        <div class="chCaption">${slateCall(d)}</div><div class="spacer"></div>
        ${d.last&&d.move?btn('两阵对照','slateCompare','btn'):btn('破阵说明','slateHelp','btn')}
        ${btn('开始推演 '+glyph('play',20,'filled'),'slateStart:1','btn gold big '+(d.move?'glint':''),disable(!d.move))}
      </div>
    </div>
  </section>`;
};

;
'use strict';
// An explicit, finite list of gallery entry points. A fragment cannot issue
// a game action. Sessions from this list never load or write the save slots.
const TRY_PORTS={
  start:[-1],bay:[0,'adventure'],sail:[1,'prologue'],master:[2,'dex'],
  plaza:[-1],grove:[0,'',1],map:[2,'map'],adventure:[0,'adventure'],starry:[2,'',4,true],
  constellation:[0,'starsBook',0,true],clue:[2,'tales'],guide:[-1,'finder'],
  team:[2,'formation'],pets:[2,'pets'],study:[2,'study'],duet:[2,'duet'],gate:[2,'gates'],
  skill:[2,'skill'],legend:[2,'legend'],slate:[-1,'slates'],tower:[2,'trials'],puzzle:[0,'puzzles'],flight:[2,'flight'],
  titan:[2,'titans'],bracket:[2,'cup'],ring:[-1,'ring'],versus:[-1,'spar'],
  mail:[2,'post'],field:[0,'home'],cabin:[2,'cabin'],tunes:[-1,'concert'],fish:[0,'fishing',2],
  picnic:[2,'camp'],photo:[2,'studio'],labyrinth:[2,'labyrinth'],tide:[2,'chart'],
  voyage:[2,'tideLog'],pair:[2,'friends'],relay:[2,'relay'],room:[-1,'lounge']
};
const TRY_CHOICES=['bay','sail','master'];
function startTryout(){
  const fragment=location.hash;
  if(!fragment.startsWith('#try/'))return loadData();
  const key=fragment.slice(5);
  const route=Object.hasOwn(TRY_PORTS,key)?key:'start';
  const [index,page,area=0,night=false]=TRY_PORTS[route];
  tryout={route,index,page};
  document.title='临时试玩 · 星铃奇旅';
  const init=index<0?startingData():validateData(JOURNEY_STARTS[index]);
  if(index>=0){
    init.name=BOARDING_ROUTES[index][2];init.look=index;init.goal=index===1?'tide':'';
    init.log=['从「'+BOARDING_ROUTES[index][0]+'」开始了一次临时试玩。'];
    init.settings={...startingData().settings};
  }
  init.area=area;init.night=night;
  rollover(init);return init;
}
function tryoutScene(){
  const page=tryout.page;
  switch(page){
    case undefined:case '':break;
    case 'prologue':case 'chart':openPage('map');voyageEntry();break;
    case 'duet':openPage('formation');ACT.seekDuet(1);break;
    case 'tales':openPage('map');ACT.taleBook();break;
    case 'skill':openPage('dex',{id:46,form:2,tab:12});ACT.stage(46,2,0);break;
    case 'labyrinth':openPage('mazes',{z:0});ACT.mazeOpen(0);break;
    case 'relay':openPage('friends');palWatch();break;
    case 'gates':openPage('gates',{e:3});break;
    case 'studio':openPage('studio');ACT.photoGroup();break;
    default:openPage(page);
  }
}
function tryoutSettings(){
  return `<div class="saveInfo">
    <h3>${glyph('compass',21)}　临时试玩</h3>
    <p class="tip">本次进度只在这一页中保留。</p>
    <p>刷新或关闭页面后，试玩进度会重置。想继续玩，可以导出存档，在正式旅程里导入。请先备份要替换的旅程。</p>
    <div class="buttons">${btn('离开试玩','tryExit','btn muted')}${btn('导出存档','exportSave','btn gold')}</div>
  </div>`;
}
function exitTryout(){
  if(!tryout)return;
  ask('回到正式旅程？',`<p>本次试玩尚未写入浏览器。离开后页面会重新加载，回到正式旅程。需要保留试玩进度时，请先导出。</p>${btn('导出当前进度','exportSave','btn small')}`,()=>{
    try{history.replaceState(null,'',location.href.split('#')[0])}catch{location.hash=''}
    location.reload();
  },'回到正式旅程','继续试玩');
}
function tryoutPanel(){
  popup('临时试玩',`<div class="tryBlurb">${art('compass')}<p>本页不会读取或更改三份正式旅程。可以自由探索，离开前可导出一份存档。刷新后，本页会回到开始试玩时的进度。</p></div>
    <div class="buttons">${btn('继续试玩','dismiss','btn muted')}${btn('导出存档','exportSave','btn')}${btn('离开试玩','tryExit','btn gold')}</div>`,'wider');
}
function openTryout(index){
  const key=TRY_CHOICES[index];if(!key)return;
  window.open(location.href.split('#')[0]+'#try/'+key,'_blank','noopener,noreferrer');
}
Object.assign(ACT,{openTryout,tryExit:exitTryout,tryInfo:tryoutPanel});

;
'use strict';
function beginJourney(){
  useData(startTryout());
  sizeGame();window.addEventListener('resize',sizeGame);
  document.body.classList.toggle('reduced',S.settings.reduced);
  scene(S.area);requestAnimationFrame(worldTick);
  if(tryout)tryoutScene();
  else if(location.hash==='#together')openPage('lounge');
  const cover=el('cover');
  Promise.race([
    Promise.all(['town',lookKey(),wornKey(S.followed,S.pets[S.followed].t),'go','logo',sceneArt(S.area)].map(k=>{
      const a=new Image();a.src=pathOf(k);return a.decode().catch(()=>null)
    })),new Promise(ok=>setTimeout(ok,1800))
  ]).then(()=>{
    cover.style.opacity=0;cover.style.pointerEvents='none';
    setTimeout(()=>{
      cover.hidden=true;
      if(storageWarning)toast(storageWarning);
      else if(tryout)toast('临时试玩 · 进度仅留在本页，可在设置中导出。','compass');
    },420);
  });
  setInterval(()=>{
    if(S.day.date!==dayKey()){
      rollover();saveData();if(!current()&&!inBattle())scene();
      if(current()&&!isModal()&&['quests','daily','map'].includes(current().name))refresh();
    }
    if(!current()&&!inBattle()&&!isModal()&&!document.hidden){
      const check=S.nest&&(S.nest.end<=Date.now()||S.nest.wins>=2);
      if(!!check!==!!$('.shortcuts [data-do="page:nest"] .redDot')||
        S.garden.some(g=>g&&g.end<=Date.now())!==!!$('.dock [data-do="page:home"] .redDot'))drawHUD();
    }
  },2000);
}
beginJourney();
