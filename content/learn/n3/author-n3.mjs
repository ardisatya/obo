// Compiler turning compact, individually authored N3 grammar specs + canonical syllabus metadata
// into full bilingual (ID + EN) LearnObjective lessons + Grammar v3 guides.
import { N3_CONTEXT_SIGNALS, N3_WRITING_GUIDES, N3_VISUAL_DIAGRAMS } from './guide-enrichments.mjs';
import { N3_COPYWRITING, lookupRelatedMeaning } from './copywriting/index.mjs';

const STRAND_ID = {
  'Time, Sequence & Aspect': 'Waktu, Urutan & Aspek',
  'Verb Compounds, Voice & Nuance': 'Verba Majemuk, Diatesis & Nuansa',
  'Scope, Target & Relations': 'Cakupan, Sasaran & Relasi',
  'Discourse, Register & Spoken Style': 'Wacana, Ragam Bahasa & Gaya Lisan',
  'Cause, Condition & Contrast': 'Sebab, Syarat & Pertentangan',
  'Judgment, Inference & Degree': 'Penilaian, Dugaan & Tingkat',
};

const REGISTER_EN = {
  'Netral (lisan & tulisan)': 'Neutral (speech & writing)',
  'Tulisan / formal': 'Written / formal',
  'Lisan / percakapan': 'Spoken / conversation',
  'Lisan kasual': 'Casual speech',
  'Bisnis / Keigo': 'Business / Keigo',
  'Formal / esai N3': 'Formal / N3 essay',
};

