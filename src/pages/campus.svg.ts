// A small, symmetrical campus engraving. Reuse the masonry and tracery across both wings.
export function GET() {
  const repeat = (n:number, f:(i:number)=>string) => Array.from({length:n},(_,i)=>f(i)).join('')
  const use = (id:string,x:number,y:number,s=1) => '<use href="#'+id+'" transform="translate('+x+' '+y+') scale('+s+')"/>'
  const path = (d:string) => '<path d="'+d+'"/>'
  let seed = 4170
  const rand = () => (seed=seed*16807%2147483647)/2147483647
  const leaves = repeat(65, () => {
    const a = rand()*Math.PI*2, r = Math.sqrt(rand())*32
    const x = Math.round(Math.cos(a)*r), y = Math.round(Math.sin(a)*r)
    return path('M'+x+' '+y+'q-5 -2 -3 -5q-3 -4 2 -5q0 -4 5 -2q4 -3 5 1q5 0 3 5q3 2 -3 5m-2 -4l-3 2m0 -4l-3 2')
  })
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 245" stroke="#335474" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round" fill="none">
    <defs>
      <pattern id="stone" width="13" height="8" patternUnits="userSpaceOnUse">
        <path fill="white" stroke="none" d="M0 0h13v8H0z"/>
        <path opacity=".35" stroke-width=".6" d="M0 0h13M0 4h13M4 0v4m7 0v4"/>
      </pattern>
      <pattern id="shade" width="3" height="4" patternUnits="userSpaceOnUse">
        <path d="M0 4L3 0" stroke-width=".8"/>
      </pattern>
      <g id="tree">
        <path d="M-3 74L0 21l-15 -25L2 17L15 -6L4 22L3 74M0 43L-25 15M1 37L26 9" fill="white"/>
        <g fill="white" stroke-width=".95">${leaves}</g>
        <path d="M0 20L-6 7M4 25l9 -14M-4 41l-13 -11M-6 74H8"/>
      </g>
      <g id="pane">
        <path d="M0 19V4Q0 2 4 0Q8 2 8 4V19Z" fill="url(#shade)"/>
        <path d="M4 0V19M0 8H8M-1 20H9"/>
      </g>
      <g id="bay">
        <path d="M0 0h24v64H0z" fill="url(#stone)"/>
        ${repeat(2,i=>use('pane',3,5+29*i)+use('pane',13,5+29*i))}
        <path d="M0 28H24M-1 0V-4H25V0Z M-1 56H25M-1 59H25"/>
      </g>
      <g id="turret">
        <path fill="url(#stone)" d="M0 0h4v4h4V0h4v10l-2 4v127H2V14l-2 -4Z"/>
        <path d="M1 10H12M1 14H11M4 14V140M2 56H10M2 59H10M2 99H10M2 102H10M7 21V37M7 69V82"/>
      </g>
      <g id="tower">
        <path fill="url(#stone)" d="M0 0h8v5h6V0h7v5h6V0h7v5h6V0h8v135H0Z"/>
        <path d="M0 10H48M0 13H48M0 49H48M0 52H48M0 87H48M0 90H48M0 127H48"/>
        ${repeat(3,i=>use('pane',10,18+38*i,1.5)+use('pane',26,18+38*i,1.5))}
        ${use('turret',-4,-7)}${use('turret',40,-7)}
      </g>
      <g id="wing">
        <path fill="url(#shade)" d="M36 132L53 105H235V132Z"/>
        ${repeat(8,i=>use('bay',40+i*24,132))}
        ${repeat(4,i=>path('M'+(62+i*47)+' 128v-11l6 -8l6 8v11Z'))}
        <path d="M97 194V120l18 -25l18 25v74z" fill="url(#stone)"/>
        <path d="M94 122l21 -30l21 30M115 93V85M98 128H132M98 160H132"/>
        ${repeat(3,i=>use('pane',101+i*10,134)+use('pane',101+i*10,165))}
        ${use('pane',111,107,.95)}
        ${use('tower',203,61)}
      </g>
    </defs>
    <g opacity=".6">
      <path d="M30 87h128m-98 -5h73M97 77q9 -9 20 -7q21 -20 36 0q15 -3 20 6h27M418 82h118m-96 -6q6 -9 16 -7q9 -12 23 0l13 6M155 40h34m209 5h59"/>
      ${repeat(5,i=>path('M'+(345+i*14)+' '+(17+(i*17)%26)+'q5 -1 7 3q2 -5 8 -5'))}
    </g>
    <path d="M245 194V75H335V194Z" fill="url(#stone)"/>
    <path d="M245 80H335M245 86H335M245 128H335M245 131H335M245 140H335"/>
    ${repeat(7,i=>use('pane',257+i*9.7,91,1.1))}
    <path d="M261 195V170Q261 150 290 139Q319 150 319 170V195" fill="white"/>
    <path d="M265 195V170Q265 153 290 143Q315 153 315 170V195" fill="url(#shade)"/>
    <path d="M272 195V175Q272 163 290 154Q308 163 308 175V195" fill="white"/>
    <path d="M290 74V19M290 20q10 6 24 2v12q-14 4 -24 -2" fill="url(#shade)"/>
    ${use('wing',0,0)}<use href="#wing" transform="translate(580 0) scale(-1 1)"/>
    ${repeat(9,i=>path('M'+(228-5*i)+' '+(195+i*4)+'h'+(124+i*10)))}
    ${repeat(2,i=>'<g transform="'+(i?'translate(580 0) scale(-1 1)':'')+'">'+use('tree',160,152,.68)+use('tree',78,135,.93)+use('tree',38,163,.59)+use('tree',186,183,.34)+path('M8 208h201l-57 27M42 213h130M101 221h44M139 241l80 -41')+'</g>')}
    ${repeat(58,()=>path('M'+Math.floor(15+rand()*519)+' '+Math.floor(206+rand()*35)+'h'+Math.floor(4+rand()*24)))}
  </svg>`
  return new Response(svg,{headers:{'Content-Type':'image/svg+xml'}})
}
