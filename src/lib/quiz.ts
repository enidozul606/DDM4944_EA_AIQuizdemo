export type SoulId = (typeof SOULS)[number];
export type Lang = "en" | "zh";

export type IconName =
  | "flower"
  | "zap"
  | "moon"
  | "compass"
  | "leaf"
  | "swords"
  | "cpu"
  | "sparkles"
  | "cloud-rain"
  | "building"
  | "door"
  | "eye"
  | "flame"
  | "users"
  | "dices"
  | "book"
  | "train"
  | "trophy"
  | "footprints"
  | "palette"
  | "feather"
  | "gauge"
  | "grid"
  | "shuffle"
  | "smile"
  | "crosshair"
  | "heart"
  | "waves";

type Copy = { en: string; zh: string };

export type Option = {
  id: string;
  label: Copy;
  hint: Copy;
  icon: IconName;
  scores: Record<SoulId, number>;
};

export type Question = {
  id: string;
  prompt: Copy;
  options: Option[];
};

export type Track = {
  title: Copy;
  artist: string;
  time: string;
};

export type Answers = Record<string, string>;

export type QuestionEdit = {
  id: string;
  prompt: Copy;
  options: { id: string; label: Copy; hint: Copy; soul: SoulId }[];
};

export const SOULS = ["electric", "fiery", "calm", "chaos"] as const;
const z: Record<SoulId, number> = {
	electric: 0,
	fiery: 0,
	calm: 0,
	chaos: 0
};
function score(partial: Partial<Record<SoulId, number>>): Record<SoulId, number> {
	return {
		...z,
		...partial
	};
}
export const QUESTIONS: Question[] = [
  {
    id: "mood",
    prompt: { en: "How are you feeling right now?", zh: "你現在的心情狀態是？" },
    options: [
      {
        id: "calm",
        label: { en: "Calm & Chill", zh: "平靜放鬆" },
        hint: { en: "Just taking it easy and going with the flow.", zh: "心情平靜自在，只想好好放鬆一下。" },
        icon: "flower",
        scores: score({ calm: 2 }),
      },
      {
        id: "fired",
        label: { en: "Hyped & Ready", zh: "熱血滿格" },
        hint: { en: "Full of energy and ready to take on anything.", zh: "充滿衝勁與能量，隨時準備好出發。" },
        icon: "zap",
        scores: score({ fiery: 2 }),
      },
      {
        id: "blue",
        label: { en: "Deep in Thought", zh: "深夜思緒" },
        hint: { en: "A little moody, reflective, and lost in your own world.", zh: "帶點感性與內省，沉浸在自己的思緒裡。" },
        icon: "moon",
        scores: score({ calm: 1, electric: 1 }),
      },
      {
        id: "curious",
        label: { en: "Curious & Spontaneous", zh: "好奇想探索" },
        hint: { en: "Restless in a good way—looking for something new.", zh: "對新鮮事充滿好奇，想發掘意想不到的驚喜。" },
        icon: "compass",
        scores: score({ chaos: 2 }),
      },
    ],
  },
  {
    id: "genre",
    prompt: { en: "Which ACG genre do you click on first?", zh: "打開動漫或遊戲清單，你會先點開哪一類？" },
    options: [
      {
        id: "slice",
        label: { en: "Slice of Life", zh: "日常治癒系" },
        hint: { en: "Warm, comforting stories about everyday moments.", zh: "溫暖療癒的日常故事，細膩又讓人安心。" },
        icon: "leaf",
        scores: score({ calm: 2 }),
      },
      {
        id: "battle",
        label: { en: "Shonen & Action", zh: "熱血戰鬥系" },
        hint: { en: "High-stakes battles where everything is on the line.", zh: "賭上一切的高燃對決，每一秒都讓人沸騰。" },
        icon: "swords",
        scores: score({ fiery: 2 }),
      },
      {
        id: "scifi",
        label: { en: "Sci-Fi & Mecha", zh: "科幻機甲系" },
        hint: { en: "Futuristic cities, sleek tech, and grand world-building.", zh: "未來都市、精密機體與龐大的世界觀設定。" },
        icon: "cpu",
        scores: score({ electric: 2 }),
      },
      {
        id: "weird",
        label: { en: "Isekai & Offbeat Comedy", zh: "異世界與腦洞喜劇" },
        hint: { en: "Mind-bending mysteries and plots that refuse to play by the rules.", zh: "充滿反轉的懸疑推理，或不按牌理出牌的爆笑神展開。" },
        icon: "sparkles",
        scores: score({ chaos: 2 }),
      },
    ],
  },
  {
    id: "sound",
    prompt: { en: "What kind of BGM hits you the hardest?", zh: "哪一種配樂最能瞬間擊中你？" },
    options: [
      {
        id: "hold",
        label: { en: "Soft & Atmospheric", zh: "溫柔氛圍感" },
        hint: { en: "Gentle piano, rain sounds, and space to breathe.", zh: "輕柔的鋼琴聲、雨聲與恰到好處的留白。" },
        icon: "waves",
        scores: score({ calm: 2 }),
      },
      {
        id: "push",
        label: { en: "Epic & Anthemic", zh: "高燃主題曲" },
        hint: { en: "Soaring orchestra and electric guitars that give you chills.", zh: "震撼的管弦樂與電結他，一響起就令人起雞皮疙瘩。" },
        icon: "flame",
        scores: score({ fiery: 2 }),
      },
      {
        id: "grid",
        label: { en: "Sleek & Synth-Driven", zh: "電子節拍感" },
        hint: { en: "Hypnotic synth pulses and clean futuristic beats.", zh: "俐落的合成器脈衝與充滿未來感的精準節奏。" },
        icon: "grid",
        scores: score({ electric: 2 }),
      },
      {
        id: "break",
        label: { en: "Wild & Unpredictable", zh: "反轉混搭風" },
        hint: { en: "Glitchy drops, playful samples, and unexpected genre switches.", zh: "帶有故障音效、趣味取樣，甚至突然切換曲風的驚喜編曲。" },
        icon: "shuffle",
        scores: score({ chaos: 2 }),
      },
    ],
  },
  {
    id: "scene",
    prompt: { en: "Pick an opening scene to step into:", zh: "如果可以走進一個開場畫面，你會選哪一幕？" },
    options: [
      {
        id: "rain",
        label: { en: "Rain on a window, warm lamp on", zh: "窗外下著雨，房裡留著一盞暖燈" },
        hint: { en: "No rush, no pressure—just a quiet night to yourself.", zh: "不用趕時間也沒有壓力，只屬於自己的靜謐夜晚。" },
        icon: "cloud-rain",
        scores: score({ calm: 2 }),
      },
      {
        id: "duel",
        label: { en: "Two rivals, final countdown", zh: "宿命對決前的最後倒數" },
        hint: { en: "Heart pounding right before someone makes the first move.", zh: "在誰先出招之前的屏息瞬間，心跳加速。" },
        icon: "swords",
        scores: score({ fiery: 2 }),
      },
      {
        id: "district",
        label: { en: "A neon city lighting up block by block", zh: "霓虹都市一區接著一區亮起" },
        hint: { en: "Looking over a glowing skyline humming with digital energy.", zh: "俯瞰整座閃爍著數碼能量的不夜城天際線。" },
        icon: "building",
        scores: score({ electric: 2 }),
      },
      {
        id: "door",
        label: { en: "A mysterious door that wasn't there yesterday", zh: "街角出現一扇昨天還不存在的門" },
        hint: { en: "You already know you're going to open it.", zh: "明知未知，你還是會毫不猶豫地推開它。" },
        icon: "door",
        scores: score({ chaos: 2 }),
      },
    ],
  },
  {
    id: "role",
    prompt: { en: "What's your role in the squad?", zh: "在團隊或朋友聚會裡，你通常是哪個角色？" },
    options: [
      {
        id: "notice",
        label: { en: "The Sharp Observer", zh: "冷靜觀察者" },
        hint: { en: "Quiet, detail-oriented, and always two steps ahead.", zh: "安靜細心，總能察覺別人忽略的細節並提前佈局。" },
        icon: "eye",
        scores: score({ electric: 1, calm: 1 }),
      },
      {
        id: "front",
        label: { en: "The Frontline Vanguard", zh: "衝鋒主力" },
        hint: { en: "Even when the stakes are high, you're the first to step up.", zh: "就算面對壓力或未知，永遠第一個站出來往前衝。" },
        icon: "flame",
        scores: score({ fiery: 2 }),
      },
      {
        id: "steady",
        label: { en: "The Steady Anchor", zh: "定海神針" },
        hint: { en: "Your calm energy keeps everyone grounded and together.", zh: "只要有你在，整隊人的節奏就能穩下來。" },
        icon: "users",
        scores: score({ calm: 2 }),
      },
      {
        id: "rewrite",
        label: { en: "The Wildcard", zh: "鬼點子軍師" },
        hint: { en: "You love flipping the script when the usual plan gets boring.", zh: "覺得按部就班太無聊，隨時能想出打破常規的新玩法。" },
        icon: "dices",
        scores: score({ chaos: 2 }),
      },
    ],
  },
  {
    id: "when",
    prompt: { en: "When do you reach for your headphones?", zh: "你最常在什麼時候戴上耳機按播放？" },
    options: [
      {
        id: "task",
        label: { en: "Locked in on a project", zh: "全神貫注做事時" },
        hint: { en: "World on mute—just you, your screen, and total focus.", zh: "把外界調成靜音，進入只屬於自己與任務的專注模式。" },
        icon: "book",
        scores: score({ electric: 2 }),
      },
      {
        id: "commute",
        label: { en: "Commuting through the city", zh: "搭車或走路通勤時" },
        hint: { en: "Turning an ordinary train ride into your personal movie scene.", zh: "讓日常的車程與街景，變成專屬你的動畫片頭。" },
        icon: "train",
        scores: score({ calm: 1, electric: 1 }),
      },
      {
        id: "show",
        label: { en: "Right before a big moment", zh: "準備迎接挑戰前" },
        hint: { en: "You need a hype theme song to get into main-character mode.", zh: "需要一首高燃主題曲，幫自己切換成主角狀態。" },
        icon: "trophy",
        scores: score({ fiery: 2 }),
      },
      {
        id: "wander",
        label: { en: "Wandering with nowhere to be", zh: "沒有目的地隨意閒逛時" },
        hint: { en: "No fixed route—letting your playlist lead the way.", zh: "沒有既定路線，隨性跟著歌單的節奏在城市裡漫遊。" },
        icon: "footprints",
        scores: score({ chaos: 2 }),
      },
    ],
  },
  {
    id: "grade",
    prompt: { en: "Pick the color mood of your night:", zh: "選一種最代表你夜晚氛圍的色調：" },
    options: [
      {
        id: "ink",
        label: { en: "Moonlight, ink & warm paper", zh: "月光、墨色與暖紙白" },
        hint: { en: "Soft contrast and cozy, nostalgic textures.", zh: "柔和低對比，帶著溫暖又治癒的質感。" },
        icon: "moon",
        scores: score({ calm: 2 }),
      },
      {
        id: "crimson",
        label: { en: "Crimson, embers & flashes of gold", zh: "緋紅、餘燼與熾熱金光" },
        hint: { en: "High-energy warmth with bold, dramatic highlights.", zh: "充滿張力的暖色調與耀眼高光，熱度十足。" },
        icon: "flame",
        scores: score({ fiery: 2 }),
      },
      {
        id: "neon",
        label: { en: "Neon magenta, cyan & dark glass", zh: "霓虹洋紅、天青藍與黑玻璃" },
        hint: { en: "Sleek, electric, and sharply defined.", zh: "俐落、帶電感，充滿未來都市的冷冽美學。" },
        icon: "cpu",
        scores: score({ electric: 2 }),
      },
      {
        id: "clash",
        label: { en: "Every neon color colliding at once", zh: "所有高飽和霓虹色大膽撞色" },
        hint: { en: "Loud, unapologetic, and full of chaotic charm.", zh: "打破配色規則的視覺衝擊，越誇張越有態度。" },
        icon: "palette",
        scores: score({ chaos: 2 }),
      },
    ],
  },
  {
    id: "tempo",
    prompt: { en: "Pick a beat that matches your brain:", zh: "選一個最合你腦電波的節奏：" },
    options: [
      {
        id: "slow",
        label: { en: "Slow & unhurried", zh: "緩慢留白" },
        hint: { en: "Letting every note linger without rushing.", zh: "不急不趕，讓每一個音符自然地延續下去。" },
        icon: "feather",
        scores: score({ calm: 2 }),
      },
      {
        id: "drive",
        label: { en: "Fast & relentless", zh: "高速推進" },
        hint: { en: "A heavy kick drum that keeps pushing forward.", zh: "強勁的鼓點一路往前衝，完全停不下來。" },
        icon: "gauge",
        scores: score({ fiery: 2 }),
      },
      {
        id: "precise",
        label: { en: "Crisp & locked-in", zh: "精準卡點" },
        hint: { en: "Clean, steady rhythm with zero distractions.", zh: "每一拍都精準落在節點上，乾淨俐落。" },
        icon: "crosshair",
        scores: score({ electric: 2 }),
      },
      {
        id: "shift",
        label: { en: "Constantly shifting", zh: "隨時變奏" },
        hint: { en: "The moment you think you've guessed the beat, it switches up.", zh: "以為猜到下一秒的旋律，結果馬上迎來意想不到的轉折。" },
        icon: "shuffle",
        scores: score({ chaos: 2 }),
      },
    ],
  },
  {
    id: "ending",
    prompt: { en: "How should your favorite episode end?", zh: "你最喜歡動畫或故事怎樣收尾？" },
    options: [
      {
        id: "smile",
        label: { en: "A quiet smile under warm lights", zh: "暖燈下的會心一笑" },
        hint: { en: "A peaceful ending that reminds you ordinary days are enough.", zh: "平淡卻溫暖的結局，讓人覺得平凡的明天就很美好。" },
        icon: "smile",
        scores: score({ calm: 2 }),
      },
      {
        id: "sky",
        label: { en: "Standing tall against the horizon", zh: "主角迎風站在天際線前" },
        hint: { en: "The main theme swells louder as a new journey begins.", zh: "主題曲在最高潮響起，預告著下一段熱血冒險。" },
        icon: "trophy",
        scores: score({ fiery: 2 }),
      },
      {
        id: "sync",
        label: { en: "Everything clicking into sync", zh: "所有線索與系統完美同步" },
        hint: { en: "A clean, satisfying finale where every piece fits.", zh: "每個伏筆都精準扣合，帶來俐落又震撼的滿足感。" },
        icon: "zap",
        scores: score({ electric: 2 }),
      },
      {
        id: "credits",
        label: { en: "A hilarious twist or post-credits surprise", zh: "神反轉或片尾彩蛋驚喜" },
        hint: { en: "It catches you completely off guard and makes you hit replay.", zh: "完全出乎意料的收尾，讓你忍不住笑出來再重播一次。" },
        icon: "dices",
        scores: score({ chaos: 2 }),
      },
    ],
  },
  {
    id: "line",
    prompt: { en: "Pick the title line on your playlist cover:", zh: "選一句印在你專屬歌單封面上的標語：" },
    options: [
      {
        id: "stay",
        label: { en: "Stay a little longer", zh: "再留一會兒" },
        hint: { en: "For quiet nights that don't need a plot.", zh: "獻給那些不需要劇情的靜謐夜晚。" },
        icon: "heart",
        scores: score({ calm: 2 }),
      },
      {
        id: "burn",
        label: { en: "Burn brighter", zh: "燃燒得更熾熱" },
        hint: { en: "For the split second right before you make your move.", zh: "獻給全力衝刺前的那一秒。" },
        icon: "flame",
        scores: score({ fiery: 2 }),
      },
      {
        id: "lock",
        label: { en: "Stay locked in", zh: "保持專注頻率" },
        hint: { en: "For deep focus and getting things done.", zh: "獻給全心投入、把事情做到極致的時刻。" },
        icon: "crosshair",
        scores: score({ electric: 2 }),
      },
      {
        id: "breakline",
        label: { en: "Break the pattern", zh: "打破所有套路" },
        hint: { en: "For the unexpected tracks you end up loving most.", zh: "獻給那些本來沒打算喜歡、卻一聽上癮的驚喜神曲。" },
        icon: "sparkles",
        scores: score({ chaos: 2 }),
      },
    ],
  },
];

