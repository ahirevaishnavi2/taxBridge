import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/navbar";
import { 
  BusFront, 
  Lock, 
  Network, 
  Shield, 
  File, 
  CreditCard, 
  Settings, 
  Globe,
  Check,
  X,
  Clock,
  Search,
  Upload,
  FileDown,
  History,
  Rocket,
  Play,
  ChevronRight
} from "lucide-react";

export default function Landing() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState<"user" | "admin">("user");
  const [dtaaFrom, setDtaaFrom] = useState("");
  const [dtaaTo, setDtaaTo] = useState("");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-lg">
              <Badge className="inline-flex items-center mb-6" data-testid="badge-secure-network">
                <Lock className="mr-2 h-4 w-4" />
                Secure Blockchain Network
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6" data-testid="text-hero-title">
                Seamless Cross-Border{" "}
                <span className="text-primary">Tax Credit</span>{" "}
                Settlement
              </h1>
              <p className="text-lg text-muted-foreground mb-8" data-testid="text-hero-subtitle">
                TaxBridge is a blockchain-powered system that enables transparent, secure, and automated tax credit transfers between countries for migrant workers and global citizens.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="px-8 py-3"
                  onClick={() => setLocation("/onboarding")}
                  data-testid="button-how-it-works"
                >
                  <Play className="mr-2 h-4 w-4" />
                  See How It Works
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="px-8 py-3"
                  data-testid="button-request-demo"
                >
                  Request Demo
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <Card className="shadow-xl border" data-testid="card-flow-visualization">
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-2xl">🇮🇳</span>
                      </div>
                      <span className="text-sm font-medium text-muted-foreground">India</span>
                    </div>
                    <div className="flex-1 flex items-center justify-center">
                      <div className="w-full max-w-xs">
                        <div className="h-1 bg-primary rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-primary to-secondary animate-pulse-blockchain"></div>
                        </div>
                        <div className="text-center mt-2">
                          <span className="text-xs text-muted-foreground">Tax Credits Flowing</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-2xl">🇩🇪</span>
                      </div>
                      <span className="text-sm font-medium text-muted-foreground">Germany</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="bg-muted rounded-lg p-4">
                      <div className="text-2xl font-bold text-primary" data-testid="text-credits-processed">₹2.4M</div>
                      <div className="text-xs text-muted-foreground">Credits Processed</div>
                    </div>
                    <div className="bg-muted rounded-lg p-4">
                      <div className="text-2xl font-bold text-secondary" data-testid="text-active-users">1,247</div>
                      <div className="text-xs text-muted-foreground">Active Users</div>
                    </div>
                    <div className="bg-muted rounded-lg p-4">
                      <div className="text-2xl font-bold text-accent" data-testid="text-uptime">99.9%</div>
                      <div className="text-xs text-muted-foreground">Uptime</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6" data-testid="text-problem-title">
              The Global Tax Challenge for Migrant Workers
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-problem-subtitle">
              Every year, millions of migrants lose money due to poor cross-border tax infrastructure. TaxBridge fixes that.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: X, title: "Double Taxation", desc: "Despite DTAA treaties, workers face complex double taxation issues" },
              { icon: File, title: "Complex Manual Filings", desc: "Overwhelming paperwork to claim legitimate tax credits" },
              { icon: X, title: "Lack of Transparency", desc: "No clear visibility between different tax authorities" },
              { icon: X, title: "Zero Portability", desc: "Tax benefits can't follow workers across borders" }
            ].map((item, index) => (
              <Card key={index} className="text-center p-6 border-destructive/20 bg-destructive/5" data-testid={`card-problem-${index}`}>
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <item.icon className="text-destructive h-6 w-6" />
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-24 bg-gradient-to-b from-background to-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6" data-testid="text-solution-title">
              TaxBridge: Your Cross-Border Tax Credit Layer
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-solution-subtitle">
              TaxBridge ensures transparency, trust, and compliance without compromising sovereignty or data privacy.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Network, title: "Permissioned Blockchain Network", desc: "Secure blockchain infrastructure exclusively for tax authorities to maintain sovereignty", color: "primary" },
              { icon: Shield, title: "Zero-Knowledge Proofs", desc: "Privacy-preserving verification of tax payments without exposing sensitive data", color: "secondary" },
              { icon: File, title: "Smart Contracts", desc: "Automated enforcement of Double Taxation Avoidance Agreements (DTAAs)", color: "accent" },
              { icon: CreditCard, title: "Migrant Tax Identity", desc: "Secure and portable tax credentials that follow you across borders", color: "chart-1" },
              { icon: Settings, title: "Automated Settlement", desc: "Seamless credit settlement directly to your home country's tax system", color: "chart-2" },
              { icon: Globe, title: "Global Compatibility", desc: "Built to scale across 100+ country pairs with existing tax treaties", color: "chart-3" }
            ].map((item, index) => (
              <Card key={index} className="p-8 shadow-sm" data-testid={`card-solution-${index}`}>
                <CardContent className="p-0">
                  <div className={`w-12 h-12 bg-${item.color}/10 rounded-lg flex items-center justify-center mb-6`}>
                    <item.icon className={`text-${item.color} h-6 w-6`} />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6" data-testid="text-how-it-works-title">
              How TaxBridge Works
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-how-it-works-subtitle">
              A simple, secure, and automated process that eliminates complexity while ensuring compliance.
            </p>
          </div>
          <div className="relative">
            <div className="grid md:grid-cols-5 gap-8 relative">
              {[
                { step: 1, title: "Pay Tax Abroad", desc: "Migrant pays tax in foreign country (e.g., Germany)", color: "primary" },
                { step: 2, title: "Generate ZKP", desc: "Tax authority creates zero-knowledge proof of payment", color: "secondary" },
                { step: 3, title: "Blockchain Upload", desc: "Proof uploaded to bilateral blockchain node", color: "accent" },
                { step: 4, title: "Smart Verification", desc: "Home country verifies using DTAA smart contract", color: "chart-1" },
                { step: 5, title: "Auto Credit", desc: "Tax credit automatically reflected via MTI system", color: "chart-2" }
              ].map((item, index) => (
                <div key={index} className="text-center relative" data-testid={`step-${item.step}`}>
                  <div className={`w-16 h-16 bg-${item.color} rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold text-xl`}>
                    {item.step}
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                  {index < 4 && (
                    <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-border -translate-y-0.5"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6" data-testid="text-preview-title">
              User Experience Preview
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-preview-subtitle">
              Simple, intuitive interfaces for both migrant workers and tax authorities.
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-8">
            <Card className="p-1 shadow-sm inline-flex" data-testid="card-tab-navigation">
              <Button
                variant={activeTab === "user" ? "default" : "ghost"}
                onClick={() => setActiveTab("user")}
                className="px-6 py-3"
                data-testid="button-user-tab"
              >
                <CreditCard className="mr-2 h-4 w-4" />
                User Dashboard
              </Button>
              <Button
                variant={activeTab === "admin" ? "default" : "ghost"}
                onClick={() => setActiveTab("admin")}
                className="px-6 py-3"
                data-testid="button-admin-tab"
              >
                <Settings className="mr-2 h-4 w-4" />
                Admin Panel
              </Button>
            </Card>
          </div>

          {/* User Dashboard Preview */}
          {activeTab === "user" && (
            <div className="max-w-5xl mx-auto" data-testid="div-user-dashboard-preview">
              <Card className="shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-primary to-secondary p-6 text-primary-foreground">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-semibold" data-testid="text-welcome-user">Welcome back, Raj Patel</h3>
                      <p className="text-primary-foreground/80" data-testid="text-mti-display">Migrant Tax ID: MTI-DE-IN-2024-5847</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold" data-testid="text-credits-available">€4,250</div>
                      <div className="text-sm text-primary-foreground/80">Credits Available</div>
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="grid md:grid-cols-3 gap-4 mb-8">
                    {[
                      { icon: Upload, title: "Upload Receipt", desc: "Add new tax payment", testId: "button-upload-receipt" },
                      { icon: FileDown, title: "File Return", desc: "Submit to home country", testId: "button-file-return" },
                      { icon: History, title: "View History", desc: "Track all transactions", testId: "button-view-history" }
                    ].map((action, index) => (
                      <Button
                        key={index}
                        variant="ghost"
                        className="flex items-center p-4 h-auto text-left justify-start"
                        data-testid={action.testId}
                      >
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                          <action.icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <div className="font-medium">{action.title}</div>
                          <div className="text-sm text-muted-foreground">{action.desc}</div>
                        </div>
                      </Button>
                    ))}
                  </div>

                  <div className="bg-muted/50 rounded-lg p-6">
                    <h4 className="font-semibold mb-4 flex items-center" data-testid="text-recent-transactions-title">
                      <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
                      Recent Transactions
                    </h4>
                    <div className="space-y-4">
                      <Card className="p-4" data-testid="card-recent-transaction-1">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-10 h-10 bg-chart-2/10 rounded-lg flex items-center justify-center">
                              <Check className="h-5 w-5 text-chart-2" />
                            </div>
                            <div>
                              <div className="font-medium">German Income Tax Q4 2024</div>
                              <div className="text-sm text-muted-foreground">Verified on blockchain • Block #45821</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold">€1,250</div>
                            <div className="text-sm text-chart-2">Available for credit</div>
                          </div>
                        </div>
                      </Card>
                      <Card className="p-4" data-testid="card-recent-transaction-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                              <Clock className="h-5 w-5 text-orange-600" />
                            </div>
                            <div>
                              <div className="font-medium">German VAT Refund</div>
                              <div className="text-sm text-muted-foreground">Pending verification • Submitted 2 days ago</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold">€380</div>
                            <div className="text-sm text-orange-600">Pending</div>
                          </div>
                        </div>
                      </Card>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Admin Dashboard Preview */}
          {activeTab === "admin" && (
            <div className="max-w-5xl mx-auto" data-testid="div-admin-dashboard-preview">
              <Card className="shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-chart-3 to-primary p-6 text-primary-foreground">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-semibold" data-testid="text-admin-title">Tax Authority Dashboard</h3>
                      <p className="text-primary-foreground/80" data-testid="text-admin-subtitle">Ministry of Finance - India Node</p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-center">
                        <div className="text-lg font-bold" data-testid="text-active-mtis">1,247</div>
                        <div className="text-xs text-primary-foreground/80">Active MTIs</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold" data-testid="text-credits-processed-admin">₹18.4Cr</div>
                        <div className="text-xs text-primary-foreground/80">Credits Processed</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="grid md:grid-cols-3 gap-6 mb-8">
                    <Card className="bg-muted/50 p-4" data-testid="card-network-status">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-muted-foreground">Network Status</span>
                        <div className="w-3 h-3 bg-chart-2 rounded-full animate-pulse-blockchain"></div>
                      </div>
                      <div className="text-2xl font-bold">Active</div>
                      <div className="text-sm text-muted-foreground">All nodes synchronized</div>
                    </Card>
                    <Card className="bg-muted/50 p-4" data-testid="card-pending-verifications">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-muted-foreground">Pending Verifications</span>
                        <Clock className="h-4 w-4 text-orange-500" />
                      </div>
                      <div className="text-2xl font-bold">23</div>
                      <div className="text-sm text-muted-foreground">Requiring review</div>
                    </Card>
                    <Card className="bg-muted/50 p-4" data-testid="card-todays-settlements">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-muted-foreground">Today's Settlements</span>
                        <ChevronRight className="h-4 w-4 text-chart-2" />
                      </div>
                      <div className="text-2xl font-bold">156</div>
                      <div className="text-sm text-muted-foreground">Automated credits</div>
                    </Card>
                  </div>

                  <div className="bg-muted/30 rounded-lg p-6">
                    <h4 className="font-semibold mb-4 flex items-center" data-testid="text-blockchain-transactions-title">
                      <Network className="mr-2 h-4 w-4 text-primary" />
                      Recent Blockchain Transactions
                    </h4>
                    <div className="space-y-3">
                      {[
                        { block: "#45823", desc: "ZKP Verification: MTI-DE-IN-2024-5849", testId: "transaction-45823" },
                        { block: "#45822", desc: "Credit Settlement: €890 → ₹78,120", testId: "transaction-45822" },
                        { block: "#45821", desc: "DTAA Rule Update: India-Germany Treaty v2.1", testId: "transaction-45821" }
                      ].map((tx, index) => (
                        <Card key={index} className="p-4" data-testid={tx.testId}>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className="font-mono text-sm text-muted-foreground">Block {tx.block}</div>
                              <div className="text-sm">{tx.desc}</div>
                            </div>
                            <div className="text-sm text-chart-2 font-medium">Confirmed</div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </section>

      {/* Interactive Tools Section */}
      <section className="py-24 bg-gradient-to-b from-background to-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6" data-testid="text-tools-title">
              Interactive Tools & Resources
            </h2>
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            {/* DTAA Checker Tool */}
            <Card className="p-8 shadow-sm" data-testid="card-dtaa-checker">
              <h3 className="text-xl font-semibold mb-6 flex items-center">
                <Search className="mr-3 h-5 w-5 text-primary" />
                DTAA Checker Tool
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">From Country</label>
                    <Select value={dtaaFrom} onValueChange={setDtaaFrom} data-testid="select-from-country">
                      <SelectTrigger>
                        <SelectValue placeholder="Select country" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="IN">🇮🇳 India</SelectItem>
                        <SelectItem value="US">🇺🇸 United States</SelectItem>
                        <SelectItem value="GB">🇬🇧 United Kingdom</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">To Country</label>
                    <Select value={dtaaTo} onValueChange={setDtaaTo} data-testid="select-to-country">
                      <SelectTrigger>
                        <SelectValue placeholder="Select country" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="DE">🇩🇪 Germany</SelectItem>
                        <SelectItem value="FR">🇫🇷 France</SelectItem>
                        <SelectItem value="SG">🇸🇬 Singapore</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button className="w-full" data-testid="button-check-treaty">
                  Check Treaty Rules
                </Button>
                <Card className="bg-muted/50 p-4" data-testid="card-dtaa-results">
                  <div className="flex items-center space-x-2 mb-2">
                    <Check className="h-4 w-4 text-chart-2" />
                    <span className="font-medium">DTAA Available</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Income tax credits: Up to 100% • Corporate tax: 15% withholding • Dividend tax: 10%
                  </div>
                </Card>
              </div>
            </Card>

            {/* Receipt Inbox Preview */}
            <Card className="p-8 shadow-sm" data-testid="card-receipt-inbox">
              <h3 className="text-xl font-semibold mb-6 flex items-center">
                <File className="mr-3 h-5 w-5 text-secondary" />
                Receipt Inbox
              </h3>
              <div className="space-y-4">
                <Card className="p-4 bg-muted/50" data-testid="card-receipt-item-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-chart-2/10 rounded-lg flex items-center justify-center">
                        <File className="h-5 w-5 text-chart-2" />
                      </div>
                      <div>
                        <div className="font-medium">German Income Tax Q4</div>
                        <div className="text-sm text-muted-foreground">Verified • IPFS: Qm9vM...R7kL</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-chart-2">€1,250</div>
                      <div className="text-xs text-muted-foreground">12/15/2024</div>
                    </div>
                  </div>
                </Card>
                <Card className="p-4 bg-muted/50" data-testid="card-receipt-item-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Clock className="h-5 w-5 text-orange-600" />
                      </div>
                      <div>
                        <div className="font-medium">Social Security Contrib.</div>
                        <div className="text-sm text-muted-foreground">Pending encryption</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-orange-600">€320</div>
                      <div className="text-xs text-muted-foreground">12/20/2024</div>
                    </div>
                  </div>
                </Card>
                <Button variant="outline" className="w-full" data-testid="button-upload-new-receipt">
                  <Upload className="mr-2 h-4 w-4" />
                  Upload New Receipt
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-6" data-testid="text-cta-title">
            Ready to Transform Cross-Border Tax Settlement?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto" data-testid="text-cta-subtitle">
            Join the pilot program and be part of the future of transparent, automated tax credit settlements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              className="px-8 py-4"
              onClick={() => setLocation("/onboarding")}
              data-testid="button-join-pilot"
            >
              <Rocket className="mr-2 h-4 w-4" />
              Join Pilot Program
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="px-8 py-4 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
              data-testid="button-download-whitepaper"
            >
              Download Whitepaper
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <BusFront className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold" data-testid="text-footer-brand">TaxBridge</span>
              </div>
              <p className="text-muted-foreground mb-4 max-w-md" data-testid="text-footer-description">
                Blockchain-powered cross-border tax credit settlement for transparent, fair global taxation.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4" data-testid="text-footer-product-title">Product</h4>
              <div className="space-y-2">
                <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="link-how-it-works">How It Works</a>
                <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="link-technology">Technology</a>
                <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="link-security">Security</a>
                <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="link-pilot-program">Pilot Program</a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4" data-testid="text-footer-resources-title">Resources</h4>
              <div className="space-y-2">
                <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="link-documentation">Documentation</a>
                <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="link-api-reference">API Reference</a>
                <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="link-whitepaper">Whitepaper</a>
                <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="link-support">Support</a>
              </div>
            </div>
          </div>
          <div className="border-t mt-12 pt-8 text-center text-muted-foreground">
            <p data-testid="text-footer-copyright">&copy; 2025 TaxBridge. Built for transparent, fair global taxation.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
