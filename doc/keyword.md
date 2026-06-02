# Azure主要サービス一覧（略称・名称・検索キーワード）

## アイデンティティ・アクセス管理

| 略称 | 英語名称 | 日本語名称 | ポータル検索キーワード | 説明 |
|------|----------|-----------|----------------------|------|
| Entra ID | Microsoft Entra ID | Microsoft Entra ID | `Entra` | クラウドベースのID・アクセス管理 |
| AAD | Azure Active Directory | Azure Active Directory | `Entra`（旧AADはEntra IDにリダイレクト） | Entra IDの旧名称（現在は使用非推奨） |
| RBAC | Role-Based Access Control | ロールベースのアクセス制御 | - ※各リソースの「アクセス制御 (IAM)」メニュー内 | ロールベースのアクセス制御 |
| ABAC | Attribute-Based Access Control | 属性ベースのアクセス制御 | - ※RBAC条件として設定 | 属性ベースのアクセス制御 |
| PIM | Privileged Identity Management | 特権ID管理 | `PIM` | 特権アクセス管理 |
| MI | Managed Identity | マネージドID | `マネージド ID` | マネージドID |
| MSI | Managed Service Identity | マネージドサービスID | - （旧名称、現在はMIを使用） | マネージドIDの旧名称（現在は使用非推奨） |
| SAMI | System-Assigned Managed Identity | システム割り当てマネージドID | - ※各リソースの「ID」メニュー内 | システム割り当てマネージドID |
| UAMI | User-Assigned Managed Identity | ユーザー割り当てマネージドID | `マネージド ID` | ユーザー割り当てマネージドID |
| RG | Resource Group | リソース グループ | `リソース グループ` | リソースグループ |

## コンピュート

| 略称 | 英語名称 | 日本語名称 | ポータル検索キーワード | 説明 |
|------|----------|-----------|----------------------|------|
| VM | Virtual Machines | 仮想マシン | `仮想マシン` | 仮想マシン |
| VMSS | Virtual Machine Scale Sets | 仮想マシン スケール セット | `スケール セット` | 仮想マシンスケールセット |
| - | Azure Managed Disk | マネージド ディスク | `ディスク` | VMに接続するブロックストレージ |
| AKS | Azure Kubernetes Service | Azure Kubernetes Service | `Kubernetes` | コンテナオーケストレーション |
| ACI | Azure Container Instances | コンテナー インスタンス | `コンテナー インスタンス` | コンテナインスタンス |
| - | App Service | App Service | `App Service` | Webアプリホスティング |
| - | Azure Functions | 関数アプリ | `関数アプリ` | サーバーレス関数 |
| - | Azure Logic Apps | ロジック アプリ | `Logic apps` | ワークフロー自動化 |
| - | Azure Automation | Azure Automation | `Automation アカウント` | Runbook・スケジュール実行・構成管理 |
| - | Azure Cloud Shell | Azure Cloud Shell | - ※ポータル上部のアイコンから起動 | ブラウザ上で動作するBash/PowerShellシェル環境 |

## ストレージ

| 略称 | 英語名称 | 日本語名称 | ポータル検索キーワード | 説明 |
|------|----------|-----------|----------------------|------|
| - | Storage Accounts | ストレージ アカウント | `ストレージ アカウント` | ストレージアカウント |
| Blob | Blob Storage | Blob Storage | ストレージ アカウント → 該当アカウント → `コンテナー` | オブジェクトストレージ |
| Queue | Queue Storage | Queue Storage | ストレージ アカウント → 該当アカウント → `キュー` | メッセージキュー |
| Table | Table Storage | Table Storage | ストレージ アカウント → 該当アカウント → `テーブル` | NoSQLデータストア |
| Files | Azure Files | Azure Files | ストレージ アカウント → 該当アカウント → `ファイル共有` | ファイル共有 |

## データベース

