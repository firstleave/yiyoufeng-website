import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <Image
                src="/images/logo.png"
                alt="易佑枫科技 Logo"
                width={36}
                height={36}
                className="rounded-lg"
              />
              <h3 className="text-xl font-bold text-white">
                河北易佑枫网络科技有限公司
              </h3>
            </div>
            <p className="text-gray-400 mb-4">
              专注技术创新，赋能数字未来。提供技术开发、AI短剧制作、AI技术支持、游戏制作开发等全方位数字化服务。
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">核心服务</h4>
            <ul className="space-y-2">
              <li><a href="#services" className="hover:text-white transition-colors">技术开发</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">AI短剧制作</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">AI技术支持</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">游戏制作开发</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">快速链接</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="hover:text-white transition-colors">首页</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">服务</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">关于我们</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">联系我们</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400">
              &copy; {new Date().getFullYear()} 河北易佑枫网络科技有限公司. 保留所有权利.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                隐私政策
              </a>
              <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                服务条款
              </a>
              <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                网站地图
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