// Reading table for short Japanese snippets appearing inside canonical formation / constraint metadata
const META_FURIGANA = [
  ['引っ越し', '引[ひ]っ越[こ]し'],
  ['手続き', '手続[てつづ]き'],
  ['遊んでいる', '遊[あそ]んでいる'],
  ['努力次第', '努力[どりょく]次第[しだい]'],
  ['天気次第', '天気[てんき]次第[しだい]'],
  ['開会にあたり', '開会[かいかい]にあたり'],
  ['女性に限る', '女性[じょせい]に限[かぎ]る'],
  ['暑い日はビールに限る', '暑[あつ]い日[ひ]はビールに限[かぎ]る'],
  ['休みどころではない', '休[やす]みどころではない'],
  ['結果から言うと', '結果[けっか]から言[い]うと'],
  ['立場から言えば', '立場[たちば]から言[い]えば'],
  ['狭い代わりに家賃が安い', '狭[せま]い代[か]わりに家賃[やちん]が安[やす]い'],
  ['子供向けの映画', '子供[こども]向[む]けの映画[えいが]'],
  ['初心者向きのコース', '初心者[しょしんしゃ]向[む]きのコース'],
  ['一年を通じて', '一年[いちねん]を通[つう]じて'],
  ['友人を通して', '友人[ゆうじん]を通[とお]して'],
  ['涙が出るほど', '涙[なみだ]が出[で]るほど'],
  ['驚いたことに', '驚[おどろ]いたことに'],
  ['残念なことに', '残念[ざんねん]なことに'],
  ['予定どおり', '予定[よてい]どおり'],
  ['焼きたて', '焼[や]きたて'],
  ['風邪気味', '風邪[かぜ]気味[ぎみ]'],
  ['遅れ気味', '遅[おく]れ気味[ぎみ]'],
  ['書き直す', '書[か]き直[なお]す'],
  ['考え直す', '考[かんが]え直[なお]す'],
  ['話し合う', '話[はな]し合[あ]う'],
  ['助け合う', '助[たす]け合[あ]う'],
  ['飛び込む', '飛[と]び込[こ]む'],
  ['考え込む', '考[かんが]え込[こ]む'],
  ['黙り込む', '黙[だま]り込[こ]む'],
  ['言いづらい', '言[い]いづらい'],
  ['歩きづらい', '歩[ある]きづらい'],
  ['会ったきり', '会[あ]ったきり'],
  ['二人っきり', '二人[ふたり]っきり'],
  ['必ずしも', '必[かなら]ずしも'],
  ['お互いに', 'お互[たが]いに'],
  ['もう一度', 'もう一度[いちど]'],
  ['最中に', '最中[さいちゅう]に'],
  ['最中だ', '最中[さいちゅう]だ'],
  ['思い出す', '思[おも]い出[だ]す'],
  ['思い出される', '思[おも]い出[だ]される'],
  ['思われる', '思[おも]われる'],
  ['感じられる', '感[かん]じられる'],
  ['思い', '思[おも]い'],
  ['思う', '思[おも]う'],
  ['感じる', '感[かん]じる'],
  ['案じる', '案[あん]じる'],
  ['悪化する', '悪化[あっか]する'],
  ['増える', '増[ふ]える'],
  ['減る', '減[へ]る'],
  ['見る', '見[み]る'],
  ['寝る', '寝[ね]る'],
  ['言う', '言[い]う'],
  ['頼む', '頼[たの]む'],
  ['注意する', '注意[ちゅうい]する'],
  ['済む', '済[す]む'],
  ['終わる', '終[お]わる'],
  ['抜く', '抜[ぬ]く'],
  ['入れる', '入[い]れる'],
  ['続ける', '続[つづ]ける'],
  ['向く', '向[む]く'],
  ['向き', '向[む]き'],
  ['向け', '向[む]け'],
  ['込む', '込[こ]む'],
  ['限らず', '限[かぎ]らず'],
  ['限らない', '限[かぎ]らない'],
  ['限る', '限[かぎ]る'],
  ['決まっている', '決[き]まっている'],
  ['恐れがある', '恐[おそ]れがある'],
  ['傾向がある', '傾向[けいこう]がある'],
  ['可能性がある', '可能[かのう]性[せい]がある'],
  ['気がする', '気[き]がする'],
  ['結果', '結果[けっか]'],
  ['変化', '変化[へんか]'],
  ['程度', '程度[ていど]'],
  ['最低限', '最低限[さいていげん]'],
  ['比喩', '比喩[ひゆ]'],
  ['例示', '例示[れいじ]'],
  ['自発', '自発[じはつ]'],
  ['定義', '定義[ていぎ]'],
  ['驚き', '驚[おどろ]き'],
  ['漢語', '漢語[かんご]'],
  ['引用', '引用[いんよう]'],
  ['話題', '話題[わだい]'],
  ['伝聞', '伝聞[でんぶん]'],
  ['受身', '受身[うけみ]'],
  ['場合ではない', '場合[ばあい]ではない'],
  ['見れば', '見[み]れば'],
  ['関して', '関[かん]して'],
  ['関する', '関[かん]する'],
  ['対して', '対[たい]して'],
  ['通じて', '通[つう]じて'],
  ['通じた', '通[つう]じた'],
  ['通して', '通[とお]して'],
  ['通した', '通[とお]した'],
  ['中心に', '中心[ちゅうしん]に'],
  ['加えて', '加[くわ]えて'],
  ['比べて', '比[くら]べて'],
  ['比べると', '比[くら]べると'],
  ['一方で', '一方[いっぽう]で'],
  ['一方だ', '一方[いっぽう]だ'],
  ['反面', '反面[はんめん]'],
  ['基づいて', '基[もと]づいて'],
  ['基づく', '基[もと]づく'],
  ['沿って', '沿[そ]って'],
  ['沿った', '沿[そ]った'],
  ['願います', '願[ねが]います'],
  ['途端に', '途端[とたん]に'],
  ['途端', '途端[とたん]'],
  ['次第で', '次第[しだい]で'],
  ['次第だ', '次第[しだい]だ'],
  ['次第', '次第[しだい]'],
  ['以来', '以来[いらい]'],
  ['末に', '末[すえ]に'],
  ['末', '末[すえ]'],
  ['初めて', '初[はじ]めて'],
  ['過ぎない', '過[す]ぎない'],
  ['得ない', '得[え]ない'],
  ['得る', '得[え]る'],
  ['際して', '際[さい]して'],
  ['同時に', '同時[どうじ]に'],
  ['その上', 'その上[うえ]'],
  ['年間', '年間[ねんかん]'],
  ['全国', '全国[ぜんこく]'],
  ['数回', '数回[すうかい]'],
  ['間に', '間[あいだ]に'],
  ['前に', '前[まえ]に'],
  ['川', '川[かわ]'],
  ['線', '線[せん]'],
  ['気', '気[き]'],
  ['味', '味[み]'],
  ['得', '得[え]'],
  // Inline prose vocabulary & collocations across U01-U20
  ['お忙しい中にもかかわらず', 'お忙[いそが]しい中[なか]にもかかわらず'],
  ['部長は外出しております', '部長[ぶちょう]は外出[がいしゅつ]しております'],
  ['見た目で判断するものではない', '見[み]た目[め]で判断[はんだん]するものではない'],
  ['先生が教えてくださった', '先生[せんせい]が教[おし]えてくださった'],
  ['先生に教えていただいた', '先生[せんせい]に教[おし]えていただいた'],
  ['駅前から公園にかけて', '駅前[えきまえ]から公園[こうえん]にかけて'],
  ['もう少しでそうなりそうだ', 'もう少[すこ]しでそうなりそうだ'],
  ['楽しみでしかたがない', '楽[たの]しみでしかたがない'],
  ['行くわけにはいかない', '行[い]くわけにはいかない'],
  ['連絡のしようがない', '連絡[れんらく]のしようがない'],
  ['時間がたつにつれて', '時間[じかん]がたつにつれて'],
  ['年をとるにつれて', '年[とし]をとるにつれて'],
  ['進歩するにつれて', '進歩[しんぽ]するにつれて'],
  ['撮ってはいけません', '撮[と]ってはいけません'],
  ['計画を立て直す', '計画[けいかく]を立[た]て直[なお]す'],
  ['修理しようがない', '修理[しゅうり]しようがない'],
  ['調べようがない', '調[しら]べようがない'],
  ['直しようがない', '直[なお]しようがない'],
  ['置きっぱなしにする', '置[お]きっぱなしにする'],
  ['お手伝いします', 'お手伝[てつだ]いします'],
  ['お持ちします', 'お持[も]ちします'],
  ['をお願いいたします', 'をお願[ねが]いいたします'],
  ['恐れ入りますが', '恐[おそ]れ入[い]りますが'],
  ['食べてしまった', '食[た]べてしまった'],
  ['答えられません', '答[こた]えられません'],
  ['と言っていました', 'と言[い]っていました'],
  ['と呼ばれている', 'と呼[よ]ばれている'],
  ['人によって違う', '人[ひと]によって違[ちが]う'],
  ['意見が分かれる', '意見[いけん]が分[わ]かれる'],
  ['可能性がある', '可能[かのう]性[せい]がある'],
  ['可能性が高い', '可能[かのう]性[せい]が高[たか]い'],
  ['可能性が低い', '可能[かのう]性[せい]が低[ひく]い'],
  ['ずっと上がっている', 'ずっと上[あ]がっている'],
  ['本当だとすれば', '本当[ほんとう]だとすれば'],
  ['事実だとしたら', '事実[じじつ]だとしたら'],
  ['雨だとしたら', '雨[あめ]だとしたら'],
  ['自由だからこそ', '自由[じゆう]だからこそ'],
  ['親友だからこそ', '親友[しんゆう]だからこそ'],
  ['学生のうちに', '学生[がくせい]のうちに'],
  ['忘れないうちに', '忘[わす]れないうちに'],
  ['忘れるばかりだ', '忘[わす]れるばかりだ'],
  ['何も言わずに', '何[なに]も言[い]わずに'],
  ['知らないふり', '知[し]らないふり'],
  ['泣くほどの嬉しさ', '泣[な]くほどの嬉[うれ]しさ'],
  ['ほど繊細な', 'ほど繊細[せんさい]な'],
  ['オンライン教材', 'オンライン教材[きょうざい]'],
  ['話し合いによって', '話[はな]し合[あ]いによって'],
  ['台風によって', '台風[たいふう]によって'],
  ['家族とともに', '家族[かぞく]とともに'],
  ['緊張のあまり', '緊張[きんちょう]のあまり'],
  ['幸いなことに', '幸[さいわ]いなことに'],
  ['思ったとおり', '思[おも]ったとおり'],
  ['かと思ったら', 'かと思[おも]ったら'],
  ['から言えば', 'から言[い]えば'],
  ['から言って', 'から言[い]って'],
  ['を中心に', 'を中心[ちゅうしん]に'],
  ['を中心とする', 'を中心[ちゅうしん]とする'],
  ['に決まってる', 'に決[き]まってる'],
  ['に過ぎません', 'に過[す]ぎません'],
  ['によって決まる', 'によって決[き]まる'],
  ['間違いだらけ', '間違[まちが]いだらけ'],
  ['早いものだね', '早[はや]いものだね'],
  ['夏にしては', '夏[なつ]にしては'],
  ['一月にしては', '一月[いちがつ]にしては'],
  ['休みといっても', '休[やす]みといっても'],
  ['便利といっても', '便利[べんり]といっても'],
  ['落ち込んでいる', '落[お]ち込[こ]んでいる'],
  ['食べちゃった', '食[た]べちゃった'],
  ['食べちゃう', '食[た]べちゃう'],
  ['社長なんか', '社長[しゃちょう]なんか'],
  ['友達にさえ', '友達[ともだち]にさえ'],
  ['日本でさえ', '日本[にほん]でさえ'],
  ['帰らなくちゃ', '帰[かえ]らなくちゃ'],
  ['傾向にある', '傾向[けいこう]にある'],
  ['感じがする', '感[かん]じがする'],
  ['余裕がない', '余裕[よゆう]がない'],
  ['名づけられた', '名[な]づけられた'],
  ['考えられる', '考[かんが]えられる'],
  ['思わなかった', '思[おも]わなかった'],
  ['ずに済んだ', 'ずに済[す]んだ'],
  ['ないで済んだ', 'ないで済[す]んだ'],
  ['とても上手', 'とても上手[じょうず]'],
  ['目を通す', '目[め]を通[とお]す'],
  ['黙っている', '黙[だま]っている'],
  ['寝ている', '寝[ね]ている'],
  ['大人っぽい', '大人[おとな]っぽい'],
  ['子供っぽい', '子供[こども]っぽい'],
  ['怒りっぽい', '怒[おこ]りっぽい'],
  ['忘れっぽい', '忘[わす]れっぽい'],
  ['忘れがち', '忘[わす]れがち'],
  ['使いづらい', '使[つか]いづらい'],
  ['押しづらい', '押[お]しづらい'],
  ['見づらい', '見[み]づらい'],
  ['見せ合う', '見[み]せ合[あ]う'],
  ['見直す', '見直[みなお]す'],
  ['やり直す', 'やり直[なお]す'],
  ['傷だらけ', '傷[きず]だらけ'],
  ['泥だらけ', '泥[どろ]だらけ'],
  ['洗いたて', '洗[あら]いたて'],
  ['炊きたて', '炊[た]きたて'],
  ['一年中', '一年中[いちねんじゅう]'],
  ['世界中', '世界中[せかいじゅう]'],
  ['高くなる', '高[たか]くなる'],
  ['悪くなる', '悪[わる]くなる'],
  ['議論する', '議論[ぎろん]する'],
  ['判断する', '判断[はんだん]する'],
  ['決定する', '決定[けってい]する'],
  ['実感する', '実感[じっかん]する'],
  ['対立する', '対立[たいりつ]する'],
  ['設計する', '設計[せっけい]する'],
  ['お待ち', 'お待[ま]ち'],
  ['お書き', 'お書[か]き'],
  ['ご協力', 'ご協力[きょうりょく]'],
  ['ご確認', 'ご確認[かくにん]'],
  ['ご連絡', 'ご連絡[れんらく]'],
  ['私なんて', '私[わたし]なんて'],
  ['今こそ', '今[いま]こそ'],
  ['彼にこそ', '彼[かれ]にこそ'],
  ['心強い', '心強[こころづよ]い'],
  ['休めない', '休[やす]めない'],
  ['伝える', '伝[つた]える'],
  ['定める', '定[さだ]める'],
  ['到着し', '到着[とうちゃく]し'],
  ['呼ばれる', '呼[よ]ばれる'],
  ['待たれる', '待[ま]たれる'],
  ['困った', '困[こま]った'],
  ['困る', '困[こま]る'],
  ['無理だ', '無理[むり]だ'],
  ['争う', '争[あらそ]う'],
  ['作る', '作[つく]る'],
  ['出す', '出[だ]す'],
  ['出る', '出[で]る'],
  ['分かり', '分[わ]かり'],
  ['分かる', '分[わ]かる'],
  ['決まり', '決[き]まり'],
  ['決まる', '決[き]まる'],
  ['上がる', '上[あ]がる'],
  ['下がる', '下[さ]がる'],
  ['戻る', '戻[もど]る'],
  ['待つ', '待[ま]つ'],
  ['書く', '書[か]く'],
  ['知る', '知[し]る'],
  ['直す', '直[なお]す'],
  ['座る', '座[すわ]る'],
  ['開ける', '開[あ]ける'],
  ['終える', '終[お]える'],
  ['考える', '考[かんが]える'],
  ['驚いた', '驚[おどろ]いた'],
  ['合う', '合[あ]う'],
  ['違う', '違[ちが]う'],
  ['言える', '言[い]える'],
  ['言い', '言[い]い'],
  ['話し', '話[はな]し'],
  ['持ち', '持[も]ち'],
  ['申し', '申[もう]し'],
  ['引っ', '引[ひ]っ'],
  ['安い', '安[やす]い'],
  ['広い', '広[ひろ]い'],
  ['広く', '広[ひろ]く'],
  ['低い', '低[ひく]い'],
  ['暑い', '暑[あつ]い'],
  ['痛い', '痛[いた]い'],
  ['眠い', '眠[ねむ]い'],
  ['多い', '多[おお]い'],
  ['多くの', '多[おお]くの'],
  ['疲れ', '疲[つか]れ'],
  ['通り', '通[とお]り'],
  ['に加え', 'に加[くわ]え'],
  ['に基づき', 'に基[もと]づき'],
  ['に比べ', 'に比[くら]べ'],
  ['に沿い', 'に沿[そ]い'],
  ['必ず', '必[かなら]ず'],
  ['仮に', '仮[かり]に'],
  ['誰でも', '誰[だれ]でも'],
  ['誰が', '誰[だれ]が'],
  ['何を', '何[なに]を'],
  ['何度', '何度[なんど]'],
  ['一番', '一番[いちばん]'],
  ['一方', '一方[いっぽう]'],
  ['一年', '一年[いちねん]'],
  ['全部', '全部[ぜんぶ]'],
  ['先生', '先生[せんせい]'],
  ['課長', '課長[かちょう]'],
  ['部長', '部長[ぶちょう]'],
  ['社長', '社長[しゃちょう]'],
  ['友達', '友達[ともだち]'],
  ['部屋', '部屋[へや]'],
  ['場所', '場所[ばしょ]'],
  ['問題', '問題[もんだい]'],
  ['方針', '方針[ほうしん]'],
  ['科目', '科目[かもく]'],
  ['道具', '道具[どうぐ]'],
  ['選択', '選択[せんたく]'],
  ['試験', '試験[しけん]'],
  ['聴解', '聴解[ちょうかい]'],
  ['読解', '読解[どっかい]'],
  ['去年', '去年[きょねん]'],
  ['口コミ', '口[くち]コミ'],
  ['私', '私[わたし]'],
  ['彼', '彼[かれ]'],
  ['人', '人[ひと]'],
  // Final verified inline prose phrases
  ['お世話になっております', 'お世[せ]話[わ]になっております'],
  ['行ってきり戻ってこない', '行[い]ったきり戻[もど]ってこない'],
  ['行ったきり戻ってこない', '行[い]ったきり戻[もど]ってこない'],
  ['持ってさしあげましょうか', '持[も]ってさしあげましょうか'],
  ['経済の発展にしたがって', '経済[けいざい]の発展[はってん]にしたがって'],
  ['勝ちたくてしょうがない', '勝[か]ちたくてしょうがない'],
  ['案内にしたがって', '案内[あんない]にしたがって'],
  ['指示にしたがって', '指示[しじ]にしたがって'],
  ['外出しております', '外出[がいしゅつ]しております'],
  ['検証しようがない', '検証[けんしょう]しようがない'],
  ['泳ぎようがない', '泳[およ]ぎようがない'],
  ['謝ることはない', '謝[あやま]ることはない'],
  ['深まるばかりだ', '深[ふか]まるばかりだ'],
  ['失敗するものだ', '失敗[しっぱい]するものだ'],
  ['済んでください', '済[す]んでください'],
  ['無理をせずに', '無理[むり]をせずに'],
  ['ように言われた', 'ように言[い]われた'],
  ['調査によると', '調査[ちょうさ]によると'],
  ['という一つの', 'という一[ひと]つの'],
  ['と言われていた', 'と言[い]われていた'],
  ['と言っていた', 'と言[い]っていた'],
  ['出ております', '出[で]ております'],
  ['食べましょう', '食[た]べましょう'],
  ['帰りましょう', '帰[かえ]りましょう'],
  ['回りきれない', '回[まわ]りきれない'],
  ['数えきれない', '数[かぞ]えきれない'],
  ['分からない', '分[わ]からない'],
  ['分かった', '分[わ]かった'],
  ['買っておいた', '買[か]っておいた'],
  ['買っといた', '買[か]っといた'],
  ['悩んだものだ', '悩[なや]んだものだ'],
  ['案じられる', '案[あん]じられる'],
  ['延期になる', '延期[えんき]になる'],
  ['変更される', '変更[へんこう]される'],
  ['かと思えば', 'かと思[おも]えば'],
  ['に限られる', 'に限[かぎ]られる'],
  ['行けません', '行[い]けません'],
  ['疑問だらけ', '疑問[ぎもん]だらけ'],
  ['悩んだって', '悩[なや]んだって'],
  ['読んだって', '読[よ]んだって'],
  ['走ったって', '走[はし]ったって'],
  ['調べなおす', '調[しら]べなおす'],
  ['先輩方に', '先輩方[せんぱいがた]に'],
  ['成功する', '成功[せいこう]する'],
  ['勝ちたい', '勝[か]ちたい'],
  ['助けあう', '助[たす]けあう'],
  ['教えあう', '教[おし]えあう'],
  ['食べきる', '食[た]べきる'],
  ['走りきる', '走[はし]りきる'],
  ['泳げない', '泳[およ]げない'],
  ['書かれた', '書[か]かれた'],
  ['見せる', '見[み]せる'],
  ['食べる', '食[た]べる'],
  ['壊れる', '壊[こわ]れる'],
  ['広がる', '広[ひろ]がる'],
  ['頑張る', '頑張[がんば]る'],
  ['白っぽい', '白[しろ]っぽい'],
  ['幸いな', '幸[さいわ]いな'],
  ['残念だ', '残念[ざんねん]だ'],
  ['残念な', '残念[ざんねん]な'],
  ['来ない', '来[こ]ない'],
  ['降るない', '降[ふ]るない'],
  ['飲んじゃ', '飲[の]んじゃ'],
  ['飲んで', '飲[の]んで'],
  ['起こり', '起[お]こり'],
  ['に限り', 'に限[かぎ]り'],
  ['第一歩', '第一歩[だいいっぽ]'],
  ['安全面', '安全面[あんぜんめん]'],
  ['都市部', '都市部[としぶ]'],
  ['時間', '時間[じかん]'],
  ['計画', '計画[けいかく]'],
  ['経験', '経験[けいけん]'],
  ['議論', '議論[ぎろん]'],
  ['確認', '確認[かくにん]'],
  ['事実', '事実[じじつ]'],
  ['法律', '法律[ほうりつ]'],
  ['規則', '規則[きそく]'],
  ['立場', '立場[たちば]'],
  ['値段', '値段[ねだん]'],
  ['魅力', '魅力[みりょく]'],
  ['影響', '影響[えいきょう]'],
  ['希望', '希望[きぼう]'],
  ['海岸', '海岸[かいがん]'],
  ['生涯', '生涯[しょうがい]'],
  ['地方', '地方[ちほう]'],
  ['普及', '普及[ふきゅう]'],
  ['近年', '近年[きんねん]'],
  ['四季', '四季[しき]'],
  ['線路', '線路[せんろ]'],
  ['乾く', '乾[かわ]く'],
  ['勝つ', '勝[か]つ'],
  ['悩む', '悩[なや]む'],
  ['持つ', '持[も]つ'],
  ['買う', '買[か]う'],
  ['驚く', '驚[おどろ]く'],
  ['太り', '太[ふと]り'],
  ['兄', '兄[あに]'],
  ['弟', '弟[おとうと]'],
  ['道', '道[みち]'],
  ['窓', '窓[まど]'],
  ['目', '目[め]'],
  ['路', '路[ろ]'],
  ['思い出された', '思[おも]い出[だ]された'],
  ['思い出す', '思[おも]い出[だ]す'],
  ['途中まで', '途中[とちゅう]まで'],
  ['頼まれた', '頼[たの]まれた'],
  ['飽きっぽい', '飽[あ]きっぽい'],
  ['食べきれない', '食[た]べきれない'],
  ['飲みきれない', '飲[の]みきれない'],
  ['取りなおす', '取[と]りなおす'],
  ['歩く', '歩[ある]く'],
  ['今度こそ', '今度[こんど]こそ'],
  ['と一緒に', 'と一緒[いっしょ]に'],
  ['飲む', '飲[の]む'],
  ['弾けない', '弾[ひ]けない'],
  ['想定し', '想定[そうてい]し'],
  ['考え', '考[かんが]え'],
  ['減少', '減少[げんしょう]'],
  ['変更', '変更[へんこう]'],
  ['一度きり', '一度[いちど]きり'],
  ['歌う', '歌[うた]う'],
  ['送っていただいた', '送[おく]っていただいた'],
  ['泳げません', '泳[およ]げません'],
  ['使いやすさ', '使[つか]いやすさ'],
  ['連絡します', '連絡[れんらく]します'],
  ['切れちゃう', '切[き]れちゃう'],
  ['吸う', '吸[す]う'],
  ['吸って', '吸[す]って'],
  ['吸っちゃ', '吸[す]っちゃ'],
  ['吸んじゃ', '吸[す]んじゃ'],
  ['やりかけの仕事', 'やりかけの仕事[しごと]'],
  ['読みかけの本', '読[よ]みかけの本[ほん]'],
  ['壊れかける', '壊[こわ]れかける'],
  ['忘れかける', '忘[わす]れかける'],
  ['子供らしい', '子供[こども]らしい'],
  ['春らしい', '春[はる]らしい'],
  ['晴れる', '晴[は]れる'],
];

