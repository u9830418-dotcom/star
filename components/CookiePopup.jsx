"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LOCALSTORAGE_KEY = "cookie_popup_accepted";

export default function CookiePopup() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const hasAccepted = localStorage.getItem(LOCALSTORAGE_KEY);
    if (!hasAccepted) {
      const timer = setTimeout(() => {
        setShowPopup(true);
      }, 6000); // 6 秒後顯示
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setShowPopup(false);
    localStorage.setItem(LOCALSTORAGE_KEY, "true");
  };

  return (
    <AnimatePresence>
      {showPopup && (
        <motion.div
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.8, 0.25, 1] }}
          className="fixed !left-[80px] bottom-5 ml-[4%] z-[9999] w-[336px] h-[150px] bg-no-repeat bg-[length:100%_100%] p-5 flex flex-col justify-between items-start text-black"
          style={{
            backgroundImage:
              "url('https://woset.world/cdn/shop/t/3/assets/cookie_banner.svg')",
            transformOrigin: "top center",
          }}
        >
          {/* 關閉按鈕 */}
          <button
            onClick={handleClose}
            className="absolute top-2 right-3 text-lg font-bold text-black"
            aria-label="關閉"
          >
            ×
          </button>

          {/* 內容區塊 */}
          <div className="text-[13px] leading-snug pr-6">
            本網站使用 Cookie 來提升使用體驗。繼續使用即表示您同意我們的 Cookie
            與隱私聲明。
          </div>

          {/* 同意按鈕 */}
          <button
            onClick={handleClose}
            className="mt-2 px-4 py-1 text-xs font-semibold bg-white border border-black rounded-full hover:bg-black hover:text-white transition"
          >
            同意並關閉
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
