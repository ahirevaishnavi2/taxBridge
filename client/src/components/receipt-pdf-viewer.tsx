import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  Download, 
  FileText, 
  Calendar,
  MapPin,
  DollarSign,
  CheckCircle,
  Shield,
  Network
} from "lucide-react";

interface ReceiptPDFViewerProps {
  receipt: {
    id: string;
    title: string;
    description?: string;
    amount: string;
    currency: string;
    taxType: string;
    issuingCountry: string;
    issuingAuthority: string;
    verificationStatus: string;
    receiptDate: string;
    uploadedAt: string;
    blockchainTxId?: string;
    zkpProof?: string;
    ipfsHash?: string;
  };
}

export default function ReceiptPDFViewer({ receipt }: ReceiptPDFViewerProps) {
  const getCountryFlag = (countryCode: string) => {
    switch (countryCode) {
      case "DE": return "🇩🇪 Germany";
      case "IN": return "🇮🇳 India";
      default: return countryCode;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified": return "text-chart-2";
      case "pending": return "text-orange-500";
      case "rejected": return "text-destructive";
      default: return "text-muted-foreground";
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white dark:bg-card text-black dark:text-foreground shadow-2xl" data-testid="receipt-pdf-viewer">
      {/* PDF Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">TAX RECEIPT</h1>
              <p className="text-blue-100">Official Government Document</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-blue-100">Receipt ID</p>
            <p className="font-mono text-lg">{receipt.id}</p>
          </div>
        </div>
      </div>

      {/* Document Body */}
      <div className="p-8 space-y-6">
        {/* Issuing Authority */}
        <div className="flex items-center justify-between border-b pb-4">
          <div>
            <h2 className="text-xl font-bold text-gray-800 dark:text-foreground">{receipt.issuingAuthority}</h2>
            <div className="flex items-center space-x-2 mt-1">
              <MapPin className="h-4 w-4 text-gray-500" />
              <span className="text-gray-600 dark:text-muted-foreground">{getCountryFlag(receipt.issuingCountry)}</span>
            </div>
          </div>
          <Badge 
            variant={receipt.verificationStatus === "verified" ? "default" : "secondary"}
            className={`${getStatusColor(receipt.verificationStatus)} text-lg px-4 py-2`}
          >
            <CheckCircle className="h-4 w-4 mr-2" />
            {receipt.verificationStatus.toUpperCase()}
          </Badge>
        </div>

        {/* Receipt Details */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-foreground border-b pb-2">Payment Information</h3>
            
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-gray-500 dark:text-muted-foreground">Tax Amount</label>
                <div className="flex items-center space-x-2 mt-1">
                  <DollarSign className="h-5 w-5 text-gray-500" />
                  <span className="text-2xl font-bold text-gray-800 dark:text-foreground">
                    {receipt.currency} {parseFloat(receipt.amount).toLocaleString()}
                  </span>
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500 dark:text-muted-foreground">Tax Type</label>
                <div className="mt-1">
                  <Badge variant="outline" className="text-gray-700">
                    {receipt.taxType.replace('_', ' ').toUpperCase()}
                  </Badge>
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500 dark:text-muted-foreground">Payment Date</label>
                <div className="flex items-center space-x-2 mt-1">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-800 dark:text-foreground">
                    {new Date(receipt.receiptDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-foreground border-b pb-2">Transaction Details</h3>
            
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-gray-500 dark:text-muted-foreground">Description</label>
                <p className="mt-1 text-gray-800 dark:text-foreground">{receipt.description || receipt.title}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500 dark:text-muted-foreground">Upload Date</label>
                <p className="mt-1 text-gray-800 dark:text-foreground">
                  {new Date(receipt.uploadedAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>

        <Separator />

        {/* Blockchain Verification */}
        {receipt.blockchainTxId && (
          <div className="bg-gray-50 dark:bg-muted/50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-foreground mb-4 flex items-center">
              <Network className="h-5 w-5 mr-2 text-blue-600" />
              Blockchain Verification
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <label className="font-medium text-gray-500 dark:text-muted-foreground">Transaction Hash</label>
                <div className="mt-1 font-mono text-xs bg-gray-100 dark:bg-muted p-2 rounded break-all">
                  {receipt.blockchainTxId}
                </div>
              </div>
              
              {receipt.zkpProof && (
                <div>
                  <label className="font-medium text-gray-500 dark:text-muted-foreground">Zero-Knowledge Proof</label>
                  <div className="mt-1 font-mono text-xs bg-gray-100 dark:bg-muted p-2 rounded break-all">
                    {receipt.zkpProof}
                  </div>
                </div>
              )}
            </div>
            
            {receipt.ipfsHash && (
              <div className="mt-4">
                <label className="font-medium text-gray-500 dark:text-muted-foreground">IPFS Storage Hash</label>
                <div className="mt-1 font-mono text-xs bg-gray-100 dark:bg-muted p-2 rounded break-all">
                  {receipt.ipfsHash}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="border-t pt-6 mt-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-gray-500" />
              <span className="text-sm text-gray-500 dark:text-muted-foreground">
                This document is cryptographically verified and stored on the TaxBridge blockchain network
              </span>
            </div>
            <Button className="no-print">
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}