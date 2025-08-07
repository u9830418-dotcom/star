"use client";

import { useEffect, useState } from "react";
import { Navigation, Pagination, A11y, Autoplay } from "swiper/modules";
import { Card, CardHeader, CardBody } from "@nextui-org/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const categories = [
  { slug: "hot", name: "熱銷" },
  { slug: "spot", name: "現貨" },
  { slug: "infants", name: "嬰幼童" },
];

async function fetchAllProducts() {
  try {
    const url = `${process.env.NEXT_PUBLIC_WP_API_BASE_URL}wp-json/wc/v3/products?consumer_key=${process.env.NEXT_PUBLIC_WC_CONSUMER_KEY}&consumer_secret=${process.env.NEXT_PUBLIC_WC_CONSUMER_SECRET}&per_page=100`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch products");
    return await response.json();
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export default function ProductCarouselTabs() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(categories[0].slug);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      const allProducts = await fetchAllProducts();
      setProducts(allProducts);
      setLoading(false);
    };
    loadProducts();
  }, []);

  useEffect(() => {
    const filtered = products.filter((product) =>
      product.categories.some((cat) => cat.slug === activeTab)
    );
    setFilteredProducts(filtered);
  }, [activeTab, products]);

  return (
    <div className="w-full py-10 bg-[#F6F8F6]">
      <div className="flex justify-center gap-6 mb-6">
        {categories.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => setActiveTab(cat.slug)}
            className={`px-4 py-2 rounded-full border transition-all font-semibold ${
              activeTab === cat.slug
                ? "bg-[#dba11a] text-white"
                : "bg-white text-black border-black"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
        >
          {loading ? (
            <div className="text-center">Loading...</div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center text-gray-500 py-10">
              該分類下尚未有產品
            </div>
          ) : (
            <Swiper
              breakpoints={{
                0: { slidesPerView: 1 },
                500: { slidesPerView: 4 },
                768: { slidesPerView: 5 },
                1024: { slidesPerView: 6 },
              }}
              modules={[Navigation, Pagination, A11y, Autoplay]}
              spaceBetween={10}
              navigation
              loop={true}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
            >
              {filteredProducts.map((product) => (
                <SwiperSlide key={product.id} className="group px-0">
                  <Link href={`/product/${product.slug}`}>
                    <Card className="bg-transparent !rounded-none p-0 m-0 shadow-none">
                      <CardHeader></CardHeader>
                      <CardBody className="pb-[30px]">
                        {product.images[0]?.src && (
                          <div className="overflow-hidden border rounded-2xl">
                            <img
                              loading="lazy"
                              alt={product.name}
                              className="group-hover:scale-105 duration-200"
                              src={product.images[0].src}
                              width={500}
                              height={300}
                            />
                          </div>
                        )}
                        <div className="description flex flex-col">
                          <div className="p-4 flex flex-col">
                            <b className="text-gray-900 tracking-wider text-[20px]">
                              {product.name}
                            </b>
                            <b className="text-black">
                              Price: ${product.price}
                            </b>
                          </div>
                          <div className="border-t border-dashed border-gray-400 w-full"></div>
                          <a
                            href="#"
                            className="border border-gray-800 text-black p-1 text-[12px] font-bold rounded-[30px] w-1/2 mx-auto mt-4 text-center  bg-[#dba11a]"
                          >
                            立即購買
                          </a>
                        </div>
                      </CardBody>
                    </Card>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
