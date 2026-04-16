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
| AKS | Azure Kubernetes Service | Azure Kubernetes Service | `Kubernetes` | コンテナオーケストレーション |
| ACI | Azure Container Instances | コンテナー インスタンス | `コンテナー インスタンス` | コンテナインスタンス |
| - | App Service | App Service | `App Service` | Webアプリホスティング |
| - | Azure Functions | 関数アプリ | `関数アプリ` | サーバーレス関数 |
| - | Azure Logic Apps | ロジック アプリ | `Logic apps` | ワークフロー自動化 |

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
| Cosmos DB | Azure Cosmos DB | Azure Cosmos DB | `Cosmos DB` | グローバル分散NoSQL DB |
| - | Azure Database for PostgreSQL | Azure Database for PostgreSQL | `PostgreSQL` | マネージドPostgreSQL |
| - | Azure Database for MySQL | Azure Database for MySQL | `MySQL` | マネージドMySQL |

## ネットワーク

| 略称 | 英語名称 | 日本語名称 | ポータル検索キーワード | 説明 |
|------|----------|-----------|----------------------|------|
| VNet | Virtual Network | 仮想ネットワーク | `仮想ネットワーク` | 仮想ネットワーク |
| NSG | Network Security Group | ネットワーク セキュリティ グループ | `ネットワーク セキュリティ グループ` | ネットワークセキュリティグループ |
| NIC | Network Interface | ネットワーク インターフェイス | `ネットワーク インターフェイス` | ネットワークインターフェース |
| LB | Load Balancer | ロード バランサー | `ロード バランサー` | 負荷分散 |
| AppGW | Application Gateway | アプリケーション ゲートウェイ | `Application gateways` | L7負荷分散・WAF |
| - | ExpressRoute | ExpressRoute | `ExpressRoute` | 専用線接続 |
| - | VPN Gateway | VPN ゲートウェイ | `Virtual network gateways` | VPN接続 |

## その他主要サービス

| 略称 | 英語名称 | 日本語名称 | ポータル検索キーワード | 説明 |
|------|----------|-----------|----------------------|------|
| AzDevOps | Azure DevOps | Azure DevOps | `DevOps` ※別ポータル(dev.azure.com) | 開発プロセス管理 |
| ACR | Azure Container Registry | コンテナー レジストリ | `Container registries` | コンテナイメージ管理 |
| KeyVault | Azure Key Vault | キー コンテナー | `キー コンテナー` | シークレット・鍵管理 |
| - | Azure Monitor | Azure Monitor | `監視` | 監視・アラート |
| - | Log Analytics Workspace | Log Analytics ワークスペース | `Log Analytics` | ログ分析 |
| AppInsights | Application Insights | Application Insights | `Application Insights` | アプリケーション性能監視 |

> **注意:**
> - ポータル検索キーワードはAzureポータル（日本語設定）で実際に検索確認済みです。
> - サービスによって日本語で検索できるもの（例: `仮想マシン`）と英語でしか検索できないもの（例: `Application gateways`）が混在しています。
> - Blob/Queue/Table/FilesはStorage Account配下のサービスのため、まず`ストレージ アカウント`を検索してからアクセスします。
> - RBAC/ABAC/SAMI等は独立サービスではなく、各リソースのメニュー内で設定します。
> - 公式ドキュメントでは略称を明示的に定義していないサービスが多いため、上記は一般的に使用されている略称です。
