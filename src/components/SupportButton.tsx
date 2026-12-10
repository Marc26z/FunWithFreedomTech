import { useEffect, useState } from 'react';
import { Copy, Check, ExternalLink, ShoppingBag, Zap } from 'lucide-react';
import QRCode from 'qrcode';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { ZapDialog } from '@/components/ZapDialog';
import { useAuthor } from '@/hooks/useAuthor';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useToast } from '@/hooks/useToast';
import type { Event } from 'nostr-tools';

const MARC_PUBKEY = 'df478568479de26b4a83c1bdc4dbab61b5cc82e1a312e2b28bc815a12a951e67';
const LIGHTNING_ADDRESS = 'funwithfreedomtech@breez.cash';

export function SupportButton() {
  const { user } = useCurrentUser();
  const { data: author } = useAuthor(MARC_PUBKEY);
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [qrCodeUrl, setQrCodeUrl] = useState('');

  const canZap = !!user && !!author?.event && (!!author?.metadata?.lud16 || !!author?.metadata?.lud06);

  useEffect(() => {
    let cancelled = false;
    const generate = async () => {
      try {
        const url = await QRCode.toDataURL(`lightning:${LIGHTNING_ADDRESS}`, {
          width: 512,
          margin: 2,
          color: { dark: '#000000', light: '#FFFFFF' },
        });
        if (!cancelled) setQrCodeUrl(url);
      } catch (err) {
        console.error('Failed to generate QR code:', err);
      }
    };
    if (open && !canZap) generate();
    return () => {
      cancelled = true;
    };
  }, [open, canZap]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(LIGHTNING_ADDRESS);
    setCopied(true);
    toast({ title: 'Copied', description: 'Lightning address copied to clipboard' });
    setTimeout(() => setCopied(false), 2000);
  };

  if (canZap) {
    return (
      <ZapDialog target={author.event as unknown as Event}>
        <Button className="bg-[#484dd4] hover:bg-[#484dd4]/90 text-white gap-2">
          <Zap className="w-4 h-4" />
          Support
        </Button>
      </ZapDialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-[#484dd4] hover:bg-[#484dd4]/90 text-white gap-2">
          <ShoppingBag className="w-4 h-4" />
          Support
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Support Fun With Freedom Tech</DialogTitle>
          <DialogDescription>
            Send a Lightning tip to support this project.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex justify-center">
            <Card className="p-3 max-w-[280px] mx-auto">
              <CardContent className="p-0 flex justify-center">
                {qrCodeUrl ? (
                  <img
                    src={qrCodeUrl}
                    alt="Lightning address QR code"
                    className="w-full h-auto aspect-square max-w-full object-contain"
                  />
                ) : (
                  <div className="w-[240px] h-[240px] bg-muted animate-pulse rounded" />
                )}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-2">
            <Label htmlFor="ln-address">Lightning address</Label>
            <div className="flex gap-2 min-w-0">
              <Input
                id="ln-address"
                value={LIGHTNING_ADDRESS}
                readOnly
                className="font-mono text-sm min-w-0 flex-1"
                onClick={(e) => e.currentTarget.select()}
              />
              <Button variant="outline" size="icon" onClick={handleCopy} className="shrink-0">
                {copied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          <Button
            className="w-full"
            onClick={() => window.open(`lightning:${LIGHTNING_ADDRESS}`, '_blank')}
          >
            <ExternalLink className="h-4 w-4 mr-2" />
            Open in Lightning Wallet
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            Tip to <span className="font-mono">{LIGHTNING_ADDRESS}</span> using any Lightning wallet.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
