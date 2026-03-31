/* ================================================
   迷因人格研究所 · script.js
   Complete quiz engine + personality data
   ================================================ */

'use strict';

/* ─────────────────────────────────────
   1. QUIZ DATA
───────────────────────────────────── */
const QUESTIONS = [
  {
    bg: 'image/Q1.png',
    text: '群里有人说"今晚一起吃饭？"你的第一反应是——',
    a: { text: '去去去！在哪！', dims: { E: 3 } },
    b: { text: '看看是谁去再决定', dims: { E: 1, I: 1 } },
    c: { text: '想去，但先说"看情况"', dims: { I: 1, F: 1 } },
    d: { text: '不想动，回个"下次吧"', dims: { I: 3 } }
  },
  {
    bg: 'image/Q2.png',
    text: '你发的朋友圈没人点赞，你会——',
    a: { text: '删掉，当没发过', dims: { F: 2, J: 1 } },
    b: { text: '没事，我本来也就随手发发', dims: { T: 2, I: 1 } },
    c: { text: '等等再看看，也许有人还没刷到', dims: { F: 1, P: 1 } },
    d: { text: '开始怀疑自己发的有什么问题', dims: { F: 3, N: 1 } }
  },
  {
    bg: 'image/Q3.png',
    text: '有件事让你很烦，你会——',
    a: { text: '找朋友倾诉，说到爽为止', dims: { E: 3, F: 2 } },
    b: { text: '发条模糊的状态，不说是什么', dims: { E: 1, F: 1 } },
    c: { text: '自己消化，消化完就算了', dims: { I: 2, T: 2 } },
    d: { text: '假装没事，但脑子里反复转', dims: { I: 2, F: 2, N: 1 } }
  },
  {
    bg: 'image/Q4.png',
    text: '截止日期明天，你现在——',
    a: { text: '做完了，上周就做完了', dims: { J: 3, S: 1 } },
    b: { text: '正在做，虽然应该早点开始', dims: { J: 1, P: 1 } },
    c: { text: '还没开始，但感觉今晚能冲', dims: { P: 2, N: 1 } },
    d: { text: '在想要不要跟对方说延期', dims: { P: 3, F: 1 } }
  },
  {
    bg: 'image/Q5.png',
    text: '别人夸你，你的内心是——',
    a: { text: '真的很开心，想记下来', dims: { F: 2, E: 1 } },
    b: { text: '开心，但表面装作淡定', dims: { T: 1, I: 1 } },
    c: { text: '有点不自在，不知道怎么回', dims: { I: 2, F: 1 } },
    d: { text: '谢谢（内心毫无波动）', dims: { T: 3, I: 1 } }
  },
  {
    bg: 'image/Q6.png',
    text: '朋友说了一句让你不舒服的话，你——',
    a: { text: '直接说"你这句话我不太喜欢"', dims: { T: 2, E: 2 } },
    b: { text: '没说，但记住了', dims: { I: 2, T: 1 } },
    c: { text: '当时过去了，回家越想越难受', dims: { I: 1, F: 3 } },
    d: { text: '算了，他可能不是故意的', dims: { F: 2, P: 1 } }
  },
  {
    bg: 'image/Q7.png',
    text: '刷到一个迷因图感觉说的就是你，你会——',
    a: { text: '转发给朋友，附上"就是我！！"', dims: { E: 3, F: 1 } },
    b: { text: '保存，自己看，不发给别人', dims: { I: 2, T: 1 } },
    c: { text: '发到自己动态，等别人来共鸣', dims: { E: 1, F: 2 } },
    d: { text: '截图，关掉，但脑子里还在想', dims: { I: 2, N: 2 } }
  },
  {
    bg: 'image/Q8.png',
    text: '你理想的周末是——',
    a: { text: '约满人，到处玩，越热闹越好', dims: { E: 3, J: 1 } },
    b: { text: '白天出去，晚上回家独处', dims: { E: 1, I: 1, P: 1 } },
    c: { text: '全程在家，但不觉得无聊', dims: { I: 3, J: 1 } },
    d: { text: '本来想出去，结果躺着没动', dims: { I: 2, P: 2 } }
  }
];

