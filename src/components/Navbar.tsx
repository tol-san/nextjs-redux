"use client"
import { useSelector } from "react-redux";
import { ShoppingCart } from "lucide-react";
import {Button, buttonVariants} from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function Navbar() {
    const totalQuantity = useSelector((state: any) => state.cart.totalQuantity);

    return (
        <nav className="flex items-center justify-between px-6 py-4 border-b bg-background sticky top-0 z-50">
            <Link href="/" className="text-xl font-bold tracking-tight">DevStore</Link>

            <div className="relative">
                <Link   href="/cart"
                        className={buttonVariants({
                            variant: "outline",
                            size: "icon",
                        })}
                >
                    <ShoppingCart className="h-5 w-5" />
                    {totalQuantity > 0 && (
                        <Badge
                            variant="destructive"
                            className="absolute -top-2 -right-2 h-5 min-w-5 flex items-center justify-center rounded-full px-1 text-xs animate-in fade-in zoom-in-95"
                        >
                            {totalQuantity}
                        </Badge>
                    )}
                </Link>
            </div>
        </nav>
    );
}