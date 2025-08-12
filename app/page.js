import BlogSection from "@/Components/BlogSection";
import HomePage from "@/Components/HomePage";
import ProductsTab from "@/Components/ProductsTab";
import Image from "next/image";

export default function Home() {
  return (
    <div>
    <HomePage/>
    <ProductsTab/>
    <BlogSection/>
    
    </div>
  );
}