/* ─────────────────────────────────────
   2. PERSONALITY DATA  (8 results)
───────────────────────────────────── */
const PERSONALITIES = {
  '快乐小狗': {
    id: 'kuailexiaogou',
    number: 'No.001',
    poster: 'image/快乐小狗.jpg',
    mbti: 'ENFP 型',
    color: '#FF8C5A',
    bgGradient: 'linear-gradient(160deg, #FF8C5A, #FFD84D)',
    tagline: '全世界都是好人，今天也元气满满',
    desc: '你是那种走进房间整个氛围都会变的人，而且你自己不太知道这件事。你的快乐不是表演出来的，是真的。好吃的东西你真的会很开心，朋友发来一条有趣的视频你真的会笑出声，计划成功了你真的会想和所有人分享。你的情绪是实时的，不打折，不压缩。你也会难过，但你的难过不太会在别人身上停留太久。不是因为你不在意，是因为你天生有一种本事——把注意力转向"接下来可以怎么办"。有人觉得你不够深沉，你无所谓，你知道自己只是选择了一种能量更高的活法。',
    behaviors: [
      '🐶 转发迷因图必配文"哈哈哈哈哈就是我！！"',
      '🐶 群里最先回复"好好好去去去！"的就是你',
      '🐶 你的表情包收藏夹里90%是笑的'
    ],
    traits: [
      { label: '🌈 感染力MAX', color: '#FF8C5A', bg: '#FFF0E8' },
      { label: '🎨 天马行空', color: '#7B5EA7', bg: '#F0EAF8' },
      { label: '💬 话痨本痨', color: '#3BBFE0', bg: '#E8F7FC' },
      { label: '⚡ 三分钟热度', color: '#FFB830', bg: '#FFF8E0' },
      { label: '✨ 快乐永动机', color: '#7B5EA7', bg: '#F0EAF8' }
    ],
    radar: { 社交: 95, 创意: 85, 情感: 88, 理性: 55, 执行: 60, 冲劲: 90 },
    celebs: [
      { emoji: '🐶', name: '村上春树', role: '小说家' },
      { emoji: '🌟', name: '泰勒Swift', role: '歌手' },
      { emoji: '🦋', name: '蔡文姬', role: '诗人' }
    ],
    quote: '这是你的天赋，不要轻易改掉它。',
    similarTypes: ['社交充电宝', '深夜哲学家']
  },
  '高冷猫猫': {
    id: 'gaolengmaomao',
    number: 'No.002',
    poster: 'image/高冷猫猫.jpg',
    mbti: 'INTJ 型',
    color: '#5A6BFF',
    bgGradient: 'linear-gradient(160deg, #2d1b4e, #5A6BFF)',
    tagline: '不是冷漠，只是懒得解释',
    desc: '你不是真的冷，你只是对"值得热的事"标准比较高。你观察人，观察场合，观察说出来和不说出来的东西。大多数时候你选择不说——不是因为没想法，是因为你很清楚，说了也未必有人真的听进去，不如留着自己知道。熟人眼里你完全是另一个人。你有你的幽默，有你的温柔，有你的执着，只是这些东西不是用来展示给所有人看的。你有筛选机制，能通过这个机制的人会发现，你其实是那种"认识了就很难不喜欢"的类型。',
    behaviors: [
      '🐱 收藏了八百条迷因，一条没发出去',
      '🐱 评论区永远只有你点赞，没有回复',
      '🐱 朋友说"你好难懂"，你说"没有"，然后不再解释'
    ],
    traits: [
      { label: '🧊 表情管理', color: '#5A6BFF', bg: '#EAECFF' },
      { label: '🧠 算步到位', color: '#2d1b4e', bg: '#EEE8F8' },
      { label: '🎯 目标感强', color: '#3BBFE0', bg: '#E8F7FC' },
      { label: '📵 社恐本恐', color: '#8A8A9A', bg: '#F2F2F7' },
      { label: '🔍 隔离感100%', color: '#E05555', bg: '#FCEAEA' }
    ],
    radar: { 社交: 40, 创意: 78, 情感: 50, 理性: 98, 执行: 92, 冲劲: 70 },
    celebs: [
      { emoji: '🐱', name: '尼采', role: '哲学家' },
      { emoji: '🌙', name: '诺兰', role: '导演' },
      { emoji: '🔬', name: '居里夫人', role: '科学家' }
    ],
    quote: '我没有刻意营造神秘感，只是懒。',
    similarTypes: ['深夜哲学家', '天选牛马']
  },
  '躺平大师': {
    id: 'tangpingdashi',
    number: 'No.003',
    poster: 'image/躺平大师.jpg',
    mbti: 'ISFP 型',
    color: '#6DBF8A',
    bgGradient: 'linear-gradient(160deg, #6DBF8A, #A8E6CF)',
    tagline: '不是没有梦想，梦想是睡觉',
    desc: '你对"躺"有很深的哲学理解，那不是懒，那是一种能量管理策略。你很清楚哪些事值得用力，哪些事随便就好。在你看来，很多人在不重要的事情上消耗了太多力气，然后没力气做真正想做的事了。你不会，你会先把力气省下来。你有自己喜欢的东西，喜欢起来可以很投入。只是不会为了"应该积极上进"这种说法去做自己不想做的事。',
    behaviors: [
      '🛋️ 转发所有"躺平是一种智慧"相关内容',
      '🛋️ 计划做了很多，执行了其中20%，觉得也还行',
      '🛋️ 别人说你懒，你说"我在蓄力"'
    ],
    traits: [
      { label: '🛋️ 躺平哲学', color: '#6DBF8A', bg: '#EEFBF2' },
      { label: '😌 情绪稳定', color: '#3BBFE0', bg: '#E8F7FC' },
      { label: '🎵 佛系本系', color: '#FFB830', bg: '#FFF8E0' },
      { label: '🌿 治愈他人', color: '#7B5EA7', bg: '#F0EAF8' },
      { label: '🛌 深度睡眠', color: '#3BBFE0', bg: '#E8F7FC' }
    ],
    radar: { 社交: 62, 创意: 72, 情感: 80, 理性: 60, 执行: 45, 冲劲: 30 },
    celebs: [
      { emoji: '🐢', name: '老子', role: '哲学家' },
      { emoji: '🌸', name: '苏东坡', role: '文豪' },
      { emoji: '😴', name: '庄子', role: '哲学家' }
    ],
    quote: '在这个全员紧绷的时代，不焦虑其实挺难得。',
    similarTypes: ['快乐小狗', '玻璃心战士']
  },
  '天选牛马': {
    id: 'tianxuanniumai',
    number: 'No.004',
    poster: 'image/天选牛马.jpg',
    mbti: 'ISTJ 型',
    color: '#E05555',
    bgGradient: 'linear-gradient(160deg, #b34444, #E05555)',
    tagline: '看上去情绪稳定，其实早就麻了',
    desc: '你不是真的没感觉，你只是感觉太多了，多到学会了自动压缩。别人问你"最近怎么样"，你说"还行"。这不是敷衍，是真的——因为你早就过了需要把每件事都放大来感受的阶段了。不好的事情发生，你叹口气，然后继续。不是因为你坚强，是因为你知道，叹完气事情还是在那，不如先把事情做完。',
    behaviors: [
      '🐂 沉默地点赞了那条"好的好的没事没事"',
      '🐂 群里艾特你，你回了"嗯，我来"',
      '🐂 别人问你累不累，你说"还好"，这是实话'
    ],
    traits: [
      { label: '💼 责任背包', color: '#E05555', bg: '#FCEAEA' },
      { label: '📋 执行满分', color: '#5A6BFF', bg: '#EAECFF' },
      { label: '😶 嘴硬心软', color: '#FFB830', bg: '#FFF8E0' },
      { label: '🏃 燃烧自我', color: '#8A8A9A', bg: '#F2F2F7' },
      { label: '☕ 续命咖啡', color: '#6DBF8A', bg: '#EEFBF2' }
    ],
    radar: { 社交: 55, 创意: 48, 情感: 62, 理性: 88, 执行: 98, 冲劲: 75 },
    celebs: [
      { emoji: '🐂', name: '诸葛亮', role: '谋士' },
      { emoji: '⚙️', name: '颜回', role: '儒士' },
      { emoji: '📚', name: '鲁迅', role: '作家' }
    ],
    quote: '不是看破了，是处理完了。',
    similarTypes: ['高冷猫猫', '宇宙级杠精']
  },
  '深夜哲学家': {
    id: 'shenyezhexuejia',
    number: 'No.005',
    poster: 'image/深夜哲学家.jpg',
    mbti: 'INFJ 型',
    color: '#7B5EA7',
    bgGradient: 'linear-gradient(160deg, #1A1A2E, #7B5EA7)',
    tagline: '白天正常人，凌晨突然开悟',
    desc: '你的脑子有一个开关，白天是普通人，凌晨十二点之后切换成另一个频道。这个频道专门用来想那些"没用但停不下来"的问题。我为什么是我。人和人之间真的能互相理解吗。这些问题没有答案，但你会在黑暗里认真想上四十分钟，然后睡着。你不是悲观，你只是比大多数人更愿意直视那些模糊的部分。',
    behaviors: [
      '🌙 收藏夹里全是"说不清但好像说中了"的图',
      '🌙 发过状态"有些事想通了"但没说是什么事',
      '🌙 凌晨给朋友发过一条很长的消息，早上醒来撤回了'
    ],
    traits: [
      { label: '🌙 深夜思考', color: '#7B5EA7', bg: '#F0EAF8' },
      { label: '👁️ 洞察他人', color: '#5A6BFF', bg: '#EAECFF' },
      { label: '💭 理想主义', color: '#3BBFE0', bg: '#E8F7FC' },
      { label: '🤫 内心戏多', color: '#FF8C5A', bg: '#FFF0E8' },
      { label: '🦉 凌晨三点', color: '#FFB830', bg: '#FFF8E0' }
    ],
    radar: { 社交: 50, 创意: 90, 情感: 96, 理性: 78, 执行: 68, 冲劲: 55 },
    celebs: [
      { emoji: '🦉', name: '陀思妥耶夫斯基', role: '作家' },
      { emoji: '🌌', name: '林黛玉', role: '红楼人物' },
      { emoji: '🎭', name: '村上春树', role: '作家' }
    ],
    quote: '我懂你，但你不懂我——这就够了。',
    similarTypes: ['高冷猫猫', '玻璃心战士']
  },
  '玻璃心战士': {
    id: 'bolichinzhanshi',
    number: 'No.006',
    poster: 'image/玻璃心战士.jpg',
    mbti: 'INFP 型',
    color: '#F9A8C8',
    bgGradient: 'linear-gradient(160deg, #F9A8C8, #FFD84D)',
    tagline: '碎了一万次，拼回来一万次',
    desc: '你感受事情的方式比大多数人深一些，这是你的特点。别人觉得无所谓的一句话，你会在脑子里转好几圈。不是因为你脆弱，是因为你对细节太敏感——你能感受到语气里细微的变化，能注意到别人没注意到的冷淡。这让你比大多数人更能感受到那些真正细腻的美好。',
    behaviors: [
      '💙 保存了大量"说出了我说不出的感受"的文字图',
      '💙 有时候发条状态，又觉得没人懂，改成仅自己可见',
      '💙 看到一句歌词突然眼眶红了，然后假装没事继续刷'
    ],
    traits: [
      { label: '💖 共情满级', color: '#F9A8C8', bg: '#FEF0F5' },
      { label: '🎨 艺术灵魂', color: '#7B5EA7', bg: '#F0EAF8' },
      { label: '😢 一秒破防', color: '#5A6BFF', bg: '#EAECFF' },
      { label: '🌺 真实自我', color: '#6DBF8A', bg: '#EEFBF2' },
      { label: '🌸 纯爱战神', color: '#F9A8C8', bg: '#FEF0F5' }
    ],
    radar: { 社交: 48, 创意: 93, 情感: 99, 理性: 52, 执行: 50, 冲劲: 60 },
    celebs: [
      { emoji: '🌸', name: '梵高', role: '画家' },
      { emoji: '🌧️', name: '王菲', role: '歌手' },
      { emoji: '💫', name: '安徒生', role: '童话作家' }
    ],
    quote: '认真对待关系，认真对待感受，这不叫脆弱。',
    similarTypes: ['深夜哲学家', '快乐小狗']
  },
  '社交充电宝': {
    id: 'shejiaochongdian',
    number: 'No.007',
    poster: 'image/社交充电宝.jpg',
    mbti: 'ESFJ 型',
    color: '#FFB830',
    bgGradient: 'linear-gradient(160deg, #FFB830, #FF8C5A)',
    tagline: '给所有人续命，自己悄悄没电',
    desc: '你是那种朋友圈里大家都觉得"有什么事可以找他/她"的人。你记得朋友的重要日期，你在别人崩溃的时候出现，说了很多让对方好受的话，然后回到自己的房间，发现自己也挺累的。你给出去的共鸣是真实的，但在倾听模式太久了，说自己的事反而变得有点陌生。',
    behaviors: [
      '🔋 第一个转发"愿每个人都被温柔对待"',
      '🔋 朋友发来"我好烦"，你立刻回"怎么了说来听听"',
      '🔋 自己难受的时候发了条状态，过了一会儿删掉了'
    ],
    traits: [
      { label: '🔋 社交电池', color: '#FFB830', bg: '#FFF8E0' },
      { label: '🤝 超级暖男/女', color: '#FF8C5A', bg: '#FFF0E8' },
      { label: '📅 活动策划', color: '#5A6BFF', bg: '#EAECFF' },
      { label: '😰 被遗忘焦虑', color: '#8A8A9A', bg: '#F2F2F7' },
      { label: '🔋 满格电量', color: '#FF8C5A', bg: '#FFF0E8' }
    ],
    radar: { 社交: 98, 创意: 65, 情感: 90, 理性: 60, 执行: 78, 冲劲: 72 },
    celebs: [
      { emoji: '☀️', name: '奥普拉', role: '主持人' },
      { emoji: '🌻', name: '周杰伦', role: '歌手' },
      { emoji: '🤗', name: '孔子', role: '思想家' }
    ],
    quote: '有时候你也需要有人真的想听你的答案。',
    similarTypes: ['快乐小狗', '天选牛马']
  },
  '宇宙级杠精': {
    id: 'yuzhougangbing',
    number: 'No.008',
    poster: 'image/宇宙级杠精.jpg',
    mbti: 'ENTP 型',
    color: '#3BBFE0',
    bgGradient: 'linear-gradient(160deg, #3BBFE0, #5A6BFF)',
    tagline: '没有我反驳不了的观点，包括我自己的',
    desc: '你的大脑有一个自动运行的程序，叫"但是"。不是故意想抬杠，是你真的觉得大多数说法都值得再推敲一下。你喜欢讨论，真正的那种——两个人把一件事从各个角度翻来覆去说透的那种。你不怕被反驳，你怕的是没人跟你好好说话。你不是不懂感受，你只是习惯先过脑子。',
    behaviors: [
      '⚡ 评论区留下"但是这个逻辑有个问题……"',
      '⚡ 转发迷因图之前先想"这个结论站得住脚吗"',
      '⚡ 和自己较劲，想了半天推翻了自己的想法'
    ],
    traits: [
      { label: '⚡ 杠王本王', color: '#3BBFE0', bg: '#E8F7FC' },
      { label: '🧩 脑回路清奇', color: '#5A6BFF', bg: '#EAECFF' },
      { label: '🎤 能说会道', color: '#FFB830', bg: '#FFF8E0' },
      { label: '🔥 辩论狂热', color: '#E05555', bg: '#FCEAEA' },
      { label: '🎤 麦霸属性', color: '#7B5EA7', bg: '#F0EAF8' }
    ],
    radar: { 社交: 88, 创意: 95, 情感: 58, 理性: 90, 执行: 52, 冲劲: 92 },
    celebs: [
      { emoji: '⚡', name: '马斯克', role: '企业家' },
      { emoji: '🎭', name: '苏格拉底', role: '哲学家' },
      { emoji: '🌀', name: '王朔', role: '作家' }
    ],
    quote: '真正能跟你对上的人不多，遇到会很开心。',
    similarTypes: ['天选牛马', '高冷猫猫']
  }
};


