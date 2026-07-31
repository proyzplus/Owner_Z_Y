/**
 * @name 站点配置(单一填写入口)
 * @description 引入一份新的个人资料只需修改本文件:品牌、首页文案与履历数据都集中在
 *   `siteConfig` 里,页面组件只消费不硬编码。类型定义即字段契约,占位内容可直接替换。
 */

/** @name 履历链接 */
export interface ProfileLink {
  label: string
  href: string
}

/** @name 技能分组 */
export interface SkillGroup {
  title: string
  items: string[]
}

/** @name 工作经历 */
export interface WorkExperience {
  id: string
  period: string
  role: string
  organization: string
  summary: string
}

/** @name 代表技术项目 */
export interface TechnicalProject {
  id: string
  title: string
  domain: string
  summary: string
  background: string
  contributions: string[]
  challenges: string[]
  completedScope: string[]
}

/** @name 教育经历 */
export interface EducationExperience {
  id: string
  period: string
  organization: string
  field: string
}

/** @name 个人履历 */
export interface Profile {
  displayName: string
  role: string
  headline: string
  summary: string
  /** 履历口径补充说明;留空则不展示 */
  sourceNote: string
  focus: string[]
  links: ProfileLink[]
  skillGroups: SkillGroup[]
  workExperience: WorkExperience[]
  projects: TechnicalProject[]
  education: EducationExperience[]
}

/** @name 站点品牌 */
export interface BrandConfig {
  /** 页眉/页脚展示的品牌字样 */
  name: string
  /** 品牌角标,建议 1–2 个字符 */
  mark: string
  /** 详情页标题后缀等处使用的站点名 */
  siteName: string
}

/** @name 首页文案 */
export interface HomeConfig {
  eyebrow: string
  title: string
  description: string
  currentFocus: string[]
  /** 首页 CTA 的外链;留空则不展示 GitHub 入口 */
  githubUrl?: string
}

/** @name 站点整体配置 */
export interface SiteConfig {
  brand: BrandConfig
  home: HomeConfig
  profile: Profile
}