| 略称 | 英語名称 | 日本語名称 | ポータル検索キーワード | 説明 |
|------|----------|-----------|----------------------|------|
| SQL DB | Azure SQL Database | Azure SQL データベース | `SQL データベース` | マネージドSQL DB |
| SQL MI | Azure SQL Managed Instance | Azure SQL Managed Instance | `SQL マネージド インスタンス` | SQL マネージドインスタンス |
| - | Active Geo-Replication | アクティブ geo レプリケーション | - ※SQL Database配下の「レプリカ」メニュー内 | SQL Databaseを別リージョンに非同期レプリケート |
| Cosmos DB | Azure Cosmos DB | Azure Cosmos DB | `Cosmos DB` | グローバル分散NoSQL DB |
| - | Azure Database for PostgreSQL | Azure Database for PostgreSQL | `PostgreSQL` | マネージドPostgreSQL |
| - | Azure Database for MySQL | Azure Database for MySQL | `MySQL` | マネージドMySQL |

## ネットワーク

| 略称 | 英語名称 | 日本語名称 | ポータル検索キーワード | 説明 |
|------|----------|-----------|----------------------|------|
| VNet | Virtual Network | 仮想ネットワーク | `仮想ネットワーク` | 仮想ネットワーク |
| NSG | Network Security Group | ネットワーク セキュリティ グループ | `ネットワーク セキュリティ グループ` | ネットワークセキュリティグループ |
| ASG | Application Security Group | アプリケーション セキュリティ グループ | `アプリケーション セキュリティ グループ` | アプリの役割でVMをグループ化するNSGの補助機能 |
| NIC | Network Interface | ネットワーク インターフェイス | `ネットワーク インターフェイス` | ネットワークインターフェース |
| LB | Load Balancer | ロード バランサー | `ロード バランサー` | 負荷分散 |
| AppGW | Application Gateway | アプリケーション ゲートウェイ | `Application gateways` | L7負荷分散・WAF |
| - | Azure Traffic Manager | Azure Traffic Manager | `Traffic Manager プロファイル` | DNSベースのグローバルトラフィック負荷分散 |
| - | Azure Bastion | Azure Bastion | `Bastion` | ブラウザ経由でVMにセキュアアクセスするPaaSサービス |
| PE | Azure Private Endpoint | プライベート エンドポイント | `プライベート エンドポイント` | VNet内プライベートIPでAzureサービスにアクセス |
| - | Azure Private Link | Azure Private Link | `Private Link` | Private Endpointの基盤サービス |
| - | VNet Peering |仮想ネットワーク ピアリング | `ピアリング` ※VNet配下のメニュー内 | VNet同士をAzureバックボーン経由で接続 |
| UDR | User Defined Route | ユーザー定義ルート | `ルート テーブル` | カスタムルーティング設定（Route Table） |
| - | ExpressRoute | ExpressRoute | `ExpressRoute` | 専用線接続 |
| - | VPN Gateway | VPN ゲートウェイ | `Virtual network gateways` | VPN接続 |

## インフラ管理・ガバナンス

| 略称 | 英語名称 | 日本語名称 | ポータル検索キーワード | 説明 |
|------|----------|-----------|----------------------|------|
| ARM | Azure Resource Manager | Azure Resource Manager | - ※すべてのAzure操作の基盤、直接検索不要 | Azureのデプロイ・管理サービス |
| - | Azure Bicep | Azure Bicep | - ※ARM テンプレートのDSL、CLIで使用 | ARMテンプレートを簡潔に記述するDSL |
| - | Azure Policy | Azure Policy | `ポリシー` | リソースのコンプライアンス評価・強制・修復 |
| MG | Management Group | 管理グループ | `管理グループ` | サブスクリプションを階層管理する単位 |

## コスト管理・請求

| 略称 | 英語名称 | 日本語名称 | ポータル検索キーワード | 説明 |
|------|----------|-----------|----------------------|------|
| - | Microsoft Cost Management + Billing | コストの管理と請求 | `コスト管理` | コスト分析・請求管理の統合ポータル |
| - | Cost Analysis | コスト分析 | `コスト分析` | コストの可視化・分析ツール |
| - | Budgets | 予算 | `予算` ※Cost Management + Billing 配下 | 支出しきい値の設定・アラート |
| - | Azure Advisor (Cost) | Azure Advisor（コスト最適化） | `Advisor` | コスト最適化の推奨事項 |

## AI・機械学習