/* ─────────────────────────────────────
   3. SCORING LOGIC
───────────────────────────────────── */
function calculateResult(answers) {
  const score = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
  answers.forEach((choice, i) => {
    const q = QUESTIONS[i];
    const map = { A: q.a, B: q.b, C: q.c, D: q.d };
    const dims = (map[choice] || q.a).dims;
    Object.entries(dims).forEach(([dim, val]) => { score[dim] += val; });
  });

  const EI = score.E >= score.I ? 'E' : 'I';
  const SN = score.S >= score.N ? 'S' : 'N';
  const TF = score.T >= score.F ? 'T' : 'F';
  const JP = score.J >= score.P ? 'J' : 'P';

  const typeMap = {
    ENFP: '快乐小狗', INTJ: '高冷猫猫', ISFP: '躺平大师', ISTJ: '天选牛马',
    INFJ: '深夜哲学家', INFP: '玻璃心战士', ESFJ: '社交充电宝', ENTP: '宇宙级杠精',
    // Fallback map for types not explicitly listed
    ENFJ: '社交充电宝', ENTJ: '宇宙级杠精', INTP: '深夜哲学家', ISTP: '躺平大师',
    ESTP: '快乐小狗', ESFP: '快乐小狗', ESTJ: '天选牛马', ISFJ: '天选牛马'
  };
  const mbtiType = EI + SN + TF + JP;
  return typeMap[mbtiType] || '快乐小狗';
}

