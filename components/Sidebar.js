import { useEffect } from "react";
import { useCart } from "./context/CartContext";
import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@heroui/react";
import { useRouter } from "next/router";

const Sidebar = () => {
  const router = useRouter();
  const {
    cartItems,
    totalPrice,
    removeFromCart,
    updateQuantity,
    isOpen,
    setIsOpen,
  } = useCart();

  // 切換側邊欄
  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  // ✅ 當路由變化時自動關閉 Sidebar
  useEffect(() => {
    const handleRouteChange = () => setIsOpen(false);
    router.events.on("routeChangeStart", handleRouteChange);
    return () => {
      router.events.off("routeChangeStart", handleRouteChange);
    };
  }, [router.events, setIsOpen]);

  // ✅ 按下結帳按鈕跳轉
  const handleSubmit = (e) => {
    e.preventDefault();
    router.push("/cart");
  };

  return (
    <div className="fixed inset-0 z-[999999] pointer-events-none">
      <motion.div
        className="absolute top-0 right-0 w-full sm:w-[400px] max-w-full h-full bg-white shadow-xl rounded-l-2xl overflow-y-auto pointer-events-auto"
        initial={{ x: "100%" }}
        animate={{ x: isOpen ? 0 : "100%" }}
        transition={{ duration: 0.3 }}
      >
        <div className="relative h-20">
          <button
            onClick={toggleSidebar}
            className="absolute left-4 top-6 bg-gray-700 text-white px-3 py-1 rounded-md text-sm hover:bg-gray-800"
          >
            {isOpen ? "關閉" : "購物車"}
          </button>
        </div>

        <div className="p-5 space-y-4 h-full flex flex-col">
          {cartItems.length === 0 ? (
            <p>您的購物車是空的</p>
          ) : (
            <ul className="flex-1 space-y-4 overflow-y-auto">
              {cartItems.map((item, index) => (
                <li key={index} className="flex gap-4 border-b pb-4">
                  <div className="flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={80}
                      height={80}
                      className="rounded"
                    />
                  </div>
                  <div className="flex-grow flex flex-col justify-between">
                    <div>
                      <h4 className="font-bold text-sm">{item.name}</h4>
                      <p className="text-xs">顏色: {item.color}</p>
                      <p className="text-xs">尺寸: {item.size}</p>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="text-sm">${item.price}</div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.color,
                              item.size,
                              item.quantity - 1
                            )
                          }
                          className="px-2 border rounded"
                        >
                          -
                        </button>
                        <span className="text-sm">{item.quantity}</span>
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.color,
                              item.size,
                              item.quantity + 1
                            )
                          }
                          className="px-2 border rounded"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() =>
                          removeFromCart(item.id, item.color, item.size)
                        }
                        className="text-red-500 text-xs"
                      >
                        刪除
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className="text-right font-bold text-lg">
            訂單總金額: ${totalPrice}
          </div>

          <form onSubmit={handleSubmit} className="w-full pt-2">
            <button
              type="submit"
              className="w-full h-12 rounded-full bg-[#EE9AA2] text-white font-bold hover:bg-[#ce6872] transition"
            >
              結帳
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default Sidebar;
