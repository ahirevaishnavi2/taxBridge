import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/navbar";
import ReceiptPDFViewer from "@/components/receipt-pdf-viewer";
import { 
  ArrowLeft, 
  Download, 
  Shield, 
  FileText, 
  Calendar, 
  MapPin, 
  DollarSign,
  CheckCircle,
  Clock,
  AlertCircle,
  ExternalLink,
  Lock,
  Network,
  Eye,
  Image
} from "lucide-react";

export default function ReceiptViewer() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [activeView, setActiveView] = useState<"details" | "pdf">("details");

  const { data: receipt, isLoading, error } = useQuery({
    queryKey: ["/api/receipts", id],
  });

  const { data: blockchainTx } = useQuery({
    queryKey: ["/api/blockchain/transactions", receipt?.blockchainTxId],
    enabled: !!receipt?.blockchainTxId,
  });

  const handleDownloadReceipt = () => {
    toast({
      title: "Download Receipt",
      description: "Receipt file download would be implemented here with IPFS integration.",
    });
  };

  const handleViewOnBlockchain = () => {
    toast({
      title: "Blockchain Explorer",
      description: "This would open the transaction in a blockchain explorer.",
    });
  };

  const handleEncryptionDetails = () => {
    toast({
      title: "Encryption Details",
      description: "This would show zero-knowledge proof details and encryption information.",
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-muted rounded w-1/4"></div>
            <div className="h-64 bg-muted rounded"></div>
            <div className="h-48 bg-muted rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !receipt) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card className="text-center p-8" data-testid="card-receipt-error">
            <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Receipt Not Found</h2>
            <p className="text-muted-foreground mb-4">
              The receipt you're looking for doesn't exist or has been removed.
            </p>
            <Button onClick={() => setLocation("/dashboard")} data-testid="button-back-to-dashboard">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle className="h-5 w-5 text-chart-2" />;
      case "pending":
        return <Clock className="h-5 w-5 text-orange-500" />;
      case "rejected":
        return <AlertCircle className="h-5 w-5 text-destructive" />;
      default:
        return <Clock className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified":
        return "default";
      case "pending":
        return "secondary";
      case "rejected":
        return "destructive";
      default:
        return "outline";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setLocation("/dashboard")}
              data-testid="button-back"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-2xl font-bold" data-testid="text-receipt-title">{receipt.title}</h1>
              <p className="text-muted-foreground" data-testid="text-receipt-id">Receipt ID: {receipt.id}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {getStatusIcon(receipt.verificationStatus)}
            <Badge variant={getStatusColor(receipt.verificationStatus)} data-testid="badge-verification-status">
              {receipt.verificationStatus.charAt(0).toUpperCase() + receipt.verificationStatus.slice(1)}
            </Badge>
          </div>
        </div>

        {/* View Tabs */}
        <Tabs value={activeView} onValueChange={(value) => setActiveView(value as "details" | "pdf")} className="mb-8">
          <TabsList className="grid w-full grid-cols-2 max-w-md">
            <TabsTrigger value="details" className="flex items-center space-x-2">
              <Eye className="h-4 w-4" />
              <span>Details View</span>
            </TabsTrigger>
            <TabsTrigger value="pdf" className="flex items-center space-x-2">
              <FileText className="h-4 w-4" />
              <span>PDF Format</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="details">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Receipt Details */}
              <div className="lg:col-span-2 space-y-6">
            {/* Receipt Information */}
            <Card data-testid="card-receipt-details">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="mr-2 h-5 w-5" />
                  Receipt Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Amount</label>
                      <div className="flex items-center space-x-2 mt-1">
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                        <span className="text-2xl font-bold" data-testid="text-receipt-amount">
                          {receipt.currency} {parseFloat(receipt.amount).toLocaleString()}
                        </span>
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Tax Type</label>
                      <div className="mt-1">
                        <Badge variant="outline" data-testid="badge-tax-type">
                          {receipt.taxType.replace('_', ' ').toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Receipt Date</label>
                      <div className="flex items-center space-x-2 mt-1">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span data-testid="text-receipt-date">
                          {new Date(receipt.receiptDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Issuing Country</label>
                      <div className="flex items-center space-x-2 mt-1">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span data-testid="text-issuing-country">
                          {receipt.issuingCountry === "DE" ? "🇩🇪 Germany" : "🇮🇳 India"} 
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Issuing Authority</label>
                  <p className="mt-1 font-medium" data-testid="text-issuing-authority">{receipt.issuingAuthority}</p>
                </div>

                {receipt.description && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Description</label>
                    <p className="mt-1 text-sm" data-testid="text-receipt-description">{receipt.description}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Blockchain Information */}
            {receipt.blockchainTxId && (
              <Card data-testid="card-blockchain-info">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Network className="mr-2 h-5 w-5 text-primary" />
                    Blockchain Verification
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Transaction Hash</label>
                      <div className="mt-1 font-mono text-sm bg-muted p-2 rounded" data-testid="text-tx-hash">
                        {receipt.blockchainTxId}
                      </div>
                    </div>
                    
                    {blockchainTx && (
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Block Number</label>
                        <div className="mt-1 font-mono text-sm bg-muted p-2 rounded" data-testid="text-block-number">
                          #{blockchainTx.blockNumber}
                        </div>
                      </div>
                    )}
                  </div>

                  {receipt.zkpProof && (
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Zero-Knowledge Proof</label>
                      <div className="mt-1 font-mono text-sm bg-muted p-2 rounded" data-testid="text-zkp-proof">
                        {receipt.zkpProof}
                      </div>
                    </div>
                  )}

                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" onClick={handleViewOnBlockchain} data-testid="button-view-blockchain">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View on Blockchain Explorer
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleEncryptionDetails} data-testid="button-encryption-details">
                      <Lock className="h-4 w-4 mr-2" />
                      Encryption Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card data-testid="card-quick-actions">
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full" onClick={handleDownloadReceipt} data-testid="button-download-receipt">
                  <Download className="h-4 w-4 mr-2" />
                  Download Receipt
                </Button>
                
                {receipt.verificationStatus === "verified" && (
                  <Button variant="outline" className="w-full" data-testid="button-claim-credit">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Claim Tax Credit
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* IPFS Information */}
            {receipt.ipfsHash && (
              <Card data-testid="card-ipfs-info">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="mr-2 h-5 w-5 text-secondary" />
                    IPFS Storage
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">IPFS Hash</label>
                      <div className="mt-1 font-mono text-sm bg-muted p-2 rounded break-all" data-testid="text-ipfs-hash">
                        {receipt.ipfsHash}
                      </div>
                    </div>
                    
                    <div className="text-sm text-muted-foreground">
                      <p>✓ Encrypted and stored on IPFS</p>
                      <p>✓ Immutable record</p>
                      <p>✓ Decentralized access</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Timeline */}
            <Card data-testid="card-receipt-timeline">
              <CardHeader>
                <CardTitle>Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-chart-2 rounded-full mt-2"></div>
                    <div>
                      <p className="text-sm font-medium">Receipt Uploaded</p>
                      <p className="text-xs text-muted-foreground" data-testid="text-uploaded-date">
                        {new Date(receipt.uploadedAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  
                  {receipt.verifiedAt && (
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-chart-2 rounded-full mt-2"></div>
                      <div>
                        <p className="text-sm font-medium">Verified on Blockchain</p>
                        <p className="text-xs text-muted-foreground" data-testid="text-verified-date">
                          {new Date(receipt.verifiedAt).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  )}
                  
                  {receipt.verificationStatus === "pending" && (
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 animate-pulse"></div>
                      <div>
                        <p className="text-sm font-medium">Pending Verification</p>
                        <p className="text-xs text-muted-foreground">Awaiting blockchain confirmation</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="pdf">
            <ReceiptPDFViewer receipt={receipt} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
