"use client";

import useSWR from "swr";
import axios from "axios";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

// 手動對應 slug 對應的 icon 圖片路徑
const categoryIcons = {
  hot: "/images/nav/b48efa9f7039641baf57e894e7f22243.png.webp",
  spot: "/images/nav/8de4ced38d48679d7f61aa2e15060548.png.webp",
  infants: "/images/nav/cebe057db5e46167c8236ed547a4d408.png.webp",
  new: "/images/nav/209151ba6084a393b3b27e9373206ebe.png.webp",
  "all-product": "/images/nav/3002d3353cbf7acc626e08698889e18f.png",
  "small-children": "/images/nav/2431e7ff295e020520a6672b1a9b97a6.png",
  "parent-childfootwear": "/images/nav/968def9a966d24cbbf3e475b4a76d199-1.png",
  categories: "/images/nav/0469b3ff72541ed690cf5e54f6363867.png",
};

const fetchCategories = async () => {
  let allCategories = [];
  let page = 1;
  const perPage = 100;
  const consumerKey = "ck_ec41b174efc5977249ffb5ef854f6c1fdba1844b";
  const consumerSecret = "cs_d6c8d7ba3031b522ca93e6ee7fb56397b8781d1f";

  try {
    while (true) {
      const response = await axios.get(
        "https://starislandbaby.com/test/wp-json/wc/v3/products/categories",
        {
          params: {
            consumer_key: consumerKey,
            consumer_secret: consumerSecret,
            page,
            per_page: perPage,
          },
        }
      );

      if (response.data.length === 0) break;

      allCategories = [...allCategories, ...response.data];
      page++;
    }

    return allCategories;
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
};

const Navbar = () => {
  const { data: categories, isValidating } = useSWR(
    "categories",
    fetchCategories,
    {
      fallbackData: [],
      refreshInterval: 60000,
      revalidateOnFocus: false,
    }
  );

  const [localCategories, setLocalCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);

  useEffect(() => {
    if (categories.length > 0) {
      setLocalCategories(categories);
    }
  }, [categories]);

  const sortedCategories = useMemo(
    () => [...localCategories].sort((a, b) => a.menu_order - b.menu_order),
    [localCategories]
  );

  const renderCategories = (parentId) => {
    const subCategories = sortedCategories.filter(
      (category) => category.parent === parentId
    );
    if (subCategories.length === 0) return null;

    return (
      <div>
        <ul className="flex flex-col text-white justify-center space-y-2 pl-4">
          {subCategories.map((category) => (
            <li className="flex text-white" key={category.id}>
              <Link
                href={`/category/${category.slug}`}
                className="text-black mt-4"
              >
                {category.name}
              </Link>
              {renderCategories(category.id)}
            </li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <div className="flex justify-center mx-auto">
      <nav className="flex mx-auto justify-center">
        <ul className="flex space-x-8 mx-auto justify-center relative">
          {isValidating && localCategories.length === 0 ? (
            <div className="text-[#333333]"></div>
          ) : (
            sortedCategories
              .filter((category) => category.parent === 0)
              .map((category) => {
                const hasSubCategories = sortedCategories.some(
                  (cat) => cat.parent === category.id
                );

                return (
                  <div key={category.id} className="flex relative">
                    <li
                      className="relative group  flex py-3 items-center justify-center text-[#333333] w-[150px] hover:text-black duration-150 text-[14px] font-bold before:absolute before:-left-2 before:top-1/2 before:-translate-y-1/2 before:w-[1px] before:h-[8px] before:bg-gray-400 after:absolute after:-right-2 after:top-1/2 after:-translate-y-1/2 after:w-[1px] after:h-[8px] after:bg-gray-400"
                      onMouseEnter={() => setActiveCategory(category.id)}
                      onMouseLeave={() => setActiveCategory(null)}
                    >
                      <button className="flex flex-col items-center gap-1">
                        {categoryIcons[category.slug] && (
                          <img
                            src={categoryIcons[category.slug]}
                            alt={`${category.name} icon`}
                            width={35}
                            height={35}
                            className="mx-auto w-[32px] group-hover:rotate-3 group-hover:scale-125 duration-400 h-[30px]"
                          />
                        )}
                        <Link href={`/category/${category.slug}`}>
                          <button class="relative h-4  px-4 !text-neutral-950">
                            <span class="relative inline-flex overflow-hidden">
                              <div class="translate-y-0 skew-y-0 transition duration-500 group-hover:-translate-y-[160%] !text-neutral-950 group-hover:skew-y-12">
                                {category.name}
                              </div>
                              <div class="absolute translate-y-[110%] skew-y-8 transition duration-500 group-hover:translate-y-0 !text-neutral-950 group-hover:skew-y-0">
                                {category.name}
                              </div>
                            </span>
                          </button>
                        </Link>
                      </button>
                      {activeCategory === category.id && hasSubCategories && (
                        <motion.div
                          className="absolute top-[100%] left-0 w-max bg-white duration-200 tracking-widest mt-2 py-8 font-medium rounded-xl pl-5 pr-[80px] shadow-lg z-10"
                          initial={{ opacity: 0, y: -20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ duration: 0.3 }}
                        >
                          {renderCategories(category.id)}
                        </motion.div>
                      )}
                    </li>
                  </div>
                );
              })
          )}
        </ul>
      </nav>
      {/* 
      <div className="flex ml-5 flex-row justify-center items-center">
        <Link
          href="/gift"
          className="text-[#d1d5db] font-extrabold ml-4 text-[14px]"
        >
          送禮專區
        </Link>
        <Link
          href="/qa"
          className="text-[#d1d5db] font-extrabold ml-10 text-[14px]"
        >
          購物說明
        </Link>
        <Link
          href="/about"
          className="ml-10 text-[#d1d5db] font-extrabold text-[14px]"
        >
          關於我們
        </Link>
        <Link
          href="/size"
          className="ml-10 text-[#d1d5db] font-extrabold text-[14px]"
        >
          尺寸參考
        </Link>
      </div> */}
    </div>
  );
};

export default Navbar;
