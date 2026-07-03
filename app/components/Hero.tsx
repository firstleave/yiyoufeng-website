import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

export default function Hero() {
  return (
    <section id="home" className="relative pt-16 min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.png"
          alt="科技背景"
          fill
          className="object-cover"
          priority
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            河北易佑枫网络科技有限公司
          </h1>
          <p className="text-xl sm:text-2xl text-blue-200 mb-6">
            专注技术创新，赋能数字未来
          </p>
          <p className="text-lg text-gray-300 mb-12 max-w-2xl">
            提供技术开发、AI短剧制作、AI技术支持、游戏制作开发等全方位数字化服务
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#services"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-200 shadow-lg shadow-blue-600/30"
            >
              了解我们的服务
              <ArrowRight className="ml-2" size={20} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-white/60 text-base font-medium rounded-lg text-white hover:bg-white/10 transition-colors duration-200 backdrop-blur-sm"
            >
              联系我们
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
