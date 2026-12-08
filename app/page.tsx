
"use client"
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import api from "@/lib/api";
import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";

export default function Home() {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  async function handleLogin() {

    // const response = await axios.post("http://localhost:3000/api/auth",
    //     {
    //       email : email,
    //       password : password
    //     }
    //   )


    const response = await api.post("/api/auth",
      {
        email: email,
        password: password
      }

    )

    window.location.href = "/dashboard"






  }
  return (
    <div className="w-[750px] h-[750px]">
      <input className="border" />
      <Input />
      <Button className="bg-red-600 dark:bg-yellow-300 text-yellow-300 dark:text-red-600">Click Me</Button>
      <Button>Click me</Button>
      <ModeToggle />
    </div>
  );
}
