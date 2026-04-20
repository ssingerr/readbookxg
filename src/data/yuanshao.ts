import type { Character, LocationPoint, RouteEvent, RoutePlan } from "@/lib/types";

export const yuanshaoCharacter: Character = {
  id: "yuanshao",
  name: "袁绍",
  styleName: "袁本初",
  era: "东汉末年",
  summary:
    "他出自高门，起于乱世，曾以河北数州之势压诸侯、逼中原。袁本初的一生，像一柄先声夺人的长剑，光芒最盛时照彻北方，也在官渡风雪里迅速黯淡。",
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
    title: "出身汝南袁氏",
    mapQuote: "高门重望，是我最初的甲胄。",
    summary:
      "袁绍出身于汝南袁氏。袁氏家族自东汉中后期以来长期位居高位，所谓“四世三公”，在士人和官僚体系中拥有极高名望。袁绍虽然并非嫡出，但仍借助家族声望进入政治核心圈层。",
    importance:
      "理解袁绍，首先要理解他的门第。袁绍后来能迅速获得广泛响应，不只是因为个人能力，也因为袁氏的政治资本与社会声望在东汉末年仍然极具号召力。",
    relatedPeople: ["袁术", "何进"],
    keywords: ["四世三公", "门第", "士族", "名望"]
  },
  {
    id: "ys_02_luoyang",
    characterId: "yuanshao",
    locationId: "luoyang",
    year: "189年前后",
    title: "洛阳政局中的关键人物",
    mapQuote: "洛阳一乱，天下便不再属于旧秩序。",
    summary:
      "在东汉末年的洛阳政局中，袁绍已是重要士人领袖之一。他与何进关系密切，在诛宦官问题上立场强硬。何进被杀后，朝廷局势彻底失控，董卓入洛阳，袁绍随后出走，中央政治秩序也由此迅速瓦解。",
    importance:
      "洛阳这一站是袁绍从“朝廷名士”转向“地方诸侯”的起点。离开洛阳，不只是空间上的移动，更意味着他开始脱离东汉中央秩序，走向军政割据的道路。",
    relatedPeople: ["何进", "董卓", "袁术"],
    keywords: ["宦官之乱", "董卓入京", "中央瓦解", "出走"]
  },
  {
    id: "ys_03_bohai",
    characterId: "yuanshao",
    locationId: "bohai",
    year: "190年前后",
    title: "以渤海为起点建立势力",
    mapQuote: "离开朝堂之后，我在渤海重铸旗鼓。",
    summary:
      "袁绍在反董卓联盟时期以渤海为立足点，开始建立属于自己的军政基础。此时他已不再只是名望很高的士族人物，而逐渐成为拥有地盘、军队和追随者的割据势力首领。",
    importance:
      "渤海代表着袁绍真正意义上的起势。这里是他从政治人物转变为地方雄主的关键节点，也是后续争夺河北和北方霸权的出发点。",
    relatedPeople: ["韩馥", "公孙瓒", "董卓"],
    keywords: ["反董卓联盟", "割据起点", "地方势力", "河北布局"]
  },
  {
    id: "ys_04_jieqiao",
    characterId: "yuanshao",
    locationId: "jieqiao",
    year: "191—192年前后",
    title: "界桥之战：与公孙瓒争夺河北",
    mapQuote: "界桥一役，河北归属开始改写。",
    summary:
      "袁绍与公孙瓒在界桥一带激烈对抗。界桥之战是双方争夺河北主导权的关键节点，袁绍一方在此后逐步稳住局面，开始把北方竞争推向“袁绍优势”阶段。",
    importance:
      "界桥之战的重要性在于，它并非单场胜负，而是袁绍压制公孙瓒、迈向河北整合的战略拐点。没有界桥一带的胜势，后来的邺城巅峰就很难出现。",
    relatedPeople: ["公孙瓒", "麴义"],
    keywords: ["界桥之战", "公孙瓒", "河北争夺", "战略拐点"]
  },
  {
    id: "ys_05_yecheng",
    characterId: "yuanshao",
    locationId: "yecheng",
    year: "199年前后",
    title: "统一河北后的巅峰",
    mapQuote: "邺城在手，北方声望与兵势俱至。",
    summary:
      "击败公孙瓒后，袁绍基本控制河北主要地区，邺城成为其最重要的政治与军事中心。此时的袁绍兵多地广、幕僚众多、名望仍盛，被普遍视为最有机会与曹操争夺天下的北方雄主。",
    importance:
      "邺城象征着袁绍势力的巅峰。理解这一站，才能真正明白官渡之战为何意义重大：袁绍不是普通失败者，而是曾经最有希望统一北方的人。",
    relatedPeople: ["公孙瓒", "田丰", "沮授", "审配", "郭图", "许攸"],
    keywords: ["河北四州", "巅峰", "公孙瓒", "北方霸权"]
  },
  {
    id: "ys_06_guandu",
    characterId: "yuanshao",
    locationId: "guandu",
    year: "200年",
    title: "官渡之战的决定性失利",
    mapQuote: "我剑也未尝不利，只是时势不再站在我这边。",
    summary:
      "官渡之战中，袁绍在兵力、地盘和资源上都占据明显优势，但最终败给曹操。失败原因通常被归纳为内部意见不一、决策迟缓、用人失当以及对曹操判断不足。乌巢失守后，袁绍军心崩溃，北方格局由此发生根本逆转。",
    importance:
      "官渡不是普通意义上的一场败仗，而是袁绍集团由盛转衰的决定性转折点。自此之后，曹操在北方的竞争优势迅速扩大，而袁绍再也未能恢复到战前局面。",
    relatedPeople: ["曹操", "许攸", "田丰", "沮授", "郭图"],
    keywords: ["官渡之战", "乌巢", "转折点", "曹袁争霸"]
  },
  {
    id: "ys_07_cangting",
    characterId: "yuanshao",
    locationId: "cangting",
    year: "200—201年间",
    title: "官渡之后的余势与挣扎",
    mapQuote: "败而未亡，却已难再扳回天平。",
    summary:
      "官渡失利后，袁绍并未立刻完全崩溃，仍保有河北基础和相当兵力。在仓亭等后续战事中，他试图重新组织力量与曹操对抗，但主动权已明显转入曹操手中。袁绍虽然仍具规模，却不再具备此前的压倒性优势。",
    importance:
      "这一站提醒人们，历史并不是“一战定生死”的戏剧式切断。袁绍在官渡后仍有余势，但失败的结构性后果已经出现，他的恢复空间越来越小。",
    relatedPeople: ["曹操"],
    keywords: ["败后余势", "再战", "局势逆转", "恢复失败"]
  },
  {
    id: "ys_08_yecheng_late",
    characterId: "yuanshao",
    locationId: "yecheng_late",
    year: "202年",
    title: "病逝与袁氏集团的分裂开端",
    mapQuote: "人去之后，裂痕比战败来得更快。",
    summary:
      "袁绍晚年在官渡后压力沉重，未能重新建立对曹操的优势，并于202年病逝。更严重的问题在于，他未能妥善解决继承安排，袁尚、袁谭等继承争议迅速激化，袁氏集团内部开始走向分裂。",
    importance:
      "袁绍之死并不只是个人生命终点，也意味着袁氏集团失去了最后的整合中心。此后内部争斗加剧，使曹操得以更有效地逐步吞并河北。",
    relatedPeople: ["袁谭", "袁尚", "袁熙", "曹操"],
    keywords: ["病逝", "继承问题", "袁谭", "袁尚", "集团瓦解"]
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
