// サイト共通設定・実在YouTubeチャンネル棚・動画データ
export const SITE_CONFIG = {
  siteName: "なぜの標本室",
  siteSub: "世の中の「なぜ？」を集めて解き明かす",
  // Google Apps Script WebアプリURL または Cloudflare Worker Webhook URL を1行入れると外部送信が有効になります
  formWebhookUrl: "",
  contactEmailUser: "naze.hyohon",
  contactEmailDomain: "gmail.com"
};

export const CHANNELS = [
  {
    id: "all",
    name: "すべての棚（総合）",
    channelTitle: "なぜの標本室【全チャンネル総合窓口】",
    badge: "全ジャンル横断募集",
    color: "#1d2545",
    youtubeUrl: "#videos",
    desc: "お金・歴史と世界・AIと技術・犬猫と生き物まで、届いた「なぜ？」を各ジャンルの専門YouTubeチャンネルで解き明かします。",
    examples: [
      "どうして980円は1,000円よりずっと安く見えるの？",
      "なぜ緑色なのに日本では『青信号』と呼ぶの？",
      "なぜパソコンのメモリは10GBではなく8GB・16GB・32GBなの？",
      "なぜ猫は狭い箱を見つけると無理やり入ってしまうの？"
    ]
  },
  {
    id: "money",
    name: "お金・確率のなぜ",
    channelTitle: "数字でわかる老後とお金",
    badge: "お金・制度・1,000人検証",
    color: "#1f513b",
    youtubeUrl: "https://www.youtube.com/channel/UCmv2bKPUyfDLP_nE6xxKXaw",
    desc: "値段の裏側、税金や老後のお金、「1,000人が1年間続けたらどうなる？」を数字と実験データで確かめるチャンネル。",
    examples: [
      "なぜお店は1,000円ではなく980円にするの？",
      "期待値プラスの選択を1,000人が1年続けたら全員勝てるの？",
      "なぜ給料から税金が先に引かれるしくみになったの？"
    ]
  },
  {
    id: "history",
    name: "歴史・世界のなぜ",
    channelTitle: "世界の分かれ道",
    badge: "歴史・地図・社会の分岐点",
    color: "#a83825",
    youtubeUrl: "https://www.youtube.com/channel/UC1GWePZ1VTmda0G6cI83SOQ",
    desc: "国境や巨大都市の謎、昔から残る言葉や決まりが「いつ・どこで分かれたのか」を地図と資料でたどるチャンネル。",
    examples: [
      "なぜ緑色なのに日本では『青信号』と呼ぶようになったの？",
      "なぜ誰も住んでいない巨大マンション群が生まれるの？",
      "なぜ運河ひとつが国の命綱になるの？"
    ]
  },
  {
    id: "tech",
    name: "AI・技術・道具のなぜ",
    channelTitle: "AIのなぜ研究所【ゆっくり解説】",
    badge: "AI・PC・身近な技術",
    color: "#7a4f1b",
    youtubeUrl: "https://www.youtube.com/channel/UC4os3rLsfLXwVcQbBgpKx4Q",
    desc: "手元のパソコンや最新AIのしくみ、「なぜメモリはこの数字？」「高いPCは何が違う？」をわかりやすく分解するチャンネル。",
    examples: [
      "なぜパソコンやAIのメモリは10や20ではなく8・16・32GBなの？",
      "手元の16GBパソコンでも賢いAIが動くようになったのはなぜ？",
      "メモリが高い時期にミニPCを買うとどこに差が出るの？"
    ]
  },
  {
    id: "animal",
    name: "犬猫・生き物のなぜ",
    channelTitle: "ねこいぬ日和（＆どうぶつ日和）",
    badge: "犬猫・動物のふしぎ",
    color: "#342c63",
    youtubeUrl: "https://www.youtube.com/channel/UCMBmC8I6iJjc_3SfPpYWXOw",
    subYoutubeUrl: "https://www.youtube.com/channel/UCLHZdEJl4Xh2UH0CeudHjOg",
    subChannelTitle: "どうぶつ日和",
    desc: "「なぜ猫は狭い箱に入る？」「なぜ犬は首をかしげる？」など、犬猫や動物たちの愛おしい行動の理由と日常を届けるチャンネル。",
    examples: [
      "なぜ猫は小さすぎる箱にも無理やり入ろうとするの？",
      "なぜ犬は人の言葉を聞くとき首をかしげるの？",
      "なぜ猫はパソコンのキーボードの上にばかり乗ってくるの？"
    ]
  }
];

