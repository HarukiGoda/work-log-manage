import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 bg-slate-50">
      <div className="w-full max-w-md space-y-6 bg-white p-8 rounded-xl shadow-md border border-slate-200">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            ログイン
          </h1>
          <p className="text-sm text-slate-500">
            アカウント情報を入力してログインしてください
          </p>
        </div>

        {/* 認証フォームの枠組み（後でサーバー連携やConnectに繋ぎ込みます） */}
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">メールアドレス</label>
            <input
              type="email"
              placeholder="name@example.com"
              className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">パスワード</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <Button className="w-full">
            ログインする
          </Button>
        </div>

        <div className="text-center text-sm">
          <Link href="/" className="text-blue-600 hover:underline">
            &larr; トップページに戻る
          </Link>
        </div>
      </div>
    </main>
  );
}