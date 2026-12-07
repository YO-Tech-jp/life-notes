# プロジェクト開発コンテキスト（AI指示用前提ルール）

当リポジトリ（`life-notes`）で新しいLPやメモページを追加・修正する際は、以下の共通ルールに沿って実装してください。

## 1. リポジトリ・公開環境・構成
- **リポジトリ / 公開URL:** `life-notes`　https://github.com/YO-Tech-jp/life-notes
- **ディレクトリ構成:**
  - ルート (`/`): `index.html`（メインメニュー・LPリンク集）、`README.md`、`CONTEXT.md`
  - 共通リソース: `/assets/css/style.css`、`/assets/js/`（`favicon.js` 等）
  - コンテンツ格納: サブフォルダ方式（例: `flight/index.html`、`sneakers/index.html`）
- **デザイン:** ネイビー基調（ `#0f4c81` ）＋アクセント（ `#e65100` ）のカード型・レスポンシブデザイン

## 2. 共通ファイル・技術ルール
サブフォルダ（例: `/recipe/index.html`）に配置するため、共通ファイルは **1つ上の階層（`../assets/`）から相対パス** で読み込みます。
- **CSS:** `<link rel="stylesheet" href="../assets/css/style.css">` を記述。専用スタイルは `style.css` 末尾に追記。
- **JS・解析:** `<script src="../assets/js/favicon.js"></script>` と以下のGA4タグを `<head>` 内に配置。
  ```html
  <!-- Google tag (gtag.js) -->
  <script async src="https://googletagmanager.com"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
  
    gtag('config', 'G-YER60QW2Y8');
  </script>
  
## 3. ページ追加時の更新ルール
新規テーマLP追加時は、以下2箇所も必ず更新します：
1. ルートの `index.html`（メニューの `<ul>` 内にリンク追加）
2. `README.md`（コンテンツ一覧表への追記）

## 4. コーディング規約
- インデントは半角スペース2桁。外部サイトリンクには `target="_blank" rel="noopener noreferrer"` を付与。