/** @name 站点配置(占位示例,替换为你自己的资料) */
export const siteConfig: SiteConfig = {
  brand: {
    name: '袁 Z.',
    mark: 'YZ',
    siteName: '袁 Z.',
  },
  home: {
    eyebrow: '前端开发工程师 · 6 年经验',
    title: '用工程化与组件化,把复杂的中后台业务做成好用的界面。',
    description:
      '专注前端开发的技术空间:沉淀银行内管、商超中台与小程序矩阵的实战经验,也记录可复用的交互实验与模块。',
    currentFocus: ['中后台系统前端', '组件化与工程化', '前端性能优化'],
  },
  profile: {
    displayName: '袁 Z.',
    role: '前端开发工程师',
    headline: '6 年前端经验,深耕企业中后台、数据看板与小程序方向。',
    summary:
      '前端开发工程师,累计 6 年经验,先后负责银行内管数字化子应用群、商超与代理商管理中台以及多个微信小程序。擅长模块化、组件化与响应式设计,注重前端性能与前后端协作,能独立承担从需求分析到交付的完整开发流程。',
    sourceNote: '',
    focus: ['企业中后台', '组件化 / 模块化', '前端性能优化', '微信小程序'],
    links: [],
    skillGroups: [
      { title: '框架与 UI', items: ['Vue', 'React', 'Element UI', 'Vant', 'Ant Design'] },
      { title: 'Web 工程', items: ['Webpack', 'Vite', 'Git', 'Jenkins', '前端性能优化'] },
      { title: '小程序与基础', items: ['微信小程序', '微信云开发', 'HTML / CSS', 'JavaScript'] },
    ],
    workExperience: [
      {
        id: 'work-rongyitong',
        period: '2021.06 — 至今',
        role: '前端开发工程师',
        organization: '北京融易通信息技术有限公司',
        summary:
          '负责全行人事档案、内管考勤、人力资源等管理子应用及考勤移动端;基于行内 RTP 框架搭建领导看板、质量看板等数据展示功能,并维护全行员工年度账单。',
      },
      {
        id: 'work-lanfengchao',
        period: '2019.10 — 2021.06',
        role: '前端开发工程师',
        organization: '广州蓝蜂巢信息科技有限公司',
        summary:
          '承担大型商超后台、门店与代理商管理系统,以及旋蜂侠、巢品荟等微信小程序的开发,制定编码规范并沉淀公共组件。',
      },
      {
        id: 'work-jixiu',
        period: '2018.09 — 2019.06',
        role: '开发助理',
        organization: '河南即修网络科技有限公司',
        summary:
          '负责即修官网与客户端网站的运营维护、页面搭建与动画交互,参与需求分析与前端编码。',
      },
    ],
    projects: [
      {
        id: 'project-rongyitong',
        title: '银行内管数字化子应用群',
        domain: '企业中后台 · 参加者',
        summary: '面向全行的人事档案、考勤与人力资源管理子应用及移动端。',
        background:
          '为银行内部管理数字化建设多个协同子应用,技术栈以 Vue / React / Element UI / Webpack / Git 为主,需保证多子应用体验一致与数据可靠。',
        contributions: [
          '按项目需求制定开发计划与策略,实现模块化、组件化、响应式的复杂前端逻辑',
          '优化页面加载、渲染与交互性能,并与后端紧密协作保证前后端无缝衔接',
          '参与需求分析会议,编写概要设计与代码注释,与 UI 沟通打磨页面体验',
          '基于行内 RTP 框架搭建领导看板、质量看板等数据展示功能',
          '编写并维护全行员工年度账单功能',
        ],
        challenges: [
          '页面加载、渲染与交互性能的持续优化',
          '多子应用之间的体验与规范一致性',
        ],
        completedScope: [
          '人事档案管理子应用',
          '全行内管考勤子应用',
          '人力资源管理子应用',
          '考勤移动端',
        ],
      },
      {
        id: 'project-lanfengchao',
        title: '商超与代理商管理平台 + 小程序矩阵',
        domain: '中后台 & 小程序 · 参加者',
        summary: '大型商超后台与门店、代理商管理系统,配套旋蜂侠、巢品荟小程序。',
        background:
          '面向零售商超场景的中后台与小程序矩阵,技术栈涵盖 Vue / Webpack / Vite / Element UI / Vant / Ant Design / Jenkins / 微信小程序与云开发。',
        contributions: [
          '以 W3C 标准维护日常开发,制定编码规范并开发复用公共组件',
          '按设计稿与原型还原网页 / 小程序的布局、样式与交互',
          '提供合理的前端架构,改进并优化前端代码逻辑',
          '与产品、后台紧密协作,独立完成功能的设计与开发',
        ],
        challenges: [
          '小程序多机型适配',
          '页面性能与响应速度优化',
        ],
        completedScope: [
          '大型商超后台管理系统',
          '门店子应用管理系统',
          '代理商管理系统',
          '旋蜂侠小程序',
          '巢品荟小程序',
        ],
      },
      {
        id: 'project-jixiu',
        title: '即修官网与 Rabbit Club App',
        domain: 'Web 前端 · 参加者',
        summary: '即修官网、客户端网站及 Rabbit Club App 的页面搭建与运营维护。',
        background:
          '早期前端项目,以 HTML / CSS / JavaScript 实现官网与 App 页面,负责日常运营维护与交互实现。',
        contributions: [
          '负责官网运营维护,以及页面搭建与动画交互实现',
          '参与需求分析与编码,持续学习并跟进前端开发趋势',
        ],
        challenges: ['页面动画与交互效果的实现'],
        completedScope: ['即修官网', '即修客户端网站', 'Rabbit Club App'],
      },
    ],
    education: [
      {
        id: 'education-zzu',
        period: '',
        organization: '郑州大学',
        field: '计算机科学与技术 · 本科',
      },
    ],
  },
}
