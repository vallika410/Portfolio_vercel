"use client"

import Image from "next/image"
import { Maximize2, Minus, Plus, X } from "lucide-react"
import { useLayoutEffect, useRef, useState } from "react"
import type { CSSProperties, KeyboardEvent, MouseEvent } from "react"

type Props = {
  name: string
  src: string
  alt: string
  kind: "screenshot" | "diagram"
  sizes: string
}

const MIN_ZOOM = 1
const MAX_ZOOM = 3
const ZOOM_STEP = 0.25

export default function ProjectPreview({ name, src, alt, kind, sizes }: Props) {
  const trigger = useRef<HTMLAnchorElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const image = useRef<HTMLImageElement>(null)
  const zoomCenter = useRef<{ x: number; y: number } | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [zoom, setZoom] = useState(MIN_ZOOM)
  const titleId = `project-viewer-${name.toLowerCase()}`

  useLayoutEffect(() => {
    const center = zoomCenter.current
    const area = viewport.current
    if (!center || !area || !image.current) return

    const bounds = area.getBoundingClientRect()
    const picture = image.current.getBoundingClientRect()
    area.scrollBy({
      left: picture.left + picture.width * center.x - bounds.left - area.clientWidth / 2,
      top: picture.top + picture.height * center.y - bounds.top - area.clientHeight / 2,
      behavior: "instant",
    })
    zoomCenter.current = null
  }, [zoom])

  function openViewer(event: MouseEvent<HTMLAnchorElement>) {
    const modal = dialog.current
    if (!modal?.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return

    event.preventDefault()
    setZoom(MIN_ZOOM)
    setIsOpen(true)
    modal.showModal()
  }

  function changeZoom(nextZoom: number) {
    const value = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, nextZoom))
    if (value === zoom) return

    const area = viewport.current
    const picture = image.current?.getBoundingClientRect()
    if (area && picture?.width && picture.height) {
      const bounds = area.getBoundingClientRect()
      zoomCenter.current = {
        x: (bounds.left + area.clientWidth / 2 - picture.left) / picture.width,
        y: (bounds.top + area.clientHeight / 2 - picture.top) / picture.height,
      }
    }
    setZoom(value)
  }

  function handleZoomKey(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.ctrlKey || event.metaKey || event.altKey) return

    const shortcuts: Record<string, number> = { "+": zoom + ZOOM_STEP, "=": zoom + ZOOM_STEP, "-": zoom - ZOOM_STEP, "0": MIN_ZOOM }
    if (!Object.hasOwn(shortcuts, event.key)) return

    event.preventDefault()
    changeZoom(shortcuts[event.key])
  }

  return (
    <>
      <a
        ref={trigger}
        className="project-preview"
        href={src}
        aria-label={`View full-size ${kind} of ${name}`}
        aria-haspopup="dialog"
        onClick={openViewer}
      >
        <Image src={src} alt={alt} width={1440} height={900} sizes={sizes} />
        <span><Maximize2 size={15} aria-hidden="true" /> View {kind}</span>
      </a>
      <dialog
        ref={dialog}
        className="project-viewer"
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
        onClose={() => {
          setIsOpen(false)
          zoomCenter.current = null
          trigger.current?.focus({ preventScroll: true })
        }}
        onKeyDown={handleZoomKey}
      >
        <header className="viewer-header">
          <h2 id={titleId} className="viewer-title">{name} {kind}</h2>
          <div className="viewer-controls" role="group" aria-label="Image zoom">
            <button type="button" aria-label="Zoom out" disabled={zoom === MIN_ZOOM} onClick={() => changeZoom(zoom - ZOOM_STEP)}>
              <Minus size={18} aria-hidden="true" />
            </button>
            <output aria-live="polite" aria-label="Zoom level">{zoom === MIN_ZOOM ? "Fit" : `${Math.round(zoom * 100)}%`}</output>
            <button type="button" aria-label="Zoom in" disabled={zoom === MAX_ZOOM} onClick={() => changeZoom(zoom + ZOOM_STEP)}>
              <Plus size={18} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => changeZoom(MIN_ZOOM)}>Fit image</button>
          </div>
          <button className="viewer-close" type="button" aria-label="Close preview" autoFocus onClick={() => dialog.current?.close()}>
            <X size={22} aria-hidden="true" />
          </button>
        </header>
        <div
          ref={viewport}
          className="viewer-viewport"
          role="region"
          aria-label="Image preview"
          tabIndex={0}
          style={{ "--viewer-zoom": zoom } as CSSProperties}
        >
          <div className="viewer-stage">
            {isOpen && <Image ref={image} src={src} alt={alt} width={1440} height={900} unoptimized loading="eager" draggable={false} />}
          </div>
        </div>
      </dialog>
    </>
  )
}
