"use client";
import toast from "react-hot-toast";
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination"
import Image from "next/image";
import { useEffect, useState } from "react";
import api from "@/lib/api";
import { useSearchParams } from "next/navigation";
const sampleVideo = "https://developer.mozilla.org/shared-assets/videos/flower.mp4";

export default function ProductsPage() {
    const [products, setProducts] = useState([])
    const parameters = useSearchParams();
    const [pagination, setPagination] = useState(
        {
            pageNumber: parameters.get("pageNumber") || 1,
            pageSize: parameters.get("pageSize") || 10,
            totalCount: 0,
            totalPages: 0
        }
    )
    export default function ProductsPage() {

        return (
            <div className="w-full  h-full">
                {
                    products.map(

                        (item) => {

                            return (
                                <div key={item.id}>
                                    <h1>{item.name}</h1>
                                    <p>{item.description}</p>
                                    <p>Price: {item.price}</p>
                                </div>
                            )


                        }

                    )
                }
            </div>
        )
    }