/* ─────────────────────────────────────
   4. INTRO CHAT (Scripted Narrative & Paging)
───────────────────────────────────── */
// 对话内容分页，每页一组气泡
const INTRO_PAGES = [
  // Page 1
  [
    { text: '你有没有过这种瞬间？' },
    { text: '深夜刷到一张迷因图' },
    { text: '一句话' },
    { text: '一个表情包' },
    { img: 'image/迷因图.jpg' },
    { text: '突然觉得：' },
    { text: '<strong>“它怎么这么像我？”</strong>' }
  ],
  // Page 2
  [
    { text: '你不是一个人在这样想' },
    { text: '越来越多年轻人' },
    { text: '正在通过迷因' },
    { text: '理解自己' },
    { text: '表达情绪' },
    { text: '转发共鸣' },
    { text: '这不是偶然' },
    { text: '这是你的“迷因人格”' },
    { text: '正在被看见' }
  ],
  // Page 3
  [
    { text: '现在' },
    { text: '让我们看看' },
    { text: '你在迷因世界里' },
    { text: '到底是谁？' }
  ]
];

let currentIntroPage = 0;
let isIntroAutoPlaying = false;


function startIntroChat() {
  currentIntroPage = 0;
  isIntroAutoPlaying = false;
  showNextIntroPage();

  const content = document.querySelector('.chat-content');
  if (content && !content.dataset.hasListener) {
    content.addEventListener('click', () => {
      // 只有在播完本页且还没到大终点时，点击进下一页
      if (!isIntroAutoPlaying && currentIntroPage < INTRO_PAGES.length) {
        showNextIntroPage();
      }
    });
    content.dataset.hasListener = 'true';
  }
}

