import { KanaChar, KanaScript } from '../types/japanese';

const makeKana = (
  script: KanaScript,
  symbol: string,
  romaji: string,
  row: string,
  pronunciationTip: string,
  mnemonic: string,
  exampleWord: string,
  exampleRomaji: string,
  exampleMeaning: string
): KanaChar => ({
  script,
  symbol,
  romaji,
  row,
  pronunciationTip,
  mnemonic,
  exampleWord,
  exampleRomaji,
  exampleMeaning
});

export const HIRAGANA: KanaChar[] = [
  makeKana('hiragana', 'あ', 'a', 'A-row', "Like 'a' in 'father'", "Looks like a lowercase 'a' wearing a cross on top.", 'あさ', 'asa', 'morning'),
  makeKana('hiragana', 'い', 'i', 'A-row', "Like 'ee' in 'see'", "Two vertical eels swimming side by side ('ee').", 'いえ', 'ie', 'house'),
  makeKana('hiragana', 'う', 'u', 'A-row', "Like 'oo' in 'food'", "A sideways 'U' with a small hat on top.", 'うみ', 'umi', 'sea'),
  makeKana('hiragana', 'え', 'e', 'A-row', "Like 'e' in 'met'", "An energetic dancer leaping ('e' for energetic).", 'えき', 'eki', 'station'),
  makeKana('hiragana', 'お', 'o', 'A-row', "Like 'o' in 'more'", "Looks like an 'o' with a flag sticking up.", 'おちゃ', 'ocha', 'tea'),

  makeKana('hiragana', 'か', 'ka', 'K-row', "'ka' as in 'car'", "A sharp knife cutting a stick ('ka-t').", 'かさ', 'kasa', 'umbrella'),
  makeKana('hiragana', 'き', 'ki', 'K-row', "'ki' as in 'key'", 'Shaped just like an old skeleton key.', 'き', 'ki', 'tree'),
  makeKana('hiragana', 'く', 'ku', 'K-row', "'ku' as in 'cool'", "A cuckoo bird's open beak pointing left.", 'くつ', 'kutsu', 'shoes'),
  makeKana('hiragana', 'け', 'ke', 'K-row', "'ke' as in 'kettle'", 'Looks like a wooden beer keg.', 'けさ', 'kesa', 'this morning'),
  makeKana('hiragana', 'こ', 'ko', 'K-row', "'ko' as in 'coat'", 'Two koi fish swimming in parallel.', 'こども', 'kodomo', 'child'),

  makeKana('hiragana', 'さ', 'sa', 'S-row', "'sa' as in 'saw'", 'A sad face smiling sideways with a bar above.', 'さかな', 'sakana', 'fish'),
  makeKana('hiragana', 'し', 'shi', 'S-row', "'shi' as in 'she'", "A fishing hook catching fish in the sea ('she').", 'しろ', 'shiro', 'white'),
  makeKana('hiragana', 'す', 'su', 'S-row', "'su' as in 'soup'", 'A swing looping around in the air.', 'すし', 'sushi', 'sushi'),
  makeKana('hiragana', 'せ', 'se', 'S-row', "'se' as in 'set'", "A mouth saying something ('say').", 'せんせい', 'sensei', 'teacher'),
  makeKana('hiragana', 'そ', 'so', 'S-row', "'so' as in 'soap'", "A sewing stitch zigzagging down ('sew').", 'そら', 'sora', 'sky'),

  makeKana('hiragana', 'た', 'ta', 'T-row', "'ta' as in 'taco'", "Literally spells 't' + 'a' side by side!", 'たべる', 'taberu', 'to eat'),
  makeKana('hiragana', 'ち', 'chi', 'T-row', "'chi' as in 'cheese'", "Looks like the number 5 — five cheering friends ('chi').", 'ちず', 'chizu', 'map'),
  makeKana('hiragana', 'つ', 'tsu', 'T-row', "'tsu' as in 'tsunami'", 'A giant curling tsunami wave.', 'つき', 'tsuki', 'moon'),
  makeKana('hiragana', 'て', 'te', 'T-row', "'te' as in 'ten'", "A dog's wagging tail curved beneath a bar.", 'て', 'te', 'hand'),
  makeKana('hiragana', 'と', 'to', 'T-row', "'to' as in 'toe'", 'A toe with a tiny splinter sticking in it.', 'とけい', 'tokei', 'clock'),

  makeKana('hiragana', 'な', 'na', 'N-row', "'na' as in 'nachos'", "A knot tied in a rope ('na-t').", 'なまえ', 'namae', 'name'),
  makeKana('hiragana', 'に', 'ni', 'N-row', "'ni' as in 'knee'", 'A needle next to two stitches (or a bent knee).', 'にほん', 'nihon', 'Japan'),
  makeKana('hiragana', 'ぬ', 'nu', 'N-row', "'nu' as in 'noodle'", 'Chopsticks twirling tangled noodles.', 'ぬの', 'nuno', 'cloth'),
  makeKana('hiragana', 'ね', 'ne', 'N-row', "'ne' as in 'net'", "A cat ('neko') curling its tail at the bottom.", 'ねこ', 'neko', 'cat'),
  makeKana('hiragana', 'の', 'no', 'N-row', "'no' as in 'note'", "Looks like a 'No' prohibition sign swirl.", 'のむ', 'nomu', 'to drink'),

  makeKana('hiragana', 'は', 'ha', 'H-row', "'ha' as in 'haha'", "Looks like 'H' + 'a' laughing together.", 'はな', 'hana', 'flower'),
  makeKana('hiragana', 'ひ', 'hi', 'H-row', "'hi' as in 'he'", "A big smiling mouth going 'hee-hee!'.", 'ひと', 'hito', 'person'),
  makeKana('hiragana', 'ふ', 'fu', 'H-row', "Soft blow between 'fu' & 'hu'", 'Mount Fuji with clouds flanking its peak.', 'ふね', 'fune', 'ship'),
  makeKana('hiragana', 'へ', 'he', 'H-row', "'he' as in 'help'", 'A mountain peak pointing up to heaven.', 'へや', 'heya', 'room'),
  makeKana('hiragana', 'ほ', 'ho', 'H-row', "'ho' as in 'home'", "Like は (ha) with an extra roof bar — Santa's 'ho-ho'.", 'ほん', 'hon', 'book'),

  makeKana('hiragana', 'ま', 'ma', 'M-row', "'ma' as in 'mama'", 'A mast with two crossbars and a loop.', 'まち', 'machi', 'town'),
  makeKana('hiragana', 'み', 'mi', 'M-row', "'mi' as in 'me'", "Looks like '21' — who just turned 21? Me!", 'みず', 'mizu', 'water'),
  makeKana('hiragana', 'む', 'mu', 'M-row', "'mu' as in 'moo'", "A cow's face with a horn saying 'moo'.", 'むし', 'mushi', 'insect'),
  makeKana('hiragana', 'め', 'me', 'M-row', "'me' as in 'menu'", 'Like an eye (me = eye in Japanese) without the loop of ぬ.', 'め', 'me', 'eye'),
  makeKana('hiragana', 'も', 'mo', 'M-row', "'mo' as in 'more'", 'A fishing hook catching more worms.', 'もり', 'mori', 'forest'),

  makeKana('hiragana', 'や', 'ya', 'Y-row', "'ya' as in 'yard'", "A yak's head with horns and a fluffy beard.", 'やま', 'yama', 'mountain'),
  makeKana('hiragana', 'ゆ', 'yu', 'Y-row', "'yu' as in 'you'", 'A little fish swimming toward you.', 'ゆき', 'yuki', 'snow'),
  makeKana('hiragana', 'よ', 'yo', 'Y-row', "'yo' as in 'yoga'", 'A yo-yo dangling from a finger.', 'よる', 'yoru', 'night'),

  makeKana('hiragana', 'ら', 'ra', 'R-row', "Light tap between 'r' & 'l'", 'A rabbit sitting up with long ears.', 'らいしゅう', 'raishuu', 'next week'),
  makeKana('hiragana', 'り', 'ri', 'R-row', "Light 'ri'", 'Two reeds growing beside a river.', 'りんご', 'ringo', 'apple'),
  makeKana('hiragana', 'る', 'ru', 'R-row', "Light 'ru'", 'A number 3 holding a ruby in its bottom loop.', 'るす', 'rusu', 'away from home'),
  makeKana('hiragana', 'れ', 're', 'R-row', "Light 're'", 'A person reclining on a pole.', 'れいぞうこ', 'reizouko', 'fridge'),
  makeKana('hiragana', 'ろ', 'ro', 'R-row', "Light 'ro'", "Like る (ru) without the ruby — someone robbed it ('ro')!", 'ろく', 'roku', 'six'),

  makeKana('hiragana', 'わ', 'wa', 'W-row', "'wa' as in 'water'", 'A white swan curving its back.', 'わたし', 'watashi', 'I / me'),
  makeKana('hiragana', 'を', 'wo (o)', 'W-row', "Pronounced 'o' (object particle)", "A martial artist doing a 'woah!' jump kick.", 'みず を のむ', 'mizu o nomu', 'drink water'),
  makeKana('hiragana', 'ん', 'n', 'W-row', "Syllabic 'n' sound", "Looks just like a cursive lowercase 'n'!", 'にほん', 'nihon', 'Japan')
];

