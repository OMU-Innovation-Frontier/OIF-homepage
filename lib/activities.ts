interface ActivityImage {
  src: string;
  alt: string;
  caption?: string;
}

interface ActivityItem {
  date?: string;
  poster?: ActivityImage & { width: number; height: number };
  title: string;
  description: string;
  images?: ActivityImage[];
  links?: { label: string; href: string }[];
}

export interface Activity {
  slug: string;
  date: string;
  category: string;
  title: string;
  detail: string;
  reference?: { label: string; href: string };
  thumbnail?: ActivityImage;
  cover?: ActivityImage & { width: number; height: number; caption: string };
  items: ActivityItem[];
}

// 新しい順に追加。写真と資料は公開許可を確認したものだけ使う。
export const activities: Activity[] = [
  {
    slug: "pda-kyobashi-2026",
    cover: {
      src: "/images/activities/pda.webp", width: 990, height: 489,
      alt: "データ利活用やってみよう！ハッカソン2026 キックオフの告知",
      caption: "10月24日に京橋の QUINTBRIDGE で開かれた初回の告知画像です。参加募集は終了しました。",
    },
    date: "2026.10 – 12",
    category: "協力団体",
    title: "データ利活用やってみよう！ハッカソン2026",
    detail: "大阪公立大学が京橋で主催したハッカソンに、OIF は協力団体として全4日間参加しました。2日目にはメンバー3人がメンターを務めました。",
    items: [
      {
        title: "10月24日　キックオフ",
        description: "OIF のメンバーが登壇し、複数の資料を生成 AI に読み込ませて質問する方法と、回答の根拠を元の資料で確かめる方法を紹介しました。",
        links: [{ label: "PDA の公式イベント案内", href: "https://enjoy-pda.connpass.com/event/402438/" }],
      },
      {
        title: "10月31日　ハンズオンとチームづくり",
        description: "OIF のメンバー3人がメンターとして参加し、参加者が実際に手を動かしてアプリづくりを学ぶのを支えました。",
      },
      {
        title: "11月14日　中間発表会",
        description: "各チームが制作の途中経過を共有する中間発表会でも、OIF が運営に協力しました。",
      },
      {
        title: "12月5日　成果発表会",
        description: "参加チームが制作したアプリを発表する会で、OIF のメンバーが当日の運営を手伝いました。",
      },
    ],
  },
  {
    slug: "nakamozu-2026",
    date: "2026.11 – 12",
    category: "登壇・メンター",
    title: "なかもずノーコードイベント2026",
    detail: "大阪公立大学が主催し、takeforest が企画・運営した全3回のイベントです。OIF のメンバーが5つのテーマで登壇し、メンターとして参加者の制作も支えました。",
    thumbnail: { src: "/images/activities/rag.webp", alt: "なかもずでの講演風景" },
    items: [
      {
        date: "11月5日",
        title: "RAGとコンテキスト管理",
        description: "架空のカフェの資料を使い、AI の回答がどう変わるかを実演しました。普通のチャット、資料から関連する箇所を探して答える仕組み（RAG）、手元のパソコンで動く AI を比べました。",
        images: [{ src: "/images/activities/rag.webp", alt: "資料を検索して答える仕組みを図で説明する様子" }],
      },
      {
        date: "11月26日",
        title: "ChatGPTを使った英語学習",
        description: "英作文や英会話で直したところを記録し、その記録から ChatGPT に復習問題をつくってもらう方法を紹介しました。",
        images: [{ src: "/images/activities/english.webp", alt: "英語学習のスライドを映して話す登壇者" }],
      },
      {
        date: "11月26日",
        title: "LLMを拡張して予定登録を効率化する",
        description: "ChatGPT が Notion の会議メモから日時と場所を取り出し、人が内容を確認してから Google カレンダーに登録する流れを実演しました。",
        images: [{ src: "/images/activities/calendar.webp", alt: "予定登録の自動化について話す登壇者の自己紹介" }],
      },
      {
        date: "12月3日",
        title: "AIと、まず一つ作ってみる",
        description: "議事録アプリを例に、まず録音と文字起こしだけを試し、使いながら途中要約や PDF 共有を加えていく方法を紹介しました。",
        images: [{ src: "/images/activities/prototype.webp", alt: "議事録アプリで最初に試す機能を示すスライドと登壇者" }],
      },
      {
        date: "12月3日",
        title: "AIっぽいデザインの原因",
        description: "文章やウェブ画面、スライドを見比べながら、最初に何を読んでほしいか、どの装飾が必要かを考えました。",
        images: [{ src: "/images/activities/design.webp", alt: "文章・画面・スライドのデザインを解説する様子" }],
      },
    ],
  },
  {
    slug: "devfest-2026",
    cover: {
      src: "/images/activities/devfest-kindsignal.webp", width: 1600, height: 1000,
      alt: "大阪大会で KindSignal を発表するメンバー2人と、アプリの画面を映したモニター",
      caption: "DevFest GDGoC Japan Hackathon 2026 大阪大会の会場にて",
    },
    date: "2026.11.14",
    category: "ハッカソン",
    title: "DevFest GDGoC Japan Hackathon 2026",
    detail: "OIF から出場した2チームが、ともに予選を通過し、大阪大会に進みました。",
    items: [
      {
        title: "津波避難ナビ",
        description: "旅行先で津波が起きたとき、土地勘のない人にどう避難先を伝えるか。チームの一つが、日本語・英語・中国語・韓国語で道案内をするアプリを試作しました。",
        images: [{ src: "/images/activities/devfest-tsunami-navi.webp", alt: "大阪大会で津波避難ナビを発表するメンバー2人と、アプリの画面を映したモニター" }],
      },
      {
        title: "通信が途切れたら？",
        description: "大阪大会では、通信が切れたあとも案内を続ける様子を動画で紹介しました。避難先は道のりや歩く速さをもとに計算し、AI はその場所を選んだ理由の説明に使いました。",
      },
      {
        title: "KindSignal",
        description: "もう一つのチームは、認知症のある人への接し方を練習するウェブアプリをつくりました。架空の人物との会話で自分の言葉や行動を試し、会話のあとに振り返って、もう一度挑戦できます。",
        images: [{ src: "/images/activities/devfest-kindsignal.webp", alt: "大阪大会で KindSignal を発表するメンバー2人と、アプリの画面を映したモニター" }],
      },
    ],
  },
  {
    slug: "shirasagisai-2026",
    date: "2026.10.31 – 11.01",
    category: "出展",
    title: "第78回白鷺祭",
    reference: { label: "白鷺祭公式サイトで企画イラストを見る", href: "https://sagisai.net/honsaikikaku.html" },
    cover: {
      src: "/images/shirasagisai-2026.png", width: 387, height: 336,
      alt: "白鷺祭の OIF 展示ブースで来場者が作品を見ている様子",
      caption: "中百舌鳥キャンパスでの体験展示",
    },
    detail: "「ゼロから遊んで理解するAI技術」をテーマに、中百舌鳥キャンパスの A4棟301室で、来場者が実際に動かして試せる作品を展示しました。",
    items: [
      {
        title: "AI Task Planner",
        description: "学生がやることを整理し、計画を立てるためのアプリです。",
        poster: { src: "/images/activities/shirasagisai-2026/task-planner-poster.webp", alt: "AI Task Plannerの白鷺祭展示ポスター（Discord共有版）", caption: "展示ポスター（共有版）", width: 1587, height: 2245 },
        links: [{ label: "デモを開く（アクセス制限あり）", href: "https://ai-task-planner-six.vercel.app/" }],
      },
      {
        title: "Strategic Study Tracker",
        description: "教材や手書きのメモ、学習の進み具合をパソコンと iPad で共有できます。教科書の気になる部分をペンで囲むと、AI に翻訳を頼んだり質問したりできます。",
        poster: { src: "/images/activities/shirasagisai-2026/study-tracker-poster.webp", alt: "Strategic Study Trackerの白鷺祭展示ポスター", caption: "展示ポスター", width: 870, height: 1238 },
        images: [
          { src: "/images/study-materials.webp", alt: "Strategic Study Tracker の教材一覧・翻訳・質問画面", caption: "アプリ画面" },
        ],
        links: [
          { label: "開発の背景を読む", href: "/projects/study-materials/" },
          { label: "Study Tracker を開く", href: "https://strategic-study-tracker.vercel.app/" },
        ],
      },
      {
        title: "AITuber",
        description: "PDF のスライドを AI キャラクターが解説するデモです。",
        poster: { src: "/images/activities/shirasagisai-2026/lecture-aituber-poster.webp", alt: "PDFスライドを使ったAI講義を解説する展示ポスター", caption: "展示ポスター", width: 841, height: 1191 },
        images: [
          { src: "/images/activities/shirasagisai-2026/lecture-aituber-exhibit-screen.webp", alt: "スライドを指しながら説明するAI講師", caption: "講義画面（展示ポスターより）" },
        ],
        links: [{ label: "モーションラボを見る", href: "https://aituber.mani1261790.workers.dev/?motion-lab&mode=current" }],
      },
      {
        title: "オセロ",
        description: "自己対戦を重ねて学習したAIとオセロで対戦できます。AIの強さは初級・中級・上級の3段階です。",
        poster: { src: "/images/activities/shirasagisai-2026/othello-alphazero-poster.webp", alt: "AlphaZeroとモンテカルロ木探索を説明する2面組みの展示ポスター", caption: "展示ポスター", width: 2330, height: 1647 },
        images: [
          { src: "/images/activities/shirasagisai-2026/othello-demo.jpg", alt: "自己対戦で学習したAIとのオセロ対局画面", caption: "対局画面" },
        ],
        links: [{ label: "オセロAIと対戦する", href: "https://reversi-ai-gaku-festival.glassymorel23.chatgpt.site/" }],
      },
      {
        title: "生成モデル（フローマッチング）",
        description: "ざらざらしたノイズが手書きの数字に変わる様子を見られます。保存した生成過程を再生し、途中の画像や計算回数による違いを見比べられます。",
        poster: { src: "/images/activities/shirasagisai-2026/flow-matching-poster.webp", alt: "手書き数字を生成するフローマッチングの白鷺祭展示ポスター", caption: "展示ポスター", width: 1558, height: 2203 },
        images: [
          { src: "/images/activities/shirasagisai-2026/flow-matching-demo.jpg", alt: "ノイズと生成後の手書き数字を並べたフローマッチングのデモ画面", caption: "生成デモ画面" },
        ],
        links: [{ label: "数字ができるまでを体験する", href: "https://flow-exhibit-build.vercel.app/" }],
      },
    ],
  },
  {
    slug: "58hackathon-2026",
    date: "2026",
    category: "協力団体",
    title: "58ハッカソン2026",
    detail: "学生がチームでプロダクトを企画・開発・発表する、Progate と GONENGO 主催のハッカソンです。OIF は協力団体として掲載されています。",
    items: [
      {
        title: "公式イベント案内",
        description: "関西大学と京都工芸繊維大学での開催回の公式案内に、OIF が協力団体として掲載されています。",
        links: [
          { label: "関西大学での開催回（connpass）", href: "https://58hackathon.connpass.com/event/388566/" },
          { label: "京都工芸繊維大学での開催回（connpass）", href: "https://58hackathon.connpass.com/event/405339/" },
        ],
      },
    ],
  },
  {
    slug: "obucs-2025",
    cover: {
      src: "/images/activities/obucs.webp", width: 860, height: 459,
      alt: "第4回 O-BUCs のスクリーンを背に並ぶメンバー",
      caption: "学生ビジネスプランコンテストで samurAI を発表したチーム",
    },
    date: "2025",
    category: "コンテスト",
    title: "O-BUCs ファイナル進出",
    detail: "大阪信用金庫主催の第4回学生ビジネスプランコンテストで、機械学習を体験できる「samurAI」を発表しました。",
    items: [
      {
        title: "コードを書かずに機械学習を試せる samurAI",
        description: "どのデータを使うと、予測はどう変わるのか。プログラミングが初めての人も試せるように、データを整え、コンピュータに学習させ、予測の精度を確かめるまでを画面上で体験できるアプリをつくりました。",
        images: [{ src: "/images/samurai-screenshot.webp", alt: "機械学習を体験できる samurAI の画面" }],
        links: [{ label: "samurAI の開発について", href: "/projects/samurai/" }],
      },
    ],
  },
];

export const readingGroups = [
  {
    title: "ビショップ『深層学習』",
    start: "2026.11.18",
    photos: [
      { src: "/images/activities/bishop.webp", alt: "第2回の輪講で確率の図を見ながら話し合う様子" },
      { src: "/images/activities/board.webp", alt: "確率の式を書き込んだホワイトボード" },
    ],
    description: "11月25日の第2回は、ある範囲に値が入る確率をグラフの面積からどう求めるか、その分布に従って値をどう取り出すかを話し合いました。",
  },
  {
    title: "パターソン＆ヘネシー『コンピュータの構成と設計』",
    start: "2026.12.08",
    description: "AI の学習には、なぜ GPU がよく使われるのでしょうか。まず、コンピュータがメモリからデータを読み出し、計算する仕組みを学びます。そこから、大量の計算を同時に進める GPU や AI 専用チップの設計を比べ、データの移動や計算の進め方が AI の処理速度にどう影響するかを考えます。",
  },
];