function showNextIntroPage() {
  const container = $('chat-bubbles');
  const startBtn = $('btn-intro-start');
  const nextGuide = $('intro-next-btn'); // 获取引导按钮
  const avatarUrl = 'image/A1.png';
  const senderName = '迷因观察员';

  if (!container || !startBtn || currentIntroPage >= INTRO_PAGES.length) return;

  const pageData = INTRO_PAGES[currentIntroPage];
  container.innerHTML = '';
  startBtn.classList.remove('show');
  if (nextGuide) nextGuide.classList.remove('show'); // 换页即隐藏引导

  isIntroAutoPlaying = true;

  let delay = 650;
  pageData.forEach((item, i) => {
    setTimeout(() => {
      const group = document.createElement('div');
      group.className = 'chat-group';

      let bubbleContent = '';
      if (item.text) {
        bubbleContent = item.text;
      } else if (item.img) {
        bubbleContent = `<img src="${item.img}" class="chat-bubble-img" alt="Meme" />`;
      }

      group.innerHTML = `
        <div class="chat-avatar"><img src="${avatarUrl}" alt="Avatar" /></div>
        <div class="chat-msg-box">
          <div class="chat-name">${senderName}</div>
          <div class="chat-bubble">${bubbleContent}</div>
        </div>
      `;
      container.appendChild(group);

      // 播放气泡音效
      playBubbleSound();

      const wrap = document.querySelector('.chat-bubbles-wrap');
      if (wrap) wrap.scrollTo({ top: wrap.scrollHeight, behavior: 'smooth' });

      if (i === pageData.length - 1) {
        isIntroAutoPlaying = false;
        currentIntroPage++;

        if (currentIntroPage === INTRO_PAGES.length) {
          // 彻底结束
          setTimeout(() => startBtn.classList.add('show'), 1000);
        } else {
          // 本页结束，引导点击进入下一页
          setTimeout(() => {
            if (nextGuide) nextGuide.classList.add('show');
          }, 800);
        }
      }
    }, delay * (i + 1));
  });
}


/* ─────────────────────────────────────
   5. STATE
───────────────────────────────────── */
const state = {
  currentScreen: 'cover',
  currentQ: 0,
  answers: [],
  result: null,
  nickname: ''
};

