/* 事件 → 抖音讲解视频映射
 * 键格式：<dynastyKey>:<year>
 * 选取口径：相关性优先，合格候选内 comment_count 降序（搜索接口不返回播放量，只有点赞与评论）
 * 字段来源：video_search 实际返回，未做人工改写
 * 嵌入方式：官方 https://open.douyin.com/player/video?vid=<videoId>&autoplay=1
 *   该端点实测无 X-Frame-Options / 无 CSP，且
 *   POST /api/douyin/v1/open/auth/embed_video/ {item_id:<id>} 返回 {"auth_result":true}
 *   不需要 client_key，不校验来源域名
 * 生成脚本：_tooling/_gen_douyin_links.js —— 不要手改本文件
 * 条目数：595
 */
(function () {
  if (typeof window === 'undefined') return;
  window.DOUYIN_EVENT_VIDEOS = {
    'beisong:1002': {
      videoId: '7427405856964234531',
      title: '一口气看完西夏建国全过程',
      author: '抖音',
      likeCount: 8363,
      commentCount: 575,
      publishTime: '2024-10-19',
      backupIds: ['7708673051805928731', '7693240843775877305'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:1004': {
      videoId: '7637886686948729446',
      title: '澶州之战与檀渊之盟#宋真宗赵恒和宰相寇准 #萧太后',
      author: '抖音',
      likeCount: 62,
      commentCount: 8,
      publishTime: '2026-05-09',
      backupIds: ['7672716687375961396', '7473675354167692584'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:1007': {
      videoId: '7673395984424826024',
      title: '中京大明塔 全国现存体积最大的一座古塔',
      author: '抖音',
      likeCount: 890,
      commentCount: 66,
      publishTime: '2026-08-13',
      backupIds: ['7614173356984005553', '7584999164083146021'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:1014': {
      videoId: '7609060611318722473',
      title: '宋真宗升应天府为南京，强化正统，构建四京制，促区域发展#历史知识分享',
      author: '抖音',
      likeCount: 25,
      commentCount: 2,
      publishTime: '2026-02-21',
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:1023': {
      videoId: '7668152921053318436',
      title: '大宋交子的金融真相！人类第一张纸币为何诞生在四川？',
      author: '抖音',
      likeCount: 98,
      commentCount: 4,
      publishTime: '2026-08-02',
      backupIds: ['7672435297585515786', '7686082612468747530'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:1038': {
      videoId: '7650332725081148718',
      title: '西夏竟然不叫西夏？一个被叫错千年的王朝！',
      author: '抖音',
      likeCount: 706,
      commentCount: 95,
      publishTime: '2026-06-12',
      backupIds: ['7702897376008195354', '7644622056080107419'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:1041': {
      videoId: '7700494795626113509',
      title: '这一战，宋军名将任福带着精锐主动追击……',
      author: '抖音',
      likeCount: 2,
      commentCount: 0,
      publishTime: '2026-10-25',
      backupIds: ['7639375538003655796', '7704246994612653322'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:1042': {
      videoId: '7670197164106867891',
      title: '重熙增币—辽国趁火打劫，大宋花钱买太平',
      author: '抖音',
      likeCount: 40,
      commentCount: 1,
      publishTime: '2026-08-04',
      backupIds: ['7474972804832660771', '7317958920243367207'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:1043': {
      videoId: '7703895760241228682',
      title: '先忧后乐，读懂庆历新政的遗憾',
      author: '抖音',
      likeCount: 41,
      commentCount: 16,
      publishTime: '2026-11-03',
      backupIds: ['7707869841344023846', '7680546330023841033'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:1044': {
      videoId: '7672001569362481114',
      title: '庆历和议—打了三年仗，发而低头认大哥',
      author: '抖音',
      likeCount: 60,
      commentCount: 6,
      publishTime: '2026-08-09',
      backupIds: ['7288662417381379387', '7613324621525913270'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:1048': {
      videoId: '7700196008160169252',
      title: '北宋回河之争 北宋时期，三次封堵黄河北流，强行让黄河回到东流',
      author: '抖音',
      likeCount: 254,
      commentCount: 49,
      publishTime: '2026-10-24',
      backupIds: ['7706028557348944383', '7401789102481214731'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:1057': {
      videoId: '7702358961781050674',
      title: '一场考试，考出了半部北宋史',
      author: '抖音',
      likeCount: 44,
      commentCount: 1,
      publishTime: '2026-10-30',
      backupIds: ['7233003053668928825', '7702378095239701369'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:1069': {
      videoId: '7576452678882136467',
      title: '1069年宋神宗启用王安石推行熙宁变法',
      author: '抖音',
      likeCount: 488,
      commentCount: 90,
      publishTime: '2025-11-25',
      backupIds: ['7658105517398641920', '7699690774728205041'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:1072': {
      videoId: '7677236877115641103',
      title: '北宋文官王韶，熙河开边打出大宋少见胜仗',
      author: '抖音',
      likeCount: 42,
      commentCount: 4,
      publishTime: '2026-08-28',
      backupIds: ['7674646472248524534', '7637470722596229221'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:1084': {
      videoId: '7693750534822628736',
      title: '司马光最狠的事，不是砸缸，用19年写了中国半部史《资治通鉴》',
      author: '抖音',
      likeCount: 2599,
      commentCount: 192,
      publishTime: '2026-10-07',
      backupIds: ['7706140902506841977', '7572127930562727204'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:1085': {
      videoId: '7693818176815009024',
      title: '元祐更化 一场以“恢复”为名的政治清算',
      author: '抖音',
      likeCount: 63,
      commentCount: 1,
      publishTime: '2026-10-07',
      backupIds: ['7654408301270125878', '7123414801304292616'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:1104': {
      videoId: '7699066891653958953',
      title: '河湟开边：北宋版图最大之时，竟是亡国前夜',
      author: '抖音',
      likeCount: 1,
      commentCount: 0,
      publishTime: '2026-10-21',
      backupIds: ['7688840032207064361', '7642339939552608357'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:1105': {
      videoId: '7692770232809762742',
      title: '花石纲始—为造艮岳，江南百姓的无尽苦难',
      author: '抖音',
      likeCount: 14,
      commentCount: 1,
      publishTime: '2026-10-04',
      backupIds: ['7657159592710917427', '7618762785123601698'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:1115': {
      videoId: '7679386831179353354',
      title: '横扫中原女真霸业',
      author: '抖音',
      likeCount: 5227,
      commentCount: 312,
      publishTime: '2026-08-29',
      backupIds: ['7700072399807463653', '7622665355982277951'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:1120': {
      videoId: '7623718255571586310',
      title: '宋金联合海上之盟 北宋联金灭辽',
      author: '抖音',
      likeCount: 1004,
      commentCount: 308,
      publishTime: '2026-04-01',
      backupIds: ['7700285984537535337', '7638235054699010469'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:1121': {
      videoId: '7679102420487603323',
      title: '童贯平定方腊起义',
      author: '抖音',
      likeCount: 335,
      commentCount: 12,
      publishTime: '2026-08-31',
      backupIds: ['7707206156527186843', '6993858011106200846'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:1123': {
      videoId: '7697600093340399978',
      title: '交割燕京—大宋最憋屈的天价空城 宣和五年宋金交割燕京',
      author: '抖音',
      likeCount: 35,
      commentCount: 6,
      publishTime: '2026-10-17',
      backupIds: ['7706737086874897664', '7670414995923016155'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:1125': {
      videoId: '7506895091899714873',
      title: '金灭大辽！女真人满万不可敌？',
      author: '抖音',
      likeCount: 62,
      commentCount: 12,
      publishTime: '2025-05-21',
      backupIds: ['7689983832795204907', '7194402738879384864'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:1127': {
      videoId: '7605655735661333823',
      title: '靖康之耻：宋朝最黑暗的一天',
      author: '抖音',
      likeCount: 17411,
      commentCount: 791,
      publishTime: '2026-02-12',
      backupIds: ['7702098288376393462', '7690322538441805099'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:960': {
      videoId: '7595158083325025657',
      title: '这是宋太祖赵匡胤发动陈桥兵变，黄袍加身的地方，陈桥驿',
      author: '抖音',
      likeCount: 10911,
      commentCount: 407,
      publishTime: '2026-01-14',
      backupIds: ['7702797895423255273', '7302282803947834634'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:961': {
      videoId: '7604881250876784207',
      title: '961年赵匡胤采纳赵普建议，通过酒宴解除高阶军官兵权',
      author: '抖音',
      likeCount: 901,
      commentCount: 54,
      publishTime: '2026-02-09',
      backupIds: ['7607089526564998446', '7701633339547257051'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:963': {
      videoId: '7695768230085889280',
      title: '荆湖之战',
      author: '抖音',
      likeCount: 17,
      commentCount: 5,
      publishTime: '2026-10-12',
      backupIds: ['7706841396149374223', '7606187181183117987'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:965': {
      videoId: '7694221783989292338',
      title: '十四万大军不战而降，一个深宫女人写下了28个字',
      author: '抖音',
      likeCount: 61,
      commentCount: 6,
      publishTime: '2026-10-08',
      backupIds: ['7702063886475726080', '7623341705420508452'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:971': {
      videoId: '7699469479289931995',
      title: '南汉之战是赵匡胤统打得最轻松的一站吗？',
      author: '抖音',
      likeCount: 35,
      commentCount: 2,
      publishTime: '2026-10-22',
      backupIds: ['7707260898137705771', '7141294944005786910'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:975': {
      videoId: '7698588601092996709',
      title: '北宋灭南唐：最窝囊的盛世亡国',
      author: '抖音',
      likeCount: 12,
      commentCount: 0,
      publishTime: '2026-10-20',
      backupIds: ['7616392449204501907', '7428554444209474843'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:976': {
      videoId: '7700548844061738681',
      title: '北宋篇·宋太祖（第八集）：烛影斧声',
      author: '抖音',
      likeCount: 46,
      commentCount: 6,
      publishTime: '2026-10-25',
      backupIds: ['7697603148076109106', '7277538351480065343'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:978': {
      videoId: '7601774389167721764',
      title: '跟着太平年学历史｜吴越03：纳土归宋，是卖国还是大义',
      author: '抖音',
      likeCount: 382,
      commentCount: 188,
      publishTime: '2026-02-01',
      backupIds: ['7604407633591766310', '7633795245473905894'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:979': {
      videoId: '7707214753378389299',
      title: '高梁河之战，赵光义御驾亲征，宋军为什么还是输得这么惨？',
      author: '抖音',
      likeCount: 35,
      commentCount: 6,
      publishTime: '2026-11-12',
      backupIds: ['7619016187233439014', '7530872572506869032'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:986': {
      videoId: '7594647202989010801',
      title: '中国历史事件 陈家谷之战',
      author: '抖音',
      likeCount: 12,
      commentCount: 1,
      publishTime: '2026-01-13',
      backupIds: ['7691787688411696411', '7075911641531010312'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'beisong:997': {
      videoId: '7606671018572142227',
      title: '北宋至道三年分天下为十五路，强化中央集权，形成路级行政体系#古代人物历史故事讲解大全',
      author: '抖音',
      likeCount: 29,
      commentCount: 2,
      publishTime: '2026-02-14',
      backupIds: ['7356081053318024484', '7262890450124557623'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-476': {
      videoId: '7646343485591751907',
      title: '公元前476年春秋落幕',
      author: '抖音',
      likeCount: 31,
      commentCount: 2,
      publishTime: '2026-06-01',
      backupIds: ['7687822936987919726', '7644549863355963304'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-478': {
      videoId: '7680492679860022399',
      title: '笠泽之战：勾践的“卧薪尝胆”与三千越甲可吞吴',
      author: '抖音',
      likeCount: 14,
      commentCount: 1,
      publishTime: '2026-09-01',
      backupIds: ['7487841796794436924', '7691081614188912753'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-479': {
      videoId: '7322346309753654579',
      title: '公元前479年，孔子死，《春秋》绝笔，史沉流水',
      author: '抖音',
      likeCount: 59,
      commentCount: 7,
      publishTime: '2024-01-10',
      backupIds: ['7446942521642601743', '7564373680144492426'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-482': {
      videoId: '7518195125651148090',
      title: '第234集 黄池会盟',
      author: '抖音',
      likeCount: 193,
      commentCount: 95,
      publishTime: '2025-06-21',
      backupIds: ['7653011367917636916', '7365424133204692234'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-494': {
      videoId: '7705432791429723643',
      title: '夫椒之战｜会稽蒙难，卧薪前传',
      author: '抖音',
      likeCount: 36,
      commentCount: 20,
      publishTime: '2026-11-07',
      backupIds: ['7617457215465641460', '7694622548318817576'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-496': {
      videoId: '7652321868896062739',
      title: '『深度解读』堪称传奇的槜李之战是如何实现以少胜多的？',
      author: '抖音',
      likeCount: 308,
      commentCount: 21,
      publishTime: '2026-06-17',
      backupIds: ['7705308285470239717', '7428384701393489186'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-506': {
      videoId: '7676798110466673930',
      title: '别的诸侯国丢国都便亡国，楚国国都屡次沦陷，为何依旧能屹立不倒',
      author: '抖音',
      likeCount: 16028,
      commentCount: 949,
      publishTime: '2026-08-22',
      backupIds: ['7696420520930529701', '7704632090247171362'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-514': {
      videoId: '7570601540982017322',
      title: '一口气看完伍子胥指使专诸刺王僚的全过程及吴王阖闾的上位之路',
      author: '抖音',
      likeCount: 51,
      commentCount: 4,
      publishTime: '2025-11-09',
      backupIds: ['7707861291787898163', '7696016680606631418'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-520': {
      videoId: '7695924487204097216',
      title: '#东周二十五王 #周悼王 #王子朝之乱',
      author: '抖音',
      likeCount: 12,
      commentCount: 2,
      publishTime: '2026-10-13',
      backupIds: ['7364358942337584393', '7528529958860328252'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-522': {
      videoId: '7347974184691174683',
      title: '司马迁《史记》言：声公五年（前522年），郑相子产卒，郑人皆哭泣，悲之如亡亲戚',
      author: '抖音',
      likeCount: 32,
      commentCount: 5,
      publishTime: '2024-03-19',
      backupIds: ['7703522491771161871', '7639150675788772788'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-536': {
      videoId: '7703498553004607163',
      title: '2500年前，法律第一次被看见',
      author: '抖音',
      likeCount: 23,
      commentCount: 5,
      publishTime: '2026-11-02',
      backupIds: ['7605904688197751537', '7704942425634098442'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-546': {
      videoId: '7648651679558077736',
      title: '晋楚鄢陵血战，晋悼公短暂复兴；最终向戌弭兵。',
      author: '抖音',
      likeCount: 36,
      commentCount: 0,
      publishTime: '2026-06-07',
      backupIds: ['7690549649249176872', '7558263580378795322'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-548': {
      videoId: '7637149536204453491',
      title: '崔杼弑君：权臣屠刀斩不死，史官之笔照千秋',
      author: '抖音',
      likeCount: 357,
      commentCount: 32,
      publishTime: '2026-05-08',
      backupIds: ['7702425659947764347', '7684234303459680842'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-551': {
      videoId: '7634429688412984422',
      title: '公元前 551 年，孔子生于鲁国陬邑，父母曾祷于尼山求子',
      author: '抖音',
      likeCount: 52,
      commentCount: 4,
      publishTime: '2026-04-30',
      backupIds: ['7701592798940116137', '7696110600980064585'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-563': {
      videoId: '7432248992907480360',
      title: '春秋战国（87）——一代雄主晋悼公登场！',
      author: '抖音',
      likeCount: 3383,
      commentCount: 130,
      publishTime: '2024-11-01',
      backupIds: ['7662479532481350958', '7643030693082319994'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-575': {
      videoId: '7622291323831225606',
      title: '春秋左传147：鄢陵之战（公元前575年）',
      author: '抖音',
      likeCount: 43,
      commentCount: 2,
      publishTime: '2026-03-28',
      backupIds: ['7708574528172256164', '7670307911020662054'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-584': {
      videoId: '7619303356854463397',
      title: '强大吴国——巫臣',
      author: '抖音',
      likeCount: 41,
      commentCount: 0,
      publishTime: '2026-03-20',
      backupIds: ['7699756150044699219', '7684628349334900018'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-589': {
      videoId: '7639325349616060273',
      title: '《左传》解读第16期 齐晋鞍之战，为什么说“灭此朝食”是立Flag',
      author: '抖音',
      likeCount: 44,
      commentCount: 5,
      publishTime: '2026-05-13',
      backupIds: ['7597785811366497571', '7642308858945679945'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-597': {
      videoId: '7706393225266777344',
      title: '春秋最离谱战役：楚军追着晋军打，中途还停下来教敌人怎么逃跑',
      author: '抖音',
      likeCount: 5,
      commentCount: 2,
      publishTime: '2026-11-10',
      backupIds: ['7667465644677418280', '7684624094024731913'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-606': {
      videoId: '7648247083694132522',
      title: '春秋风云 第七章：一鸣惊人 楚庄问鼎 下',
      author: '抖音',
      likeCount: 1316,
      commentCount: 89,
      publishTime: '2026-06-06',
      backupIds: ['7708410592607931675', '7684428443014384360'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-613': {
      videoId: '7680785611254507953',
      title: '装糊涂三年，不是傻，是怕，三年不鸣，一鸣惊人背后的真相',
      author: '抖音',
      likeCount: 162,
      commentCount: 60,
      publishTime: '2026-09-02',
      backupIds: ['7604352823019100325', '7636632645137716155'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-623': {
      videoId: '7705336307328798002',
      title: '帮助秦国横扫天下的能臣，为什么很多都来自别的诸侯国',
      author: '抖音',
      likeCount: 3508,
      commentCount: 183,
      publishTime: '2026-11-07',
      backupIds: ['7704708537809974891', '7694966155009625359'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-627': {
      videoId: '7698949781804141850',
      title: '秦国立国篇之崤之战',
      author: '抖音',
      likeCount: 3,
      commentCount: 0,
      publishTime: '2026-10-24',
      backupIds: ['7697823636933678527', '7554606673080421683'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-630': {
      videoId: '7578114123741859107',
      title: '30分钟深度解读《烛之武退秦师》：看透利益博弈',
      author: '抖音',
      likeCount: 4723,
      commentCount: 181,
      publishTime: '2025-11-29',
      rankBasis: 'comment'
    },
    'chunqiu:-632': {
      videoId: '7641828490389018742',
      title: '春秋霸主晋文公的一生：重耳复国 城濮之战 践土会盟',
      author: '抖音',
      likeCount: 64,
      commentCount: 18,
      publishTime: '2026-05-20',
      rankBasis: 'comment'
    },
    'chunqiu:-636': {
      videoId: '7693872601612979491',
      title: '春秋戰國君主錄第二卷・晉文公重耳',
      author: '抖音',
      likeCount: 0,
      commentCount: 0,
      publishTime: '',
      backupIds: ['7688373428222545178', '7682328258171489545'],
      verifiedAt: '2026-11-18',
      verdict: 'bad',
      rankBasis: 'comment'
    },
    'chunqiu:-638': {
      videoId: '7706137652784925978',
      title: '泓水之战：他输了一场仗，被骂了两千年',
      author: '抖音',
      likeCount: 0,
      commentCount: 0,
      publishTime: '',
      backupIds: ['7707954486437793075', '7708012732137606438'],
      verifiedAt: '2026-11-18',
      verdict: 'bad',
      rankBasis: 'comment'
    },
    'chunqiu:-643': {
      videoId: '7215178944226659621',
      title: '齐桓公病逝后，五个儿子停尸不顾、束甲相攻',
      author: '抖音',
      likeCount: 101,
      commentCount: 25,
      publishTime: '2023-03-27',
      backupIds: ['7708765928096588649', '7698311638000192794'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-645': {
      videoId: '7012585003783556363',
      title: '韩原之战，秦穆公神奇获胜，义释晋惠公，三救晋难',
      author: '抖音',
      likeCount: 14108,
      commentCount: 198,
      publishTime: '2021-09-27',
      backupIds: ['7668923914889743656'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-651': {
      videoId: '7585367731537710346',
      title: '第251集 葵丘会盟',
      author: '抖音',
      likeCount: 179,
      commentCount: 64,
      publishTime: '2025-12-19',
      backupIds: ['7679734313550826739', '7706082471300959542'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-655': {
      videoId: '7694855257221860646',
      title: '成语唇亡齿寒的由来：晋国兵不血刃连吞虞虢二国',
      author: '抖音',
      likeCount: 5773,
      commentCount: 165,
      publishTime: '2026-10-10',
      backupIds: ['7698169332521520399'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-656': {
      videoId: '7688184079443221350',
      title: '《古文观止》第九篇齐桓公伐楚盟屈完',
      author: '抖音',
      likeCount: 0,
      commentCount: 0,
      publishTime: '',
      backupIds: ['7683828432484011315', '7599303003170846330'],
      verifiedAt: '2026-11-18',
      verdict: 'bad',
      rankBasis: 'comment'
    },
    'chunqiu:-661': {
      videoId: '7559939828626165007',
      title: '中国古代战争史：057 晋灭耿霍魏之战',
      author: '抖音',
      likeCount: 5,
      commentCount: 3,
      publishTime: '2025-10-11',
      backupIds: ['7605011973427711241', '7689798230901677923'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-664': {
      videoId: '7578120340530875699',
      title: '第249集 伐戎救燕',
      author: '抖音',
      likeCount: 205,
      commentCount: 85,
      publishTime: '2025-11-30',
      backupIds: ['7628890842589805748', '7600629431480251377'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-681': {
      videoId: '7616870768978201866',
      title: '北杏会盟（前681年）：齐桓公首次以诸侯身份主盟',
      author: '抖音',
      likeCount: 72,
      commentCount: 27,
      publishTime: '2026-03-14',
      backupIds: ['7680572315662339391', '7595438535743946225'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-684': {
      videoId: '7568712988140539151',
      title: '长勺之战：一群亲戚为当国君打来打去，打出春秋第一个霸主',
      author: '抖音',
      likeCount: 529,
      commentCount: 30,
      publishTime: '2025-11-04',
      backupIds: ['7598909493199654159', '7693461510600789248'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-685': {
      videoId: '7638278529762839823',
      title: '管仲改革 齐国强大的根基，齐桓公霸业的引擎',
      author: '抖音',
      likeCount: 526,
      commentCount: 33,
      publishTime: '2026-05-11',
      backupIds: ['7679135254552087827', '7667215451671582051'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-701': {
      videoId: '7642874001592782126',
      title: '河南差点统一中国？春秋小霸郑国的巅峰与崩盘',
      author: '抖音',
      likeCount: 570,
      commentCount: 26,
      publishTime: '2026-05-23',
      backupIds: ['7659087336956792100', '7568610371579447220'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-707': {
      videoId: '7474521472237718847',
      title: '繻葛之战，撕裂礼法的箭鸣',
      author: '抖音',
      likeCount: 9803,
      commentCount: 227,
      publishTime: '2025-02-23',
      backupIds: ['7703507437462477897', '7707182455928671529'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-719': {
      videoId: '6854937103025835271',
      title: '“大义灭亲”的典故',
      author: '抖音',
      likeCount: 113266,
      commentCount: 1102,
      publishTime: '2020-07-30',
      backupIds: ['7673363299798404390', '7705580296427991483'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-720': {
      videoId: '7604782756128017253',
      title: '史记周本纪：周桓王姬林，东周第二代天子',
      author: '抖音',
      likeCount: 120,
      commentCount: 29,
      publishTime: '2026-02-09',
      backupIds: ['7485556165204643123', '7676435664119860530'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-722': {
      videoId: '7673915050905619727',
      title: '孔子《春秋》跳过48年不敢写，这里藏着历史最大的禁忌',
      author: '抖音',
      likeCount: 100,
      commentCount: 15,
      publishTime: '2026-08-23',
      backupIds: ['7700479912193117818', '7618150772937988219'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-743': {
      videoId: '7259668178006019343',
      title: '一口气看完春秋小霸郑庄公的一生',
      author: '抖音',
      likeCount: 0,
      commentCount: 0,
      publishTime: '',
      backupIds: ['7580196410928003761', '7611161923731696114'],
      verifiedAt: '2026-11-18',
      verdict: 'bad',
      rankBasis: 'comment'
    },
    'chunqiu:-767': {
      videoId: '7478255093100416293',
      title: '千年古县：名字背后的“搬家”大戏 #新郑 #新郑的由来',
      author: '抖音',
      likeCount: 483,
      commentCount: 42,
      publishTime: '2025-03-05',
      backupIds: ['7665918349133548809', '7697215882313528169'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'chunqiu:-770': {
      videoId: '7650398502685658408',
      title: '一次搬家，改写周朝百年格局 平王东迁背后的故事',
      author: '抖音',
      likeCount: 774,
      commentCount: 378,
      publishTime: '2026-06-13',
      backupIds: ['7696269898523840767', '7695327763179392306'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'donghan:105': {
      videoId: '7683494885319576878',
      title: '课本只讲蔡伦造纸却没告诉你他的另一面',
      author: '',
      likeCount: 0,
      commentCount: 8,
      publishTime: '2025-09-15',
      rankBasis: 'comment'
    },
    'donghan:107': {
      videoId: '7667904970301181203',
      title: '东汉（55）——百年羌乱：东汉覆灭的导火索',
      author: '',
      likeCount: 5786,
      commentCount: 158,
      publishTime: '2025-08-20',
      rankBasis: 'comment'
    },
    'donghan:123': {
      videoId: '7578695887670964666',
      title: '班勇——勇承父志再通西域',
      author: '',
      likeCount: 150,
      commentCount: 59,
      publishTime: '2023-11-15',
      rankBasis: 'comment'
    },
    'donghan:132': {
      videoId: '7670578624814140682',
      title: '东汉时期的发明家张衡到底有多厉害',
      author: '',
      likeCount: 440,
      commentCount: 46,
      publishTime: '2025-08-25',
      rankBasis: 'comment'
    },
    'donghan:144': {
      videoId: '7673065226488581426',
      title: '东汉（62）——东汉传奇外戚梁氏家族崛起之路',
      author: '',
      likeCount: 4566,
      commentCount: 95,
      publishTime: '2025-09-05',
      rankBasis: 'comment'
    },
    'donghan:159': {
      videoId: '7314894417419324683',
      title: '汉桓帝厕所政变诛梁冀',
      author: '',
      likeCount: 0,
      commentCount: 45,
      publishTime: '2020-08-20',
      rankBasis: 'comment'
    },
    'donghan:166': {
      videoId: '7650280394008365146',
      title: '党锢之祸：东汉悲歌',
      author: '',
      likeCount: 534,
      commentCount: 62,
      publishTime: '2025-06-20',
      rankBasis: 'comment'
    },
    'donghan:177': {
      videoId: '7698241850088832625',
      title: '东汉北方边防是怎么崩的？',
      author: '',
      likeCount: 0,
      commentCount: 2,
      publishTime: '2025-11-01',
      rankBasis: 'comment'
    },
    'donghan:184': {
      videoId: '7649057520225497215',
      title: '张角｜创太平道聚百万众为何最终功败垂成',
      author: '',
      likeCount: 0,
      commentCount: 33,
      publishTime: '2025-06-10',
      rankBasis: 'comment'
    },
    'donghan:189': {
      videoId: '7686039272733822217',
      title: '三国（15）——董卓进洛阳背后的始作俑者',
      author: '',
      likeCount: 7637,
      commentCount: 208,
      publishTime: '2025-09-20',
      rankBasis: 'comment'
    },
    'donghan:190': {
      videoId: '7644123510906284648',
      title: '三国两晋南北朝通史：联兵伐董',
      author: '',
      likeCount: 0,
      commentCount: 10,
      publishTime: '2025-05-30',
      rankBasis: 'comment'
    },
    'donghan:194': {
      videoId: '7392630313446395147',
      title: '一口气看完三国鼎立形成全过程',
      author: '',
      likeCount: 117526,
      commentCount: 4402,
      publishTime: '2021-10-10',
      rankBasis: 'comment'
    },
    'donghan:195': {
      videoId: '7650277067149896571',
      title: '孙策平定江东（公元195~199年）',
      author: '',
      likeCount: 0,
      commentCount: 1,
      publishTime: '2025-06-25',
      rankBasis: 'comment'
    },
    'donghan:196': {
      videoId: '7555846393774378279',
      title: '曹操挟天子以令诸侯',
      author: '',
      likeCount: 404,
      commentCount: 79,
      publishTime: '2023-07-15',
      rankBasis: 'comment'
    },
    'donghan:198': {
      videoId: '7668217325595034548',
      title: '三国水淹下邳：谁淹谁？为何而淹？',
      author: '',
      likeCount: 0,
      commentCount: 20,
      publishTime: '2025-08-15',
      rankBasis: 'comment'
    },
    'donghan:200': {
      videoId: '7678189924167830838',
      title: '为什么有人会觉得自己比袁绍厉害——官渡之战',
      author: '',
      likeCount: 1690,
      commentCount: 264,
      publishTime: '2025-09-25',
      rankBasis: 'comment'
    },
    'donghan:204': {
      videoId: '7599713813352516870',
      title: '东汉末年最惨烈的围城战发生在邺城',
      author: '',
      likeCount: 0,
      commentCount: 13,
      publishTime: '2023-12-20',
      rankBasis: 'comment'
    },
    'donghan:207': {
      videoId: '7678689410192437937',
      title: '三顾茅庐：隆中对',
      author: '',
      likeCount: 0,
      commentCount: 63,
      publishTime: '2025-09-20',
      rankBasis: 'comment'
    },
    'donghan:208': {
      videoId: '7688948206809419071',
      title: '赤壁之战：5万孙刘联军VS23万曹操军',
      author: '',
      likeCount: 6467,
      commentCount: 668,
      publishTime: '2025-10-10',
      rankBasis: 'comment'
    },
    'donghan:211': {
      videoId: '7706028098420051200',
      title: '潼关之战：马超之所以会输',
      author: '',
      likeCount: 0,
      commentCount: 4,
      publishTime: '2026-11-01',
      rankBasis: 'comment'
    },
    'donghan:214': {
      videoId: '7663662649277040049',
      title: '三国史精选解读：刘备与刘璋',
      author: '',
      likeCount: 472,
      commentCount: 554,
      publishTime: '2025-06-20',
      rankBasis: 'comment'
    },
    'donghan:215': {
      videoId: '7687079860665867502',
      title: '张辽威震逍遥津：3D推演八百破十万',
      author: '',
      likeCount: 236,
      commentCount: 1793,
      publishTime: '2025-09-15',
      rankBasis: 'comment'
    },
    'donghan:216': {
      videoId: '7553976532948241718',
      title: '曹操称魏王：权力转移的关键节点',
      author: '',
      likeCount: 0,
      commentCount: 15,
      publishTime: '2023-06-20',
      rankBasis: 'comment'
    },
    'donghan:219': {
      videoId: '7655376159537941810',
      title: '为什么关羽败走麦城时刘备诸葛亮没有派兵救',
      author: '',
      likeCount: 9669,
      commentCount: 1249,
      publishTime: '2025-07-20',
      rankBasis: 'comment'
    },
    'donghan:25': {
      videoId: '7690858823799606554',
      title: '《资治通鉴》精讲第65集：刘秀称帝，定都洛阳',
      author: '',
      likeCount: 0,
      commentCount: 12,
      publishTime: '2026-10-20',
      rankBasis: 'comment'
    },
    'donghan:36': {
      videoId: '7647780514446757130',
      title: '东汉（22）——成都屠城！吴汉灭公孙述',
      author: '',
      likeCount: 12788,
      commentCount: 2158,
      publishTime: '2025-06-12',
      rankBasis: 'comment'
    },
    'donghan:39': {
      videoId: '7633865108829031689',
      title: '刘秀度田事件：为何差点搞垮刚统一的东汉？',
      author: '',
      likeCount: 1587,
      commentCount: 38,
      publishTime: '2025-04-16',
      rankBasis: 'comment'
    },
    'donghan:43': {
      videoId: '7520190048734907684',
      title: '铜柱折，交趾灭——马援南征',
      author: '',
      likeCount: 23654,
      commentCount: 1166,
      publishTime: '2021-11-20',
      rankBasis: 'comment'
    },
    'donghan:48': {
      videoId: '7468842769742679330',
      title: '历史故事：匈奴的南北分裂(93)',
      author: '',
      likeCount: 0,
      commentCount: 9,
      publishTime: '2021-11-20',
      rankBasis: 'comment'
    },
    'donghan:68': {
      videoId: '7663262603363323146',
      title: '天下第一古刹——白马寺与佛教东传',
      author: '',
      likeCount: 33616,
      commentCount: 1863,
      publishTime: '2025-07-15',
      rankBasis: 'comment'
    },
    'donghan:69': {
      videoId: '7674845801260010779',
      title: '王景治理黄河：横跨豫鲁千里工程',
      author: '',
      likeCount: 673,
      commentCount: 26,
      publishTime: '2025-09-10',
      rankBasis: 'comment'
    },
    'donghan:73': {
      videoId: '7579401213129674010',
      title: '第34集|不入虎穴不得虎子——班超',
      author: '',
      likeCount: 2157,
      commentCount: 176,
      publishTime: '2023-11-20',
      rankBasis: 'comment'
    },
    'donghan:79': {
      videoId: '7672102964551226090',
      title: '白虎通义简介——白虎观会议',
      author: '',
      likeCount: 0,
      commentCount: 6,
      publishTime: '2025-08-20',
      rankBasis: 'comment'
    },
    'donghan:89': {
      videoId: '7642304821810669937',
      title: '窦宪稽落山破北匈奴',
      author: '',
      likeCount: 53479,
      commentCount: 1851,
      publishTime: '2025-05-20',
      rankBasis: 'comment'
    },
    'donghan:91': {
      videoId: '7664763584610470257',
      title: '金微山之战：800人击溃数万匈奴',
      author: '',
      likeCount: 953,
      commentCount: 44,
      publishTime: '2025-07-05',
      rankBasis: 'comment'
    },
    'donghan:92': {
      videoId: '7411780032873516297',
      title: '汉和帝智斗窦氏，永元之隆启新篇',
      author: '',
      likeCount: 0,
      commentCount: 14,
      publishTime: '2021-11-15',
      rankBasis: 'comment'
    },
    'donghan:97': {
      videoId: '7584622299152813369',
      title: '甘英-未抵大秦，功照千年！ #丝绸之路 #一带一路 #河西走廊 #历史 #西域风情',
      author: '抖音',
      likeCount: 215,
      commentCount: 171,
      publishTime: '2025-12-17',
      rankBasis: 'comment'
    },
    'dongjin:317': {
      videoId: '7650677932842776434',
      title: '一文读懂东晋11位皇帝',
      author: '',
      likeCount: 2088,
      commentCount: 145,
      publishTime: '2025-06-13',
      rankBasis: 'comment'
    },
    'dongjin:319': {
      videoId: '7643043661472054897',
      title: '资治通鉴：刘曜称帝改国号赵',
      author: '',
      likeCount: 214,
      commentCount: 23,
      publishTime: '2026-05-23',
      rankBasis: 'comment'
    },
    'dongjin:322': {
      videoId: '7702640775250578739',
      title: '王敦之乱（上集）：一场彻底击碎东晋皇权的兵变',
      author: '',
      likeCount: 8,
      commentCount: 8,
      publishTime: '2026-10-31',
      rankBasis: 'comment'
    },
    'dongjin:327': {
      videoId: '7702394304011211762',
      title: '高昌设郡，西域定盘（327年张骏置高昌郡）',
      author: '',
      likeCount: 15,
      commentCount: 2,
      publishTime: '2026-10-30',
      rankBasis: 'comment'
    },
    'dongjin:328': {
      videoId: '7449595229172157759',
      title: '东晋第二次内乱：苏峻之乱',
      author: '',
      likeCount: 172,
      commentCount: 31,
      publishTime: '2024-12-18',
      rankBasis: 'comment'
    },
    'dongjin:329': {
      videoId: '7504569108474711330',
      title: '东晋十六国07：前赵灭亡后赵称雄北方',
      author: '',
      likeCount: 1379,
      commentCount: 46,
      publishTime: '2025-05-15',
      rankBasis: 'comment'
    },
    'dongjin:335': {
      videoId: '7508254258416946470',
      title: '东晋十六国12：后赵与前燕正式交兵（慕容皝称燕王）',
      author: '',
      likeCount: 2502,
      commentCount: 103,
      publishTime: '2025-05-25',
      rankBasis: 'comment'
    },
    'dongjin:347': {
      videoId: '7491943100936391948',
      title: '桓温西征川蜀，一举灭亡成汉',
      author: '',
      likeCount: 3465,
      commentCount: 135,
      publishTime: '2025-04-11',
      rankBasis: 'comment'
    },
    'dongjin:350': {
      videoId: '7673187058949693809',
      title: '冉闵杀胡令：是解放汉人的救星还是乱世投机',
      author: '',
      likeCount: 4832,
      commentCount: 319,
      publishTime: '2026-08-13',
      rankBasis: 'comment'
    },
    'dongjin:351': {
      videoId: '7460603462061952294',
      title: '前秦后秦为何都定都长安（苻健建前秦）',
      author: '',
      likeCount: 35,
      commentCount: 108,
      publishTime: '2025-01-17',
      rankBasis: 'comment'
    },
    'dongjin:352': {
      videoId: '7699075303045401891',
      title: '五胡十六国：后赵兴衰史（冉魏灭亡，慕容儁称帝）',
      author: '',
      likeCount: 1080,
      commentCount: 243,
      publishTime: '2026-10-21',
      rankBasis: 'comment'
    },
    'dongjin:353': {
      videoId: '7423761065168653606',
      title: '兰亭雅集：天下第一行书《兰亭集序》的由来',
      author: '',
      likeCount: 113,
      commentCount: 49,
      publishTime: '2024-10-10',
      rankBasis: 'comment'
    },
    'dongjin:354': {
      videoId: '7155500253117156644',
      title: '王猛扪虱谈天下（桓温一伐灞上）',
      author: '',
      likeCount: 36,
      commentCount: 12,
      publishTime: '2022-10-17',
      rankBasis: 'comment'
    },
    'dongjin:356': {
      videoId: '7415060208671608073',
      title: '桓温第二次北伐：收复洛阳（356年）',
      author: '',
      likeCount: 22,
      commentCount: 10,
      publishTime: '2024-09-16',
      rankBasis: 'comment'
    },
    'dongjin:364': {
      videoId: '7038805493439139076',
      title: '桓温—“庚戌土断” #历史故事 #历史 #涨知识 #人物故事',
      author: '抖音',
      likeCount: 15,
      commentCount: 0,
      publishTime: '2021-12-07',
      rankBasis: 'comment'
    },
    'dongjin:369': {
      videoId: '7496356847314537765',
      title: '桓温第三次北伐，梦断枋头',
      author: '',
      likeCount: 1622,
      commentCount: 144,
      publishTime: '2025-04-23',
      rankBasis: 'comment'
    },
    'dongjin:370': {
      videoId: '7110760089706908965',
      title: '坑货慕容评是前燕灭亡的第一推手（王猛灭前燕）',
      author: '',
      likeCount: 2000,
      commentCount: 347,
      publishTime: '2022-06-19',
      rankBasis: 'comment'
    },
    'dongjin:376': {
      videoId: '7664060922310260330',
      title: '前秦宣昭帝苻坚：376年统一北方',
      author: '',
      likeCount: 806,
      commentCount: 48,
      publishTime: '2026-07-19',
      rankBasis: 'comment'
    },
    'dongjin:383': {
      videoId: '7620069204486647545',
      title: '8万对战87万！一条视频讲懂淝水之战',
      author: '',
      likeCount: 353,
      commentCount: 53,
      publishTime: '2026-03-22',
      rankBasis: 'comment'
    },
    'dongjin:384': {
      videoId: '7705028907392568616',
      title: '慕容鲜卑兴衰史：慕容垂建后燕',
      author: '',
      likeCount: 583,
      commentCount: 28,
      publishTime: '2026-11-06',
      rankBasis: 'comment'
    },
    'dongjin:385': {
      videoId: '7675559792546660587',
      title: '乞伏国仁：西秦建立者',
      author: '',
      likeCount: 67,
      commentCount: 22,
      publishTime: '2026-08-20',
      rankBasis: 'comment'
    },
    'dongjin:386': {
      videoId: '7337477207297707275',
      title: '386年拓跋珪建北魏即代王位',
      author: '',
      likeCount: 26,
      commentCount: 8,
      publishTime: '2024-02-20',
      rankBasis: 'comment'
    },
    'dongjin:395': {
      videoId: '7645273020303343259',
      title: '参合陂之殇',
      author: '',
      likeCount: 1521,
      commentCount: 47,
      publishTime: '2026-05-29',
      rankBasis: 'comment'
    },
    'dongjin:397': {
      videoId: '7697119432003058107',
      title: '五凉双雄：南凉建立（397年秃发乌孤）',
      author: '',
      likeCount: 35,
      commentCount: 6,
      publishTime: '2026-10-16',
      rankBasis: 'comment'
    },
    'dongjin:398': {
      videoId: '7705711738221579547',
      title: '拓跋珪少年复国建北魏（398年迁都平城称帝）',
      author: '',
      likeCount: 32,
      commentCount: 5,
      publishTime: '2026-11-10',
      rankBasis: 'comment'
    },
    'dongjin:399': {
      videoId: '7218135146988408116',
      title: '刘裕在镇江蒜山大战孙恩',
      author: '',
      likeCount: 122,
      commentCount: 18,
      publishTime: '2023-04-04',
      rankBasis: 'comment'
    },
    'dongjin:404': {
      videoId: '7451570401076874506',
      title: '历史故事之刘裕复晋亡晋（桓玄篡晋）',
      author: '',
      likeCount: 236,
      commentCount: 73,
      publishTime: '2024-12-23',
      rankBasis: 'comment'
    },
    'dongjin:407': {
      videoId: '7467046456424254783',
      title: '胡夏武烈帝赫连勃勃',
      author: '',
      likeCount: 182,
      commentCount: 55,
      publishTime: '2025-02-03',
      rankBasis: 'comment'
    },
    'dongjin:410': {
      videoId: '7687629373498821928',
      title: '刘裕灭南燕：义熙五年北伐',
      author: '',
      likeCount: 71,
      commentCount: 24,
      publishTime: '2026-10-04',
      rankBasis: 'comment'
    },
    'dongjin:413': {
      videoId: '7624674093614806858',
      title: '诗家说史之两晋：朱龄石灭谯蜀',
      author: '',
      likeCount: 116,
      commentCount: 26,
      publishTime: '2026-04-04',
      rankBasis: 'comment'
    },
    'dongjin:414': {
      videoId: '7688569781129137448',
      title: '秃发傉檀霸业终灰：南凉灭亡（西秦灭南凉）',
      author: '',
      likeCount: 67,
      commentCount: 20,
      publishTime: '2026-09-25',
      rankBasis: 'comment'
    },
    'dongjin:417': {
      videoId: '7121163373911346463',
      title: '王镇恶奇袭长安城——后秦灭亡',
      author: '',
      likeCount: 1710,
      commentCount: 215,
      publishTime: '2022-07-17',
      rankBasis: 'comment'
    },
    'dongjin:420': {
      videoId: '7437447886532824379',
      title: '资治通鉴南北朝第3期：刘裕建宋（420年代晋）',
      author: '',
      likeCount: 384,
      commentCount: 16,
      publishTime: '2024-11-15',
      rankBasis: 'comment'
    },
    'ming:1368': {
      videoId: '7090961464990698766',
      title: '中华上下五千年的故事：朱元璋建明',
      author: '抖音',
      likeCount: 532,
      commentCount: 15,
      publishTime: '2022-04-27',
      rankBasis: 'comment'
    },
    'ming:1369': {
      videoId: '7576982874642402277',
      title: '汉家打手，草原克星',
      author: '抖音',
      likeCount: 3722,
      commentCount: 401,
      publishTime: '2025-11-26',
      rankBasis: 'comment'
    },
    'ming:1371': {
      videoId: '7697282934159478043',
      title: '地图推演｜朱元璋伐蜀灭夏之战，瞿塘锁江，傅友德千里奇袭',
      author: '抖音',
      likeCount: 279,
      commentCount: 10,
      publishTime: '2026-10-16',
      rankBasis: 'comment'
    },
    'ming:1380': {
      videoId: '7563127008956386606',
      title: '洪武四大案：胡惟庸案',
      author: '抖音',
      likeCount: 7402,
      commentCount: 227,
      publishTime: '2025-10-20',
      rankBasis: 'comment'
    },
    'ming:1382': {
      videoId: '7617367472186643547',
      title: '云南人，你家是明朝时从南京柳树湾来云南的吗',
      author: '抖音',
      likeCount: 1124,
      commentCount: 430,
      publishTime: '2026-03-15',
      rankBasis: 'comment'
    },
    'ming:1388': {
      videoId: '7514965704072875299',
      title: '大明乘胜追击，北伐蒙元，蓝玉捕鱼儿海之战彻底覆灭北元',
      author: '抖音',
      likeCount: 4881,
      commentCount: 457,
      publishTime: '2025-06-12',
      rankBasis: 'comment'
    },
    'ming:1393': {
      videoId: '7543236966880890153',
      title: '蓝玉为什么必须要死？朱元璋为什么要杀他？',
      author: '抖音',
      likeCount: 11145,
      commentCount: 265,
      publishTime: '2025-08-27',
      rankBasis: 'comment'
    },
    'ming:1399': {
      videoId: '7591104490351152420',
      title: '深度拆解大明最险的皇权逆袭',
      author: '抖音',
      likeCount: 132164,
      commentCount: 4101,
      publishTime: '2026-01-03',
      rankBasis: 'comment'
    },
    'ming:1402': {
      videoId: '7666963590428067450',
      title: '中国古代中央中枢官制内阁制度',
      author: '抖音',
      likeCount: 22,
      commentCount: 8,
      publishTime: '2026-07-27',
      rankBasis: 'comment'
    },
    'ming:1405': {
      videoId: '7118875996375338271',
      title: '1405年7月11日明成祖朱棣命郑和从太仓刘家港起锚下西洋',
      author: '抖音',
      likeCount: 192,
      commentCount: 40,
      publishTime: '2022-07-11',
      rankBasis: 'comment'
    },
    'ming:1407': {
      videoId: '7319460356491988234',
      title: '交趾承宣布政使司（1407年设置，1427年废除）',
      author: '抖音',
      likeCount: 569,
      commentCount: 114,
      publishTime: '2024-01-02',
      rankBasis: 'comment'
    },
    'ming:1408': {
      videoId: '7685961205656631898',
      title: '《永乐大典》编纂始末：1403年解缙始编，1408年定稿',
      author: '抖音',
      likeCount: 173,
      commentCount: 19,
      publishTime: '2026-09-16',
      rankBasis: 'comment'
    },
    'ming:1413': {
      videoId: '7177080572827782458',
      title: '来看看，贵州建省以来的重大事件！',
      author: '抖音',
      likeCount: 5087,
      commentCount: 342,
      publishTime: '2022-12-15',
      rankBasis: 'comment'
    },
    'ming:1421': {
      videoId: '7704720240768440987',
      title: '朱棣夺位后迁都北京天子守国门，设东厂与锦衣卫制衡',
      author: '抖音',
      likeCount: 25,
      commentCount: 5,
      publishTime: '2026-11-06',
      rankBasis: 'comment'
    },
    'ming:1427': {
      videoId: '7616909041872547045',
      title: '1418年黎利起兵反明，朱瞻基罢兵弃交趾',
      author: '抖音',
      likeCount: 694,
      commentCount: 429,
      publishTime: '2026-03-17',
      rankBasis: 'comment'
    },
    'ming:1433': {
      videoId: '7541355845842423040',
      title: '如果明朝没海禁我们就是海上霸主：郑和下西洋终结与刘大夏焚图',
      author: '抖音',
      likeCount: 3761,
      commentCount: 165,
      publishTime: '2025-08-22',
      rankBasis: 'comment'
    },
    'ming:1442': {
      videoId: '7488129726045867276',
      title: '他是文臣，却驻守长城沿线十年之久 #张莹说长城 #王翱 #辽东长城',
      author: '',
      likeCount: 20,
      commentCount: 8,
      publishTime: '2025-04-01',
      rankBasis: 'comment'
    },
    'ming:1449': {
      videoId: '7390639095392849152',
      title: '土木堡之变：一场大明朝原本可以避免的灾祸',
      author: '抖音',
      likeCount: 13050,
      commentCount: 2376,
      publishTime: '2024-07-12',
      rankBasis: 'comment'
    },
    'ming:1457': {
      videoId: '7533569839428848896',
      title: '朱祁镇复辟后为什么要杀死于谦',
      author: '抖音',
      likeCount: 8653,
      commentCount: 879,
      publishTime: '2025-08-01',
      rankBasis: 'comment'
    },
    'ming:1474': {
      videoId: '7706087911648742675',
      title: '榆林之父余子俊：力主修筑延绥边墙、迁镇榆林',
      author: '抖音',
      likeCount: 223,
      commentCount: 84,
      publishTime: '2026-11-13',
      rankBasis: 'comment'
    },
    'ming:1479': {
      videoId: '7254793962362293559',
      title: '成化犁庭：差点让建州女真灭族的军事行动',
      author: '抖音',
      likeCount: 14809,
      commentCount: 955,
      publishTime: '2023-07-12',
      rankBasis: 'comment'
    },
    'ming:1494': {
      videoId: '7173621717477182750',
      title: '看懂了刘大夏和潘季驯的治黄思路，就能看懂明朝人的治黄策略！#历史 #科普 #地理',
      author: '',
      likeCount: 614,
      commentCount: 129,
      publishTime: '2022-12-05',
      rankBasis: 'comment'
    },
    'ming:1508': {
      videoId: '7663789723462753467',
      title: '王阳明 你到底是怎么顿悟的',
      author: '抖音',
      likeCount: 118674,
      commentCount: 606,
      publishTime: '2026-07-18',
      rankBasis: 'comment'
    },
    'ming:1513': {
      videoId: '7645991435862379791',
      title: '哈密三失三得：正德八年，这一次再也没能回来 #大明历史 #明朝战争史 #哈密卫争夺战',
      author: '',
      likeCount: 32,
      commentCount: 2,
      publishTime: '2026-05-31',
      rankBasis: 'comment'
    },
    'ming:1519': {
      videoId: '7666496744008693349',
      title: '第71集 宁王叛乱 名人都集中在这场叛乱中 #正史解读 #明朝历史 #朱宸濠 #王阳明 #唐伯虎',
      author: '抖音',
      likeCount: 2012,
      commentCount: 61,
      publishTime: '2026-07-26',
      rankBasis: 'comment'
    },
    'ming:1524': {
      videoId: '7675771836268940554',
      title: '大礼议之争，左顺门案 #大礼议之争 #明朝 #睡前故事 #历史人物 #历史故事',
      author: '抖音',
      likeCount: 287,
      commentCount: 20,
      publishTime: '2026-08-20',
      rankBasis: 'comment'
    },
    'ming:1542': {
      videoId: '7642666497404252773',
      title: '壬寅宫变的真相：谁是幕后黑手？#明朝 #嘉靖 #壬寅宫变 #历史科普 #明朝那些事儿',
      author: '抖音',
      likeCount: 358,
      commentCount: 30,
      publishTime: '2026-05-22',
      rankBasis: 'comment'
    },
    'ming:1550': {
      videoId: '7579594185502674227',
      title: '明朝中期一场窝囊危机史称庚戌之变 #明朝 #明史 #大明风华 #明朝那些事儿',
      author: '抖音',
      likeCount: 89,
      commentCount: 40,
      publishTime: '2025-12-03',
      rankBasis: 'comment'
    },
    'ming:1561': {
      videoId: '7688012636457405711',
      title: '53个日本浪人在大明朝横冲直撞80多天，戚继光练戚家军台州九战九捷 #戚继光 #戚家军 #抗倭 #台州九战九捷',
      author: '抖音',
      likeCount: 814,
      commentCount: 56,
      publishTime: '2026-09-21',
      rankBasis: 'comment'
    },
    'ming:1567': {
      videoId: '7355046632603356450',
      title: '#隆庆开关 #艺术在抖音 #清华研究生课',
      author: '抖音',
      likeCount: 2104,
      commentCount: 110,
      publishTime: '2024-04-07',
      rankBasis: 'comment'
    },
    'ming:1571': {
      videoId: '7676239180145662068',
      title: '隆庆和议｜告别连年征战，以和议换来北疆安宁 #历史 #历史故事 #历史人物 #历史冷知识',
      author: '抖音',
      likeCount: 74,
      commentCount: 67,
      publishTime: '2026-08-21',
      rankBasis: 'comment'
    },
    'ming:1581': {
      videoId: '7654161384787217705',
      title: '一条鞭法：张居正救了明朝，也杀了明朝 #一条鞭法 #张居正 #明朝历史 #张居正改革',
      author: '抖音',
      likeCount: 1214,
      commentCount: 212,
      publishTime: '2026-06-22',
      rankBasis: 'comment'
    },
    'ming:1592': {
      videoId: '7342433237614054682',
      title: '一张图看懂万历援朝之战 #历史 #地图 #知识 #明朝',
      author: '抖音',
      likeCount: 35688,
      commentCount: 1721,
      publishTime: '2024-03-04',
      rankBasis: 'comment'
    },
    'ming:1598': {
      videoId: '7160688194936163584',
      title: '大明二次援朝战争之十五 露梁海之战4 致敬李舜臣',
      author: '抖音',
      likeCount: 136,
      commentCount: 13,
      publishTime: '2022-10-31',
      rankBasis: 'comment'
    },
    'ming:1600': {
      videoId: '7265285920453119291',
      title: '遵义奇事，播州之战一 #历史故事 #航拍 #原创视频',
      author: '抖音',
      likeCount: 677,
      commentCount: 67,
      publishTime: '2023-08-09',
      rankBasis: 'comment'
    },
    'ming:1616': {
      videoId: '7345407540999507227',
      title: '一张图看懂努尔哈赤建立后金 #历史 #知识 #地图',
      author: '抖音',
      likeCount: 4236,
      commentCount: 331,
      publishTime: '2024-03-12',
      rankBasis: 'comment'
    },
    'ming:1619': {
      videoId: '7601129887516504571',
      title: '47万对10万，萨尔浒之战明军输在哪？#萨尔浒之战 #明朝 #战争',
      author: '抖音',
      likeCount: 1549,
      commentCount: 1532,
      publishTime: '2026-01-30',
      rankBasis: 'comment'
    },
    'ming:1621': {
      videoId: '7601410177854895059',
      title: '辽阳、沈阳陷落才是明和后金战争真正的转折点 #明朝 #明末群英传 #历史',
      author: '抖音',
      likeCount: 84,
      commentCount: 32,
      publishTime: '2026-01-31',
      rankBasis: 'comment'
    },
    'ming:1624': {
      videoId: '7641208125764606528',
      title: '明末第一忠臣杨涟，冒死弹劾魏忠贤二十四罪状惨遭迫害 #杨涟 #明朝历史 #明末 #明朝那些事儿',
      author: '抖音',
      likeCount: 16,
      commentCount: 26,
      publishTime: '2026-05-18',
      rankBasis: 'comment'
    },
    'ming:1626': {
      videoId: '7678161295321009443',
      title: '宁远大捷：袁崇焕的军事奇迹，还是夸大的宣传？#明朝 #历史 #历史人物 #历史故事',
      author: '抖音',
      likeCount: 63,
      commentCount: 74,
      publishTime: '2026-08-26',
      rankBasis: 'comment'
    },
    'ming:1627': {
      videoId: '7635843614581232123',
      title: '明朝时期:王二起义 #你的历史事件解读',
      author: '抖音',
      likeCount: 23,
      commentCount: 11,
      publishTime: '2026-05-04',
      rankBasis: 'comment'
    },
    'ming:1636': {
      videoId: '7498909565578399003',
      title: '说一说皇太极为什么要把国号从后金改成大清 #清朝 #历史 #皇太极',
      author: '抖音',
      likeCount: 20534,
      commentCount: 1343,
      publishTime: '2025-04-30',
      rankBasis: 'comment'
    },
    'ming:1642': {
      videoId: '7346041005231066408',
      title: '松锦之战：13万明军的覆灭 #历史 #明朝 #清朝',
      author: '抖音',
      likeCount: 1119,
      commentCount: 244,
      publishTime: '2024-03-14',
      rankBasis: 'comment'
    },
    'ming:1643': {
      videoId: '7652289280941952689',
      title: '孙传庭出潼关战死，传庭死而明亡矣 #历史 #明朝 #孙传庭 #崇祯',
      author: '抖音',
      likeCount: 16703,
      commentCount: 746,
      publishTime: '2026-06-17',
      rankBasis: 'comment'
    },
    'ming:1644': {
      videoId: '7288251193900453178',
      title: '一张图看懂清军入关 #历史 #明朝 #清朝 #吴三桂 #李自成',
      author: '抖音',
      likeCount: 10806,
      commentCount: 460,
      publishTime: '2023-10-10',
      rankBasis: 'comment'
    },
    'nanbei:420': {
      videoId: '7437447886532824379',
      title: '资治通鉴-南北朝-第3期：刘裕建宋。公元420年刘裕受禅建宋，史称宋武帝',
      author: '抖音',
      likeCount: 384,
      commentCount: 16,
      publishTime: '2024-11-15',
      rankBasis: 'comment'
    },
    'nanbei:427': {
      videoId: '7629690376992371963',
      title: '统万城之战--十六国第一铁城，竟被十九岁战神三万轻骑一波流拿下',
      author: '抖音',
      likeCount: 5774,
      commentCount: 252,
      publishTime: '2026-04-17',
      rankBasis: 'comment'
    },
    'nanbei:431': {
      videoId: '7681542707806916585',
      title: '穿途吞国争生路，黄河葬枭雄（赫连定被献北魏，胡夏灭亡）',
      author: '抖音',
      likeCount: 47,
      commentCount: 22,
      publishTime: '2026-09-05',
      rankBasis: 'comment'
    },
    'nanbei:436': {
      videoId: '7682349325683815803',
      title: '南北朝9：北魏灭北燕',
      author: '抖音',
      likeCount: 21,
      commentCount: 3,
      publishTime: '2026-09-06',
      rankBasis: 'comment'
    },
    'nanbei:439': {
      videoId: '7125718925467208964',
      title: '拓跋焘统一北方，结束了北方大地130多年的大分裂状态',
      author: '抖音',
      likeCount: 1795,
      commentCount: 184,
      publishTime: '2022-07-29',
      rankBasis: 'comment'
    },
    'nanbei:446': {
      videoId: '7422314528542608680',
      title: '北魏灭佛，株连无辜（下）：太武帝拓跋焘被崔浩说服大举灭佛',
      author: '抖音',
      likeCount: 326,
      commentCount: 83,
      publishTime: '2024-10-05',
      rankBasis: 'comment'
    },
    'nanbei:450': {
      videoId: '7242645634241695037',
      title: '瓜步之战：刘宋元嘉北伐失利，北魏太武帝拓跋焘大举南征',
      author: '抖音',
      likeCount: 29,
      commentCount: 13,
      publishTime: '2023-06-09',
      rankBasis: 'comment'
    },
    'nanbei:469': {
      videoId: '7589671215167448945',
      title: '慕容白曜连克无盐、肥城，围攻三年攻陷东阳，刘宋青冀之地尽入北魏',
      author: '抖音',
      likeCount: 670,
      commentCount: 35,
      publishTime: '2025-12-30',
      rankBasis: 'comment'
    },
    'nanbei:474': {
      videoId: '7700997690833849627',
      title: '萧道成：刘宋终结者，新亭焚册，禅台留血（守新亭平桂阳王叛）',
      author: '抖音',
      likeCount: 67,
      commentCount: 32,
      publishTime: '2026-10-28',
      rankBasis: 'comment'
    },
    'nanbei:479': {
      videoId: '7609892168689356051',
      title: '1个视频看完南北朝萧齐历史：萧道成在建康登基称帝建立南齐',
      author: '抖音',
      likeCount: 758,
      commentCount: 21,
      publishTime: '2026-02-23',
      rankBasis: 'comment'
    },
    'nanbei:485': {
      videoId: '7112629865311915277',
      title: '北魏：冯太后力挺孝文帝，实行均田和三长制，为隋唐盛世所效仿',
      author: '抖音',
      likeCount: 251,
      commentCount: 14,
      publishTime: '2022-06-23',
      rankBasis: 'comment'
    },
    'nanbei:494': {
      videoId: '7666629772201672518',
      title: '《洛阳·正统之轴》第5集：孝文迁洛，北魏汉化',
      author: '抖音',
      likeCount: 189,
      commentCount: 58,
      publishTime: '2026-07-26',
      rankBasis: 'comment'
    },
    'nanbei:500': {
      videoId: '7490210797185027368',
      title: '趣谈两晋南北朝（公元500年）～萧衍襄阳起兵：功臣一怒而起',
      author: '抖音',
      likeCount: 18,
      commentCount: 9,
      publishTime: '2025-04-06',
      rankBasis: 'comment'
    },
    'nanbei:502': {
      videoId: '7460307478413102363',
      title: '历史故事之南朝萧衍建梁',
      author: '抖音',
      likeCount: 387,
      commentCount: 197,
      publishTime: '2025-01-16',
      rankBasis: 'comment'
    },
    'nanbei:507': {
      videoId: '7142297195751001352',
      title: '改变历史进程的钟离之战-韦叡一战封神',
      author: '抖音',
      likeCount: 1456,
      commentCount: 190,
      publishTime: '2022-09-12',
      rankBasis: 'comment'
    },
    'nanbei:523': {
      videoId: '7585073482620276026',
      title: '破六韩拔陵，北魏义军首领，原为沃野镇边将，激起六镇起义',
      author: '抖音',
      likeCount: 47,
      commentCount: 3,
      publishTime: '2025-12-18',
      rankBasis: 'comment'
    },
    'nanbei:528': {
      videoId: '7461218423155051802',
      title: '历史故事之北魏河阴之变：河阴之下衣冠涂地',
      author: '抖音',
      likeCount: 440,
      commentCount: 276,
      publishTime: '2025-01-18',
      rankBasis: 'comment'
    },
    'nanbei:529': {
      videoId: '7574365355336051264',
      title: '史书对陈庆之北伐的评价只有四个字：所向无前（千兵万马避白袍）',
      author: '抖音',
      likeCount: 8323,
      commentCount: 921,
      publishTime: '2025-11-19',
      rankBasis: 'comment'
    },
    'nanbei:530': {
      videoId: '7699840267943300379',
      title: '皇帝亲手杀了拥立者：孝庄帝元子攸手刃尔朱荣',
      author: '抖音',
      likeCount: 1055,
      commentCount: 26,
      publishTime: '2026-10-23',
      rankBasis: 'comment'
    },
    'nanbei:532': {
      videoId: '7150486937306991911',
      title: '高欢一战击溃尔朱氏主力部队-韩陵大战',
      author: '抖音',
      likeCount: 1717,
      commentCount: 191,
      publishTime: '2022-10-04',
      rankBasis: 'comment'
    },
    'nanbei:534': {
      videoId: '7386230014762650934',
      title: '北魏分裂为西魏和东魏，分别由权臣宇文泰和高欢掌控',
      author: '抖音',
      likeCount: 3508,
      commentCount: 93,
      publishTime: '2024-06-30',
      rankBasis: 'comment'
    },
    'nanbei:537': {
      videoId: '7645570385877929250',
      title: '宇文泰，军二代，府兵制的创造者：沙苑之战一万破高欢二十万',
      author: '抖音',
      likeCount: 6533,
      commentCount: 801,
      publishTime: '2026-05-30',
      rankBasis: 'comment'
    },
    'nanbei:546': {
      videoId: '7341050470020042038',
      title: '玉璧之战：中国古代战术最复杂、攻防最极致的城防战（韦孝宽拒高欢）',
      author: '抖音',
      likeCount: 5956,
      commentCount: 598,
      publishTime: '2024-03-01',
      rankBasis: 'comment'
    },
    'nanbei:548': {
      videoId: '7696099906846575891',
      title: '侯景之乱，为什么是南朝最致命的一场内乱？（台城陷落，梁武帝饿死）',
      author: '抖音',
      likeCount: 204,
      commentCount: 24,
      publishTime: '2026-10-15',
      rankBasis: 'comment'
    },
    'nanbei:550': {
      videoId: '7316135543983656201',
      title: '宇文泰的关陇军事贵族集团：八柱国十二大将军，孕育西魏北周隋唐四朝',
      author: '抖音',
      likeCount: 9873,
      commentCount: 870,
      publishTime: '2023-12-24',
      rankBasis: 'comment'
    },
    'nanbei:551': {
      videoId: '7510085659638517001',
      title: '续命南朝的最后一国「南陈霸业」：王僧辩、陈霸先讨平侯景',
      author: '抖音',
      likeCount: 21929,
      commentCount: 646,
      publishTime: '2025-05-30',
      rankBasis: 'comment'
    },
    'nanbei:552': {
      videoId: '7696521391889288498',
      title: '勇敢强悍的突厥人：土门踩着柔然尸体建立突厥汗国',
      author: '抖音',
      likeCount: 22,
      commentCount: 11,
      publishTime: '2026-10-14',
      rankBasis: 'comment'
    },
    'nanbei:553': {
      videoId: '7325738468573809930',
      title: '尉迟迥伐蜀',
      author: '抖音',
      likeCount: 2,
      commentCount: 0,
      publishTime: '2024-01-19',
      rankBasis: 'comment'
    },
    'nanbei:554': {
      videoId: '7683709196538076773',
      title: '南梁｜梁元帝萧绎江陵焚书：一把火烧掉南朝14万卷典籍',
      author: '抖音',
      likeCount: 98,
      commentCount: 29,
      publishTime: '2026-09-10',
      rankBasis: 'comment'
    },
    'nanbei:557': {
      videoId: '7464958184575208713',
      title: '中国通史故事之北周建立：宇文觉代西魏建周',
      author: '抖音',
      likeCount: 375,
      commentCount: 194,
      publishTime: '2025-01-28',
      rankBasis: 'comment'
    },
    'nanbei:573': {
      videoId: '7642964597934540773',
      title: '南朝最后雄光：太建北伐，吴明彻全力攻寿阳',
      author: '抖音',
      likeCount: 4219,
      commentCount: 209,
      publishTime: '2026-05-23',
      rankBasis: 'comment'
    },
    'nanbei:574': {
      videoId: '7706095439749139753',
      title: '2分钟看懂中国4次灭佛运动：574年北周武帝下诏佛道二教并废',
      author: '抖音',
      likeCount: 588,
      commentCount: 81,
      publishTime: '2026-11-09',
      rankBasis: 'comment'
    },
    'nanbei:577': {
      videoId: '7619339695054523700',
      title: '同样是三足鼎立，为什么蜀汉先亡而北周能反推北齐（577年灭齐统一北方）',
      author: '抖音',
      likeCount: 2065,
      commentCount: 140,
      publishTime: '2026-03-20',
      rankBasis: 'comment'
    },
    'nanbei:578': {
      videoId: '7452685035104193803',
      title: '南朝最后的倔强：太建北伐吕梁之败，578年陈军大败吴明彻被擒',
      author: '抖音',
      likeCount: 251,
      commentCount: 49,
      publishTime: '2024-12-26',
      rankBasis: 'comment'
    },
    'nanbei:580': {
      videoId: '7164723245596364067',
      title: '公元580年隋文帝杨坚一把大火将邺城烧毁（韦孝宽平尉迟迥后）',
      author: '抖音',
      likeCount: 4308,
      commentCount: 585,
      publishTime: '2022-11-11',
      rankBasis: 'comment'
    },
    'nansong:1127': {
      videoId: '7351177776663235849',
      title: '南宋皇帝登基的地方在哪里？',
      author: '抖音',
      likeCount: 824,
      commentCount: 179,
      publishTime: '2024-03-28',
      rankBasis: 'comment'
    },
    'nansong:1129': {
      videoId: '7702400414167765355',
      title: '苗刘兵变',
      author: '抖音',
      likeCount: 554,
      commentCount: 10,
      publishTime: '2026-10-30',
      rankBasis: 'comment'
    },
    'nansong:1130': {
      videoId: '7653020579561262387',
      title: '为什么韩世忠打了一辈子仗',
      author: '抖音',
      likeCount: 2817,
      commentCount: 194,
      publishTime: '2026-06-20',
      rankBasis: 'comment'
    },
    'nansong:1134': {
      videoId: '7246939525832854817',
      title: '襄阳六郡之战：岳飞率3万宋军迎战15万金齐联军',
      author: '抖音',
      likeCount: 11173,
      commentCount: 1079,
      publishTime: '2023-06-21',
      rankBasis: 'comment'
    },
    'nansong:1138': {
      videoId: '7685169218791199973',
      title: '赵构南逃临安建都',
      author: '抖音',
      likeCount: 23,
      commentCount: 6,
      publishTime: '2026-09-14',
      rankBasis: 'comment'
    },
    'nansong:1140': {
      videoId: '7539520428526030137',
      title: '岳飞做梦都想回来的地方—朱仙镇',
      author: '抖音',
      likeCount: 1087,
      commentCount: 96,
      publishTime: '2025-08-17',
      rankBasis: 'comment'
    },
    'nansong:1141': {
      videoId: '7669252133845587187',
      title: '南宋番外四·绍兴和议',
      author: '抖音',
      likeCount: 29,
      commentCount: 6,
      publishTime: '2026-08-02',
      rankBasis: 'comment'
    },
    'nansong:1153': {
      videoId: '7669800043456498944',
      title: '海陵王完颜亮将金朝首都从上京迁到北京',
      author: '抖音',
      likeCount: 943,
      commentCount: 99,
      publishTime: '2026-08-04',
      rankBasis: 'comment'
    },
    'nansong:1161': {
      videoId: '7632244401183542534',
      title: '平时袖手谈心性，临危拔剑斩蛟龙',
      author: '抖音',
      likeCount: 10468,
      commentCount: 378,
      publishTime: '2026-04-24',
      rankBasis: 'comment'
    },
    'nansong:1163': {
      videoId: '7682941503572923121',
      title: '南宋最有骨气的帝王宋孝宗',
      author: '抖音',
      likeCount: 15,
      commentCount: 9,
      publishTime: '2026-09-08',
      rankBasis: 'comment'
    },
    'nansong:1175': {
      videoId: '7516028693547945226',
      title: '影响思想史八百年的辩论，到底在辩什么？',
      author: '抖音',
      likeCount: 338,
      commentCount: 18,
      publishTime: '2025-06-15',
      rankBasis: 'comment'
    },
    'nansong:1194': {
      videoId: '7670714902373969778',
      title: '南宋番外十·韩侂胄，一个掌控南宋皇权的外姓权臣 公元1194年发动绍熙内禅',
      author: '抖音',
      likeCount: 83,
      commentCount: 4,
      publishTime: '2026-08-06',
      rankBasis: 'comment'
    },
    'nansong:1197': {
      videoId: '7700068557354266048',
      title: '南宋黑名单：江西十人被终身不得重用 庆元三年伪学逆党籍59人',
      author: '抖音',
      likeCount: 41,
      commentCount: 8,
      publishTime: '2026-10-26',
      rankBasis: 'comment'
    },
    'nansong:1206': {
      videoId: '7676053030815480420',
      title: '第139集｜斡难河称汗',
      author: '抖音',
      likeCount: 131,
      commentCount: 8,
      publishTime: '2026-08-20',
      rankBasis: 'comment'
    },
    'nansong:1207': {
      videoId: '7687390964822233253',
      title: '南宋是拿大臣首级，换来了短暂和平',
      author: '抖音',
      likeCount: 14,
      commentCount: 14,
      publishTime: '2026-09-20',
      rankBasis: 'comment'
    },
    'nansong:1215': {
      videoId: '7680750900054363407',
      title: '蒙古帝国史第四集：金宣宗南迁避战，中都陷落',
      author: '抖音',
      likeCount: 141,
      commentCount: 3,
      publishTime: '2026-09-02',
      rankBasis: 'comment'
    },
    'nansong:1227': {
      videoId: '7553697157393616188',
      title: '1227年成吉思汗在六盘山病逝',
      author: '抖音',
      likeCount: 370,
      commentCount: 19,
      publishTime: '2025-09-25',
      rankBasis: 'comment'
    },
    'nansong:1234': {
      videoId: '7078512835524971812',
      title: '假如端平入洛计划取得成功',
      author: '抖音',
      likeCount: 850,
      commentCount: 254,
      publishTime: '2022-03-24',
      rankBasis: 'comment'
    },
    'nansong:1235': {
      videoId: '7035080393967602981',
      title: '公元1235年，蒙古主力大军西征，另外三路攻打南宋',
      author: '抖音',
      likeCount: 22,
      commentCount: 0,
      publishTime: '2021-11-28',
      rankBasis: 'comment'
    },
    'nansong:1247': {
      videoId: '7657586950560531045',
      title: '行走的历史书！听俞老师讲述凉州会盟',
      author: '抖音',
      likeCount: 1068,
      commentCount: 60,
      publishTime: '2026-07-01',
      rankBasis: 'comment'
    },
    'nansong:1253': {
      videoId: '7672006712648428026',
      title: '元跨革囊，皮囊渡江收服大理',
      author: '抖音',
      likeCount: 154,
      commentCount: 50,
      publishTime: '2026-08-09',
      rankBasis: 'comment'
    },
    'nansong:1259': {
      videoId: '7558860884647644459',
      title: '上帝折鞭处 重庆钓鱼城详细解读',
      author: '抖音',
      likeCount: 85289,
      commentCount: 3583,
      publishTime: '2025-10-08',
      rankBasis: 'comment'
    },
    'nansong:1263': {
      videoId: '7704593085874965814',
      title: '他捐了万亩良田救南宋，最后被所有人骂成奸臣 贾似道公田法',
      author: '抖音',
      likeCount: 9,
      commentCount: 1,
      publishTime: '2026-11-05',
      rankBasis: 'comment'
    },
    'nansong:1264': {
      videoId: '7450079794768694539',
      title: '宣政院 宣政院，初名总制院，元朝设立掌管全国佛教事宜并统辖吐蕃军政事务',
      author: '抖音',
      likeCount: 4,
      commentCount: 0,
      publishTime: '2024-12-30',
      rankBasis: 'comment'
    },
    'nansong:1271': {
      videoId: '7597045048093592875',
      title: '元朝历代帝王传承',
      author: '抖音',
      likeCount: 4119,
      commentCount: 382,
      publishTime: '2026-01-19',
      rankBasis: 'comment'
    },
    'nansong:1273': {
      videoId: '7116039255171910950',
      title: '襄阳人都该知道的历史',
      author: '抖音',
      likeCount: 1210,
      commentCount: 619,
      publishTime: '2022-07-03',
      rankBasis: 'comment'
    },
    'nansong:1275': {
      videoId: '7686423512071818548',
      title: '马可·波罗真的到过中国吗？700年争议至今',
      author: '抖音',
      likeCount: 49,
      commentCount: 42,
      publishTime: '2026-09-17',
      rankBasis: 'comment'
    },
    'nansong:1276': {
      videoId: '7533676507474971942',
      title: '伯颜入临安，令士兵马鞍挂丝绸',
      author: '抖音',
      likeCount: 91,
      commentCount: 6,
      publishTime: '2025-08-22',
      rankBasis: 'comment'
    },
    'nansong:1277': {
      videoId: '7319095650749025562',
      title: '陆秀夫与宋末皇朝的第二集，本集详细介绍宋皇登陆硇洲岛的过程',
      author: '抖音',
      likeCount: 78,
      commentCount: 14,
      publishTime: '2024-01-01',
      rankBasis: 'comment'
    },
    'nansong:1279': {
      videoId: '7651467411983861967',
      title: '陆秀夫在崖山跳海之前，真的是奸臣吗？',
      author: '抖音',
      likeCount: 3494,
      commentCount: 759,
      publishTime: '2026-06-15',
      rankBasis: 'comment'
    },
    'prc:1949': {
      videoId: '7691370673297672822',
      title: '1949年开国大典，为何是10月1号下午3点举行的呢？',
      author: '抖音',
      likeCount: 2619,
      commentCount: 89,
      publishTime: '2026-10-01',
      backupIds: ['7691628082804968738', '7668306554239585586'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'prc:1950': {
      videoId: '7149413204773440798',
      title: '金一南教授：云山战役，中美王牌部队的巅峰对决 志愿军入朝首战',
      author: '抖音',
      likeCount: 58648,
      commentCount: 1320,
      publishTime: '2022-10-01',
      rankBasis: 'comment'
    },
    'prc:1951': {
      videoId: '7292408042237300019',
      title: '1951年初，经过23天的谈判，西藏噶厦地方政府代表与中央签订了《和平解放西藏十七条协议》。随后不久，进藏部队经过艰苦行军抵达拉萨后，面临更为严峻的考验。',
      author: '抖音',
      likeCount: 404,
      commentCount: 32,
      publishTime: '2023-10-21',
      rankBasis: 'comment'
    },
    'prc:1953': {
      videoId: '7698664185404374619',
      title: '一个视频看懂朝鲜战争始末',
      author: '抖音',
      likeCount: 2754,
      commentCount: 57,
      publishTime: '2026-10-20',
      rankBasis: 'comment'
    },
    'prc:1964': {
      videoId: '7294569056357616947',
      title: '你知道我国第一颗原子是在哪爆炸成功的吗？#dou来科技馆#好奇中国#好奇征集令',
      author: '抖音',
      likeCount: 179994,
      commentCount: 1059,
      publishTime: '2023-10-28',
      rankBasis: 'comment'
    },
    'prc:1971': {
      videoId: '7366059631463910683',
      title: '#外交 1971年第26届联合国大会通过的第2758号决议白纸黑字、清清楚楚地写明#联合国 #时政社会',
      author: '抖音',
      likeCount: 4095,
      commentCount: 1199,
      publishTime: '2024-05-07',
      rankBasis: 'comment'
    },
    'prc:1978': {
      videoId: '7313946064854240550',
      title: '中国改革开放45周年 中国共产党十一届三中全会于1978年12月18日-22日召开',
      author: '抖音',
      likeCount: 3472,
      commentCount: 58,
      publishTime: '2023-12-18',
      rankBasis: 'comment'
    },
    'prc:1980': {
      videoId: '7542497832448691498',
      title: '带你走进深圳 【深圳45周年特辑】#在深圳看懂中国 #看懂中国',
      author: '抖音',
      likeCount: 45764,
      commentCount: 2838,
      publishTime: '2025-08-25',
      rankBasis: 'comment'
    },
    'prc:1990': {
      videoId: '7690085831537712719',
      title: '上海（浦东）三十五年建设巨变#热门 #上海  #浦东',
      author: '抖音',
      likeCount: 10766,
      commentCount: 409,
      publishTime: '2026-09-27',
      rankBasis: 'comment'
    },
    'prc:1997': {
      videoId: '7573961717420444968',
      title: '这一刻真的很难让人不泪目 #致敬 #香港回归 #感动 #泪目',
      author: '抖音',
      likeCount: 285808,
      commentCount: 596,
      publishTime: '2025-11-18',
      rankBasis: 'comment'
    },
    'prc:1999': {
      videoId: '7446748077106531610',
      title: '1999年澳门回归，重温历史时刻，依然热泪盈眶 澳门回归，是指1999年12月20日中华人民共和国政府对澳门恢复行使主权，同时成立澳门特别行政区。那么你知道澳门被葡萄牙殖民多少年吗',
      author: '抖音',
      likeCount: 2869,
      commentCount: 72,
      publishTime: '2024-12-11',
      rankBasis: 'comment'
    },
    'prc:2001': {
      videoId: '7677831809052314906',
      title: '中国加入WTO前后，几乎失去所有工业核心 #WTO #论持久战 #工业历史 #中国制造',
      author: '抖音',
      likeCount: 9474,
      commentCount: 354,
      publishTime: '2026-08-26',
      rankBasis: 'comment'
    },
    'prc:2008': {
      videoId: '7652902452244532515',
      title: '你心中最好的奥运会开幕式是哪一届？今天我们来聊聊北京与伦敦——两场风格截然不同的顶级大秀。#北京奥运会 #奥运会 #体育',
      author: '抖音',
      likeCount: 15304,
      commentCount: 574,
      publishTime: '2026-06-27',
      rankBasis: 'comment'
    },
    'prc:2010': {
      videoId: '7052665128730283302',
      title: '中国首届注册类世界博览会——2010中国上海世界博览会#2010年上海世博会',
      author: '抖音',
      likeCount: 920,
      commentCount: 38,
      publishTime: '2021-09-10',
      rankBasis: 'comment'
    },
    'qin:-203': {
      videoId: '7667123053406902214',
      title: '楚河汉界：刘邦撕毁条约算不算耍赖',
      author: '抖音',
      likeCount: 4075,
      commentCount: 504,
      publishTime: '2026-07-27',
      backupIds: ['7706116292621475685', '7619238345285045510'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'qin:-204': {
      videoId: '7704997626856459530',
      title: '背水一战为什么只有韩信能成功',
      author: '抖音',
      likeCount: 11112,
      commentCount: 455,
      publishTime: '2026-11-06',
      backupIds: ['7702672471548096357', '7708081930943630602'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'qin:-206': {
      videoId: '7602969863618956580',
      title: '硬核历史2分钟讲透项羽分封18路诸侯',
      author: '抖音',
      likeCount: 1352,
      commentCount: 186,
      publishTime: '2026-02-04',
      backupIds: ['7676485771327802867', '7704125796369091866'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'qin:-207': {
      videoId: '7595406051273477386',
      title: '巨鹿之战项羽如何发挥军事才能...破釜沉舟',
      author: '抖音',
      likeCount: 2321,
      commentCount: 688,
      publishTime: '2026-01-15',
      backupIds: ['7672669463493348659', '7585146365111946547'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'qin:-209': {
      videoId: '7662967295787435193',
      title: '秦史第二十五期 张楚政权的建立 #陈胜吴广 #张楚 #国漫历史',
      author: '抖音',
      likeCount: 25,
      commentCount: 7,
      publishTime: '2026-07-23',
      backupIds: ['7675984682189688090', '7559934960406613294'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'qin:-210': {
      videoId: '7708094318833061162',
      title: '秦朝大秦帝国末年乱局之沙丘之变真相第一期',
      author: '抖音',
      likeCount: 10046,
      commentCount: 946,
      publishTime: '2026-11-15',
      backupIds: ['7704844475071319311', '7705262967621325233'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'qin:-212': {
      videoId: '7703157001858115913',
      title: '秦直道是秦始皇命蒙恬修建...南起淳化甘泉宫北到包头九原郡',
      author: '抖音',
      likeCount: 55,
      commentCount: 23,
      publishTime: '2026-11-01',
      backupIds: ['7704204524508110698', '7702465877840700352'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'qin:-213': {
      videoId: '7592685116008451978',
      title: '为何说焚书坑儒中李斯罪不可赦',
      author: '抖音',
      likeCount: 242,
      commentCount: 75,
      publishTime: '2026-01-08',
      backupIds: ['7678973976340712137', '7705944426677275967'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'qin:-214': {
      videoId: '7391064266356395300',
      title: '灵渠凿成通航当年秦兵攻克岭南...前214年',
      author: '抖音',
      likeCount: 522,
      commentCount: 115,
      publishTime: '2024-07-13',
      backupIds: ['7592457360540818502', '7707039507246501555'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'qin:-215': {
      videoId: '7684835680740646577',
      title: '蒙恬北击匈奴：收河套、连秦赵燕长城为万里长城',
      author: '抖音',
      likeCount: 0,
      commentCount: 0,
      publishTime: '',
      backupIds: ['7545471461944741171', '6843756815163854083'],
      verifiedAt: '2026-11-18',
      verdict: 'bad',
      rankBasis: 'comment'
    },
    'qin:-221': {
      videoId: '7706579390645691369',
      title: '秦始皇·一统之后：前221灭六国、称帝、郡县、书同文',
      author: '抖音',
      likeCount: 0,
      commentCount: 0,
      publishTime: '',
      backupIds: ['7418567836664089897', '7701617335622257974'],
      verifiedAt: '2026-11-18',
      verdict: 'bad',
      rankBasis: 'comment'
    },
    'qing:1644': {
      videoId: '7604790616925104123',
      title: '改变华夏命运的一片石大战#历史#红雨煮剑#明朝',
      author: '抖音',
      likeCount: 7326,
      commentCount: 200,
      publishTime: '2026-02-09',
      rankBasis: 'comment'
    },
    'qing:1645': {
      videoId: '7595581861419544697',
      title: '清军占领南京后，臭名昭著的剃发令开始了。#剃发易服#扬州十日',
      author: '抖音',
      likeCount: 166,
      commentCount: 36,
      publishTime: '2026-01-15',
      rankBasis: 'comment'
    },
    'qing:1646': {
      videoId: '7696098704905768235',
      title: '南明纪事·第18期｜何腾蛟与大顺军合营：1645年南京失守，清军占据武昌、荆州，湖广局势与1646年初反攻湖北',
      author: '抖音',
      likeCount: 205,
      commentCount: 17,
      publishTime: '2026-10-13',
      rankBasis: 'comment'
    },
    'qing:1652': {
      videoId: '7367343358034955570',
      title: '和硕郑亲王爱新觉罗济尔哈朗 #历史 #历史故事 #清朝 #铁帽子王',
      author: '抖音',
      likeCount: 1386,
      commentCount: 108,
      publishTime: '2024-05-10',
      rankBasis: 'comment'
    },
    'qing:1661': {
      videoId: '7675298948218703158',
      title: '民族英雄郑成功收复台湾 #郑成功收复台湾 #历史 #抖音精选 #明朝',
      author: '抖音',
      likeCount: 23933,
      commentCount: 1312,
      publishTime: '2026-08-18',
      rankBasis: 'comment'
    },
    'qing:1662': {
      videoId: '7681287834774894054',
      title: '南明战神李定国。迎强敌败于内讧：永历帝被吴三桂杀害，南明覆灭，李定国悲痛万分，不久病逝勐腊',
      author: '抖音',
      likeCount: 49,
      commentCount: 17,
      publishTime: '2026-09-03',
      rankBasis: 'comment'
    },
    'qing:1669': {
      videoId: '7462776385984105764',
      title: '十四岁的康熙是如何擒住鳌拜的 #鳌拜 #康熙 #历史 #故宫 #清朝',
      author: '抖音',
      likeCount: 2828,
      commentCount: 141,
      publishTime: '2025-01-23',
      rankBasis: 'comment'
    },
    'qing:1673': {
      videoId: '7378101752605707572',
      title: '一口气看完三藩之乱全过程 #吴三桂',
      author: '抖音',
      likeCount: 35149,
      commentCount: 1797,
      publishTime: '2024-06-08',
      rankBasis: 'comment'
    },
    'qing:1681': {
      videoId: '7351347238200708402',
      title: '一张图看懂康熙平定三藩#历史 #知识 #地图',
      author: '抖音',
      likeCount: 20135,
      commentCount: 1601,
      publishTime: '2024-03-28',
      rankBasis: 'comment'
    },
    'qing:1683': {
      videoId: '7425779990047771930',
      title: '三百年前康熙雄才用施琅，武力收复台湾：施琅率600多艘战舰和3万多士兵进攻澎湖列岛，郑克塽送降表，台湾回归大清版图 #清朝 #施琅 #收复台湾历史',
      author: '抖音',
      likeCount: 1010,
      commentCount: 237,
      publishTime: '2024-10-15',
      rankBasis: 'comment'
    },
    'qing:1685': {
      videoId: '7451605984448892175',
      title: '第一次雅克萨之战#历史 ##战争',
      author: '抖音',
      likeCount: 2769,
      commentCount: 368,
      publishTime: '2024-12-23',
      rankBasis: 'comment'
    },
    'qing:1689': {
      videoId: '7294923244019125542',
      title: '《尼布楚条约》：中国清朝和沙皇俄国之间签订的第一份边界条约，1689年9月7日索额图、佟国纲与戈洛文在尼布楚签订',
      author: '抖音',
      likeCount: 88,
      commentCount: 80,
      publishTime: '2023-10-28',
      rankBasis: 'comment'
    },
    'qing:1691': {
      videoId: '7695562580433960435',
      title: '清朝收复外蒙古 里程碑的一刻 1691多伦会盟——外蒙古制度上纳入清帝国体系的里程碑，康熙亲临多伦诺尔接见喀尔喀所有汗王活佛',
      author: '抖音',
      likeCount: 3153,
      commentCount: 2184,
      publishTime: '2026-10-12',
      rankBasis: 'comment'
    },
    'qing:1696': {
      videoId: '7530671075085094184',
      title: '康熙二征噶尔丹：多伦会盟孤立噶尔丹后，费扬古西路大军在昭莫多大败噶尔丹取得昭莫多大捷',
      author: '抖音',
      likeCount: 52540,
      commentCount: 2468,
      publishTime: '2025-07-24',
      rankBasis: 'comment'
    },
    'qing:1720': {
      videoId: '7590962285603048730',
      title: '十四阿哥胤禵（抚远大将军王）率全明星阵容铁骑踏边陲，打响第二次远征准噶尔 #西藏 #康熙',
      author: '抖音',
      likeCount: 62572,
      commentCount: 3142,
      publishTime: '2026-01-03',
      rankBasis: 'comment'
    },
    'qing:1722': {
      videoId: '7699699790750377811',
      title: '清朝最惨烈的宫斗：九子夺嫡 太子两立两废，八爷党全军覆没，雍正靠什么翻盘？#九子夺嫡 #清朝历史 #雍正 #康熙',
      author: '抖音',
      likeCount: 41576,
      commentCount: 497,
      publishTime: '2026-10-23',
      rankBasis: 'comment'
    },
    'qing:1724': {
      videoId: '7700062539102719241',
      title: '雍正元年，年羹尧出征平叛罗卜藏丹津 地图史 #雍正 #年羹尧 #清朝 #青海 #历史地图',
      author: '抖音',
      likeCount: 8655,
      commentCount: 245,
      publishTime: '2026-10-24',
      rankBasis: 'comment'
    },
    'qing:1727': {
      videoId: '7533484788280380714',
      title: '跟随我的镜头，带你一睹清政府驻藏大臣衙门：1727年清政府设驻藏大臣代表中央政府督办藏内事务',
      author: '抖音',
      likeCount: 229,
      commentCount: 38,
      publishTime: '2025-08-01',
      rankBasis: 'comment'
    },
    'qing:1729': {
      videoId: '7242253071470939444',
      title: '雍正为什么要建立大清军机处，追溯军机处起源。#历史#清朝#雍正#军机处#光夫话北京',
      author: '抖音',
      likeCount: 19267,
      commentCount: 297,
      publishTime: '2023-06-08',
      rankBasis: 'comment'
    },
    'qing:1735': {
      videoId: '7544699493611130121',
      title: '雍正驾崩之后发生了什么？有没有发生夺嫡？秘密立储让乾隆是否顺利接班？ #清朝历史 #雍正王朝 #涨知识 #乾隆',
      author: '抖音',
      likeCount: 11902,
      commentCount: 272,
      publishTime: '2025-08-31',
      rankBasis: 'comment'
    },
    'qing:1755': {
      videoId: '6901193057773915405',
      title: '舞阳县博物馆：御制平定准噶尔告成太学碑 达瓦齐逃至乌什被擒',
      author: '抖音',
      likeCount: 24,
      commentCount: 1,
      publishTime: '2020-12-02',
      rankBasis: 'comment'
    },
    'qing:1757': {
      videoId: '7447930353508945152',
      title: '广州十三行#四口通商 #一口通商 #闭关锁国',
      author: '抖音',
      likeCount: 6884,
      commentCount: 376,
      publishTime: '2024-12-14',
      rankBasis: 'comment'
    },
    'qing:1759': {
      videoId: '7329831102716120361',
      title: '清平新疆大小和卓之战：清军4000精锐迎战3万回部叛军 #大片即视感 #历史',
      author: '抖音',
      likeCount: 5803,
      commentCount: 612,
      publishTime: '2024-01-30',
      rankBasis: 'comment'
    },
    'qing:1771': {
      videoId: '7567400170259696953',
      title: '土尔扈特东归：人类历史上最悲壮的一次大迁徙#历史#清朝#蒙古#迁徙#重读我的宝藏课本',
      author: '抖音',
      likeCount: 43539,
      commentCount: 1623,
      publishTime: '2025-10-31',
      rankBasis: 'comment'
    },
    'qing:1773': {
      videoId: '7624697992142447289',
      title: '文明的浩劫：与文字狱相伴行的是清朝统治者掀起的禁书毁书狂潮，其中尤以乾隆时修四库全书寓禁于征最为',
      author: '抖音',
      likeCount: 1254,
      commentCount: 50,
      publishTime: '2026-04-04',
      rankBasis: 'comment'
    },
    'qing:1787': {
      videoId: '7633560897167871232',
      title: '乾隆十全武功·平定台湾林爽文叛乱 #中国历史 #清朝 #十全武功',
      author: '抖音',
      likeCount: 1941,
      commentCount: 253,
      publishTime: '2026-04-28',
      rankBasis: 'comment'
    },
    'qing:1792': {
      videoId: '7604107089426926322',
      title: '廓尔喀反击战与善后章程#日喀则#尼泊尔#西藏历史#铭记历史',
      author: '抖音',
      likeCount: 14,
      commentCount: 6,
      publishTime: '2026-02-19',
      rankBasis: 'comment'
    },
    'qing:1793': {
      videoId: '7650118055611953594',
      title: '英国使团首次访华，乾隆竟然回礼自己的贴身之物？ #王朝的礼物 #钱文忠 #乾隆 #历史',
      author: '抖音',
      likeCount: 13945,
      commentCount: 132,
      publishTime: '2026-06-12',
      rankBasis: 'comment'
    },
    'qing:1796': {
      videoId: '7610406604554390819',
      title: '1796年嘉庆元年的白莲教起义拆穿了清朝康乾盛世的表象 #清朝历史 #历史讲解',
      author: '抖音',
      likeCount: 13368,
      commentCount: 689,
      publishTime: '2026-02-25',
      rankBasis: 'comment'
    },
    'qing:1799': {
      videoId: '7413664668457159970',
      title: '嘉庆皇帝为什么要诛杀和珅 是为国除害 还是公报私仇 #历史#清朝#和珅#乾隆',
      author: '抖音',
      likeCount: 38969,
      commentCount: 1008,
      publishTime: '2024-09-12',
      rankBasis: 'comment'
    },
    'qing:1813': {
      videoId: '7423822933136575801',
      title: '清·嘉庆年-癸酉之变 #历史 #清史 #皇帝 #嘉庆 #天理教',
      author: '抖音',
      likeCount: 18682,
      commentCount: 636,
      publishTime: '2024-10-10',
      rankBasis: 'comment'
    },
    'qing:1826': {
      videoId: '7631492059802701108',
      title: '道光平定张格尔之乱 #中国历史 #清朝历史',
      author: '抖音',
      likeCount: 17999,
      commentCount: 1077,
      publishTime: '2026-04-22',
      rankBasis: 'comment'
    },
    'qing:1839': {
      videoId: '7589973374659480867',
      title: '虎门销烟只禁洋烟不禁土烟？林则徐支持种鸦片？【扫盲班】 #林则徐 #虎门销烟 #鸦片战争 #真实历史',
      author: '抖音',
      likeCount: 23796,
      commentCount: 1805,
      publishTime: '2025-12-31',
      rankBasis: 'comment'
    },
    'qing:1840': {
      videoId: '7678053596667488753',
      title: '鸦片战争——第一阶段战役 #鸦片战争 #历史 #近代史 #清朝 #英国',
      author: '抖音',
      likeCount: 85637,
      commentCount: 838,
      publishTime: '2026-08-26',
      rankBasis: 'comment'
    },
    'qing:1842': {
      videoId: '7615197374830497050',
      title: '万字拆解鸦片战争（七）——南京条约中，五口通商、全球贸易背后的权力交割世纪博弈 #历史 #近代史',
      author: '抖音',
      likeCount: 655,
      commentCount: 21,
      publishTime: '2026-03-09',
      rankBasis: 'comment'
    },
    'qing:1850': {
      videoId: '7613729635708194091',
      title: '清朝历史纪年-1850年政治 洪秀全杨秀清紫荆山发布团营令',
      author: '抖音',
      likeCount: 10,
      commentCount: 0,
      publishTime: '2026-03-08',
      rankBasis: 'comment'
    },
    'qing:1851': {
      videoId: '7692666365572509622',
      title: '金田起义是1851年洪秀全在广西金田村发动的反清起义，建号太平天国 #铭记历史#历史',
      author: '抖音',
      likeCount: 3091,
      commentCount: 616,
      publishTime: '2026-10-04',
      rankBasis: 'comment'
    },
    'qing:1852': {
      videoId: '7648949299175140005',
      title: '太平天国围攻长沙，西王萧朝贵被一炮打死在天心阁 #长沙保卫',
      author: '抖音',
      likeCount: 805,
      commentCount: 318,
      publishTime: '2026-06-08',
      rankBasis: 'comment'
    },
    'qing:1855': {
      videoId: '7541631952140897594',
      title: '铜瓦厢黄河大堤决口处#黄河边看黄河 #母亲河 #铜瓦厢 #铜瓦厢决口处',
      author: '抖音',
      likeCount: 1136,
      commentCount: 74,
      publishTime: '2025-08-23',
      rankBasis: 'comment'
    },
    'qing:1856': {
      videoId: '7382514868252839205',
      title: '洪秀全借刀杀人，除掉异己，却葬送了自己的江山：天京事变，让北王韦昌辉带兵杀杨秀清 #历史 #石达开 #洪秀全',
      author: '抖音',
      likeCount: 4747,
      commentCount: 199,
      publishTime: '2024-06-20',
      rankBasis: 'comment'
    },
    'qing:1858': {
      videoId: '7568370641616268422',
      title: '百万平方公里如何易主？瑷珲条约背后的真相与今日回响 #历史 #清朝 #瑷珲条约 #沙俄',
      author: '抖音',
      likeCount: 444,
      commentCount: 56,
      publishTime: '2025-11-03',
      rankBasis: 'comment'
    },
    'qing:1860': {
      videoId: '7566454379382164746',
      title: '火烧圆明园英法联军火烧圆明园掩盖自己的累累罪行#勿忘国耻牢记历史 #勿忘历史 #清朝 #圆明园 #历史故事解说',
      author: '抖音',
      likeCount: 5662,
      commentCount: 790,
      publishTime: '2025-10-29',
      rankBasis: 'comment'
    },
    'qing:1861': {
      videoId: '7684143400701922598',
      title: '辛酉政变到底咋回事？慈禧联手恭亲王拿下大权 #历史  #故事  #近代史 #导游讲解',
      author: '抖音',
      likeCount: 194,
      commentCount: 13,
      publishTime: '2026-09-11',
      rankBasis: 'comment'
    },
    'qing:1864': {
      videoId: '7508328574966189370',
      title: '曾国藩兄弟二人的清军，到底在南京做了些什么，十年壮丽天王府，化作荒庄野鸽飞#南京 #历史 #曾国藩 #人物故事 #导游讲解',
      author: '抖音',
      likeCount: 34869,
      commentCount: 4560,
      publishTime: '2025-05-25',
      rankBasis: 'comment'
    },
    'qing:1865': {
      videoId: '7652665021444541711',
      title: '清·洋务运动 #洋务运动 #总理衙门 #同文馆 #江南制造局 #福州船政局',
      author: '抖音',
      likeCount: 25,
      commentCount: 5,
      publishTime: '2026-06-18',
      rankBasis: 'comment'
    },
    'qing:1866': {
      videoId: '6971602358723677473',
      title: '一代名将，捻军后期统帅，遵王赖文光与新捻军：黑石渡溃败后，赖文光等西北太平军余部与张宗禹、任化邦等部捻军在豫鄂边境会合 #捻军 #中华名将',
      author: '抖音',
      likeCount: 2195,
      commentCount: 26,
      publishTime: '2021-06-09',
      rankBasis: 'comment'
    },
    'qing:1868': {
      videoId: '7706668557236456704',
      title: '捻军平（徒骇河）赖文光率残部突围在扬州瓦窑铺被俘，东捻覆灭',
      author: '抖音',
      likeCount: 24,
      commentCount: 1,
      publishTime: '2026-11-11',
      rankBasis: 'comment'
    },
    'qing:1876': {
      videoId: '7096074887629933824',
      title: '左宗棠收复166万平方公里的土地，占到中国的六分之一#导游来了 #涨知识了',
      author: '抖音',
      likeCount: 133228,
      commentCount: 5023,
      publishTime: '2022-05-10',
      rankBasis: 'comment'
    },
    'qing:1881': {
      videoId: '7418376604621081893',
      title: '《沙俄侵华史》之曾纪泽与《中俄伊犁条约》#历史 #沙俄 #海棠血泪 #刘瑞国讲国学',
      author: '抖音',
      likeCount: 2268,
      commentCount: 145,
      publishTime: '2024-09-25',
      rankBasis: 'comment'
    },
    'qing:1885': {
      videoId: '7696522110173336817',
      title: '民族英雄—冯子材#广西 #钦州 #抗法 #镇南关大捷',
      author: '抖音',
      likeCount: 8511,
      commentCount: 1264,
      publishTime: '2026-10-14',
      rankBasis: 'comment'
    },
    'qing:1887': {
      videoId: '7256400850300456211',
      title: '清末抗法保台第一人刘铭传，台湾第一任巡抚：1885年10月清政府设置台湾行省，刘铭传成为台湾的第一任巡抚 #刘铭传 #近代历史',
      author: '抖音',
      likeCount: 5303,
      commentCount: 439,
      publishTime: '2023-07-16',
      rankBasis: 'comment'
    },
    'qing:1894': {
      videoId: '7592974934960942450',
      title: '北洋水师的炮弹#北洋水师 #甲午风云 #甲午战争 #黄海海战',
      author: '抖音',
      likeCount: 6374,
      commentCount: 2334,
      publishTime: '2026-01-08',
      rankBasis: 'comment'
    },
    'qing:1895': {
      videoId: '7702412902430741339',
      title: '小酸奶讲李鸿章：七十二岁的李鸿章坐船去日本马关谈判，日本开出的条件是割台湾',
      author: '抖音',
      likeCount: 2162,
      commentCount: 152,
      publishTime: '2026-10-30',
      rankBasis: 'comment'
    },
    'qing:1898': {
      videoId: '7145665698147208489',
      title: '1898-9-21《戊戌政变》',
      author: '抖音',
      likeCount: 70,
      commentCount: 21,
      publishTime: '2022-09-21',
      rankBasis: 'comment'
    },
    'qing:1900': {
      videoId: '7559899957605272889',
      title: '东南互保，下不为例#红雨煮剑#历史解析 #硬核深度计划',
      author: '抖音',
      likeCount: 63974,
      commentCount: 888,
      publishTime: '2025-10-11',
      rankBasis: 'comment'
    },
    'qing:1901': {
      videoId: '7358692660657376564',
      title: '辛丑条约到底赔了多少？清华大学怎么来的？#辛丑条约 #历史故事 #清华大学',
      author: '抖音',
      likeCount: 299,
      commentCount: 64,
      publishTime: '2024-04-17',
      rankBasis: 'comment'
    },
    'qing:1905': {
      videoId: '7673054098714905894',
      title: '博士大下海时代与1905年科举改革 #抖音创作者大会 #历史知识分享',
      author: '抖音',
      likeCount: 1345,
      commentCount: 72,
      publishTime: '2026-08-12',
      rankBasis: 'comment'
    },
    'qing:1908': {
      videoId: '7704995055295040809',
      title: '他们宣布的不是立宪，是预备两个字：1908年8月27日《钦定宪法大纲》颁布二十三条，同日定下九年预备期 #预备立宪 #皇族内阁',
      author: '抖音',
      likeCount: 39,
      commentCount: 0,
      publishTime: '2026-11-09',
      rankBasis: 'comment'
    },
    'qing:1911': {
      videoId: '7702058113121258788',
      title: '十次起义都失败，为何偏偏武昌起义一夜成功？ #历史 #历史故事 #历史人物',
      author: '抖音',
      likeCount: 1812,
      commentCount: 208,
      publishTime: '2026-11-01',
      rankBasis: 'comment'
    },
    'roc:1912': {
      videoId: '7707855237196893478',
      title: '辛亥革命：五个月，清帝退位（1911–1912） #历史',
      author: '抖音',
      likeCount: 71,
      commentCount: 0,
      publishTime: '2026-11-14',
      backupIds: ['7363910607206141211', '7687769722205440677'],
      verifiedAt: '2026-11-17T22:25:37.698Z',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'roc:1915': {
      videoId: '7318776232512982323',
      title: '云南独立，护国战争打响',
      author: '抖音',
      likeCount: 1058,
      commentCount: 53,
      publishTime: '2023-12-31',
      rankBasis: 'comment'
    },
    'roc:1916': {
      videoId: '7615120957384002816',
      title: '北洋三大派系实力拆解：直系、皖系、奉系的争霸逻辑与兴衰密码 #北洋军阀 #近代史',
      author: '抖音',
      likeCount: 9660,
      commentCount: 414,
      publishTime: '2026-03-09',
      rankBasis: 'comment'
    },
    'roc:1919': {
      videoId: '7697939809382148938',
      title: '五四运动——爆发与发展',
      author: '抖音',
      likeCount: 6699,
      commentCount: 64,
      publishTime: '2026-10-18',
      rankBasis: 'comment'
    },
    'roc:1920': {
      videoId: '7359216788053282088',
      title: '3分钟带你了解1920年的直皖大战#我的观影报告 #北洋 #东北军 #奉军入关',
      author: '抖音',
      likeCount: 3623,
      commentCount: 30,
      publishTime: '2024-04-18',
      rankBasis: 'comment'
    },
    'roc:1921': {
      videoId: '7456737386257550627',
      title: '没有她，可能就没有后来的世界第一大党……#致敬 #人物故事 #红船',
      author: '抖音',
      likeCount: 6568,
      commentCount: 185,
      publishTime: '2025-01-07',
      rankBasis: 'comment'
    },
    'roc:1924': {
      videoId: '7304028495800323355',
      title: '中国现代史（20）第1次国共合作和黄埔军校',
      author: '抖音',
      likeCount: 2070,
      commentCount: 61,
      publishTime: '2023-11-22',
      rankBasis: 'comment'
    },
    'roc:1926': {
      videoId: '7677110005703779939',
      title: '2026年7月9日纪念北伐战争爆发100周年',
      author: '抖音',
      likeCount: 233,
      commentCount: 15,
      publishTime: '2026-08-23',
      rankBasis: 'comment'
    },
    'roc:1931': {
      videoId: '7551244055751380284',
      title: '每年拍一遍，大家一定要牢记历史！ #918勿忘国耻',
      author: '抖音',
      likeCount: 225895,
      commentCount: 30696,
      publishTime: '2025-09-18',
      rankBasis: 'comment'
    },
    'roc:1932': {
      videoId: '7552795319084272922',
      title: '1937年影像：傀儡皇帝溥仪出席庆典，一场日本殖民闹剧的真相 #溥仪 #历史影像 #长春 #伪满洲国 #抗战胜利80周年',
      author: '抖音',
      likeCount: 25828,
      commentCount: 909,
      publishTime: '2025-09-22',
      rankBasis: 'comment'
    },
    'roc:1933': {
      videoId: '7568433828730495653',
      title: '川陕风云:反六路围攻，八万对20万，如何破局',
      author: '抖音',
      likeCount: 249,
      commentCount: 19,
      publishTime: '2025-11-03',
      rankBasis: 'comment'
    },
    'roc:1934': {
      videoId: '7680528963306884394',
      title: '长征序幕：温坊夜袭与红六军团逼近封锁线',
      author: '抖音',
      likeCount: 80,
      commentCount: 2,
      publishTime: '2026-09-01',
      rankBasis: 'comment'
    },
    'roc:1935': {
      videoId: '7698583973177442481',
      title: '为什么李德能指挥我们？遵义会议为什么重要 为什么我们会开始长征？#遵义会议 #伟大的长征 #长征',
      author: '抖音',
      likeCount: 105334,
      commentCount: 1328,
      publishTime: '2026-10-20',
      rankBasis: 'comment'
    },
    'roc:1936': {
      videoId: '7687877258018671882',
      title: '西安事变兵谏蒋介石，杨虎城被杀，为何张学良能保命50多年？ #内容启发搜索#军事爱好者#军事科普#人文星闪耀计划#西安事变',
      author: '抖音',
      likeCount: 3509,
      commentCount: 901,
      publishTime: '2026-09-22',
      rankBasis: 'comment'
    },
    'roc:1937': {
      videoId: '7650074962593680659',
      title: '深度解读七七事变为何从一场演习演变成全面抗战？ #七七事变#卢沟桥事变#铭记历史#爱国#近代历史',
      author: '抖音',
      likeCount: 3435,
      commentCount: 243,
      publishTime: '2026-06-11',
      rankBasis: 'comment'
    },
    'roc:1938': {
      videoId: '7664178871110141041',
      title: '#台儿庄大捷 #台儿庄 #山东枣庄 #宇翔',
      author: '抖音',
      likeCount: 16138,
      commentCount: 1534,
      publishTime: '2026-07-19',
      rankBasis: 'comment'
    },
    'roc:1939': {
      videoId: '7615912403364056374',
      title: '深度精讲昆仑关大捷【二】 #抖音精选  #青年创作者成长计划',
      author: '抖音',
      likeCount: 22270,
      commentCount: 587,
      publishTime: '2026-03-11',
      rankBasis: 'comment'
    },
    'roc:1940': {
      videoId: '7646384433385278774',
      title: '韩若攻陈、黄必攻韩那道警告，韩德勤为何无视？ #硬核深度计划 #黄桥决战 #帅克评史',
      author: '抖音',
      likeCount: 267,
      commentCount: 17,
      publishTime: '2026-06-01',
      rankBasis: 'comment'
    },
    'roc:1941': {
      videoId: '7588212329637869530',
      title: '走进皖南事变的大山深处 #皖南事变 #叶挺  #安徽 #新四军 #历史',
      author: '抖音',
      likeCount: 12993,
      commentCount: 862,
      publishTime: '2025-12-27',
      rankBasis: 'comment'
    },
    'roc:1942': {
      videoId: '7580308849966468402',
      title: '沉浸式+深度结束远征军第三期#仁安羌大捷 #远征军',
      author: '抖音',
      likeCount: 4313,
      commentCount: 143,
      publishTime: '2025-12-05',
      rankBasis: 'comment'
    },
    'roc:1943': {
      videoId: '7411809213816622386',
      title: '杜聿明被擢升为昆明防守总司令！开始周旋于云南王与美军之间 #远征军 #抗战英雄',
      author: '抖音',
      likeCount: 2601,
      commentCount: 113,
      publishTime: '2024-09-07',
      rankBasis: 'comment'
    },
    'roc:1944': {
      videoId: '7705985797975435194',
      title: '缅北滇西反攻战：壮志竟克酬，英灵终不泯。 #中国远征军 #远征军 #抗日战争 #抗战历史 #树立正确历史观',
      author: '抖音',
      likeCount: 3852,
      commentCount: 171,
      publishTime: '2026-11-09',
      rankBasis: 'comment'
    },
    'roc:1945': {
      videoId: '7526463857309748518',
      title: '#台湾#祖国统一#抗战胜利',
      author: '抖音',
      likeCount: 166774,
      commentCount: 9169,
      publishTime: '2025-07-13',
      rankBasis: 'comment'
    },
    'roc:1946': {
      videoId: '7361247542589345039',
      title: '外蒙古的独立史，再一次铁一般的证明了：实力永远是维护正义的基础，国防才是外交真正的后盾。#关注我每天坚持分享知识 #最新图文来了 #外蒙古',
      author: '抖音',
      likeCount: 42647,
      commentCount: 984,
      publishTime: '2024-04-24',
      rankBasis: 'comment'
    },
    'roc:1947': {
      videoId: '7668617580811182769',
      title: '史诗般的逆境翻盘，三下江南四保临江#红雨煮剑#解放战争#历史解析',
      author: '抖音',
      likeCount: 19529,
      commentCount: 606,
      publishTime: '2026-07-31',
      rankBasis: 'comment'
    },
    'roc:1948': {
      videoId: '7694917478808568229',
      title: '《三大战役》代码沙盘：辽沈先把门关上，淮海吃一个夹一个看一个，平津把一字长蛇斩成几段；142天，国民党军主力没了。',
      author: '抖音',
      likeCount: 2332,
      commentCount: 109,
      publishTime: '2026-10-10',
      rankBasis: 'comment'
    },
    'roc:1949': {
      videoId: '7707569963754803347',
      title: '渡江战役 百万雄师过大江，彻底摧毁了国民党在大陆的统治根基#渡江战役 #解放战争 #历史 #战役复盘',
      author: '抖音',
      likeCount: 910,
      commentCount: 70,
      publishTime: '2026-11-13',
      rankBasis: 'comment'
    },
    'sanguo:220': {
      videoId: '7693776145900951653',
      title: '魏晋南北朝第1集：曹魏的建立',
      author: '',
      likeCount: 0,
      commentCount: 7,
      publishTime: '2025-10-25',
      rankBasis: 'comment'
    },
    'sanguo:221': {
      videoId: '7656300227640479014',
      title: '刘备一辈子喊兴复汉室为啥后人说他是蜀国皇帝',
      author: '',
      likeCount: 0,
      commentCount: 65,
      publishTime: '2025-07-15',
      rankBasis: 'comment'
    },
    'sanguo:222': {
      videoId: '7676064441688097969',
      title: '刘备夷陵之战大败的背后真相',
      author: '',
      likeCount: 0,
      commentCount: 756,
      publishTime: '2025-08-25',
      rankBasis: 'comment'
    },
    'sanguo:223': {
      videoId: '7424905004131159296',
      title: '白帝城托孤：刘备最后的明智',
      author: '',
      likeCount: 2268,
      commentCount: 212,
      publishTime: '2021-11-20',
      rankBasis: 'comment'
    },
    'sanguo:225': {
      videoId: '7554685847661038887',
      title: '诸葛亮为什么要七擒七纵孟获',
      author: '',
      likeCount: 0,
      commentCount: 40,
      publishTime: '2023-05-20',
      rankBasis: 'comment'
    },
    'sanguo:228': {
      videoId: '7685668717108059250',
      title: '马谡失街亭：高地为啥守不住',
      author: '',
      likeCount: 6996,
      commentCount: 2591,
      publishTime: '2025-09-10',
      rankBasis: 'comment'
    },
    'sanguo:229': {
      videoId: '7565117205529020649',
      title: '孙权称帝：三国鼎立的格局正式形成（下）',
      author: '',
      likeCount: 0,
      commentCount: 15,
      publishTime: '2023-08-20',
      rankBasis: 'comment'
    },
    'sanguo:230': {
      videoId: '7686792778890574001',
      title: '辟谣历史误区：孙权并没有开发台湾',
      author: '',
      likeCount: 0,
      commentCount: 351,
      publishTime: '2025-09-15',
      rankBasis: 'comment'
    },
    'sanguo:234': {
      videoId: '7658952041900854574',
      title: '深度解读秋风五丈原',
      author: '',
      likeCount: 7323,
      commentCount: 358,
      publishTime: '2025-07-25',
      rankBasis: 'comment'
    },
    'sanguo:238': {
      videoId: '6833335020824874253',
      title: '千里奔袭一战定辽东——司马懿平公孙渊',
      author: '',
      likeCount: 9284,
      commentCount: 733,
      publishTime: '2021-06-20',
      rankBasis: 'comment'
    },
    'sanguo:244': {
      videoId: '7687592008270386938',
      title: '王平守汉中复盘兴势之战',
      author: '',
      likeCount: 0,
      commentCount: 212,
      publishTime: '2025-09-10',
      rankBasis: 'comment'
    },
    'sanguo:249': {
      videoId: '7637480979061296435',
      title: '如果曹爽不向司马懿投降他能否取胜——高平陵之变',
      author: '',
      likeCount: 0,
      commentCount: 434,
      publishTime: '2025-04-20',
      rankBasis: 'comment'
    },
    'sanguo:255': {
      videoId: '7705638163561106730',
      title: '毌丘俭之叛：双方出动多少兵力',
      author: '',
      likeCount: 0,
      commentCount: 89,
      publishTime: '2026-11-01',
      rankBasis: 'comment'
    },
    'sanguo:260': {
      videoId: '7607309777458796785',
      title: '司马昭之心路人皆知——曹髦到底该怎么做才能翻盘',
      author: '',
      likeCount: 131658,
      commentCount: 3749,
      publishTime: '2024-11-20',
      rankBasis: 'comment'
    },
    'sanguo:263': {
      videoId: '7675996817313631530',
      title: '曹魏灭蜀之战始末',
      author: '',
      likeCount: 3401,
      commentCount: 450,
      publishTime: '2025-08-20',
      rankBasis: 'comment'
    },
    'sanguo:264': {
      videoId: '7473746120275954959',
      title: '钟会之乱：后三国局中局',
      author: '',
      likeCount: 0,
      commentCount: 4,
      publishTime: '2021-11-10',
      rankBasis: 'comment'
    },
    'sanguo:265': {
      videoId: '7652760536941123007',
      title: '曹奂｜四代帝王熬尽曹家基业，末代天子拱手让位司马',
      author: '',
      likeCount: 0,
      commentCount: 33,
      publishTime: '2025-07-05',
      rankBasis: 'comment'
    },
    'sanguo:272': {
      videoId: '7671604592144141577',
      title: '陆抗：固西疆抗强晋，被演义埋没的东吴战神',
      author: '',
      likeCount: 0,
      commentCount: 149,
      publishTime: '2025-08-20',
      rankBasis: 'comment'
    },
    'sanguo:279': {
      videoId: '7689093430365932838',
      title: '72年三国乱世终结：天下归晋',
      author: '',
      likeCount: 0,
      commentCount: 18,
      publishTime: '2025-10-15',
      rankBasis: 'comment'
    },
    'sanguo:280': {
      videoId: '7708032243695963401',
      title: '晋灭吴：王濬顺江下建业',
      author: '',
      likeCount: 0,
      commentCount: 4,
      publishTime: '2026-11-05',
      rankBasis: 'comment'
    },
    'sui:581': {
      videoId: '7660437337905564937',
      title: '《隋朝为何短命》：杨坚结束分裂开创开皇之治，留下三省六部',
      author: '抖音',
      likeCount: 744,
      commentCount: 35,
      publishTime: '2026-07-19',
      rankBasis: 'comment'
    },
    'sui:587': {
      videoId: '7569242624185196517',
      title: '二十五史之隋朝：公元587年隋文帝杨坚废黜西梁，萧琮入朝',
      author: '抖音',
      likeCount: 25,
      commentCount: 15,
      publishTime: '2025-11-05',
      rankBasis: 'comment'
    },
    'sui:589': {
      videoId: '7667888779998367028',
      title: '跟着地图读历史：隋朝如何击败南陈完成统一（韩擒虎贺若弼擒陈后主）',
      author: '抖音',
      likeCount: 35058,
      commentCount: 1136,
      publishTime: '2026-07-29',
      rankBasis: 'comment'
    },
    'sui:599': {
      videoId: '7276674328706567480',
      title: '圣人可汗杨坚：为启民可汗筑大利城于朔州',
      author: '抖音',
      likeCount: 72,
      commentCount: 18,
      publishTime: '2023-09-09',
      rankBasis: 'comment'
    },
    'sui:605': {
      videoId: '7706116362309078310',
      title: '隋炀帝杨广：营建东都洛阳、开凿大运河、正式确立科举制',
      author: '抖音',
      likeCount: 23,
      commentCount: 4,
      publishTime: '2026-11-09',
      rankBasis: 'comment'
    },
    'sui:608': {
      videoId: '7699762345794440498',
      title: '为什么古代王朝拼了命也要挖一条运河：608年开永济渠通涿郡',
      author: '抖音',
      likeCount: 582,
      commentCount: 75,
      publishTime: '2026-10-23',
      rankBasis: 'comment'
    },
    'sui:609': {
      videoId: '7705281657705063545',
      title: '重骑兵踏平冻原：隋炀帝609年亲征吐谷浑，设西海河源鄯善且末四郡',
      author: '抖音',
      likeCount: 641,
      commentCount: 75,
      publishTime: '2026-11-07',
      rankBasis: 'comment'
    },
    'sui:610': {
      videoId: '7623193595152119482',
      title: '行走京杭大运河：公元610年连接中国南北的大运河修通',
      author: '抖音',
      likeCount: 13,
      commentCount: 5,
      publishTime: '2026-03-31',
      rankBasis: 'comment'
    },
    'sui:612': {
      videoId: '7706448742861897955',
      title: '30万大军七战七胜为何最后惨败：隋军远征与萨水之战',
      author: '抖音',
      likeCount: 170,
      commentCount: 6,
      publishTime: '2026-11-10',
      rankBasis: 'comment'
    },
    'sui:615': {
      videoId: '6716857235407949069',
      title: '雁门之围：公元615年隋炀帝被突厥40万大军包围雁门',
      author: '抖音',
      likeCount: 47446,
      commentCount: 54,
      publishTime: '2019-07-24',
      rankBasis: 'comment'
    },
    'sui:617': {
      videoId: '7195540249634688312',
      title: '长安迎来新主人：李渊攻占长安（617年太原起兵）',
      author: '抖音',
      likeCount: 1079,
      commentCount: 64,
      publishTime: '2023-02-02',
      rankBasis: 'comment'
    },
    'sui:618': {
      videoId: '7375480160268635402',
      title: '隋炀帝杨广的陨落：江都惊变，禁卫军为何抛弃皇帝（宇文化及弑炀帝）',
      author: '抖音',
      likeCount: 248,
      commentCount: 15,
      publishTime: '2024-06-01',
      rankBasis: 'comment'
    },
    'tang:618': {
      videoId: '7633003137993649378',
      title: '中国历史上最会捡漏的开国皇帝，非李渊莫属。杨玄感帮他打响了关陇集团反隋的第一枪，李密的瓦岗军帮他打垮了隋朝的主力部队，宇文化及帮他杀了杨广，最后他轻轻松松走进长安，逼小皇帝禅位，当了这个开国皇帝！#李渊#隋朝历史#李渊起兵反隋#隋炀帝#宇文化及',
      author: '抖音',
      likeCount: 294,
      commentCount: 12,
      publishTime: '2026-04-26',
      rankBasis: 'comment'
    },
    'tang:621': {
      videoId: '7233209452973886781',
      title: '虎牢关之战：李世民率3500精骑迎战窦建德10万大军 #大片即视感 #历史',
      author: '抖音',
      likeCount: 16815,
      commentCount: 1719,
      publishTime: '2023-05-15',
      rankBasis: 'comment'
    },
    'tang:622': {
      videoId: '7696123265044392059',
      title: '很多人以为罗士信就是罗成，洺水兵败只是因为大雪阻挡援军。但正史里，罗士信被后人拆成罗成与傻罗士信两个角色，洺水失守更是多重因素叠加的结果，大雪仅仅只是最后一根稻草。本期抛开演义野史，依据新旧唐书、资治通鉴，讲讲真实的少年猛将罗士信。#罗士信 #隋唐历史 #正史科普 #隋末唐初 #历史冷知识',
      author: '抖音',
      likeCount: 15,
      commentCount: 1,
      publishTime: '2026-10-13',
      rankBasis: 'comment'
    },
    'tang:626': {
      videoId: '7573988094820718203',
      title: '玄武门之变——最后以李世民手刃亲兄弟落幕…',
      author: '抖音',
      likeCount: 11161,
      commentCount: 1089,
      publishTime: '2025-11-18',
      rankBasis: 'comment'
    },
    'tang:627': {
      videoId: '7577342261526356726',
      title: '李世民的纳谏。一场游戏一场梦。#历史 #唐朝 #贞观之治 #李世民',
      author: '抖音',
      likeCount: 9271,
      commentCount: 1196,
      publishTime: '2025-11-27',
      rankBasis: 'comment'
    },
    'tang:630': {
      videoId: '7248794963335482685',
      title: '唐灭东突厥之战：李靖率1万唐军精锐迎战东突厥10万大军 #大片即视感 #历史',
      author: '抖音',
      likeCount: 27432,
      commentCount: 4042,
      publishTime: '2023-06-26',
      rankBasis: 'comment'
    },
    'tang:635': {
      videoId: '7228878351455292728',
      title: '吐谷浑之战（下）吐谷浑最终覆灭 #历史知识 #李世民 #吐谷浑 #李靖 #侯君集 #军神 #战争史 #唐朝',
      author: '抖音',
      likeCount: 560,
      commentCount: 60,
      publishTime: '2023-05-03',
      rankBasis: 'comment'
    },
    'tang:640': {
      videoId: '7112273878742764835',
      title: '大唐最后的荣耀@DOU+小助手',
      author: '抖音',
      likeCount: 3321,
      commentCount: 305,
      publishTime: '2022-06-23',
      rankBasis: 'comment'
    },
    'tang:641': {
      videoId: '7694088756845263332',
      title: '文成公主远嫁西藏 —— 松赞干布是吐蕃王朝杰出的赞普，统一青藏高原，建立强盛的吐蕃。为密切和唐朝的关系，他派遣使者赴长安求亲。公元641年，唐太宗将文成公主远嫁吐蕃。文成公主带着中原的经书、农耕、纺织、医药、建筑技艺，大批工匠一同进藏，从长安长途跋涉，整整2年，历经艰险抵达拉萨。松赞干布专门为她修建布达拉宫，还仿照唐式建筑。公主入藏，不只是一场和亲。中原先进的生产技术、文化传入雪域，促进吐蕃经济社会发展，加深汉藏两族的情谊，留下流传千年的历史佳话。',
      author: '抖音',
      likeCount: 493,
      commentCount: 106,
      publishTime: '2026-10-08',
      rankBasis: 'comment'
    },
    'tang:645': {
      videoId: '7624697100836845962',
      title: '#历史故事人物 #创作者中心 # 佛教#佛经',
      author: '抖音',
      likeCount: 61,
      commentCount: 21,
      publishTime: '2026-04-04',
      rankBasis: 'comment'
    },
    'tang:648': {
      videoId: '7605909477900895355',
      title: '史上最硬核出差：文官出使被劫，顺手借兵灭了个国#王玄策#王玄策一人灭一国 #大唐#中国历史#唐朝',
      author: '抖音',
      likeCount: 293092,
      commentCount: 1826,
      publishTime: '2026-02-12',
      rankBasis: 'comment'
    },
    'tang:653': {
      videoId: '7668262563565669695',
      title: '484-16唐朝-唐律疏议 虽然永徽之治基本继承了贞观之治的各项政治措施，但这并不代表这个时期没有功绩，其中有一项就超越了贞观之治，对后世几百年甚至东南亚多国都有影响，这究竟是哪一项政治措施呢？#国学文化 #历史 #唐朝 #唐律疏议 #法律  文稿来自于中国历史事件APP',
      author: '抖音',
      likeCount: 11,
      commentCount: 5,
      publishTime: '2026-07-30',
      rankBasis: 'comment'
    },
    'tang:657': {
      videoId: '7241373406564797733',
      title: '唐灭西突厥之战：苏定方率1万唐军精锐大破西突厥10万大军 #大片即视感 #历史',
      author: '抖音',
      likeCount: 19245,
      commentCount: 2526,
      publishTime: '2023-06-06',
      rankBasis: 'comment'
    },
    'tang:663': {
      videoId: '7637636076979332965',
      title: '唐朝军队和日本白江口一战把日本彻底打服。 #',
      author: '抖音',
      likeCount: 4068,
      commentCount: 522,
      publishTime: '2026-05-09',
      rankBasis: 'comment'
    },
    'tang:668': {
      videoId: '7495688815673429298',
      title: '大唐73岁老头一战灭高句丽#历史 #大唐 #李绩#地图 #历史故事',
      author: '抖音',
      likeCount: 12111,
      commentCount: 2855,
      publishTime: '2025-04-21',
      rankBasis: 'comment'
    },
    'tang:670': {
      videoId: '7267720340485180730',
      title: '大非川之战：大唐10万步骑迎战40万吐蕃大军 #大片即视感 #历史',
      author: '抖音',
      likeCount: 7480,
      commentCount: 941,
      publishTime: '2023-08-16',
      rankBasis: 'comment'
    },
    'tang:679': {
      videoId: '7685013590566900849',
      title: '很多人熟悉大唐的名将，却常常忽略裴行俭。他是文武双全的奇才，既是饱读诗书的文臣，又是驰骋戈壁的沙场统帅，大唐再定西域，他是真正的开篇之人。#裴行俭#西域历史#寻美阿克苏#寻美新疆',
      author: '抖音',
      likeCount: 138,
      commentCount: 13,
      publishTime: '2026-09-13',
      rankBasis: 'comment'
    },
    'tang:684': {
      videoId: '7694626182717081674',
      title: '武则天丨第(11集)徐敬业起兵。 本人原',
      author: '抖音',
      likeCount: 56,
      commentCount: 20,
      publishTime: '2026-10-09',
      rankBasis: 'comment'
    },
    'tang:686': {
      videoId: '7643424982743932017',
      title: '【辟谣武则天】武则天丢弃四镇的谣言从何而来#历史人物故事 #武则天 #唐朝  #唐朝历史',
      author: '抖音',
      likeCount: 288,
      commentCount: 29,
      publishTime: '2026-05-24',
      rankBasis: 'comment'
    },
    'tang:690': {
      videoId: '7666030809953946934',
      title: '武则天称帝的意义就是，把一切不可能的变为可能#武则天 #历史 #女性 #皇帝 #女性力量 ',
      author: '抖音',
      likeCount: 2131,
      commentCount: 369,
      publishTime: '2026-07-24',
      rankBasis: 'comment'
    },
    'tang:692': {
      videoId: '7592851235280112937',
      title: '王孝杰率三万唐军西征，破吐蕃十万联军，一雪被俘之耻 公元692年，武则天遣王孝杰率三万唐军西征。面对吐蕃与西突厥十万联军，王孝杰以声东击西、冰湖奇袭等战术，连克龟兹、焉耆，收复沦陷二十二年的安西四镇。此役既雪当年被俘之耻，更重铸大唐西域霸权。#万粉扶持计划 #创作者扶持计划',
      author: '抖音',
      likeCount: 2921,
      commentCount: 93,
      publishTime: '2026-01-09',
      rankBasis: 'comment'
    },
    'tang:698': {
      videoId: '7645851132694264037',
      title: '#真实生活分享计划 #上京龙泉府 #渤海国 #大祚荣 #历史',
      author: '抖音',
      likeCount: 19,
      commentCount: 5,
      publishTime: '2026-05-31',
      rankBasis: 'comment'
    },
    'tang:702': {
      videoId: '7692054812599153530',
      title: '别再以为“千树万树梨花开”写江南！原址在吉木萨尔北庭。 小时候常去的破城子，竟是唐代北疆皇城。武则天在此设立北庭都护府，岑参在这里留下传世诗篇。本期讲述吉木萨尔北庭镇地名由来与千年兴衰。#吉木萨尔县 #北庭镇 #地名由来 #历史冷知识 #我在玛纳斯遇见美好',
      author: '抖音',
      likeCount: 1567,
      commentCount: 110,
      publishTime: '2026-10-02',
      rankBasis: 'comment'
    },
    'tang:705': {
      videoId: '7658661173784902821',
      title: '神龙政变\n#武则天#神龙政变#历史#安州牧\n视频素材来源于安州牧',
      author: '抖音',
      likeCount: 44107,
      commentCount: 1532,
      publishTime: '2026-07-04',
      rankBasis: 'comment'
    },
    'tang:707': {
      videoId: '7231528191041621286',
      title: '第72集｜最是无情帝王家#历史 #唐朝 #帝王 #古风 #李重俊',
      author: '抖音',
      likeCount: 2564,
      commentCount: 61,
      publishTime: '2023-05-10',
      rankBasis: 'comment'
    },
    'tang:710': {
      videoId: '7474361734283758882',
      title: '“唐隆政变”后，李重茂被迫退位，李旦复辟为唐睿宗。李隆基被立为皇太子，太平公主的权势更加强大。这次政变彻底剿灭了韦氏集团，标志着唐朝政治格局的重大变化。',
      author: '抖音',
      likeCount: 305,
      commentCount: 43,
      publishTime: '2025-02-23',
      rankBasis: 'comment'
    },
    'tang:713': {
      videoId: '7343676653165415719',
      title: '第11集-李隆基发动先天政变，消灭太平公主一派',
      author: '抖音',
      likeCount: 10414,
      commentCount: 383,
      publishTime: '2024-03-08',
      rankBasis: 'comment'
    },
    'tang:727': {
      videoId: '7206628842105097533',
      title: '“老六”王君㚟! #历史 #历史人物 #历史冷知识',
      author: '抖音',
      likeCount: 6415,
      commentCount: 139,
      publishTime: '2023-03-04',
      rankBasis: 'comment'
    },
    'tang:733': {
      videoId: '7623349111160327424',
      title: '一个视频看懂唐代的“道”从监察区到行政区的演变 #历史知识分享 #历史知识科普 #唐代 #古代行政制度 #道州县',
      author: '抖音',
      likeCount: 865,
      commentCount: 24,
      publishTime: '2026-03-31',
      rankBasis: 'comment'
    },
    'tang:738': {
      videoId: '7358605454919945523',
      title: '《白族史》迁都太和城，南诏正式崛起，皮逻阁开始图谋更大霸业#白族 #历史 #大理 #南诏国',
      author: '抖音',
      likeCount: 419,
      commentCount: 153,
      publishTime: '2024-04-17',
      rankBasis: 'comment'
    },
    'tang:742': {
      videoId: '7220746627571633419',
      title: '外重内轻，唐朝天宝十镇节度使各有多少兵力 #唐朝 #节度使',
      author: '抖音',
      likeCount: 2815,
      commentCount: 313,
      publishTime: '2023-04-11',
      rankBasis: 'comment'
    },
    'tang:744': {
      videoId: '7638925548177320889',
      title: '回鹘汗国简史#历史#维吾尔族#回纥#回鹘#地图',
      author: '抖音',
      likeCount: 2735,
      commentCount: 227,
      publishTime: '2026-05-12',
      rankBasis: 'comment'
    },
    'tang:747': {
      videoId: '7230240377398218045',
      title: '唐击小勃律之战：大唐1万安西军远征5000里平定小勃律国 #大片即视感 #历史',
      author: '抖音',
      likeCount: 34486,
      commentCount: 3842,
      publishTime: '2023-05-07',
      rankBasis: 'comment'
    },
    'tang:751': {
      videoId: '7606310898025711217',
      title: '一支3万人的孤军，竟敢深入中亚700余里！ 主动挑战20万阿拉伯重装铁骑？这场堪称冷兵器时代的巅峰对决到底有多疯狂？尊严在骨，更在剑锋！犯我大唐者，虽远必诛！#历史 #战争 #军事 #武器 #青年创作者成长计划',
      author: '抖音',
      likeCount: 288716,
      commentCount: 9182,
      publishTime: '2026-02-13',
      rankBasis: 'comment'
    },
    'tang:753': {
      videoId: '7653084473282766582',
      title: '世人只知端午，却不知端午后一天是鉴真大师的圆寂纪念日 五月初六让我们讲讲鉴真的故事！#涨知识 #鉴真大师#六次东渡#扬州旅游 #文化旅游',
      author: '抖音',
      likeCount: 578,
      commentCount: 60,
      publishTime: '2026-06-19',
      rankBasis: 'comment'
    },
    'tang:755': {
      videoId: '7671460085700316459',
      title: '第35集丨跟着地图读历史，改变唐朝命运的安史之乱 #历史 #地图 #动画 #唐朝 #安史之乱',
      author: '抖音',
      likeCount: 16381,
      commentCount: 235,
      publishTime: '2026-08-08',
      rankBasis: 'comment'
    },
    'tang:756': {
      videoId: '7598460845063933199',
      title: '很抱歉，杨贵妃从来都不是马嵬驿的主角 #抖音知识年终大赏 #文脉里的中国 #安史之乱 #杨贵妃',
      author: '抖音',
      likeCount: 9207,
      commentCount: 453,
      publishTime: '2026-01-23',
      rankBasis: 'comment'
    },
    'tang:757': {
      videoId: '7698835543354248299',
      title: '为什么说香积寺之战是冷兵器最巅峰的对决',
      author: '抖音',
      likeCount: 99536,
      commentCount: 3764,
      publishTime: '2026-10-21',
      rankBasis: 'comment'
    },
    'tang:761': {
      videoId: '7259322836727156026',
      title: '安史之乱第二季——（10）史思明之死 #历史 #历史冷知识 #安史之乱 #历史知多少',
      author: '抖音',
      likeCount: 23343,
      commentCount: 808,
      publishTime: '2023-07-24',
      rankBasis: 'comment'
    },
    'tang:762': {
      videoId: '7531715049657158970',
      title: '#历史 #抽象 @抖音小助手 @DOU+上热门 @DOU+小助手',
      author: '抖音',
      likeCount: 1533,
      commentCount: 125,
      publishTime: '2025-07-27',
      rankBasis: 'comment'
    },
    'tang:763': {
      videoId: '7570724451454581179',
      title: '#月明寻美青海 吐蕃占领长安15天',
      author: '抖音',
      likeCount: 1314,
      commentCount: 390,
      publishTime: '2025-11-09',
      rankBasis: 'comment'
    },
    'tang:764': {
      videoId: '7621879479400516890',
      title: '第一幕：孤悬・广德四年 安史之乱后，安西军精锐内调平叛，万余将士留守西域，却因河西走廊被吐蕃切断，从此孤悬塞外、与长安失联。他们不知大唐改元，仍以 “广德四年” 坚守疆土，两度派信使突破重围赴长安报信，让满朝文武动容垂泪，换来连升七级的空赏，却始终等不到一兵一卒的援军。北庭都护府陷落后，西域只剩安西独守，四十余年间，昔日铁军熬成白发老兵。公元 808 年，龟兹城下，最后一任大都护郭昕率领须发皆白的将士，面对漫山胡骑，以 “举目见日，不见长安” 的千古叩问，诠释刻入骨血的忠勇。他们战至最后一兵一卒，用四十二年的坚守，写就大唐西域最后的铁血绝唱，让大唐风骨永存于黄沙戈壁之间#的千古叩问诠 #',
      author: '抖音',
      likeCount: 21,
      commentCount: 6,
      publishTime: '2026-03-27',
      rankBasis: 'comment'
    },
    'tang:780': {
      videoId: '7426401914432032009',
      title: '历史常考知识点——租庸调制和两税法 #历史 #经济 #高中生 #高考 #炎德英才',
      author: '抖音',
      likeCount: 1197,
      commentCount: 23,
      publishTime: '2024-10-16',
      rankBasis: 'comment'
    },
    'tang:782': {
      videoId: '7688968764095810870',
      title: '反骨仔联盟唐朝篇：朱泚 #中国历史 #古代军事 #唐朝 #朱泚 #历史冷知识',
      author: '抖音',
      likeCount: 688,
      commentCount: 34,
      publishTime: '2026-09-28',
      rankBasis: 'comment'
    },
    'tang:783': {
      videoId: '7287865536736808231',
      title: '泾师之变 唐德宗逃离长安 朱泚称帝 #历史知识 #朱泚 #李适',
      author: '抖音',
      likeCount: 425,
      commentCount: 60,
      publishTime: '2023-10-09',
      rankBasis: 'comment'
    },
    'tang:784': {
      videoId: '7313957539371044122',
      title: '名气虽小，但同样有再造大唐之功（下）#唐朝李晟 #历史人物 #中兴名将',
      author: '抖音',
      likeCount: 1412,
      commentCount: 124,
      publishTime: '2023-12-18',
      rankBasis: 'comment'
    },
    'tang:786': {
      videoId: '7707544501796153242',
      title: 'Vibe知识大赏｜ 被吐蕃统治六十多年，敦煌人每年只敢在祭祖时穿一次汉服，面朝长安哭拜。848年，张议潮带着沙州百姓起兵，赶走了吐蕃守军。他派出十路使者，绕路去长安送信，最后只有一路走到了。 后来他收复河西，带着十一州的地图户籍归唐，晚年自己去长安做人质，再也没回过敦煌。莫高窟第156窟的《张议潮统军出行图》，留下了他当年的样子。#vibe知识大赏#抖音科技 #敦煌 #张议潮 #归义军',
      author: '抖音',
      likeCount: 235,
      commentCount: 15,
      publishTime: '2026-11-13',
      rankBasis: 'comment'
    },
    'tang:790': {
      videoId: '7516202478125370636',
      title: '万里一孤城， 尽是白发兵。安西军，大唐王朝最后的铁军。#旅行推荐官 #新疆 #安西都护府',
      author: '抖音',
      likeCount: 141077,
      commentCount: 6507,
      publishTime: '2025-06-15',
      rankBasis: 'comment'
    },
    'tang:805': {
      videoId: '7702838273202326793',
      title: '永贞革新 #永贞革新 #刘禹锡 #王叔文 #柳宗元',
      author: '抖音',
      likeCount: 1277,
      commentCount: 112,
      publishTime: '2026-11-01',
      rankBasis: 'comment'
    },
    'tang:817': {
      videoId: '7260471274344926519',
      title: '公元817年冬，李愬利用风雪交加，敌军放松警戒，利于奇袭的天气，率训练有素的敢死队9000人雪夜下蔡州。一路疾驰，正值夜深天寒，风雪大作，旌旗为之破裂，人马冻死者相望于道，雪越下越大，唐军强行军六十五公里，终于于黎明前抵达蔡州城下。趁其守军不备，悄悄入城，生擒了为祸数年的叛军首领吴元济，平定了淮西之乱。淮西被李愬平定之后，各藩镇恐惧不安。横海节度使程权奏请入朝为官，朝廷收复沧、景 二州。幽州镇刘总上表请归顺。成德镇亦上表求自新， 献德、棣二州。朝廷又挟平定淮西之声威，讨伐淄青李师道，收复淄、青等十二州。藩镇割据的局面因李愬雪夜入蔡州大胜暂告结束，大唐帝国又 恢复了统一。#我要上热门',
      author: '抖音',
      likeCount: 2019,
      commentCount: 378,
      publishTime: '2023-07-27',
      rankBasis: 'comment'
    },
    'tang:822': {
      videoId: '7678904700065959206',
      title: '唐蕃会盟碑为什么叫舅甥会盟？文成公主的影响有多深远？ #全球创作者计划   #零基础看懂全球 #西藏 #大昭寺  #唐蕃会盟碑',
      author: '抖音',
      likeCount: 20177,
      commentCount: 762,
      publishTime: '2026-08-28',
      rankBasis: 'comment'
    },
    'tang:835': {
      videoId: '7111638473324416260',
      title: '【甘露之变2】 #历史 #历史故事',
      author: '抖音',
      likeCount: 956,
      commentCount: 96,
      publishTime: '2022-06-21',
      rankBasis: 'comment'
    },
    'tang:840': {
      videoId: '7630341293684840185',
      title: '唐击回鹘乌介可汗之战唐会昌二年至三年（842—843年），唐军平定回鹘乌介可汗侵扰、稳定北部边疆的战争 #唐军 #回鹘 #唐武宗 #张仲武 #战争 @抖音媒体内容优推官 @抖音小助手 @抖音科普',
      author: '抖音',
      likeCount: 1447,
      commentCount: 91,
      publishTime: '2026-04-19',
      rankBasis: 'comment'
    },
    'tang:845': {
      videoId: '7696383376881732898',
      title: '汉传佛教（十二）· 劫后余生——从八宗并立到禅净合流 #南无阿弥陀佛',
      author: '抖音',
      likeCount: 1731,
      commentCount: 123,
      publishTime: '2026-10-14',
      rankBasis: 'comment'
    },
    'tang:848': {
      videoId: '7270811127355837707',
      title: '大唐归义军——铁血张议潮（特别篇） #历史冷知识 #历史 #历史知多少 #唐朝 #电影敦煌英雄',
      author: '抖音',
      likeCount: 23337,
      commentCount: 1710,
      publishTime: '2023-08-24',
      rankBasis: 'comment'
    },
    'tang:868': {
      videoId: '7395532084925844747',
      title: '庞勋崛起：一场因“加班”引发的兵变 #人文星闪耀计划#历史#五代十国#大唐#人文星闪耀计划  #历史 #五代十国 #大唐 #辛谠',
      author: '抖音',
      likeCount: 31572,
      commentCount: 560,
      publishTime: '2024-07-25',
      rankBasis: 'comment'
    },
    'tang:875': {
      videoId: '7694469100382893800',
      title: '杭越春秋5 就在王郢在两浙起兵的同时，王仙芝和黄巢也在齐鲁大地揭竿而起！ #黄巢 #五代十国 #唐朝 #历史 #黄巢之乱',
      author: '抖音',
      likeCount: 81,
      commentCount: 9,
      publishTime: '2026-10-09',
      rankBasis: 'comment'
    },
    'tang:878': {
      videoId: '6879455280749366540',
      title: '【重构】五代演义【2-2】李克用和十三太保 #五代十国 #李克用 #李存勖 #历史',
      author: '抖音',
      likeCount: 4415,
      commentCount: 109,
      publishTime: '2020-10-04',
      rankBasis: 'comment'
    },
    'tang:880': {
      videoId: '7669351227959905588',
      title: '五代十国四十：斗鸡台沙陀举义，败北漠李氏归唐 #李克用 #后唐 #朱温篡唐 #五代十国 #后梁',
      author: '抖音',
      likeCount: 12,
      commentCount: 3,
      publishTime: '2026-08-02',
      rankBasis: 'comment'
    },
    'tang:881': {
      videoId: '7695723881759660017',
      title: 'Vibe知识大赏｜打进长安比考进长安容易 “待到秋来九月八，我花开后百花杀！” 写下这句诗的黄巢，数次应举，却始终没考中进士。后来，他终于进入长安——带着军队，打进去的。“打进长安，比考进长安容易。”一句调侃，讲出了他人生最惊人的反差。从考场失意到长安称帝，诗里的锋芒背后，还有晚唐的动乱与血腥。你心中最狂的诗句，是哪一句？ #vibe知识大赏 #黄巢 #历史科普 #唐朝历史 #历史人物',
      author: '抖音',
      likeCount: 61,
      commentCount: 19,
      publishTime: '2026-10-12',
      rankBasis: 'comment'
    },
    'tang:895': {
      videoId: '7566978450041457920',
      title: '邠州籍节度使 王行瑜 王行瑜（？—895年），邠州（今陕西省彬县）人。唐朝末年将领。早年跟随邠宁节度使朱玫镇压黄巢起义。光启二年（886年），朱玫拥立襄王李煴为帝，授天平军节度使。王行瑜倒戈拥戴唐僖宗，攻杀朱玫，授邠宁节度使。后联合凤翔尹李茂贞攻取山南东道，驱逐覃王李嗣周，逼死宰相杜让能等，授检校中书令兼侍中。乾宁二年（895年），王行瑜要求担任尚书令，遭到宰相韦昭度的抵制，遂联合李茂贞及韩建攻破长安，诛杀宰相韦昭度、李溪，图谋废黜唐昭宗，遭到河东节度使李克用讨伐，兵败逃往庆阳，为其部下所杀，传首于京师。#邠宁节度使 #王行瑜',
      author: '抖音',
      likeCount: 106,
      commentCount: 3,
      publishTime: '2025-10-30',
      rankBasis: 'comment'
    },
    'tang:897': {
      videoId: '7684115420969815342',
      title: '【逐鹿悲歌 · 第六篇】李克用，手握最强军事牌面地盘越打越小 坐拥河东天险、沙陀铁骑，手握王炸开局，最终困守太原孤城。本期透过上源驿之变、李存孝悲剧、刘仁恭叛离几件大事，复盘沙陀枭雄李克用跌宕的争霸一生 #李克用 #沙陀鸦儿军 #朱温 #李存孝 #刘仁恭',
      author: '抖音',
      likeCount: 83,
      commentCount: 17,
      publishTime: '2026-09-12',
      rankBasis: 'comment'
    },
    'tang:904': {
      videoId: '7683553806898023680',
      title: '风云大明宫 朱温胁迫唐昭宗，强令迁都洛阳。长安宫城惨遭拆毁，千年帝都再无往日气象。数年后，朱温废帝自立，享国二百八十九年的大唐，就此彻底覆灭。#西安#创作者扶持计划#抖音二创激励计划#抖音热点',
      author: '抖音',
      likeCount: 235,
      commentCount: 12,
      publishTime: '2026-09-18',
      rankBasis: 'comment'
    },
    'tang:907': {
      videoId: '7676797032123616555',
      title: '第42集丨朱温篡唐：从反唐叛军到大唐权臣，最后亲手终结大唐 #历史 #地图 #动画 #大唐 #朱温',
      author: '抖音',
      likeCount: 55128,
      commentCount: 1105,
      publishTime: '2026-08-23',
      rankBasis: 'comment'
    },
    'wudai:907': {
      videoId: '7676797032123616555',
      title: '朱温篡唐：从反唐叛军到大唐权臣，最后亲手终结大唐建后梁',
      author: '抖音',
      likeCount: 55127,
      commentCount: 1105,
      publishTime: '2026-08-23',
      rankBasis: 'comment'
    },
    'wudai:909': {
      videoId: '7637147780914371739',
      title: '闽地乱亡：909年王审知受后梁册封建立闽国，定都福州保境安民',
      author: '抖音',
      likeCount: 63,
      commentCount: 6,
      publishTime: '2026-05-07',
      rankBasis: 'comment'
    },
    'wudai:910': {
      videoId: '7609272226977778985',
      title: '钱鏐杭州城之父：钱王治理钱塘江、修筑捍海大塘',
      author: '抖音',
      likeCount: 646,
      commentCount: 64,
      publishTime: '2026-02-21',
      rankBasis: 'comment'
    },
    'wudai:911': {
      videoId: '7614894952682844850',
      title: '桀燕覆灭：911年刘守光幽州称帝，李存勖攻破幽州生擒刘氏父子',
      author: '抖音',
      likeCount: 53,
      commentCount: 2,
      publishTime: '2026-03-08',
      rankBasis: 'comment'
    },
    'wudai:916': {
      videoId: '7643090337954532635',
      title: '公元916年耶律阿保机称帝，契丹正式建国立元神册',
      author: '抖音',
      likeCount: 1219,
      commentCount: 51,
      publishTime: '2026-05-24',
      rankBasis: 'comment'
    },
    'wudai:917': {
      videoId: '7682375951535763173',
      title: '自创龑字的帝王刘龑：917年在广州称帝建南汉',
      author: '抖音',
      likeCount: 27,
      commentCount: 4,
      publishTime: '2026-09-06',
      rankBasis: 'comment'
    },
    'wudai:923': {
      videoId: '7592014490988807494',
      title: '李存勖三箭定乾坤：魏州称帝建后唐，乘胜直取汴梁灭后梁',
      author: '抖音',
      likeCount: 23,
      commentCount: 4,
      publishTime: '2026-01-06',
      rankBasis: 'comment'
    },
    'wudai:925': {
      videoId: '7566326324676752847',
      title: '前蜀末帝王衍：925年后唐攻蜀，王衍出降前蜀灭亡',
      author: '抖音',
      likeCount: 16,
      commentCount: 3,
      publishTime: '2025-10-29',
      rankBasis: 'comment'
    },
    'wudai:926': {
      videoId: '7610037640688051826',
      title: '一场赌局引发的王朝更迭：亲军指挥使郭从谦反叛（兴教门之变弑庄宗）',
      author: '抖音',
      likeCount: 8782,
      commentCount: 490,
      publishTime: '2026-02-23',
      rankBasis: 'comment'
    },
    'wudai:927': {
      videoId: '7667901348184100105',
      title: '五代十国闽楚与武平：927年后唐册马殷为楚国王，以潭州为长沙府',
      author: '抖音',
      likeCount: 145,
      commentCount: 5,
      publishTime: '2026-07-29',
      rankBasis: 'comment'
    },
    'wudai:934': {
      videoId: '7486618418494377231',
      title: '一口气看完后蜀32年：934年孟知祥在成都称帝建后蜀',
      author: '抖音',
      likeCount: 353,
      commentCount: 66,
      publishTime: '2025-03-28',
      rankBasis: 'comment'
    },
    'wudai:936': {
      videoId: '7217019817071512869',
      title: '从名将到卖国贼：石敬瑭自称儿皇帝割燕云十六州建后晋',
      author: '抖音',
      likeCount: 44499,
      commentCount: 2111,
      publishTime: '2023-04-01',
      rankBasis: 'comment'
    },
    'wudai:937': {
      videoId: '7316083409221111076',
      title: '徐知诰接受禅让改名李昪建立南唐，定都金陵',
      author: '抖音',
      likeCount: 855,
      commentCount: 89,
      publishTime: '2023-12-24',
      rankBasis: 'comment'
    },
    'wudai:939': {
      videoId: '7346097245529312547',
      title: '吴权败南汉军于白藤江，939年于交州称王自立',
      author: '抖音',
      likeCount: 55,
      commentCount: 12,
      publishTime: '2024-03-14',
      rankBasis: 'comment'
    },
    'wudai:942': {
      videoId: '7605615014880361189',
      title: '五代最意难平石重贵：即位后对契丹称孙不称臣，断绝岁贡',
      author: '抖音',
      likeCount: 608,
      commentCount: 54,
      publishTime: '2026-02-11',
      rankBasis: 'comment'
    },
    'wudai:945': {
      videoId: '7595261609694530850',
      title: '王延政改国号为闽：内乱引南唐入侵，终致闽国覆灭',
      author: '抖音',
      likeCount: 9,
      commentCount: 4,
      publishTime: '2026-01-15',
      rankBasis: 'comment'
    },
    'wudai:947': {
      videoId: '7605077360702033152',
      title: '辽太宗耶律德光北返，后汉高祖刘知远947年入主汴梁建后汉',
      author: '抖音',
      likeCount: 987,
      commentCount: 19,
      publishTime: '2026-02-10',
      rankBasis: 'comment'
    },
    'wudai:951': {
      videoId: '7418528836515564809',
      title: '郭威灭后汉建立后周',
      author: '抖音',
      likeCount: 170,
      commentCount: 122,
      publishTime: '2024-09-25',
      rankBasis: 'comment'
    },
    'wudai:954': {
      videoId: '7601069050819329657',
      title: '高平之战：柴荣登基首战，两万残阵逆风硬吃北汉契丹四万联军（赵匡胤力战）',
      author: '抖音',
      likeCount: 44804,
      commentCount: 780,
      publishTime: '2026-01-30',
      rankBasis: 'comment'
    },
    'wudai:955': {
      videoId: '7327216054592130367',
      title: '柴荣夺取后蜀四州：首战从后蜀收回秦凤阶成四州',
      author: '抖音',
      likeCount: 657,
      commentCount: 100,
      publishTime: '2024-01-23',
      rankBasis: 'comment'
    },
    'wudai:958': {
      videoId: '7386234083455683850',
      title: '残唐五代：南唐战败，后周彻底收下淮南十四州与南唐划江而治',
      author: '抖音',
      likeCount: 8632,
      commentCount: 267,
      publishTime: '2024-06-30',
      rankBasis: 'comment'
    },
    'wudai:959': {
      videoId: '7609349003402390395',
      title: '柴荣42天收复燕云三州三关，兵临幽州',
      author: '抖音',
      likeCount: 34,
      commentCount: 28,
      publishTime: '2026-02-22',
      rankBasis: 'comment'
    },
    'wudai:960': {
      videoId: '7704666737253338431',
      title: '宋太祖赵匡胤：陈桥一夜黄袍加身建宋',
      author: '抖音',
      likeCount: 4391,
      commentCount: 65,
      publishTime: '2026-11-05',
      rankBasis: 'comment'
    },
    'xihan:-100': {
      videoId: '7708001492128632118',
      title: '汉宛战争：重金求购宝马反被杀，西汉举兵万里远征大宛国',
      author: '抖音',
      likeCount: 1825,
      commentCount: 64,
      publishTime: '2026-11-14',
      rankBasis: 'comment'
    },
    'xihan:-108': {
      videoId: '7248052830433529143',
      title: '汉灭朝鲜之战：汉武帝刘彻发水陆5万大军讨灭朝鲜国 #大片即视感 #历史',
      author: '',
      likeCount: 14387,
      commentCount: 542,
      publishTime: '2023-06-24',
      backupIds: ['7707212700140490025'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'xihan:-109': {
      videoId: '7577604638464754275',
      title: '一颗金印的智慧羁縻之道...汉武帝设益州郡赐黄金蛇钮',
      author: '抖音',
      likeCount: 102,
      commentCount: 10,
      publishTime: '2025-11-28',
      backupIds: ['7696480332169727258', '7666700768442912043'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'xihan:-110': {
      videoId: '7349043162230443301',
      title: '虎哥侃海南珠崖郡治属地之争...前110年汉武大帝在海南设珠崖儋耳',
      author: '抖音',
      likeCount: 179,
      commentCount: 30,
      publishTime: '2024-03-22',
      backupIds: ['7654162714217991487', '7673631973537714353'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'xihan:-111': {
      videoId: '7632115631111078062',
      title: '第352集资治通鉴...路博德杨仆楼船伏波会师平南越',
      author: '抖音',
      likeCount: 39,
      commentCount: 9,
      publishTime: '2026-04-24',
      backupIds: ['7620090214577074042', '7650264597610002816'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'xihan:-118': {
      videoId: '7705298957089410355',
      title: '收山海之利笼天下财汉武经济体系拱卫王业...均输法平准法',
      author: '抖音',
      likeCount: 6031,
      commentCount: 174,
      publishTime: '2026-11-07',
      backupIds: ['7701970439286991850', '7696742831369226234'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'xihan:-119': {
      videoId: '7592212761736744243',
      title: '汉室系列31漠北之战MVP是卫青还是霍去病',
      author: '抖音',
      likeCount: 2969,
      commentCount: 917,
      publishTime: '2026-01-06',
      backupIds: ['7699954051165790931', '7698992774598626601'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'xihan:-121': {
      videoId: '7254419930072878373',
      title: '霍去病一举打通河西走廊...张掖武威酒泉敦煌四郡并入大汉',
      author: '抖音',
      likeCount: 3109,
      commentCount: 298,
      publishTime: '2023-07-11',
      backupIds: ['7708225336173145690', '7632154383879406842'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'xihan:-127': {
      videoId: '7565386460933737769',
      title: '大汉帝国99河朔之战汉匈战争转折点...卫青收复河套',
      author: '抖音',
      likeCount: 13141,
      commentCount: 495,
      publishTime: '2025-10-26',
      backupIds: ['7574573739242092261'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'xihan:-133': {
      videoId: '7217761493125713208',
      title: '资治通鉴260马邑之谋汉武帝反击匈奴第一战',
      author: '抖音',
      likeCount: 1012,
      commentCount: 84,
      publishTime: '2023-04-03',
      backupIds: ['7693007041665655985', '7329550758955715855'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'xihan:-134': {
      videoId: '7158375353226988808',
      title: '独尊儒术罢黜百家开创两千年文官体制...刘彻采纳建议',
      author: '抖音',
      likeCount: 10025,
      commentCount: 767,
      publishTime: '2022-10-25',
      backupIds: ['7683901612473077027', '7659004342107737379'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'xihan:-138': {
      videoId: '7560192452695461146',
      title: '大汉帝国87改写历史壮举张骞出使西域',
      author: '抖音',
      likeCount: 11078,
      commentCount: 318,
      publishTime: '2025-10-12',
      backupIds: ['7642256562962189594', '7559621707800120636'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'xihan:-154': {
      videoId: '7327685802975186216',
      title: '一分钟带你了解七国之乱全过程...前154年汉景帝削藩吴王刘濞',
      author: '抖音',
      likeCount: 1288,
      commentCount: 58,
      publishTime: '2024-01-25',
      backupIds: ['7683507408098861411', '7650722330682920243'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'xihan:-167': {
      videoId: '7657683975028182322',
      title: '老田嘚啵嘚资治通鉴 无为而治...文景之治...废除肉刑',
      author: '抖音',
      likeCount: 710,
      commentCount: 41,
      publishTime: '2026-07-02',
      backupIds: ['7619673210880312825', '7703194050110754057'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'xihan:-180': {
      videoId: '7640365079552085288',
      title: '周勃拥立汉文帝后文帝问了他两个问题',
      author: '抖音',
      likeCount: 287,
      commentCount: 40,
      publishTime: '2026-05-16',
      backupIds: ['7681557126858198278', '7674638737620498294'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'xihan:-200': {
      videoId: '7147113395341233419',
      title: '白登之围，前200年匈奴冒顿以四十万精骑围刘邦于白登山...陈平之计重赂阏氏',
      author: '抖音',
      likeCount: 1829,
      commentCount: 677,
      publishTime: '2022-09-25',
      backupIds: ['7702703287413461083', '7673752257715916095'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'xihan:-202': {
      videoId: '7417857362720984329',
      title: '一口气看懂垓下之战楚汉争霸最终章...韩信十面埋伏包围项羽',
      author: '抖音',
      likeCount: 724,
      commentCount: 45,
      publishTime: '2024-09-23',
      backupIds: ['7702766318226771236', '7663419984416214312'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'xihan:-25': {
      videoId: '7626962612194552229',
      title: '今天带大家一起了解西汉名臣段会宗#西域都护',
      author: '抖音',
      likeCount: 142,
      commentCount: 19,
      publishTime: '2026-04-10',
      rankBasis: 'comment'
    },
    'xihan:-33': {
      videoId: '7688242597889871150',
      title: '《资治通鉴》精讲第55集：昭君出塞',
      author: '抖音',
      likeCount: 101,
      commentCount: 19,
      publishTime: '2026-09-23',
      rankBasis: 'comment'
    },
    'xihan:-36': {
      videoId: '7611110846059646243',
      title: '大汉帝国（183）——虽远必诛的陈汤，为什么争议那么大！',
      author: '抖音',
      likeCount: 7960,
      commentCount: 395,
      publishTime: '2026-02-26',
      rankBasis: 'comment'
    },
    'xihan:-51': {
      videoId: '7608534998479605007',
      title: '大汉帝国（178）——西汉麒麟阁十一功臣！',
      author: '抖音',
      likeCount: 6314,
      commentCount: 206,
      publishTime: '2026-02-19',
      rankBasis: 'comment'
    },
    'xihan:-60': {
      videoId: '7599982950351899904',
      title: '大汉帝国（175）——匈奴单于臣服大汉，西域纳入大汉版图！',
      author: '抖音',
      likeCount: 7046,
      commentCount: 308,
      publishTime: '2026-01-27',
      rankBasis: 'comment'
    },
    'xihan:-61': {
      videoId: '7637808904671382799',
      title: '一代名将赵充国 76岁老将跪地请命...屯田十二策',
      author: '抖音',
      likeCount: 1981,
      commentCount: 54,
      publishTime: '2026-05-09',
      rankBasis: 'comment'
    },
    'xihan:-74': {
      videoId: '7469725225710685474',
      title: '霍光废黜昌邑王刘贺 汉废帝刘贺',
      author: '抖音',
      likeCount: 146,
      commentCount: 30,
      publishTime: '2025-02-10',
      rankBasis: 'comment'
    },
    'xihan:-8': {
      videoId: '7614085442236992803',
      title: '大汉帝国（189）——王莽的叔叔大爷，如何当上汉朝的主人！',
      author: '抖音',
      likeCount: 4181,
      commentCount: 110,
      publishTime: '2026-03-06',
      rankBasis: 'comment'
    },
    'xihan:-81': {
      videoId: '7654415317440380261',
      title: '#资治通鉴 #苏武牧羊 #汉武帝 #历史故事 汉纪十五第5集 盐铁会议+苏武牧羊',
      author: '抖音',
      likeCount: 36,
      commentCount: 29,
      publishTime: '2026-06-23',
      rankBasis: 'comment'
    },
    'xihan:-89': {
      videoId: '7687078003049893155',
      title: '《资治通鉴》精讲第51集：轮台罪己诏',
      author: '抖音',
      likeCount: 334,
      commentCount: 8,
      publishTime: '2026-09-19',
      rankBasis: 'comment'
    },
    'xihan:-91': {
      videoId: '7381702941171780876',
      title: '因为汉武帝的多疑武断,使汉帝国失去了一个成熟稳重而又仁善的接班人！',
      author: '抖音',
      likeCount: 18282,
      commentCount: 370,
      publishTime: '2024-06-18',
      rankBasis: 'comment'
    },
    'xihan:11': {
      videoId: '7701345575953803963',
      title: '黄河决口与天灾人祸，大自然对伪圣人的审判 #资治通鉴 #王莽篡汉 始建国三年黄河决口',
      author: '',
      likeCount: 63,
      commentCount: 72,
      publishTime: '2026-10-27',
      rankBasis: 'comment'
    },
    'xihan:17': {
      videoId: '7553887012756524348',
      title: '#上热门...绿林、赤眉起义应运而生',
      author: '抖音',
      likeCount: 168,
      commentCount: 25,
      publishTime: '2025-09-25',
      rankBasis: 'comment'
    },
    'xihan:23': {
      videoId: '7625958697482669353',
      title: '大汉帝国（216）——2万大胜40万，昆阳之战是如何打的！',
      author: '抖音',
      likeCount: 7829,
      commentCount: 394,
      publishTime: '2026-04-07',
      rankBasis: 'comment'
    },
    'xihan:24': {
      videoId: '7221125909233896764',
      title: '古代邯郸的彻底衰败发生在什么时候？2000年前，此人为何要毁掉这座繁华的大都市呢？',
      author: '抖音',
      likeCount: 1219,
      commentCount: 167,
      publishTime: '2023-04-12',
      rankBasis: 'comment'
    },
    'xihan:6': {
      videoId: '7692407491086461307',
      title: '两岁登基，王莽手中的傀儡。孺子婴到底算不算正式皇帝？',
      author: '抖音',
      likeCount: 40,
      commentCount: 11,
      publishTime: '2026-10-03',
      rankBasis: 'comment'
    },
    'xihan:8': {
      videoId: '7616701060044643566',
      title: '王莽篡汉：最像“穿越者”的皇帝，如何亲手终结西汉？',
      author: '抖音',
      likeCount: 552,
      commentCount: 100,
      publishTime: '2026-03-13',
      rankBasis: 'comment'
    },
    'xihan:9': {
      videoId: '7689136381125381439',
      title: '《资治通鉴》精讲第61集：王莽改制，理想主义灾难',
      author: '抖音',
      likeCount: 157,
      commentCount: 4,
      publishTime: '2026-09-29',
      rankBasis: 'comment'
    },
    'xijin:280': {
      videoId: '7659372594642062592',
      title: '史上最讽刺的盛世：太康之治',
      author: '',
      likeCount: 0,
      commentCount: 22,
      publishTime: '2025-07-30',
      rankBasis: 'comment'
    },
    'xijin:289': {
      videoId: '7703181289767177523',
      title: '知识大赏《石崇斗富》：比来比去最后谁赢了？',
      author: '',
      likeCount: 3082,
      commentCount: 60,
      publishTime: '2026-11-01',
      rankBasis: 'comment'
    },
    'xijin:291': {
      videoId: '7650432690579164435',
      title: '比九子夺嫡更离谱的八王之乱',
      author: '',
      likeCount: 0,
      commentCount: 80,
      publishTime: '2025-06-20',
      rankBasis: 'comment'
    },
    'xijin:299': {
      videoId: '7577563691257284324',
      title: '秦凉之变：齐万年之乱与江统徙戎论',
      author: '',
      likeCount: 0,
      commentCount: 18,
      publishTime: '2023-10-20',
      rankBasis: 'comment'
    },
    'xijin:301': {
      videoId: '7704567360858496463',
      title: '五胡乱华第一个政权：成汉',
      author: '',
      likeCount: 61,
      commentCount: 73,
      publishTime: '2026-11-10',
      rankBasis: 'comment'
    },
    'xijin:303': {
      videoId: '7669357772098892401',
      title: '八王之乱：史上最严重的皇族夺权内战',
      author: '',
      likeCount: 0,
      commentCount: 370,
      publishTime: '2025-08-30',
      rankBasis: 'comment'
    },
    'xijin:304': {
      videoId: '7701925721802886400',
      title: '汉赵政权的建立：刘渊称汉王',
      author: '',
      likeCount: 111,
      commentCount: 36,
      publishTime: '2026-10-31',
      rankBasis: 'comment'
    },
    'xijin:306': {
      videoId: '7610776248914816625',
      title: '成汉（304年—347年）：李雄成都称帝',
      author: '',
      likeCount: 44,
      commentCount: 5,
      publishTime: '2026-02-25',
      rankBasis: 'comment'
    },
    'xijin:307': {
      videoId: '7585106798957808896',
      title: '旧时王谢堂前燕——王导与司马睿共天下',
      author: '',
      likeCount: 4539,
      commentCount: 221,
      publishTime: '2025-12-18',
      rankBasis: 'comment'
    },
    'xijin:311': {
      videoId: '7683411555229484998',
      title: '两晋悲歌第7集：永嘉之乱——洛阳城破天子被俘',
      author: '',
      likeCount: 16,
      commentCount: 14,
      publishTime: '2026-09-09',
      rankBasis: 'comment'
    },
    'xijin:313': {
      videoId: '7703482740322143529',
      title: '《资治通鉴》精讲第95集：祖逖北伐中流击楫',
      author: '',
      likeCount: 73,
      commentCount: 16,
      publishTime: '2026-11-02',
      rankBasis: 'comment'
    },
    'xijin:316': {
      videoId: '7499363912053853455',
      title: '东晋十六国02：长安沦陷晋愍帝被俘西晋灭亡',
      author: '',
      likeCount: 1401,
      commentCount: 85,
      publishTime: '2025-05-01',
      rankBasis: 'comment'
    },
    'yuan:1279': {
      videoId: '7533529048699096378',
      title: '张弘范灭宋为何毫无负罪感？',
      author: '抖音',
      likeCount: 2448,
      commentCount: 1074,
      publishTime: '2025-08-01',
      rankBasis: 'comment'
    },
    'yuan:1281': {
      videoId: '7028170329264557326',
      title: '台湾回归祖国的曲折历史(四)元朝收复台湾，设立巡检司',
      author: '抖音',
      likeCount: 11,
      commentCount: 0,
      publishTime: '2021-11-08',
      rankBasis: 'comment'
    },
    'yuan:1283': {
      videoId: '7646798103386934564',
      title: '《路过浏河的千年》之三：海上漕运 朱清张瑄开辟海上漕运航线',
      author: '抖音',
      likeCount: 43,
      commentCount: 4,
      publishTime: '2026-06-02',
      rankBasis: 'comment'
    },
    'yuan:1287': {
      videoId: '7628000978566992975',
      title: '乃颜叛乱与东征',
      author: '抖音',
      likeCount: 60,
      commentCount: 24,
      publishTime: '2026-04-13',
      rankBasis: 'comment'
    },
    'yuan:1288': {
      videoId: '7679280543636262198',
      title: '被忽略的边疆治理：西藏、云南、澎湖，元朝真正做到有效管辖 宣政院',
      author: '抖音',
      likeCount: 67,
      commentCount: 6,
      publishTime: '2026-08-29',
      rankBasis: 'comment'
    },
    'yuan:1293': {
      videoId: '7696358137447714074',
      title: '郭守敬逆天改水，解决元朝几十年漕运死局',
      author: '抖音',
      likeCount: 5309,
      commentCount: 148,
      publishTime: '2026-10-14',
      rankBasis: 'comment'
    },
    'yuan:1295': {
      videoId: '7677556729281842474',
      title: '元成宗铁穆耳：史上最被低估的守成之君 尊孔崇儒',
      author: '抖音',
      likeCount: 41,
      commentCount: 1,
      publishTime: '2026-08-24',
      rankBasis: 'comment'
    },
    'yuan:1307': {
      videoId: '7648578288176645455',
      title: '元朝的老家岭北行省',
      author: '抖音',
      likeCount: 27,
      commentCount: 2,
      publishTime: '2026-06-07',
      rankBasis: 'comment'
    },
    'yuan:1313': {
      videoId: '7680434654877106624',
      title: '元朝恢复科举制度',
      author: '抖音',
      likeCount: 164,
      commentCount: 7,
      publishTime: '2026-09-01',
      rankBasis: 'comment'
    },
    'yuan:1323': {
      videoId: '7680364689523625257',
      title: '元英宗与南坡之变',
      author: '抖音',
      likeCount: 58,
      commentCount: 13,
      publishTime: '2026-09-02',
      rankBasis: 'comment'
    },
    'yuan:1328': {
      videoId: '7586441513274608955',
      title: '两都之战',
      author: '抖音',
      likeCount: 31,
      commentCount: 4,
      publishTime: '2025-12-22',
      rankBasis: 'comment'
    },
    'yuan:1341': {
      videoId: '7702289855401250803',
      title: '托托辅政与治河风波',
      author: '抖音',
      likeCount: 68,
      commentCount: 28,
      publishTime: '2026-10-30',
      rankBasis: 'comment'
    },
    'yuan:1344': {
      videoId: '7680068524279608902',
      title: '1344年黄河暴溢白茅堤',
      author: '抖音',
      likeCount: 72,
      commentCount: 58,
      publishTime: '2026-08-31',
      rankBasis: 'comment'
    },
    'yuan:1351': {
      videoId: '7636557058310125221',
      title: '刘福通红巾军起义！第二集｜阜阳举兵',
      author: '抖音',
      likeCount: 798,
      commentCount: 138,
      publishTime: '2026-05-06',
      rankBasis: 'comment'
    },
    'yuan:1354': {
      videoId: '7337599091519556873',
      title: '大元掘墓人张士诚，一战报销百万元军',
      author: '抖音',
      likeCount: 1159,
      commentCount: 23,
      publishTime: '2024-02-20',
      rankBasis: 'comment'
    },
    'yuan:1355': {
      videoId: '7551801867236429110',
      title: '复活的宋朝 刘福通在亳州拥立韩林儿为帝',
      author: '抖音',
      likeCount: 87,
      commentCount: 32,
      publishTime: '2025-09-19',
      rankBasis: 'comment'
    },
    'yuan:1356': {
      videoId: '7630869685373766931',
      title: '从流寇蜕变为争霸天下的雄主 朱元璋拿下集庆',
      author: '抖音',
      likeCount: 494,
      commentCount: 24,
      publishTime: '2026-04-20',
      rankBasis: 'comment'
    },
    'yuan:1358': {
      videoId: '7343937238645902655',
      title: '红巾军三路北伐：火烧上都',
      author: '抖音',
      likeCount: 1023,
      commentCount: 151,
      publishTime: '2024-03-08',
      rankBasis: 'comment'
    },
    'yuan:1360': {
      videoId: '7363845210620644647',
      title: '龙湾之战 朱元璋以少胜多击败陈友谅',
      author: '抖音',
      likeCount: 508,
      commentCount: 47,
      publishTime: '2024-05-01',
      rankBasis: 'comment'
    },
    'yuan:1363': {
      videoId: '7567252394464906555',
      title: '陈友谅：中国历史上最冤的枭雄',
      author: '抖音',
      likeCount: 25066,
      commentCount: 919,
      publishTime: '2025-10-31',
      rankBasis: 'comment'
    },
    'yuan:1367': {
      videoId: '7650109593426675173',
      title: '大明百战02｜平江之战',
      author: '抖音',
      likeCount: 56,
      commentCount: 4,
      publishTime: '2026-06-11',
      rankBasis: 'comment'
    },
    'yuan:1368': {
      videoId: '7239517822852828428',
      title: '朱元璋灭元之战：大明25万大军北伐中原',
      author: '抖音',
      likeCount: 23662,
      commentCount: 1666,
      publishTime: '2023-06-01',
      rankBasis: 'comment'
    },
    'zhanguo:-222': {
      videoId: '7664909335127272441',
      title: '大秦二代战神王贲...灭燕魏齐主将',
      author: '抖音',
      likeCount: 662,
      commentCount: 105,
      publishTime: '2026-07-21',
      backupIds: ['7691004746387255130', '7643032796537146633'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'zhanguo:-223': {
      videoId: '7473813135246331199',
      title: '秦楚灭国大战：王翦60万VS项燕40万',
      author: '抖音',
      likeCount: 9937,
      commentCount: 2200,
      publishTime: '2025-02-21',
      backupIds: ['7689909984632940489'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'zhanguo:-225': {
      videoId: '7500547088909585715',
      title: '泗水奔涌冲垮大梁城墙...王贲掘开鸿沟引水灌城',
      author: '抖音',
      likeCount: 63,
      commentCount: 23,
      publishTime: '2025-05-04',
      backupIds: ['7690088753864503209', '7637703002786705145'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'zhanguo:-226': {
      videoId: '7701946792606650853',
      title: '秦国统一六国之灭燕：荆轲刺秦、蓟城失守',
      author: '抖音',
      likeCount: 0,
      commentCount: 0,
      publishTime: '',
      backupIds: ['7690114115796323630', '7685219930958040335'],
      verifiedAt: '2026-11-18',
      verdict: 'bad',
      rankBasis: 'comment'
    },
    'zhanguo:-228': {
      videoId: '7418500341374799167',
      title: '秦灭赵国 王翦攻克邯郸城',
      author: '抖音',
      likeCount: 272,
      commentCount: 36,
      publishTime: '2024-09-25',
      backupIds: ['7700516083963406299', '7650475262060154131'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'zhanguo:-230': {
      videoId: '7698400753353854248',
      title: '资治通鉴15-秦灭韩',
      author: '抖音',
      likeCount: 107,
      commentCount: 6,
      publishTime: '2026-10-22',
      backupIds: ['7693657254025626217'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'zhanguo:-236': {
      videoId: '7558814898747739450',
      title: '第204期:战国四大名将之王翦（上篇）——频阳老将与破赵锐锋',
      author: '抖音',
      likeCount: 39,
      commentCount: 4,
      publishTime: '2025-10-08',
      backupIds: ['7683507708129054006', '7451044758312471866'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'zhanguo:-238': {
      videoId: '7416277558288715048',
      title: '秦王嬴政平定嫪毐之乱驱逐吕不韦 前238年雍城蕲年宫冠礼',
      author: '抖音',
      likeCount: 178,
      commentCount: 29,
      publishTime: '2024-09-19',
      backupIds: ['7595757592103108425', '7701150158998917994'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'zhanguo:-241': {
      videoId: '7476660039613238569',
      title: '战国风云(73)——战国最后一次合纵攻秦的悲歌',
      author: '抖音',
      likeCount: 16670,
      commentCount: 666,
      publishTime: '2025-03-01',
      backupIds: ['7708446931613273354', '7469752064936119588'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'zhanguo:-242': {
      videoId: '7680004628678741302',
      title: '秦王政四年至七年：蒙骜伐魏取二十城设东郡',
      author: '抖音',
      likeCount: 0,
      commentCount: 0,
      publishTime: '',
      backupIds: ['7700046397114070746', '7609247703066873138'],
      verifiedAt: '2026-11-18',
      verdict: 'bad',
      rankBasis: 'comment'
    },
    'zhanguo:-246': {
      videoId: '7649328022318757617',
      title: '韩国的良苦用心却让秦国视为统一磨刀石...郑国渠',
      author: '抖音',
      likeCount: 2043,
      commentCount: 82,
      publishTime: '2026-06-09',
      backupIds: ['7633264852366036239', '7673882228362956095', '7615410609538723274'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'zhanguo:-247': {
      videoId: '7609247703066873138',
      title: '四朝征战平三晋，一将开疆定大秦',
      author: '抖音',
      likeCount: 514,
      commentCount: 41,
      publishTime: '2026-02-21',
      backupIds: ['7698011033113717322', '7663276563235949839'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'zhanguo:-249': {
      videoId: '7571795826650262739',
      title: '吕不韦灭东周国立大功',
      author: '抖音',
      likeCount: 18,
      commentCount: 3,
      publishTime: '2025-11-12',
      backupIds: ['7700953354435890472', '7156018474223947046'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'zhanguo:-256': {
      videoId: '7650702224633297139',
      title: '一座都江堰守护成都平原数千年',
      author: '抖音',
      likeCount: 84668,
      commentCount: 4942,
      publishTime: '2026-06-13',
      backupIds: ['7662698015366319411', '7652195608321566907'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'zhanguo:-257': {
      videoId: '7442115239631408438',
      title: '#国学经典#历史故事《信陵君窃符救赵》大破秦军解困邯郸',
      author: '抖音',
      likeCount: 362,
      commentCount: 52,
      publishTime: '2024-11-28',
      backupIds: ['7708784207350601638', '7655531475442248113'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'zhanguo:-260': {
      videoId: '7682417693860842779',
      title: '白起真的活埋了四十万赵军吗',
      author: '抖音',
      likeCount: 25765,
      commentCount: 4022,
      publishTime: '2026-09-07',
      backupIds: ['7696790920909685440', '7619530326754282752'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'zhanguo:-272': {
      videoId: '7669673159369772410',
      title: '《先秦“失落世界”》第1集：义渠',
      author: '抖音',
      likeCount: 0,
      commentCount: 0,
      publishTime: '',
      backupIds: ['7536961294403145003', '7547693556670123323'],
      verifiedAt: '2026-11-18',
      verdict: 'bad',
      rankBasis: 'comment'
    },
    'zhanguo:-278': {
      videoId: '7652365105975381282',
      title: '第6集：国都破了——最沉痛的告别',
      author: '抖音',
      likeCount: 0,
      commentCount: 0,
      publishTime: '',
      backupIds: ['7696718409395932459', '7675351720114118299'],
      verifiedAt: '2026-11-18',
      verdict: 'bad',
      rankBasis: 'comment'
    },
    'zhanguo:-279': {
      videoId: '7700258395672055040',
      title: '即墨之战：火牛之后，还有杀招',
      author: '抖音',
      likeCount: 0,
      commentCount: 0,
      publishTime: '',
      backupIds: ['7670814517864975631', '7704269626871916155'],
      verifiedAt: '2026-11-18',
      verdict: 'bad',
      rankBasis: 'comment'
    },
    'zhanguo:-284': {
      videoId: '7670792363098262811',
      title: '《资治通鉴》精讲第8集：乐毅伐齐',
      author: '抖音',
      likeCount: 238,
      commentCount: 9,
      publishTime: '2026-08-07',
      backupIds: ['7708243142029380905', '7591844239726710042'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'zhanguo:-286': {
      videoId: '7336045496378625318',
      title: '读资治通鉴34期，战国时期的宋国是如何被灭的',
      author: '抖音',
      likeCount: 475,
      commentCount: 37,
      publishTime: '2024-02-16',
      backupIds: ['7659707689485134245', '7693926214204919080'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'zhanguo:-296': {
      videoId: '6855229619075927310',
      title: '#战国 #历史 #中山 公元前296年，赵灭中山国，中山国自春秋末期立国，经过350余年时间，宣告灭亡。',
      author: '抖音',
      likeCount: 271,
      commentCount: 9,
      publishTime: '2020-07-30',
      backupIds: ['7704254574097370404', '7628976234642679739'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'zhanguo:-300': {
      videoId: '7522304134797987130',
      title: '他是人质，也是战神...秦开破东胡、征朝鲜，奠定辽东五郡',
      author: '抖音',
      likeCount: 24,
      commentCount: 6,
      publishTime: '2025-07-02',
      backupIds: ['7596566908163592795', '7615560373046889778'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'zhanguo:-306': {
      videoId: '7662712173826739498',
      title: '楚国灭越（前306）：一统长江中下游与地缘过载',
      author: '抖音',
      likeCount: 0,
      commentCount: 0,
      publishTime: '',
      backupIds: ['7683903285773880622', '7211680351301684535'],
      verifiedAt: '2026-11-18',
      verdict: 'bad',
      rankBasis: 'comment'
    },
    'zhanguo:-307': {
      videoId: '7703037777776242683',
      title: '胡服骑射：破林胡楼烦、云中九原入版图、赵北长城',
      author: '抖音',
      likeCount: 0,
      commentCount: 0,
      publishTime: '',
      backupIds: ['7619162426810180843', '7656719039040867594'],
      verifiedAt: '2026-11-18',
      verdict: 'bad',
      rankBasis: 'comment'
    },
    'zhanguo:-316': {
      videoId: '7649571339989437947',
      title: '公元前316年，秦惠文王派司马错、张仪率军攻灭巴、蜀两国，占据今四川盆地',
      author: '抖音',
      likeCount: 222,
      commentCount: 16,
      publishTime: '2026-06-10',
      backupIds: ['7631766582603547505', '7681636464576564070'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'zhanguo:-323': {
      videoId: '7698359954281091034',
      title: '读懂公孙衍：五国相王与前318第一次合纵攻秦',
      author: '抖音',
      likeCount: 0,
      commentCount: 0,
      publishTime: '',
      backupIds: ['7567552277675495418', '7639716454019420793'],
      verifiedAt: '2026-11-18',
      verdict: 'bad',
      rankBasis: 'comment'
    },
    'zhanguo:-341': {
      videoId: '7665673741263792827',
      title: '『深度解析』马陵之战围魏救韩，庞涓为何会连续中同样的计谋？#大秦帝国之裂变 #马陵之战',
      author: '抖音',
      likeCount: 7431,
      commentCount: 206,
      publishTime: '2026-07-23',
      backupIds: ['7618984247969391296', '7667902117432003892'],
      verifiedAt: '2026-11-18',
      verdict: 'ok',
      rankBasis: 'comment'
    },
    'zhanguo:-353': {
      videoId: '7523533257405762857',
      title: '揭秘历史上真实的围魏救赵，前353年齐威王命田忌为将孙膑为军师率军八万救赵',
      author: '抖音',
      likeCount: 6479,
      commentCount: 355,
      publishTime: '2025-07-05',
      rankBasis: 'comment'
    },
    'zhanguo:-356': {
      videoId: '7647103158661025075',
      title: '第3集丨秦孝公和秦惠文王是如何把秦国从濒临灭亡给拉了回来',
      author: '抖音',
      likeCount: 81141,
      commentCount: 2173,
      publishTime: '2026-06-03',
      rankBasis: 'comment'
    },
    'zhanguo:-375': {
      videoId: '7672561418897623921',
      title: '韩世家二：吞郑迁都——韩国的黄金时代',
      author: '抖音',
      likeCount: 35,
      commentCount: 8,
      publishTime: '2026-08-11',
      rankBasis: 'comment'
    },
    'zhanguo:-381': {
      videoId: '7560685555107106106',
      title: '吴起变法 #网剧 #历史故事 #战国 #中华历史文化',
      author: '抖音',
      likeCount: 127,
      commentCount: 52,
      publishTime: '2025-10-13',
      rankBasis: 'comment'
    },
    'zhanguo:-386': {
      videoId: '7656027400190446883',
      title: '田氏代齐，顶级的给个面子，天花板的慷他人之慨！#成语故事',
      author: '抖音',
      likeCount: 24763,
      commentCount: 3082,
      publishTime: '2026-06-27',
      rankBasis: 'comment'
    },
    'zhanguo:-403': {
      videoId: '7357521884038122793',
      title: '第134集 周威烈王册封诸侯的故事',
      author: '抖音',
      likeCount: 78,
      commentCount: 21,
      publishTime: '2024-04-14',
      rankBasis: 'comment'
    },
    'zhanguo:-453': {
      videoId: '7634430473749803749',
      title: '春秋末年晋国公室衰落，韩赵魏三家联手突袭智氏覆灭智氏宗族并瓜分其领地',
      author: '抖音',
      likeCount: 5819,
      commentCount: 208,
      publishTime: '2026-04-30',
      rankBasis: 'comment'
    },
    'zhanguo:-455': {
      videoId: '7694416975431604899',
      title: '田子读历史第81讲：智伯为什么败亡？',
      author: '抖音',
      likeCount: 30,
      commentCount: 14,
      publishTime: '2026-10-09',
      rankBasis: 'comment'
    }
  };
})();
