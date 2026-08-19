import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/50">
      
      {/* 1. HERO セクション（ダーク＆ネオン演出） */}
      <section className="relative overflow-hidden flex flex-col items-center justify-center px-6 pt-28 pb-20 text-center">
        {/* 背景の光るグラデーション効果 */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 left-1/3 w-72 h-72 bg-primary/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl w-full space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted border border-border text-xs text-primary backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span>次世代のワークログ＆給与管理プラットフォーム</span>
          </div>
          
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl text-foreground">
            WorkLog &amp; Salary Manager
          </h1>
          
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            毎日の稼働時間と振り返りをスマートに記録。給与計算や全体ダッシュボードであなたの成果を美しく可視化します。
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-xl text-sm font-semibold transition-colors bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8 shadow-lg"
            >
              ログインして始める
            </Link>
            <Link
              href="/worklog"
              className="inline-flex items-center justify-center rounded-xl text-sm font-semibold transition-colors border border-input bg-background text-foreground hover:bg-accent hover:text-accent-foreground h-12 px-8"
            >
              ダッシュボードを見る
            </Link>
          </div>
        </div>
      </section>

      {/* 2. プロダクトプレビュー セクション（ネオン枠とガラスモーフィズム） */}
      <section className="px-6 py-16">
        <div className="max-w-5xl mx-auto">
          <Card className="border-border bg-card shadow-2xl rounded-3xl p-4 sm:p-6">
            <Card className="border-border bg-muted/50 rounded-2xl p-6 sm:p-10 text-center space-y-6 shadow-none">
              <CardHeader className="p-0 space-y-3">
                <CardDescription className="text-xs uppercase tracking-widest text-primary font-bold">
                  Product Preview
                </CardDescription>
                <CardTitle className="text-2xl font-bold tracking-tight text-foreground">直感的で迷わないインターフェース</CardTitle>
              </CardHeader>
              <CardContent className="h-72 rounded-xl bg-input border border-border flex items-center justify-center text-muted-foreground text-sm shadow-inner p-0">
                [ ダッシュボード・グラフ・入力画面のプレビュー画像がここに入ります ]
              </CardContent>
            </Card>
          </Card>
        </div>
      </section>

      {/* 3. 機能紹介 セクション（カードデザイン） */}
      <section className="px-6 py-20 border-t border-border bg-card/50">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">主な機能</h2>
            <p className="text-muted-foreground text-sm">成果を正しく残し、管理を効率化するための機能</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            
            <Card className="group border-border bg-background p-6 sm:p-8 hover:bg-accent/50 transition-colors space-y-4 shadow-none rounded-2xl flex flex-col justify-between">
              <CardHeader className="p-0 flex flex-row items-center gap-4 space-y-0">
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold shrink-0">
                  01
                </div>
                <CardTitle className="font-semibold text-lg text-foreground m-0">稼働時間の記録</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed p-0">
                毎日の作業時間と振り返りコメントをスムーズに入力し、日々の積み重ねを逃さず残します。
              </CardContent>
            </Card>
            
            <Card className="group border-border bg-background p-6 sm:p-8 hover:bg-accent/50 transition-colors space-y-4 shadow-none rounded-2xl flex flex-col justify-between">
              <CardHeader className="p-0 flex flex-row items-center gap-4 space-y-0">
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold shrink-0">
                  02
                </div>
                <CardTitle className="font-semibold text-lg text-foreground m-0">自動給与計算</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed p-0">
                稼働時間に基づいた給与を自動で算出。複雑な計算の手間を省き、見込み収入をひと目で把握できます。
              </CardContent>
            </Card>
            
            <Card className="group border-border bg-background p-6 sm:p-8 hover:bg-accent/50 transition-colors space-y-4 shadow-none rounded-2xl flex flex-col justify-between">
              <CardHeader className="p-0 flex flex-row items-center gap-4 space-y-0">
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold shrink-0">
                  03
                </div>
                <CardTitle className="font-semibold text-lg text-foreground m-0">全体ダッシュボード</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed p-0">
                月ごとのトータル稼働時間や成果の推移をグラフィカルに表示し、自分の頑張りを可視化します。
              </CardContent>
            </Card>

          </div>
        </div>
      </section>

      {/* 4. ボトムCTA セクション */}
      <section className="relative overflow-hidden px-6 py-24 text-center border-t border-border bg-background">
        <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
        <div className="relative max-w-3xl mx-auto">
          
          {/* 👇================ 変更箇所 ここから ================👇 */}
          <Card className="border border-border bg-card shadow-xl rounded-3xl overflow-hidden">
            
            <CardHeader className="p-8 sm:p-14 pb-8 sm:pb-12 space-y-4">
              <CardTitle className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                今すぐワークログ管理を始めよう
              </CardTitle>
              <CardDescription className="text-muted-foreground max-w-xl mx-auto text-base leading-relaxed">
                毎日の記録をもっとシンプルに。アカウントを作成して、すべての機能にアクセスしましょう。
              </CardDescription>
            </CardHeader>

            <CardFooter className="justify-center p-6 sm:p-8 bg-muted/50 border-t border-border">
              <Link
                href="/login"
                className="inline-flex items-center justify-center rounded-xl text-sm font-semibold transition-colors bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-10 shadow-lg"
              >
                無料でログインして始める
              </Link>
            </CardFooter>
            
          </Card>
          {/* 👆================ 変更箇所 ここまで ================👆 */}

        </div>
      </section>

      {/* フッター */}
      <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground bg-card/50">
        &copy; 2026 WorkLog Manager App. All rights reserved.
      </footer>
    </main>
  );
}