export const KATAKANA: KanaChar[] = [
  makeKana('katakana', 'ア', 'a', 'A-row', "Like 'a' in 'father'", "Looks like a tilted axe ('a' for axe).", 'アイス', 'aisu', 'ice cream'),
  makeKana('katakana', 'イ', 'i', 'A-row', "Like 'ee' in 'see'", "An eagle's perch or slanted easel.", 'イタリア', 'itaria', 'Italy'),
  makeKana('katakana', 'ウ', 'u', 'A-row', "Like 'oo' in 'food'", 'Angular version of hiragana う.', 'ウール', 'uuru', 'wool'),
  makeKana('katakana', 'エ', 'e', 'A-row', "Like 'e' in 'met'", "Looks like an elevator door or capital 'I' beam.", 'エアコン', 'eakon', 'air conditioner'),
  makeKana('katakana', 'オ', 'o', 'A-row', "Like 'o' in 'more'", 'An opera singer striking a pose.', 'オレンジ', 'orenji', 'orange'),

  makeKana('katakana', 'カ', 'ka', 'K-row', "'ka' as in 'car'", 'Sharp angular twin of hiragana か.', 'カメラ', 'kamera', 'camera'),
  makeKana('katakana', 'キ', 'ki', 'K-row', "'ki' as in 'key'", 'Top half of the skeleton key き.', 'キッチン', 'kicchin', 'kitchen'),
  makeKana('katakana', 'ク', 'ku', 'K-row', "'ku' as in 'cool'", "A chef's cook hat leaning forward.", 'クラス', 'kurasu', 'class'),
  makeKana('katakana', 'ケ', 'ke', 'K-row', "'ke' as in 'kettle'", "Looks like a sideways 'K'.", 'ケーキ', 'keeki', 'cake'),
  makeKana('katakana', 'コ', 'ko', 'K-row', "'ko' as in 'coat'", "Two sharp corners ('ko-rner').", 'コーヒー', 'koohii', 'coffee'),

  makeKana('katakana', 'サ', 'sa', 'S-row', "'sa' as in 'saw'", 'A sardine skewered on two sticks.', 'サラダ', 'sarada', 'salad'),
  makeKana('katakana', 'シ', 'shi', 'S-row', "'shi' as in 'she'", 'A smiling face looking up sideways (horizontal dots).', 'シャツ', 'shatsu', 'shirt'),
  makeKana('katakana', 'ス', 'su', 'S-row', "'su' as in 'soup'", "A skier zooming down a slope ('su-ki').", 'スーパー', 'suupaa', 'supermarket'),
  makeKana('katakana', 'セ', 'se', 'S-row', "'se' as in 'set'", 'Angular twin of hiragana せ.', 'セーター', 'seetaa', 'sweater'),
  makeKana('katakana', 'ソ', 'so', 'S-row', "'so' as in 'soap'", 'A needle and thread sewing downward (1 top dot).', 'ソファ', 'sofa', 'sofa'),

  makeKana('katakana', 'タ', 'ta', 'T-row', "'ta' as in 'taco'", 'A folded taco shell with filling inside.', 'タクシー', 'takushii', 'taxi'),
  makeKana('katakana', 'チ', 'chi', 'T-row', "'chi' as in 'cheese'", 'A cheerleader balancing on one leg.', 'チーズ', 'chiizu', 'cheese'),
  makeKana('katakana', 'ツ', 'tsu', 'T-row', "'tsu' as in 'tsunami'", 'Two vertical raindrops falling down (contrast with シ).', 'ツアー', 'tsuaa', 'tour'),
  makeKana('katakana', 'テ', 'te', 'T-row', "'te' as in 'ten'", 'A telephone pole with wires on top.', 'テーブル', 'teeburu', 'table'),
  makeKana('katakana', 'ト', 'to', 'T-row', "'to' as in 'toe'", 'A totem pole with a single branch.', 'トイレ', 'toire', 'restroom'),

  makeKana('katakana', 'ナ', 'na', 'N-row', "'na' as in 'nachos'", "A narwhal's curved tusk crossing a bar.", 'ナイフ', 'naifu', 'knife'),
  makeKana('katakana', 'ニ', 'ni', 'N-row', "'ni' as in 'knee'", "Two horizontal lines — 'ni' means two!", 'ニュース', 'nyuusu', 'news'),
  makeKana('katakana', 'ヌ', 'nu', 'N-row', "'nu' as in 'noodle'", 'Chopsticks grabbing a noodle.', 'ヌードル', 'nuudoru', 'noodle'),
  makeKana('katakana', 'ネ', 'ne', 'N-row', "'ne' as in 'net'", "A bird's nest perched in a tree.", 'ネクタイ', 'nekutai', 'necktie'),
  makeKana('katakana', 'ノ', 'no', 'N-row', "'no' as in 'note'", "One diagonal slash from a 'No' sign.", 'ノート', 'nooto', 'notebook'),

  makeKana('katakana', 'ハ', 'ha', 'H-row', "'ha' as in 'haha'", 'Two chopsticks spreading apart like a laughing mouth.', 'ハンバーガー', 'hanbaagaa', 'hamburger'),
  makeKana('katakana', 'ヒ', 'hi', 'H-row', "'hi' as in 'he'", "A person saying 'He's over there!' with an arm out.", 'ヒント', 'hinto', 'hint'),
  makeKana('katakana', 'フ', 'fu', 'H-row', "Soft blow between 'fu' & 'hu'", 'A simple corner flag blowing in the wind.', 'フォーク', 'fooku', 'fork'),
  makeKana('katakana', 'ヘ', 'he', 'H-row', "'he' as in 'help'", 'Identical to hiragana へ — a mountain peak!', 'ヘルメット', 'herumetto', 'helmet'),
  makeKana('katakana', 'ホ', 'ho', 'H-row', "'ho' as in 'home'", 'A holy cross with rays shining below.', 'ホテル', 'hoteru', 'hotel'),

  makeKana('katakana', 'マ', 'ma', 'M-row', "'ma' as in 'mama'", 'A manga speech corner pointing down.', 'マスク', 'masuku', 'mask'),
  makeKana('katakana', 'ミ', 'mi', 'M-row', "'mi' as in 'me'", 'Three missile trails flying diagonally.', 'ミルク', 'miruku', 'milk'),
  makeKana('katakana', 'ム', 'mu', 'M-row', "'mu' as in 'moo'", "A flexing arm muscle ('mu-scle').", 'ムード', 'muudo', 'mood'),
  makeKana('katakana', 'メ', 'me', 'M-row', "'me' as in 'menu'", "An X-mark on a map ('X marks the spot for me').", 'メニュー', 'menyuu', 'menu'),
  makeKana('katakana', 'モ', 'mo', 'M-row', "'mo' as in 'more'", 'Angular twin of hiragana も.', 'モノレール', 'monoreeru', 'monorail'),

  makeKana('katakana', 'ヤ', 'ya', 'Y-row', "'ya' as in 'yard'", 'Angular twin of hiragana や.', 'ヤシ', 'yashi', 'palm tree'),
  makeKana('katakana', 'ユ', 'yu', 'Y-row', "'yu' as in 'you'", 'A U-boat periscope sticking up.', 'ユニフォーム', 'yunifoomu', 'uniform'),
  makeKana('katakana', 'ヨ', 'yo', 'Y-row', "'yo' as in 'yoga'", "A backwards 'E' doing yoga.", 'ヨーグルト', 'yooguruto', 'yogurt'),

  makeKana('katakana', 'ラ', 'ra', 'R-row', "Light 'ra'", 'A rocking chair with a top bar.', 'ラーメン', 'raamen', 'ramen'),
  makeKana('katakana', 'リ', 'ri', 'R-row', "Light 'ri'", 'Nearly identical to hiragana り — two river reeds.', 'リスト', 'risuto', 'list'),
  makeKana('katakana', 'ル', 'ru', 'R-row', "Light 'ru'", 'Two roots curving outward.', 'ルール', 'ruuru', 'rule'),
  makeKana('katakana', 'レ', 're', 'R-row', "Light 're'", 'A razor blade swooping up.', 'レストラン', 'resutoran', 'restaurant'),
  makeKana('katakana', 'ロ', 'ro', 'R-row', "Light 'ro'", 'A square road block.', 'ロビー', 'robii', 'lobby'),

  makeKana('katakana', 'ワ', 'wa', 'W-row', "'wa' as in 'water'", 'A wine glass tilted on its side.', 'ワイン', 'wain', 'wine'),
  makeKana('katakana', 'ヲ', 'wo (o)', 'W-row', "Rare katakana 'o'", 'Horizontal bars with a curve.', 'ヲ', 'o', 'rare particle form'),
  makeKana('katakana', 'ン', 'n', 'W-row', "Syllabic 'n'", 'One dot + upward stroke (looks up like シ).', 'パン', 'pan', 'bread')
];

