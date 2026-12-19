import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import CONFIG from '../config'

/**
 * 桌面右侧栏「热门文章」榜（可配置模块）。
 * 数据来源：站内已发布文章——优先带 HEO_HOT_POSTS_TAG 标签的文章，
 * 无此标签文章时回退最新文章。不是实时热搜，不展示任何编造的热度数值。
 * 加载状态：数据随页面静态生成，无异步加载；无文章时显示空状态。
 */
export default function HotPostsCard(props) {
  const enabled = siteConfig('HEO_HOT_POSTS_ENABLE', true, CONFIG)
  if (enabled === false || enabled === 'false') return null
  const title = siteConfig('HEO_HOT_POSTS_TITLE', '热门文章', CONFIG)
  const tag = siteConfig('HEO_HOT_POSTS_TAG', '', CONFIG)
  const count = Number(siteConfig('HEO_HOT_POSTS_COUNT', 5, CONFIG)) || 5
  const pool = (Array.isArray(props.allNavPages) ? props.allNavPages : [])
    .filter(post => post?.href && post?.title)
  const tagged = tag
    ? pool.filter(post => Array.isArray(post.tags) && post.tags.includes(tag))
    : []
  const posts = (tagged.length > 0 ? tagged : pool).slice(0, count)

  return (
    <div className='border wow fadeInUp hover:border-indigo-600 dark:hover:border-yellow-600 duration-200 dark:border-gray-700 dark:bg-[#1e1e1e] dark:text-white rounded-3xl lg:p-6 p-4 hidden lg:block bg-white'>
      <div className='font-bold mb-3 flex items-center gap-2'>
        <i className='fa-solid fa-fire text-orange-500' aria-hidden='true' />
        <span>{title}</span>
      </div>
      {posts.length === 0 ? (
        <div className='text-sm text-gray-500 dark:text-gray-400'>暂无文章</div>
      ) : (
        <ol className='space-y-2'>
          {posts.map((post, index) => (
            <li key={post.href}>
              <SmartLink
                href={post.href}
                className='flex items-baseline gap-2 group'>
                <span
                  className={`shrink-0 w-5 text-center font-extrabold ${
                    index < 3
                      ? 'text-orange-500'
                      : 'text-gray-400 dark:text-gray-500'
                  }`}>
                  {index + 1}
                </span>
                <span className='line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-[#ffc848] duration-200'>
                  {post.title}
                </span>
              </SmartLink>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