const SORTED_META_ENTRIES = [...META_FURIGANA].sort((a, b) => b[0].length - a[0].length);
const META_MAP = new Map(SORTED_META_ENTRIES);
const META_REGEX = new RegExp(
  SORTED_META_ENTRIES.map(([k]) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'),
  'gu'
);

export function annotateMeta(text) {
  if (!text) return '';
  let out = String(text);
  const placeholders = [];
  out = out.replace(/[\u4e00-\u9faf々]+(?:\[[^\]]+\])/gu, (m) => {
    placeholders.push(m);
    return `\uE000${placeholders.length - 1}\uE001`;
  });
  out = out.replace(META_REGEX, (m) => META_MAP.get(m) ?? m);
  out = out.replace(/\uE000(\d+)\uE001/gu, (_, i) => placeholders[Number(i)]);
  return out;
}

export function stripFurigana(text) {
  return String(text ?? '').replace(/==/gu, '').replace(/\[[^\]]+\]/gu, '');
}

export function toHiragana(text) {
  return String(text ?? '')
    .replace(/==/gu, '')
    .replace(/[\u4e00-\u9faf々]+\[([^\]]+)\]/gu, '$1');
}

function cleanHighlight(text) {
  return String(text ?? '').replace(/==/gu, '');
}

function cleanRelatedPatterns(contrastPair, fallbackPattern) {
  const parts = String(contrastPair ?? '')
    .replace(/お[／/]ご/gu, 'お\uE010ご')
    .split(/[／/]/u)
    .map((s) => s.replace(/\uE010/gu, '／').trim())
    .filter(Boolean);
  if (!parts.length && fallbackPattern) parts.push(fallbackPattern);
  return parts;
}

