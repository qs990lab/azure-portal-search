# Azure Portal 検索ヒント

Azure Portal の検索ボックスで英語・略称を入力すると、日本語ポータル検索キーワードを提案する Chrome 拡張機能。

## 使い方

1. [portal.azure.com](https://portal.azure.com) を開く
2. 上部の検索ボックスに入力（例: `VM`、`virtual machine`、`AKS`）
3. 右上のフローティングパネルに候補が表示される
4. クリックまたは ↑↓ + Enter で日本語キーワードに置き換えて検索実行

## インストール

### 開発版（ローカル）

1. `chrome://extensions/` を開く
2. 右上「デベロッパーモード」を ON
3. 「パッケージ化されていない拡張機能を読み込む」→ `extension/` フォルダを選択

### zip からインストール

```bash
zip -r azure-portal-hint.zip extension/
```

作成した zip を Chrome Web Store または社内配布で展開。

## フォルダ構成

```
extension/          # Chrome拡張本体（これをzipしてリリース）
├── manifest.json
├── content.js
├── data.js
├── style.css
└── icons/
doc/                # 仕様・キーワード定義
icons/              # SVG・アイコン生成ツール
```

## 対応サービス

`doc/keyword.md` 参照。VM / AKS / VNet / KeyVault / Cosmos DB など主要サービスを網羅。
