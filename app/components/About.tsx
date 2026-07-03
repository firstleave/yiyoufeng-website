import { CheckCircle } from 'lucide-react'

export default function About() {
  const highlights = [
    '专业的技术团队，丰富的行业经验',
    '创新驱动，持续技术突破',
    '客户至上，提供定制化解决方案',
    '全方位服务，从咨询到售后支持',
    '合规经营，具备完整资质许可',
    '快速响应，高效项目交付',
  ]

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              关于我们
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              河北易佑枫网络科技有限公司是一家专注于技术创新和数字化服务的高新技术企业。
              公司秉承"技术为本，创新为魂"的理念，致力于为客户提供优质的技术解决方案。
            </p>
            <p className="text-lg text-gray-600 mb-8">
              我们的业务范围涵盖技术服务、技术开发、AI技术应用、数字内容制作、
              游戏开发等多个领域，具备互联网信息服务、增值电信业务等完整资质许可。
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item) => (
                <div key={item} className="flex items-start">
                  <CheckCircle className="text-blue-600 mr-2 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              经营范围
            </h3>
            <div className="space-y-4 text-gray-600">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">一般项目</h4>
                <p className="text-sm leading-relaxed">
                  技术服务、技术开发、技术咨询、技术交流、技术转让、技术推广；
                  网络技术服务；互联网设备销售；电子产品销售；人力资源服务；
                  企业管理咨询；信息咨询服务；信息技术咨询服务；软件开发；
                  数字内容制作服务；广告发布、设计、代理、制作；互联网销售；
                  信息系统集成服务；货物进出口；技术进出口等
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">许可项目</h4>
                <p className="text-sm leading-relaxed">
                  互联网信息服务；第二类增值电信业务；互联网游戏服务；
                  网络文化经营；演出经纪；营业性演出；互联网直播技术服务等
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
