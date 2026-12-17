import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import texture from '../assets/portrait-tone.png'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const bayer = [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
const bell = (x: number, y: number) => Math.exp(-x*x-y*y)

function renderer(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const ctx = canvas.getContext('2d')!
  const { width: w, height: h } = canvas
  ctx.drawImage(image, 0, 0)
  const source = ctx.getImageData(0,0,w,h).data
  const frame = ctx.createImageData(w,h)
  const pixels = new Uint32Array(frame.data.buffer)
  const depth = new Float32Array(w*h)

  // Face, nose and raised hand move independently of the jacket.
  for (let i=0; i<depth.length; i++) {
    const x = i%w, y = Math.floor(i/w)
    depth[i] = .14 + .68*bell((x-178)/65,(y-110)/85)
      + .24*bell((x-190)/24,(y-138)/30) + .64*bell((x-186)/55,(y-210)/49)
  }

  return (yaw=0, pitch=0) => {
    for (let i=0; i<pixels.length; i++) {
      const x=i%w, y=Math.floor(i/w)
      const u=Math.round(x-yaw*18*depth[i])
      const v=Math.min(h-1,Math.round(y-pitch*11*depth[i]-yaw*(x-w/2)*.025))
      const offset=4*(v*w+u)
      const white=source[offset] > (bayer[(y%4)*4+x%4]+.5)*255/16
      pixels[i]=!source[offset+3] ? 0 : white ? 0xffffffff : 0xff000000
    }
    ctx.putImageData(frame,0,0)
  }
}

export function WorkPortrait() {
  const ref = useRef<HTMLCanvasElement>(null)
  useGSAP(() => {
    const canvas = ref.current!
    const section = canvas.closest('section')!
    const image = new Image()
    const media = gsap.matchMedia()
    image.onload = () => {
      const draw = renderer(canvas,image)
      draw()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const pose = { x:0, y:0, turn:0 }
        const paint = () => draw(pose.x*.58 + pose.turn, pose.y)
        const follow = (key: 'x'|'y') => gsap.quickTo(pose,key,{
          duration:1.05, ease:'power3.out', onUpdate:paint,
        })
        const x = follow('x'), y = follow('y')
        const move = (e: PointerEvent) => {
          if (e.pointerType === 'touch') return
          x(e.clientX/innerWidth*2-1)
          y(e.clientY/innerHeight*2-1)
        }
        const reset = () => { x(0); y(0) }
        gsap.to(pose,{
          turn:-1, ease:'none', onUpdate:paint,
          scrollTrigger:{
            trigger:section, start:'top top', scrub:.65,
            end:() => '+=' + Math.max(innerHeight*.5,section.offsetHeight-innerHeight),
          },
        })
        section.addEventListener('pointermove',move)
        section.addEventListener('pointerleave',reset)
        return () => {
          section.removeEventListener('pointermove',move)
          section.removeEventListener('pointerleave',reset)
          draw()
        }
      })
    }
    image.src = texture
    return () => { image.onload = null; media.revert() }
  }, { scope:ref })

  return <div className="work-portrait">
    <canvas ref={ref} width={320} height={350} role="img" aria-label="Pixel portrait of Tanishq Ray" />
  </div>
}