/**
 * NEW: Bridges the gap between base Kana and real sentences (dakuten, handakuten, combos, small っ, long vowels).
 */
export const MODIFIED_KANA: KanaChar[] = [
  // Dakuten (゛ turns K->G, S->Z, T->D, H->B)
  makeKana('modified', 'が', 'ga', 'G-row (K + ゛)', "Voiced 'ka' → 'ga'", 'Add two small dashes (dakuten ゛) to か.', 'がっこう', 'gakkou', 'school'),
  makeKana('modified', 'ぎ', 'gi', 'G-row (K + ゛)', "Voiced 'ki' → 'gi'", 'き + ゛ = gi.', 'かぎ', 'kagi', 'key'),
  makeKana('modified', 'ぐ', 'gu', 'G-row (K + ゛)', "Voiced 'ku' → 'gu'", 'く + ゛ = gu.', 'ぐあい', 'guai', 'condition'),
  makeKana('modified', 'げ', 'ge', 'G-row (K + ゛)', "Voiced 'ke' → 'ge'", 'け + ゛ = ge.', 'げんき', 'genki', 'healthy / fine'),
  makeKana('modified', 'ご', 'go', 'G-row (K + ゛)', "Voiced 'ko' → 'go'", 'こ + ゛ = go.', 'ごはん', 'gohan', 'rice / meal'),

  makeKana('modified', 'ざ', 'za', 'Z-row (S + ゛)', "Voiced 'sa' → 'za'", 'さ + ゛ = za.', 'ざっし', 'zasshi', 'magazine'),
  makeKana('modified', 'じ', 'ji', 'Z-row (S + ゛)', "Voiced 'shi' → 'ji'", 'し + ゛ = ji (very common!).', 'じかん', 'jikan', 'time'),
  makeKana('modified', 'ず', 'zu', 'Z-row (S + ゛)', "Voiced 'su' → 'zu'", 'す + ゛ = zu.', 'ちず', 'chizu', 'map'),
  makeKana('modified', 'ぜ', 'ze', 'Z-row (S + ゛)', "Voiced 'se' → 'ze'", 'せ + ゛ = ze.', 'かぜ', 'kaze', 'wind / cold'),
  makeKana('modified', 'ぞ', 'zo', 'Z-row (S + ゛)', "Voiced 'so' → 'zo'", 'そ + ゛ = zo.', 'かぞく', 'kazoku', 'family'),

  makeKana('modified', 'だ', 'da', 'D-row (T + ゛)', "Voiced 'ta' → 'da'", 'た + ゛ = da.', 'だれ', 'dare', 'who'),
  makeKana('modified', 'で', 'de', 'D-row (T + ゛)', "Voiced 'te' → 'de'", 'て + ゛ = de (essential particle!).', 'でんしゃ', 'densha', 'train'),
  makeKana('modified', 'ど', 'do', 'D-row (T + ゛)', "Voiced 'to' → 'do'", 'と + ゛ = do.', 'どこ', 'doko', 'where'),

  makeKana('modified', 'ば', 'ba', 'B-row (H + ゛)', "Voiced 'ha' → 'ba'", 'は + ゛ = ba.', 'かばん', 'kaban', 'bag'),
  makeKana('modified', 'び', 'bi', 'B-row (H + ゛)', "Voiced 'hi' → 'bi'", 'ひ + ゛ = bi.', 'さんびき', 'sanbiki', '3 animals'),
  makeKana('modified', 'ぶ', 'bu', 'B-row (H + ゛)', "Voiced 'fu' → 'bu'", 'ふ + ゛ = bu.', 'だいじょうぶ', 'daijoubu', 'okay'),
  makeKana('modified', 'べ', 'be', 'B-row (H + ゛)', "Voiced 'he' → 'be'", 'へ + ゛ = be.', 'たべます', 'tabemasu', 'eat'),
  makeKana('modified', 'ぼ', 'bo', 'B-row (H + ゛)', "Voiced 'ho' → 'bo'", 'ほ + ゛ = bo.', 'ぼうし', 'boushi', 'hat'),

  // Handakuten (゜ turns H->P)
  makeKana('modified', 'ぱ', 'pa', 'P-row (H + ゜)', "Popping 'pa'", 'Add a tiny circle (handakuten ゜) to は.', 'パン', 'pan', 'bread'),
  makeKana('modified', 'ぴ', 'pi', 'P-row (H + ゜)', "Popping 'pi'", 'ひ + ゜ = pi.', 'いっぴき', 'ippiki', '1 animal'),
  makeKana('modified', 'ぷ', 'pu', 'P-row (H + ゜)', "Popping 'pu'", 'ふ + ゜ = pu.', 'きっぷ', 'kippu', 'ticket'),
  makeKana('modified', 'ぺ', 'pe', 'P-row (H + ゜)', "Popping 'pe'", 'へ + ゜ = pe.', 'ペン', 'pen', 'pen'),
  makeKana('modified', 'ぽ', 'po', 'P-row (H + ゜)', "Popping 'po'", 'ほ + ゜ = po.', 'さんぽ', 'sanpo', 'a walk'),

  // Yōon Combos (small ゃ/ゅ/ょ)
  makeKana('modified', 'きゃ', 'kya', 'Combos (ゃ/ゅ/ょ)', 'Glide ki + ya into 1 beat', 'Big き + small ゃ = kya.', 'きゃく', 'kyaku', 'guest'),
  makeKana('modified', 'きょ', 'kyo', 'Combos (ゃ/ゅ/ょ)', 'Glide ki + yo into 1 beat', 'Big き + small ょ = kyo.', 'きょう', 'kyou', 'today'),
  makeKana('modified', 'しゃ', 'sha', 'Combos (ゃ/ゅ/ょ)', 'Glide shi + ya → sha', 'Big し + small ゃ = sha.', 'でんしゃ', 'densha', 'train'),
  makeKana('modified', 'しょ', 'sho', 'Combos (ゃ/ゅ/ょ)', 'Glide shi + yo → sho', 'Big し + small ょ = sho.', 'いっしょ', 'issho', 'together'),
  makeKana('modified', 'ちゃ', 'cha', 'Combos (ゃ/ゅ/ょ)', 'Glide chi + ya → cha', 'Big ち + small ゃ = cha.', 'おちゃ', 'ocha', 'green tea'),
  makeKana('modified', 'ちょ', 'cho', 'Combos (ゃ/ゅ/ょ)', 'Glide chi + yo → cho', 'Big ち + small ょ = cho.', 'ちょっと', 'chotto', 'a little'),
  makeKana('modified', 'じゃ', 'ja', 'Combos (ゃ/ゅ/ょ)', 'Glide ji + ya → ja', 'Big じ + small ゃ = ja.', 'じゃありません', 'ja arimasen', 'is not'),
  makeKana('modified', 'じゅ', 'ju', 'Combos (ゃ/ゅ/ょ)', 'Glide ji + yu → ju', 'Big じ + small ゅ = ju.', 'じゅう', 'juu', 'ten (10)'),
  makeKana('modified', 'りょ', 'ryo', 'Combos (ゃ/ゅ/ょ)', 'Glide ri + yo → ryo', 'Big り + small ょ = ryo.', 'りょこう', 'ryokou', 'travel'),

  // Special timing marks (small っ & ー)
  makeKana('modified', 'っ', 'pause (double)', 'Timing Marks', 'Brief silent beat before next consonant', 'Small っ doubles the next consonant: かて (kate) vs かって (katte)!', 'きっぷ', 'kippu', 'ticket'),
  makeKana('modified', 'ー', 'long vowel', 'Timing Marks', 'Stretch the previous vowel for 2 beats', 'Used in Katakana to double vowel length.', 'コーヒー', 'koohii', 'coffee')
];
