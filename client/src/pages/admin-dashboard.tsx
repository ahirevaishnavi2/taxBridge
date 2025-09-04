import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Navbar from "@/components/navbar";
import BlockchainVisualizer from "@/components/blockchain-visualizer";
import { 
  Network, 
  Clock, 
  TrendingUp, 
  Users, 
  Settings, 
  AlertTriangle,
  CheckCircle,
  Activity,
  Database,
  Shield
} from "lucide-react";

export default function AdminDashboard() {
  const [selectedCountry, setSelectedCountry] = useState<string>("IN");

  const { data: transactions = [], isLoading: transactionsLoading } = useQuery({
    queryKey: ["/api/blockchain/transactions"],
  });

  const { data: countryNodes = [], isLoading: nodesLoading } = useQuery({
    queryKey: ["/api/country-nodes"],
  });

  // Mock admin stats
  const stats = {
    activeMTIs: 1247,
    creditsProcessed: "₹18.4Cr",
    pendingVerifications: 23,
    todaysSettlements: 156,
    networkUptime: "99.9%",
    avgResponseTime: "156ms",
    blocksToday: 127
  };

  if (transactionsLoading || nodesLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-muted rounded w-1/4"></div>
            <div className="h-32 bg-muted rounded"></div>
            <div className="grid grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-24 bg-muted rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Admin Header */}
        <Card className="mb-8 overflow-hidden" data-testid="card-admin-header">
          <div className="bg-gradient-to-r from-chart-3 to-primary p-6 text-primary-foreground">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold mb-1" data-testid="text-admin-dashboard-title">Tax Authority Dashboard</h1>
                <p className="text-primary-foreground/80" data-testid="text-admin-authority">Ministry of Finance - India Node</p>
              </div>
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <div className="text-xl font-bold" data-testid="text-admin-active-mtis">{stats.activeMTIs.toLocaleString()}</div>
                  <div className="text-xs text-primary-foreground/80">Active MTIs</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold" data-testid="text-admin-credits-processed">{stats.creditsProcessed}</div>
                  <div className="text-xs text-primary-foreground/80">Credits Processed</div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Network Status Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card data-testid="card-network-status">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">Network Status</span>
                <div className="w-3 h-3 bg-chart-2 rounded-full animate-pulse-blockchain"></div>
              </div>
              <div className="text-2xl font-bold text-chart-2" data-testid="text-network-status">Active</div>
              <div className="text-sm text-muted-foreground">All nodes synchronized</div>
            </CardContent>
          </Card>

          <Card data-testid="card-pending-verifications">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">Pending Verifications</span>
                <Clock className="h-4 w-4 text-orange-500" />
              </div>
              <div className="text-2xl font-bold" data-testid="text-pending-verifications">{stats.pendingVerifications}</div>
              <div className="text-sm text-muted-foreground">Requiring review</div>
            </CardContent>
          </Card>

          <Card data-testid="card-todays-settlements">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">Today's Settlements</span>
                <TrendingUp className="h-4 w-4 text-chart-2" />
              </div>
              <div className="text-2xl font-bold" data-testid="text-todays-settlements">{stats.todaysSettlements}</div>
              <div className="text-sm text-muted-foreground">Automated credits</div>
            </CardContent>
          </Card>

          <Card data-testid="card-system-performance">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">System Performance</span>
                <Activity className="h-4 w-4 text-primary" />
              </div>
              <div className="text-2xl font-bold text-primary" data-testid="text-system-uptime">{stats.networkUptime}</div>
              <div className="text-sm text-muted-foreground">Uptime • {stats.avgResponseTime} avg</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="blockchain" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4" data-testid="tabs-admin-navigation">
            <TabsTrigger value="blockchain" data-testid="tab-blockchain">Blockchain Explorer</TabsTrigger>
            <TabsTrigger value="nodes" data-testid="tab-nodes">Country Nodes</TabsTrigger>
            <TabsTrigger value="verifications" data-testid="tab-verifications">Verifications</TabsTrigger>
            <TabsTrigger value="analytics" data-testid="tab-analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="blockchain" className="space-y-6">
            {/* Blockchain Visualizer */}
            <Card data-testid="card-blockchain-visualizer">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Network className="mr-2 h-5 w-5 text-primary" />
                  Blockchain Network Visualization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <BlockchainVisualizer transactions={transactions} countryNodes={countryNodes} />
              </CardContent>
            </Card>

            {/* Recent Transactions */}
            <Card data-testid="card-blockchain-transactions">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Database className="mr-2 h-5 w-5 text-secondary" />
                  Recent Blockchain Transactions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transactions.slice(0, 10).map((tx: any) => (
                    <div key={tx.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg" data-testid={`admin-transaction-${tx.id}`}>
                      <div className="flex items-center space-x-4">
                        <div className="font-mono text-sm text-muted-foreground">Block #{tx.blockNumber}</div>
                        <div className="text-sm">
                          {tx.transactionType}: {tx.fromCountry} → {tx.toCountry}
                          {tx.amount && ` (${tx.currency} ${tx.amount})`}
                        </div>
                      </div>
                      <Badge variant={tx.status === "confirmed" ? "default" : "secondary"}>
                        {tx.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="nodes" className="space-y-6">
            <Card data-testid="card-country-nodes">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="mr-2 h-5 w-5 text-chart-2" />
                  Country Node Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  {countryNodes.map((node: any) => (
                    <Card key={node.id} className="p-4" data-testid={`country-node-${node.countryCode}`}>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                            <span className="text-xl">
                              {node.countryCode === "IN" ? "🇮🇳" : "🇩🇪"}
                            </span>
                          </div>
                          <div>
                            <h3 className="font-semibold">{node.countryName} Node</h3>
                            <p className="text-sm text-muted-foreground">{node.authorityName}</p>
                          </div>
                        </div>
                        <Badge variant={node.isActive ? "default" : "secondary"}>
                          {node.isActive ? "Online" : "Offline"}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Uptime:</span>
                          <span className="font-medium">{node.uptime}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Node Address:</span>
                          <span className="font-mono text-xs">{node.nodeAddress.slice(0, 10)}...</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Last Sync:</span>
                          <span>2 minutes ago</span>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="verifications" className="space-y-6">
            <Card data-testid="card-pending-verifications-details">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <AlertTriangle className="mr-2 h-5 w-5 text-orange-500" />
                  Pending Verifications ({stats.pendingVerifications})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[...Array(5)].map((_, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg" data-testid={`pending-verification-${index}`}>
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                          <Clock className="h-5 w-5 text-orange-600" />
                        </div>
                        <div>
                          <div className="font-medium">German Income Tax Receipt</div>
                          <div className="text-sm text-muted-foreground">
                            MTI-DE-IN-2024-{5847 + index} • Submitted 2 hours ago
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" data-testid={`button-review-${index}`}>Review</Button>
                        <Button size="sm" data-testid={`button-approve-${index}`}>Approve</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card data-testid="card-analytics-volume">
                <CardHeader>
                  <CardTitle className="text-lg">Transaction Volume</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary mb-2">₹18.4Cr</div>
                  <div className="text-sm text-muted-foreground">Total credits processed</div>
                  <div className="text-sm text-chart-2 mt-2">↗ +12% from last month</div>
                </CardContent>
              </Card>

              <Card data-testid="card-analytics-efficiency">
                <CardHeader>
                  <CardTitle className="text-lg">Settlement Efficiency</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-chart-2 mb-2">94.7%</div>
                  <div className="text-sm text-muted-foreground">Auto-settlement rate</div>
                  <div className="text-sm text-chart-2 mt-2">↗ +2.3% from last month</div>
                </CardContent>
              </Card>

              <Card data-testid="card-analytics-response">
                <CardHeader>
                  <CardTitle className="text-lg">Response Time</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-secondary mb-2">156ms</div>
                  <div className="text-sm text-muted-foreground">Average verification time</div>
                  <div className="text-sm text-chart-2 mt-2">↗ 15ms improvement</div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
