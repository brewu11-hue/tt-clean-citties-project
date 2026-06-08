'use client';

import { useState, useMemo } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import { 
  ArrowLeft, 
  Search, 
  Filter, 
  ShoppingCart, 
  MessageCircle, 
  Plus, 
  Minus,
  MapPin,
  Zap,
  Info,
  Phone,
  Hammer
} from 'lucide-react';
import Link from 'next/link';
import { PRODUCTS, CATEGORIES, MACHINES, Product } from '../data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import Image from 'next/image';

function ProductCard({ product, rfqMode }: { product: Product, rfqMode: boolean }) {
  const [qty, setQty] = useState(0);

  const handleWhatsApp = () => {
    const text = `Hi, I need a quote for:\nItem: ${product.name}\nPart #: ${product.partNumber}\nQty: ${qty > 0 ? qty : 1}\nLocation: ${product.location}`;
    window.open(`https://wa.me/27714683849?text=${encodeURIComponent(text)}`);
  };

  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      <CardContent className="p-0 flex flex-col sm:flex-row h-full">
        <div className="relative w-full sm:w-48 aspect-square bg-muted shrink-0 flex items-center justify-center">
          {product.image ? (
            <Image src={product.image} alt={product.name} fill className="object-cover" />
          ) : (
            <div className="flex flex-col items-center justify-center text-muted-foreground/30">
               <Hammer className="w-12 h-12" />
               <span className="text-[10px] uppercase font-bold mt-2">No Image</span>
            </div>
          )}
          {product.stock > 0 ? (
            <Badge className="absolute top-2 left-2 bg-green-500">In Stock: {product.stock}</Badge>
          ) : (
            <Badge variant="secondary" className="absolute top-2 left-2">OOS: Lead {product.leadTime}</Badge>
          )}
        </div>
        
        <div className="p-4 flex flex-col justify-between flex-1 gap-4">
          <div className="space-y-1">
            <div className="flex justify-between items-start">
              <h3 className="font-bold text-lg leading-snug">{product.name}</h3>
              {!rfqMode && (
                <p className="text-xl font-bold text-primary">R{product.price.toFixed(2)}</p>
              )}
            </div>
            <p className="text-sm font-medium text-muted-foreground">{Object.entries(product.specs).map(([k, v]) => `${k}: ${v}`).join(' | ')}</p>
            <div className="flex flex-wrap gap-1 mt-2">
              {product.application.map(app => (
                <Badge key={app} variant="outline" className="text-[10px] uppercase font-bold py-0">{app}</Badge>
              ))}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-2">
              <MapPin className="h-3 w-3" /> {product.location} <span className="mx-1">•</span> <Zap className="h-3 w-3 text-amber-500" /> Same-day dispatch available
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 items-center">
            <div className="flex items-center border rounded-lg bg-muted/50 p-1 shrink-0">
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setQty(Math.max(0, qty - 1))}><Minus className="h-4 w-4" /></Button>
              <span className="w-10 text-center font-bold">{qty}</span>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setQty(qty + 1)}><Plus className="h-4 w-4" /></Button>
            </div>
            
            <div className="flex gap-2 w-full">
              <Button variant="outline" className="flex-1 font-bold h-10" onClick={handleWhatsApp}>
                <MessageCircle className="mr-2 h-4 w-4" />
                WhatsApp
              </Button>
              <Button className="flex-1 font-bold h-10">
                {rfqMode ? 'Request Quote' : 'Add to Quote'}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function CategoryListingPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const categoryId = params.category as string;
  const rfqMode = searchParams.get('rfq') === 'true';
  
  const [machineFilter, setMachineFilter] = useState('all');
  const [search, setSearch] = useState('');

  const category = CATEGORIES.find(c => c.id === categoryId);
  
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      if (p.category !== categoryId) return false;
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                            p.partNumber.toLowerCase().includes(search.toLowerCase()) ||
                            p.application.some(a => a.toLowerCase().includes(search.toLowerCase()));
      const matchesMachine = machineFilter === 'all' || p.application.some(a => a.includes(machineFilter));
      return matchesSearch && matchesMachine;
    });
  }, [categoryId, search, machineFilter]);

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard/engineering"><ArrowLeft className="mr-2 h-4 w-4" /> All Categories</Link>
        </Button>
        {rfqMode && <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">RFQ Mode Enabled</Badge>}
      </div>

      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight">{category?.label || 'Products'}</h1>
        <p className="text-muted-foreground text-sm">Found {filteredProducts.length} items for your selection.</p>
      </div>

      {/* Filters */}
      <div className="grid sm:grid-cols-2 gap-4 sticky top-0 z-20 bg-background/95 backdrop-blur-sm py-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by part # or machine..." 
            className="pl-10 h-11"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={machineFilter} onValueChange={setMachineFilter}>
          <SelectTrigger className="h-11 font-medium">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <SelectValue placeholder="Filter by Machine" />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Equipment</SelectItem>
            {MACHINES.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {/* Product Grid */}
      <div className="grid gap-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} rfqMode={rfqMode} />
          ))
        ) : (
          <div className="py-20 text-center border-2 border-dashed rounded-xl space-y-4">
            <Info className="h-12 w-12 text-muted-foreground mx-auto" />
            <p className="text-muted-foreground font-medium">No parts found matching your filter.</p>
            <Button variant="outline" onClick={() => { setSearch(''); setMachineFilter('all'); }}>Clear Filters</Button>
          </div>
        )}
      </div>

      {/* Emergency Footer */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 items-end">
        <Button variant="destructive" className="rounded-full h-14 w-14 shadow-xl border-4 border-white/20" asChild>
          <a href="tel:0714683849"><Phone className="h-6 w-6" /></a>
        </Button>
      </div>
    </div>
  );
}