export const SOULS_META = {
	electric: {
		name: {
			en: "Electric Focus",
			zh: "電光專注"
		},
		tag: {
			en: "Locked in. The city hums at your frequency.",
			zh: "你鎖進狀態了。這座城，在用你的頻率哼歌。"
		},
		blurb: {
			en: "You like signal more than noise: clean synths, night grids, a mind that stays on the task. Your playlist is precise, bright, and a little sleepless.",
			zh: "你要的是訊號，不是雜訊。合成器要乾淨，夜色要有格子，腦袋要留在正事上。這張歌單明亮、精準，還帶一點不想睡。"
		},
		tags: {
			en: [
				"Synthwave",
				"Night study",
				"Mecha"
			],
			zh: [
				"合成器浪潮",
				"夜間專注",
				"機甲"
			]
		},
		icon: "zap"
	},
	fiery: {
		name: {
			en: "Fiery Energy",
			zh: "烈焰動能"
		},
		tag: {
			en: "The downbeat is your cue to move.",
			zh: "重拍一落，就是你的出場訊號。"
		},
		blurb: {
			en: "You want heat in the mix — brass, guitars, a theme that makes a corridor feel like an arena. This set is built for the moment before you step in.",
			zh: "你要混音裡有熱度：銅管、結他、一段讓走廊也像競技場的主題。這張單，是為你踏出去之前的那一秒準備的。"
		},
		tags: {
			en: [
				"Orchestra",
				"Battle",
				"Rock"
			],
			zh: [
				"管弦",
				"戰鬥",
				"搖滾"
			]
		},
		icon: "flame"
	},
	calm: {
		name: {
			en: "Calm Flow",
			zh: "靜水流光"
		},
		tag: {
			en: "Soft light. Steady pulse. Nothing rushed.",
			zh: "光很柔，脈搏很穩，沒有人在催你。"
		},
		blurb: {
			en: "You keep the volume where the room can breathe. Piano, weather, small kindnesses. The playlist stays close, like a window left a little open.",
			zh: "你把音量留在房間還喘得過氣的位置。鋼琴、天氣、一點點好意。這張歌單靠得很近，像窗沒關緊。"
		},
		tags: {
			en: [
				"Ambient",
				"Slice of life",
				"Piano"
			],
			zh: [
				"氛圍",
				"日常",
				"鋼琴"
			]
		},
		icon: "waves"
	},
	chaos: {
		name: {
			en: "Chaotic Spark",
			zh: "混沌火花"
		},
		tag: {
			en: "The best track is the one you did not queue.",
			zh: "最好的那首，是你沒有排進去的。"
		},
		blurb: {
			en: "You get bored when a story behaves. Glitches, wrong turns, a joke in the bridge. This playlist keeps one hand on the skip button, on purpose.",
			zh: "故事太聽話，你就會悶。故障、走錯路、副歌裡突然開玩笑。這張歌單故意把手指放在跳過鍵上。"
		},
		tags: {
			en: [
				"Glitch",
				"Detour",
				"Comedy"
			],
			zh: [
				"故障音",
				"繞路",
				"喜劇"
			]
		},
		icon: "sparkles"
	}
};
var PLAYLISTS = {
	electric: [
		{
			title: {
				en: "Neon Circuit",
				zh: "霓虹迴路"
			},
			artist: "X11 Sound Lab",
			time: "3:24"
		},
		{
			title: {
				en: "Glass Horizon",
				zh: "玻璃地平線"
			},
			artist: "North Signal",
			time: "2:58"
		},
		{
			title: {
				en: "Quiet Voltage",
				zh: "安靜電壓"
			},
			artist: "Room 11",
			time: "4:02"
		},
		{
			title: {
				en: "Afterimage",
				zh: "殘像"
			},
			artist: "Night Index",
			time: "3:11"
		},
		{
			title: {
				en: "Grid Meridian",
				zh: "格子子午線"
			},
			artist: "X11 Sound Lab",
			time: "3:40"
		},
		{
			title: {
				en: "Signal Bloom",
				zh: "訊號開花"
			},
			artist: "Soft Circuit",
			time: "2:47"
		}
	],
	fiery: [
		{
			title: {
				en: "Crimson Overture",
				zh: "朱紅序曲"
			},
			artist: "Gate Brass",
			time: "3:33"
		},
		{
			title: {
				en: "Break the Gate",
				zh: "破門"
			},
			artist: "Heat Line",
			time: "2:51"
		},
		{
			title: {
				en: "Ember March",
				zh: "餘燼進行曲"
			},
			artist: "Last Banner",
			time: "3:18"
		},
		{
			title: {
				en: "Second Wind",
				zh: "第二口氣"
			},
			artist: "Arena Youth",
			time: "2:44"
		},
		{
			title: {
				en: "Heat Signature",
				zh: "熱源簽名"
			},
			artist: "X11 Sound Lab",
			time: "3:05"
		},
		{
			title: {
				en: "Crown of Sparks",
				zh: "火花的冠"
			},
			artist: "Red Cue",
			time: "3:27"
		}
	],
	calm: [
		{
			title: {
				en: "Paper Lantern Rain",
				zh: "紙燈籠的雨"
			},
			artist: "Window Score",
			time: "3:48"
		},
		{
			title: {
				en: "Tea Steam",
				zh: "茶霧"
			},
			artist: "Slow House",
			time: "2:36"
		},
		{
			title: {
				en: "Moonlit Commute",
				zh: "月光通勤"
			},
			artist: "Platform B",
			time: "3:22"
		},
		{
			title: {
				en: "Still Water",
				zh: "靜水"
			},
			artist: "X11 Sound Lab",
			time: "4:10"
		},
		{
			title: {
				en: "Lamp Left On",
				zh: "燈還沒關"
			},
			artist: "Small Kindness",
			time: "3:01"
		},
		{
			title: {
				en: "Open Window",
				zh: "窗留一條縫"
			},
			artist: "Night Market Piano",
			time: "2:55"
		}
	],
	chaos: [
		{
			title: {
				en: "Glitch Garden",
				zh: "故障花園"
			},
			artist: "Wrong Chorus",
			time: "2:49"
		},
		{
			title: {
				en: "Lucky Static",
				zh: "幸運雜訊"
			},
			artist: "Skip Button",
			time: "3:06"
		},
		{
			title: {
				en: "Unscripted Night",
				zh: "沒有劇本的夜"
			},
			artist: "X11 Sound Lab",
			time: "3:31"
		},
		{
			title: {
				en: "Candy Error",
				zh: "糖果錯誤"
			},
			artist: "Side Quest",
			time: "2:28"
		},
		{
			title: {
				en: "Spiral Ticket",
				zh: "螺旋車票"
			},
			artist: "Detour FM",
			time: "3:14"
		},
		{
			title: {
				en: "Do Not Queue",
				zh: "不要先排好"
			},
			artist: "Happy Accident",
			time: "2:59"
		}
	]
};
export const ui = {
	en: {
		wordmark: "X11",
		titleLead: "Music Soul",
		titleTail: "Quiz",
		line1: "Find Your Soul.",
		line2: "Share Your Sound.",
		line3: "Live the Experience.",
		start: "Start the quiz",
		edit: "Edit questions",
		editTitle: "Edit the 10 questions",
		editNote: "Saved in this browser only. Rewrite the wording, and choose which soul each answer points to.",
		save: "Save questions",
		reset: "Reset to original",
		promptEn: "English question",
		promptZh: "繁中題目",
		optionEn: "English answer",
		optionZh: "繁中答案",
		hintEn: "English note",
		hintZh: "繁中補充",
		pointsTo: "Points to",
		meta: "10 questions · about 2 minutes",
		note: "A demo for the X11 campaign. Tag @x11.hk. Tracks are original concepts, not links to Spotify or YouTube.",
		back: "Back",
		next: "Next",
		finish: "See my soul",
		resultKicker: "Your music soul",
		soulId: "Soul ID",
		playlistKicker: "Personalised ACG playlist",
		playlistNote: "Sequenced from this result. Demo titles only.",
		again: "Start over",
		copy: "Copy result",
		copied: "Copied",
		copyFail: "Copy is blocked here — select the line below.",
		langLabel: "Language",
		playSound: "Play background music",
		muteSound: "Mute background music",
		questionOf: (n: number) => `Question ${n} of 10`,
		closest: (name: string) => `Closest echo: ${name}.`,
		share: (name: string, id: string) => `My music soul is ${name} — Soul ID ${id}. X11 · @x11.hk`,
		mix: "How your answers landed",
		savePass: "Click to save your pass",
		downloadPass: "Download Pass",
		passNote: "Share to your IG Story & tag @x11.hk to redeem at X11 Hub",
		backResults: "Back to Results",
		passAlt: (name: string) => `${name} Dimension Audio Pass`
	},
	zh: {
		wordmark: "X11",
		titleLead: "音樂靈魂",
		titleTail: "測驗",
		line1: "找到你的靈魂。",
		line2: "分享你的聲音。",
		line3: "活在這場體驗。",
		start: "開始測驗",
		edit: "編輯題目",
		editTitle: "編輯這 10 題",
		editNote: "只存在這部瀏覽器。你可以改寫法，也可以改每個答案對應哪一種靈魂。",
		save: "儲存題目",
		reset: "還原原本題目",
		promptEn: "英文題目",
		promptZh: "繁中題目",
		optionEn: "英文答案",
		optionZh: "繁中答案",
		hintEn: "英文補充",
		hintZh: "繁中補充",
		pointsTo: "對應靈魂",
		meta: "共 10 題 · 大約兩分鐘",
		note: "X11 活動示範站。記得標註 @x11.hk。曲目為原創概念，並非 Spotify 或 YouTube 連結。",
		back: "返回",
		next: "下一題",
		finish: "看我的靈魂",
		resultKicker: "你的音樂靈魂",
		soulId: "靈魂編號",
		playlistKicker: "專屬 ACG 歌單",
		playlistNote: "按這次答案編成。曲目僅供示範。",
		again: "再測一次",
		copy: "複製結果",
		copied: "已複製",
		copyFail: "這裡無法直接複製，請選取下面這句。",
		langLabel: "語言",
		playSound: "播放背景音樂",
		muteSound: "關閉背景音樂",
		questionOf: (n: number) => `第 ${n} 題，共 10 題`,
		closest: (name: string) => `最靠近的另一面：${name}。`,
		share: (name: string, id: string) => `我的音樂靈魂是「${name}」—— 編號 ${id}。X11 · @x11.hk`,
		mix: "這次答案的分佈",
		savePass: "點擊儲存你的通行證",
		downloadPass: "下載通行證",
		passNote: "分享到 IG Story，並標註 @x11.hk，即可到 X11 Hub 換領。",
		backResults: "返回結果",
		passAlt: (name: string) => `${name} 次元音訊通行證`
	}
} as const;
export const QUIZ_STORAGE_KEY = "msq-quiz-v2";
export function dominantSoul(scores: Record<SoulId, number>): SoulId {
	return SOULS.reduce((best, id) => (scores[id] > scores[best] ? id : best));
}
export function toEdits(questions: Question[]): QuestionEdit[] {
	return questions.map((question) => ({
		id: question.id,
		prompt: { ...question.prompt },
		options: question.options.map((option) => ({
			id: option.id,
			label: { ...option.label },
			hint: { ...option.hint },
			soul: dominantSoul(option.scores)
		}))
	}));
}
function isSoul(value: string): value is SoulId {
	return (SOULS as readonly string[]).includes(value);
}
function applyEdits(edits: QuestionEdit[]): Question[] {
	return QUESTIONS.map((question) => {
		const edit = edits.find((item) => item && item.id === question.id);
		if (!edit || !edit.prompt || !Array.isArray(edit.options)) return question;
		return {
			...question,
			prompt: {
				en: edit.prompt.en?.trim() || question.prompt.en,
				zh: edit.prompt.zh?.trim() || question.prompt.zh
			},
			options: question.options.map((option) => {
				const next = edit.options.find((item) => item && item.id === option.id);
				if (!next?.label || !next.hint) return option;
				const soul = isSoul(next.soul) ? next.soul : dominantSoul(option.scores);
				return {
					...option,
					label: {
						en: next.label.en?.trim() || option.label.en,
						zh: next.label.zh?.trim() || option.label.zh
					},
					hint: {
						en: next.hint.en?.trim() || option.hint.en,
						zh: next.hint.zh?.trim() || option.hint.zh
					},
					scores: soul === dominantSoul(option.scores) ? option.scores : score({ [soul]: 2 })
				};
			})
		};
	});
}
export function readEdits(raw: string): Question[] | null {
	try {
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return null;
		return applyEdits(parsed);
	} catch {
		return null;
	}
}
export function tally(answers: Answers, questions: Question[] = QUESTIONS): Record<SoulId, number> {
	const totals = { ...z };
	for (const question of questions) {
		const chosen = question.options.find((option) => option.id === answers[question.id]);
		if (!chosen) continue;
		for (const soul of SOULS) totals[soul] += chosen.scores[soul];
	}
	return totals;
}
export function rankSouls(totals: Record<SoulId, number>): SoulId[] {
	return [...SOULS].sort((a, b) => totals[b] - totals[a] || SOULS.indexOf(a) - SOULS.indexOf(b));
}
export function soulCode(answers: Answers): string {
	let n = 17;
	for (const question of QUESTIONS) {
		const id = answers[question.id] ?? "";
		for (let i = 0; i < id.length; i++) n = Math.imul(n, 33) + id.charCodeAt(i) >>> 0;
	}
	return `11${String.fromCharCode(65 + n % 26)}${(n % 1e3).toString().padStart(3, "0")}`;
}
export function buildPlaylist(primary: SoulId, secondary: SoulId, gap: number): Track[] {
	const main = PLAYLISTS[primary];
	if (secondary === primary || gap > 4) return main;
	return [...main.slice(0, 4), ...PLAYLISTS[secondary].slice(0, 2)];
}
export const TOTAL_POINTS = QUESTIONS.length * 2;