/* ─────────────────────────────────────
   5. DOM HELPERS
───────────────────────────────────── */
function $(id) { return document.getElementById(id); }

function showScreen(toId) {
  const current = document.querySelector('.screen.active');
  const next = document.getElementById('screen-' + toId);
  if (!next || next === current) return;

  if (current) {
    current.classList.add('exit-left');
    current.classList.remove('active');
    setTimeout(() => current.classList.remove('exit-left'), 500);
  }
  next.classList.add('active');
  state.currentScreen = toId;

  // 特殊逻辑：进入 Intro 页时触发聊天
  if (toId === 'intro') {
    startIntroChat();
  }
}

function showToast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2200);
}

/* ─────────────────────────────────────
   6. QUIZ ENGINE
───────────────────────────────────── */
function renderQuestion(index, animate = true) {
  const q = QUESTIONS[index];
  const body = document.querySelector('.quiz-body');

  if (animate && body) {
    body.classList.add('quiz-transitioning');
  }

  setTimeout(() => {
    // background
    $('quiz-bg').style.backgroundImage = `url('${q.bg}')`;

    // progress
    const pct = ((index) / QUESTIONS.length) * 100;
    $('quiz-progress-fill').style.width = pct + '%';
    $('quiz-progress-text').innerHTML = `第 <strong>${index + 1}</strong> 题 / 共 <strong>${QUESTIONS.length}</strong> 题`;

    // question
    $('quiz-question').textContent = q.text;
    $('option-a-text').textContent = q.a.text;
    $('option-b-text').textContent = q.b.text;
    $('option-c-text').textContent = q.c ? q.c.text : '';
    $('option-d-text').textContent = q.d ? q.d.text : '';

    // show/hide C & D dynamically
    const hasCD = !!(q.c && q.d);
    const optC = $('option-c'), optD = $('option-d');
    if (optC) optC.style.display = hasCD ? '' : 'none';
    if (optD) optD.style.display = hasCD ? '' : 'none';

    // clear selected state
    document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));

    if (animate && body) {
      body.classList.remove('quiz-transitioning');
    }
  }, animate ? 250 : 0);
}

function handleAnswer(choice) {
  const idMap = { A: 'option-a', B: 'option-b', C: 'option-c', D: 'option-d' };
  const btn = $(idMap[choice]);
  if (btn) btn.classList.add('selected');

  // record answer
  state.answers[state.currentQ] = choice;

  setTimeout(() => {
    if (state.currentQ < QUESTIONS.length - 1) {
      state.currentQ++;
      renderQuestion(state.currentQ);
    } else {
      // 答题结束 -> 进入昵称输入页
      showNicknameInput();
    }
  }, 420);
}

function showNicknameInput() {
  showScreen('nickname');
  // 自动聚焦输入框
  const input = $('input-nickname');
  if (input) setTimeout(() => input.focus(), 500);
}

/* ─────────────────────────────────────
   7. LOADING SCREEN
───────────────────────────────────── */
const PARSING_MSGS = [
  '正在链接迷因观察哨…',
  '正在扫描近期社词库存…',
  '正在读取凌晨 3 点的情绪切片…',
  '正在检索收藏夹里的陈年老梗…',
  '正在计算朋友圈的“已读乱回”权重…',
  '正在分析灵魂深处的快乐因子…',
  '迷因共鸣频率对齐中…',
  '深度解析完成，准备生成档案。'
];

function startPersonalityParsing(nickname) {
  state.nickname = nickname || '神秘研究员';
  $('parsing-user-name').textContent = `@${state.nickname}`;
  
  const container = $('parsing-lines');
  const bar = $('parsing-bar');
  const percentTxt = $('parsing-percent');
  
  container.innerHTML = '';
  bar.style.width = '0%';
  percentTxt.textContent = '0%';
  
  showScreen('parsing');

  // 播放扫描音效（播放两遍）
  const soundScan = $('sound-scan');
  let playHandler = null; // 提升作用域，确保下方 clearInterval 能访问到

  if (soundScan) {
    let playCount = 0;
    const maxPlays = 2;
    
    soundScan.currentTime = 0;
    playHandler = () => {
      playCount++;
      if (playCount < maxPlays) {
        soundScan.currentTime = 0;
        soundScan.play().catch(e => {});
      } else {
        soundScan.removeEventListener('ended', playHandler);
      }
    };
    
    soundScan.addEventListener('ended', playHandler);
    soundScan.play().catch(err => console.log("Scan sound blocked:", err));
  }

  let currentMsg = 0;
  const totalMsgs = PARSING_MSGS.length;
  
  const interval = setInterval(() => {
    if (currentMsg < totalMsgs) {
      // 插入一条解析语句
      const line = document.createElement('div');
      line.className = 'parsing-line';
      line.textContent = PARSING_MSGS[currentMsg];
      container.appendChild(line);
      
      // 更新进度
      const progress = Math.round(((currentMsg + 1) / totalMsgs) * 100);
      bar.style.width = progress + '%';
      percentTxt.textContent = progress + '%';
      
      currentMsg++;
      
      // 滚动到底部
      container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
    } else {
      clearInterval(interval);

      // 停止扫描音效并清除事件监听
      if (soundScan) {
        soundScan.pause();
        soundScan.currentTime = 0;
        soundScan.removeEventListener('ended', playHandler);
      }

      // 解析完成，计算结果并跳转
      setTimeout(() => {
        const key = calculateResult(state.answers);
        state.result = PERSONALITIES[key];
        showResultScreen();
      }, 800);
    }
  }, 500); // 每 500ms 蹦出一个词条
}

