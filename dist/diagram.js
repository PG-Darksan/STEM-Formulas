"use strict";
{
  const LOGICAL_WIDTH = 480;
  const LOGICAL_HEIGHT = 220;

  const COLORS = {
    text: "#f3f5fc",
    muted: "#a7afc5",
    dim: "#6c7693",
    green: "#d4f989",
    blue: "#a3baff",
    purple: "#e7aaf5",
    amber: "#ffd27d",
    red: "#ff8e8e",
    teal: "#5eead4",
    rose: "#fda4af",
    orange: "#fdba74",
    sky: "#93c5fd",
    lime: "#bef264",
    cyan: "#67e8f9",
    coral: "#ff9e80",
    transparent: "rgba(0,0,0,0)",
    "green-fill": "rgba(212, 249, 137, 0.22)",
    "blue-fill": "rgba(163, 186, 255, 0.22)",
    "purple-fill": "rgba(231, 170, 245, 0.22)",
    "amber-fill": "rgba(255, 210, 125, 0.22)",
    "red-fill": "rgba(255, 142, 142, 0.22)",
    "teal-fill": "rgba(94, 234, 212, 0.20)",
    "rose-fill": "rgba(253, 164, 175, 0.20)",
    "orange-fill": "rgba(253, 186, 116, 0.20)",
    "sky-fill": "rgba(147, 197, 253, 0.20)",
    "lime-fill": "rgba(190, 242, 100, 0.20)",
    "cyan-fill": "rgba(103, 232, 249, 0.20)",
    "coral-fill": "rgba(255, 158, 128, 0.20)"
  };

  function resolveColor(name, fallback) {
    if (!name) return fallback;
    if (Object.prototype.hasOwnProperty.call(COLORS, name)) return COLORS[name];
    return name;
  }

  function drawArrowHead(ctx, x1, y1, x2, y2, color) {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const len = 10;
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - len * Math.cos(angle - Math.PI / 6), y2 - len * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - len * Math.cos(angle + Math.PI / 6), y2 - len * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function renderDiagram(canvas, diagram) {
    if (!canvas || !diagram || !Array.isArray(diagram.shapes)) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = LOGICAL_WIDTH * dpr;
    canvas.height = LOGICAL_HEIGHT * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    ctx.fillStyle = "#10131e";
    ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    // Subtle grid backdrop for spatial reference
    ctx.strokeStyle = "rgba(255, 255, 255, 0.035)";
    ctx.lineWidth = 1;
    for (let x = 40; x < LOGICAL_WIDTH; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, LOGICAL_HEIGHT);
      ctx.stroke();
    }
    for (let y = 40; y < LOGICAL_HEIGHT; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(LOGICAL_WIDTH, y);
      ctx.stroke();
    }

    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    for (const shape of diagram.shapes) {
      if (!Array.isArray(shape) || shape.length === 0) continue;
      const type = shape[0];

      if (type === "line" || type === "arrow" || type === "dash") {
        const [, x1, y1, x2, y2, colorName] = shape;
        const stroke = resolveColor(colorName, COLORS.text);
        ctx.save();
        ctx.strokeStyle = stroke;
        ctx.lineWidth = type === "dash" ? 1.6 : 2.2;
        if (type === "dash") ctx.setLineDash([6, 5]);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.restore();
        if (type === "arrow") {
          drawArrowHead(ctx, x1, y1, x2, y2, stroke);
        }
      } else if (type === "circle") {
        const [, cx, cy, r, strokeName, fillName] = shape;
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, Math.max(0.5, r), 0, Math.PI * 2);
        if (fillName && fillName !== "transparent") {
          ctx.fillStyle = resolveColor(fillName, "transparent");
          ctx.fill();
        }
        if (strokeName && strokeName !== "transparent") {
          ctx.strokeStyle = resolveColor(strokeName, COLORS.text);
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        ctx.restore();
      } else if (type === "rect") {
        const [, x, y, w, h, strokeName, fillName] = shape;
        ctx.save();
        if (fillName && fillName !== "transparent") {
          ctx.fillStyle = resolveColor(fillName, "transparent");
          ctx.fillRect(x, y, w, h);
        }
        if (strokeName && strokeName !== "transparent") {
          ctx.strokeStyle = resolveColor(strokeName, COLORS.text);
          ctx.lineWidth = 2;
          ctx.strokeRect(x, y, w, h);
        }
        ctx.restore();
      } else if (type === "path") {
        const [, d, strokeName, fillName] = shape;
        ctx.save();
        try {
          const p = new Path2D(d);
          if (fillName && fillName !== "transparent") {
            ctx.fillStyle = resolveColor(fillName, "transparent");
            ctx.fill(p);
          }
          if (strokeName && strokeName !== "transparent") {
            ctx.strokeStyle = resolveColor(strokeName, COLORS.text);
            ctx.lineWidth = 2.2;
            ctx.stroke(p);
          }
        } catch {
          // Ignore malformed path safely
        }
        ctx.restore();
      } else if (type === "text") {
        const [, x, y, label, colorName, size, align] = shape;
        const fontSize = typeof size === "number" ? size : 20;
        ctx.save();
        ctx.fillStyle = resolveColor(colorName, COLORS.text);
        ctx.font = `600 ${fontSize}px "Inter", "Hiragino Kaku Gothic ProN", "Yu Gothic UI", sans-serif`;
        ctx.textAlign = align || "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(label ?? ""), x, y);
        ctx.restore();
      }
    }

    ctx.restore();
  }

  let lazyObserver = null;
  const pendingDraws = new WeakMap();

  function getLazyObserver() {
    if (lazyObserver || typeof IntersectionObserver === "undefined") return lazyObserver;
    lazyObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const canvas = entry.target;
          const diag = pendingDraws.get(canvas);
          if (diag) {
            pendingDraws.delete(canvas);
            renderDiagram(canvas, diag);
          }
          lazyObserver.unobserve(canvas);
        }
      },
      { rootMargin: "320px 0px" }
    );
    return lazyObserver;
  }

  function createDiagramFigure(diagram, className) {
    const figure = document.createElement("figure");
    figure.className = className || "detail-figure";
    const canvas = document.createElement("canvas");
    canvas.width = LOGICAL_WIDTH;
    canvas.height = LOGICAL_HEIGHT;
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", diagram.caption || "模式図");

    const isCardPreview = className === "card-preview-figure";
    const obs = isCardPreview ? getLazyObserver() : null;
    if (obs) {
      pendingDraws.set(canvas, diagram);
      obs.observe(canvas);
    } else {
      renderDiagram(canvas, diagram);
    }

    figure.appendChild(canvas);
    if (diagram.caption) {
      const cap = document.createElement("figcaption");
      cap.textContent = diagram.caption;
      figure.appendChild(cap);
    }
    return figure;
  }

  globalThis.FormulaDiagramRenderer = {
    LOGICAL_WIDTH,
    LOGICAL_HEIGHT,
    COLORS,
    render: renderDiagram,
    createFigure: createDiagramFigure
  };
}
