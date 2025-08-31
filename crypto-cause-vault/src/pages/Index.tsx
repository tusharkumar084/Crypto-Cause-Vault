import { useDonationPool } from '@/hooks/use-donation-pool';
import { HeroSection } from "@/components/ui/hero-section";
import { DonationCard } from "@/components/ui/donation-card";
import { ActivityFeed } from "@/components/ui/activity-feed";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, ExternalLink, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatAddress } from '@/lib/web3-config';

const Index = () => {
  const { 
    totalNativeDonated, 
    usdcTotal, 
    recipient,
    isConnected 
  } = useDonationPool();
  
  // Calculate total in USD (mock conversion rates)
  const maticPrice = 0.85; // Mock MATIC price in USD
  const totalUSD = (parseFloat(totalNativeDonated) * maticPrice) + usdcTotal;
  const totalRaised = `$${totalUSD.toFixed(2)}`;
  const donorCount = 28; // This would come from event indexing in real app
  const recipientAddress = recipient || "0x1234567890123456789012345678901234567890";

  // Mock recent donations - in real app this would come from blockchain events
  const mockDonations = [
    {
      id: "1",
      donor: "0x742d35Cc6478C4532C8e8b8b8b8b8b8b8b8b8b8b",
      amount: "25.0",
      token: "MATIC",
      timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      txHash: "0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef"
    },
    {
      id: "2", 
      donor: "0x123a45Cc6478C4532C8e8b8b8b8b8b8b8b8b8b8b",
      amount: "100.0",
      token: "USDC",
      timestamp: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
      txHash: "0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890"
    },
    {
      id: "3",
      donor: "0x987f65Cc6478C4532C8e8b8b8b8b8b8b8b8b8b8b",
      amount: "10.5",
      token: "MATIC", 
      timestamp: new Date(Date.now() - 150 * 60 * 1000).toISOString(),
      txHash: "0x567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef123456"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg">CryptoCause Vault</h1>
                <p className="text-xs text-muted-foreground">Transparent Donations</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Badge className="bg-accent/10 text-accent border-accent/20">
                <Globe className="w-3 h-3 mr-1" />
                Polygon
              </Badge>
              <Button variant="outline" size="sm">
                <ExternalLink className="w-4 h-4 mr-2" />
                Explorer
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <HeroSection 
        totalRaised={totalRaised}
        recipientAddress={recipientAddress}
        donorCount={donorCount}
      />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            {/* Donation Form */}
            <div className="lg:col-span-1">
              <DonationCard />
            </div>

            {/* Activity Feed */}
            <div className="lg:col-span-2">
              <ActivityFeed donations={mockDonations} />
            </div>
          </div>
        </div>
      </main>

      {/* Trust & Transparency Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-3xl font-bold">Built for Transparency</h2>
            <p className="text-lg text-muted-foreground">
              Every aspect of this donation pool is designed for maximum transparency and trust.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="p-6 text-center">
                <Shield className="w-12 h-12 mx-auto text-primary mb-4" />
                <h3 className="font-semibold mb-2">On-Chain Verification</h3>
                <p className="text-sm text-muted-foreground">
                  All donations are recorded on Polygon blockchain for complete transparency
                </p>
              </Card>
              
              <Card className="p-6 text-center">
                <ExternalLink className="w-12 h-12 mx-auto text-accent mb-4" />
                <h3 className="font-semibold mb-2">Direct to Recipient</h3>
                <p className="text-sm text-muted-foreground">
                  Funds go directly to verified wallet with no intermediaries
                </p>
              </Card>
              
              <Card className="p-6 text-center">
                <Globe className="w-12 h-12 mx-auto text-primary mb-4" />
                <h3 className="font-semibold mb-2">Global Access</h3>
                <p className="text-sm text-muted-foreground">
                  Accessible worldwide with just a Web3 wallet
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-6 text-muted-foreground">
                <a href="#" className="hover:text-primary transition-colors">FAQ</a>
                <a href="#" className="hover:text-primary transition-colors">Terms</a>
                <a href="#" className="hover:text-primary transition-colors">Privacy</a>
                <a href="#" className="hover:text-primary transition-colors">Audit</a>
              </div>
              
              {isConnected && (
                <div className="text-xs text-muted-foreground">
                  Connected to Polygon
                </div>
              )}
            </div>
            
            <div className="text-xs text-muted-foreground space-y-1">
              <p>
                <strong>Disclaimer:</strong> Donations are irreversible. This pool is not a registered charity. 
                Consult a tax advisor for tax implications.
              </p>
              <p>
                Smart contracts are experimental technology. Use at your own risk.
              </p>
            </div>
            
            <p className="text-xs text-muted-foreground">
              Contract Address: <code className="bg-muted px-2 py-1 rounded font-mono">{formatAddress(recipientAddress)}</code>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;