| 略称 | 英語名称 | 日本語名称 | ポータル検索キーワード | 説明 |
|------|----------|-----------|----------------------|------|
| - | Microsoft Foundry | Microsoft Foundry | `AI Foundry` | 旧 Azure AI Studio → Azure AI Foundry → Microsoft Foundry（統合AIプラットフォーム） |
| AOAI | Azure OpenAI Service | Azure OpenAI Service | `Azure OpenAI` | GPT/DALL-E等のモデルホスティング |
| - | Azure AI Search | Azure AI Search | `AI Search` | 旧 Cognitive Search。AI統合の全文検索・ベクトル検索 |
| - | Azure AI Services | Azure AI サービス | `AI services` | 旧 Cognitive Services。Vision/Speech/Language等のAI API群 |
| - | Azure Machine Learning | Azure Machine Learning | `Machine Learning` | MLモデルの学習・デプロイ・管理 |

## コンテナー

| 略称 | 英語名称 | 日本語名称 | ポータル検索キーワード | 説明 |
|------|----------|-----------|----------------------|------|
| ACA | Azure Container Apps | コンテナー アプリ | `コンテナー アプリ` | サーバーレスコンテナ実行環境（AKSより軽量） |

## ネットワーク・セキュリティ（追加分）

| 略称 | 英語名称 | 日本語名称 | ポータル検索キーワード | 説明 |
|------|----------|-----------|----------------------|------|
| AFD | Azure Front Door | Azure Front Door | `Front Door` | グローバルL7ロードバランサー + CDN |
| - | Azure Firewall | Azure Firewall | `ファイアウォール` | クラウドネイティブネットワークファイアウォール |
| WAF | Web Application Firewall | Web アプリケーション ファイアウォール | `WAF` | AppGW/Front Door上のWebアプリ保護 |
| - | Azure DDoS Protection | Azure DDoS Protection | `DDoS` | DDoS攻撃からの保護 |
| - | Azure DNS | Azure DNS | `DNS ゾーン` | DNSホスティング |

## 統合・API

| 略称 | 英語名称 | 日本語名称 | ポータル検索キーワード | 説明 |
|------|----------|-----------|----------------------|------|
| APIM | Azure API Management | API Management | `API Management` | APIゲートウェイ・開発者ポータル |
| - | Azure Service Bus | Service Bus | `Service Bus` | エンタープライズメッセージブローカー |
| - | Azure Event Hubs | Event Hubs | `Event Hubs` | ビッグデータストリーミング取り込み |
| - | Azure Event Grid | Event Grid | `Event Grid` | イベントルーティングサービス |

## セキュリティ・コンプライアンス

| 略称 | 英語名称 | 日本語名称 | ポータル検索キーワード | 説明 |
|------|----------|-----------|----------------------|------|
| MDfC | Microsoft Defender for Cloud | Microsoft Defender for Cloud | `Defender` | 旧 Azure Security Center。クラウドセキュリティ態勢管理 |
| - | Microsoft Sentinel | Microsoft Sentinel | `Sentinel` | 旧 Azure Sentinel。クラウドネイティブSIEM/SOAR |

## DevOps・開発者ツール

| 略称 | 英語名称 | 日本語名称 | ポータル検索キーワード | 説明 |
|------|----------|-----------|----------------------|------|
| AzDevOps | Azure DevOps | Azure DevOps | `DevOps` ※別ポータル(dev.azure.com) | 開発プロセス管理 |
| ACR | Azure Container Registry | コンテナー レジストリ | `Container registries` | コンテナイメージ管理 |
| - | Azure Static Web Apps | Static Web Apps | `Static Web Apps` | 静的Webアプリ + サーバーレスAPI |

## 監視・運用

| 略称 | 英語名称 | 日本語名称 | ポータル検索キーワード | 説明 |
|------|----------|-----------|----------------------|------|
| - | Azure Monitor | Azure Monitor | `監視` | 監視・アラート |
| - | Log Analytics Workspace | Log Analytics ワークスペース | `Log Analytics` | ログ分析 |
| AppInsights | Application Insights | Application Insights | `Application Insights` | アプリケーション性能監視 |

## セキュリティ・シークレット管理

