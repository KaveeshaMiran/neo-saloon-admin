"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import api from "@/lib/api";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export default function AddProductPage() {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false);
    const [sku, setSKU] = useState("");
    const [name, setName] = useState("");
    const [altNames, setAltNames] = useState([]);
    const [description, setDescription] = useState("");
    const [stock, setStock] = useState("0");
    const [status, setStatus] = useState("ACTIVE");
    const [price, setPrice] = useState("0");
    const [compareAtPrice, setCompareAtPrice] = useState("0");
    const [brand, setBrand] = useState("");
    const [model, setModel] = useState("");
    const [media, setMedia] = useState([
        {
            url: "https://example.com/images/s26-ultra-front.jpg",
            type: "IMAGE",
        },
        {
            url: "https://example.com/videos/s26-ultra-demo.mp4",
            type: "VIDEO",
        },
    ]);

    async function addProduct() {

        setIsLoading(true);

        try {


            const stockInNumber = parseInt(stock)
            const priceInNumber = parseFloat(price)
            const compareAtPriceInNumber = parseFloat(compareAtPrice)

            const productData = {
                sku: sku,
                name: name,
                altNames: altNames,
                description: description,
                stock: stockInNumber,
                status: status,
                price: priceInNumber,
                compareAtPrice: compareAtPriceInNumber,
                brand: brand,
                model: model,
                media: media
            }

            await api.post("/api/products", productData)

            toast.success("Product added successfully!")

            // window.location.href = "/dashboard/products"
            router.push("/dashboard/products")

        } catch (error) {
            console.error("Error adding product:", error);
        }

        setIsLoading(false);


    }

    return (
        <div className="flex min-h-full w-full flex-col gap-5 pb-8">

            {/* Page Header */}
            <div className="sticky top-14 z-10 w-full rounded-xl border bg-background/95 p-4 shadow-sm backdrop-blur sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                    <div className="space-y-1">
                        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                            Add Product
                        </h1>

                        <p className="text-sm text-muted-foreground">
                            Add a new beauty product to your store.
                        </p>
                    </div>

                    <div className="flex w-full gap-2 sm:w-auto">

                        <Link
                            href="/dashboard/products"
                            className="flex-1 sm:flex-none"
                        >
                            <Button
                                variant="outline"
                                className="w-full"
                            >
                                Cancel
                            </Button>
                        </Link>

                        <Button
                            type="submit"
                            className="flex-1 sm:flex-none"
                            onClick={addProduct}
                            disabled={isLoading}
                        >
                            {
                                isLoading && <Spinner />
                            }
                            {
                                isLoading ? "Saving Product" : "Save Product"
                            }


                            {/* <Spinner /> Saving Product */}
                        </Button>

                    </div>
                </div>
            </div>