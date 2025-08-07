"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Marquee from "react-fast-marquee";

export default function IntroSection() {
  return (
    <section className="min-h-screen px-6 md:px-[50px] lg:px-[100px] flex flex-col md:flex-row flex-wrap items-center justify-center gap-8">
      {/* 花朵圖示 */}
      <div className="absolute z-20 w-[120px] h-[120px] sm:w-[160px] sm:h-[160px] md:w-[180px] md:h-[180px] top-[28%] left-[5%]">
        <div className="flowwer-wrap relative">
          <div className="absolute left-8 top-8 z-20">
            <Image
              src="/images/flower_smile.svg"
              alt=""
              width={76}
              height={71}
              className="w-[60px] sm:w-[80px] md:w-[90px] smile-face"
            />
          </div>
          <div className="absolute left-0 top-0 z-10 animate-spin-slow">
            <Image
              src="/images/flower_hana.svg"
              alt=""
              width={182}
              height={167}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* 左側圖片分類 */}
      <div className="w-full md:w-[40%] py-8 sm:py-0 max-w-[300px] flex flex-col items-center">
        <h2 className="text-[#35a3f3] text-[2.4em] font-semibold">
          “ Be Lovely ”
        </h2>
        <p className="text-sm">兒童服飾 × CATEGORY</p>
        <div className="grid grid-cols-2 gap-3 mt-4">
          {[
            "/images/241024_kumon_top-1-320x320.jpg.webp",
            "/images/241024rptop1-320x320.jpg.webp",
            "/images/241024rptop1-320x320.jpg.webp",
            "/images/241024_kumon_top-1-320x320.jpg.webp",
          ].map((src, idx) => (
            <Image
              key={idx}
              src={src}
              alt="hero-category"
              width={130}
              height={130}
              className="w-[160px] sm:w-[120px] md:w-[130px]"
              loading="lazy"
            />
          ))}
        </div>
      </div>

      {/* 中間主視覺區塊 */}
      <div className="w-full md:w-[90%] lg:w-[50%] flex flex-col items-center text-center relative">
        <div className="max-w-[500px] h-[400px] sm:h-[500px] md:h-[650px] rounded-[30px] overflow-hidden relative">
          <div className="absolute z-20 w-full h-full flex flex-col justify-center items-center px-4">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-[6vw] sm:text-4xl md:text-5xl font-bold text-[#35a3f3] mb-4"
            >
              StarIslan × Baby
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-sm w-2/3 sm:text-base md:text-lg text-[#f5f4f4]"
            >
              每日に“カワイイ”的魔法を。水森亞土 × 日系品牌期間限定合作款
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 1 }}
          >
            <Marquee speed={40} gradient={false} className="h-full">
              {[
                "/images/look_02.webp",
                "https://www.dot-st.com/static/docs/studioclip/pages/sc2025adomizumori/assets/img/studioclip_ado_mizumori/section3-ph1.jpg",
                "https://www.dot-st.com/static/docs/studioclip/pages/sc2025adomizumori/assets/img/studioclip_ado_mizumori/section1-ph2.jpg",
              ].map((src, idx) => (
                <div
                  key={idx}
                  className="w-[250px] sm:w-[300px] md:w-[400px] h-[650px] flex-shrink-0"
                >
                  <Image
                    src={src}
                    alt={`marquee-img-${idx}`}
                    width={400}
                    height={600}
                    className="object-cover w-full h-full"
                  />
                </div>
              ))}
            </Marquee>
          </motion.div>
        </div>
      </div>

      {/* 右側介紹文字與圖片 */}
      <div className="w-full md:w-[40%] max-w-[400px] flex flex-col items-center text-center">
        <Image
          src="/images/800x (8).webp"
          alt="hero-category"
          width={370}
          height={370}
          className="w-[200px] sm:w-[300px] md:w-[370px]"
          loading="lazy"
        />
        <div className="mt-4">
          <h2 className="text-[#35a3f3] text-[2.4em] font-bold mb-2">INTRO</h2>
          <p className="text-[#35a3f3] text-sm">
            我們相信，每件童裝都承載著成長的溫度與故事。選用天然柔軟面料、細緻設計，讓寶貝自在活動、盡情探索。為孩子選衣服，不只是穿搭，更是一份體貼的陪伴。現在，就從這裡開始，打造屬於你們的親子風格。
          </p>
        </div>
      </div>
    </section>
  );
}
