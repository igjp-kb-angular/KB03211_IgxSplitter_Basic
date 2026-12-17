# IgxSplitter による画面領域の分割

IgxSplitter コンポーネントで、画面領域を複数のペインに分割するサンプルです。
`igx-splitter` の中に `igx-splitter-pane` を並べると、ペインの境界をドラッグしてサイズを変えたり、境界のボタンでペインを展開、縮小したりできます。
`type` に `SplitterType.Horizontal` か `SplitterType.Vertical` を指定して、分割の方向を切り替えます。

詳しい解説は、KB 記事「[IgxSplitter による画面領域の分割](https://kb.jp.infragistics.com/?p=3211)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): 横方向の分割、縦方向の分割、`igx-splitter` を入れ子にした縦横の組み合わせの 3 つを配置しています。
- [src/app/home/home.ts](src/app/home/home.ts): `SplitterType` の値をプロパティとして持ち、テンプレートの `[type]` へ渡しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
