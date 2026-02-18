"use client"

import * as React from "react"
import Image from "next/image"
import Autoplay from "embla-carousel-autoplay"

import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,

} from "@/components/ui/dialog"

// 1. เตรียมข้อมูลรูปภาพ 6 รูป
const images = [
  { id: 1, src: "/images/image.jpg", alt: "รูปภาพที่ 1" },
  { id: 2, src: "/images/image(1).jpg", alt: "รูปภาพที่ 2" },
  { id: 3, src: "/images/image(2).jpg", alt: "รูปภาพที่ 3" },
  { id: 4, src: "/images/image(3).jpg", alt: "รูปภาพที่ 4" },
  { id: 5, src: "/images/image(4).jpg", alt: "รูปภาพที่ 5" },
  { id: 6, src: "/images/image(5).jpg", alt: "รูปภาพที่ 6" },
]

export default function PhotoGallery() {
  // สร้าง Plugin สำหรับ Autoplay (เลื่อนทุก 3 วินาที)
  const plugin = React.useRef(
    Autoplay({ delay: 1000, stopOnInteraction: true })
  )

  return (
    <main className="flex min-h-screen flex-col items-center p-8 bg-slate-50">
      <div className="w-full max-w-6xl flex justify-between items-center mb-12">
        <div className="flex items-center gap-2">
          <div className="bg-black text-white p-1.5 rounded-lg">
            {/* Simple Icon placeholder */}
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" /></svg>
          </div>
          <span className="font-bold text-xl tracking-tight">Gallery</span>
        </div>
        <a href="/login" className="inline-flex h-10 items-center justify-center rounded-md border border-slate-200 bg-white px-8 text-sm font-medium shadow-sm transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:pointer-events-none disabled:opacity-50">
          Login
        </a>
      </div>

      <h1 className="text-3xl font-bold mb-8">My Auto-Sliding Gallery</h1>

      <div className="w-full max-w-4xl">
        <Carousel
          plugins={[plugin.current]}
          className="w-full"
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
        >
          <CarouselContent>
            {images.map((image) => (
              <CarouselItem key={image.id} className="md:basis-1/2 lg:basis-1/3 p-2">
                <Dialog>
                  <DialogTrigger asChild>
                    <div className="group cursor-pointer overflow-hidden rounded-2xl border-4 border-white shadow-lg transition-all hover:shadow-2xl">
                      <Card className="border-none">
                        <CardContent className="flex aspect-[4/3] items-center justify-center p-0">
                          <Image
                            src={image.src} // ใช้พาธจาก public 直接
                            alt={image.alt}
                            width={600}  // กำหนดขนาดกว้าง
                            height={450} // กำหนดขนาดสูง (4:3)
                            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                          />
                        </CardContent>
                      </Card>
                    </div>
                  </DialogTrigger>

                  {/* ส่วนที่แสดงรูปใหญ่เมื่อคลิก (Full Screen Dialog) */}
                  <DialogContent className="max-w-[90vw] max-h-[90vh] p-1 border-none bg-black/90">
                    <div className="relative w-full h-[80vh]">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-contain" // แสดงรูปเต็มอัตราส่วนโดยไม่โดนตัด
                        priority // ช่วยให้รูปใหญ่โหลดเร็วขึ้น
                      />

                    </div>
                    <p className="text-white text-center pb-2">{image.alt}</p>
                  </DialogContent>
                </Dialog>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>

      <p className="mt-8 text-slate-500 text-sm italic">
        * รูปภาพจะเลื่อนเองทุก 1 วินาที | คลิกที่รูปเพื่อขยายใหญ่
      </p>
    </main>
  )
}