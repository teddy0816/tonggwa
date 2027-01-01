function mountStandardFigure(host, spec) {
  host.innerHTML = '<figure class="standard-figure"><h3></h3><div class="std-figure-toolbar"></div><div class="std-figure-paper"><canvas width="640" height="280" role="img"></canvas></div><figcaption aria-live="polite"></figcaption></figure>';
  host.querySelector('h3').textContent = spec.title;
  const toolbar = host.querySelector('.std-figure-toolbar');
  const paper = host.querySelector('.std-figure-paper');
  const canvas = host.querySelector('canvas');
  const context = canvas.getContext('2d');
  const caption = host.querySelector('figcaption');
  const ratio = Math.min(devicePixelRatio || 1, 2);
  canvas.width = 640 * ratio;
  canvas.height = 280 * ratio;

  const color = '#202831';
  function shape(o, path, top = 0, bottom = 280) {
    context.save();
    context.beginPath();
    path();
    if (o.fill) {
      if (Array.isArray(o.fill) && o.fill.length > 1) {
        const gradient = context.createLinearGradient(0,top,0,Math.max(top + 1,bottom));
        o.fill.forEach((shade,i) => gradient.addColorStop(i/(o.fill.length - 1),shade));
        context.fillStyle = gradient;
      } else context.fillStyle = Array.isArray(o.fill) ? o.fill[0] : o.fill;
      context.fill();
    }
    if (o.stroke !== false && o.stroke !== null) {
      context.strokeStyle = o.stroke || color;
      context.lineWidth = o.width || 1.8;
      context.setLineDash(o.dash || []);
      context.stroke();
    }
    context.restore();
  }

  const p = {
    t(x,y,text,o={}) {
      context.save();
      context.font = (o.bold ? '700 ' : '500 ') + (o.size || 19) + 'px system-ui, "Noto Sans KR", sans-serif';
      context.fillStyle = o.color || color;
      context.textAlign = o.align || 'left';
      context.textBaseline = 'middle';
      context.fillText(text,x,y);
      context.restore();
    },
    l(x1,y1,x2,y2,o={}) { shape(o,() => { context.moveTo(x1,y1); context.lineTo(x2,y2); }); },
    a(x1,y1,x2,y2,o={}) {
      const length = Math.hypot(x2-x1,y2-y1);
      if (length < 1) return;
      const dx = (x2-x1)/length, dy = (y2-y1)/length;
      const tip = Math.min(10,length*.36);
      shape(o,() => { context.moveTo(x1,y1); context.lineTo(x2,y2); });
      shape({...o,dash:[]},() => {
        context.moveTo(x2-dx*tip+dy*tip*.56,y2-dy*tip-dx*tip*.56);
        context.lineTo(x2,y2);
        context.lineTo(x2-dx*tip-dy*tip*.56,y2-dy*tip+dx*tip*.56);
      });
    },
    r(x,y,w,h,o={}) { shape(o,() => context.rect(x,y,w,h),y,y+h); },
    c(x,y,r,o={}) { shape(o,() => context.arc(x,y,r,0,Math.PI*2),y-r,y+r); },
    oval(x,y,rx,ry,o={}) {
      shape(o,() => context.ellipse(x,y,rx,ry,0,0,Math.PI*2),y-ry,y+ry);
    },
    bezier(points,o={}) {
      if (!points.length) return;
      const ys = points.flatMap(point => point.filter((_,i) => i%2));
      shape(o,() => {
        context.moveTo(...points[0]);
        for (const curve of points.slice(1)) context.bezierCurveTo(...curve);
        if (o.closed) context.closePath();
      },Math.min(...ys),Math.max(...ys));
    },
    panel(x,y,w,h,{fill='#f2f3f5',stroke='#3e474d',label}={}) {
      p.r(x,y,w,h,{fill,stroke,width:1.25});
      if (label) p.t(x+12,y+17,label,{size:17,bold:true});
    },
    poly(points,o={}) {
      if (!points.length) return;
      const ys = points.map(([,y]) => y);
      shape(o,() => {
        context.moveTo(...points[0]);
        for (const pt of points.slice(1)) context.lineTo(...pt);
        if (o.closed) context.closePath();
      },Math.min(...ys),Math.max(...ys));
    }
  };

  const states = spec.states || [spec];
  const buttons = [];
  function display(i) {
    const state = states[i];
    const description = state.caption || spec.caption;
    caption.textContent = description;
    canvas.setAttribute('aria-label', spec.title + (state.label ? ' · ' + state.label : '') + '. ' + description);
    buttons.forEach((b,j) => b.setAttribute('aria-pressed', String(i === j)));
    if (!context) return;
    context.setTransform(ratio,0,0,ratio,0,0);
    context.lineJoin = 'round';
    context.lineCap = 'round';
    context.fillStyle = '#fff';
    context.fillRect(0,0,640,280);
    state.draw(p);
  }
  if (spec.states) states.forEach((state,i) => {
    const b = document.createElement('button');
    b.className = 'btn ghost';
    b.type = 'button';
    b.textContent = state.label;
    b.onclick = () => display(i);
    toolbar.append(b);
    buttons.push(b);
  });
  const zoom = document.createElement('button');
  zoom.type = 'button';
  zoom.className = 'btn ghost std-figure-zoom';
  zoom.textContent = '그림 확대';
  zoom.setAttribute('aria-pressed','false');
  zoom.onclick = () => {
    const enlarged = paper.classList.toggle('zoomed');
    zoom.textContent = enlarged ? '원래 크기' : '그림 확대';
    zoom.setAttribute('aria-pressed',String(enlarged));
    if (!enlarged) paper.scrollLeft = 0;
  };
  toolbar.append(zoom);
  display(0);
}
