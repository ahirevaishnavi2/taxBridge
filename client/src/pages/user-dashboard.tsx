import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/navbar";
import ReceiptCard from "@/components/receipt-card";
import { 
  Upload, 
  FileDown, 
  History, 
  CreditCard, 
  TrendingUp, 
  Clock,
  CheckCircle,
  AlertCircle,
  Plus
} from "lucide-react";

// Demo user ID for Raj
const DEMO_USER_ID = "demo-user-raj";

export default function UserDashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const { data: receipts = [], isLoading: receiptsLoading } = useQuery({
    queryKey: ["/api/receipts", { userId: DEMO_USER_ID }],
  });

  const { data: transactions = [], isLoading: transactionsLoading } = useQuery({
    queryKey: ["/api/blockchain/transactions", { userId: DEMO_USER_ID }],
  });

  // Type the data properly
  const typedReceipts = receipts as any[];
  const typedTransactions = transactions as any[];

  // Calculate totals
  const totalCredits = typedReceipts
    .filter((r: any) => r.verificationStatus === "verified")
    .reduce((sum: number, r: any) => sum + parseFloat(r.amount), 0);

  const pendingCredits = typedReceipts
    .filter((r: any) => r.verificationStatus === "pending")
    .reduce((sum: number, r: any) => sum + parseFloat(r.amount), 0);

  const handleFileReturn = () => {
    toast({
      title: "File Return",
      description: "This would initiate the cross-border filing process to your home country.",
    });
  };

  const handleViewHistory = () => {
    toast({
      title: "Transaction History",
      description: "This would show detailed blockchain transaction history.",
    });
  };

  const handleDownloadReceipt = () => {
    toast({
      title: "Download Receipt",
      description: "This would download the receipt in PDF format from IPFS storage.",
    });
  };

  if (receiptsLoading || transactionsLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-muted rounded w-1/4"></div>
            <div className="h-32 bg-muted rounded"></div>
            <div className="grid grid-cols-3 gap-4">
              <div className="h-24 bg-muted rounded"></div>
              <div className="h-24 bg-muted rounded"></div>
              <div className="h-24 bg-muted rounded"></div>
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
        {/* Dashboard Header */}
        <Card className="mb-8 overflow-hidden" data-testid="card-dashboard-header">
          <div className="bg-gradient-to-r from-primary to-secondary p-6 text-primary-foreground">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold mb-1" data-testid="text-welcome-message">Welcome back, Raj Patel</h1>
                <p className="text-primary-foreground/80" data-testid="text-mti-id">Migrant Tax ID: MTI-DE-IN-2024-5847</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold" data-testid="text-total-credits">€{totalCredits.toFixed(2)}</div>
                <div className="text-sm text-primary-foreground/80">Total Credits Available</div>
              </div>
            </div>
          </div>
        </Card>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card data-testid="card-verified-credits">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-chart-2/10 rounded-lg flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-chart-2" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Verified Credits</p>
                  <p className="text-2xl font-bold" data-testid="text-verified-amount">€{totalCredits.toFixed(2)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="card-pending-credits">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Pending Credits</p>
                  <p className="text-2xl font-bold" data-testid="text-pending-amount">€{pendingCredits.toFixed(2)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="card-total-receipts">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <CreditCard className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Receipts</p>
                  <p className="text-2xl font-bold" data-testid="text-total-receipts">{typedReceipts.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="card-blockchain-txns">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Blockchain Txns</p>
                  <p className="text-2xl font-bold" data-testid="text-blockchain-count">{typedTransactions.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mb-8" data-testid="card-quick-actions">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-muted/50 rounded-lg p-4 mb-6">
              <div className="flex items-center space-x-2 mb-2">
                <Upload className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium text-muted-foreground">Receipt Upload Information</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Tax receipts are automatically uploaded by government authorities (Germany, India nodes) when you pay taxes. 
                You can view and download verified receipts here.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-4">
              <Button
                variant="outline"
                className="h-auto p-6 flex flex-col items-center space-y-2"
                onClick={handleDownloadReceipt}
                data-testid="button-download-receipt-action"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <FileDown className="h-6 w-6 text-primary" />
                </div>
                <div className="text-center">
                  <div className="font-medium">Download Receipts</div>
                  <div className="text-sm text-muted-foreground">Get PDF copies from IPFS</div>
                </div>
              </Button>

              <Button
                variant="outline"
                className="h-auto p-6 flex flex-col items-center space-y-2"
                onClick={handleFileReturn}
                data-testid="button-file-return-action"
              >
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                  <CreditCard className="h-6 w-6 text-secondary" />
                </div>
                <div className="text-center">
                  <div className="font-medium">File Tax Return</div>
                  <div className="text-sm text-muted-foreground">Submit to home country</div>
                </div>
              </Button>

              <Button
                variant="outline"
                className="h-auto p-6 flex flex-col items-center space-y-2"
                onClick={handleViewHistory}
                data-testid="button-view-history-action"
              >
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <History className="h-6 w-6 text-accent" />
                </div>
                <div className="text-center">
                  <div className="font-medium">View History</div>
                  <div className="text-sm text-muted-foreground">Track blockchain transactions</div>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recent Receipts */}
          <Card data-testid="card-recent-receipts">
            <CardHeader>
              <CardTitle>Recent Tax Receipts</CardTitle>
              <p className="text-sm text-muted-foreground">
                Uploaded automatically by government authorities when taxes are paid
              </p>
            </CardHeader>
            <CardContent>
              {typedReceipts.length === 0 ? (
                <div className="text-center py-8" data-testid="div-no-receipts">
                  <CreditCard className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No receipts available yet</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Receipts will appear here when tax payments are processed by government authorities
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {typedReceipts.slice(0, 3).map((receipt: any) => (
                    <ReceiptCard key={receipt.id} receipt={receipt} />
                  ))}
                  {typedReceipts.length > 3 && (
                    <Button variant="outline" className="w-full" data-testid="button-view-all-receipts">
                      View All Receipts ({typedReceipts.length - 3} more)
                    </Button>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Blockchain Transactions */}
          <Card data-testid="card-recent-transactions">
            <CardHeader>
              <CardTitle>Recent Blockchain Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              {typedTransactions.length === 0 ? (
                <div className="text-center py-8" data-testid="div-no-transactions">
                  <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No blockchain transactions yet</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Upload a receipt to see your first transaction
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {typedTransactions.slice(0, 5).map((tx: any) => (
                    <div key={tx.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg" data-testid={`transaction-${tx.id}`}>
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-chart-2/10 rounded-lg flex items-center justify-center">
                          <CheckCircle className="h-5 w-5 text-chart-2" />
                        </div>
                        <div>
                          <div className="font-medium">{tx.transactionType}</div>
                          <div className="text-sm text-muted-foreground">
                            Block #{tx.blockNumber} • {tx.fromCountry} → {tx.toCountry}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant={tx.status === "confirmed" ? "default" : "secondary"}>
                          {tx.status}
                        </Badge>
                        <div className="text-sm text-muted-foreground mt-1">
                          {tx.amount && `${tx.currency} ${tx.amount}`}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
