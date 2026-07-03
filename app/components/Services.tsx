import { Code, Film, Cpu, Gamepad2 } from 'lucide-react'

const services = [
  {
    icon: Code,
    title: '技术开发',
    description: '提供专业的软件开发、系统集成、网络工程等技术解决方案，助力企业数字化转型',
    features: ['定制化软件开发', '信息系统集成', '网络技术服务', '技术咨询与支持'],
  },
  {
    icon: Film,
    title: 'AI短剧制作',
    description: '运用先进AI技术打造高质量短剧内容，数字内容制作服务，引领新媒体时代',
    features: ['AI辅助剧本创作', '智能化内容生成', '数字内容制作', '多媒体后期处理'],
  },
  {
    icon: Cpu,
    title: 'AI技术支持',
    description: '提供全方位AI技术解决方案，包括人工智能应用、机器学习模型开发与优化',
    features: ['AI应用开发', '机器学习模型', '智能算法优化', '技术咨询服务'],
  },
  {
    icon: Gamepad2,
    title: '游戏制作开发',
    description: '专业的游戏开发团队，提供从策划到上线的全流程游戏制作服务',
    features: ['游戏策划设计', '程序开发', '美术制作', '运营支持'],
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            我们的服务
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            专注技术创新，提供全方位的数字化解决方案
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start text-sm text-gray-500">
                      <span className="text-blue-600 mr-2">•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
