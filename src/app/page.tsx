"use client"
import { useDispatch } from "react-redux";
import { addToCart } from "@/features/cartSlice";
import { sampleProducts, Product } from "@/data/products";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
    const dispatch = useDispatch();

    const handleAddToCart = (product: Product) => {
        dispatch(
            addToCart({
                id: product.id,
                name: product.name,
                image: product.image,
                price: product.price,
                quantity: 1,
            })
        );
    };

    return (
        <div className="max-w-7xl mx-auto p-6 space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-pink-600">Moew~Moew Products</h1>
            </div>


            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {sampleProducts.map((product) => (
                    <Card key={product.id} className="flex flex-col justify-between overflow-hidden group">
                        <div className="relative aspect-square overflow-hidden bg-muted">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                            />
                        </div>
                        <CardHeader className="p-4">
                            <CardTitle className="text-base line-clamp-1">{product.name}</CardTitle>
                            <CardDescription className="text-lg font-semibold text-foreground mt-1">
                                ${product.price.toFixed(2)}
                            </CardDescription>
                        </CardHeader>
                        <CardFooter className="p-4 pt-0">
                            <Button className="w-full gap-2" onClick={() => handleAddToCart(product)}>
                                <Plus className="h-4 w-4" /> Add to Cart
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}