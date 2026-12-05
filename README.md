# AA SCPリアルタイムコンバーター

SCP財団（SCP-JP）の創作支援ツール。Markdown記法 と Wikidot構文をリアルタイムに相互変換し、Wikidot風プレビューを表示します。

## 機能

- Markdown記法 → Wikidot構文のリアルタイム変換
- Wikidot構文 → Markdown記法のリアルタイム変換
- Wikidot構文 → Wikidot風プレビューのリアルタイム変換

対応するWikidot構文:
見出し、太字、斜体、下線、取消線、等幅、リテラル、上付き/下付き、文字色、文字サイズ、
ハイライト、スポイラー、ルビ、リンク（3連/2連/単括弧/ページ内/メール/InterWiki）、
画像（寄せ・サイズ・リンク属性付き）、箇条書き、番号付き、定義リスト、引用、
水平線、コードブロック、表（単純/高度）、折りたたみ、中央/左寄せ/右寄せ/均等揃え、
汎用div、タブ、ギャラリー、目次、脚注、数式、コメント、埋め込み動画、
include/module等のパススルー表示

## 動作環境

- Windows 10／11

## 手元でビルドする場合の方法

1. `AA_SCP_Realtime_Converter\1.0.0` フォルダ内のファイル一式を同じフォルダに置く
2. `BuildInstaller.bat` をダブルクリック（要Node.js）
3. `dist\Setup_AA_SCP_Realtime_Converter_1.0.0.exe` が生成される

（`index.html` 単体をブラウザで直接開けば、ビルド無しでも全機能が動作）

## 使い方

- 左上: Markdown記法で入力 → Wikidot構文、Wikidot風プレビューにリアルタイム変換
- 左下: Wikidot構文で入力 → Markdown記法、Wikidot風プレビューにリアルタイム変換
- md読込ボタン／txt読込ボタン／ドラッグ&ドロップでmd／txtファイルを読み込み
- コピーボタンで入力中のMarkdown／Wikidot各入力欄の内容をコピー、保存ボタンでmd／txtファイルで保存
- 対応構文サンプルボタンで対応している構文一覧を入力（実行時に入力中の内容クリア、実行前に確認ダイアログ）
- クリアボタンで内容クリア（実行前に確認ダイアログ）
- 対応表ボタンで対応している構文を一覧表示
- 各欄の境界線はドラッグで位置変更

## スクリーンショット

[![screenshot](Screenshot.png)](Screenshot.png)

## ライセンス

- プログラムコード（`index.html`内のJavaScript、`main.js`、`preload.js`等）: MIT License
- 文章・画像等の創作部分（README、対応表、対応構文サンプル、財団ロゴ、プレビューの見た目等）: CC BY-SA 3.0
- 詳細は [LICENSE](LICENSE) を参照。

## クレジット

- 本ツールの開発過程で生成AIを利用しています。

## 対応する構文について

対応する構文は順次追加予定です。
構文の対応希望がある場合は、作者TwitterのDM、またはGitHubでご連絡下さい。