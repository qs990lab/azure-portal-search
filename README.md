# ポータル検索ヒント for Azure

Azure Portal の検索ボックスで英語・略称を入力すると、日本語ポータル検索キーワードを提案する Chrome 拡張機能。

## 使い方

1. [portal.azure.com](https://portal.azure.com) を開く
2. 上部の検索ボックスに入力（例: `VM`、`virtual machine`、`AKS`）
3. 右上のフローティングパネルに候補が表示される（一致部分がハイライト）
4. クリックで日本語キーワードに置き換えて検索実行
5. 検索ボックスからフォーカスが外れると自動で非表示

## インストール

### Chrome Web Store

[ポータル検索ヒント for Azure](https://chromewebstore.google.com/detail/hhlgjnhgofjijnklpdonhiekbbkmblel)

### 開発版（ローカル）

1. `chrome://extensions/` を開く
2. 右上「デベロッパーモード」を ON
3. 「パッケージ化されていない拡張機能を読み込む」→ `extension/` フォルダを選択

## フォルダ構成

```
extension/          # Chrome拡張本体
├── manifest.json
├── content.js
├── data.js
├── style.css
└── icons/
assets/             # ストア用画像・アイコン素材
doc/                # 仕様・キーワード定義
deploy.sh           # zip作成スクリプト
CHANGELOG.md        # 変更履歴
```

## 対応サービス（78件）

`doc/keyword.md` 参照。VM / AKS / VNet / KeyVault / Cosmos DB / AVD / IoT Hub / Managed Grafana など主要サービスを網羅。

## ライセンス

※ 本拡張機能は Microsoft の公式製品ではありません。Azure は Microsoft Corporation の商標です。
