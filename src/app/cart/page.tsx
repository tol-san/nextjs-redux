"use client"
import { useSelector, useDispatch } from "react-redux";
import { addToCart, decreaseQuantity, removeFromCart, CartItem } from "@/features/cartSlice";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function CartPage() {
    const { items, totalAmount } = useSelector((state: any) => state.cart);
    const dispatch = useDispatch();

    if (items.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
                <ShoppingBag className="h-16 w-16 text-muted-foreground stroke-[1.5]" />
                <h2 className="text-xl font-semibold">Your cart is empty</h2>
                <p className="text-sm text-muted-foreground">Add some products to get started.</p>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-4">
                <h1 className="text-2xl font-bold tracking-tight mb-4">Shopping Cart</h1>
                {items.map((item: CartItem) => (
                    <Card key={item.id} className="overflow-hidden">
                        <CardContent className="p-4 flex gap-4 items-center">
                            <img
                                src={item.image}
                                alt={item.name}
                                className="h-20 w-20 rounded-md object-cover bg-muted"
                            />

                            <div className="flex-1 min-w-0">
                                <h3 className="font-semibold text-sm sm:text-base truncate">{item.name}</h3>
                                <p className="text-sm text-muted-foreground">${item.price.toFixed(2)}</p>
                            </div>

                            <div className="flex flex-col sm:flex-row items-center gap-3">
                                {/* Quantity Editor */}
                                <div className="flex items-center border rounded-md h-9 bg-muted/50">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8 rounded-none"
                                        onClick={() => dispatch(decreaseQuantity(item.id))}
                                    >
                                        <Minus className="h-3.5 w-3.5" />
                                    </Button>
                                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8 rounded-none"
                                        onClick={() => dispatch(addToCart(item))}
                                    >
                                        <Plus className="h-3.5 w-3.5" />
                                    </Button>
                                </div>

                                {/* Complete Removal Button */}
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                                    onClick={() => dispatch(removeFromCart(item.id))}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="h-fit">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Order Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Subtotal</span>
                            <span className="font-medium">${totalAmount.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Shipping</span>
                            <span className="text-green-600 font-medium">Free</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between font-medium text-base">
                            <span>Total</span>
                            <span>${totalAmount.toFixed(2)}</span>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full" size="lg">
                            Proceed to Checkout
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}