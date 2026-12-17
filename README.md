# IgxGrid 行編集で、特定の行の編集を不可にしたい

IgxGrid の行編集で、特定の行だけを編集できないようにするサンプルです。
グリッド全体は行編集を有効 (`rowEditable`) にしておき、セルの編集が始まるときに発生する `cellEditEnter` イベントで、その行のデータが条件に合うかを判定します。
このサンプルでは、`Active` 列の値が `false` の行について、イベントの `cancel` を `true` にして編集を取り消しています。

詳しい解説は、KB 記事「[IgxGrid 行編集で、特定の行の編集を不可にしたい](https://kb.jp.infragistics.com/?p=3636)」を参照してください。
なお、記事の本文は、旧版のイベント `onCellEditEnter` と引数の `rowID` を使っています。このサンプルは、最新版の `cellEditEnter` と `rowKey` に直してあります。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): 行編集を有効にした IgxGrid の `(cellEditEnter)` に、ハンドラーを指定しています。
- [src/app/home/home.ts](src/app/home/home.ts): ハンドラー `cellEditStart` で、行のデータを検索し、`Active` 列が `false` ならイベントをキャンセルします。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