// 姉妹ストーリーチャンネル（フッター・案内ページ連携）
export const SISTER_CHANNELS = [
  {
    title: "朝7ほのぼのスマイル2ch風",
    desc: "人と犬猫の心温まる物語を毎日お届けするストーリーチャンネル",
    url: "https://www.youtube.com/channel/UCKBPONafRJB_i9t6yJBtm-Q"
  },
  {
    title: "どうぶつ日和",
    desc: "世界の動物たちの珍行動と癒やしを集めた姉妹チャンネル",
    url: "https://www.youtube.com/channel/UCLHZdEJl4Xh2UH0CeudHjOg"
  },
  {
    title: "AI漫画アニメ",
    desc: "仕事・働き方・家族の分かれ道を描く漫画ドラマチャンネル",
    url: "https://www.youtube.com/channel/UCH-Os4ccA5eTMiL0niN2big"
  }
];

export const VIDEOS = [
  {
    id: "ep01-money-980",
    num: 1,
    pub: "2026.12.13",
    channel: "money",
    q: "なぜ「980円」ばかりなのか",
    sub: "たった20円の違いなのに、脳が「1桁ちがう」と錯覚する左端の数字の罠",
    lead: "1,000円の値札を980円に替えると、実際の差は2%なのに売り上げが大きく動きます。『数字でわかる老後とお金』向け3Dミニチュア紙面ショート第1号。",
    videoSrc: "videos/ep01_money_980yen.mp4",
    youtubeWatchUrl: "https://www.youtube.com/channel/UCmv2bKPUyfDLP_nE6xxKXaw",
    thumb: "thumbs/ep01_money_980yen.png",
    isDemo: true,
    sources: "Thomas & Morwitz (2005) Journal of Consumer Research『Penny Wise and Pound Foolish: The Left-Digit Effect in Price Cognition』"
  },
  {
    id: "ep02-history-signal",
    num: 2,
    pub: "2026.12.13",
    channel: "history",
    q: "緑色なのに、なぜ「青信号」？",
    sub: "昭和5年の新聞記事と、昔の日本語の「青」が持っていた広い守備範囲",
    lead: "1930年に日本初の自動信号機が置かれた時、法律は「緑色燈」だったのに新聞が「青信号」と報じた理由と、国際基準ギリギリの青緑レンズに変わった歴史。『世界の分かれ道』向け3D紙面ショート。",
    videoSrc: "videos/ep02_history_signal.mp4",
    youtubeWatchUrl: "https://www.youtube.com/channel/UC1GWePZ1VTmda0G6cI83SOQ",
    thumb: "thumbs/ep02_history_signal.png",
    isDemo: true,
    sources: "昭和5年（1930年）日比谷交差点信号機設置記録・道路交通法施行令・CIE/JIS安全色規格"
  },
  {
    id: "ep03-tech-ram",
    num: 3,
    pub: "2026.12.13",
    channel: "tech",
    q: "なぜメモリは「8・16・32」なのか",
    sub: "10GBや20GBが作られない、コンピュータの「2択スイッチ」のしくみ",
    lead: "パソコンやAI用のメモリがキリのいい10や20にならないのは、電気のONとOFFで住所を振る「2の掛け算」で回路が並んでいるから。『AIのなぜ研究所』向け3D紙面ショート。",
    videoSrc: "videos/ep03_tech_ram.mp4",
    youtubeWatchUrl: "https://www.youtube.com/channel/UC4os3rLsfLXwVcQbBgpKx4Q",
    thumb: "thumbs/ep03_tech_ram.png",
    isDemo: true,
    sources: "JEDEC半導体メモリ規格・2進数アドレス空間（2^n バイト設計）"
  },
  {
    id: "ep04-animal-catbox",
    num: 4,
    pub: "2026.12.13",
    channel: "animal",
    q: "猫はなぜ狭い箱に無理やり入る？",
    sub: "遊んでいるのではなく、四方を壁に囲まれるとストレスが急減する本能",
    lead: "保護施設の新入り猫に「箱あり」と「箱なし」を用意したオランダ・ユトレヒト大学の実験では、箱がある猫の方がずっと早く落ち着きました。『ねこいぬ日和』向け3D紙面ショート。",
    videoSrc: "videos/ep04_animal_catbox.mp4",
    youtubeWatchUrl: "https://www.youtube.com/channel/UCMBmC8I6iJjc_3SfPpYWXOw",
    thumb: "thumbs/ep04_animal_catbox.png",
    isDemo: true,
    sources: "Vinke, Godijn & van der Leij (2014) Applied Animal Behaviour Science『Will a hiding box provide stress reduction for shelter cats?』"
  },
  {
    id: "yt-history-ghosttown",
    num: 5,
    pub: "2026.12.06",
    channel: "history",
    q: "誰も住まない巨大マンション群の謎",
    sub: "なぜ中国に巨大なゴーストタウンが大量に生まれたのか",
    lead: "『世界の分かれ道』で公開中のショート解説。地方財政と不動産開発が作り出した無人都市のしくみを解き明かします。",
    youtubeWatchUrl: "https://www.youtube.com/shorts/sMc4y23qa_8",
    thumb: "",
    sources: "『世界の分かれ道』公開動画（sMc4y23qa_8）"
  },
  {
    id: "yt-money-monte",
    num: 6,
    pub: "2026.12.11",
    channel: "money",
    q: "「必勝法」を1,000人が1年続けたら？",
    sub: "モンテカルロ法で本当に全員が勝てるのかを1,000人シミュレーション",
    lead: "『数字でわかる老後とお金』で公開中の検証動画。頭では勝てそうに見える賭け方を1,000人規模で回したときに現れる資金上限の壁。",
    youtubeWatchUrl: "https://www.youtube.com/watch?v=r1XpArA64FM",
    thumb: "",
    sources: "『数字でわかる老後とお金』公開動画（r1XpArA64FM）"
  },
  {
    id: "yt-tech-qwen",
    num: 7,
    pub: "2026.12.11",
    channel: "tech",
    q: "自宅のPCで動くAIはどこまで来た？",
    sub: "最新ローカルAIモデルで手元のパソコンに起きている変化",
    lead: "『AIのなぜ研究所【ゆっくり解説】』で公開中の解説動画。クラウドに頼らず手元のPCでAIを動かす条件と実用ラインを整理します。",
    youtubeWatchUrl: "https://www.youtube.com/watch?v=CxlscyhMtMk",
    thumb: "",
    sources: "『AIのなぜ研究所【ゆっくり解説】』公開動画（CxlscyhMtMk）"
  },
  {
    id: "yt-animal-nekoinu",
    num: 8,
    pub: "2026.12.11",
    channel: "animal",
    q: "大型犬と子豚が出会った想定外の反応",
    sub: "バーニーズ・マウンテン・ドッグが見せた優しさと動物たちの日常",
    lead: "『ねこいぬ日和』で公開中の動物まとめ動画。思わず笑顔になる犬猫たちの行動をたっぷり収録しています。",
    youtubeWatchUrl: "https://www.youtube.com/watch?v=isM4IIwhcwI",
    thumb: "",
    sources: "『ねこいぬ日和』公開動画（isM4IIwhcwI）"
  }
];

export const INITIAL_SUBMISSIONS = [
  { channel: "money", q: "スーパーの特売で『お一人様2点まで』と書かれると、1個でよかったのに2個買ってしまうのはなぜ？", date: "2026.12.13" },
  { channel: "history", q: "飛び地になっている市町村は、どうして隣の町と合併せずにそのまま残っているの？", date: "2026.12.12" },
  { channel: "tech", q: "パソコンのSSDは『1TB』と書いてあるのに、つなぐと931GBしか表示されないのはなぜ？", date: "2026.12.12" },
  { channel: "animal", q: "猫がパソコン作業をしている時だけキーボードの上に乗ってくるのはなぜ？", date: "2026.12.11" }
];
