import type { Character, LocationPoint, RouteEvent, RoutePlan } from "@/lib/types";

export const yuanshaoCharacter: Character = {
  id: "yuanshao",
  name: "袁绍",
  styleName: "袁本初",
  era: "东汉末年",
  summary:
    "袁绍出身汝南袁氏，凭借家族声望和个人能力，在东汉末年的乱局中迅速崛起，一度控制冀、青、幽、并四州，成为北方最强大的诸侯。然而官渡一战，胜败易势，就此扭转了他的命运。他最终郁郁而终，其集团也随之瓦解。",
  startYear: 184,
  endYear: 202
};

export const locations: LocationPoint[] = [
  { id: "runan", name: "汝南", x: 18, y: 78 },
  { id: "luoyang", name: "洛阳", x: 33, y: 58 },
  { id: "bohai", name: "渤海", x: 62, y: 24 },
  { id: "jieqiao", name: "界桥", x: 56, y: 32 },
  { id: "yecheng", name: "邺城", x: 52, y: 35 },
  { id: "guandu", name: "官渡", x: 43, y: 50 },
  { id: "cangting", name: "仓亭", x: 49, y: 42 },
  { id: "yecheng_late", name: "邺城（晚期）", x: 52, y: 35 }
];

export const routeEvents: RouteEvent[] = [
  {
    id: "ys_01_runan",
    characterId: "yuanshao",
    locationId: "runan",
    year: "早年",
    title: "汝南袁氏：四世三公的门第",
    mapQuote: "家族的门望，最初的资本。",
    summary:
      "袁绍出身于汝南袁氏，这是一个自东汉中期以来连续四代位居三公的显赫家族。袁绍虽为庶出，但被过继给早逝的伯父袁成，从而获得嫡系身份。凭借家族声望和个人姿仪，他早年便在士林中享有很高声誉。",
    importance:
      "汝南袁氏的门第是袁绍后来迅速聚集政治资源的基础。这是为何他在反董卓时能成为盟主，也为何他始终重视名节、讲究排场。",
    relatedPeople: ["袁术", "何进"],
    keywords: ["四世三公", "门第", "士族", "名望"]
  },
  {
    id: "ys_02_luoyang",
    characterId: "yuanshao",
    locationId: "luoyang",
    year: "189年前后",
    title: "洛阳政局：从士人领袖到出奔诸侯",
    mapQuote: "我剑也未尝不利。",
    summary:
      "东汉末年，袁绍在大将军何进幕下担任重要角色，建议征召外兵进京诛杀宦官。何进被杀后，袁绍率军攻入宫城，尽诛宦官。随后董卓入京，欲废少帝，袁绍当面反对，留下“我剑也未尝不利”之语，随即出奔冀州。",
    importance:
      "洛阳时期是袁绍从朝廷名士转向割据诸侯的转折点。他的出奔标志着对中央权威的彻底放弃，也开启了东汉末年群雄并起的局面。",
    relatedPeople: ["何进", "董卓", "袁术"],
    keywords: ["宦官之乱", "董卓入京", "出奔", "我剑也未尝不利"]
  },
  {
    id: "ys_03_bohai",
    characterId: "yuanshao",
    locationId: "bohai",
    year: "190年前后",
    title: "渤海起兵：反董联盟与冀州争夺",
    mapQuote: "渤海虽小，却是真正的起点。",
    summary:
      "董卓专权后，关东州郡起兵讨伐，袁绍被推为盟主。此时他担任渤海太守，以渤海为根据地向北发展。联盟很快瓦解，袁绍利用谋士逢纪的建议，联合公孙瓒施压，迫使韩馥让出冀州，从而获得了河北最大的地盘。",
    importance:
      "渤海是袁绍从地方太守跃升为一方雄主的起点。夺取冀州是他在乱世中第一次成功的战略行动，奠定了日后称霸河北的基础。",
    relatedPeople: ["韩馥", "公孙瓒", "董卓"],
    keywords: ["反董卓联盟", "渤海太守", "夺冀州", "割据"]
  },
  {
    id: "ys_04_jieqiao",
    characterId: "yuanshao",
    locationId: "jieqiao",
    year: "191—192年间",
    title: "界桥之战：压制公孙瓒",
    mapQuote: "界桥一战，河北归属开始明朗。",
    summary:
      "袁绍占据冀州后，与北方的公孙瓒发生激烈冲突。公孙瓒拥有精锐骑兵“白马义从”，一度兵临冀州。界桥之战中，袁绍部将麴义以强弩步兵击败公孙瓒的骑兵，扭转了战局。此后双方反复拉锯，袁绍逐渐占据上风。",
    importance:
      "界桥之战是袁绍与公孙瓒争夺河北的关键战役。虽然未能彻底消灭公孙瓒，但打破了其不可战胜的神话，为袁绍最终吞并幽州创造了条件。",
    relatedPeople: ["公孙瓒", "麴义"],
    keywords: ["界桥之战", "公孙瓒", "麴义", "河北争夺"]
  },
  {
    id: "ys_05_yecheng",
    characterId: "yuanshao",
    locationId: "yecheng",
    year: "199年前后",
    title: "邺城鼎盛：统一河北",
    mapQuote: "四州在手，天下侧目。",
    summary:
      "经过数年征战，袁绍于建安四年（199年）彻底击败公孙瓒，控制了冀、青、幽、并四州，成为当时地盘最广、兵力最强的诸侯。他将治所设在邺城，广纳谋士（田丰、沮授、审配等）和将领（颜良、文丑、张郃等），声望达到顶峰。",
    importance:
      "邺城时期是袁绍势力的巅峰。此时曹操虽然挟天子以令诸侯，但在实力对比上仍处于劣势。袁绍若能正确决策，本有极大机会统一北方。",
    relatedPeople: ["公孙瓒", "田丰", "沮授", "审配", "郭图", "许攸"],
    keywords: ["河北四州", "邺城", "巅峰", "北方霸权"]
  },
  {
    id: "ys_06_guandu",
    characterId: "yuanshao",
    locationId: "guandu",
    year: "200年",
    title: "官渡之战：优势下的溃败",
    mapQuote: "十万大军南下，却未能渡过黄河。",
    summary:
      "建安五年（200年），袁绍率十余万大军南下，与曹操在官渡对峙。袁绍在兵力、粮草上均占优势，但内部意见分歧（田丰、沮授主张持久战，郭图、审配主张速战），决策反复。许攸因家人犯法被审配惩处，转而投奔曹操，献计火烧乌巢粮草。袁绍军心动摇，张郃等将领倒戈，大军崩溃。",
    importance:
      "官渡之战是汉末三大战役之一，也是袁绍由盛转衰的转折点。此战之后，曹操由弱转强，袁绍再也未能组织起有效的反攻。失败的根本原因在于袁绍的优柔寡断和内部派系斗争。",
    relatedPeople: ["曹操", "许攸", "田丰", "沮授", "郭图", "张郃"],
    keywords: ["官渡之战", "乌巢", "许攸", "粮草", "转折点"]
  },
  {
    id: "ys_07_cangting",
    characterId: "yuanshao",
    locationId: "cangting",
    year: "200—201年间",
    title: "仓亭之战：败后余波",
    mapQuote: "败而不亡，但大势已去。",
    summary:
      "官渡战败后，袁绍退回河北，仍保有四州残部和一定兵力。曹操乘胜追击，双方在仓亭（今山东阳谷一带）再次交战，袁绍又败。此后袁绍士气低落，内部人心离散，再也无力南下。",
    importance:
      "仓亭之战标志着袁绍反攻能力的彻底丧失。虽然他的地盘和人口仍多于曹操，但军事上的连续失败和内部矛盾使他已经无法扭转被动局面。",
    relatedPeople: ["曹操"],
    keywords: ["仓亭之战", "败后", "大势已去"]
  },
  {
    id: "ys_08_yecheng_late",
    characterId: "yuanshao",
    locationId: "yecheng_late",
    year: "202年",
    title: "病逝邺城：继承危机与集团瓦解",
    mapQuote: "身后之事，比战败更致命。",
    summary:
      "建安七年（202年），袁绍在官渡战败的打击下病逝于邺城。他生前偏爱幼子袁尚，但长子袁谭年长有战功，导致继承问题悬而未决。袁绍死后，审配等人伪造遗命立袁尚，袁谭不服，兄弟内讧。曹操趁机逐个击破，袁氏势力于建安十二年（207年）彻底覆灭。",
    importance:
      "袁绍之死不仅是个人生命的终结，也是其集团的崩溃起点。继承问题上的失策——未能确立明确且令众人信服的继承人——直接导致了内部自相残杀，使曹操轻易吞并河北。这一教训常与刘表并论。",
    relatedPeople: ["袁谭", "袁尚", "袁熙", "曹操", "审配"],
    keywords: ["病逝", "继承之争", "袁谭", "袁尚", "集团瓦解"]
  }
];

export const routePlan: RoutePlan = {
  characterId: "yuanshao",
  routeOrder: [
    "ys_01_runan",
    "ys_02_luoyang",
    "ys_03_bohai",
    "ys_04_jieqiao",
    "ys_05_yecheng",
    "ys_06_guandu",
    "ys_07_cangting",
    "ys_08_yecheng_late"
  ]
};

export const quickQuestions = [
  "这一站发生了什么？",
  "为什么这一站对袁绍很重要？",
  "袁绍在这里做对了什么？",
  "袁绍在这里做错了什么？",
  "这件事对曹操有什么影响？",
  "正史和《三国演义》有什么差别？"
];