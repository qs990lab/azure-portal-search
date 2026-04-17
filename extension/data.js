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
  // その他
  { abbr: "AzDevOps", en: "Azure DevOps",                        ja: "Azure DevOps",                          keyword: "DevOps" },
  { abbr: "ACR",      en: "Azure Container Registry",            ja: "コンテナー レジストリ",                  keyword: "Container registries" },
  { abbr: "KeyVault", en: "Azure Key Vault",                     ja: "キー コンテナー",                       keyword: "キー コンテナー" },
  { abbr: null,       en: "Azure Monitor",                       ja: "Azure Monitor",                         keyword: "監視" },
  { abbr: null,       en: "Log Analytics Workspace",             ja: "Log Analytics ワークスペース",           keyword: "Log Analytics" },
  { abbr: "AppInsights", en: "Application Insights",             ja: "Application Insights",                  keyword: "Application Insights" },
];
