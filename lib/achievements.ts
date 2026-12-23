// メンバーの実績。個人名と人数は出さない（チーム数は可）。増えたら配列に足す。
// 載せる内容と書いてよい範囲（主催の名前など）を代表が確認してから足す。

export interface Achievement {
  category: string;
  title: string;
  detail: string;
}

export const achievements: Achievement[] = [
  {
    category: "講座",
    title: "東京大学 松尾研究室の講座を受講",
    detail: "AI・機械学習を学ぶ講座を、メンバーが受講しています。",
  },
  {
    category: "資格",
    title: "G検定・E資格などの資格を取得",
    detail: "AI に関する資格を、メンバーが取得しています。",
  },
  {
    category: "執筆",
    title: "Noema に記事を執筆",
    detail: "技術メディア Noema に、メンバーが書いた記事を公開しています。",
  },
];
