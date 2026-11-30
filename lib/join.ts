// 参加の流れ・Discord の説明・よくある質問。トップと /join の両方がここを参照する。
// 文言は docs/redesign-2026-10.md（代表確認済み）が根拠。

export const discordAbout = [
  "Discord は無料のチャットアプリです。OIF の連絡や相談は、すべて Discord で行っています。",
  "アカウントはメールアドレスだけで作れます。スマートフォンでもパソコンでも使えます。",
];

export interface SignupStep {
  title: string;
  body: string;
}

// Discord のアカウントを持っていない人向け。画面の文言は Discord 側の変更で変わることがあるので、細かく書きすぎない。
export const discordSignup: SignupStep[] = [
  {
    title: "招待リンクを開く",
    body: "このサイトの「Discord に参加する」ボタンを押すと、OIF の Discord への招待画面が開きます。",
  },
  {
    title: "アカウントを登録する",
    body: "メールアドレス、表示名、ユーザー名、パスワード、生年月日を入れて登録します。表示名は、ほかの人に見える名前です。",
  },
  {
    title: "メールアドレスを認証する",
    body: "登録したメールアドレスに Discord からメールが届きます。メールの中のボタンを押して認証してください。",
  },
  {
    title: "アプリを入れる（スマートフォンの場合）",
    body: "スマートフォンでは、App Store または Google Play から Discord のアプリを入れてログインします。パソコンはブラウザのままでも使えます。",
  },
];

export interface JoinStep {
  title: string;
  body: string;
}

export const joinSteps: JoinStep[] = [
  {
    title: "Discord に参加する",
    body: "OIF の Discord サーバーに入ります。会費はかかりません。",
  },
  {
    title: "所属と入学年度を選ぶ",
    body: "入ったら、所属と入学年度を選びます。選ぶと、ロールが自動で付きます。ロールは、その人の所属や役割を表す印です。",
  },
  {
    title: "アンケートに答えて自己紹介をする",
    body: "案内を読み、やりたいことアンケートに答えて、「自己紹介」に投稿します。運営がアンケートを確認して、「制作・勉強」のロールを付けます。",
  },
  {
    title: "OIF学習を始める",
    body: "制作・勉強のロールが付くと、学習プログラム「OIF学習」が使えるようになります。",
  },
];

export interface RoleGroup {
  name: string;
  options: string[];
  note: string;
}

export const roleGroups: RoleGroup[] = [
  {
    name: "所属",
    options: ["OMU", "他の大学", "社会人", "卒業生"],
    note: "当てはまるものをすべて選びます。",
  },
  {
    name: "入学年度",
    options: ["2026年", "2025年", "2024年", "2023年", "該当なし"],
    note: "当てはまる年がない人は「該当なし」を選びます。",
  },
];

export const welcomeConditions = [
  "AI をやってみたい気持ちがある人",
  "キャンパスで直接会って、一緒に活動できる人",
  "大阪公立大学の学生（学外の人も参加できます）",
];

export interface FAQ {
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    question: "プログラミングの経験がなくても参加できますか？",
    answer:
      "参加できます。OIF学習の基礎編は、プログラミングをしたことがない人を想定してつくっています。最初は、AI に頼んで自分の紹介ページをつくるところから始めます。",
  },
  {
    question: "大阪公立大学の学生でなくても参加できますか？",
    answer:
      "参加できます。Discord で、所属に「他の大学」「社会人」「卒業生」から当てはまるものを選んでください。ただ、キャンパスで直接会って活動することが多いので、大阪公立大学の学生をおすすめしています。",
  },
  {
    question: "どのくらいの頻度で集まりますか？",
    answer: "定例会を週に1回、Google Meet で開いています。進み具合を報告し合う回と、作業する回があります。",
  },
  {
    question: "制作・勉強や運営に加わるには、どうすればいいですか？",
    answer:
      "制作・勉強に加わりたいときは、Discord のやりたいことアンケートに答えて、「自己紹介」に投稿してください。運営が確認して、ロールを付けます。やりたいことが決まっていなくてもかまいません。運営に加わりたいときは、Discord で運営に連絡してください。",
  },
  {
    question: "OIF学習を進めるには何が必要ですか？",
    answer:
      "パソコンが必要です。スマートフォンでは進められないステップがあります。期限はないので、自分のペースで進められます。",
  },
];
