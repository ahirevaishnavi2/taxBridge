import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  FileText, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  ExternalLink,
  Calendar,
  DollarSign,
  Download,
  Eye
} from "lucide-react";

interface ReceiptCardProps {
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
  };
}

export default function ReceiptCard({ receipt }: ReceiptCardProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle className="h-4 w-4 text-chart-2" />;
      case "pending":
        return <Clock className="h-4 w-4 text-orange-500" />;
      case "rejected":
        return <AlertCircle className="h-4 w-4 text-destructive" />;
      default:
        return <Clock className="h-4 w-4 text-muted-foreground" />;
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

  const getCountryFlag = (countryCode: string) => {
    switch (countryCode) {
      case "DE": return "🇩🇪";
      case "IN": return "🇮🇳";
      case "US": return "🇺🇸";
      case "GB": return "🇬🇧";
      case "FR": return "🇫🇷";
      case "SG": return "🇸🇬";
      default: return "🌐";
    }
  };

  return (
    <Card className="hover:shadow-md transition-all duration-200 group" data-testid={`receipt-card-${receipt.id}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-sm truncate" data-testid="text-receipt-title">
                {receipt.title}
              </h3>
              <p className="text-xs text-muted-foreground" data-testid="text-receipt-authority">
                {receipt.issuingAuthority}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-1">
            {getStatusIcon(receipt.verificationStatus)}
            <Badge 
              variant={getStatusColor(receipt.verificationStatus)} 
              className="text-xs"
              data-testid="badge-receipt-status"
            >
              {receipt.verificationStatus}
            </Badge>
          </div>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-3 w-3 text-muted-foreground" />
              <span className="font-semibold" data-testid="text-receipt-amount">
                {receipt.currency} {parseFloat(receipt.amount).toLocaleString()}
              </span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="text-lg">{getCountryFlag(receipt.issuingCountry)}</span>
              <span className="text-xs text-muted-foreground">{receipt.issuingCountry}</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2">
              <Calendar className="h-3 w-3 text-muted-foreground" />
              <span className="text-muted-foreground" data-testid="text-receipt-date">
                {new Date(receipt.receiptDate).toLocaleDateString()}
              </span>
            </div>
            <Badge variant="outline" className="text-xs" data-testid="badge-tax-type">
              {receipt.taxType.replace('_', ' ').toUpperCase()}
            </Badge>
          </div>
        </div>

        {receipt.description && (
          <p className="text-xs text-muted-foreground mb-3 line-clamp-2" data-testid="text-receipt-description">
            {receipt.description}
          </p>
        )}

        <div className="flex items-center justify-between">
          <div className="text-xs text-muted-foreground">
            Uploaded by government authority • {new Date(receipt.uploadedAt).toLocaleDateString()}
          </div>
          
          <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button 
              size="sm" 
              variant="ghost" 
              className="h-8 px-2"
              data-testid="button-download-pdf"
            >
              <Download className="h-3 w-3 mr-1" />
              PDF
            </Button>
            <Button 
              size="sm" 
              variant="ghost" 
              className="h-8 px-2"
              data-testid="button-view-receipt"
              onClick={() => window.location.href = `/receipts/${receipt.id}`}
            >
              <Eye className="h-3 w-3 mr-1" />
              View
            </Button>
          </div>
        </div>

        {receipt.blockchainTxId && (
          <div className="mt-3 pt-3 border-t border-border">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-chart-2 rounded-full"></div>
              <span className="text-xs text-muted-foreground">Verified on blockchain</span>
              <Badge variant="outline" className="text-xs">
                Tx: {receipt.blockchainTxId.slice(0, 8)}...
              </Badge>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
