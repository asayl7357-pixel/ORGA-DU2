
(function(){
const R=React; let current=null;
const original=R.createElement;
const wrappers=new WeakMap();
function wrap(fn){
 if(wrappers.has(fn)) return wrappers.get(fn);
 class W extends R.Component {
  constructor(p){super(p);this.h=[];this.effects=[];}
  render(){let prev=current;current=this;this.i=0;this.pending=[];try{return fn(this.props)}finally{current=prev}}
  componentDidMount(){this.run()}
  componentDidUpdate(){this.run()}
  run(){for(const f of this.pending||[]) f();}
  componentWillUnmount(){for(const h of this.h) if(h&&h.cleanup) h.cleanup();}
 }
 wrappers.set(fn,W);return W;
}
R.createElement=function(type,...args){return original.call(R,typeof type==='function' && !(type.prototype&&type.prototype.isReactComponent)?wrap(type):type,...args)};
R.useState=function(init){const c=current,i=c.i++;if(!c.h[i])c.h[i]={v:typeof init==='function'?init():init};return [c.h[i].v,v=>{let h=c.h[i];h.v=typeof v==='function'?v(h.v):v;c.forceUpdate()}]};
R.useRef=function(v){const c=current,i=c.i++;return c.h[i]||(c.h[i]={current:v})};
R.useEffect=function(fn,deps){const c=current,i=c.i++;let h=c.h[i];if(!h||!deps||deps.some((v,j)=>!Object.is(v,h.deps?.[j]))){if(!h)h=c.h[i]={};h.deps=deps;c.pending.push(()=>{if(h.cleanup)h.cleanup();h.cleanup=fn()})}};
})();
