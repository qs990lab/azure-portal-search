# Changelog

## [0.0.2] - 2026-05-22

### 追加

- 対応サービスを大幅追加（43件 → 62件）
  - AI・機械学習: Microsoft Foundry / Azure OpenAI / AI Search / AI Services / Machine Learning
  - コンテナー: Azure Container Apps (ACA)
  - ネットワーク・セキュリティ: Front Door / Azure Firewall / WAF / DDoS Protection / Azure DNS
  - 統合・API: API Management / Service Bus / Event Hubs / Event Grid
  - セキュリティ: Microsoft Defender for Cloud / Microsoft Sentinel
  - DevOps: Static Web Apps

### 変更

- keyword.md のカテゴリ構成を再編（旧「その他主要サービス」を機能別に分割）

## [0.0.1] - 2026-04-19

### 初回リリース

- Azure Portal の検索ボックスに英語・略称を入力すると、日本語キーワードの候補をフローティングパネルで表示
- 候補をクリックすると日本語キーワードに置き換えて検索を実行
- パネルのドラッグ移動・最小化・閉じるに対応
- 対応サービス: VM / AKS / VNet / Key Vault / Cosmos DB など主要サービス（`doc/keyword.md` 参照）