/* ─────────────────────────────────────
   8. RESULT SCREEN
───────────────────────────────────── */
function showResultScreen() {
  const p = state.result;
  $('result-poster').src = p.poster;
  $('result-name').textContent = p.name || Object.keys(PERSONALITIES).find(k => PERSONALITIES[k] === p);
  $('result-bg').style.background = p.bgGradient;
  showScreen('result');
}

/* ─────────────────────────────────────
   9. DETAIL SCREEN
───────────────────────────────────── */
function showDetailScreen() {
  const p = state.result;
  const name = Object.keys(PERSONALITIES).find(k => PERSONALITIES[k] === p);

  // Header
  $('detail-header-bg').style.background = p.bgGradient;
  $('detail-number').textContent = p.number;
  $('detail-name-big').textContent = name;
  $('detail-mbti-tag').textContent = p.mbti;
  $('detail-tagline').textContent = p.tagline;

  // Poster
  $('detail-poster-small').src = p.poster;

  // Desc
  // Desc (排版优化：分段展示)
  const descEl = $('detail-desc');
  descEl.innerHTML = '';
  if (p.desc) {
    const sentences = p.desc.split('。').filter(s => s.trim().length > 0);
    sentences.forEach(s => {
      const item = document.createElement('div');
      item.className = 'desc-sentence';
      item.textContent = s + '。';
      descEl.appendChild(item);
    });
  }

  // Behaviors
  const behaviorEl = $('detail-behaviors');
  behaviorEl.innerHTML = '';
  if (p.behaviors) {
    p.behaviors.forEach(b => {
      const item = document.createElement('div');
      item.className = 'behavior-item';
      item.textContent = b;
      item.style.borderLeftColor = p.color;
      behaviorEl.appendChild(item);
    });
  }

  // Traits (核心属性修复)
  const traitsEl = $('detail-traits');
  traitsEl.innerHTML = '';
  if (p.traits) {
    p.traits.forEach(t => {
      const tag = document.createElement('div');
      tag.className = 'trait-tag';
      tag.textContent = t.label;
      tag.style.color = t.color;
      tag.style.background = t.bg;
      tag.style.borderColor = t.color + '55';
      traitsEl.appendChild(tag);
    });
  }

  // Quote
  $('detail-quote').textContent = p.quote;

  showScreen('detail');

  // Radar chart (after screen transition)
  setTimeout(() => drawRadar(p.radar, p.color), 400);
}

