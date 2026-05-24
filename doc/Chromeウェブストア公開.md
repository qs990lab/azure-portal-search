# Chrome ウェブストア公開手順

拡張機能「ポータル検索ヒント for Azure」を Chrome ウェブストアに公開するための手順。

---

## 1. デベロッパーアカウントの登録（初回のみ）

1. [Chrome Developer Dashboard](https://chrome.google.com/webstore/devconsole/) にアクセス
2. Google アカウントでサインイン
3. 初回は登録画面が表示される
   - デベロッパー規約に同意
   - **登録料 $5（USD）を支払う**（一回限り、クレジットカード等）
4. 登録完了後、ダッシュボードが使えるようになる

---

## 2. ZIP ファイルの作成

`deploy.sh` を実行する。`manifest.json` の `version` からファイル名が自動生成される。

```bash
bash deploy.sh
# → azure-portal-hint-1.0.0.zip が生成される
```

---

## 3. 拡張機能のアップロード

1. [Chrome Developer Dashboard](https://chrome.google.com/webstore/devconsole/) を開く
2. **「新しいアイテムを追加」** ボタンをクリック
3. **「ファイルを選択」** → 作成した ZIP ファイルを選択 → **「アップロード」**
4. manifest が有効であれば、次のページで詳細編集画面に進む

---

## 4. ストア掲載情報の入力

ダッシュボード左メニューの各タブを埋める。

### ストアの掲載情報タブ

| 項目 | 内容 |
|---|---|
| 名前 | ポータル検索ヒント for Azure |
| 説明（短） | Azure Portal の検索ボックスに英語・略称を入力すると、対応する日本語キーワードの候補を表示します。VM、AKS、VNet など主要サービスに対応。 |
| 説明（詳細） | 下記「ストア説明文（案）」を参照 |
| スクリーンショット | 1280×800 または 640×400 px の PNG/JPEG（最低1枚必須） |
| カテゴリ | 「仕事効率化」または「開発者ツール」 |
| 言語 | 日本語 |

---

## ストア説明文（案）

### 短い説明（132文字以内・manifest.json と同じ）

```
Azure Portal の検索ボックスに英語・略称を入力すると、対応する日本語キーワードの候補を表示します。VM、AKS、VNet など主要サービスに対応。
```

### 詳細説明

```
Azure Portal を日本語環境で使っていると、英語の略称やサービス名で検索してもうまくヒットしないことがあります。
この拡張機能は、検索ボックスへの入力をリアルタイムに監視し、対応する日本語キーワードの候補を右上のフローティングパネルに表示します。
候補をクリックするだけで、日本語キーワードに置き換えて検索を実行します。

【主な機能】
・英語・略称 → 日本語キーワードへの変換候補を表示
・候補クリックで即座に検索実行
・パネルはドラッグで移動、最小化・非表示も可能

【対応サービス例】
VM / Virtual Machine → 仮想マシン
AKS / Kubernetes → Kubernetes サービス
VNet / Virtual Network → 仮想ネットワーク
Key Vault → キー コンテナー
Cosmos DB → Azure Cosmos DB
Storage Account → ストレージ アカウント
...など主要サービスを網羅

【動作環境】
portal.azure.com のみで動作します。他のサイトへのアクセスは一切行いません。
ユーザーデータの収集・送信は行いません。

※ 本拡張機能はMicrosoftの公式製品ではありません。Azure はMicrosoft Corporationの商標です。
```

### プライバシータブ

| 項目 | 内容 |
|---|---|
| 単一の目的 | Azure Portal の検索補助 |
| ホスト権限の理由 | `portal.azure.com` のみに限定して動作するため |
| リモートコードの使用 | なし |
| データ収集 | なし（ユーザーデータを収集・送信しない） |

### 配布タブ

**公開設定（Visibility）** → **「Public（公開）」** を選択。

**地域配布** は「すべての地域」のままでよい。

---

## 5. 審査に提出

1. 各タブの入力が完了したら **「審査に提出」** ボタンをクリック
2. 確認ダイアログが表示される
   - 「審査完了後すぐに公開する」チェックを **外す** と、審査通過後に手動で公開タイミングを選べる
3. 提出完了

> 審査には通常 **数日〜1週間程度** かかる。  
> ステータスは Developer Dashboard で確認できる。

---

## 6. 審査通過後

- ストアURL: `https://chromewebstore.google.com/detail/hhlgjnhgofjijnklpdonhiekbbkmblel`
- 審査通過後、ストア検索に表示されインストール可能になる

---

## バージョンアップ時

1. `extension/manifest.json` の `version` を上げる
2. `CHANGELOG.md` に変更内容を追記
3. `bash deploy.sh` で ZIP を再生成してアップロード

---

## 参考リンク

- [Chrome Web Store デベロッパーダッシュボード](https://chrome.google.com/webstore/devconsole/)
- [公式: デベロッパー登録](https://developer.chrome.com/docs/webstore/register)
- [公式: 拡張機能の準備](https://developer.chrome.com/docs/webstore/prepare)
- [公式: Chrome Web Store に公開する](https://developer.chrome.com/docs/webstore/publish)
- [公式: 配布・公開設定](https://developer.chrome.com/docs/webstore/cws-dashboard-distribution)
