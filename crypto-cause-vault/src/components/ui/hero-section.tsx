import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Copy, Shield, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import heroImage from "@/assets/crypto-hero.jpg";

interface HeroSectionProps {
  totalRaised: string;
  recipientAddress: string;
  donorCount: number;
}

export function HeroSection({ totalRaised, recipientAddress, donorCount }: HeroSectionProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(recipientAddress);
      setCopied(true);
      toast({
        title: "Address copied!",
        description: "Recipient address copied to clipboard",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const shortAddress = `${recipientAddress.slice(0, 6)}...${recipientAddress.slice(-4)}`;

  return (
    <div className="relative overflow-hidden">
      {/* Hero Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Trust Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      
      <div className="relative container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Main Headline */}
          <div className="space-y-4">
            <Badge className="bg-primary/10 text-primary border-primary/20 px-4 py-2">
              <Shield className="w-4 h-4 mr-2" />
              Verified & Transparent
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Support the Cause
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Direct blockchain donations with complete transparency. Every contribution is recorded on-chain and visible to all.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {/* Total Raised */}
            <Card className="p-6 bg-card/80 backdrop-blur-sm border-primary/20 shadow-lg">
              <div className="text-center space-y-2">
                <p className="text-sm text-muted-foreground">Total Raised</p>
                <p className="text-3xl font-bold text-primary">{totalRaised}</p>
                <p className="text-xs text-muted-foreground">MATIC + USDC</p>
              </div>
            </Card>

            {/* Donor Count */}
            <Card className="p-6 bg-card/80 backdrop-blur-sm border-accent/20 shadow-lg">
              <div className="text-center space-y-2">
                <Users className="w-6 h-6 mx-auto text-accent" />
                <p className="text-2xl font-bold text-accent">{donorCount}</p>
                <p className="text-sm text-muted-foreground">Donors</p>
              </div>
            </Card>

            {/* Verified Recipient */}
            <Card className="p-6 bg-card/80 backdrop-blur-sm border-primary/20 shadow-lg">
              <div className="text-center space-y-2">
                <Badge className="bg-primary/10 text-primary border-primary/20">
                  <Shield className="w-3 h-3 mr-1" />
                  Verified
                </Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={copyAddress}
                  className="font-mono text-xs hover:bg-primary/10"
                >
                  {shortAddress}
                  <Copy className={`w-3 h-3 ml-2 ${copied ? 'text-accent' : ''}`} />
                </Button>
                <p className="text-xs text-muted-foreground">Recipient Wallet</p>
              </div>
            </Card>
          </div>

          {/* Call to Action */}
          <div className="pt-6">
            <p className="text-sm text-muted-foreground mb-4">
              All donations go directly to the verified recipient. View every transaction on-chain.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}