/* ─────────────────────────────────────
   10. RADAR CHART (Canvas)
───────────────────────────────────── */
function drawRadar(data, color) {
  const canvas = $('radar-chart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const labels = Object.keys(data);
  const values = Object.values(data);
  const n = labels.length;
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const R = Math.min(cx, cy) - 36;
  const angleStep = (Math.PI * 2) / n;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Grid
  for (let ring = 1; ring <= 4; ring++) {
    const r = (R / 4) * ring;
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const angle = angleStep * i - Math.PI / 2;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = 'rgba(0,0,0,0.07)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Axes
  for (let i = 0; i < n; i++) {
    const angle = angleStep * i - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + R * Math.cos(angle), cy + R * Math.sin(angle));
    ctx.strokeStyle = 'rgba(0,0,0,0.08)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Data polygon (animated)
  let progress = 0;
  function animateRadar() {
    progress = Math.min(progress + 0.06, 1);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Redraw grid
    for (let ring = 1; ring <= 4; ring++) {
      const r = (R / 4) * ring;
      ctx.beginPath();
      for (let i = 0; i < n; i++) {
        const angle = angleStep * i - Math.PI / 2;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = 'rgba(0,0,0,0.07)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    for (let i = 0; i < n; i++) {
      const angle = angleStep * i - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + R * Math.cos(angle), cy + R * Math.sin(angle));
      ctx.strokeStyle = 'rgba(0,0,0,0.08)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Filled area
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const angle = angleStep * i - Math.PI / 2;
      const val = (values[i] / 100) * R * progress;
      const x = cx + val * Math.cos(angle);
      const y = cy + val * Math.sin(angle);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = color + '33';
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Dots
    for (let i = 0; i < n; i++) {
      const angle = angleStep * i - Math.PI / 2;
      const val = (values[i] / 100) * R * progress;
      const x = cx + val * Math.cos(angle);
      const y = cy + val * Math.sin(angle);
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    }

    // Labels (always full opacity)
    ctx.font = 'bold 11px "Noto Sans SC", sans-serif';
    ctx.fillStyle = '#3A3A4A';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < n; i++) {
      const angle = angleStep * i - Math.PI / 2;
      const lx = cx + (R + 22) * Math.cos(angle);
      const ly = cy + (R + 22) * Math.sin(angle);
      ctx.fillText(labels[i], lx, ly);
    }

    if (progress < 1) requestAnimationFrame(animateRadar);
  }
  animateRadar();
}

/* ─────────────────────────────────────
   11. SHARE SCREEN (生成长图版)
───────────────────────────────────── */
function showShareScreen() {
  const shareImg = $('share-preview-img');
  
  if (state.result && state.result.poster) {
    // 还原为最稳定的方案：直接使用现成的人格海报图片
    shareImg.src = state.result.poster;
    shareImg.style.height = 'auto';
    shareImg.style.maxHeight = '70vh'; 
    shareImg.style.objectFit = 'contain';
    shareImg.style.display = 'block';
  }
  
  showScreen('share');
  showToast('📥 长按保存你的专属档案卡');
}

/* ─────────────────────────────────────
   12. RESET
───────────────────────────────────── */
function resetQuiz() {
  state.currentQ = 0;
  state.answers = [];
  state.result = null;
  state.nickname = '';
  const bar = $('parsing-bar');
  if (bar) bar.style.width = '0%';
  const container = $('parsing-lines');
  if (container) container.innerHTML = '';
}

/* ─────────────────────────────────────
   13. EVENT LISTENERS
───────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

  // 1. Cover → Intro
  $('btn-cover-enter').addEventListener('click', () => {
    showScreen('intro');
  });

  // 2. Intro → Quiz
  $('btn-intro-start').addEventListener('click', () => {
    resetQuiz();
    renderQuestion(0, false);
    showScreen('quiz');
  });

  // 3. Nickname → Parsing
  $('btn-generate-result') && $('btn-generate-result').addEventListener('click', () => {
    const name = $('input-nickname').value.trim();
    startPersonalityParsing(name);
  });
  $('input-nickname') && $('input-nickname').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      const name = $('input-nickname').value.trim();
      startPersonalityParsing(name);
    }
  });

  // 4. Quiz Navigation
  $('btn-quiz-back').addEventListener('click', () => {
    if (state.currentQ > 0) {
      state.currentQ--;
      renderQuestion(state.currentQ);
    } else {
      showScreen('intro');
    }
  });

  // Answers
  ['a', 'b', 'c', 'd'].forEach(id => {
    const el = $('option-' + id);
    if (el) el.addEventListener('click', () => handleAnswer(id.toUpperCase()));
  });

  // 5. Results Screen (Screen 5)
  $('btn-view-detail').addEventListener('click', () => showDetailScreen());
  $('btn-share-result').addEventListener('click', () => showShareScreen());

  // 6. Detail Screen (Screen 6)
  $('btn-detail-back').addEventListener('click', () => showScreen('result'));
  
  // Footer: 分享
  $('btn-share-detail') && $('btn-share-detail').addEventListener('click', () => {
    showShareScreen();
  });
  
  // Footer: 重测
  $('btn-reset-detail') && $('btn-reset-detail').addEventListener('click', () => {
    resetQuiz();
    showScreen('cover');
  });

  // 7. Share Screen (Screen 7)
  $('btn-share-close').addEventListener('click', () => {
    showScreen('detail');
  });
  $('btn-share-done').addEventListener('click', () => {
    showToast('📤 记得长按图片分享给好友哦！');
    setTimeout(() => showScreen('detail'), 1500);
  });

  // 8. Visual Perks
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('contextmenu', e => e.preventDefault());
  });

  // 9. Music Control Logic
  const bgm = $('bgm');
  const soundBubble = $('sound-bubble');
  const musicToggle = $('music-toggle');
  let isPlaying = false;

  // 暴露给全局或对话逻辑的音效播放函数
  window.playBubbleSound = function() {
    if (soundBubble) {
      soundBubble.currentTime = 0;
      soundBubble.play().catch(err => console.log("Sound effect blocked:", err));
    }
  };

  // 11. 同步音乐按钮状态（处理 autoplay 情况）
  bgm && bgm.addEventListener('play', () => {
    isPlaying = true;
    if (musicToggle) {
      musicToggle.classList.add('playing');
      musicToggle.classList.remove('paused');
    }
  });

  const toggleMusic = () => {
    if (!bgm) return;
    if (isPlaying) {
      bgm.pause();
      if (musicToggle) {
        musicToggle.classList.remove('playing');
        musicToggle.classList.add('paused');
      }
    } else {
      bgm.play().catch(err => console.log("Play blocked:", err));
      if (musicToggle) {
        musicToggle.classList.add('playing');
        musicToggle.classList.remove('paused');
      }
    }
    isPlaying = !isPlaying;
  };

  musicToggle && musicToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMusic();
  });

  // 10. 交互瞬间即刻启动音乐
  $('btn-cover-enter').addEventListener('click', () => {
    if (!isPlaying) toggleMusic();
    showScreen('intro');
  });

  // 其他交互也作为兜底触发
  const startAudioOnFirstClick = () => {
    if (!isPlaying) toggleMusic();
    document.removeEventListener('click', startAudioOnFirstClick);
    document.removeEventListener('touchstart', startAudioOnFirstClick);
  };
  document.addEventListener('click', startAudioOnFirstClick);
  document.addEventListener('touchstart', startAudioOnFirstClick);
});
