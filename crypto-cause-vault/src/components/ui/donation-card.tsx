import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Wallet, ArrowRight, Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { useDonationPool } from '@/hooks/use-donation-pool';
import { formatAddress } from '@/lib/web3-config';

interface DonationCardProps {
  onDonate?: (amount: string, token: string) => void;
}

export function DonationCard({ onDonate }: DonationCardProps) {
  const [amount, setAmount] = useState("");
  const [selectedToken, setSelectedToken] = useState("MATIC");
  const { toast } = useToast();
  
  // Web3 hooks
  const { address, isConnected } = useAccount();
  const { connect, connectors, isPending: isConnecting } = useConnect();
  const { disconnect } = useDisconnect();
  const { 
    donateNative, 
    donateUSDC, 
    approveUSDC,
    maticBalance, 
    usdcBalance, 
    usdcAllowance,
    isPending,
    isConfirming 
  } = useDonationPool();

  const tokens = [
    { value: "MATIC", label: "MATIC", symbol: "MATIC", balance: maticBalance },
    { value: "USDC", label: "USDC", symbol: "USDC", balance: usdcBalance.toString() }
  ];

  const handleConnect = () => {
    const metaMaskConnector = connectors.find(c => c.name === 'MetaMask');
    if (metaMaskConnector) {
      connect({ connector: metaMaskConnector });
    }
  };

  const handleDonate = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid donation amount",
        variant: "destructive",
      });
      return;
    }

    if (!isConnected) {
      toast({
        title: "Wallet not connected",
        description: "Please connect your wallet first",
        variant: "destructive",
      });
      return;
    }

    try {
      if (selectedToken === "MATIC") {
        await donateNative(amount);
      } else if (selectedToken === "USDC") {
        // Check if approval is needed
        const requiredAmount = parseFloat(amount);
        if (usdcAllowance < requiredAmount) {
          // Need approval first
          toast({
            title: "Approval required",
            description: "Please approve USDC spending first",
          });
          await approveUSDC(amount);
        } else {
          await donateUSDC(amount);
        }
      }
      
      onDonate?.(amount, selectedToken);
    } catch (error) {
      console.error('Donation error:', error);
    }
  };

  const quickAmounts = ["5", "10", "25", "50"];
  const selectedTokenData = tokens.find(t => t.value === selectedToken);
  const hasEnoughBalance = selectedTokenData ? parseFloat(selectedTokenData.balance) >= parseFloat(amount || "0") : false;

  return (
    <Card className="w-full max-w-md bg-card/80 backdrop-blur-sm border-primary/20 shadow-lg">
      <CardHeader className="text-center pb-4">
        <CardTitle className="flex items-center justify-center gap-2 text-primary">
          <Shield className="w-5 h-5" />
          Make a Donation
        </CardTitle>
        <CardDescription>
          Your donation goes directly to the verified recipient
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {!isConnected ? (
          <div className="space-y-4">
            <div className="text-center py-8">
              <Wallet className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-sm text-muted-foreground mb-4">
                Connect your wallet to start donating
              </p>
              <Button 
                onClick={handleConnect}
                disabled={isConnecting}
                className="w-full bg-primary hover:bg-primary/90"
              >
                {isConnecting ? "Connecting..." : "Connect Wallet"}
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Wallet Status */}
            <div className="flex items-center justify-between p-3 bg-accent/10 rounded-lg border border-accent/20">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-accent rounded-full" />
                <span className="text-sm font-medium">Wallet Connected</span>
              </div>
              <Badge variant="outline" className="text-xs">
                {formatAddress(address!)}
              </Badge>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => disconnect()}
                className="text-xs"
              >
                Disconnect
              </Button>
            </div>

            {/* Token Selection */}
            <div className="space-y-2">
              <Label htmlFor="token-select">Token</Label>
              <Select value={selectedToken} onValueChange={setSelectedToken}>
                <SelectTrigger>
                  <SelectValue placeholder="Select token" />
                </SelectTrigger>
                <SelectContent>
                  {tokens.map((token) => (
                    <SelectItem key={token.value} value={token.value}>
                      <div className="flex items-center justify-between w-full">
                        <span>{token.label}</span>
                        <span className="text-xs text-muted-foreground ml-2">
                          Balance: {parseFloat(token.balance).toFixed(4)}
                        </span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Amount Input */}
            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <Input
                id="amount"
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="text-lg"
              />
              {amount && !hasEnoughBalance && (
                <p className="text-xs text-destructive">
                  Insufficient balance. Available: {selectedTokenData?.balance} {selectedToken}
                </p>
              )}
            </div>

            {/* Quick Amount Buttons */}
            <div className="space-y-2">
              <Label>Quick amounts</Label>
              <div className="grid grid-cols-4 gap-2">
                {quickAmounts.map((amt) => (
                  <Button
                    key={amt}
                    variant="outline"
                    size="sm"
                    onClick={() => setAmount(amt)}
                    className="text-xs"
                  >
                    {amt}
                  </Button>
                ))}
              </div>
            </div>

            {/* Donate Button */}
            <Button 
              onClick={handleDonate}
              disabled={isPending || isConfirming || !amount || !hasEnoughBalance}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
              size="lg"
            >
              {isPending || isConfirming ? (
                isConfirming ? "Confirming..." : "Signing..."
              ) : (
                <>
                  Donate {amount && `${amount} ${selectedToken}`}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>

            {/* Disclaimer */}
            <p className="text-xs text-muted-foreground text-center leading-relaxed">
              Donations are irreversible. This pool is not a registered charity. 
              Smart contracts are experimental - use at your own risk.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}