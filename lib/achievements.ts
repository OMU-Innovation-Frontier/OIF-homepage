// メンバーの実績。個人名と人数は出さない（チーム数は可）。増えたら配列に足す。
// 今後足す予定: PDA 京橋（2026-12-05 の後に書く。2026-11-30 代表）。
// 載せる内容と書いてよい範囲（主催の名前など）を代表が確認してから足す。

export interface Achievement {
  category: string;
  title: string;
  detail: string;
}

export const achievements: Achievement[] = [
  {
    category: "コンテスト",
    title: "O-BUCs ファイナル進出",
    detail:
      "第4回学生ビジネスプランコンテスト（大阪信用金庫 主催）で、コードを書かずに機械学習を学べるサービス「samurAI」を発表しました。",
  },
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
  {
    category: "出展",
    title: "第78回白鷺祭に出展",
    detail: "2026年10月31日と11月1日の白鷺祭で、メンバーが制作したものを展示しました。",
  },
  {
    category: "ハッカソン",
    title: "DevFest GDGoC Japan Hackathon 2026 大阪大会に進出",
    detail: "OIF から出た2チームが、どちらも予選を通過して大阪大会に進みました。",
  },
  {
    category: "登壇・メンター",
    title: "なかもずノーコードイベントで登壇",
    detail: "2026年11月から12月に開かれるイベントで、メンバーが登壇とメンターを担当しています。",
  },
];