| 略称 | 英語名称 | 日本語名称 | ポータル検索キーワード | 説明 |
|------|----------|-----------|----------------------|------|
| KeyVault | Azure Key Vault | キー コンテナー | `キー コンテナー` | シークレット・鍵・証明書管理 |

## サブスクリプション・リソース管理

| 略称 | 英語名称 | 日本語名称 | ポータル検索キーワード | 説明 |
|------|----------|-----------|----------------------|------|
| - | Subscription | サブスクリプション | `サブスクリプション` | Azureサブスクリプション管理 |

## バックアップ・復旧

| 略称 | 英語名称 | 日本語名称 | ポータル検索キーワード | 説明 |
|------|----------|-----------|----------------------|------|
| - | Recovery Services Vault | Recovery Services コンテナー | `Recovery Services コンテナー` | バックアップ・復旧用コンテナー |
| - | Azure Backup | Azure Backup | `バックアップ センター` | バックアップ管理の統合ビュー |
| ASR | Azure Site Recovery | Azure Site Recovery | `Site Recovery` | ディザスターリカバリー |

## ネットワーク（追加）

| 略称 | 英語名称 | 日本語名称 | ポータル検索キーワード | 説明 |
|------|----------|-----------|----------------------|------|
| - | NAT Gateway | NAT ゲートウェイ | `NAT ゲートウェイ` | アウトバウンドNAT |
| - | Public IP Address | パブリック IP アドレス | `パブリック IP アドレス` | パブリックIPリソース |
| - | Network Watcher | Network Watcher | `Network Watcher` | ネットワーク診断・監視ツール |
| vWAN | Azure Virtual WAN | Azure Virtual WAN | `Virtual WAN` | グローバルトランジットネットワーク |

## データ・分析

| 略称 | 英語名称 | 日本語名称 | ポータル検索キーワード | 説明 |
|------|----------|-----------|----------------------|------|
| ADF | Azure Data Factory | Azure Data Factory | `データ ファクトリ` | データ統合・ETL/ELTパイプライン |
| - | Microsoft Purview | Microsoft Purview | `Purview` | データガバナンス・カタログ |
| - | Azure Synapse Analytics | Azure Synapse Analytics | `Synapse` | 統合分析サービス |
| - | Azure Databricks | Azure Databricks | `Databricks` | Sparkベースの分析プラットフォーム |
| - | Azure Stream Analytics | Azure Stream Analytics | `Stream Analytics` | リアルタイムストリーム処理 |

## キャッシュ・メッセージング（追加）

| 略称 | 英語名称 | 日本語名称 | ポータル検索キーワード | 説明 |
|------|----------|-----------|----------------------|------|
| - | Azure Cache for Redis | Azure Cache for Redis | `Redis` | インメモリキャッシュ |
| - | Azure SignalR Service | Azure SignalR Service | `SignalR` | リアルタイムWeb通信 |
| - | Notification Hubs | Notification Hubs | `Notification Hubs` | モバイルプッシュ通知 |

## その他よく使うサービス

| 略称 | 英語名称 | 日本語名称 | ポータル検索キーワード | 説明 |
|------|----------|-----------|----------------------|------|
| - | Activity Log | アクティビティ ログ | `アクティビティ ログ` | リソース操作の監査ログ |
| - | Availability Set | 可用性セット | `可用性セット` | VM冗長配置グループ |
| - | Azure Arc | Azure Arc | `Arc` | ハイブリッド・マルチクラウド管理 |
| - | Azure Migrate | Azure Migrate | `Azure Migrate` | 移行アセスメント・実行ツール |
| - | Azure Advisor | Azure Advisor | `Advisor` | コスト最適化・セキュリティ推奨事項 |

> **注意:**
> - ポータル検索キーワードはAzureポータル（日本語設定）で実際に検索確認済みです。
> - サービスによって日本語で検索できるもの（例: `仮想マシン`）と英語でしか検索できないもの（例: `Application gateways`）が混在しています。
> - Blob/Queue/Table/FilesはStorage Account配下のサービスのため、まず`ストレージ アカウント`を検索してからアクセスします。
> - RBAC/ABAC/SAMI等は独立サービスではなく、各リソースのメニュー内で設定します。
> - 公式ドキュメントでは略称を明示的に定義していないサービスが多いため、上記は一般的に使用されている略称です。
