
'use client';
import React from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Trash2, ShoppingCart, BookOpen, FileText } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function PurchaseCoursesDashboard() {
  const { cart, removeFromCart, clearCart } = useCart();

  const subtotal = cart.reduce((sum: any, item: { price: any; }) => sum + (item.price || 0), 0);

  return (
    <div className="space-y-6">
       <div className="text-left">
            <h1 className="text-3xl font-bold font-headline">Your Cart</h1>
            <p className="text-lg text-muted-foreground mt-2">Review items before checkout.</p>
        </div>
      
        {cart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item: { id: React.Key | null | undefined; type: string; title: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined; instructor: any; price: any; }) => (
                <Card key={item.id} className="flex items-center gap-4 p-4">
                    <div className="p-3 bg-muted rounded-lg">
                        {item.type === 'course' ? 
                            <BookOpen className="w-8 h-8 text-primary" /> : 
                            <FileText className="w-8 h-8 text-indigo-500" />
                        }
                    </div>
                    <div className="grow">
                        <h3 className="font-semibold">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.type === 'course' ? `By ${item.instructor}` : 'Test Series'}</p>
                        <p className="text-lg font-bold text-primary mt-2">₹{item.price || 0}</p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.id)} className="text-muted-foreground hover:text-destructive">
                        <Trash2 className="h-5 w-5" />
                    </Button>
                </Card>
              ))}
            </div>
            
            <div className="lg:col-span-1 sticky top-24">
                <Card>
                    <CardHeader>
                        <CardTitle>Order Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span className="font-medium">₹{subtotal.toLocaleString()}</span>
                        </div>
                         <div className="flex justify-between text-muted-foreground">
                            <span>Taxes & Fees</span>
                            <span className="font-medium">Calculated at checkout</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between font-bold text-lg">
                            <span>Total</span>
                            <span>₹{subtotal.toLocaleString()}</span>
                        </div>
                    </CardContent>
                    <CardFooter className="flex flex-col gap-2">
                        <Button className="w-full" asChild>
                            <Link href="/checkout">Proceed to Checkout</Link>
                        </Button>
                        <Button variant="outline" className="w-full" onClick={clearCart}>Clear Cart</Button>
                    </CardFooter>
                </Card>
            </div>
          </div>
        ) : (
          <Card>
            <CardContent className="text-center py-20">
                <ShoppingCart className="mx-auto h-16 w-16 text-muted-foreground" />
                <h2 className="mt-6 text-2xl font-semibold">Your cart is empty</h2>
                <p className="mt-2 text-muted-foreground">Looks like you haven't added anything to your cart yet.</p>
                <Button asChild className="mt-6">
                <Link href="/courses">Explore Courses</Link>
                </Button>
            </CardContent>
          </Card>
        )}
    </div>
  );
}
