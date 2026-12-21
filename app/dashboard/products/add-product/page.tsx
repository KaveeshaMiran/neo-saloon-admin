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