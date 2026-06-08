
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Droplets, 
  Wrench, 
  Repeat, 
  Settings, 
  Pipette, 
  Hammer, 
  Zap, 
  AlertTriangle,
  Phone,
  MessageCircle,
  Search,
  ShoppingCart,
  Eye,
  EyeOff
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { CATEGORIES } from './data';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

const iconMap = {
  Droplets, Wrench, Repeat, Settings, Pipette, Hammer, Zap, AlertTriangle
};

export default function EngineeringSuppliesPage() {
  const [rfqMode, setRfqMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="space-y-6 pb-20">
      {/* Top Utility Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-card p-4 rounded-xl border shadow-sm sticky top-0 z-30">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search parts, machines or specs..." 
            className="pl-10 h-12 text-lg"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
          <div className="flex items-center space-x-2">
            <Switch id="rfq-mode" checked={rfqMode} onCheckedChange={setRfqMode} />
            <Label htmlFor="rfq-mode" className="text-xs font-bold uppercase tracking-tight flex items-center gap-2">
              {rfqMode ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
              RFQ Mode
            </Label>
          </div>
          
          <Button variant="destructive" className="h-12 px-6 font-bold animate-pulse" asChild>
            <a href="tel:0714683849">
              <AlertTriangle className="mr-2 h-5 w-5" />
              EMERGENCY
            </a>
          </Button>
        </div>
      </div>

      <div className="text-center sm:text-left">
        <h1 className="text-3xl font-bold tracking-tight">Engineering & Mining Supplies</h1>
        <p className="text-muted-foreground mt-1">Select a category to view stock and pricing.</p>
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {CATEGORIES.map((cat) => {
          const Icon = iconMap[cat.icon as keyof typeof iconMap];
          return (
            <Link 
              key={cat.id} 
              href={`/dashboard/engineering/${cat.id}${rfqMode ? '?rfq=true' : ''}`}
            >
              <Card className={cn(
                "h-full hover:border-primary hover:ring-2 hover:ring-primary/20 transition-all cursor-pointer group",
                cat.variant === 'destructive' && "border-destructive/20 bg-destructive/5"
              )}>
                <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                  <div className={cn(
                    "p-4 rounded-2xl transition-colors",
                    cat.variant === 'destructive' 
                      ? "bg-destructive text-destructive-foreground" 
                      : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                  )}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg leading-tight">{cat.label}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{cat.desc}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* RFQ Floating Indicator (Mobile) */}
      {rfqMode && (
        <div className="fixed bottom-24 right-6 left-6 sm:left-auto sm:w-80 bg-primary text-primary-foreground p-3 rounded-lg shadow-xl border border-white/20 flex items-center justify-between z-50 animate-in slide-in-from-bottom-4">
          <p className="text-xs font-bold">RFQ MODE ACTIVE: Prices hidden</p>
          <Button variant="secondary" size="sm" onClick={() => setRfqMode(false)}>Disable</Button>
        </div>
      )}

      {/* Mine Packs Section */}
      <div className="pt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Recommended Mine Packs</h2>
          <Badge variant="outline">250hr Service</Badge>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">TMM 250hr Service Kit</CardTitle>
              <CardDescription>All filters + oil for CAT 777D in one PO.</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-between items-center">
              <span className="text-2xl font-bold text-primary">R 12,450</span>
              <Button>Add to Quote</Button>
            </CardContent>
          </Card>
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Conveyor Splice Kit</CardTitle>
              <CardDescription>Everything for an emergency belt repair.</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-between items-center">
              <span className="text-2xl font-bold text-primary">R 5,800</span>
              <Button>Add to Quote</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
