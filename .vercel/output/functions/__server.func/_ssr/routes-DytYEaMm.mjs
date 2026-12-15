import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as Copy, C as Feather, D as Dices, E as DoorOpen, F as BookOpen, I as ArrowRight, L as ArrowLeft, M as CloudRain, N as Check, O as Crosshair, P as Building2, S as Flame, T as Download, _ as Heart, a as Users, b as Footprints, c as TrainFront, d as Smile, f as Shuffle, g as Leaf, h as Moon, i as Volume2, j as Compass, k as Cpu, l as Swords, m as Palette, n as Waves, o as Trophy, p as RotateCcw, r as VolumeX, t as Zap, u as Sparkles, v as Grid3x3, w as Eye, x as Flower2, y as Gauge } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DytYEaMm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SOULS = [
	"electric",
	"fiery",
	"calm",
	"chaos"
];
var z = {
	electric: 0,
	fiery: 0,
	calm: 0,
	chaos: 0
};
function score(partial) {
	return {
		...z,
		...partial
	};
}
var QUESTIONS = [
	{
		id: "mood",
		prompt: {
			en: "How are you feeling right now?",
			zh: "你現在的心情狀態是？"
		},
		options: [
			{
				id: "calm",
				label: {
					en: "Calm & Chill",
					zh: "平靜放鬆"
				},
				hint: {
					en: "Just taking it easy and going with the flow.",
					zh: "心情平靜自在，只想好好放鬆一下。"
				},
				icon: "flower",
				scores: score({ calm: 2 })
			},
			{
				id: "fired",
				label: {
					en: "Hyped & Ready",
					zh: "熱血滿格"
				},
				hint: {
					en: "Full of energy and ready to take on anything.",
					zh: "充滿衝勁與能量，隨時準備好出發。"
				},
				icon: "zap",
				scores: score({ fiery: 2 })
			},
			{
				id: "blue",
				label: {
					en: "Deep in Thought",
					zh: "深夜思緒"
				},
				hint: {
					en: "A little moody, reflective, and lost in your own world.",
					zh: "帶點感性與內省，沉浸在自己的思緒裡。"
				},
				icon: "moon",
				scores: score({
					calm: 1,
					electric: 1
				})
			},
			{
				id: "curious",
				label: {
					en: "Curious & Spontaneous",
					zh: "好奇想探索"
				},
				hint: {
					en: "Restless in a good way—looking for something new.",
					zh: "對新鮮事充滿好奇，想發掘意想不到的驚喜。"
				},
				icon: "compass",
				scores: score({ chaos: 2 })
			}
		]
	},
	{
		id: "genre",
		prompt: {
			en: "Which ACG genre do you click on first?",
			zh: "打開動漫或遊戲清單，你會先點開哪一類？"
		},
		options: [
			{
				id: "slice",
				label: {
					en: "Slice of Life",
					zh: "日常治癒系"
				},
				hint: {
					en: "Warm, comforting stories about everyday moments.",
					zh: "溫暖療癒的日常故事，細膩又讓人安心。"
				},
				icon: "leaf",
				scores: score({ calm: 2 })
			},
			{
				id: "battle",
				label: {
					en: "Shonen & Action",
					zh: "熱血戰鬥系"
				},
				hint: {
					en: "High-stakes battles where everything is on the line.",
					zh: "賭上一切的高燃對決，每一秒都讓人沸騰。"
				},
				icon: "swords",
				scores: score({ fiery: 2 })
			},
			{
				id: "scifi",
				label: {
					en: "Sci-Fi & Mecha",
					zh: "科幻機甲系"
				},
				hint: {
					en: "Futuristic cities, sleek tech, and grand world-building.",
					zh: "未來都市、精密機體與龐大的世界觀設定。"
				},
				icon: "cpu",
				scores: score({ electric: 2 })
			},
			{
				id: "weird",
				label: {
					en: "Isekai & Offbeat Comedy",
					zh: "異世界與腦洞喜劇"
				},
				hint: {
					en: "Mind-bending mysteries and plots that refuse to play by the rules.",
					zh: "充滿反轉的懸疑推理，或不按牌理出牌的爆笑神展開。"
				},
				icon: "sparkles",
				scores: score({ chaos: 2 })
			}
		]
	},
	{
		id: "sound",
		prompt: {
			en: "What kind of BGM hits you the hardest?",
			zh: "哪一種配樂最能瞬間擊中你？"
		},
		options: [
			{
				id: "hold",
				label: {
					en: "Soft & Atmospheric",
					zh: "溫柔氛圍感"
				},
				hint: {
					en: "Gentle piano, rain sounds, and space to breathe.",
					zh: "輕柔的鋼琴聲、雨聲與恰到好處的留白。"
				},
				icon: "waves",
				scores: score({ calm: 2 })
			},
			{
				id: "push",
				label: {
					en: "Epic & Anthemic",
					zh: "高燃主題曲"
				},
				hint: {
					en: "Soaring orchestra and electric guitars that give you chills.",
					zh: "震撼的管弦樂與電結他，一響起就令人起雞皮疙瘩。"
				},
				icon: "flame",
				scores: score({ fiery: 2 })
			},
			{
				id: "grid",
				label: {
					en: "Sleek & Synth-Driven",
					zh: "電子節拍感"
				},
				hint: {
					en: "Hypnotic synth pulses and clean futuristic beats.",
					zh: "俐落的合成器脈衝與充滿未來感的精準節奏。"
				},
				icon: "grid",
				scores: score({ electric: 2 })
			},
			{
				id: "break",
				label: {
					en: "Wild & Unpredictable",
					zh: "反轉混搭風"
				},
				hint: {
					en: "Glitchy drops, playful samples, and unexpected genre switches.",
					zh: "帶有故障音效、趣味取樣，甚至突然切換曲風的驚喜編曲。"
				},
				icon: "shuffle",
				scores: score({ chaos: 2 })
			}
		]
	},
	{
		id: "scene",
		prompt: {
			en: "Pick an opening scene to step into:",
			zh: "如果可以走進一個開場畫面，你會選哪一幕？"
		},
		options: [
			{
				id: "rain",
				label: {
					en: "Rain on a window, warm lamp on",
					zh: "窗外下著雨，房裡留著一盞暖燈"
				},
				hint: {
					en: "No rush, no pressure—just a quiet night to yourself.",
					zh: "不用趕時間也沒有壓力，只屬於自己的靜謐夜晚。"
				},
				icon: "cloud-rain",
				scores: score({ calm: 2 })
			},
			{
				id: "duel",
				label: {
					en: "Two rivals, final countdown",
					zh: "宿命對決前的最後倒數"
				},
				hint: {
					en: "Heart pounding right before someone makes the first move.",
					zh: "在誰先出招之前的屏息瞬間，心跳加速。"
				},
				icon: "swords",
				scores: score({ fiery: 2 })
			},
			{
				id: "district",
				label: {
					en: "A neon city lighting up block by block",
					zh: "霓虹都市一區接著一區亮起"
				},
				hint: {
					en: "Looking over a glowing skyline humming with digital energy.",
					zh: "俯瞰整座閃爍著數碼能量的不夜城天際線。"
				},
				icon: "building",
				scores: score({ electric: 2 })
			},
			{
				id: "door",
				label: {
					en: "A mysterious door that wasn't there yesterday",
					zh: "街角出現一扇昨天還不存在的門"
				},
				hint: {
					en: "You already know you're going to open it.",
					zh: "明知未知，你還是會毫不猶豫地推開它。"
				},
				icon: "door",
				scores: score({ chaos: 2 })
			}
		]
	},
	{
		id: "role",
		prompt: {
			en: "What's your role in the squad?",
			zh: "在團隊或朋友聚會裡，你通常是哪個角色？"
		},
		options: [
			{
				id: "notice",
				label: {
					en: "The Sharp Observer",
					zh: "冷靜觀察者"
				},
				hint: {
					en: "Quiet, detail-oriented, and always two steps ahead.",
					zh: "安靜細心，總能察覺別人忽略的細節並提前佈局。"
				},
				icon: "eye",
				scores: score({
					electric: 1,
					calm: 1
				})
			},
			{
				id: "front",
				label: {
					en: "The Frontline Vanguard",
					zh: "衝鋒主力"
				},
				hint: {
					en: "Even when the stakes are high, you're the first to step up.",
					zh: "就算面對壓力或未知，永遠第一個站出來往前衝。"
				},
				icon: "flame",
				scores: score({ fiery: 2 })
			},
			{
				id: "steady",
				label: {
					en: "The Steady Anchor",
					zh: "定海神針"
				},
				hint: {
					en: "Your calm energy keeps everyone grounded and together.",
					zh: "只要有你在，整隊人的節奏就能穩下來。"
				},
				icon: "users",
				scores: score({ calm: 2 })
			},
			{
				id: "rewrite",
				label: {
					en: "The Wildcard",
					zh: "鬼點子軍師"
				},
				hint: {
					en: "You love flipping the script when the usual plan gets boring.",
					zh: "覺得按部就班太無聊，隨時能想出打破常規的新玩法。"
				},
				icon: "dices",
				scores: score({ chaos: 2 })
			}
		]
	},
	{
		id: "when",
		prompt: {
			en: "When do you reach for your headphones?",
			zh: "你最常在什麼時候戴上耳機按播放？"
		},
		options: [
			{
				id: "task",
				label: {
					en: "Locked in on a project",
					zh: "全神貫注做事時"
				},
				hint: {
					en: "World on mute—just you, your screen, and total focus.",
					zh: "把外界調成靜音，進入只屬於自己與任務的專注模式。"
				},
				icon: "book",
				scores: score({ electric: 2 })
			},
			{
				id: "commute",
				label: {
					en: "Commuting through the city",
					zh: "搭車或走路通勤時"
				},
				hint: {
					en: "Turning an ordinary train ride into your personal movie scene.",
					zh: "讓日常的車程與街景，變成專屬你的動畫片頭。"
				},
				icon: "train",
				scores: score({
					calm: 1,
					electric: 1
				})
			},
			{
				id: "show",
				label: {
					en: "Right before a big moment",
					zh: "準備迎接挑戰前"
				},
				hint: {
					en: "You need a hype theme song to get into main-character mode.",
					zh: "需要一首高燃主題曲，幫自己切換成主角狀態。"
				},
				icon: "trophy",
				scores: score({ fiery: 2 })
			},
			{
				id: "wander",
				label: {
					en: "Wandering with nowhere to be",
					zh: "沒有目的地隨意閒逛時"
				},
				hint: {
					en: "No fixed route—letting your playlist lead the way.",
					zh: "沒有既定路線，隨性跟著歌單的節奏在城市裡漫遊。"
				},
				icon: "footprints",
				scores: score({ chaos: 2 })
			}
		]
	},
	{
		id: "grade",
		prompt: {
			en: "Pick the color mood of your night:",
			zh: "選一種最代表你夜晚氛圍的色調："
		},
		options: [
			{
				id: "ink",
				label: {
					en: "Moonlight, ink & warm paper",
					zh: "月光、墨色與暖紙白"
				},
				hint: {
					en: "Soft contrast and cozy, nostalgic textures.",
					zh: "柔和低對比，帶著溫暖又治癒的質感。"
				},
				icon: "moon",
				scores: score({ calm: 2 })
			},
			{
				id: "crimson",
				label: {
					en: "Crimson, embers & flashes of gold",
					zh: "緋紅、餘燼與熾熱金光"
				},
				hint: {
					en: "High-energy warmth with bold, dramatic highlights.",
					zh: "充滿張力的暖色調與耀眼高光，熱度十足。"
				},
				icon: "flame",
				scores: score({ fiery: 2 })
			},
			{
				id: "neon",
				label: {
					en: "Neon magenta, cyan & dark glass",
					zh: "霓虹洋紅、天青藍與黑玻璃"
				},
				hint: {
					en: "Sleek, electric, and sharply defined.",
					zh: "俐落、帶電感，充滿未來都市的冷冽美學。"
				},
				icon: "cpu",
				scores: score({ electric: 2 })
			},
			{
				id: "clash",
				label: {
					en: "Every neon color colliding at once",
					zh: "所有高飽和霓虹色大膽撞色"
				},
				hint: {
					en: "Loud, unapologetic, and full of chaotic charm.",
					zh: "打破配色規則的視覺衝擊，越誇張越有態度。"
				},
				icon: "palette",
				scores: score({ chaos: 2 })
			}
		]
	},
	{
		id: "tempo",
		prompt: {
			en: "Pick a beat that matches your brain:",
			zh: "選一個最合你腦電波的節奏："
		},
		options: [
			{
				id: "slow",
				label: {
					en: "Slow & unhurried",
					zh: "緩慢留白"
				},
				hint: {
					en: "Letting every note linger without rushing.",
					zh: "不急不趕，讓每一個音符自然地延續下去。"
				},
				icon: "feather",
				scores: score({ calm: 2 })
			},
			{
				id: "drive",
				label: {
					en: "Fast & relentless",
					zh: "高速推進"
				},
				hint: {
					en: "A heavy kick drum that keeps pushing forward.",
					zh: "強勁的鼓點一路往前衝，完全停不下來。"
				},
				icon: "gauge",
				scores: score({ fiery: 2 })
			},
			{
				id: "precise",
				label: {
					en: "Crisp & locked-in",
					zh: "精準卡點"
				},
				hint: {
					en: "Clean, steady rhythm with zero distractions.",
					zh: "每一拍都精準落在節點上，乾淨俐落。"
				},
				icon: "crosshair",
				scores: score({ electric: 2 })
			},
			{
				id: "shift",
				label: {
					en: "Constantly shifting",
					zh: "隨時變奏"
				},
				hint: {
					en: "The moment you think you've guessed the beat, it switches up.",
					zh: "以為猜到下一秒的旋律，結果馬上迎來意想不到的轉折。"
				},
				icon: "shuffle",
				scores: score({ chaos: 2 })
			}
		]
	},
	{
		id: "ending",
		prompt: {
			en: "How should your favorite episode end?",
			zh: "你最喜歡動畫或故事怎樣收尾？"
		},
		options: [
			{
				id: "smile",
				label: {
					en: "A quiet smile under warm lights",
					zh: "暖燈下的會心一笑"
				},
				hint: {
					en: "A peaceful ending that reminds you ordinary days are enough.",
					zh: "平淡卻溫暖的結局，讓人覺得平凡的明天就很美好。"
				},
				icon: "smile",
				scores: score({ calm: 2 })
			},
			{
				id: "sky",
				label: {
					en: "Standing tall against the horizon",
					zh: "主角迎風站在天際線前"
				},
				hint: {
					en: "The main theme swells louder as a new journey begins.",
					zh: "主題曲在最高潮響起，預告著下一段熱血冒險。"
				},
				icon: "trophy",
				scores: score({ fiery: 2 })
			},
			{
				id: "sync",
				label: {
					en: "Everything clicking into sync",
					zh: "所有線索與系統完美同步"
				},
				hint: {
					en: "A clean, satisfying finale where every piece fits.",
					zh: "每個伏筆都精準扣合，帶來俐落又震撼的滿足感。"
				},
				icon: "zap",
				scores: score({ electric: 2 })
			},
			{
				id: "credits",
				label: {
					en: "A hilarious twist or post-credits surprise",
					zh: "神反轉或片尾彩蛋驚喜"
				},
				hint: {
					en: "It catches you completely off guard and makes you hit replay.",
					zh: "完全出乎意料的收尾，讓你忍不住笑出來再重播一次。"
				},
				icon: "dices",
				scores: score({ chaos: 2 })
			}
		]
	},
	{
		id: "line",
		prompt: {
			en: "Pick the title line on your playlist cover:",
			zh: "選一句印在你專屬歌單封面上的標語："
		},
		options: [
			{
				id: "stay",
				label: {
					en: "Stay a little longer",
					zh: "再留一會兒"
				},
				hint: {
					en: "For quiet nights that don't need a plot.",
					zh: "獻給那些不需要劇情的靜謐夜晚。"
				},
				icon: "heart",
				scores: score({ calm: 2 })
			},
			{
				id: "burn",
				label: {
					en: "Burn brighter",
					zh: "燃燒得更熾熱"
				},
				hint: {
					en: "For the split second right before you make your move.",
					zh: "獻給全力衝刺前的那一秒。"
				},
				icon: "flame",
				scores: score({ fiery: 2 })
			},
			{
				id: "lock",
				label: {
					en: "Stay locked in",
					zh: "保持專注頻率"
				},
				hint: {
					en: "For deep focus and getting things done.",
					zh: "獻給全心投入、把事情做到極致的時刻。"
				},
				icon: "crosshair",
				scores: score({ electric: 2 })
			},
			{
				id: "breakline",
				label: {
					en: "Break the pattern",
					zh: "打破所有套路"
				},
				hint: {
					en: "For the unexpected tracks you end up loving most.",
					zh: "獻給那些本來沒打算喜歡、卻一聽上癮的驚喜神曲。"
				},
				icon: "sparkles",
				scores: score({ chaos: 2 })
			}
		]
	}
];
var SOULS_META = {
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
var ui = {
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
		questionOf: (n) => `Question ${n} of 10`,
		closest: (name) => `Closest echo: ${name}.`,
		share: (name, id) => `My music soul is ${name} — Soul ID ${id}. X11 · @x11.hk`,
		mix: "How your answers landed",
		savePass: "Click to save your pass",
		downloadPass: "Download Pass",
		passNote: "Share to your IG Story & tag @x11.hk to redeem at X11 Hub",
		backResults: "Back to Results",
		passAlt: (name) => `${name} Dimension Audio Pass`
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
		questionOf: (n) => `第 ${n} 題，共 10 題`,
		closest: (name) => `最靠近的另一面：${name}。`,
		share: (name, id) => `我的音樂靈魂是「${name}」—— 編號 ${id}。X11 · @x11.hk`,
		mix: "這次答案的分佈",
		savePass: "點擊儲存你的通行證",
		downloadPass: "下載通行證",
		passNote: "分享到 IG Story，並標註 @x11.hk，即可到 X11 Hub 換領。",
		backResults: "返回結果",
		passAlt: (name) => `${name} 次元音訊通行證`
	}
};
var QUIZ_STORAGE_KEY = "msq-quiz-v2";
function dominantSoul(scores) {
	return SOULS.reduce((best, id) => scores[id] > scores[best] ? id : best);
}
function toEdits(questions) {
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
function isSoul(value) {
	return SOULS.includes(value);
}
function applyEdits(edits) {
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
function readEdits(raw) {
	try {
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return null;
		return applyEdits(parsed);
	} catch {
		return null;
	}
}
function tally(answers, questions = QUESTIONS) {
	const totals = { ...z };
	for (const question of questions) {
		const chosen = question.options.find((option) => option.id === answers[question.id]);
		if (!chosen) continue;
		for (const soul of SOULS) totals[soul] += chosen.scores[soul];
	}
	return totals;
}
function rankSouls(totals) {
	return [...SOULS].sort((a, b) => totals[b] - totals[a] || SOULS.indexOf(a) - SOULS.indexOf(b));
}
function soulCode(answers) {
	let n = 17;
	for (const question of QUESTIONS) {
		const id = answers[question.id] ?? "";
		for (let i = 0; i < id.length; i++) n = Math.imul(n, 33) + id.charCodeAt(i) >>> 0;
	}
	return `11${String.fromCharCode(65 + n % 26)}${(n % 1e3).toString().padStart(3, "0")}`;
}
function buildPlaylist(primary, secondary, gap) {
	const main = PLAYLISTS[primary];
	if (secondary === primary || gap > 4) return main;
	return [...main.slice(0, 4), ...PLAYLISTS[secondary].slice(0, 2)];
}
var TOTAL_POINTS = QUESTIONS.length * 2;
var SIXTEENTH = 60 / 96 / 4;
var STEPS = 64;
var ROOTS = [
	110,
	87.31,
	65.41,
	98
];
var PADS = [
	[
		220,
		261.63,
		329.63,
		392
	],
	[
		174.61,
		220,
		261.63,
		349.23
	],
	[
		130.81,
		164.81,
		196,
		246.94
	],
	[
		98,
		123.47,
		146.83,
		196
	]
];
var BELLS = [
	659.25,
	783.99,
	880,
	659.25,
	880,
	1046.5,
	783.99,
	659.25
];
function tone(ctx, dest, time, freq, dur, type, gain, attack, cutoff) {
	const osc = ctx.createOscillator();
	const filter = ctx.createBiquadFilter();
	const amp = ctx.createGain();
	osc.type = type;
	osc.frequency.setValueAtTime(freq, time);
	filter.type = "lowpass";
	filter.frequency.setValueAtTime(cutoff, time);
	amp.gain.setValueAtTime(1e-4, time);
	amp.gain.exponentialRampToValueAtTime(Math.max(gain, 2e-4), time + attack);
	amp.gain.exponentialRampToValueAtTime(1e-4, time + dur);
	osc.connect(filter);
	filter.connect(amp);
	amp.connect(dest);
	osc.start(time);
	osc.stop(time + dur + .03);
}
function makeNoise(ctx) {
	const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
	const data = buffer.getChannelData(0);
	for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
	return buffer;
}
function createLounge() {
	let ctx = null;
	let master = null;
	let noise = null;
	let timer = 0;
	let next = 0;
	let step = 0;
	function hat(time, open) {
		if (!ctx || !master || !noise) return;
		const src = ctx.createBufferSource();
		const filter = ctx.createBiquadFilter();
		const amp = ctx.createGain();
		src.buffer = noise;
		filter.type = "highpass";
		filter.frequency.value = open ? 5e3 : 8e3;
		const dur = open ? .09 : .028;
		amp.gain.setValueAtTime(open ? .018 : .01, time);
		amp.gain.exponentialRampToValueAtTime(1e-4, time + dur);
		src.connect(filter);
		filter.connect(amp);
		amp.connect(master);
		src.start(time);
		src.stop(time + dur + .01);
	}
	function schedule(index, time) {
		if (!ctx || !master) return;
		const bar = Math.floor(index / 16);
		const beat = index % 16;
		if (beat === 0) PADS[bar].forEach((freq, voice) => {
			tone(ctx, master, time, freq * (1 + (voice - 1.5) * .004), SIXTEENTH * 18, "triangle", .028, .28, 900);
		});
		if (beat === 0 || beat === 8) {
			const root = ROOTS[bar];
			const osc = ctx.createOscillator();
			const amp = ctx.createGain();
			osc.type = "sine";
			osc.frequency.setValueAtTime(root * 1.01, time);
			osc.frequency.exponentialRampToValueAtTime(root, time + .18);
			amp.gain.setValueAtTime(1e-4, time);
			amp.gain.exponentialRampToValueAtTime(.09, time + .03);
			amp.gain.exponentialRampToValueAtTime(1e-4, time + .42);
			osc.connect(amp);
			amp.connect(master);
			osc.start(time);
			osc.stop(time + .46);
		}
		if (beat === 0 || beat === 8) {
			const kick = ctx.createOscillator();
			const amp = ctx.createGain();
			kick.type = "sine";
			kick.frequency.setValueAtTime(150, time);
			kick.frequency.exponentialRampToValueAtTime(46, time + .09);
			amp.gain.setValueAtTime(.16, time);
			amp.gain.exponentialRampToValueAtTime(1e-4, time + .16);
			kick.connect(amp);
			amp.connect(master);
			kick.start(time);
			kick.stop(time + .18);
		}
		if (beat === 4 || beat === 12) hat(time, true);
		else if (beat % 2 === 0) hat(time, false);
		if (beat === 0 || beat === 8) tone(ctx, master, time, BELLS[bar * 2 + (beat === 8 ? 1 : 0)], .7, "sine", .04, .012, 4800);
		if (beat === 8 && (bar === 0 || bar === 2)) PADS[bar].forEach((freq) => {
			tone(ctx, master, time, freq * 2, .32, "sawtooth", .012, .015, 1800);
		});
	}
	return {
		async start() {
			const AudioCtx = window.AudioContext || window.webkitAudioContext;
			if (!AudioCtx) return;
			if (!ctx) {
				ctx = new AudioCtx();
				noise = makeNoise(ctx);
				master = ctx.createGain();
				master.gain.value = 1e-4;
				const comp = ctx.createDynamicsCompressor();
				comp.threshold.value = -20;
				comp.knee.value = 10;
				comp.ratio.value = 2;
				comp.attack.value = .01;
				comp.release.value = .18;
				master.connect(comp);
				comp.connect(ctx.destination);
			}
			if (!ctx || !master) return;
			const audio = ctx;
			const bus = master;
			if (audio.state === "suspended") await audio.resume();
			bus.gain.cancelScheduledValues(audio.currentTime);
			bus.gain.setValueAtTime(Math.max(bus.gain.value, 1e-4), audio.currentTime);
			bus.gain.linearRampToValueAtTime(.5, audio.currentTime + .45);
			if (!timer) {
				next = audio.currentTime + .06;
				timer = window.setInterval(() => {
					if (!ctx) return;
					while (next < ctx.currentTime + .14) {
						schedule(step, next);
						step = (step + 1) % STEPS;
						next += SIXTEENTH;
					}
				}, 25);
			}
		},
		stop() {
			if (timer) window.clearInterval(timer);
			timer = 0;
			if (!ctx || !master) return;
			master.gain.cancelScheduledValues(ctx.currentTime);
			master.gain.setValueAtTime(Math.max(master.gain.value, 1e-4), ctx.currentTime);
			master.gain.linearRampToValueAtTime(1e-4, ctx.currentTime + .12);
		}
	};
}
var lounge = createLounge();
var ICONS = {
	flower: Flower2,
	zap: Zap,
	moon: Moon,
	compass: Compass,
	leaf: Leaf,
	swords: Swords,
	cpu: Cpu,
	sparkles: Sparkles,
	"cloud-rain": CloudRain,
	building: Building2,
	door: DoorOpen,
	eye: Eye,
	flame: Flame,
	users: Users,
	dices: Dices,
	book: BookOpen,
	train: TrainFront,
	trophy: Trophy,
	footprints: Footprints,
	palette: Palette,
	feather: Feather,
	gauge: Gauge,
	grid: Grid3x3,
	shuffle: Shuffle,
	smile: Smile,
	crosshair: Crosshair,
	heart: Heart,
	waves: Waves
};
var PASS_SRC = {
	electric: "/passes/electric.png",
	fiery: "/passes/fiery.png",
	calm: "/passes/calm.png",
	chaos: "/passes/chaos.png"
};
var PASS_FILE = {
	electric: "X11-Electric-Focus-Pass.png",
	fiery: "X11-Fiery-Energy-Pass.png",
	calm: "X11-Calm-Flow-Pass.png",
	chaos: "X11-Chaotic-Spark-Pass.png"
};
var AURORA_VS = `
attribute vec2 a;
void main() {
  gl_Position = vec4(a, 0.0, 1.0);
}
`;
var AURORA_FS = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uA;
uniform vec3 uB;
uniform vec3 uC;

float silk(float y, float center, float width) {
  float d = y - center;
  float ww = max(width * width, 0.00001);
  float core = exp(-(d * d) / ww);
  float veil = exp(-(d * d) / (ww * 7.0));
  return core * 0.62 + veil * 0.38;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float x = uv.x;
  float t = mod(uTime, 16.0);
  float w = 6.2831853 / 16.0;
  float a = t * w;
  float b = a * 2.0;

  float y0 = 0.27 + sin(x * 6.3 - b) * 0.095 + sin(x * 2.8 - a) * 0.04;
  float y1 = 0.27 + sin(x * 6.3 - b + 2.55) * 0.09 + sin(x * 2.8 + a + 1.2) * 0.035;
  float y2 = 0.26 + sin(x * 4.6 - a + 1.0) * 0.075 + sin(x * 6.3 - b + 4.0) * 0.03;
  float y3 = 0.28 + sin(x * 6.3 - b + 0.75) * 0.08;

  float r0 = silk(uv.y, y0, 0.032);
  float r1 = silk(uv.y, y1, 0.026);
  float r2 = silk(uv.y, y2, 0.022);
  float r3 = silk(uv.y, y3, 0.014);

  vec3 col = uB * r0 * 0.9
    + uB * r1 * 0.5
    + uA * r2 * 0.75
    + (uB * 0.7 + vec3(1.0) * 0.3) * r3 * 0.65;
  col += uC * r3 * r0 * 0.15;

  float cover = r0 * 0.55 + r1 * 0.38 + r2 * 0.42 + r3 * 0.28;
  cover = cover / (1.0 + cover * 0.45);
  float mask = smoothstep(0.0, 0.05, uv.y) * smoothstep(0.55, 0.38, uv.y);
  float alpha = min(0.68, cover) * mask;
  gl_FragColor = vec4(min(col, vec3(1.0)) * alpha, alpha);
}
`;
function hexToRgb(hex) {
	const h = hex.trim().replace("#", "");
	const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
	const n = Number.parseInt(full, 16);
	if (!Number.isFinite(n) || full.length !== 6) return [
		1,
		1,
		1
	];
	return [
		(n >> 16 & 255) / 255,
		(n >> 8 & 255) / 255,
		(n & 255) / 255
	];
}
function NeonWaves() {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const canvas = ref.current;
		if (!canvas) return;
		const gl = canvas.getContext("webgl", {
			alpha: true,
			premultipliedAlpha: true,
			antialias: false,
			depth: false,
			stencil: false
		});
		if (!gl) return;
		const compile = (type, source) => {
			const shader = gl.createShader(type);
			if (!shader) return null;
			gl.shaderSource(shader, source);
			gl.compileShader(shader);
			if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
				gl.deleteShader(shader);
				return null;
			}
			return shader;
		};
		const vs = compile(gl.VERTEX_SHADER, AURORA_VS);
		const fs = compile(gl.FRAGMENT_SHADER, AURORA_FS);
		if (!vs || !fs) return;
		const program = gl.createProgram();
		if (!program) return;
		gl.attachShader(program, vs);
		gl.attachShader(program, fs);
		gl.bindAttribLocation(program, 0, "a");
		gl.linkProgram(program);
		if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
		gl.useProgram(program);
		const buffer = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
			-1,
			-1,
			3,
			-1,
			-1,
			3
		]), gl.STATIC_DRAW);
		gl.enableVertexAttribArray(0);
		gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
		const uRes = gl.getUniformLocation(program, "uRes");
		const uTime = gl.getUniformLocation(program, "uTime");
		const uA = gl.getUniformLocation(program, "uA");
		const uB = gl.getUniformLocation(program, "uB");
		const uC = gl.getUniformLocation(program, "uC");
		const styles = getComputedStyle(document.documentElement);
		const [c0, c1, c2] = [
			"--color-primary",
			"--color-accent",
			"--color-yellow"
		].map((name, i) => hexToRgb(styles.getPropertyValue(name) || [
			"#ff01fb",
			"#02a9ea",
			"#faff00"
		][i]));
		gl.uniform3f(uA, c0[0], c0[1], c0[2]);
		gl.uniform3f(uB, c1[0], c1[1], c1[2]);
		gl.uniform3f(uC, c2[0], c2[1], c2[2]);
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		let frame = 0;
		const started = performance.now();
		const paint = (now) => {
			const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
			const width = canvas.clientWidth;
			const height = canvas.clientHeight;
			const bw = Math.max(1, Math.floor(width * dpr));
			const bh = Math.max(1, Math.floor(height * dpr));
			if (canvas.width !== bw || canvas.height !== bh) {
				canvas.width = bw;
				canvas.height = bh;
			}
			gl.viewport(0, 0, canvas.width, canvas.height);
			gl.uniform2f(uRes, canvas.width, canvas.height);
			gl.uniform1f(uTime, reduce ? 4 : (now - started) / 1e3);
			gl.clearColor(0, 0, 0, 0);
			gl.clear(gl.COLOR_BUFFER_BIT);
			gl.drawArrays(gl.TRIANGLES, 0, 3);
			if (!reduce) frame = requestAnimationFrame(paint);
		};
		frame = requestAnimationFrame(paint);
		return () => {
			cancelAnimationFrame(frame);
			gl.deleteBuffer(buffer);
			gl.deleteProgram(program);
			gl.deleteShader(vs);
			gl.deleteShader(fs);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
		ref,
		className: "pointer-events-none fixed inset-0 z-0 h-full w-full",
		"aria-hidden": "true"
	});
}
function Mark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		"aria-hidden": "true",
		className,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M12 0l2.2 9.8L24 12l-9.8 2.2L12 24l-2.2-9.8L0 12l9.8-2.2L12 0z"
		})
	});
}
function SoulSeal() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 64 64",
		className: "size-16 shrink-0",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M32 4 60 32 32 60 4 32Z",
				className: "fill-primary"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M32 16 48 32 32 48 16 32Z",
				className: "fill-accent"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "32",
				cy: "32",
				r: "4",
				className: "fill-yellow"
			})
		]
	});
}
function QuizApp() {
	const [lang, setLang] = (0, import_react.useState)("en");
	const [hydrated, setHydrated] = (0, import_react.useState)(false);
	const [phase, setPhase] = (0, import_react.useState)("cover");
	const [index, setIndex] = (0, import_react.useState)(0);
	const [answers, setAnswers] = (0, import_react.useState)({});
	const [questions, setQuestions] = (0, import_react.useState)(QUESTIONS);
	const [draft, setDraft] = (0, import_react.useState)(() => toEdits(QUESTIONS));
	const [copied, setCopied] = (0, import_react.useState)("idle");
	const [barsOn, setBarsOn] = (0, import_react.useState)(false);
	const [passOpen, setPassOpen] = (0, import_react.useState)(false);
	const [sound, setSound] = (0, import_react.useState)(false);
	const soundTouched = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		try {
			const saved = localStorage.getItem("x11-lang") ?? localStorage.getItem("exp11-lang");
			if (saved === "zh" || saved === "en") setLang(saved);
			const raw = localStorage.getItem(QUIZ_STORAGE_KEY);
			if (raw) {
				const next = readEdits(raw);
				if (next) {
					setQuestions(next);
					setDraft(toEdits(next));
				}
			}
		} catch {}
		setHydrated(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!hydrated) return;
		document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
		try {
			localStorage.setItem("x11-lang", lang);
		} catch {}
	}, [lang, hydrated]);
	(0, import_react.useEffect)(() => {
		if (!passOpen) return;
		function onKey(event) {
			if (event.key === "Escape") setPassOpen(false);
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [passOpen]);
	(0, import_react.useEffect)(() => {
		if (phase !== "result") return;
		const frame = requestAnimationFrame(() => setBarsOn(true));
		return () => cancelAnimationFrame(frame);
	}, [phase]);
	const t = ui[lang];
	const question = questions[index] ?? questions[0];
	const selected = answers[question.id];
	const totals = tally(answers, questions);
	const ranked = rankSouls(totals);
	const primary = ranked[0];
	const secondary = ranked[1];
	const gap = totals[primary] - totals[secondary];
	const code = soulCode(answers);
	const playlist = buildPlaylist(primary, secondary, gap);
	const soul = SOULS_META[primary];
	const shareLine = t.share(soul.name[lang], code);
	function toggleSound() {
		soundTouched.current = true;
		setSound((on) => {
			if (on) lounge.stop();
			else lounge.start();
			return !on;
		});
	}
	function beginQuiz() {
		setIndex(0);
		setPhase("quiz");
		if (!soundTouched.current || sound) {
			setSound(true);
			lounge.start();
		}
	}
	function choose(optionId) {
		setAnswers((prev) => ({
			...prev,
			[question.id]: optionId
		}));
	}
	function forward() {
		if (!selected) return;
		if (index < questions.length - 1) {
			setIndex(index + 1);
			return;
		}
		setBarsOn(false);
		setCopied("idle");
		setPhase("result");
	}
	function back() {
		if (index === 0) {
			setPhase("cover");
			return;
		}
		setIndex(index - 1);
	}
	function restart() {
		setAnswers({});
		setIndex(0);
		setCopied("idle");
		setBarsOn(false);
		setPassOpen(false);
		setPhase("cover");
	}
	function saveQuestions() {
		const next = readEdits(JSON.stringify(draft)) ?? QUESTIONS;
		setQuestions(next);
		setDraft(toEdits(next));
		try {
			localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(toEdits(next)));
		} catch {}
		setAnswers({});
		setIndex(0);
		setPhase("cover");
	}
	function resetQuestions() {
		setQuestions(QUESTIONS);
		setDraft(toEdits(QUESTIONS));
		try {
			localStorage.removeItem(QUIZ_STORAGE_KEY);
		} catch {}
		setAnswers({});
		setIndex(0);
	}
	function patchPrompt(id, key, value) {
		setDraft((prev) => prev.map((item) => item.id === id ? {
			...item,
			prompt: {
				...item.prompt,
				[key]: value
			}
		} : item));
	}
	function patchOption(questionId, optionId, key, field, value) {
		setDraft((prev) => prev.map((item) => {
			if (item.id !== questionId) return item;
			return {
				...item,
				options: item.options.map((option) => {
					if (option.id !== optionId) return option;
					if (field === "soul") return {
						...option,
						soul: value
					};
					return {
						...option,
						[field]: {
							...option[field],
							[key]: value
						}
					};
				})
			};
		}));
	}
	async function copyResult() {
		try {
			await navigator.clipboard.writeText(shareLine);
			setCopied("ok");
		} catch {
			setCopied("fail");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-dvh overflow-x-clip",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "stage-grid" }),
			phase === "cover" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NeonWaves, {}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-10 border-b border-line bg-bg",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex w-full max-w-3xl items-center justify-between gap-3 px-5 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setPhase("cover"),
						className: "flex min-h-11 items-center gap-2 text-left",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "size-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-sm font-bold tracking-wide text-fg",
							children: t.wordmark
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": sound,
							"aria-label": sound ? t.muteSound : t.playSound,
							onClick: toggleSound,
							className: `inline-flex size-11 items-center justify-center rounded-full border ${sound ? "border-primary text-primary" : "border-line text-muted"}`,
							children: sound ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, {
								className: "size-4",
								"aria-hidden": "true"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, {
								className: "size-4",
								"aria-hidden": "true"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							role: "group",
							"aria-label": t.langLabel,
							className: "flex rounded-full border border-line p-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LangButton, {
								active: lang === "en",
								onClick: () => setLang("en"),
								children: "EN"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LangButton, {
								active: lang === "zh",
								onClick: () => setLang("zh"),
								children: "繁中"
							})]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "relative mx-auto w-full max-w-3xl px-5 pb-16 pt-8",
				children: [
					phase === "cover" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "enter cover relative z-10 flex flex-col justify-center py-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mb-4 flex items-center gap-2 text-sm font-bold tracking-widest text-accent",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "size-3" }), t.wordmark.toUpperCase()]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
									className: `max-w-xl font-display text-5xl font-bold leading-tight tracking-wide sm:text-7xl ${lang === "en" ? "uppercase" : ""}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-fg",
											children: t.titleLead
										}),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-primary",
											children: t.titleTail
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: `mt-5 max-w-xl font-display text-lg font-bold leading-snug sm:text-2xl ${lang === "en" ? "uppercase tracking-wide" : ""}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-fg",
											children: t.line1
										}),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-accent",
											children: t.line2
										}),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-yellow",
											children: t.line3
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: beginQuiz,
									className: "mt-8 inline-flex h-12 w-fit items-center gap-2 rounded-full bg-primary px-6 font-display text-base font-bold text-primary-ink",
									children: [t.start, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
										className: "size-4",
										"aria-hidden": "true"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 text-sm text-muted",
									children: t.meta
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-8 flex flex-wrap gap-2",
									children: SOULS.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
										className: "rounded-full border border-yellow px-3 py-1 text-sm text-yellow",
										children: SOULS_META[id].name[lang]
									}, id))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-10 max-w-lg text-sm text-muted",
									children: t.note
								})
							]
						})
					}) : null,
					phase === "edit" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "enter",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-3xl font-bold leading-tight sm:text-4xl",
								children: t.editTitle
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 max-w-2xl text-sm text-muted",
								children: t.editNote
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6 space-y-4",
								children: draft.map((item, qIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
									className: "border border-line p-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
											className: "px-2 font-display text-sm font-bold text-yellow",
											children: String(qIndex + 1).padStart(2, "0")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "mt-2 block text-xs font-bold text-accent",
											children: [t.promptEn, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
												value: item.prompt.en,
												onChange: (event) => patchPrompt(item.id, "en", event.target.value),
												rows: 2,
												className: "mt-1 w-full border border-line bg-bg px-3 py-2 text-base text-fg"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "mt-3 block text-xs font-bold text-accent",
											children: [t.promptZh, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
												value: item.prompt.zh,
												onChange: (event) => patchPrompt(item.id, "zh", event.target.value),
												rows: 2,
												className: "mt-1 w-full border border-line bg-bg px-3 py-2 text-base text-fg"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-4 space-y-4",
											children: item.options.map((option, oIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "border border-line p-3",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "font-display text-sm font-bold text-fg",
														children: oIndex + 1
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "mt-2 grid gap-3 sm:grid-cols-2",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
																className: "block text-xs font-bold text-accent",
																children: [t.optionEn, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	value: option.label.en,
																	onChange: (event) => patchOption(item.id, option.id, "en", "label", event.target.value),
																	className: "mt-1 h-11 w-full border border-line bg-bg px-3 text-base text-fg"
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
																className: "block text-xs font-bold text-accent",
																children: [t.optionZh, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	value: option.label.zh,
																	onChange: (event) => patchOption(item.id, option.id, "zh", "label", event.target.value),
																	className: "mt-1 h-11 w-full border border-line bg-bg px-3 text-base text-fg"
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
																className: "block text-xs font-bold text-accent",
																children: [t.hintEn, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	value: option.hint.en,
																	onChange: (event) => patchOption(item.id, option.id, "en", "hint", event.target.value),
																	className: "mt-1 h-11 w-full border border-line bg-bg px-3 text-base text-fg"
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
																className: "block text-xs font-bold text-accent",
																children: [t.hintZh, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	value: option.hint.zh,
																	onChange: (event) => patchOption(item.id, option.id, "zh", "hint", event.target.value),
																	className: "mt-1 h-11 w-full border border-line bg-bg px-3 text-base text-fg"
																})]
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "mt-3 block text-xs font-bold text-accent",
														children: [t.pointsTo, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
															value: option.soul,
															onChange: (event) => patchOption(item.id, option.id, "soul", "soul", event.target.value),
															className: "mt-1 h-11 w-full border border-line bg-bg px-3 text-base text-fg",
															children: SOULS.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																value: id,
																children: SOULS_META[id].name[lang]
															}, id))
														})]
													})
												]
											}, option.id))
										})
									]
								}, item.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 flex flex-wrap gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: saveQuestions,
										className: "inline-flex h-12 items-center rounded-full bg-primary px-5 font-display text-base font-bold text-primary-ink",
										children: t.save
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: resetQuestions,
										className: "inline-flex h-12 items-center rounded-full border border-line px-5 font-display text-base font-bold text-fg",
										children: t.reset
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setPhase("cover"),
										className: "inline-flex h-12 items-center px-2 text-sm text-muted",
										children: t.back
									})
								]
							})
						]
					}) : null,
					phase === "quiz" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "enter",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-2 flex items-baseline justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-bold tracking-wide text-accent",
										children: t.questionOf(index + 1)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm tabular-nums text-muted",
										children: [index + 1, "/10"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-1.5 overflow-hidden rounded-full bg-line",
									role: "progressbar",
									"aria-valuemin": 0,
									"aria-valuemax": 10,
									"aria-valuenow": index + 1,
									"aria-label": t.questionOf(index + 1),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "meter h-full rounded-full bg-yellow",
										style: { width: `${(index + (selected ? 1 : .35)) / 10 * 100}%` }
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								tabIndex: -1,
								className: "font-display text-3xl font-bold leading-tight sm:text-4xl",
								children: question.prompt[lang]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2",
								children: question.options.map((option) => {
									const Icon = ICONS[option.icon];
									const on = selected === option.id;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"aria-pressed": on,
										onClick: () => choose(option.id),
										className: `flex min-h-16 items-start gap-3 rounded-card border bg-surface p-4 text-left ${on ? "pick border-primary bg-surface-2" : "border-line"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full border ${on ? "border-primary text-primary" : "border-line text-accent"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
												className: "size-5",
												"aria-hidden": "true"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-start justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-display text-base font-bold leading-snug",
													children: option.label[lang]
												}), on ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
													className: "size-4 shrink-0 text-primary",
													"aria-hidden": "true"
												}) : null]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-1 block text-sm text-muted",
												children: option.hint[lang]
											})]
										})]
									}, option.id);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: back,
									className: "inline-flex h-12 items-center gap-2 px-1 text-sm text-muted",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
										className: "size-4",
										"aria-hidden": "true"
									}), t.back]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: !selected,
									onClick: forward,
									className: "inline-flex h-12 min-w-36 items-center justify-center gap-2 rounded-full bg-primary px-6 font-display text-base font-bold text-primary-ink disabled:opacity-40",
									children: [index === questions.length - 1 ? t.finish : t.next, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
										className: "size-4",
										"aria-hidden": "true"
									})]
								})]
							})
						]
					}, question.id) : null,
					phase === "result" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "enter",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-bold tracking-widest text-accent",
								children: t.resultKicker
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex items-start justify-between gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-4xl font-bold leading-tight sm:text-6xl",
									children: soul.name[lang]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 max-w-lg text-lg text-fg",
									children: soul.tag[lang]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "hidden sm:block",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SoulSeal, {})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted",
									children: t.soulId
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display font-bold tabular-nums tracking-wide text-yellow",
									children: code
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-5 max-w-2xl text-base text-muted",
								children: soul.blurb[lang]
							}),
							totals[secondary] > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-fg",
								children: t.closest(SOULS_META[secondary].name[lang])
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-5 flex flex-wrap gap-2",
								children: soul.tags[lang].map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "rounded-full border border-line px-3 py-1 text-sm text-accent",
									children: tag
								}, tag))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 border border-line bg-surface p-4 sm:p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-base font-bold",
									children: t.mix
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-4 space-y-3",
									children: ranked.map((id) => {
										const pct = Math.round(totals[id] / TOTAL_POINTS * 100);
										const win = id === primary;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mb-1 flex items-baseline justify-between gap-3 text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: win ? "font-bold text-fg" : "text-muted",
												children: SOULS_META[id].name[lang]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "tabular-nums text-muted",
												children: [pct, "%"]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-1.5 overflow-hidden rounded-full bg-line",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `meter h-full rounded-full ${win ? "bg-primary" : "bg-accent"}`,
												style: { width: barsOn ? `${pct}%` : "0%" }
											})
										})] }, id);
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 border border-line bg-surface",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-3 border-b border-line px-4 py-4 sm:px-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs tracking-widest text-accent",
										children: t.playlistKicker
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted",
										children: t.playlistNote
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "eq",
										"aria-hidden": "true",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { children: playlist.map((track, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-3 border-b border-line px-4 py-3 last:border-b-0 sm:px-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-6 shrink-0 font-display text-sm tabular-nums text-muted",
											children: String(i + 1).padStart(2, "0")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block font-display font-bold leading-snug",
												children: track.title[lang]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-sm text-muted",
												children: track.artist
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "shrink-0 text-sm tabular-nums text-muted",
											children: track.time
										})
									]
								}, `${track.artist}-${track.title.en}`)) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex items-center gap-4 border border-line bg-surface p-4 sm:hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SoulSeal, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-muted",
									children: [
										t.soulId,
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-display font-bold text-yellow",
											children: code
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 text-sm text-fg",
								"aria-live": "polite",
								children: shareLine
							}),
							copied === "fail" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-accent",
								children: t.copyFail
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex flex-wrap gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setPassOpen(true),
										className: "inline-flex h-12 items-center gap-2 rounded-full bg-primary px-5 font-display text-base font-bold text-primary-ink",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
											className: "size-4",
											"aria-hidden": "true"
										}), t.savePass]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: copyResult,
										className: "inline-flex h-12 items-center gap-2 rounded-full border border-line px-5 font-display text-base font-bold text-fg",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
											className: "size-4",
											"aria-hidden": "true"
										}), copied === "ok" ? t.copied : t.copy]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: restart,
										className: "inline-flex h-12 items-center gap-2 rounded-full border border-line px-5 font-display text-base font-bold text-fg",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
											className: "size-4",
											"aria-hidden": "true"
										}), t.again]
									})
								]
							})
						]
					}) : null
				]
			}),
			passOpen && phase === "result" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 overflow-y-auto bg-bg/95 px-4 py-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "dialog",
					"aria-modal": "true",
					"aria-labelledby": "pass-title",
					className: "mx-auto flex w-full max-w-md flex-col items-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "pass-title",
							className: "sr-only",
							children: t.passAlt(soul.name[lang])
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: PASS_SRC[primary],
							alt: t.passAlt(soul.name[lang]),
							width: 1080,
							height: 1920,
							className: "h-auto max-h-[72vh] w-auto max-w-full rounded-sm border border-line"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: PASS_SRC[primary],
							download: PASS_FILE[primary],
							className: "mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-5 font-display text-base font-bold text-primary-ink",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
								className: "size-4",
								"aria-hidden": "true"
							}), t.downloadPass]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 max-w-sm text-center text-sm text-fg",
							children: t.passNote
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setPassOpen(false),
							className: "mt-4 inline-flex h-12 items-center gap-2 rounded-full border border-line px-5 font-display text-base font-bold text-fg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
								className: "size-4",
								"aria-hidden": "true"
							}), t.backResults]
						})
					]
				})
			}) : null
		]
	});
}
function LangButton({ active, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-pressed": active,
		onClick,
		className: `inline-flex h-9 min-w-12 items-center justify-center rounded-full px-3 text-sm font-bold ${active ? "bg-primary text-primary-ink" : "text-muted"}`,
		children
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizApp, {});
}
//#endregion
export { Home as component };
