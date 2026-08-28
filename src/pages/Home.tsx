import { Link } from 'react-router-dom';
import { hospitals } from '../data/hospitals';
import BottomNav from '../components/BottomNav';

export default function Home() {
  return (
    <div className="page">
      <header className="header">
        <h1>产检助手</h1>
        <p className="subtitle">医院产检信息查询</p>
      </header>

      <main className="main">
        <section className="section">
          <h2 className="section-title">已收录医院</h2>
          {hospitals.map((hospital) => (
            <Link
              key={hospital.id}
              to={`/hospital/${hospital.id}`}
              className="hospital-card"
            >
              <div className="hospital-card-header">
                <span className="hospital-level">{hospital.level}</span>
                <span className="hospital-name">{hospital.name}</span>
              </div>
              <p className="hospital-desc">{hospital.description}</p>
              <div className="hospital-tags">
                {hospital.departments.slice(0, 4).map((dept) => (
                  <span key={dept} className="tag">{dept}</span>
                ))}
                {hospital.departments.length > 4 && (
                  <span className="tag tag-more">+{hospital.departments.length - 4}</span>
                )}
              </div>
              <div className="hospital-card-footer">
                <span>{hospital.address}</span>
                <span className="arrow">查看详情 →</span>
              </div>
            </Link>
          ))}
        </section>

        <section className="section">
          <h2 className="section-title">孕期产检速查</h2>
          <div className="quick-timeline">
            {[
              { week: '6-10周', title: '早孕确认', icon: '🔍' },
              { week: '11-13周', title: 'NT + 建卡', icon: '📋' },
              { week: '15-19周', title: '唐氏筛查', icon: '🧬' },
              { week: '20-24周', title: '大排畸', icon: '👶' },
              { week: '24-28周', title: '糖耐量', icon: '🩸' },
              { week: '28-37周', title: '孕晚期监护', icon: '💗' },
              { week: '37-40周', title: '产前准备', icon: '🏥' },
            ].map((item) => (
              <div key={item.week} className="timeline-item">
                <span className="timeline-icon">{item.icon}</span>
                <div className="timeline-content">
                  <span className="timeline-week">{item.week}</span>
                  <span className="timeline-title">{item.title}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <h2 className="section-title">关于产检助手</h2>
          <div className="about-card">
            <p>产检助手帮助准妈妈们查询各医院产检信息，包括：</p>
            <ul>
              <li>孕期各阶段检查项目和时间节点</li>
              <li>医院建卡流程和所需材料</li>
              <li>预约挂号方式和联系方式</li>
              <li>产检费用和注意事项</li>
            </ul>
            <p className="about-note">
              目前收录苏州市立医院（母子门诊）信息，后续会逐步增加更多医院。
            </p>
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}