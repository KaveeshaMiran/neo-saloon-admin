"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import api from "@/lib/api";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function EditProductPage() {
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
    const parameters = useSearchParams();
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

    useEffect(
        () => {

            api.get("/api/products/byId", {
                params: {
                    id: parameters.get("productId")
                }
            }).then((res) => {
                console.log(res.data)
                setSKU(res.data.sku)
                setName(res.data.name)
                setAltNames(res.data.altNames)
                setDescription(res.data.description)
                setStock(res.data.stock.toString())
                setStatus(res.data.status)
                setPrice(res.data.price.toString())
                setCompareAtPrice(res.data?.compareAt?.toString() || "")
                setBrand(res.data.brand)
                setModel(res.data.model)
                setMedia(res.data.media)
            })



        },
        []
    )

    async function editProduct() {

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

            await api.put("/api/products", productData, {
                params: {
                    id: parameters.get("productId")
                }
            })

            toast.success("Product updated successfully!")

            // window.location.href = "/dashboard/products"
            router.push("/dashboard/products")

        } catch (error) {
            console.error("Error adding product:", error);
        }

        setIsLoading(false);


    }