# Changelog

## [1.1.0] - 2026-07-10

### 追加

- 対応サービスを追加（62件 → 78件）
  - Azure Virtual Desktop (AVD)
  - Azure Managed Grafana
  - Azure App Testing（旧 Azure Load Testing）
  - Azure Deployment Environments (ADE)
  - Azure Service Health（サービス正常性）
  - Azure Resource Graph エクスプローラー
  - Azure Batch
  - Azure CDN（フロント ドアと CDN のプロファイル）
  - Azure Spot Virtual Machine
  - Proximity Placement Group（近接通信配置グループ）
  - Azure IoT Hub
  - Azure Digital Twins
  - Azure App Configuration
  - Azure Image Builder
  - Azure Disk Encryption
  - Azure Maintenance Configuration
  - Azure Private DNS Zone
- 検索マッチ部分のハイライト表示

### 改善

- 検索ボックスからフォーカスが外れたらヒントパネルを自動非表示
- ポータル検索キーワードをWeb検索で再検証し修正
  - CDN → 「フロント ドアと CDN のプロファイル」
  - Service Health → 「サービス正常性」
  - Resource Graph → 「Resource Graph エクスプローラー」
  - Deployment Environments → 「Dev centers」

### 削除

- Azure Spring Apps（2025年3月廃止開始のため除外）

## [1.0.0] - 2026-05-24（公開リリース）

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
- 拡張機能名を「ポータル検索ヒント for Azure」に変更

## [0.0.1] - 2026-04-19（内部リリース）

### 初回リリース

- Azure Portal の検索ボックスに英語・略称を入力すると、日本語キーワードの候補をフローティングパネルで表示
- 候補をクリックすると日本語キーワードに置き換えて検索を実行
- パネルのドラッグ移動・最小化・閉じるに対応
- 対応サービス: VM / AKS / VNet / Key Vault / Cosmos DB など主要サービス（`doc/keyword.md` 参照）
