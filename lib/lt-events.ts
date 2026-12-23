// LT会（ライトニングトーク）の単一ソース。回を重ねるたびにこの配列の先頭に1件足す。
// 個人名は出さない方針（発表タイトルとスライドリンクのみ）。

export interface LTTalk {
  title: string;
  /** Google Drive 等のスライドURL（任意） */
  slideUrl?: string;
}

export interface LTPhoto {
  src: string;
  alt: string;
}

export interface LTEvent {
  slug: string;
  title: string;
  date: string;
  dateLabel: string;
  place: string;
  summary: string;
  photos: LTPhoto[];
  talks: LTTalk[];
}

export const ltEvents: LTEvent[] = [
  {
    slug: "lt-2026-12-10",
    title: "第4回 LT会",
    date: "2026-12-10",
    dateLabel: "2026.12.10 (木)",
    place: "",
    summary: "Theta の紹介に続き、神経細胞が信号を出すときの変化を、グラフ上の点の動きで説明しました。",
    photos: [{ src: "/images/activities/lt-neuron.webp", alt: "神経細胞の変化をグラフで説明する発表" }],
    talks: [],
  },
  {
    slug: "lt-2026-11-19",
    title: "第3回 LT会",
    date: "2026-11-19",
    dateLabel: "2026.11.19 (木)",
    place: "中百舌鳥キャンパス スマートエネルギー棟",
    summary: "AI ツールが意図せず外部に情報を送るのを防ぐ仕組みを紹介しました。会場と Google Meet の両方から参加できる形で開きました。",
    photos: [],
    talks: [],
  },
  {
    slug: "lt-2026-07-second",
    title: "第2回 LT会",
    date: "2026-07",
    dateLabel: "2026年7月",
    place: "",
    summary: "Sakana Fugu で複数の AI モデルを使い分ける方法と、Claude Code をサークル運営に活用する例を紹介しました。",
    photos: [{ src: "/images/activities/lt-discussion.webp", alt: "第2回 LT会で机を囲んで話し合うメンバー" }],
    talks: [],
  },
  {
    slug: "lt-2026-07-01",
    title: "第1回 LT会",
    date: "2026-07-01",
    dateLabel: "2026.07.01 (水)",
    place: "中百舌鳥キャンパス スマートエネルギー棟",
    summary:
      "OIF の今後について話し合い、Siri AI と、神経細胞の働きを単純化した「形式ニューロン」を紹介しました。",
    photos: [
      { src: "/images/lt/lt1-01.webp", alt: "第1回LT会の発表の様子（Siri AI）" },
      { src: "/images/lt/lt1-02.webp", alt: "第1回LT会の発表の様子（形式ニューロン）" },
      { src: "/images/lt/lt1-03.webp", alt: "第1回LT会の発表の様子（OIFの現状と、これから）" },
    ],
    talks: [
      {
        title: "OIFの現状と、これから",
        slideUrl: "https://drive.google.com/file/d/1-sRQGOlRKTGbtdYkdaRU-U4GyErKggUT/view",
      },
      {
        title: "Siri AI",
        slideUrl: "https://drive.google.com/file/d/1cO1r6OTyzBy29W8Nn0XleRWIQ1uAxgrB/view",
      },
      {
        title: "形式ニューロン",
        slideUrl: "https://drive.google.com/file/d/1FXgT3Z5WWl4afJ8hKbTTVY5AJ87jkReO/view",
      },
    ],
  },
];
