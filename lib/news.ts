export interface NewsItem {
  date: string;
  title: string;
  isNew?: boolean;
}

// サイト全体のニュースの単一ソース。トップページ(Latest Updates)と
// /news ページの両方がここを参照する。新しい順に並べる。
export const newsItems: NewsItem[] = [
  { date: "2026.11.19", title: "第3回LT会を開催しました" },
  { date: "2026.10.10", title: "学習プログラム「OIF学習」をメンバー向けに公開しました" },
  { date: "2026.08.30", title: "技術メディア「Noema」を公開しました" },
  { date: "2026.07.08", title: "第2回LT会を開催しました" },
  { date: "2026.07.01", title: "第1回LT会を開催しました" },
  { date: "2026.06.19", title: "「コードで学ぶ！DeepLearning」を開催しました" },
  { date: "2026.05.22", title: "ローカルLLMハンズオンを開催しました" },
  { date: "2026.03.18", title: "Vibe Codingワークショップを開催しました" },
  { date: "2026.01.24", title: "公式サイトを公開しました" },
  { date: "2025.12.25", title: "第1回ワークショップを開催しました" },
];
