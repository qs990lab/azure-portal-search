# 改善提案一覧

## ステータス

- [ ] 1. Enter キー送信に `code` プロパティを追加
- [ ] 2. focus 時の空パネル表示を修正
- [ ] 3. イベントリスナーの重複登録防止
- [ ] 4. 検索ボックス検出の堅牢化
- [ ] 5. innerHTML への値挿入時のエスケープ

---

## 詳細

### 1. Enter キー送信に `code` プロパティを追加

`keyCode` は非推奨プロパティ。動作はするが、将来的に `code: 'Enter'` も追加した方が堅牢。

修正前:
```js
new KeyboardEvent('keydown', { key: 'Enter', keyCode: 13, bubbles: true })
```

修正後:
```js
new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true })
```

---

### 2. focus 時の空パネル表示を修正

検索ボックスにフォーカスしただけで空のパネルが表示される。`input` の `focus` イベントで必ず `panel.style.display = ''` に戻しているため、入力値がない状態でもパネルが見えてしまう。

修正案:
```js
input.addEventListener('focus', () => {
  if (input.value) {
    panel.style.display = '';
    search(input.value);
  }
});
```

---

### 3. イベントリスナーの重複登録防止

`attachToSearchInput` は `searchInput === input` でガードしているが、Azure Portal が DOM を再生成して同じ role の別 input 要素を作った場合、古い input にリスナーが残る。`AbortController` を使えば古いリスナーをクリーンアップできる。

修正案:
```js
let abortController = null;

function attachToSearchInput(input) {
  if (searchInput === input) return;
  if (abortController) abortController.abort();
  abortController = new AbortController();
  const { signal } = abortController;
  searchInput = input;

  input.addEventListener('input', e => { /* ... */ }, { signal });
  input.addEventListener('focus', () => { /* ... */ }, { signal });
}
```

---

### 4. 検索ボックス検出の堅牢化

Azure Portal は頻繁に UI が更新される。`aria-label` や `placeholder` の文言が変わると動作しなくなる可能性がある。現状のセレクタ:

```js
document.querySelector('input[aria-label*="検索"], input[placeholder*="検索"], input#search-box, input[data-testid="search-input"]')
```

対応方針:
- 英語版にも対応するため `"search"` / `"Search"` もセレクタに含める
- 定期的に Azure Portal の DOM 構造を確認してメンテナンスする
- セレクタを設定ファイルに切り出して変更を容易にすることも検討

---

### 5. innerHTML への値挿入時のエスケープ

現在は `data.js` の自前データのみを `innerHTML` に挿入しているため実質問題ないが、将来外部データ（ユーザー入力の検索語ハイライト等）を混ぜる場合は XSS リスクがある。

修正案:
```js
function escapeHtml(str) {
  return str.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}
```

すべてのテンプレートリテラル内の動的値を `escapeHtml()` で囲む。
