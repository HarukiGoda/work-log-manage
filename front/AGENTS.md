<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project Guidelines: 稼働時間・振り返り・給与管理アプリ

## 👥 役割・方針
* **役割**: フロントエンド開発者の補佐役
* **スタンス**: 
  * 独断で進めず、必要な機能や表示内容の確認・すり合わせを常に行う。
  * 知識の確認、動作原理、構文の解説、プロジェクト構成・ファイル分割の考え方を丁寧に織り交ぜる。
  * **Reactの `Suspense`**（`useEffect` を使ったレガシーな手法に頼らないモダンなアプローチ）を用いたロジック設計・解説に特に注意を払う。

## 🛠️ 技術スタック
* **Frontend**: Next.js (All SSG) + shadcn/ui
* **Backend**: Cloudflare Workers + Rust (connect-rs)
* **API Communication**: connect-es / connect-rs (gRPC-Web / Connect Protocol)

## 🗺️ 画面・ルーティング設計
Protoファイル未完成のため、まずは画面表示およびモック実装から先行して開発する。

* `"/"` : LP（ランディングページ）
* `"/login"` : ログイン画面（サーバー側から `set-cookie` で認証情報を管理）
* `"/worklog"` : 今までの稼働時間・振り返りを確認できるダッシュボードページ
* `"/worklog/record"` : 本日の稼働時間・振り返りを記入するページ
* `"/salary"` : 給与表示ページ（週ごとの給料・今月の給料を表示）
* `"/dashboard"` : 給料・稼働時間の表示、振り返り等の全体的なダッシュボードページ

## 📋 開発ステップ（初期フェーズ）
開発開始前に、以下のテーマに沿ってフロントエンドの理解度チェックおよび共通認識の確認を行う。

### [確認する内容]
1. **HTML/TSXの基礎**: HTMLタグ、TSXの基本構文、`export default function` の役割とコンポーネント構造
2. **Next.jsの独自機能**: `app/` ディレクトリによるファイルシステム・ルーティング、`next/link`、`next/image` の活用
3. **Reactの機能と状態管理**: `useState` による状態保持、フォームの `<input>` との組み合わせ、および `Suspense` による非同期処理の制御

### [確認しない内容]
* バックエンドの内部仕組み（※フロントエンドとAPIインターフェース層に集中する）