function buildStepsFromFormation(formation, pattern, lang) {
  const cleanForm = annotateMeta(formation.replace(/\s*\+\s*/g, ' + '));
  const splitIdx = cleanForm.lastIndexOf(' + ');
  const left = splitIdx > 0 ? cleanForm.slice(0, splitIdx).trim() : lang === 'en' ? 'Plain / Event form' : 'Bentuk sambungan';
  const right = splitIdx > 0 ? cleanForm.slice(splitIdx + 3).trim() : annotateMeta(pattern);
  return [
    { form: left, label: lang === 'en' ? 'Preceding form' : 'Bentuk sebelum pola' },
    { form: `==${right}==`, label: lang === 'en' ? 'Target N3 pattern' : 'Pola inti N3', focus: true },
    {
      form: lang === 'en' ? 'Main clause' : 'Klausa lanjutan',
      label: lang === 'en' ? 'Matches register & clause limit' : 'Selaras batas pakai & ragam bahasa',
    },
  ];
}

function pickPatternWritingAids(id, spec, unitVocab, lang) {
  const chosen = [];
  const seen = new Set();
  const pushAid = (ja, meaning) => {
    const clean = stripFurigana(cleanHighlight(ja)).trim();
    if (!clean || seen.has(clean) || !meaning) return;
    seen.add(clean);
    chosen.push({ ja: cleanHighlight(ja).trim(), meaning: meaning.trim() });
  };

  // 1) Pull high-relevance vocabulary directly from curated contextSignals for this pattern
  const sigList = N3_CONTEXT_SIGNALS[id]?.[lang] ?? [];
  for (const entry of sigList) {
    const m = entry.match(/^(.+?)\s*\((.+)\)$/u);
    if (m && chosen.length < 3) {
      pushAid(m[1], m[2]);
    }
  }

  // 2) Add the worked sample base form if distinct
  if (spec?.formation?.sampleBase && chosen.length < 4) {
    const firstBase = String(spec.formation.sampleBase).split(/[／/]/u)[0].trim();
    if (firstBase) {
      pushAid(firstBase, lang === 'en' ? 'sample base form' : 'contoh bentuk awal');
    }
  }

  // 3) Top up with clean unit vocabulary up to 5 chips
  const list = Array.isArray(unitVocab) ? unitVocab : [];
  for (const v of list) {
    if (chosen.length >= 5) break;
    const term = v.term || '';
    const reading = v.reading || '';
    const hasKanji = /[\u4e00-\u9faf々]/u.test(term);
    const allKanji = /^[\u4e00-\u9faf々]+$/u.test(term);
    const meaning =
      lang === 'en'
        ? (v.meaningEn || '').split(';')[0].trim()
        : (v.meaningId || v.meaningEn || '').split('/')[0].trim();
    if (!hasKanji) {
      pushAid(term, meaning);
    } else if (allKanji && reading) {
      pushAid(`${term}[${reading}]`, meaning);
    }
  }
  return chosen;
}

