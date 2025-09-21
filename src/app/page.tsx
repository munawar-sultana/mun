// src/app/HomePage.tsx
import React, { FC } from "react";
import Image from "next/image";

const HomePage: FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-6">کریانہ شاپ</h1>

      <div className="bg-white rounded-2xl shadow-md p-6 max-w-md text-center">
        <p className="mb-4">خوش آمدید! تازہ سبزیاں اور روزمرہ کی اشیاء یہاں دستیاب ہیں۔</p>

        {/* FrontPic image */}
        <Image
          src="/ali-shop.jpeg" // یہ تصویر آپ کو public/frontpic.jpg میں رکھنی ہوگی
          alt="Kiryana Shop"
          width={400}
          height={250}
          className="rounded-lg object-cover mx-auto"
        />
      </div>
    </main>
  );
};

export default HomePage;

