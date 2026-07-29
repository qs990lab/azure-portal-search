const AZURE_SERVICES = [
  // アイデンティティ・アクセス管理
  { abbr: "Entra ID", en: "Microsoft Entra ID",                  ja: "Microsoft Entra ID",                    keyword: "Entra" },
  { abbr: "PIM",      en: "Privileged Identity Management",      ja: "特権ID管理",                            keyword: "PIM" },
  { abbr: "UAMI",     en: "User-Assigned Managed Identity",      ja: "ユーザー割り当てマネージドID",           keyword: "マネージド ID" },
  { abbr: "RG",       en: "Resource Group",                      ja: "リソース グループ",                     keyword: "リソース グループ" },
  // コンピュート
  { abbr: "VM",       en: "Virtual Machine",                     ja: "仮想マシン",                            keyword: "仮想マシン" },
  { abbr: "VMSS",     en: "Virtual Machine Scale Set",           ja: "仮想マシン スケール セット",             keyword: "スケール セット" },
  { abbr: "AKS",      en: "Azure Kubernetes Service",            ja: "Azure Kubernetes Service",              keyword: "Kubernetes" },
  { abbr: "ACI",      en: "Azure Container Instances",           ja: "コンテナー インスタンス",                keyword: "コンテナー インスタンス" },
  { abbr: null,       en: "App Service",                         ja: "App Service",                           keyword: "App Service" },
  { abbr: null,       en: "Azure Functions",                     ja: "関数アプリ",                            keyword: "関数アプリ" },
  { abbr: null,       en: "Azure Logic Apps",                    ja: "ロジック アプリ",                       keyword: "Logic apps" },
  { abbr: null,       en: "Azure Automation",                    ja: "Automation アカウント",                 keyword: "Automation アカウント" },
  { abbr: null,       en: "Azure Managed Disk",                  ja: "マネージド ディスク",                   keyword: "ディスク" },
  // ストレージ
  { abbr: null,       en: "Storage Account",                     ja: "ストレージ アカウント",                  keyword: "ストレージ アカウント" },
  // データベース
  { abbr: "SQL DB",   en: "Azure SQL Database",                  ja: "Azure SQL データベース",                keyword: "SQL データベース" },
  { abbr: "SQL MI",   en: "Azure SQL Managed Instance",          ja: "Azure SQL Managed Instance",            keyword: "SQL マネージド インスタンス" },
  { abbr: "Cosmos DB",en: "Azure Cosmos DB",                     ja: "Azure Cosmos DB",                       keyword: "Cosmos DB" },
  { abbr: null,       en: "Azure Database for PostgreSQL",       ja: "Azure Database for PostgreSQL",         keyword: "PostgreSQL" },
  { abbr: null,       en: "Azure Database for MySQL",            ja: "Azure Database for MySQL",              keyword: "MySQL" },
  // ネットワーク
  { abbr: "VNet",     en: "Virtual Network",                     ja: "仮想ネットワーク",                      keyword: "仮想ネットワーク" },
  { abbr: "NSG",      en: "Network Security Group",              ja: "ネットワーク セキュリティ グループ",     keyword: "ネットワーク セキュリティ グループ" },
  { abbr: "ASG",      en: "Application Security Group",          ja: "アプリケーション セキュリティ グループ", keyword: "アプリケーション セキュリティ グループ" },
  { abbr: "NIC",      en: "Network Interface",                   ja: "ネットワーク インターフェイス",          keyword: "ネットワーク インターフェイス" },
  { abbr: "LB",       en: "Load Balancer",                       ja: "ロード バランサー",                     keyword: "ロード バランサー" },
  { abbr: "AppGW",    en: "Application Gateway",                 ja: "アプリケーション ゲートウェイ",          keyword: "Application gateways" },
  { abbr: null,       en: "Azure Traffic Manager",               ja: "Azure Traffic Manager",                 keyword: "Traffic Manager プロファイル" },
  { abbr: null,       en: "Azure Bastion",                       ja: "Azure Bastion",                         keyword: "Bastion" },
  { abbr: "PE",       en: "Azure Private Endpoint",              ja: "プライベート エンドポイント",            keyword: "プライベート エンドポイント" },
  { abbr: null,       en: "Azure Private Link",                  ja: "Azure Private Link",                    keyword: "Private Link" },
  { abbr: null,       en: "Virtual Network Peering",             ja: "仮想ネットワーク ピアリング",            keyword: "ピアリング" },
  { abbr: "UDR",      en: "User Defined Route",                  ja: "ユーザー定義ルート",                    keyword: "ルート テーブル" },
  { abbr: null,       en: "ExpressRoute",                        ja: "ExpressRoute",                          keyword: "ExpressRoute" },
  { abbr: null,       en: "VPN Gateway",                         ja: "VPN ゲートウェイ",                      keyword: "Virtual network gateways" },
  // インフラ管理・ガバナンス
  { abbr: null,       en: "Azure Policy",                        ja: "Azure Policy",                          keyword: "ポリシー" },
  { abbr: "MG",       en: "Management Group",                    ja: "管理グループ",                          keyword: "管理グループ" },
  // コスト管理・請求
  { abbr: null,       en: "Microsoft Cost Management + Billing", ja: "コストの管理と請求",                    keyword: "コスト管理" },
  { abbr: null,       en: "Cost Analysis",                       ja: "コスト分析",                            keyword: "コスト分析" },
  { abbr: null,       en: "Budgets",                             ja: "予算",                                  keyword: "予算" },
  // AI・機械学習
  { abbr: null,       en: "Microsoft Foundry",                   ja: "Microsoft Foundry",                     keyword: "AI Foundry" },
  { abbr: "AOAI",     en: "Azure OpenAI Service",                ja: "Azure OpenAI Service",                  keyword: "Azure OpenAI" },
  { abbr: null,       en: "Azure AI Search",                     ja: "Azure AI Search",                       keyword: "AI Search" },
  { abbr: null,       en: "Azure AI Services",                   ja: "Azure AI サービス",                     keyword: "AI services" },
  { abbr: null,       en: "Azure Machine Learning",              ja: "Azure Machine Learning",                keyword: "Machine Learning" },
  // コンテナー
  { abbr: "ACA",      en: "Azure Container Apps",                ja: "コンテナー アプリ",                     keyword: "コンテナー アプリ" },
  // ネットワーク・セキュリティ（追加）
  { abbr: "AFD",      en: "Azure Front Door",                    ja: "Azure Front Door",                      keyword: "Front Door" },
  { abbr: null,       en: "Azure Firewall",                      ja: "Azure Firewall",                        keyword: "ファイアウォール" },
  { abbr: "WAF",      en: "Web Application Firewall",            ja: "Web アプリケーション ファイアウォール",  keyword: "WAF" },
  { abbr: null,       en: "Azure DDoS Protection",               ja: "Azure DDoS Protection",                 keyword: "DDoS" },
  { abbr: null,       en: "Azure DNS",                           ja: "Azure DNS",                             keyword: "DNS ゾーン" },
  // 統合・API
  { abbr: "APIM",     en: "Azure API Management",                ja: "API Management",                        keyword: "API Management" },
  { abbr: null,       en: "Azure Service Bus",                   ja: "Service Bus",                           keyword: "Service Bus" },
  { abbr: null,       en: "Azure Event Hubs",                    ja: "Event Hubs",                            keyword: "Event Hubs" },
  { abbr: null,       en: "Azure Event Grid",                    ja: "Event Grid",                            keyword: "Event Grid" },
  // セキュリティ・コンプライアンス
  { abbr: "MDfC",     en: "Microsoft Defender for Cloud",        ja: "Microsoft Defender for Cloud",           keyword: "Defender" },
  { abbr: null,       en: "Microsoft Sentinel",                  ja: "Microsoft Sentinel",                    keyword: "Sentinel" },
  // DevOps・開発者ツール
  { abbr: "AzDevOps", en: "Azure DevOps",                        ja: "Azure DevOps",                          keyword: "DevOps" },
  { abbr: "ACR",      en: "Azure Container Registry",            ja: "コンテナー レジストリ",                  keyword: "Container registries" },
  { abbr: null,       en: "Azure Static Web Apps",               ja: "Static Web Apps",                       keyword: "Static Web Apps" },
  // 監視・運用
  { abbr: null,       en: "Azure Monitor",                       ja: "Azure Monitor",                         keyword: "監視" },
  { abbr: null,       en: "Log Analytics Workspace",             ja: "Log Analytics ワークスペース",           keyword: "Log Analytics" },
  { abbr: "AppInsights", en: "Application Insights",             ja: "Application Insights",                  keyword: "Application Insights" },
  // セキュリティ・シークレット管理
  { abbr: "KeyVault", en: "Azure Key Vault",                     ja: "キー コンテナー",                       keyword: "キー コンテナー" },
  // サブスクリプション・リソース管理
  { abbr: null,       en: "Subscription",                        ja: "サブスクリプション",                    keyword: "サブスクリプション" },
  // コスト管理（追加）
  { abbr: null,       en: "Azure Advisor",                       ja: "Azure Advisor",                         keyword: "Advisor" },
  // アイデンティティ（追加）
  { abbr: "AAD",      en: "Azure Active Directory",              ja: "Azure Active Directory",                keyword: "Entra" },
  { abbr: "MI",       en: "Managed Identity",                    ja: "マネージドID",                          keyword: "マネージド ID" },
  // バックアップ・復旧
  { abbr: null,       en: "Recovery Services Vault",             ja: "Recovery Services コンテナー",           keyword: "Recovery Services コンテナー" },
  { abbr: null,       en: "Azure Backup",                        ja: "Azure Backup",                          keyword: "バックアップ センター" },
  { abbr: "ASR",      en: "Azure Site Recovery",                 ja: "Azure Site Recovery",                   keyword: "Site Recovery" },
  // ネットワーク（追加）
  { abbr: null,       en: "NAT Gateway",                         ja: "NAT ゲートウェイ",                      keyword: "NAT ゲートウェイ" },
  { abbr: null,       en: "Public IP Address",                   ja: "パブリック IP アドレス",                 keyword: "パブリック IP アドレス" },
  { abbr: null,       en: "Network Watcher",                     ja: "Network Watcher",                       keyword: "Network Watcher" },
  { abbr: "vWAN",     en: "Azure Virtual WAN",                   ja: "Azure Virtual WAN",                     keyword: "Virtual WAN" },
  // データ・分析
  { abbr: "ADF",      en: "Azure Data Factory",                  ja: "Azure Data Factory",                    keyword: "データ ファクトリ" },
  { abbr: null,       en: "Microsoft Purview",                   ja: "Microsoft Purview",                     keyword: "Purview" },
  { abbr: null,       en: "Azure Synapse Analytics",             ja: "Azure Synapse Analytics",               keyword: "Synapse" },
  { abbr: null,       en: "Azure Databricks",                    ja: "Azure Databricks",                      keyword: "Databricks" },
  { abbr: null,       en: "Azure Stream Analytics",              ja: "Azure Stream Analytics",                keyword: "Stream Analytics" },
  // キャッシュ・メッセージング（追加）
  { abbr: null,       en: "Azure Cache for Redis",               ja: "Azure Cache for Redis",                 keyword: "Redis" },
  { abbr: null,       en: "Azure SignalR Service",               ja: "Azure SignalR Service",                  keyword: "SignalR" },
  { abbr: null,       en: "Notification Hubs",                   ja: "Notification Hubs",                     keyword: "Notification Hubs" },
  // その他よく使うサービス
  { abbr: null,       en: "Activity Log",                        ja: "アクティビティ ログ",                   keyword: "アクティビティ ログ" },
  { abbr: null,       en: "Availability Set",                    ja: "可用性セット",                          keyword: "可用性セット" },
  { abbr: null,       en: "Azure Arc",                           ja: "Azure Arc",                             keyword: "Arc" },
  { abbr: null,       en: "Azure Migrate",                       ja: "Azure Migrate",                         keyword: "Azure Migrate" },
  // 追加サービス
  { abbr: "AVD",      en: "Azure Virtual Desktop",               ja: "Azure Virtual Desktop",                 keyword: "Virtual Desktop" },
  { abbr: null,       en: "Azure Managed Grafana",               ja: "Azure Managed Grafana",                 keyword: "Managed Grafana" },
  { abbr: null,       en: "Azure App Testing",                   ja: "Azure App Testing",                     keyword: "Azure App Testing" },
  { abbr: "ADE",      en: "Azure Deployment Environments",       ja: "Azure Deployment Environments",         keyword: "Dev centers" },
  { abbr: null,       en: "Azure Service Health",                ja: "サービス正常性",                        keyword: "サービス正常性" },
  { abbr: null,       en: "Azure Resource Graph",                ja: "Resource Graph エクスプローラー",         keyword: "Resource Graph エクスプローラー" },
  { abbr: null,       en: "Azure Batch",                         ja: "Batch アカウント",                      keyword: "Batch" },
  { abbr: "CDN",      en: "Azure CDN",                           ja: "Azure CDN",                             keyword: "フロント ドアと CDN のプロファイル" },
  { abbr: null,       en: "Azure Spot Virtual Machine",          ja: "スポット仮想マシン",                    keyword: "スポット" },
  { abbr: null,       en: "Proximity Placement Group",           ja: "近接通信配置グループ",                  keyword: "近接通信配置グループ" },
  { abbr: null,       en: "Azure IoT Hub",                       ja: "IoT Hub",                               keyword: "IoT Hub" },
  { abbr: null,       en: "Azure Digital Twins",                 ja: "Azure Digital Twins",                   keyword: "Digital Twins" },
  { abbr: null,       en: "Azure App Configuration",             ja: "App Configuration",                     keyword: "App Configuration" },
  { abbr: null,       en: "Azure Content Delivery Network",      ja: "コンテンツ配信ネットワーク",             keyword: "フロント ドアと CDN のプロファイル" },
  { abbr: null,       en: "Azure Image Builder",                 ja: "イメージ ビルダー",                     keyword: "イメージ テンプレート" },
  { abbr: null,       en: "Azure Disk Encryption",               ja: "ディスク暗号化",                        keyword: "ディスク暗号化セット" },
  { abbr: null,       en: "Azure Maintenance Configuration",     ja: "メンテナンス構成",                      keyword: "メンテナンス構成" },
  { abbr: null,       en: "Azure Private DNS Zone",              ja: "プライベート DNS ゾーン",                keyword: "プライベート DNS ゾーン" },
];
