import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Network, Database, Zap, Activity } from "lucide-react";

interface BlockchainVisualizerProps {
  transactions: any[];
  countryNodes: any[];
}

export default function BlockchainVisualizer({ transactions, countryNodes }: BlockchainVisualizerProps) {
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [animatingTx, setAnimatingTx] = useState<string | null>(null);

  // Simulate live transaction flow
  useEffect(() => {
    if (transactions.length === 0) return;
    
    const interval = setInterval(() => {
      const randomTx = transactions[Math.floor(Math.random() * transactions.length)];
      setAnimatingTx(randomTx.id);
      
      setTimeout(() => {
        setAnimatingTx(null);
      }, 2000);
    }, 5000);

    return () => clearInterval(interval);
  }, [transactions]);

  const getNodeFlag = (countryCode: string) => {
    switch (countryCode) {
      case "IN": return "🇮🇳";
      case "DE": return "🇩🇪";
      default: return "🌐";
    }
  };

  const recentTransactions = transactions.slice(0, 5);

  return (
    <div className="space-y-6" data-testid="blockchain-visualizer">
      {/* Network Overview */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Country Nodes Visualization */}
        <Card className="p-6" data-testid="card-network-nodes">
          <h3 className="font-semibold mb-4 flex items-center">
            <Network className="mr-2 h-5 w-5 text-primary" />
            Network Nodes
          </h3>
          
          <div className="relative">
            {/* Central Blockchain */}
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center border-2 border-primary/20">
                <Database className="h-8 w-8 text-primary" />
              </div>
              <div className="text-center ml-4">
                <div className="font-semibold text-primary">TaxBridge Network</div>
                <div className="text-sm text-muted-foreground">Bilateral Blockchain</div>
              </div>
            </div>

            {/* Country Nodes */}
            <div className="flex justify-between items-center">
              {countryNodes.map((node, index) => (
                <div key={node.id} className="relative">
                  <Button
                    variant={selectedNode === node.id ? "default" : "outline"}
                    className="w-20 h-20 rounded-full p-2 flex flex-col items-center"
                    onClick={() => setSelectedNode(selectedNode === node.id ? null : node.id)}
                    data-testid={`node-button-${node.countryCode}`}
                  >
                    <span className="text-2xl mb-1">{getNodeFlag(node.countryCode)}</span>
                    <span className="text-xs">{node.countryCode}</span>
                  </Button>
                  
                  {/* Connection Line */}
                  {index === 0 && (
                    <div className="absolute top-10 left-full w-32 h-0.5 bg-gradient-to-r from-primary to-secondary">
                      {animatingTx && (
                        <div className="w-2 h-2 bg-chart-2 rounded-full absolute -top-0.5 animate-flow-data"></div>
                      )}
                    </div>
                  )}
                  
                  {/* Node Status */}
                  <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2">
                    <Badge variant={node.isActive ? "default" : "secondary"} className="text-xs">
                      <Activity className="w-3 h-3 mr-1" />
                      {node.isActive ? "Online" : "Offline"}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>

            {/* Network Stats */}
            <div className="grid grid-cols-3 gap-4 mt-8 text-center text-sm">
              <div>
                <div className="font-semibold text-chart-2" data-testid="text-network-uptime">99.9%</div>
                <div className="text-muted-foreground">Uptime</div>
              </div>
              <div>
                <div className="font-semibold text-primary" data-testid="text-avg-response">156ms</div>
                <div className="text-muted-foreground">Avg Response</div>
              </div>
              <div>
                <div className="font-semibold text-secondary" data-testid="text-blocks-today">
                  {45820 + Math.floor(Math.random() * 100)}
                </div>
                <div className="text-muted-foreground">Blocks Today</div>
              </div>
            </div>
          </div>
        </Card>

        {/* Selected Node Details */}
        <Card className="p-6" data-testid="card-node-details">
          <h3 className="font-semibold mb-4 flex items-center">
            <Database className="mr-2 h-5 w-5 text-secondary" />
            Node Details
          </h3>
          
          {selectedNode ? (
            <div className="space-y-4">
              {(() => {
                const node = countryNodes.find(n => n.id === selectedNode);
                if (!node) return null;
                
                return (
                  <>
                    <div className="flex items-center space-x-3">
                      <span className="text-3xl">{getNodeFlag(node.countryCode)}</span>
                      <div>
                        <h4 className="font-semibold" data-testid="text-selected-node-name">{node.countryName} Node</h4>
                        <p className="text-sm text-muted-foreground">{node.authorityName}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Status:</span>
                        <Badge variant={node.isActive ? "default" : "secondary"}>
                          {node.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Uptime:</span>
                        <span className="font-medium" data-testid="text-node-uptime">{node.uptime}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Node Address:</span>
                        <span className="font-mono text-xs" data-testid="text-node-address">
                          {node.nodeAddress.slice(0, 10)}...
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Last Sync:</span>
                        <span data-testid="text-last-sync">2 minutes ago</span>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          ) : (
            <div className="text-center py-8">
              <Network className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Select a node to view details</p>
            </div>
          )}
        </Card>
      </div>

      {/* Transaction Flow */}
      <Card className="p-6" data-testid="card-transaction-flow">
        <h3 className="font-semibold mb-4 flex items-center">
          <Zap className="mr-2 h-5 w-5 text-chart-2" />
          Live Transaction Flow
        </h3>
        
        <div className="space-y-3">
          {recentTransactions.map((tx, index) => (
            <div 
              key={tx.id} 
              className={`flex items-center justify-between p-3 rounded-lg border transition-all duration-300 ${
                animatingTx === tx.id 
                  ? "bg-chart-2/10 border-chart-2/30 shadow-md" 
                  : "bg-muted/30 border-border"
              }`}
              data-testid={`transaction-flow-${index}`}
            >
              <div className="flex items-center space-x-4">
                <div className={`w-3 h-3 rounded-full ${
                  animatingTx === tx.id ? "bg-chart-2 animate-pulse-blockchain" : "bg-muted-foreground"
                }`}></div>
                <div>
                  <div className="font-medium text-sm">Block #{tx.blockNumber}</div>
                  <div className="text-xs text-muted-foreground">
                    {tx.transactionType} • {tx.fromCountry} → {tx.toCountry}
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <Badge variant={tx.status === "confirmed" ? "default" : "secondary"} className="text-xs">
                  {tx.status}
                </Badge>
                {tx.amount && (
                  <div className="text-xs text-muted-foreground mt-1">
                    {tx.currency} {tx.amount}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        
        {recentTransactions.length === 0 && (
          <div className="text-center py-8">
            <Activity className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No recent transactions</p>
          </div>
        )}
      </Card>
    </div>
  );
}
