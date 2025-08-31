import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Activity, ExternalLink, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Donation {
  id: string;
  donor: string;
  amount: string;
  token: string;
  timestamp: string;
  txHash: string;
}

interface ActivityFeedProps {
  donations: Donation[];
}

export function ActivityFeed({ donations }: ActivityFeedProps) {
  const { toast } = useToast();

  const copyAddress = async (address: string) => {
    try {
      await navigator.clipboard.writeText(address);
      toast({
        title: "Address copied!",
        description: "Wallet address copied to clipboard",
      });
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const getTimeAgo = (timestamp: string) => {
    const now = new Date();
    const past = new Date(timestamp);
    const diffInMinutes = Math.floor((now.getTime() - past.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <Card className="w-full bg-card/80 backdrop-blur-sm border-primary/20 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-primary">
          <Activity className="w-5 h-5" />
          Recent Donations
        </CardTitle>
        <CardDescription>
          Latest contributions to the pool - all transactions are on-chain
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          {donations.length === 0 ? (
            <div className="text-center py-8">
              <Activity className="w-12 h-12 mx-auto text-muted-foreground mb-4 opacity-50" />
              <p className="text-muted-foreground">No donations yet</p>
              <p className="text-sm text-muted-foreground">Be the first to contribute!</p>
            </div>
          ) : (
            <>
              {donations.map((donation) => (
                <div
                  key={donation.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-background/50 hover:bg-background/80 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-semibold text-sm">
                      {donation.donor.slice(2, 4).toUpperCase()}
                    </div>
                    
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyAddress(donation.donor)}
                          className="font-mono text-sm h-auto p-1 hover:bg-primary/10"
                        >
                          {`${donation.donor.slice(0, 6)}...${donation.donor.slice(-4)}`}
                          <Copy className="w-3 h-3 ml-1" />
                        </Button>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-accent">
                          {donation.amount} {donation.token}
                        </span>
                        <Badge variant="outline" className="text-xs">
                          {donation.token}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="text-right space-y-1">
                    <p className="text-xs text-muted-foreground">
                      {getTimeAgo(donation.timestamp)}
                    </p>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-auto p-1 text-xs"
                      onClick={() => window.open(`https://polygonscan.com/tx/${donation.txHash}`, '_blank')}
                    >
                      View TX
                      <ExternalLink className="w-3 h-3 ml-1" />
                    </Button>
                  </div>
                </div>
              ))}

              {donations.length >= 10 && (
                <div className="text-center pt-4">
                  <Button variant="outline" size="sm">
                    View All Donations
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}