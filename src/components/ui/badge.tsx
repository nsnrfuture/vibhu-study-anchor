'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Trash2, ShoppingCart, BookOpen, FileText, ArrowRight } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

// --- Pure Mock Data (Static) ---
const MOCK_CART = [
  { id: 'c1', title: 'CUET Master Course', price: 1999, type: 'course', instructor: 'Dr. Sharma' },
  { id: 't1', title: 'CLAT/AILET Test Series', price: 999, type: 'test' },
  { id: 'c2', title: 'JEE Crash Course (30 Days)', price: 2999, type: 'course', instructor: 'Prof. Mehta' },
  { id: 't2', title: 'CUET Mock Pack (10 Tests)', price: 499, type: 'test' },
  { id: 'c3', title: 'Aptitude Basics (Free)', price: 0, type: 'course', instructor: 'Team TSA' },
];

const formatINR = (value: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.max(0, Number.isFinite(value) ? value : 0));

export default function CartPage() {
  const cart = MOCK_CART;

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + (item.price || 0), 0),
    [cart]
  );

  return (
    <div className="flex flex-col min-h-screen bg-linear-to-b from-slate-50 to-white">
      <main className="grow container mx-auto px-4 py-8 sm:py-12">
        {/* Header Section */}
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold font-headline bg-linear-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-3">
            Your Shopping Cart
          </h1>
          <p className="text-muted-foreground text-lg">
            {cart.length} item{cart.length !== 1 ? 's' : ''} in your cart
          </p>
        </div>

        {cart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start max-w-7xl mx-auto">
            {/* Items Column */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 divide-y divide-slate-100">
                {cart.map((item) => (
                  <div key={item.id} className="p-6 hover:bg-slate-50 transition-colors">
                    <div className="flex items-start gap-4">
                      {/* Icon with better styling */}
                      <div className={`p-3 rounded-xl shrink-0 ${
                        item.type === 'course' 
                          ? 'bg-blue-50 text-blue-600' 
                          : 'bg-purple-50 text-purple-600'
                      }`}>
                        {item.type === 'course' ? (
                          <BookOpen className="w-6 h-6" />
                        ) : (
                          <FileText className="w-6 h-6" />
                        )}
                      </div>

                      {/* Content - Improved spacing and alignment */}
                      <div className="grow min-w-0 space-y-2">
                        <div className="flex items-start justify-between gap-4">
                          <div className="space-y-1">
                            <h3 className="font-semibold text-slate-900 text-lg leading-tight">
                              {item.title || 'Untitled'}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {item.type === 'course'
                                ? `By ${item.instructor || 'Instructor'}`
                                : 'Test Series'}
                            </p>
                          </div>
                          {/* Custom badge replacement */}
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium shrink-0 ${
                            item.type === 'course' 
                              ? 'bg-blue-100 text-blue-800' 
                              : 'bg-purple-100 text-purple-800'
                          }`}>
                            {item.type === 'course' ? 'Course' : 'Test'}
                          </span>
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <p className="text-xl font-bold text-slate-900">
                            {formatINR(item.price || 0)}
                            {item.price === 0 && (
                              <span className="ml-2 text-sm font-normal text-green-600">Free</span>
                            )}
                          </p>
                          
                          <Button
                            variant="ghost"
                            size="sm"
                            disabled
                            className="text-slate-400 hover:text-red-600 hover:bg-red-50"
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Remove
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary Card - Improved styling */}
            <div className="lg:col-span-1 lg:sticky lg:top-8">
              <Card className="shadow-lg border-slate-200">
                <CardHeader className="pb-4">
                  <CardTitle className="text-xl font-semibold text-slate-900">
                    Order Summary
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center py-2">
                    <span className="text-slate-600">Items ({cart.length})</span>
                    <span className="font-medium text-slate-900">{formatINR(subtotal)}</span>
                  </div>

                  <div className="flex justify-between items-center py-2 text-slate-600">
                    <span>Taxes & Fees</span>
                    <span className="text-sm">Calculated at checkout</span>
                  </div>

                  <Separator className="my-4" />

                  <div className="flex justify-between items-center py-2">
                    <span className="font-semibold text-lg text-slate-900">Total</span>
                    <span className="font-bold text-xl text-slate-900">{formatINR(subtotal)}</span>
                  </div>

                  {/* Savings notice */}
                  {subtotal > 2000 && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3 mt-4">
                      <p className="text-sm text-green-800 text-center font-medium">
                        🎉 You save {formatINR(subtotal * 0.1)} with bulk purchase!
                      </p>
                    </div>
                  )}
                </CardContent>

                <CardFooter className="flex flex-col gap-3 pt-6">
                  <Button className="w-full h-12 text-base font-semibold" asChild>
                    <Link href="/checkout" className="flex items-center justify-center gap-2">
                      Proceed to Checkout
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full h-11 text-slate-600 border-slate-300 hover:bg-slate-50"
                    disabled
                  >
                    Clear Cart (Disabled in Mock)
                  </Button>

                  <p className="text-xs text-center text-slate-500 mt-2">
                    Secure checkout · 7-day money-back guarantee
                  </p>
                </CardFooter>
              </Card>
            </div>
          </div>
        ) : (
          // Enhanced Empty State
          <div className="text-center py-16 max-w-2xl mx-auto">
            <div className="bg-slate-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingCart className="h-12 w-12 text-slate-400" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
              Your cart is empty
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
              Looks like you haven&apos;t added anything to your cart yet. Start exploring our courses and test series to begin your learning journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="px-8">
                <Link href="/courses" className="flex items-center gap-2">
                  Explore Courses
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/test-series">Browse Test Series</Link>
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}