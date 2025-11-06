"use client";

import React, { useMemo, useState } from "react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Loader2, Ticket } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

/* ---------------------- Mock Types & Data ---------------------- */
type CartItem = {
  id: string;
  title: string;
  price?: number;
  type: "course" | "test";
};

const MOCK_USER = {
  id: "user_123",
  name: "John Doe",
  email: "john.doe@example.com",
};

// Seed a realistic cart
const MOCK_CART: CartItem[] = [
  { id: "c1", title: "CUET Master Course", price: 1999, type: "course" },
  { id: "t1", title: "CLAT/AILET Test Series", price: 999, type: "test" },
];

// Local coupon validator (design-only)
function validateCouponLocal(code: string, cart: CartItem[]) {
  const subtotal = cart.reduce((s, i) => s + (i.price || 0), 0);
  const normalized = code.trim().toUpperCase();

  if (!normalized) return { error: "Please enter a coupon code." };

  if (normalized === "WELCOME100") {
    return { success: true as const, code: normalized, discount: 100 };
  }
  if (normalized === "SAVE10") {
    // 10% off up to ₹300
    const d = Math.min(Math.round(subtotal * 0.1), 300);
    if (d <= 0) return { error: "Coupon not applicable to this cart." };
    return { success: true as const, code: normalized, discount: d };
  }
  return { error: "Invalid coupon code." };
}

/* ---------------------- Component ---------------------- */
export default function CheckoutPage() {
  // mock state (instead of contexts)
  const [cart, setCart] = useState<CartItem[]>(MOCK_CART);
  const [user] = useState(MOCK_USER);

  const [isProcessing, setIsProcessing] = useState(false);
  const [billingInfo, setBillingInfo] = useState({
    firstName: "John",
    lastName: "Doe",
    email: user?.email || "",
    address: "",
  });

  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + (item.price || 0), 0),
    [cart]
  );
  const taxes = Math.max(0, (subtotal - discount) * 0.18);
  const total = Math.max(0, subtotal - discount + taxes);

  const handleApplyCoupon = async () => {
    setCouponError(null);
    if (!couponCode) return;

    setIsApplyingCoupon(true);
    setTimeout(() => {
      const result = validateCouponLocal(couponCode, cart);
      if ("error" in result) {
        setCouponError(result.error ?? null);
        setDiscount(0);
        setAppliedCoupon(null);
      } else {
        setDiscount(result.discount);
        setAppliedCoupon(result.code!);
        console.log(`Coupon applied: ${result.code}, discount ₹${result.discount}`);
      }
      setIsApplyingCoupon(false);
    }, 600);
  };

  // design-only "payment" (no backend / gateway)
  const handlePayment = async () => {
    if (!billingInfo.email || !billingInfo.firstName) {
      alert("Please fill in your first name and email address.");
      return;
    }
    if (total <= 0) {
      alert("Enrollment successful! (Design-only)");
      setCart([]); // clear mock cart
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      alert("Payment successful! (Design-only)\nYour enrollment has been confirmed.");
      setCart([]);
      setIsProcessing(false);
    }, 1200);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setBillingInfo((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <div className="flex flex-col min-h-screen">
      

      <main className="grow container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold font-headline mb-8 text-center">Checkout</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left */}
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Billing Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      placeholder="John"
                      value={billingInfo.firstName}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      placeholder="Doe"
                      value={billingInfo.lastName}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john.doe@example.com"
                    value={billingInfo.email}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    placeholder="123 Main St"
                    value={billingInfo.address}
                    onChange={handleInputChange}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Apply Coupon</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Input
                    placeholder="Enter Coupon Code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    disabled={!!appliedCoupon}
                  />
                  {/* Force native button element even if your Button defaults to asChild */}
                  <Button asChild={false} onClick={handleApplyCoupon} disabled={isApplyingCoupon || !!appliedCoupon}>
                    <span className="inline-flex items-center gap-2">
                      {isApplyingCoupon ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                      <span>{isApplyingCoupon ? "Applying..." : "Apply"}</span>
                    </span>
                  </Button>
                </div>

                {couponError && (
                  <Alert variant="destructive" className="mt-4">
                    <AlertDescription>{couponError}</AlertDescription>
                  </Alert>
                )}

                {appliedCoupon && (
                  <Alert variant="default" className="mt-4 bg-green-50 border-green-200">
                    <div className="flex items-start gap-2">
                      <Ticket className="h-4 w-4 text-green-600 mt-1" />
                      <div>
                        <AlertTitle className="text-green-800">
                          Coupon &quot;{appliedCoupon}&quot; Applied!
                        </AlertTitle>
                        <AlertDescription className="text-green-700">
                          You saved ₹{discount.toLocaleString()}!
                        </AlertDescription>
                      </div>
                    </div>
                  </Alert>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right */}
          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Your Order</CardTitle>
              </CardHeader>
              <CardContent>
                {cart.length ? (
                  <>
                    <div className="space-y-3">
                      {cart.map((item) => (
                        <div key={item.id} className="flex justify-between items-center text-sm">
                          <span>{item.title}</span>
                          <span className="font-medium">₹{(item.price || 0).toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                    <Separator className="my-4" />
                  </>
                ) : (
                  <p className="text-sm text-muted-foreground">Your cart is empty.</p>
                )}

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span className="font-medium">₹{subtotal.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Coupon Discount</span>
                      <span className="font-medium">- ₹{discount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span>Taxes &amp; Fees (18%)</span>
                    <span className="font-medium">₹{taxes.toLocaleString()}</span>
                  </div>
                  <Separator className="my-2" />
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>₹{total.toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                {/* Force native button element here as well */}
                <Button
                  asChild={false}
                  className="w-full"
                  size="lg"
                  onClick={handlePayment}
                  disabled={isProcessing || total <= 0 || cart.length === 0}
                >
                  <span className="inline-flex items-center gap-2">
                    {isProcessing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    <span>{isProcessing ? "Processing..." : total > 0 ? "Place Order" : "Enroll for Free"}</span>
                  </span>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </main>

      {/* <Footer /> */}
    </div>
  );
}
