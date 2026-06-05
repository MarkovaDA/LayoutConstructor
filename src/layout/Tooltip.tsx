import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'

type TooltipPosition = 'top' | 'bottom' | 'left' | 'right'

type TooltipProps = {
  text: string
  position?: TooltipPosition
  children: ReactNode
  className?: string
  as?: ElementType
}

const OFFSET = 8

function getBubblePosition(
  triggerRect: DOMRect,
  bubbleRect: DOMRect,
  position: TooltipPosition,
): CSSProperties {
  switch (position) {
    case 'right':
      return {
        top: triggerRect.top + triggerRect.height / 2 - bubbleRect.height / 2,
        left: triggerRect.right + OFFSET,
      }
    case 'left':
      return {
        top: triggerRect.top + triggerRect.height / 2 - bubbleRect.height / 2,
        left: triggerRect.left - bubbleRect.width - OFFSET,
      }
    case 'bottom':
      return {
        top: triggerRect.bottom + OFFSET,
        left: triggerRect.left + triggerRect.width / 2 - bubbleRect.width / 2,
      }
    case 'top':
    default:
      return {
        top: triggerRect.top - bubbleRect.height - OFFSET,
        left: triggerRect.left + triggerRect.width / 2 - bubbleRect.width / 2,
      }
  }
}

export function Tooltip({
  text,
  position = 'top',
  children,
  className = '',
  as: Tag = 'span',
}: TooltipProps) {
  const triggerRef = useRef<HTMLElement>(null)
  const bubbleRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [bubbleStyle, setBubbleStyle] = useState<CSSProperties>({ top: 0, left: 0 })

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current
    const bubble = bubbleRef.current
    if (!trigger || !bubble) return

    setBubbleStyle(
      getBubblePosition(trigger.getBoundingClientRect(), bubble.getBoundingClientRect(), position),
    )
  }, [position])

  useLayoutEffect(() => {
    if (!visible) return
    updatePosition()
  }, [visible, text, position, updatePosition])

  const show = () => setVisible(true)
  const hide = () => setVisible(false)

  return (
    <>
      <Tag
        ref={triggerRef as never}
        className={['tip', className].filter(Boolean).join(' ')}
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocus={show}
        onBlur={hide}
      >
        {children}
      </Tag>

      {visible &&
        createPortal(
          <div
            ref={bubbleRef}
            className="tip-bubble"
            role="tooltip"
            style={bubbleStyle}
          >
            {text}
          </div>,
          document.body,
        )}
    </>
  )
}
