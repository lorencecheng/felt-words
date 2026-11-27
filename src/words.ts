/* 人教版 PEP 六年级上册 词库（Unit 1–6）
   元组格式：[单词, 音标, 词性, 释义, 例句英, 例句中, 邪修记忆钩子] */

export type WSeed = [string, string, string, string, string, string, string];

export interface UnitSeed {
  id: string;
  label: string;
  book: string;
  no: string;
  title: string;
  titleZh: string;
  desc: string;
  words: WSeed[];
}

export const PEP6A: UnitSeed[] = [
  {
    id: "pep6a_u1", label: "问路", book: "pep6a", no: "Unit 1", title: "How can I get there?",
    titleZh: "怎么去那儿？", desc: "问路与地点",
    words: [
      ["science", "/ˈsaɪəns/", "n.", "科学", "I like science very much.", "我很喜欢科学。", "science 读「赛恩斯」——赛跑思考都得靠科学。"],
      ["museum", "/ˈmjuːziəm/", "n.", "博物馆", "Let's go to the science museum.", "我们去科学博物馆吧。", "museum「缪贼姆」——贼都盯着博物馆里的宝贝。"],
      ["office", "/ˈɒfɪs/", "n.", "办公室；局", "The post office is over there.", "邮局在那边。", "office「哦肥死」——办公室里坐久了真会胖。"],
      ["bookstore", "/ˈbʊkstɔː(r)/", "n.", "书店", "There is a bookstore near my home.", "我家附近有家书店。", "book+store 书+商店——书多的商店就是书店。"],
      ["cinema", "/ˈsɪnəmə/", "n.", "电影院", "The cinema is next to the hospital.", "电影院在医院旁边。", "cinema「吸你马」——看电影太投入，吸进去了。"],
      ["hospital", "/ˈhɒspɪtl/", "n.", "医院", "Go straight to the hospital.", "直走到医院。", "hospital「耗死皮头」——住院太耗钱。"],
      ["crossing", "/ˈkrɒsɪŋ/", "n.", "十字路口", "Turn left at the crossing.", "在十字路口左转。", "cross 十字 + ing——十字路口就是 crossing。"],
      ["straight", "/streɪt/", "adv.", "笔直地；直", "Go straight for five minutes.", "直走五分钟。", "straight「死追特」——直着追，别拐弯。"],
      ["interesting", "/ɪnˈterəstɪŋ/", "adj.", "有趣的", "This story is interesting.", "这个故事很有趣。", "in-teres-ting「隐特瑞斯停」——有趣到停不下来。"],
      ["restaurant", "/ˈrestərɒnt/", "n.", "餐馆", "Let's eat in that restaurant.", "我们去那家餐馆吃吧。", "restaurant「瑞斯特朗」——吃完饭在餐厅休息一下。"],
      ["pizza", "/ˈpiːtsə/", "n.", "比萨饼", "I'd like a pizza, please.", "我要一个比萨。", "pizza「披萨」——就是个音译词，披着芝士的饼。"],
      ["street", "/striːt/", "n.", "街道", "The street is very busy.", "这条街很热闹。", "street「死吹特」——街上风大，吹得死紧。"],
      ["Italian", "/ɪˈtæliən/", "adj.", "意大利的", "I like Italian food.", "我喜欢意大利菜。", "Italian「一抬脸」——抬脸一看，意大利国旗。"],
      ["ask", "/ɑːsk/", "v.", "问；请求", "May I ask you a question?", "我可以问你一个问题吗？", "ask「阿斯克」——不懂就 ask，问了才会。"],
      ["left", "/left/", "adv.", "向左", "Turn left at the cinema.", "在电影院左转。", "left 和 lift 电梯一个方向——左。"],
      ["right", "/raɪt/", "adv.", "向右；正确的", "Turn right at the post office.", "在邮局右转。", "right 既是右边也是正确——右转就对了。"],
    ],
  },
  {
    id: "pep6a_u2", label: "交通", book: "pep6a", no: "Unit 2", title: "Ways to go to school",
    titleZh: "上学的方式", desc: "交通方式与规则",
    words: [
      ["foot", "/fʊt/", "n.", "脚；英尺", "I go to school on foot.", "我步行上学。", "on foot 用脚——脚是最原始的交通方式。"],
      ["bus", "/bʌs/", "n.", "公共汽车", "I go to school by bus.", "我坐公交上学。", "bus「巴士」——音译，一辆载很多人的巴士。"],
      ["plane", "/pleɪn/", "n.", "飞机", "They go to Beijing by plane.", "他们坐飞机去北京。", "plane 和 plant 差一个 t——飞机不在土里长。"],
      ["taxi", "/ˈtæksi/", "n.", "出租车", "Let's take a taxi.", "我们打车吧。", "taxi「的士」——的士就是 taxi，一喊就到。"],
      ["ship", "/ʃɪp/", "n.", "轮船", "We go to Dalian by ship.", "我们坐船去大连。", "ship 和 sheep 差一个 e——羊不会游泳，船会。"],
      ["subway", "/ˈsʌbweɪ/", "n.", "地铁", "The subway is fast.", "地铁很快。", "sub 下面 + way 路——地下的路，地铁。"],
      ["slow", "/sləʊ/", "adj.", "慢的", "Please slow down.", "请慢一点。", "slow「死咯」——慢到快死了。"],
      ["stop", "/stɒp/", "v.", "停；停止", "Stop at the red light.", "红灯停。", "stop「死多普」——停住别动。"],
      ["wait", "/weɪt/", "v.", "等；等待", "Wait for the green light.", "等绿灯。", "wait「喂特」——喂，等等我！"],
      ["traffic", "/ˈtræfɪk/", "n.", "交通", "The traffic is heavy today.", "今天交通很堵。", "traffic「踹飞客」——堵车堵到想踹飞前面的车。"],
      ["light", "/laɪt/", "n.", "灯；光", "Look at the traffic lights.", "看交通灯。", "light 一亮一灭——交通灯就是 traffic lights。"],
      ["rule", "/ruːl/", "n.", "规则", "We must follow the traffic rules.", "我们必须遵守交通规则。", "rule「如了」——规矩如了就照做。"],
      ["must", "/mʌst/", "modal v.", "必须", "You must wear a helmet.", "你必须戴头盔。", "must「马斯特」——必须做到 master 级别。"],
      ["know", "/nəʊ/", "v.", "知道；了解", "Do you know the way?", "你知道路吗？", "know 的 k 不发音——『不发音也知道』。"],
      ["fast", "/fɑːst/", "adj.", "快的", "Don't go too fast.", "别走太快。", "fast「发斯特」——快得发丝都飞起来。"],
      ["early", "/ˈɜːli/", "adj.", "早的", "I get up early every day.", "我每天早起。", "early「饿里」——饿着肚子也要早起。"],
    ],
  },
  {
    id: "pep6a_u3", label: "计划", book: "pep6a", no: "Unit 3", title: "My weekend plan",
    titleZh: "我的周末计划", desc: "计划与将来时",
    words: [
      ["visit", "/ˈvɪzɪt/", "v.", "拜访；参观", "I will visit my grandma.", "我要去看外婆。", "visit「维斯特」——带着礼物去拜访。"],
      ["film", "/fɪlm/", "n.", "电影；胶片", "We are going to see a film.", "我们要去看电影。", "film 胶片——电影最早就是一卷胶片。"],
      ["trip", "/trɪp/", "n.", "旅行", "I'm going to take a trip.", "我要去旅行。", "trip「吹普」——一出门就被风吹，旅行开始了。"],
      ["supermarket", "/ˈsuːpəmɑːkɪt/", "n.", "超市", "Mum is in the supermarket.", "妈妈在超市。", "super 超级 + market 市场——超级市场就是超市。"],
      ["evening", "/ˈiːvnɪŋ/", "n.", "傍晚；晚上", "I read books in the evening.", "我晚上看书。", "evening「伊文宁」——宁静的晚上。"],
      ["tonight", "/təˈnaɪt/", "adv.", "今晚", "What are you doing tonight?", "你今晚做什么？", "to + night 到今晚——今晚就是 tonight。"],
      ["tomorrow", "/təˈmɒrəʊ/", "adv.", "明天", "I'll see you tomorrow.", "明天见。", "tomorrow 读「吐猫肉」——明天吃猫肉？太吓人。"],
      ["week", "/wiːk/", "n.", "周；星期", "Next week I'm busy.", "下周我很忙。", "week 和 weak 差一个 a——这周很弱，下周更强。"],
      ["comic", "/ˈkɒmɪk/", "adj.", "滑稽的；连环画的", "I like comic books.", "我喜欢漫画书。", "comic「科米克」——漫画书让人笑到打嗝。"],
      ["word", "/wɜːd/", "n.", "单词；话语", "This word book is useful.", "这本单词书很有用。", "word 就是『词』——单词书 = word book。"],
      ["postcard", "/ˈpəʊstkɑːd/", "n.", "明信片", "I send him a postcard.", "我给他寄了张明信片。", "post 邮 + card 卡片——能邮寄的卡片。"],
      ["lesson", "/ˈlesn/", "n.", "课；教训", "We have four lessons today.", "我们今天有四节课。", "lesson 和 listen 同源——上课要认真听。"],
      ["plan", "/plæn/", "n.", "计划", "What's your plan for the weekend?", "你周末有什么计划？", "plan「扑烂」——计划没做好就扑烂了。"],
      ["need", "/niːd/", "v.", "需要", "I need a new pen.", "我需要一支新笔。", "need 读「你的」——需要的就是你的。"],
      ["buy", "/baɪ/", "v.", "买", "I want to buy a comic book.", "我想买本漫画书。", "buy 和 bye 同音——买完就说 bye。"],
      ["share", "/ʃeə(r)/", "v.", "分享", "Let's share the pizza.", "我们一起分比萨吧。", "share「谢尔」——分享要谢谢对方。"],
    ],
  },
  {
    id: "pep6a_u4", label: "笔友", book: "pep6a", no: "Unit 4", title: "I have a pen pal",
    titleZh: "我有一个笔友", desc: "爱好与朋友",
    words: [
      ["hobby", "/ˈhɒbi/", "n.", "爱好", "My hobby is reading.", "我的爱好是读书。", "hobby「哈比」——开心得像哈比人一样。"],
      ["pen pal", "/pen pæl/", "n.", "笔友", "I have a pen pal in Canada.", "我在加拿大有个笔友。", "pen 笔 + pal 伙伴——靠笔交的朋友。"],
      ["dance", "/dɑːns/", "v.", "跳舞", "She can dance well.", "她跳舞跳得好。", "dance「当斯」——音乐一响就当场上场。"],
      ["sing", "/sɪŋ/", "v.", "唱歌", "He likes to sing English songs.", "他喜欢唱英文歌。", "sing 和 song 是一家人——sing 唱，song 歌。"],
      ["dive", "/daɪv/", "v.", "跳水；潜水", "Can you dive?", "你会跳水吗？", "dive「戴无」——戴上面镜潜下去。"],
      ["piano", "/piˈænəʊ/", "n.", "钢琴", "I play the piano every day.", "我每天弹钢琴。", "piano「皮亚诺」——琴键一按，皮都要麻了。"],
      ["teach", "/tiːtʃ/", "v.", "教", "She teaches me English.", "她教我英语。", "teach 读「踢吃」——老师一脚踢醒你，再吃透知识。"],
      ["hiking", "/ˈhaɪkɪŋ/", "n.", "徒步；远足", "Let's go hiking on Sunday.", "周日我们去远足吧。", "hiking「嗨king」——爬山嗨到像国王。"],
      ["story", "/ˈstɔːri/", "n.", "故事", "Tell me a story, please.", "给我讲个故事吧。", "story「斯多瑞」——故事多得能堆成塔。"],
      ["study", "/ˈstʌdi/", "v.", "学习；研究", "I study English every day.", "我每天学英语。", "study「死打地」——学到在地上打滚。"],
      ["live", "/lɪv/", "v.", "居住；生活", "I live in Shenzhen.", "我住在深圳。", "live 读「里夫」——住在里面才叫 live。"],
      ["country", "/ˈkʌntri/", "n.", "国家；乡村", "China is a big country.", "中国是个大国。", "country「康吹」——乡下空气好，健康又舒服。"],
      ["language", "/ˈlæŋɡwɪdʒ/", "n.", "语言", "English is a world language.", "英语是世界语言。", "language「烂规矩」——语言里规矩多，学乱了就烂。"],
      ["letter", "/ˈletə(r)/", "n.", "信；字母", "I write a letter to him.", "我给他写信。", "letter 既是字母也是信——字母拼成信。"],
      ["dream", "/driːm/", "n.", "梦想；梦", "My dream is to be a pilot.", "我的梦想是当飞行员。", "dream「追梦」——做梦都想追到。"],
      ["different", "/ˈdɪfərənt/", "adj.", "不同的", "We have different hobbies.", "我们爱好不同。", "di-ffe-rent「地法润」——地不一样，人也不一样。"],
    ],
  },
  {
    id: "pep6a_u5", label: "职业", book: "pep6a", no: "Unit 5", title: "What does he do?",
    titleZh: "他是做什么的？", desc: "职业",
    words: [
      ["factory", "/ˈfæktəri/", "n.", "工厂", "My father works in a factory.", "我爸爸在工厂工作。", "factory「法克特瑞」——工厂里机器轰轰响。"],
      ["worker", "/ˈwɜːkə(r)/", "n.", "工人", "He is a factory worker.", "他是工厂工人。", "work 工作 + er 人——工作的人就是工人。"],
      ["postman", "/ˈpəʊstmən/", "n.", "邮递员", "The postman brings letters.", "邮递员送信。", "post 邮 + man 人——送邮件的人。"],
      ["businessman", "/ˈbɪznəsmən/", "n.", "商人", "He is a busy businessman.", "他是个忙碌的商人。", "business 生意 + man——做生意的人，忙得脚不沾地。"],
      ["police", "/pəˈliːs/", "n.", "警察", "The police officer helps us.", "警察帮助我们。", "police「婆里斯」——婆婆也来管治安。"],
      ["fisherman", "/ˈfɪʃəmən/", "n.", "渔民", "My uncle is a fisherman.", "我叔叔是渔民。", "fish 鱼 + er + man——打鱼的人。"],
      ["scientist", "/ˈsaɪəntɪst/", "n.", "科学家", "She wants to be a scientist.", "她想当科学家。", "science + ist 人——搞科学的人。"],
      ["pilot", "/ˈpaɪlət/", "n.", "飞行员", "A pilot flies a plane.", "飞行员开飞机。", "pilot「派了特」——派上天开飞机的那位。"],
      ["coach", "/kəʊtʃ/", "n.", "教练", "Our coach is very strict.", "我们教练很严格。", "coach 也是长途大巴——教练拉着全队跑。"],
      ["head", "/hed/", "n.", "头；负责人", "She is our head teacher.", "她是我们的校长。", "head 头——一校之头就是校长。"],
      ["engineer", "/ˌendʒɪˈnɪə(r)/", "n.", "工程师", "He is a computer engineer.", "他是计算机工程师。", "engine 引擎 + eer 人——造引擎的人。"],
      ["doctor", "/ˈdɒktə(r)/", "n.", "医生", "The doctor is very kind.", "这位医生很和善。", "doctor「多克特」——多亏医生，病就好了。"],
      ["nurse", "/nɜːs/", "n.", "护士", "My mother is a nurse.", "我妈妈是护士。", "nurse「呢斯」——轻声细语照顾你的那位。"],
      ["drive", "/draɪv/", "v.", "驾驶", "He drives a taxi.", "他开出租车。", "drive「拽夫」——拽着方向盘开。"],
      ["design", "/dɪˈzaɪn/", "v.", "设计", "She designs beautiful clothes.", "她设计漂亮的衣服。", "design「地塞因」——设计稿塞满一整柜。"],
      ["job", "/dʒɒb/", "n.", "工作；职业", "What's your job?", "你的工作是什么？", "job「乔布」——找到好工作就有好活。"],
    ],
  },
  {
    id: "pep6a_u6", label: "情绪", book: "pep6a", no: "Unit 6", title: "How do you feel?",
    titleZh: "你感觉怎么样？", desc: "情绪与身体",
    words: [
      ["angry", "/ˈæŋɡri/", "adj.", "生气的", "Don't be angry with me.", "别生我的气。", "angry「安格瑞」——气到安不下心。"],
      ["afraid", "/əˈfreɪd/", "adj.", "害怕的", "I'm afraid of the dark.", "我怕黑。", "afraid「阿福瑞德」——怕到喊阿福来救。"],
      ["sad", "/sæd/", "adj.", "难过的", "She looks sad today.", "她今天看起来很难过。", "sad 三个字母都往下掉——心情也是。"],
      ["worried", "/ˈwʌrid/", "adj.", "担心的", "Mum is worried about me.", "妈妈担心我。", "worry 双写 r + ied——操心到皱纹都出来。"],
      ["happy", "/ˈhæpi/", "adj.", "高兴的", "I'm happy to see you.", "见到你我很高兴。", "happy「哈皮」——开心到哈皮。"],
      ["wear", "/weə(r)/", "v.", "穿；戴", "He wears a warm coat.", "他穿着暖和的洋装。", "wear「喂尔」——衣服喂饱了身体。"],
      ["hurt", "/hɜːt/", "v.", "受伤；疼", "My leg hurts.", "我的腿疼。", "hurt「喝特」——疼得直喝气。"],
      ["ill", "/ɪl/", "adj.", "生病的", "He is ill in bed.", "他病倒在床上。", "ill 三个字母都很瘦——病了就瘦。"],
      ["deep", "/diːp/", "adj.", "深的", "Take a deep breath.", "深呼吸。", "deep「地普」——深到看不见底。"],
      ["breath", "/breθ/", "n.", "呼吸", "Take a deep breath and smile.", "深呼吸然后微笑。", "breath 和 breathe 是一对——名词 breath，动词 breathe。"],
      ["count", "/kaʊnt/", "v.", "数；计算", "Count from one to ten.", "从一数到十。", "count「康特」——数数能让人冷静下来。"],
      ["feel", "/fiːl/", "v.", "感觉", "How do you feel now?", "你现在感觉怎样？", "feel 和 feel 的手——摸一摸就知道感觉。"],
      ["tired", "/ˈtaɪəd/", "adj.", "疲劳的", "I'm tired after the trip.", "旅行后我很累。", "tired「太饿的」——又累又饿，只想躺下。"],
      ["doctor", "/ˈdɒktə(r)/", "n.", "医生", "You should see a doctor.", "你该去看医生。", "see a doctor 看医生——不是用眼睛看，是去找他。"],
      ["medicine", "/ˈmedsn/", "n.", "药", "Take this medicine twice a day.", "这药一天吃两次。", "medicine「麦迪森」——药到病除，麦迪森。"],
      ["rest", "/rest/", "n.", "休息", "Have a good rest.", "好好休息。", "rest「瑞斯特」——躺平休息，瑞思拜。"],
    ],
  },
];
