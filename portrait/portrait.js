import { gsap } from 'gsap'

const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
const {width:w,height:h} = canvas
const photo = new Image()
photo.src = new URL('./pose.jpeg', import.meta.url).href
await photo.decode()
ctx.imageSmoothingQuality = 'high'
ctx.drawImage(photo,10,-50,300,400)
const source = ctx.getImageData(0,0,w,h).data
const frame = ctx.createImageData(w,h)
const pixels = new Uint32Array(frame.data.buffer)
const tone = new Float32Array(w*h).fill(-1)
const depth = new Float32Array(w*h)
const screen = [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
const bell = (x,y) => Math.exp(-x*x-y*y)

// Coordinates in the original photograph. Keep the hand forward of the jaw.
for(let i=0;i<w*h;i++){
  const x=(i%w-10)*4+2, y=Math.floor(i/w)*4+202
  const r=source[i*4],g=source[i*4+1],b=source[i*4+2]
  const shirt=y>810 && x>480 && x<760 && g>148 && r-b<32
  const z=.14+.68*bell((x-674)/260,(y-642)/339)+.24*bell((x-722)/96,(y-752)/118)+.64*bell((x-706)/218,(y-1040)/195)
  depth[i]=z
  if(!source[i*4+3] || (!shirt && g>148 && r-b<26)) continue
  const skin=r-b>24 || (x>490 && x<845 && y>590 && y<755)
  const light=.38*r+.47*g+.15*b
  tone[i]=shirt?1:skin?Math.max(0,(light-110)/51):0

}

const pose={x:0,y:0,turn:0}
function paint(){
  const yaw=pose.x*.58+pose.turn
  for(let i=0;i<pixels.length;i++){
    const x=i%w,y=Math.floor(i/w)
    const z=depth[i]
    const u=Math.round(x-yaw*18*z)
    const v=Math.min(h-1,Math.round(y-pose.y*11*z-yaw*(x-160)*.025))
    const value=tone[v*w+u]
    pixels[i]=value==null || value<0 ? 0 :
      value>(screen[(y%4)*4+x%4]+.5)/16 ? 0xffffffff : 0xff000000
  }
  ctx.putImageData(frame,0,0)
}
paint()
const media=gsap.matchMedia()
media.add('(prefers-reduced-motion: no-preference)',()=>{
  const follow=key=>gsap.quickTo(pose,key,{duration:1.05,ease:'power3.out',onUpdate:paint})
  const horizontal=follow('x'), vertical=follow('y'), turn=follow('turn')
  function move(e){
    horizontal(e.clientX/innerWidth*2-1)
    vertical(e.clientY/innerHeight*2-1)
  }
  function reset(){horizontal(0);vertical(0)}
  function scroll(){turn(-scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))}
  scroll()
  window.addEventListener('pointermove',move)
  document.addEventListener('pointerleave',reset)
  window.addEventListener('scroll',scroll)
  return ()=>{
    window.removeEventListener('pointermove',move)
    document.removeEventListener('pointerleave',reset)
    window.removeEventListener('scroll',scroll)
    Object.assign(pose,{x:0,y:0,turn:0})
    paint()
  }
})
if(import.meta.hot) import.meta.hot.dispose(()=>media.revert())