function buildFormationClinicQA(cw, lang) {
  const [aJa, aId, aEn, bJa, bId, bEn] = cw.qa;
  const isId = lang === 'id';
  return [
    { speaker: 'A', ja: aJa, translation: isId ? aId : aEn },
    { speaker: 'B', ja: bJa, translation: isId ? bId : bEn },
  ];
}

/**
 * Compile one authored N3 pattern spec into:
 *  - lessonObj: { id, unitId, ..., teaching: { id, en }, questions: [...] }
 *  - guides: { id: GrammarGuideData, en: GrammarGuideData }
 */
export function buildAuthoredN3Pattern(spec, canonical, unitVocab = []) {
  const id = spec.id;
  const cw = N3_COPYWRITING[id];
  if (!cw) {
    throw new Error(`Missing N3_COPYWRITING entry for ${id}`);
  }
  const unitId = canonical.unitId;
  const pattern = canonical.pattern;
  const patternAnn = annotateMeta(pattern);
  const formationAnn = annotateMeta(canonical.formation);
  const contrastList = cleanRelatedPatterns(canonical.contrastPair);
  const primaryContrast = contrastList[0] ?? '〜こと';
  const primaryContrastAnn = annotateMeta(primaryContrast);
  const registerId = canonical.register || 'Netral (lisan & tulisan)';
  const registerEn = REGISTER_EN[registerId] ?? registerId;
  const constraintId = annotateMeta(canonical.clauseConstraint || '');
  const strandId = STRAND_ID[canonical.strand] ?? canonical.strand;
  const strandEn = canonical.strand;

  const sentPlain = cleanHighlight(spec.sentence.ja);
  const dialAPlain = cleanHighlight(spec.dialogue.aJa);
  const dialBPlain = cleanHighlight(spec.dialogue.bJa);
  const readPlain = cleanHighlight(spec.reading.ja);
  const remPlain = cleanHighlight(spec.reminder.ja);
  const trapWrongPlain = cleanHighlight(spec.trap.wrong);
  const trapRightPlain = cleanHighlight(spec.trap.right);
  const contrastExPlain = cleanHighlight(spec.contrast.ja);

  // Build 4 interactive multi-format questions (Q1 Form MCQ, Q2 Contrast MCQ, Q3 ★ Star-Order, Q4 Production)
  const q1Opts = spec.q1.options;
  const q2Opts = spec.q2.options;
  const q3Opts = spec.q3.options;

  const questions = [
    {
      id: `${id}-Q1`,
      kind: 'mcq',
      skill: 'form',
      prompt: {
        id: spec.q1.promptId ?? `Pilih sambungan yang tepat untuk pola ${stripFurigana(pattern)}.`,
        en: spec.q1.promptEn ?? `Choose the correct connection form for ${stripFurigana(pattern)}.`,
      },
      stem: spec.q1.stem,
      options: q1Opts.map((text, idx) => ({ id: ['a', 'b', 'c', 'd'][idx], text })),
      correctOptionId: spec.q1.correct ?? 'a',
      explanation: {
        id: spec.q1.expId,
        en: spec.q1.expEn,
      },
      optionFeedback: {
        id: Object.fromEntries(q1Opts.map((_, idx) => [['a', 'b', 'c', 'd'][idx], spec.q1.fbId[idx]])),
        en: Object.fromEntries(q1Opts.map((_, idx) => [['a', 'b', 'c', 'd'][idx], spec.q1.fbEn[idx]])),
      },
    },
    {
      id: `${id}-Q2`,
      kind: 'mcq',
      skill: 'nuance',
      prompt: {
        id: spec.q2.promptId ?? `Pilih pola yang paling sesuai dengan konteks dan nuansa kalimat berikut.`,
        en: spec.q2.promptEn ?? `Choose the pattern that best matches the nuance and context.`,
      },
      stem: spec.q2.stem,
      options: q2Opts.map((text, idx) => ({ id: ['a', 'b', 'c', 'd'][idx], text })),
      correctOptionId: spec.q2.correct ?? 'a',
      explanation: {
        id: spec.q2.expId,
        en: spec.q2.expEn,
      },
      optionFeedback: {
        id: Object.fromEntries(q2Opts.map((_, idx) => [['a', 'b', 'c', 'd'][idx], spec.q2.fbId[idx]])),
        en: Object.fromEntries(q2Opts.map((_, idx) => [['a', 'b', 'c', 'd'][idx], spec.q2.fbEn[idx]])),
      },
    },
    {
      id: `${id}-Q3`,
      kind: 'star-order',
      skill: 'application',
      prompt: {
        id: 'Susun keempat potongan kalimat dengan tepat dan tentukan bagian pada tanda ★.',
        en: 'Arrange the four sentence parts correctly and identify what goes in the ★ slot.',
      },
      stem: `${spec.q3.before}　＿＿＿　＿＿＿　★＿＿＿　＿＿＿　${spec.q3.after}`,
      starOrder: {
        before: spec.q3.before,
        after: spec.q3.after,
        starSlot: spec.q3.starSlot ?? 2,
        translation: {
          id: spec.q3.transId,
          en: spec.q3.transEn,
        },
      },
      options: q3Opts.map((text, idx) => ({ id: ['a', 'b', 'c', 'd'][idx], text })),
      correctOrder: spec.q3.order,
      correctOptionId: spec.q3.order[spec.q3.starSlot ?? 2],
      explanation: {
        id: spec.q3.expId,
        en: spec.q3.expEn,
      },
      optionFeedback: {
        id: Object.fromEntries(
          q3Opts.map((text, idx) => {
            const oid = ['a', 'b', 'c', 'd'][idx];
            const pos = spec.q3.order.indexOf(oid);
            const starPos = spec.q3.starSlot ?? 2;
            const clean = stripFurigana(text);
            return [
              oid,
              pos === starPos
                ? `Tepat! 「${clean}」 berada di posisi ★ (urutan ke-${pos + 1}).`
                : `「${clean}」 berada di urutan ke-${pos + 1}, bukan pada tanda ★.`,
            ];
          }),
        ),
        en: Object.fromEntries(
          q3Opts.map((text, idx) => {
            const oid = ['a', 'b', 'c', 'd'][idx];
            const pos = spec.q3.order.indexOf(oid);
            const starPos = spec.q3.starSlot ?? 2;
            const clean = stripFurigana(text);
            return [
              oid,
              pos === starPos
                ? `Correct! 「${clean}」 belongs in the ★ slot (position ${pos + 1}).`
                : `「${clean}」 goes in position ${pos + 1}, not the ★ slot.`,
            ];
          }),
        ),
      },
    },
    {
      id: `${id}-Q4`,
      kind: 'production',
      skill: 'form',
      prompt: {
        id: spec.q4.promptId,
        en: spec.q4.promptEn,
      },
      stem: '',
      options: [],
      correctOptionId: '',
      productionKey: {
        mode: 'cued-completion',
        template: [{ before: spec.q4.before, after: spec.q4.after }],
        cues: spec.q4.cues,
        hint: {
          id: spec.q4.hintId ?? `Ikuti rumus sambungan ${stripFurigana(canonical.formation)}.`,
          en: spec.q4.hintEn ?? `Follow the formation rule: ${stripFurigana(canonical.formation)}.`,
        },
        accepted: spec.q4.accepted.flatMap((ans) => {
          const kana = toHiragana(ans);
          return kana !== ans ? [[ans], [kana]] : [[ans]];
        }),
        sample: `${spec.q4.before}${spec.q4.accepted[0]}${spec.q4.after}`,
        traps: spec.q4.trap
          ? [
              {
                patterns: Array.from(new Set([spec.q4.trap.wrong, toHiragana(spec.q4.trap.wrong)])),
                feedback: {
                  id: spec.q4.trap.fbId,
                  en: spec.q4.trap.fbEn,
                },
              },
            ]
          : [],
      },
      explanation: {
        id: spec.q4.expId,
        en: spec.q4.expEn,
      },
    },
  ];

  // Build bilingual teaching payload (used by LearnStore / legacy fallback)
  const teaching = {
    id: {
      goal: cw.mHead[0],
      situation: spec.meaning.leadId,
      meaning: spec.meaning.leadId,
      formation: {
        steps: [
          {
            from: cleanHighlight(spec.formation.sampleBase),
            to: cleanHighlight(spec.formation.sampleFormed),
            note: spec.formation.noteId,
          },
        ],
        rows: [
          {
            base: cleanHighlight(spec.formation.sampleBase),
            formed: cleanHighlight(spec.formation.sampleFormed),
            note: spec.formation.noteId,
          },
          spec.formation.secondRow
            ? {
                base: cleanHighlight(spec.formation.secondRow[0]),
                formed: cleanHighlight(spec.formation.secondRow[1]),
                note: spec.formation.secondRow[2],
              }
            : {
                base: patternAnn,
                formed: remPlain,
                note: spec.reminder.id,
              },
        ],
        note: canonical.clauseConstraint || spec.formation.noteId,
      },
      examples: [
        {
          kind: 'sentence',
          context: spec.sentence.labelId ?? 'Kalimat inti',
          ja: sentPlain,
          translation: spec.sentence.id,
          note: spec.sentence.noteId,
        },
        {
          kind: 'dialogue',
          context: spec.dialogue.labelId ?? 'Percakapan singkat',
          ja: `A: ${dialAPlain}\nB: ${dialBPlain}`,
          translation: `A: ${spec.dialogue.aId}\nB: ${spec.dialogue.bId}`,
          note: spec.dialogue.noteId,
        },
        {
          kind: 'reading',
          context: spec.reading.labelId ?? 'Bacaan singkat',
          ja: readPlain,
          translation: spec.reading.id,
          note: spec.reading.noteId,
        },
      ],
      usage: {
        when: spec.meaning.leadId,
        nuance: canonical.clauseConstraint || spec.contrast.takeawayId,
      },
      mistakes: [
        {
          wrong: trapWrongPlain,
          right: trapRightPlain,
          reason: spec.trap.reasonId,
          kind: 'form',
        },
      ],
      contrast: {
        title: `${stripFurigana(pattern)} vs ${stripFurigana(primaryContrast)}`,
        left: {
          ja: sentPlain,
          translation: spec.sentence.id,
          note: spec.contrast.leftNoteId ?? canonical.meaningId,
        },
        right: {
          ja: contrastExPlain,
          translation: spec.contrast.id,
          note: spec.contrast.rightNoteId,
        },
        takeaway: spec.contrast.takeawayId,
      },
      summary: [
        `Rumus: ${canonical.formation}.`,
        `いいかえ: ${stripFurigana(spec.paraphrase.ja)}.`,
        canonical.clauseConstraint || spec.contrast.takeawayId,
      ],
      production: {
        prompt: spec.writing?.promptId ?? `Tulis satu kalimat singkat memakai ${stripFurigana(pattern)} sesuai situasimu sendiri.`,
        sample: remPlain,
        translation: spec.reminder.id,
        note: `Pastikan sambungan sebelum ${stripFurigana(pattern)} sesuai rumus (${canonical.formation}).`,
      },
    },
    en: {
      goal: cw.mHead[1],
      situation: spec.meaning.leadEn,
      meaning: spec.meaning.leadEn,
      formation: {
        steps: [
          {
            from: cleanHighlight(spec.formation.sampleBase),
            to: cleanHighlight(spec.formation.sampleFormed),
            note: spec.formation.noteEn,
          },
        ],
        rows: [
          {
            base: cleanHighlight(spec.formation.sampleBase),
            formed: cleanHighlight(spec.formation.sampleFormed),
            note: spec.formation.noteEn,
          },
          spec.formation.secondRow
            ? {
                base: cleanHighlight(spec.formation.secondRow[0]),
                formed: cleanHighlight(spec.formation.secondRow[1]),
                note: spec.formation.secondRow[3],
              }
            : {
                base: patternAnn,
                formed: remPlain,
                note: spec.reminder.en,
              },
        ],
        note: spec.formation.constraintEn || spec.formation.noteEn,
      },
      examples: [
        {
          kind: 'sentence',
          context: spec.sentence.labelEn ?? 'Core sentence',
          ja: sentPlain,
          translation: spec.sentence.en,
          note: spec.sentence.noteEn,
        },
        {
          kind: 'dialogue',
          context: spec.dialogue.labelEn ?? 'Short conversation',
          ja: `A: ${dialAPlain}\nB: ${dialBPlain}`,
          translation: `A: ${spec.dialogue.aEn}\nB: ${spec.dialogue.bEn}`,
          note: spec.dialogue.noteEn,
        },
        {
          kind: 'reading',
          context: spec.reading.labelEn ?? 'Short reading',
          ja: readPlain,
          translation: spec.reading.en,
          note: spec.reading.noteEn,
        },
      ],
      usage: {
        when: spec.meaning.leadEn,
        nuance: spec.formation.constraintEn || spec.contrast.takeawayEn,
      },
      mistakes: [
        {
          wrong: trapWrongPlain,
          right: trapRightPlain,
          reason: spec.trap.reasonEn,
          kind: 'form',
        },
      ],
      contrast: {
        title: `${stripFurigana(pattern)} vs ${stripFurigana(primaryContrast)}`,
        left: {
          ja: sentPlain,
          translation: spec.sentence.en,
          note: spec.contrast.leftNoteEn ?? canonical.objectiveEn,
        },
        right: {
          ja: contrastExPlain,
          translation: spec.contrast.en,
          note: spec.contrast.rightNoteEn,
        },
        takeaway: spec.contrast.takeawayEn,
      },
      summary: [
        `Formula: ${canonical.formation}.`,
        `Simple JP: ${stripFurigana(spec.paraphrase.ja)}.`,
        spec.formation.constraintEn || spec.contrast.takeawayEn,
      ],
      production: {
        prompt: spec.writing?.promptEn ?? `Write one natural sentence using ${stripFurigana(pattern)} about your own experience.`,
        sample: remPlain,
        translation: spec.reminder.en,
        note: `Check that the connection before ${stripFurigana(pattern)} matches ${canonical.formation}.`,
      },
    },
  };

  // Build bilingual Grammar v3 guides
  const buildGuide = (lang) => {
    const isId = lang === 'id';
    const aids = pickPatternWritingAids(id, spec, unitVocab, lang);
    const steps = buildStepsFromFormation(canonical.formation, pattern, lang);
    const contextSignals = N3_CONTEXT_SIGNALS[id]?.[lang];
    const visual = N3_VISUAL_DIAGRAMS[id]?.[lang];
    const writingGuide = N3_WRITING_GUIDES[id];
    const workedParts =
      spec.tokens.length === 3
        ? spec.tokens.map((t) => t[0])
        : undefined;
    const workedTranslation = (() => {
      if (!workedParts) return undefined;
      const norm = (s) => stripFurigana(cleanHighlight(s)).replace(/[。、！？\s・…]/g, '');
      const joined = norm(workedParts.join(''));
      const candidates = [
        [norm(spec.sentence.ja), isId ? spec.sentence.id : spec.sentence.en],
        [norm(spec.reminder.ja), isId ? spec.reminder.id : spec.reminder.en],
        [norm(spec.beforeAfter.afterJa), isId ? spec.beforeAfter.afterId : spec.beforeAfter.afterEn],
      ];
      for (const [jaNorm, tr] of candidates) {
        if (jaNorm && (jaNorm.includes(joined) || joined.includes(jaNorm))) return tr;
      }
      return spec.tokens.map((t) => (isId ? t[3] : t[4])).join(' · ');
    })();

    const related = contrastList.map((pat) => ({
      ja: annotateMeta(pat),
      meaning: lookupRelatedMeaning(pat, lang),
    }));

    return {
      id,
      strandLabel: isId ? strandId : strandEn,
      meaning: {
        heading: isId ? cw.mHead[0] : cw.mHead[1],
        lead: annotateMeta(isId ? spec.meaning.leadId : spec.meaning.leadEn),
        paraphrase: {
          label: isId ? 'いいかえ · Bahasa Jepang Sederhana' : 'いいかえ · Simple Japanese',
          ja: spec.paraphrase.ja,
          translation: isId ? spec.paraphrase.id : spec.paraphrase.en,
        },
        ...(visual
          ? { visual }
          : {
              beforeAfter: {
                beforeLabel: isId ? 'Versi biasa (sehari-hari)' : 'Plain version',
                beforeText: spec.beforeAfter.beforeJa,
                beforeIsJapanese: true,
                beforeSub: annotateMeta(isId ? spec.beforeAfter.beforeId : spec.beforeAfter.beforeEn),
                afterLabel: isId ? `Dengan ${stripFurigana(pattern)}` : `With ${stripFurigana(pattern)}`,
                afterJa: spec.beforeAfter.afterJa,
                afterSub: annotateMeta(isId ? spec.beforeAfter.afterId : spec.beforeAfter.afterEn),
              },
            }),
        breakdownTitle: isId ? cw.bd[0] : cw.bd[1],
        tokens: spec.tokens.map(([ja, roleId, roleEn, litId, litEn, focus]) => ({
          ja,
          role: isId ? roleId : roleEn,
          literal: isId ? litId : litEn,
          ...(focus ? { focus: true } : {}),
        })),
        ...(contextSignals?.length ? { contextSignals } : {}),
      },
      formation: {
        heading: annotateMeta(isId ? cw.fHead[0] : cw.fHead[1]),
        lead: annotateMeta(isId ? spec.formation.noteId : spec.formation.noteEn),
        chainTitle: isId ? 'Alur sambungan & contoh kalimat' : 'Connection flow & worked example',
        chainKind: 'formula',
        steps,
        ...(workedParts ? { workedParts, workedTranslation } : {}),
        tables: [
          {
            heading: isId ? `Aturan sambungan ${patternAnn}` : `How to form ${patternAnn}`,
            headers: isId ? ['Bentuk awal', 'Hasil sambungan', 'Catatan'] : ['Starting form', 'Formed expression', 'Note'],
            rows: [
              {
                cells: [
                  spec.formation.sampleBase,
                  spec.formation.sampleFormed,
                  annotateMeta(isId ? spec.formation.noteId : spec.formation.noteEn),
                ],
                jaCols: [0, 1],
                badge: { text: isId ? 'Pola inti' : 'Core form', tone: 'mint' },
              },
              ...(spec.formation.secondRow
                ? [
                    {
                      cells: [
                        spec.formation.secondRow[0],
                        spec.formation.secondRow[1],
                        annotateMeta(isId ? spec.formation.secondRow[2] : spec.formation.secondRow[3]),
                      ],
                      jaCols: [0, 1],
                      badge: { text: isId ? 'Variasi' : 'Variant', tone: 'sand' },
                    },
                  ]
                : []),
              {
                cells: [
                  patternAnn,
                  spec.reminder.ja,
                  annotateMeta(isId ? `Ragam: ${registerId}` : `Register: ${registerEn}`),
                ],
                jaCols: [0, 1],
                badge: { text: isId ? 'Kalimat patokan' : 'Anchor line', tone: 'sky' },
              },
            ],
          },
        ],
        constraintNote: annotateMeta(
          isId
            ? `**Batas pakai (Penting):** ${constraintId || spec.contrast.takeawayId}`
            : `**Usage limit (Key):** ${spec.formation.constraintEn || spec.contrast.takeawayEn}`
        ),
        qa: buildFormationClinicQA(cw, lang),
      },
      examples: {
        heading: isId ? cw.eHead[0] : cw.eHead[1],
        lead: annotateMeta(isId ? cw.eLead[0] : cw.eLead[1]),
        sentence: {
          label: isId ? (spec.sentence.labelId ?? 'Kalimat · Pemakaian inti') : (spec.sentence.labelEn ?? 'Sentence · Core usage'),
          ja: spec.sentence.ja,
          translation: isId ? spec.sentence.id : spec.sentence.en,
          note: annotateMeta(isId ? spec.sentence.noteId : spec.sentence.noteEn),
        },
        dialogue: {
          label: isId ? (spec.dialogue.labelId ?? 'Percakapan · Situasi nyata') : (spec.dialogue.labelEn ?? 'Conversation · Everyday context'),
          turns: [
            { speaker: 'A', ja: spec.dialogue.aJa, translation: isId ? spec.dialogue.aId : spec.dialogue.aEn },
            { speaker: 'B', ja: spec.dialogue.bJa, translation: isId ? spec.dialogue.bId : spec.dialogue.bEn },
          ],
          note: annotateMeta(isId ? spec.dialogue.noteId : spec.dialogue.noteEn),
        },
        reading: {
          label: isId ? (spec.reading.labelId ?? 'Bacaan singkat · Konteks unit') : (spec.reading.labelEn ?? 'Short reading · Unit context'),
          ja: spec.reading.ja,
          translation: isId ? spec.reading.id : spec.reading.en,
          note: annotateMeta(isId ? spec.reading.noteId : spec.reading.noteEn),
        },
        comparison: {
          heading: isId
            ? `Perbandingan · ${patternAnn} vs ${primaryContrastAnn}`
            : `Comparison · ${patternAnn} vs ${primaryContrastAnn}`,
          columns: [
            { label: patternAnn, tone: 'mint' },
            { label: primaryContrastAnn, tone: 'sky' },
          ],
          rows: [
            {
              aspect: isId ? 'Fokus makna' : 'Primary focus',
              cells: [
                annotateMeta(isId ? (spec.contrast.leftNoteId ?? canonical.meaningId) : (spec.contrast.leftNoteEn ?? canonical.objectiveEn)),
                annotateMeta(isId ? spec.contrast.rightNoteId : spec.contrast.rightNoteEn),
              ],
            },
            {
              aspect: isId ? 'Contoh kalimat' : 'Example',
              cells: [spec.sentence.ja, spec.contrast.ja],
              ja: true,
            },
          ],
        },
        traps: [
          {
            kind: 'error',
            badge: isId ? 'Salah sambungan / pakai' : 'Common error',
            wrong: spec.trap.wrong,
            right: spec.trap.right,
            reason: annotateMeta(isId ? spec.trap.reasonId : spec.trap.reasonEn),
            stacked: true,
          },
          {
            kind: 'boundary',
            badge: isId ? cw.bTrap[0] : cw.bTrap[1],
            wrong: cw.bTrap[2],
            right: cw.bTrap[3],
            reason: annotateMeta(isId ? cw.bTrap[4] : cw.bTrap[5]),
            stacked: true,
          },
        ],
      },
      writing: {
        heading: isId ? cw.wHead[0] : cw.wHead[1],
        prompt: isId
          ? (spec.writing?.promptId ?? writingGuide?.promptId ?? `Gunakan ${patternAnn} untuk menggambarkan pengalaman atau pendapatmu sendiri.`)
          : (spec.writing?.promptEn ?? writingGuide?.promptEn ?? `Use ${patternAnn} to describe your own experience or opinion.`),
        starter: isId
          ? (spec.writing?.starter ?? writingGuide?.starterId ?? `${patternAnn}…`)
          : (spec.writing?.starter ?? writingGuide?.starterEn ?? `${patternAnn}…`),
        aids:
          aids.length >= 2
            ? aids
            : [
                { ja: cleanHighlight(spec.formation.sampleBase), meaning: isId ? 'kata dasar' : 'base word' },
                { ja: cleanHighlight(spec.formation.sampleFormed), meaning: isId ? 'bentuk pola' : 'target form' },
              ],
        placeholder: isId
          ? `Contoh: ${stripFurigana(remPlain)}`
          : `Example: ${stripFurigana(remPlain)}`,
        rubric: isId
          ? [
              `Sambungan sebelum ==${patternAnn}== mengikuti rumus (${formationAnn}).`,
              `Klausa belakang sesuai batas pakai dan ragam bahasa (${registerId}).`,
              `Makna kalimat sesuai dengan nuansa ${patternAnn}, bukan tertukar dengan ${primaryContrastAnn}.`,
            ]
          : [
              `The form before ==${patternAnn}== follows the formula (${formationAnn}).`,
              `The main clause respects usage limits and register (${registerEn}).`,
              `The nuance fits ${patternAnn} rather than ${primaryContrastAnn}.`,
            ],
      },
      cheatSheet: {
        rules: [
          { key: isId ? 'Rumus' : 'Formula', value: formationAnn, isJa: false },
          { key: 'いいかえ', value: spec.paraphrase.ja, isJa: true },
          { key: 'Register', value: isId ? registerId : registerEn },
          { key: isId ? 'Pola sejenis' : 'Compare with', value: annotateMeta(canonical.contrastPair || primaryContrast) },
        ],
        exceptionTitle: isId ? 'Jangan sampai tertukar' : 'Watch the boundary',
        exceptionBody: annotateMeta(
          isId
            ? constraintId || spec.contrast.takeawayId
            : spec.formation.constraintEn || spec.contrast.takeawayEn
        ),
        reminder: {
          ja: spec.reminder.ja,
          translation: isId ? spec.reminder.id : spec.reminder.en,
        },
        relatedTitle: isId ? 'Pola terkait lainnya' : 'Related patterns',
        related,
      },
      practiceLead: isId
        ? `Latih sambungan bentuk, pembedaan dengan ${primaryContrastAnn}, susunan kalimat ★, hingga melengkapi kalimat aktif.`
        : `Practice form accuracy, contrast with ${primaryContrastAnn}, ★ sentence ordering, and active sentence completion.`,
    };
  };

  const lesson = {
    id,
    unitId,
    pattern,
    formation: canonical.formation,
    strand: canonical.strand,
    track: canonical.track,
    prerequisite: primaryContrast,
    objectiveEn: canonical.objectiveEn,
    title: {
      id: cw.title[0],
      en: cw.title[1],
    },
    explanation: {
      id: `${/[.!?。]$/.test(cw.mHead[0].trim()) ? cw.mHead[0].trim() : `${cw.mHead[0].trim()}.`} ${stripFurigana(spec.meaning.leadId)}`,
      en: `${/[.!?。]$/.test(cw.mHead[1].trim()) ? cw.mHead[1].trim() : `${cw.mHead[1].trim()}.`} ${stripFurigana(spec.meaning.leadEn)}`,
    },
    pitfalls: {
      id: [spec.trap.reasonId, canonical.clauseConstraint || spec.contrast.takeawayId],
      en: [spec.trap.reasonEn, spec.formation.constraintEn || spec.contrast.takeawayEn],
    },
    examples: {
      id: [
        { ja: sentPlain, translation: spec.sentence.id },
        { ja: dialBPlain, translation: spec.dialogue.bId },
        { ja: remPlain, translation: spec.reminder.id },
      ],
      en: [
        { ja: sentPlain, translation: spec.sentence.en },
        { ja: dialBPlain, translation: spec.dialogue.bEn },
        { ja: remPlain, translation: spec.reminder.en },
      ],
    },
    teaching,
    questions,
  };

  return {
    lesson,
    guides: {
      id: buildGuide('id'),
      en: buildGuide('en'),
    },
  };
}
