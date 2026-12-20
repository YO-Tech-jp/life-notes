# 【自主制作】暮らしのメモ＆購入ガイド LP集（life-notes）

🔗 **トップページ（公開URL）：** https://yo-tech-jp.github.io/life-notes/

## 📌 制作目的
日常の買い物や生活のなかで迷いやすいテーマについて、比較ポイントや判断基準を1ページにまとめた実用LP集です。ユーザー視点で情報を整理し、納得感のある選択をサポートすることを目的に制作しています。

## 📂 公開コンテンツ一覧

| テーマ | 概要 | 公開URL |
| :--- | :--- | :--- |
| **航空券 賢い買い方＆完全比較ガイド** | 手数料やキャンセル規定などを比較し、最適な予約先を選ぶガイド | [ページを見る](https://yo-tech-jp.github.io/life-notes/flight/) |
| **スニーカー購入ガイド** | 用途や履き心地・選び方のポイントを整理した検討ガイド | [ページを見る](https://yo-tech-jp.github.io/life-notes/sneakers/) |
| **電気シェーバー購入ガイド** | 駆動方式や肌質などの比較軸をまとめた検討ガイド | [ページを見る](https://yo-tech-jp.github.io/life-notes/shaver/) |
| **お気に入りレシピ集** | 料理の黄金比や手順のMDメモを一覧・検索・ポップアップ閲覧できるレシピ集 | [ページを見る](https://yo-tech-jp.github.io/life-notes/recipe/) |

## 🗂 ディレクトリ構成
共通アセットを `assets/` に集約し、各LPをサブフォルダで管理しています。
- `index.html`: メインメニュー（一覧ページ）
- `assets/`: 共通CSS・JS
- `flight/` / `sneakers/` / `shaver/`: 各テーマ別LP

## 🛠 特徴・使用技術
- **特徴**: 意思決定を促す情報設計、拡張性の高いファイル構成、生成AIとの協働による高速開発、GA4によるアクセス解析
- **使用技術**: HTML5, CSS3, JavaScript, Google Analytics 4, GitHub Pages

## 💻 ローカル環境での動作確認手順
`recipes.json` や `.md` ファイルを `fetch()` で読み込むため、HTMLファイルを直接ブラウザで開くとCORSエラーになります。確認時は以下の手順でローカルサーバーを起動してください。
1. **Git Bash** を起動する
2. プロジェクトのフォルダへ移動する
   ```bash
   cd /c/MyWork/life-notes
   ```
3. 簡易ローカルサーバーを起動する
   ```bash
   npx serve -l 8000
   ```
4. ブラウザで以下のURLにアクセスする
   * トップページ：`http://localhost:8000/`
   * レシピ一覧：`http://localhost:8000/recipe/`
5. 確認が終わったら、Git Bash 上で `Ctrl + C` を押してサーバーを停止する
