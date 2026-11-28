// All words on the page, Chinese and English side by side. index.html renders it.
// Fields holding {zh, en} may contain inline HTML (<em>, <br>, <span class="resp">).
window.ALBUM = {
 "hero": {
  "zh": {
   "eyebrow": "Princeton · 十二首 · 一个猜想",
   "german": "„Es ist sehr wahrscheinlich, dass alle Wurzeln reell sind. Hiervon wäre allerdings ein strenger Beweis zu wünschen; ich habe indess die Aufsuchung desselben nach einigen flüchtigen vergeblichen Versuchen vorläufig bei Seite gelassen …“",
   "translation": "很可能所有的根都是实数。当然，最好能有一个严格的证明；不过在几次匆匆的徒劳尝试之后，我暂时把它放在一边。",
   "cite": "Bernhard Riemann，1859",
   "gloss": "这里的“根”是黎曼函数 ξ(t) 的根，变量关系是 s = ½ + it。t 全是实数，等价于 ζ 的零点全部落在实部为 ½ 的临界线上。例如第一个零点 ½ + 14.134725…i，对应的根就是实数 t = 14.134725…",
   "how": "向下滚动，就沿着这条线前进。黑色曲线是 Hardy 的 Z(t)，即 ζ 函数在临界线上的取值，Z 为正时在线右侧、填橙色，为负时在线左侧、填灰色，和封面的橙与黑一样；它每穿过一次这条线，就是一个零点。前十个零点，留给这张专辑的十首曲子。打开右下角的“零点钟声”，经过零点时会听到它的音高，频率是零点高度乘以 16 Hz；也可以直接点卡片上的音高试听。",
   "excerpt": "我暂时把它放在一边。",
   "coverAlt": "专辑封面：橙色底上，黑色条纹沿中间一条竖线左右对称排开，像虎皮；下方黑色条带上写着“临界线 The Critical Line”。",
   "coverCaption": "封面上的每一道黑条纹，都是 Z(t) 在相邻两个零点之间的一段负值，沿临界线左右镜像。"
  },
  "en": {
   "eyebrow": "Princeton · Twelve tracks · One conjecture",
   "german": "„Es ist sehr wahrscheinlich, dass alle Wurzeln reell sind. Hiervon wäre allerdings ein strenger Beweis zu wünschen; ich habe indess die Aufsuchung desselben nach einigen flüchtigen vergeblichen Versuchen vorläufig bei Seite gelassen …“",
   "translation": "It is very probable that all the roots are real. One would of course wish for a rigorous proof of this; but after a few fleeting, futile attempts I have for the time being set the search for one aside.",
   "cite": "Bernhard Riemann, 1859",
   "gloss": "Riemann’s “roots” are those of his function ξ(t), with s = ½ + it. All t being real is the same as every zero of ζ lying on the critical line, where the real part is ½. The first zero, ½ + 14.134725…i, corresponds to the real root t = 14.134725…",
   "how": "Scroll down to travel along the line. The black curve is Hardy’s Z(t), the value of ζ on the critical line, shaded orange where Z is positive (right of the line) and grey where it is negative (left), the orange and black of the cover; each time it crosses the line there is a zero. The first ten zeros belong to the ten tracks of this album. Turn on the zero bells at the bottom right to hear each zero’s pitch as you pass it, 16 Hz times its height, or tap the pitch on any card.",
   "excerpt": "I for the present set the search for one aside.",
   "coverAlt": "Album cover: black stripes spread symmetrically from a vertical line on an orange field, like a tiger’s pelt; a black band below reads “临界线 The Critical Line”.",
   "coverCaption": "Each black stripe on the cover is a stretch where Z(t) is negative between two neighbouring zeros, mirrored about the critical line."
  }
 },
 "tracks": [
  {
   "id": "prelude",
   "kind": "prelude",
   "t": 5.0,
   "num": {
    "zh": "序曲",
    "en": "Prelude"
   },
   "coord": {
    "zh": "t = 5 · 第一个零点之前",
    "en": "t = 5 · before the first zero"
   },
   "title": {
    "zh": "暂时放在一边",
    "en": "Set Aside for Now"
   },
   "music": {
    "zh": "浪漫派独奏钢琴。主题只有三句，停在属和弦上，没有结尾。",
    "en": "Solo romantic piano. The theme has only three phrases and stops on the dominant, with no ending."
   },
   "who": "Bernhard Riemann",
   "short": "Riemann",
   "years": {
    "zh": "1826–1866",
    "en": "1826–1866"
   },
   "lemmaLabel": {
    "zh": "猜想",
    "en": "Conjecture"
   },
   "lemma": {
    "zh": "所有非平凡零点都在这条线上",
    "en": "Every nontrivial zero lies on this line"
   },
   "story": {
    "zh": "1859 年，他在一篇八页的论文里写下这句话，然后把它放在一边。七年后他去世，据说管家烧掉了他的许多手稿。",
    "en": "In 1859 he wrote this down in an eight-page paper, then set it aside. He died seven years later; his housekeeper is said to have burned many of his papers."
   },
   "link": {
    "level": "direct",
    "zh": "提出者",
    "en": "Proposer"
   },
   "facts": [
    {
     "label": {
      "zh": "背景",
      "en": "Background"
     },
     "text": {
      "zh": "德国数学家，任教于哥廷根大学。他开创的几何，后来成了广义相对论的数学基础。",
      "en": "German mathematician at Göttingen. The geometry he founded later became the mathematical basis of general relativity."
     }
    },
    {
     "label": {
      "zh": "Princeton",
      "en": "Princeton"
     },
     "text": {
      "zh": "他本人从未到过 Princeton。1932 年，Carl Ludwig Siegel 在他的遗稿里发现他曾亲手计算零点，并整理出计算公式；Siegel 后来在高等研究院工作。本页的零点就是用这个 Riemann–Siegel 公式算出来的。",
      "en": "He never came to Princeton. In 1932 Carl Ludwig Siegel found in Riemann’s papers that he had computed zeros by hand, and extracted the formula he used; Siegel later worked at the Institute for Advanced Study. The zeros on this page were computed with that Riemann–Siegel formula."
     }
    },
    {
     "label": {
      "zh": "黎曼猜想",
      "en": "Riemann hypothesis"
     },
     "text": {
      "zh": "提出者。1859 年，他在一生唯一一篇数论论文里写下这个猜想。",
      "en": "He proposed it in 1859, in the only paper on number theory he ever wrote."
     }
    }
   ],
   "lyrics": {
    "label": {
     "zh": "歌词 · 念白",
     "en": "Spoken"
    },
    "html": {
     "zh": "<section class=\"st\"><div class=\"sl\">结尾 · 德语低语</div><p class=\"en\">Es ist sehr wahrscheinlich, dass alle Wurzeln reell sind.</p><p class=\"zh\">很可能所有的根都是实数。</p></section><p class=\"lnote\">黎曼 1859 年论文的原话。“根”指 ξ(t) 的根，s = ½ + it；根是实数，就是零点在临界线上。</p>",
     "en": "<section class=\"st\"><div class=\"sl\">Ending · German, whispered</div><p class=\"en\">Es ist sehr wahrscheinlich, dass alle Wurzeln reell sind.</p><p class=\"zh\">It is very probable that all the roots are real.</p></section><p class=\"lnote\">Riemann’s own words from 1859. The “roots” are those of ξ(t), with s = ½ + it; real roots mean zeros on the critical line.</p>"
    }
   },
   "figures": [
    {
     "symbol": "riemann",
     "caption": {
      "zh": "临界线上的零点",
      "en": "Zeros on the critical line"
     }
    }
   ]
  },
  {
   "id": "einstein",
   "kind": "zero",
   "t": 14.134725,
   "num": {
    "zh": "I",
    "en": "I"
   },
   "coord": {
    "zh": "ρ₁ = ½ + 14.134725… i",
    "en": "ρ₁ = ½ + 14.134725… i"
   },
   "title": {
    "zh": "Mercer 街 112 号",
    "en": "112 Mercer Street"
   },
   "music": {
    "zh": "小提琴与钢琴，E 小调走向 E 大调。",
    "en": "Violin and piano, E minor moving to E major."
   },
   "who": "Albert Einstein",
   "short": "Einstein",
   "years": {
    "zh": "高等研究院 1933–1955",
    "en": "IAS 1933–1955"
   },
   "lemmaLabel": {
    "zh": "引理 1",
    "en": "Lemma 1"
   },
   "lemma": {
    "zh": "世界是可以被理解的",
    "en": "The world can be understood"
   },
   "story": {
    "zh": "他住在 Mercer 街 112 号，每天步行去研究院。他拉小提琴，最爱莫扎特。",
    "en": "He lived at 112 Mercer Street and walked to the Institute every day. He played the violin and loved Mozart."
   },
   "link": {
    "level": "none",
    "zh": "无直接关系",
    "en": "No direct link"
   },
   "facts": [
    {
     "label": {
      "zh": "背景",
      "en": "Background"
     },
     "text": {
      "zh": "物理学家，提出相对论，1921 年获诺贝尔物理学奖。",
      "en": "Physicist, creator of relativity, Nobel Prize in Physics 1921."
     }
    },
    {
     "label": {
      "zh": "Princeton",
      "en": "Princeton"
     },
     "text": {
      "zh": "1933 年为躲避纳粹来到美国，在高等研究院度过余生，1955 年在 Princeton 去世。",
      "en": "Came to the United States in 1933 to escape the Nazis and spent the rest of his life at the Institute. He died in Princeton in 1955."
     }
    },
    {
     "label": {
      "zh": "黎曼猜想",
      "en": "Riemann hypothesis"
     },
     "text": {
      "zh": "没有直接关系。他代表一种信念：世界可以被理解。间接的联系是，后来有人猜测零点可能对应某个量子系统的能级。",
      "en": "No direct link. He stands for a belief: the world can be understood. The indirect link is the later idea that the zeros may be the energy levels of a quantum system."
     }
    }
   ],
   "bell": "materials/bell-01-I-Einstein.mp3",
   "audio": "tracks/einstein.mp3",
   "figures": [
    {
     "symbol": "einstein",
     "caption": {
      "zh": "光锥与时空",
      "en": "The light cone"
     }
    }
   ]
  },
  {
   "id": "godel",
   "kind": "zero",
   "t": 21.02204,
   "num": {
    "zh": "II",
    "en": "II"
   },
   "coord": {
    "zh": "ρ₂ = ½ + 21.022039… i",
    "en": "ρ₂ = ½ + 21.022039… i"
   },
   "title": {
    "zh": "不完备",
    "en": "Incompleteness"
   },
   "music": {
    "zh": "弦乐与竖琴的卡农，旋律最后回到自己的开头。",
    "en": "A canon for strings and harp; the melody ends where it began."
   },
   "who": "Kurt Gödel",
   "short": "Gödel",
   "years": {
    "zh": "高等研究院 1940–1978",
    "en": "IAS 1940–1978"
   },
   "lemmaLabel": {
    "zh": "引理 2",
    "en": "Lemma 2"
   },
   "lemma": {
    "zh": "真，不等于可证",
    "en": "True is not the same as provable"
   },
   "story": {
    "zh": "他证明了任何足够强的数学系统里，都有真却无法证明的命题。曾有人担心，黎曼猜想就是其中之一。他在 Princeton 最亲近的朋友是 Einstein，两人常一起散步回家。",
    "en": "He proved that any sufficiently strong system of mathematics contains statements that are true but cannot be proved within it. Some feared the Riemann hypothesis might be one of them. His closest friend in Princeton was Einstein; they often walked home together."
   },
   "link": {
    "level": "indirect",
    "zh": "间接相关",
    "en": "Indirect link"
   },
   "facts": [
    {
     "label": {
      "zh": "背景",
      "en": "Background"
     },
     "text": {
      "zh": "奥地利逻辑学家，1931 年证明了不完备定理。",
      "en": "Austrian logician who proved the incompleteness theorems in 1931."
     }
    },
    {
     "label": {
      "zh": "Princeton",
      "en": "Princeton"
     },
     "text": {
      "zh": "1940 年起在高等研究院工作，1978 年在 Princeton 去世。",
      "en": "At the Institute from 1940; he died in Princeton in 1978."
     }
    },
    {
     "label": {
      "zh": "黎曼猜想",
      "en": "Riemann hypothesis"
     },
     "text": {
      "zh": "他的定理让人担心黎曼猜想无法证明。但可以推出：如果它真的无法证明，它就一定是对的，因为反例总能被算出来。",
      "en": "His theorems raised the worry that the Riemann hypothesis cannot be proved. But one can show that if it truly cannot be proved, it is true, because a counterexample could always be computed."
     }
    }
   ],
   "bell": "materials/bell-02-II-Godel.mp3",
   "figures": [
    {
     "symbol": "godel",
     "caption": {
      "zh": "谈论自身的命题",
      "en": "A statement about itself"
     }
    }
   ]
  },
  {
   "id": "fitzgerald",
   "kind": "zero",
   "t": 25.010858,
   "num": {
    "zh": "III",
    "en": "III"
   },
   "coord": {
    "zh": "ρ₃ = ½ + 25.010857… i",
    "en": "ρ₃ = ½ + 25.010857… i"
   },
   "title": {
    "zh": "天堂的这一边",
    "en": "This Side of Paradise"
   },
   "music": {
    "zh": "1920 年代华尔兹，弱音小号，乐队一件件退场。",
    "en": "A 1920s waltz with muted trumpet; the band leaves one by one."
   },
   "who": "F. Scott Fitzgerald",
   "short": "Fitzgerald",
   "years": {
    "zh": "1917 届",
    "en": "Class of 1917"
   },
   "lemmaLabel": {
    "zh": "引理 3",
    "en": "Lemma 3"
   },
   "lemma": {
    "zh": "两种相反的想法可以同时成立",
    "en": "Two opposed ideas can both hold"
   },
   "story": {
    "zh": "<em>“The test of a first-rate intelligence is the ability to hold two opposed ideas in the mind at the same time.”</em> 临界线的两侧，也是如此。",
    "en": "<em>“The test of a first-rate intelligence is the ability to hold two opposed ideas in the mind at the same time.”</em> The two sides of the critical line are like that."
   },
   "link": {
    "level": "none",
    "zh": "无直接关系",
    "en": "No direct link"
   },
   "facts": [
    {
     "label": {
      "zh": "背景",
      "en": "Background"
     },
     "text": {
      "zh": "小说家，《了不起的盖茨比》（1925）的作者，\"爵士时代\"的代言人。",
      "en": "Novelist, author of <em>The Great Gatsby</em> (1925), voice of the Jazz Age."
     }
    },
    {
     "label": {
      "zh": "Princeton",
      "en": "Princeton"
     },
     "text": {
      "zh": "1913 年入学，1917 届，没有毕业就参军了。在校时为 Triangle Club 写剧本和歌词，第一部小说《天堂的这一边》写的就是 Princeton。",
      "en": "Entered in 1913 with the Class of 1917 and left for the army without graduating. He wrote scripts and lyrics for the Triangle Club; his first novel, <em>This Side of Paradise</em>, is about Princeton."
     }
    },
    {
     "label": {
      "zh": "黎曼猜想",
      "en": "Riemann hypothesis"
     },
     "text": {
      "zh": "没有关系，只有时间上的巧合：1914 年他读大二时，英国数学家 Hardy 证明了临界线上有无穷多个零点，这是猜想第一次取得实质进展。",
      "en": "No link, only a coincidence of time: in 1914, his sophomore year, the English mathematician G. H. Hardy proved that infinitely many zeros lie on the critical line, the first real progress on the conjecture."
     }
    }
   ],
   "bell": "materials/bell-03-III-Fitzgerald.mp3",
   "illustration": {
    "src": "illustrations/fitzgerald-green-light.jpg",
    "alt": {
     "zh": "暮色中，身穿浅色礼服的盖茨比望向海湾对岸。码头的绿灯在水中投下一道倒影。",
     "en": "At dusk, Gatsby in a cream dinner jacket looks across the bay toward a green dock light and its reflection."
    },
    "caption": {
     "zh": "《了不起的盖茨比》· 海湾对岸的绿灯",
     "en": "The Great Gatsby · The green light across the bay"
    }
   }
  },
  {
   "id": "nash",
   "kind": "zero",
   "t": 30.424876,
   "num": {
    "zh": "IV",
    "en": "IV"
   },
   "coord": {
    "zh": "ρ₄ = ½ + 30.424876… i",
    "en": "ρ₄ = ½ + 30.424876… i"
   },
   "title": {
    "zh": "均衡",
    "en": "Equilibrium"
   },
   "music": {
    "zh": "大提琴与单簧管一问一答，最后合成一条旋律。",
    "en": "Cello and clarinet in call and response, joining into one melody at the end."
   },
   "who": "John Nash",
   "short": "Nash",
   "years": {
    "zh": "博士 1950",
    "en": "PhD 1950"
   },
   "lemmaLabel": {
    "zh": "引理 4",
    "en": "Lemma 4"
   },
   "lemma": {
    "zh": "即使心灵破碎，均衡依然存在",
    "en": "Even when the mind breaks, equilibrium exists"
   },
   "story": {
    "zh": "他的博士论文只有 28 页。1959 年，他在一次学术报告中试图讲黎曼猜想，却讲得语无伦次，这是他患病最早的迹象之一。",
    "en": "His doctoral thesis was 28 pages long. In 1959 he tried to lecture on the Riemann hypothesis and the talk fell apart, one of the first signs of his illness."
   },
   "link": {
    "level": "direct",
    "zh": "直接相关",
    "en": "Direct link"
   },
   "facts": [
    {
     "label": {
      "zh": "背景",
      "en": "Background"
     },
     "text": {
      "zh": "数学家，提出纳什均衡，1994 年获诺贝尔经济学奖，2015 年获阿贝尔奖。电影《美丽心灵》讲的就是他。",
      "en": "Mathematician who introduced the Nash equilibrium; Nobel Memorial Prize in Economics 1994, Abel Prize 2015. <em>A Beautiful Mind</em> tells his story."
     }
    },
    {
     "label": {
      "zh": "Princeton",
      "en": "Princeton"
     },
     "text": {
      "zh": "1950 年在 Princeton 获博士学位。发病后的多年里，他常在数学系大楼 Fine Hall 徘徊，被称为\"Fine Hall 的幽灵\"，后来康复并重返研究。",
      "en": "PhD from Princeton in 1950. For years during his illness he wandered Fine Hall, the mathematics building, and was called “the Phantom of Fine Hall”; he later recovered and returned to research."
     }
    },
    {
     "label": {
      "zh": "黎曼猜想",
      "en": "Riemann hypothesis"
     },
     "text": {
      "zh": "他在 1950 年代末投入这个问题，也正是在那段时间发病。",
      "en": "He turned to the problem in the late 1950s, the same years his illness began."
     }
    }
   ],
   "bell": "materials/bell-04-IV-Nash.mp3",
   "figures": [
    {
     "symbol": "nash",
     "caption": {
      "zh": "最佳回应的交点",
      "en": "Where best responses meet"
     }
    }
   ]
  },
  {
   "id": "robeson",
   "kind": "zero",
   "t": 32.935062,
   "num": {
    "zh": "V",
    "en": "V"
   },
   "coord": {
    "zh": "ρ₅ = ½ + 32.935061… i",
    "en": "ρ₅ = ½ + 32.935061… i"
   },
   "title": {
    "zh": "Witherspoon 街",
    "en": "Witherspoon Street"
   },
   "music": {
    "zh": "男低音独唱，灵歌。专辑里第一次有人开口唱。",
    "en": "Bass voice, spiritual. The first time anyone sings on the album."
   },
   "who": "Paul Robeson",
   "short": "Robeson",
   "years": {
    "zh": "生于 Princeton 镇，1898",
    "en": "born in Princeton, 1898"
   },
   "lemmaLabel": {
    "zh": "引理 5",
    "en": "Lemma 5"
   },
   "lemma": {
    "zh": "没有一个点在线外",
    "en": "Not one point lies off the line"
   },
   "story": {
    "zh": "他出生在 Witherspoon 街，父亲是当地教堂的牧师。那时这所大学不收黑人学生。",
    "en": "He was born on Witherspoon Street, where his father was pastor of the local church. The university did not admit Black students then."
   },
   "link": {
    "level": "none",
    "zh": "无直接关系",
    "en": "No direct link"
   },
   "facts": [
    {
     "label": {
      "zh": "背景",
      "en": "Background"
     },
     "text": {
      "zh": "歌唱家、演员、运动员和民权活动家，以男低音和《Ol' Man River》闻名。",
      "en": "Singer, actor, athlete and civil rights activist, known for his bass voice and “Ol’ Man River”."
     }
    },
    {
     "label": {
      "zh": "Princeton",
      "en": "Princeton"
     },
     "text": {
      "zh": "生于 Princeton 镇，父亲是 Witherspoon 街黑人长老会教堂的牧师。当时大学不收黑人本科生，他去了 Rutgers 大学。",
      "en": "Born in the town of Princeton; his father was pastor of the Black Presbyterian church on Witherspoon Street. The university did not admit Black undergraduates then, and he went to Rutgers."
     }
    },
    {
     "label": {
      "zh": "黎曼猜想",
      "en": "Riemann hypothesis"
     },
     "text": {
      "zh": "没有关系。猜想说没有一个零点在线外；这一章纪念曾被挡在门外的人。",
      "en": "No link. The conjecture says no zero lies off the line; this chapter remembers those who were kept outside the gate."
     }
    }
   ],
   "lyrics": {
    "label": {
     "zh": "歌词 · 男低音与合唱",
     "en": "Lyrics · bass and choir"
    },
    "html": {
     "zh": "<section class=\"st\"><div class=\"sl\">主歌 1</div><p class=\"en\">Down on Witherspoon Street, where my father preached the Word,<br/>The college bells were ringing, but my name was never heard.<br/>I stood outside the iron gate and sang into the night,<br/>Every voice is counted, every soul is on the line.</p><p class=\"zh\">在 Witherspoon 街，父亲在那里传讲福音；大学的钟声在响，却从没念过我的名字。我站在铁门外，向着夜色歌唱：每一个声音都算数，每一个灵魂都在线上。</p></section><section class=\"st\"><div class=\"sl\">副歌 · 一领众和</div><p class=\"en\">Is there one left out?<br/><span class=\"resp\">(Not one, not one)</span><br/>Is there one left out?<br/><span class=\"resp\">(Not one, not one)</span><br/>Every one is standing on the line,<br/>Not one, Lord, not one.</p><p class=\"zh\">有没有一个被落下？（一个也没有）每一个都站在这条线上。一个也没有，主啊，一个也没有。</p></section><section class=\"st\"><div class=\"sl\">主歌 2</div><p class=\"en\">They told me, son, the road is long, this door is not for you,<br/>So I carried my father's music to the river and on through.<br/>I sang it on the stages, I sang it across the sea,<br/>And every note I gave away came walking back to me.</p><p class=\"zh\">他们说，孩子，路还很长，这扇门不是为你开的。于是我带着父亲的音乐走到河边，又走过河去。我在舞台上唱，在大洋彼岸唱，我送出的每一个音符，都走回到我身边。</p></section><section class=\"st\"><div class=\"sl\">副歌</div><p class=\"en\">Is there one left out?<br/><span class=\"resp\">(Not one, not one)</span><br/>Is there one left out?<br/><span class=\"resp\">(Not one, not one)</span><br/>Every one is standing on the line,<br/>Not one, Lord, not one.</p><p class=\"zh\">有没有一个被落下？（一个也没有）每一个都站在这条线上。一个也没有，主啊，一个也没有。</p></section><section class=\"st\"><div class=\"sl\">桥段 · 低声念白</div><p class=\"en\">My father was born in chains.<br/>I was born free, on Witherspoon Street.</p><p class=\"zh\">我的父亲生来戴着锁链。我生来自由，在 Witherspoon 街。</p></section><section class=\"st\"><div class=\"sl\">终副歌 · 转大调，合唱哼鸣</div><p class=\"en\">Is there one left out?<br/><span class=\"resp\">(Not one)</span><br/>Every one is standing on the line,<br/>Not one, Lord, not one.</p><p class=\"zh\">有没有一个被落下？（一个也没有）每一个都站在这条线上。</p></section><p class=\"lnote\">原创歌词，取材于他的生平：父亲生来是奴隶，逃脱后成为 Witherspoon 街教堂的牧师。</p>",
     "en": "<section class=\"st\"><div class=\"sl\">Verse 1</div><p class=\"en\">Down on Witherspoon Street, where my father preached the Word,<br/>The college bells were ringing, but my name was never heard.<br/>I stood outside the iron gate and sang into the night,<br/>Every voice is counted, every soul is on the line.</p></section><section class=\"st\"><div class=\"sl\">Chorus · call and response</div><p class=\"en\">Is there one left out?<br/><span class=\"resp\">(Not one, not one)</span><br/>Is there one left out?<br/><span class=\"resp\">(Not one, not one)</span><br/>Every one is standing on the line,<br/>Not one, Lord, not one.</p></section><section class=\"st\"><div class=\"sl\">Verse 2</div><p class=\"en\">They told me, son, the road is long, this door is not for you,<br/>So I carried my father's music to the river and on through.<br/>I sang it on the stages, I sang it across the sea,<br/>And every note I gave away came walking back to me.</p></section><section class=\"st\"><div class=\"sl\">Chorus</div><p class=\"en\">Is there one left out?<br/><span class=\"resp\">(Not one, not one)</span><br/>Is there one left out?<br/><span class=\"resp\">(Not one, not one)</span><br/>Every one is standing on the line,<br/>Not one, Lord, not one.</p></section><section class=\"st\"><div class=\"sl\">Bridge · spoken, low</div><p class=\"en\">My father was born in chains.<br/>I was born free, on Witherspoon Street.</p></section><section class=\"st\"><div class=\"sl\">Final chorus · major key, choir humming</div><p class=\"en\">Is there one left out?<br/><span class=\"resp\">(Not one)</span><br/>Every one is standing on the line,<br/>Not one, Lord, not one.</p></section><p class=\"lnote\">Original lyrics, drawn from his life: his father was born enslaved, escaped, and became pastor of the Witherspoon Street church.</p>"
    }
   },
   "bell": "materials/bell-05-V-Robeson.mp3",
   "figures": [
    {
     "symbol": "robeson",
     "caption": {
      "zh": "为民权歌唱",
      "en": "A voice for civil rights"
     }
    }
   ]
  },
  {
   "id": "montgomery-dyson",
   "kind": "zero",
   "t": 37.586178,
   "num": {
    "zh": "注记",
    "en": "Note"
   },
   "coord": {
    "zh": "ρ₆ = ½ + 37.586178… i",
    "en": "ρ₆ = ½ + 37.586178… i"
   },
   "title": {
    "zh": "茶室",
    "en": "The Tea Room"
   },
   "music": {
    "zh": "单簧管与颤音琴，两条旋律原来是同一条。",
    "en": "Clarinet and vibraphone; two melodies turn out to be one."
   },
   "who": "Montgomery & Dyson",
   "short": "Montgomery & Dyson",
   "years": {
    "zh": "高等研究院，1972",
    "en": "IAS, 1972"
   },
   "lemmaLabel": {
    "zh": "1972",
    "en": "1972"
   },
   "lemma": {
    "zh": "素数与原子核用同一种语言",
    "en": "Primes and atomic nuclei speak the same language"
   },
   "story": {
    "zh": "一次下午茶，数论学家 Montgomery 提到零点间距的公式。物理学家 Dyson 认出来：这和描述重原子核能级的随机矩阵公式一模一样。",
    "en": "Over afternoon tea, the number theorist Montgomery mentioned his formula for the spacing of zeros. The physicist Dyson recognised it at once: it was the random-matrix formula for the energy levels of heavy nuclei."
   },
   "link": {
    "level": "direct",
    "zh": "直接相关",
    "en": "Direct link"
   },
   "facts": [
    {
     "label": {
      "zh": "背景",
      "en": "Background"
     },
     "text": {
      "zh": "Montgomery（1944 年生）是美国数论学家；Dyson（1923–2020）是英裔美国物理学家。",
      "en": "Montgomery (born 1944) is an American number theorist; Dyson (1923–2020) was a British-American physicist."
     }
    },
    {
     "label": {
      "zh": "Princeton",
      "en": "Princeton"
     },
     "text": {
      "zh": "Dyson 1953 年起在高等研究院工作。1972 年 Montgomery 来访，两人在下午茶上偶遇。",
      "en": "Dyson was at the Institute from 1953. Montgomery visited in 1972, and the two met at tea."
     }
    },
    {
     "label": {
      "zh": "黎曼猜想",
      "en": "Riemann hypothesis"
     },
     "text": {
      "zh": "20 世纪最重要的线索之一：零点的间距规律和原子核能级相同，暗示零点背后可能有一个量子系统。",
      "en": "One of the most important clues of the 20th century: zero spacings follow the same law as nuclear energy levels, hinting that a quantum system may lie behind the zeros."
     }
    }
   ],
   "bell": "materials/bell-06-Interlude-1972.mp3",
   "figures": [
    {
     "symbol": "montgomery",
     "caption": {
      "zh": "蒙哥马利 · 零点间距",
      "en": "Montgomery · Zero spacings"
     }
    },
    {
     "symbol": "dyson",
     "caption": {
      "zh": "戴森 · 能级排斥",
      "en": "Dyson · Level repulsion"
     }
    }
   ]
  },
  {
   "id": "turing",
   "kind": "zero",
   "t": 40.918719,
   "num": {
    "zh": "VI",
    "en": "VI"
   },
   "coord": {
    "zh": "ρ₇ = ½ + 40.918719… i",
    "en": "ρ₇ = ½ + 40.918719… i"
   },
   "title": {
    "zh": "纸带",
    "en": "Paper Tape"
   },
   "music": {
    "zh": "钢琴脉冲之上，一条简单的旋律。",
    "en": "A simple melody above a piano pulse."
   },
   "who": "Alan Turing",
   "short": "Turing",
   "years": {
    "zh": "博士 1938",
    "en": "PhD 1938"
   },
   "lemmaLabel": {
    "zh": "引理 6",
    "en": "Lemma 6"
   },
   "lemma": {
    "zh": "机器可以去寻找",
    "en": "A machine can go looking"
   },
   "story": {
    "zh": "1950 年，他用曼彻斯特的计算机计算黎曼零点，想找到一个不在线上的反例。他没有找到。",
    "en": "In 1950 he used the Manchester computer to compute zeros of the zeta function, hoping to find a counterexample off the line. He found none."
   },
   "link": {
    "level": "direct",
    "zh": "直接相关",
    "en": "Direct link"
   },
   "facts": [
    {
     "label": {
      "zh": "背景",
      "en": "Background"
     },
     "text": {
      "zh": "英国数学家，计算机科学之父，二战时破译了 Enigma 密码。",
      "en": "English mathematician, father of computer science, who broke the Enigma cipher in the Second World War."
     }
    },
    {
     "label": {
      "zh": "Princeton",
      "en": "Princeton"
     },
     "text": {
      "zh": "1936–1938 年在 Princeton 读博士，导师是 Alonzo Church，也在这里结识了 von Neumann。",
      "en": "PhD student at Princeton from 1936 to 1938 under Alonzo Church; he also met von Neumann there."
     }
    },
    {
     "label": {
      "zh": "黎曼猜想",
      "en": "Riemann hypothesis"
     },
     "text": {
      "zh": "1939 年他设计过一台用齿轮计算零点的机器，没有完成。1950 年他用计算机寻找反例，因为他怀疑猜想是错的。他发明的验证方法至今仍在使用。",
      "en": "In 1939 he designed a gear-driven machine to compute zeros, never finished. In 1950 he searched for a counterexample by computer, because he suspected the conjecture was false. His method for verifying zeros is still in use."
     }
    }
   ],
   "bell": "materials/bell-07-VI-Turing.mp3",
   "figures": [
    {
     "symbol": "turing",
     "caption": {
      "zh": "逐格读写的纸带",
      "en": "A tape read one cell at a time"
     }
    }
   ]
  },
  {
   "id": "von-neumann",
   "kind": "zero",
   "t": 43.327073,
   "num": {
    "zh": "VII",
    "en": "VII"
   },
   "coord": {
    "zh": "ρ₈ = ½ + 43.327073… i",
    "en": "ρ₈ = ½ + 43.327073… i"
   },
   "title": {
    "zh": "IAS 机器",
    "en": "The IAS Machine"
   },
   "music": {
    "zh": "电子脉冲与弦乐，前面各章的动机被机器\"存储\"后重新播放。",
    "en": "Electronic pulses and strings; earlier motifs are “stored” by the machine and played back."
   },
   "who": "John von Neumann",
   "short": "von Neumann",
   "years": {
    "zh": "高等研究院 1933–1957",
    "en": "IAS 1933–1957"
   },
   "lemmaLabel": {
    "zh": "引理 7",
    "en": "Lemma 7"
   },
   "lemma": {
    "zh": "思想可以被造成机器",
    "en": "Thought can be built into a machine"
   },
   "story": {
    "zh": "他把程序和数据放进同一块存储器。1938 年，他想留图灵在普林斯顿做助手，图灵回了英国。",
    "en": "He put instructions and data in the same memory. In 1938 he offered Turing a job at Princeton. Turing went back to England."
   },
   "link": {
    "level": "indirect",
    "zh": "间接相关",
    "en": "Indirect link"
   },
   "facts": [
    {
     "label": {
      "zh": "背景",
      "en": "Background"
     },
     "text": {
      "zh": "匈牙利裔美国数学家，奠定了量子力学的数学基础，创立博弈论，设计了现代计算机的基本结构。",
      "en": "Hungarian-American mathematician who laid the mathematical foundations of quantum mechanics, founded game theory and designed the basic architecture of the modern computer."
     }
    },
    {
     "label": {
      "zh": "Princeton",
      "en": "Princeton"
     },
     "text": {
      "zh": "1930 年来到 Princeton，1933 年成为高等研究院首批教授之一，在那里主持建造了 IAS 计算机。",
      "en": "Came to Princeton in 1930 and in 1933 became one of the first professors of the Institute, where he led the building of the IAS computer."
     }
    },
    {
     "label": {
      "zh": "黎曼猜想",
      "en": "Riemann hypothesis"
     },
     "text": {
      "zh": "他的算子理论是\"零点也许是某个量子系统的能级\"这一思路所用的数学语言。他的博弈论，也是 Nash 后来工作的起点。",
      "en": "His operator theory is the mathematical language of the idea that the zeros may be the energy levels of a quantum system. His game theory was also the starting point for Nash."
     }
    }
   ],
   "bell": "materials/bell-08-VII-vonNeumann.mp3",
   "figures": [
    {
     "symbol": "von-neumann",
     "caption": {
      "zh": "指令与数据共用内存",
      "en": "Instructions and data in shared memory"
     }
    }
   ]
  },
  {
   "id": "morrison",
   "kind": "zero",
   "t": 48.005151,
   "num": {
    "zh": "VIII",
    "en": "VIII"
   },
   "coord": {
    "zh": "ρ₉ = ½ + 48.005150… i",
    "en": "ρ₉ = ½ + 48.005150… i"
   },
   "title": {
    "zh": "Jazz",
    "en": "Jazz"
   },
   "music": {
    "zh": "女声歌曲，蓝调和声。专辑里第一次出现歌词。",
    "en": "A song for female voice, blues harmony. The first lyrics on the album."
   },
   "who": "Toni Morrison",
   "short": "Morrison",
   "years": {
    "zh": "Princeton 1989–2006",
    "en": "Princeton 1989–2006"
   },
   "lemmaLabel": {
    "zh": "引理 8",
    "en": "Lemma 8"
   },
   "lemma": {
    "zh": "语言是生命的尺度",
    "en": "Language is the measure of a life"
   },
   "story": {
    "zh": "<em>“We die. That may be the meaning of life. But we do language. That may be the measure of our lives.”</em> 1993 年诺贝尔演讲。",
    "en": "<em>“We die. That may be the meaning of life. But we do language. That may be the measure of our lives.”</em> Nobel lecture, 1993."
   },
   "link": {
    "level": "none",
    "zh": "无直接关系",
    "en": "No direct link"
   },
   "facts": [
    {
     "label": {
      "zh": "背景",
      "en": "Background"
     },
     "text": {
      "zh": "小说家，代表作《宠儿》；1993 年成为第一位获得诺贝尔文学奖的非裔美国女性。",
      "en": "Novelist, author of <em>Beloved</em>; in 1993 the first African American woman to win the Nobel Prize in Literature."
     }
    },
    {
     "label": {
      "zh": "Princeton",
      "en": "Princeton"
     },
     "text": {
      "zh": "1989–2006 年在 Princeton 任教，创办了跨学科艺术项目 Princeton Atelier；2017 年校园里一栋楼以她命名。",
      "en": "Taught at Princeton from 1989 to 2006 and founded the Princeton Atelier, an interdisciplinary arts program; a campus building has carried her name since 2017."
     }
    },
    {
     "label": {
      "zh": "黎曼猜想",
      "en": "Riemann hypothesis"
     },
     "text": {
      "zh": "她的作品与黎曼猜想没有直接关系。本曲借她写语言如何留存。到了终章，一位毕业生也将从前人留下的一句话重新问起。",
      "en": "Her work has no direct connection to the hypothesis. This chapter asks how words outlive their speakers. In the finale, a graduate picks up a question left on the page long ago."
     }
    }
   ],
   "lyrics": {
    "label": {
     "zh": "歌词 · 女中音",
     "en": "Lyrics · alto"
    },
    "html": {
     "zh": "<section class=\"st\"><div class=\"sl\">主歌 1</div><p class=\"en\">Mama kept her stories in a cedar box of words,<br/>Sang them over dishwater, sang them to the birds.<br/>Every name she gave me was a lamp against the dark,<br/>Said, baby, if they will not hear you, go and leave a mark.</p><p class=\"zh\">妈妈把故事收在一只雪松木的词语盒子里，洗碗时唱，对着鸟儿唱。她给我的每一个名字，都是黑暗里的一盏灯。她说，宝贝，如果他们不听你说，就去留下一道痕迹。</p></section><section class=\"st\"><div class=\"sl\">副歌</div><p class=\"en\">We die, that's the one thing certain,<br/>But we make words, and the words go on.<br/>Line by line is how they'll measure,<br/>Line by line, long after we're gone.</p><p class=\"zh\">我们会死，这是唯一确定的事；但我们创造词语，词语会一直留下去。一行一行，他们这样衡量我们；一行一行，在我们走后很久。</p></section><section class=\"st\"><div class=\"sl\">主歌 2</div><p class=\"en\">I taught them in a lecture hall, I wrote them in the night,<br/>Long sentences that wander, short ones like a light.<br/>Now a machine is reading every page we ever made,<br/>Learning how to wonder from the questions that we prayed.</p><p class=\"zh\">我在讲堂里教它们，在深夜里写下它们，长句子会游荡，短句子像一道光。如今一台机器在读我们写下的每一页，从我们祈祷过的问题里，学会了好奇。</p></section><section class=\"st\"><div class=\"sl\">副歌</div><p class=\"en\">We die, that's the one thing certain,<br/>But we make words, and the words go on.<br/>Line by line is how they'll measure,<br/>Line by line, long after we're gone.</p><p class=\"zh\">我们会死，这是唯一确定的事；但我们创造词语，词语会一直留下去。一行一行，他们这样衡量我们；一行一行，在我们走后很久。</p></section><section class=\"st\"><div class=\"sl\">桥段 · 放慢，近乎念白</div><p class=\"en\">Somebody asked a question a hundred and sixty years ago,<br/>Nobody lived to hear the answer, but the question learned to grow.<br/>Write it down, write it down,<br/>Somebody's gonna know.</p><p class=\"zh\">一百六十多年前，有人问了一个问题；没有人活着听到答案，但问题自己长大了。写下来，写下来，总会有人知道。</p></section><section class=\"st\"><div class=\"sl\">终副歌 · 萨克斯与人声同行</div><p class=\"en\">We die, that's the one thing certain,<br/>But we make words, and the words go on.<br/>Line by line is how they'll measure,<br/>Line by line, long after we're gone.</p><p class=\"zh\">我们会死，这是唯一确定的事；但我们创造词语，词语会一直留下去。一行一行，他们这样衡量我们；一行一行，在我们走后很久。</p></section><p class=\"lnote\">原创歌词，没有引用她的原文；副歌化用了她 1993 年诺贝尔演讲的意思。</p>",
     "en": "<section class=\"st\"><div class=\"sl\">Verse 1</div><p class=\"en\">Mama kept her stories in a cedar box of words,<br/>Sang them over dishwater, sang them to the birds.<br/>Every name she gave me was a lamp against the dark,<br/>Said, baby, if they will not hear you, go and leave a mark.</p></section><section class=\"st\"><div class=\"sl\">Chorus</div><p class=\"en\">We die, that's the one thing certain,<br/>But we make words, and the words go on.<br/>Line by line is how they'll measure,<br/>Line by line, long after we're gone.</p></section><section class=\"st\"><div class=\"sl\">Verse 2</div><p class=\"en\">I taught them in a lecture hall, I wrote them in the night,<br/>Long sentences that wander, short ones like a light.<br/>Now a machine is reading every page we ever made,<br/>Learning how to wonder from the questions that we prayed.</p></section><section class=\"st\"><div class=\"sl\">Chorus</div><p class=\"en\">We die, that's the one thing certain,<br/>But we make words, and the words go on.<br/>Line by line is how they'll measure,<br/>Line by line, long after we're gone.</p></section><section class=\"st\"><div class=\"sl\">Saxophone, then piano</div><p class=\"en\"><span class=\"resp\">(the chorus melody, repeated by each instrument alone)</span></p></section><section class=\"st\"><div class=\"sl\">Bridge · slower, almost spoken</div><p class=\"en\">Somebody asked a question a hundred and sixty years ago,<br/>Nobody lived to hear the answer, but the question learned to grow.<br/>Write it down, write it down,<br/>Somebody's gonna know.</p></section><section class=\"st\"><div class=\"sl\">Final chorus · voice, saxophone and piano together</div><p class=\"en\">We die, that's the one thing certain,<br/>But we make words, and the words go on.<br/>Line by line is how they'll measure,<br/>Line by line, long after we're gone.</p></section><p class=\"lnote\">Original lyrics, with no quotation from her writing; the chorus paraphrases her 1993 Nobel lecture.</p>"
    }
   },
   "bell": "materials/bell-09-VIII-Morrison.mp3",
   "illustration": {
    "src": "illustrations/morrison-bird-in-hand.jpg",
    "alt": {
     "zh": "一只小鸟栖在年轻人摊开的手掌上，老妇人在窗边静静聆听。",
     "en": "A small bird rests in a young person’s open palm as an elderly woman listens by a window."
    },
    "caption": {
     "zh": "诺贝尔演讲 · 掌中之鸟",
     "en": "Nobel lecture · The bird in their hands"
    }
   }
  },
  {
   "id": "theorem",
   "kind": "theorem",
   "t": 49.773832,
   "num": {
    "zh": "定理",
    "en": "Theorem"
   },
   "coord": {
    "zh": "ρ₁₀ = ½ + 49.773832… i",
    "en": "ρ₁₀ = ½ + 49.773832… i"
   },
   "title": {
    "zh": "证毕",
    "en": "Q.E.D."
   },
   "music": {
    "zh": "电子音先奏出黎曼的主题，弦乐从中接过旋律。待众声渐息，最后一个音留给 Mercer 街的小提琴。",
    "en": "Electronics state Riemann’s theme and the strings take it up. As the other voices fall away, the violin from Mercer Street has the last note."
   },
   "who": {
    "zh": "一位普林斯顿毕业生与 Claude",
    "en": "A Princeton graduate and Claude"
   },
   "short": "2026",
   "years": {
    "zh": "2026 · 虚构终章",
    "en": "2026 · Fictional finale"
   },
   "lemmaLabel": null,
   "lemma": {
    "zh": "所有非平凡零点都在临界线上。",
    "en": "Every nontrivial zero lies on the critical line."
   },
   "story": {
    "zh": "毕业多年，一位普林斯顿校友又翻开了黎曼的论文。读到卡住的地方，便把那一页交给 Claude。Claude 补上一行推导。毕业生圈出其中一个条件，换了一种证法，交还给 Claude 再往下推。最后一页上，已经很难分清哪一行的念头最早来自谁。黎曼当年留下的那句话，终于有了下文。",
    "en": "Years after leaving Princeton, a graduate opens Riemann’s paper again. At a stubborn passage, the graduate passes the page to Claude. Claude adds a line of reasoning. The graduate circles an assumption, tries a different argument, and passes it back to Claude to carry further. By the last page it is hard to say where any one idea began. The sentence Riemann left unfinished finally has its ending."
   },
   "lyrics": {
    "label": {
     "zh": "歌词 · 念白",
     "en": "Spoken"
    },
    "html": {
     "zh": "<section class=\"st\"><div class=\"sl\">结尾 · 德语</div><p class=\"en\">Bewiesen.</p><p class=\"zh\">已证明。</p></section><p class=\"lnote\">和序曲的那句德语首尾呼应。</p>",
     "en": "<section class=\"st\"><div class=\"sl\">Ending · German</div><p class=\"en\">Bewiesen.</p><p class=\"zh\">Proven.</p></section><p class=\"lnote\">An echo of the German line in the prelude.</p>"
    }
   },
   "player": {
    "src": "prime-sound.mp3",
    "text": {
     "zh": {
      "title": "素数的声音",
      "body": "黎曼的显式公式说，每个零点对应一个波，波叠加起来，会在素数的位置出现尖峰。下面这段声音就是把真实的零点一个个叠加：零点少时只是模糊的起伏，多到一万个时，2、3、5、7、11……逐一敲响。"
     },
     "en": {
      "title": "The sound of the primes",
      "body": "Riemann’s explicit formula says each zero contributes a wave, and the waves add up to spikes at the primes. This recording adds real zeros together: with few zeros there are only blurred swells; with ten thousand, 2, 3, 5, 7, 11… ring out one by one."
     }
    },
    "chapters": [
     {
      "at": 0.0,
      "label": {
       "zh": "八个零点的和弦",
       "en": "chord of eight zeros"
      }
     },
     {
      "at": 18.8,
      "label": {
       "zh": "8 个零点",
       "en": "8 zeros"
      }
     },
     {
      "at": 32.7,
      "label": {
       "zh": "100 个",
       "en": "100"
      }
     },
     {
      "at": 46.6,
      "label": {
       "zh": "1,000 个",
       "en": "1,000"
      }
     },
     {
      "at": 60.5,
      "label": {
       "zh": "10,142 个",
       "en": "10,142"
      }
     }
    ]
   },
   "bell": "materials/bell-10-Finale-2026.mp3",
   "audio": "tracks/theorem.mp3",
   "figures": [
    {
     "symbol": "proof",
     "caption": {
      "zh": "同一页上的两种笔迹",
      "en": "Two hands on one proof"
     }
    }
   ],
   "facts": [
    {
     "label": {
      "zh": "另一位校友",
      "en": "Another Princeton graduate"
     },
     "text": {
      "zh": "Dario Amodei 于 2011 年在普林斯顿获得物理学博士学位，后来与同事共同创办了开发 Claude 的 Anthropic。<a href=\"https://www.princeton.edu/news/2023/09/12/time-magazines-time100-artificial-intelligence-list-honors-six-princetonians\">普林斯顿大学校史资料</a>",
      "en": "Dario Amodei, a co-founder of Anthropic, the company behind Claude, earned his physics Ph.D. at Princeton in 2011. <a href=\"https://www.princeton.edu/news/2023/09/12/time-magazines-time100-artificial-intelligence-list-honors-six-princetonians\">Princeton profile</a>"
     }
    },
    {
     "label": {
      "zh": "创作设定",
      "en": "About the finale"
     },
     "text": {
      "zh": "毕业生与 Claude 合作完成证明，是本曲虚构的情节。现实中的黎曼猜想仍待证明。<a href=\"https://www.claymath.org/millennium/riemann-hypothesis/\">克雷数学研究所</a>",
      "en": "The joint proof belongs to the fictional finale. The Riemann hypothesis remains open. <a href=\"https://www.claymath.org/millennium/riemann-hypothesis/\">Clay Mathematics Institute</a>"
     }
    }
   ]
  },
  {
   "id": "weil",
   "kind": "hidden",
   "num": {
    "zh": "隐藏",
    "en": "Hidden"
   },
   "coord": {
    "zh": "有限域 · 已被证明的版本",
    "en": "Finite fields · the proved version"
   },
   "title": {
    "zh": "有限域",
    "en": "Finite Fields"
   },
   "music": {
    "zh": "八音盒与钢片琴，A 大调，纯律。",
    "en": "Music box and celesta, A major, just intonation."
   },
   "who": "André Weil",
   "short": "Weil",
   "years": {
    "zh": "高等研究院 1958–1976",
    "en": "IAS 1958–1976"
   },
   "lemmaLabel": {
    "zh": "定理",
    "en": "Theorem"
   },
   "lemma": {
    "zh": "在有限的世界里，它早已成立",
    "en": "In a finite world, it is already true"
   },
   "story": {
    "zh": "终曲之后，黎曼主题转入 A 大调，只用 7 个纯律音，从头到尾完整奏完，没有任何悬念。这是黎曼猜想家族里第一个被证明的成员。",
    "en": "After the finale, the Riemann theme moves to A major and, using only seven just-intonation notes, plays all the way through with no suspense at all. This was the first member of the Riemann hypothesis family to be proved."
   },
   "link": {
    "level": "direct",
    "zh": "已证明的版本",
    "en": "The proved version"
   },
   "facts": [
    {
     "label": {
      "zh": "背景",
      "en": "Background"
     },
     "text": {
      "zh": "法国数学家（1906–1998），Bourbaki 学派的创始人之一。1940 年他因拒服兵役被关在鲁昂的监狱里，在给妹妹、哲学家 Simone Weil 的信中，用“罗塞塔石碑”比喻数论、函数域、黎曼面三种数学语言之间的对应。",
      "en": "French mathematician (1906–1998), a founder of the Bourbaki group. In 1940, jailed in Rouen for refusing military service, he wrote to his sister, the philosopher Simone Weil, describing a “Rosetta stone” linking three mathematical languages: number theory, function fields and Riemann surfaces."
     }
    },
    {
     "label": {
      "zh": "Princeton",
      "en": "Princeton"
     },
     "text": {
      "zh": "1958–1976 年任高等研究院教授，1998 年在 Princeton 去世。1967 年 Langlands 那封开启 Langlands 纲领的信，就是写给他的。",
      "en": "Professor at the Institute from 1958 to 1976; he died in Princeton in 1998. Langlands’s 1967 letter that began the Langlands program was addressed to him."
     }
    },
    {
     "label": {
      "zh": "黎曼猜想",
      "en": "Riemann hypothesis"
     },
     "text": {
      "zh": "他证明了有限域上曲线的黎曼猜想（1940 年宣布，1948 年完整发表），并提出了更一般的 Weil 猜想；1974 年 Deligne 证明了全部。",
      "en": "He proved the Riemann hypothesis for curves over finite fields (announced in 1940, published in full in 1948) and posed the more general Weil conjectures, which Deligne proved in 1974."
     }
    }
   ],
   "player": {
    "src": "materials/hidden-finite-field-theme.mp3",
    "text": {
     "zh": {
      "title": "主题小样",
      "body": "八音盒，A 大调，纯律。"
     },
     "en": {
      "title": "Theme demo",
      "body": "Music box, A major, just intonation."
     }
    }
   },
   "audio": "tracks/weil.mp3",
   "figures": [
    {
     "symbol": "weil",
     "caption": {
      "zh": "半径为 √q 的圆 · 弗罗贝尼乌斯特征值",
      "en": "Frobenius eigenvalues on the circle of radius √q"
     }
    }
   ]
  }
 ],
 "hiddenEyebrow": {
  "zh": "隐藏曲目 · 不在这条线上",
  "en": "Hidden track · not on this line"
 },
 "footer": {
  "zh": {
   "last": "此后的每一个零点，都在这条线上。",
   "thanks": "致谢：Riemann、Einstein、Gödel、Fitzgerald、Nash、Robeson、Montgomery、Dyson、Turing、von Neumann、Morrison、Weil。他们中的大多数，没能听到这个结尾。",
   "note": "零点数值由 Riemann–Siegel 公式计算，前 300 个用 mpmath 校正；Z(t) 曲线按真实取值绘制。卡片按零点先后排列，挂在曲线穿过之后的那一侧，Riemann 居中放在起点；卡片较长的地方，那一段线被拉长以留出位置，刻度 t 标出了真实高度。素数的声音用了高度 10,000 以下的全部 10,142 个零点，最后一段数到 100；每个素数的响度相同，素数的幂 pᵏ 按 1/k 变弱。",
   "coverNote": "封面：中间的竖线是临界线，从上到下是高度 t = 13 到 100。把 |Z(t)| 当作宽度、沿线左右镜像，Z 为负的一段涂黑，为正的一段留出橙色，所以每道黑条纹是两个相邻零点之间的一个负瓣，黑橙在中线上交接的每一点都是一个零点。条纹的长短是 Z 在那一段摆得多大，粗细是两个零点隔得多远；左右对称来自函数方程，条纹不规则却不粘连，是因为零点互相排斥。橙与黑是 Princeton 的颜色，老虎是它的吉祥物；条纹两端略微上扬，宽度是真实的 |Z(t)|。"
  },
  "en": {
   "last": "Every zero after this one lies on the line.",
   "thanks": "With thanks to Riemann, Einstein, Gödel, Fitzgerald, Nash, Robeson, Montgomery, Dyson, Turing, von Neumann, Morrison and Weil. Most of them did not live to hear the ending.",
   "note": "Zeros computed with the Riemann–Siegel formula, the first 300 refined with mpmath; Z(t) is drawn from its true values. Cards follow the zeros and hang on the side the curve enters after each crossing; Riemann’s card sits centered at the start. Where a card is long, that stretch of the line is lengthened to make room, and the t scale marks the true height. The sound of the primes uses all 10,142 zeros below height 10,000 and counts up to 100; every prime rings equally loud, and prime powers pᵏ at 1/k.",
   "coverNote": "The cover: the vertical line is the critical line, running from height t = 13 at the top to t = 100 at the bottom. |Z(t)| is drawn as a width mirrored on both sides; where Z is negative it is filled black, where positive it is left orange. So each black stripe is one negative lobe between two neighbouring zeros, and every point where black meets orange on the line is a zero. A stripe’s length is how far Z swings there, its thickness how far apart the two zeros are. The mirror symmetry comes from the functional equation; the stripes are irregular but never merge because the zeros repel. Orange and black are Princeton’s colours, the tiger its mascot; the stripe tips are lifted slightly, and the widths are the true |Z(t)|."
  }
 }
};
