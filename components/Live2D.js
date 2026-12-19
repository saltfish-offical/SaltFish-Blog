/* eslint-disable no-undef */
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { isMobile, loadExternalResource } from '@/lib/utils'
import { useEffect, useRef, useState } from 'react'

/**
 * Live2D 辅助装饰（NotionNext 自带实现，模型地址可配置 WIDGET_PET_LINK）。
 * 降级：移动端、prefers-reduced-motion、极低端设备不加载；
 * 脚本只加载一次，路由切换不重复初始化；加载失败静默隐藏；
 * 提供关闭按钮，不遮挡正文（位于右侧栏内）。
 */
export default function Live2D() {
  const { theme, switchTheme } = useGlobal()
  const showPet = JSON.parse(siteConfig('WIDGET_PET'))
  const petLink = siteConfig('WIDGET_PET_LINK')
  const petSwitchTheme = siteConfig('WIDGET_PET_SWITCH_THEME')
  const [hidden, setHidden] = useState(false)
  const [failed, setFailed] = useState(false)
  const initializedRef = useRef(false)

  useEffect(() => {
    if (!showPet || hidden || initializedRef.current) return
    if (typeof window === 'undefined' || isMobile()) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const cores = navigator.hardwareConcurrency || 4
    const memory = navigator.deviceMemory || 4
    if (cores <= 2 || memory <= 1) return

    let cancelled = false
    loadExternalResource(
      'https://cdn.jsdelivr.net/gh/stevenjoezhang/live2d-widget@latest/live2d.min.js',
      'js'
    )
      .then(() => {
        if (cancelled || initializedRef.current) return
        if (typeof window?.loadlive2d === 'undefined') {
          setFailed(true)
          return
        }
        try {
          loadlive2d('live2d', petLink)
          initializedRef.current = true
        } catch (error) {
          console.error('读取PET模型', error)
          setFailed(true)
        }
      })
      .catch(() => {
        if (!cancelled) setFailed(true)
      })
    return () => {
      cancelled = true
    }
    // theme 变化不重新初始化，避免重复加载脚本/模型
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showPet, hidden, petLink])

  function handleClick() {
    if (petSwitchTheme) {
      switchTheme()
    }
  }

  if (!showPet || hidden || failed) {
    return <></>
  }

  return (
    <div className='relative hidden xl:block'>
      <button
        type='button'
        aria-label='隐藏 Live2D 形象'
        title='隐藏'
        onClick={() => setHidden(true)}
        className='absolute right-1 top-1 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-black/30 text-xs text-white backdrop-blur hover:bg-black/50'>
        ×
      </button>
      <canvas
        id='live2d'
        width='280'
        height='250'
        onClick={handleClick}
        className='cursor-grab'
        onMouseDown={e => e.target.classList.add('cursor-grabbing')}
        onMouseUp={e => e.target.classList.remove('cursor-grabbing')}
      />
    </div>
  )
}
