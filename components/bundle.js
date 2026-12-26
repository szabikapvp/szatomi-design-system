/* @ds-bundle: {"format":4,"namespace":"Szatomi","components":[{"name":"Button"},{"name":"Icon"},{"name":"Glyph"},{"name":"AsciiField"},{"name":"Scramble"},{"name":"Input"},{"name":"Prompt"},{"name":"Panel"},{"name":"Tag"},{"name":"ListRow"},{"name":"NavBar"},{"name":"StatusLine"},{"name":"Name"},{"name":"Toggle"},{"name":"Textarea"},{"name":"Select"},{"name":"Checkbox"},{"name":"RadioGroup"},{"name":"Switch"},{"name":"Tabs"},{"name":"Breadcrumbs"},{"name":"Pagination"},{"name":"Menu"},{"name":"Table"},{"name":"KeyValue"},{"name":"Accordion"},{"name":"Modal"},{"name":"Tooltip"},{"name":"ToastRegion"},{"name":"Progress"},{"name":"Spinner"},{"name":"EmptyState"},{"name":"Kbd"},{"name":"CodeBlock"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(" "); }
  function omit(o, keys) { var r = {}; for (var k in o) if (keys.indexOf(k) < 0) r[k] = o[k]; return r; }
  var uid = 0;

  /* A pressed thing loses 4px on its longer side, whatever its size. The styles read --press. */
  if (typeof document !== "undefined") document.addEventListener("pointerdown", function (e) {
    var el = e.target.closest && e.target.closest("button, a, .sz-check-input");
    if (el) el.style.setProperty("--press", (1 - 4 / Math.max(el.offsetWidth, el.offsetHeight, 40)).toFixed(4));
  }, true);

  function Icon(p) {
    var style = p.size ? { fontSize: p.size } : undefined;
    return h("i", { className: cx("sz-icon", "fi-" + p.name, p.on && "fi-on", p.className), style: style,
      role: p.label ? "img" : undefined, "aria-label": p.label, "aria-hidden": p.label ? undefined : "true" });
  }

  /* ---------- Grid touches: scramble, glyphs and ASCII ---------- */
  var SCRAMBLE = "#/+=:*<>%&";
  function reducedMotion() { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }

  /* Text that passes through ASCII symbols: when its button or link is hovered or focused, or when it changes. */
  function Scramble(p) {
    var text = String(p.text), onChange = p.on === "change";
    var ref = React.useRef(null), timer = React.useRef(0), last = React.useRef(text);
    var st = React.useState(null), frame = st[0], setFrame = st[1];
    function stop() { clearInterval(timer.current); timer.current = 0; setFrame(null); }
    function play(from) {
      if (timer.current || reducedMotion() || !ref.current) return;
      var node = ref.current.firstChild, range = document.createRange(), chars = [], pos = 0;
      if (!node || node.nodeType !== 3) return;
      Array.from(text).forEach(function (c, i) {
        range.setStart(node, pos); range.setEnd(node, pos += c.length);
        chars.push({ c: c, w: range.getBoundingClientRect().width, still: c === " " || (from != null && from[i] === c) });
      });
      var tick = 0, end = Math.min(12, 5 + chars.length * 0.5);
      function step() {
        if (++tick > end) return stop();
        setFrame(chars.map(function (x, i) {
          var done = x.still || tick > 3 + (i / chars.length) * (end - 3);
          return { w: x.w, c: done ? x.c : SCRAMBLE.charAt(Math.floor(Math.random() * SCRAMBLE.length)) };
        }));
      }
      timer.current = setInterval(step, 35);
      step();
    }
    React.useEffect(function () { return function () { clearInterval(timer.current); }; }, []);
    React.useLayoutEffect(function () {
      if (last.current === text) return;
      var from = last.current; last.current = text;
      if (timer.current) stop(); else if (onChange) play(from);
    }, [text]);
    React.useEffect(function () {
      if (onChange || !ref.current) return;
      var host = ref.current.closest("a, button") || ref.current;
      function enter() { play(); }
      function focus() { if (host.matches(":focus-visible")) play(); }
      host.addEventListener("pointerenter", enter); host.addEventListener("focus", focus);
      return function () { host.removeEventListener("pointerenter", enter); host.removeEventListener("focus", focus); };
    }, [text, onChange]);
    return h("span", { ref: ref, className: cx("sz-scr", p.className) }, frame
      ? [h("span", { key: "t", className: "sz-sr" }, text), h("span", { key: "f", "aria-hidden": "true" }, frame.map(function (x, i) {
          return h("span", { key: i, className: "sz-scr-c", style: { width: x.w } }, x.c);
        }))]
      : text);
  }
  /* Only for a button that stands on its own. Labels in a list (menus, tabs, links, options) keep still. */
  function label(x) { return typeof x === "string" || typeof x === "number" ? h(Scramble, { key: "l", text: x }) : x; }

  /* Draws a filled icon on a canvas and returns an SVG path of square dots. */
  function dotPath(name, n, gap) {
    var probe = document.createElement("i");
    probe.className = "fi-" + name;
    document.body.appendChild(probe);
    var char = getComputedStyle(probe, "::before").content.replace(/["']/g, "");
    probe.remove();
    if (!char || char === "none") return Promise.resolve("");
    return document.fonts.load("24px 'Fluent Filled'", char).then(function () {
      var s = 8, px = n * s, canvas = document.createElement("canvas");
      canvas.width = canvas.height = px;
      var ctx = canvas.getContext("2d", { willReadFrequently: true });
      ctx.font = px + "px 'Fluent Filled'";
      var m = ctx.measureText(char);
      ctx.fillText(char, (px - m.width) / 2, (px + m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2);
      var data = ctx.getImageData(0, 0, px, px).data, d = "", w = 1 - gap;
      for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
        var ink = 0;
        for (var j = 0; j < s; j++) for (var i = 0; i < s; i++) ink += data[((y * s + j) * px + x * s + i) * 4 + 3];
        if (ink > s * s * 127) d += "M" + (x + gap / 2) + " " + (y + gap / 2) + "h" + w + "v" + w + "h-" + w + "z";
      }
      return d;
    });
  }
  function Glyph(p) {
    var st = React.useState(""), d = st[0], set = st[1], size = p.size || 112;
    React.useEffect(function () {
      var live = true;
      dotPath(p.name, 18, 0.25).then(function (path) { if (live) set(path); });
      return function () { live = false; };
    }, [p.name]);
    return h("svg", { className: cx("sz-glyph", p.className), width: size, height: size, viewBox: "0 0 18 18", fill: "currentColor",
      role: p.label ? "img" : undefined, "aria-label": p.label, "aria-hidden": p.label ? undefined : "true" }, h("path", { d: d }));
  }

  /* A quiet landscape of characters. `clear` leaves an empty ellipse in the middle for content. */
  function asciiField(cols, rows, clear) {
    var out = "";
    for (var y = 0; y < rows; y++) {
      for (var x = 0; x < cols; x++) {
        var dx = (x + 0.5) / cols * 2 - 1, dy = (y + 0.5) / rows * 2 - 1;
        var v = Math.sin(x * 0.21 + y * 0.35) + Math.cos(y * 0.62 - x * 0.13);
        out += clear && dx * dx + dy * dy < clear * clear ? " " : v > 1.1 ? "+" : v > 0.5 ? ":" : v > -0.1 ? "." : " ";
      }
      out += "\n";
    }
    return out;
  }
  function AsciiField(p) {
    var ref = React.useRef(null), st = React.useState(""), text = st[0], set = st[1];
    React.useEffect(function () {
      function draw() { if (ref.current) set(asciiField(Math.ceil(ref.current.clientWidth / 12), Math.ceil(ref.current.clientHeight / 18), p.clear)); }
      var watch = new ResizeObserver(draw);
      watch.observe(ref.current); draw();
      return function () { watch.disconnect(); };
    }, [p.clear]);
    return h("div", { ref: ref, className: cx("sz-ascii", p.className), "aria-hidden": "true" }, text);
  }

  function Button(p) {
    var variant = p.variant || "secondary", size = p.size || "md";
    var iconOnly = p.icon && (p.children == null || p.children === false);
    var rest = omit(p, ["variant", "size", "kbd", "className", "children", "href", "icon", "iconEnd"]);
    if (iconOnly && !rest["aria-label"] && p.title) rest["aria-label"] = p.title;
    var cls = cx("sz-btn", "sz-btn-" + variant, size !== "md" && "sz-btn-" + size, iconOnly && "sz-btn-icon",
      !iconOnly && p.icon && "sz-btn-lead", !iconOnly && p.iconEnd && !p.kbd && "sz-btn-trail", p.kbd && "sz-btn-key", p.className);
    var kids = [p.icon ? h(Icon, { key: "i", name: p.icon }) : null, label(p.children),
      p.iconEnd ? h(Icon, { key: "ie", name: p.iconEnd }) : null,
      p.kbd ? h("span", { key: "k", className: "sz-kbd" }, p.kbd) : null];
    if (p.href) return h("a", Object.assign({ href: p.href, className: cls }, rest), kids);
    return h("button", Object.assign({ type: "button", className: cls }, rest), kids);
  }

  function Input(p) {
    var idRef = React.useRef(null);
    if (!idRef.current) idRef.current = p.id || "sz-in-" + (++uid);
    var id = idRef.current;
    var rest = omit(p, ["label", "hint", "error", "prefix", "className", "id"]);
    var msg = p.error || p.hint;
    return h("div", { className: cx("sz-field", p.error && "sz-field-error", p.disabled && "sz-field-disabled", p.className) },
      p.label ? h("label", { className: "sz-field-label", htmlFor: id }, p.label) : null,
      h("div", { className: "sz-input-wrap" },
        p.prefix ? h("span", { className: "sz-input-prefix", "aria-hidden": "true" }, p.prefix) : null,
        h("input", Object.assign({ id: id, className: "sz-input", "aria-invalid": p.error ? "true" : undefined, "aria-describedby": msg ? id + "-msg" : undefined, spellCheck: false }, rest))),
      msg ? h("div", { id: id + "-msg", className: "sz-field-hint" }, p.error || p.hint) : null);
  }

  function Prompt(p) {
    var hints = p.hints || [];
    var st = React.useState(p.defaultValue || ""), value = st[0], setValue = st[1];
    var sel = React.useState(-1), active = sel[0], setActive = sel[1];
    var shown = hints.filter(function (x) { return !value || x.cmd.toLowerCase().indexOf(value.toLowerCase()) === 0; });
    function submit(v) { if (p.onSubmit) p.onSubmit(v); setValue(""); setActive(-1); }
    function onKey(e) {
      if (e.key === "ArrowDown" && shown.length) { e.preventDefault(); setActive((active + 1) % shown.length); }
      else if (e.key === "ArrowUp" && shown.length) { e.preventDefault(); setActive(active <= 0 ? shown.length - 1 : active - 1); }
      else if (e.key === "Tab" && active >= 0 && shown[active]) { e.preventDefault(); setValue(shown[active].cmd + " "); setActive(-1); }
      else if (e.key === "Enter") { e.preventDefault(); submit(active >= 0 && shown[active] ? shown[active].cmd : value); }
      else if (e.key === "Escape") { setActive(-1); }
    }
    return h("div", { className: cx("sz-prompt", hints.length > 0 && "sz-prompt-list", p.className) },
      h("div", { className: "sz-prompt-line" },
        h("span", { className: "sz-prompt-sigil", "aria-hidden": "true" }, (p.sigil || "szatomi") + " ›"),
        h("input", { className: "sz-prompt-input", value: value, placeholder: p.placeholder || "type a command", autoFocus: p.autoFocus,
          "aria-label": p.label || "Command", spellCheck: false, autoComplete: "off", autoCapitalize: "off",
          onChange: function (e) { setValue(e.target.value); setActive(-1); }, onKeyDown: onKey })),
      shown.length ? h("ul", { className: "sz-prompt-hints", role: "listbox" }, shown.map(function (x, i) {
        return h("li", { key: x.cmd, role: "option", className: "sz-prompt-hint", "aria-selected": i === active ? "true" : "false",
          onMouseEnter: function () { setActive(i); }, onClick: function () { submit(x.cmd); } },
          h("span", { className: "sz-prompt-hint-cmd" }, x.cmd),
          x.desc ? h("span", { className: "sz-prompt-hint-desc" }, x.desc) : null);
      })) : null);
  }

  function Panel(p) {
    return h("section", { className: cx("sz-panel", p.flush && "sz-panel-flush", p.className) },
      (p.title || p.actions) ? h("header", { className: "sz-panel-head" },
        p.title ? h("h2", { className: "sz-panel-title" }, p.title) : h("span"),
        p.actions ? h("div", { className: "sz-row" }, p.actions) : null) : null,
      h("div", { className: "sz-panel-body" }, p.children));
  }

  var TAG_GLYPH = { accent: "dot", warn: "dot", ok: "dot" };
  function Tag(p) {
    var tone = p.tone || "neutral";
    return h("span", { className: cx("sz-tag", tone !== "neutral" && "sz-tag-" + tone, p.className) },
      p.dot || TAG_GLYPH[tone] ? h("span", { className: "sz-dot", "aria-hidden": "true" }) : null, p.children);
  }

  function ListRow(p) {
    var tag = p.href ? "a" : "button";
    var lead = p.icon ? h(Icon, { name: p.icon }) : (p.index != null ? String(p.index) : "");
    return h("li", null, h(tag, { className: cx("sz-lrow", p.danger && "sz-lrow-danger", p.className), href: p.href, type: p.href ? undefined : "button",
        onClick: p.onClick, "aria-current": p.selected ? "true" : undefined },
      h("span", { className: "sz-lrow-lead", "aria-hidden": "true" }, lead),
      h("span", { className: "sz-lrow-main" },
        h("span", { className: "sz-lrow-title" }, p.title),
        p.meta ? h("span", { className: "sz-lrow-meta" }, p.meta) : null),
      p.trailing ? h("span", { className: "sz-lrow-trail" }, p.trailing) : null));
  }
  function List(p) { return h("ul", { className: cx("sz-list", p.className) }, p.children); }

  function NavBar(p) {
    return h("nav", { className: cx("sz-nav", p.className), "aria-label": "Main" },
      h("a", { className: "sz-nav-brand", href: p.homeHref || "/" },
        p.logoSrc ? h("img", { className: "sz-logo", src: p.logoSrc, alt: "szatomi" }) : h("span", { className: "h3" }, "szatomi"),
        p.tool ? h("span", { className: "sz-nav-tool" }, p.tool) : null),
      h("div", { className: "sz-nav-links" }, (p.links || []).map(function (l) {
        return h("a", { key: l.label, className: "sz-nav-link", href: l.href || "#", "aria-current": l.active ? "page" : undefined }, l.label);
      })),
      p.actions ? h("div", { className: "sz-nav-actions" }, p.actions) : null);
  }

  function StatusLine(p) {
    var tone = p.tone || "info";
    return h("div", { className: cx("sz-status", "sz-status-" + tone, p.className), role: tone === "error" ? "alert" : "status" },
      h("span", { className: "sz-status-msg" }, p.children),
      p.action || null,
      p.onDismiss ? h("button", { type: "button", className: "sz-status-x", "aria-label": "Dismiss", title: "Dismiss (esc)", onClick: p.onDismiss }, h(Icon, { name: "dismiss" })) : null);
  }

  function Name(p) {
    return h("span", { className: cx("sz-name", p.className) }, p.children);
  }

  function Toggle(p) {
    var opts = (p.options || []).map(function (o) { return typeof o === "string" ? { value: o, label: o } : o; });
    var st = React.useState(p.defaultValue !== undefined ? p.defaultValue : (opts[0] && opts[0].value)), inner = st[0], setInner = st[1];
    var value = p.value !== undefined ? p.value : inner;
    var refs = React.useRef([]);
    function pick(i) {
      var o = opts[i]; if (!o || o.disabled || p.disabled) return;
      if (p.value === undefined) setInner(o.value);
      if (p.onChange) p.onChange(o.value);
      if (refs.current[i]) refs.current[i].focus();
    }
    function onKey(e) {
      var d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      var cur = opts.findIndex(function (o) { return o.value === value; }), i = cur;
      for (var n = 0; n < opts.length; n++) { i = (i + d + opts.length) % opts.length; if (!opts[i].disabled) break; }
      pick(i);
    }
    var sel = opts.findIndex(function (o) { return o.value === value; });
    return h("div", { className: cx("sz-toggle", p.size === "sm" && "sz-toggle-sm", p.block && "sz-toggle-block", p.className), role: "radiogroup",
        "aria-label": p.label, "aria-disabled": p.disabled ? "true" : undefined, onKeyDown: onKey },
      opts.map(function (o, i) {
        var on = i === sel;
        return h("button", { key: o.value, type: "button", role: "radio", "aria-checked": on ? "true" : "false", disabled: o.disabled || p.disabled,
          tabIndex: on || (sel < 0 && i === 0) ? 0 : -1, ref: function (el) { refs.current[i] = el; },
          className: "sz-toggle-opt", onClick: function () { pick(i); } },
          o.icon ? h(Icon, { name: o.icon }) : null, o.label);
      }));
  }

  /* ---------- shared helpers for the extended set ---------- */
  function useSzId(given) { var r = React.useRef(null); if (!r.current) r.current = given || "sz-" + (++uid); return r.current; }
  function useControlled(value, def, onChange) {
    var st = React.useState(def), inner = st[0], set = st[1];
    var cur = value !== undefined ? value : inner;
    return [cur, function (v) { if (value === undefined) set(v); if (onChange) onChange(v); }];
  }
  function normOpts(list) { return (list || []).map(function (o) { return typeof o === "string" ? { value: o, label: o } : o; }); }
  function fieldShell(p, id, control) {
    var msg = p.error || p.hint;
    return h("div", { className: cx("sz-field", p.error && "sz-field-error", p.disabled && "sz-field-disabled", p.className) },
      p.label ? h("label", { className: "sz-field-label", htmlFor: id }, p.label) : null,
      control(msg ? id + "-msg" : undefined),
      msg ? h("div", { id: id + "-msg", className: "sz-field-hint" }, msg) : null);
  }
  var FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

  /* ---------- Forms ---------- */
  function Textarea(p) {
    var id = useSzId(p.id);
    var rest = omit(p, ["label", "hint", "error", "className", "id", "rows"]);
    return fieldShell(p, id, function (desc) {
      return h("div", { className: "sz-input-wrap sz-textarea-wrap" },
        h("textarea", Object.assign({ id: id, rows: p.rows || 4, className: "sz-input sz-textarea", "aria-invalid": p.error ? "true" : undefined, "aria-describedby": desc, spellCheck: false }, rest)));
    });
  }

  function Select(p) {
    var id = useSzId(p.id);
    var opts = normOpts(p.options);
    var rest = omit(p, ["label", "hint", "error", "className", "id", "options", "placeholder"]);
    var startEmpty = p.placeholder && p.value === undefined && p.defaultValue === undefined;
    if (startEmpty) rest.defaultValue = "";
    var st = React.useState(startEmpty), empty = p.value !== undefined ? p.value === "" : st[0], setEmpty = st[1];
    rest.onChange = function (e) { setEmpty(e.target.value === ""); if (p.onChange) p.onChange(e); };
    return fieldShell(p, id, function (desc) {
      return h("div", { className: "sz-input-wrap sz-select-wrap" },
        h("select", Object.assign({ id: id, className: cx("sz-select", empty && "sz-select-empty"), "aria-invalid": p.error ? "true" : undefined, "aria-describedby": desc }, rest),
          p.placeholder ? h("option", { value: "", disabled: true }, p.placeholder) : null,
          opts.map(function (o) { return h("option", { key: o.value, value: o.value, disabled: o.disabled }, o.label); })),
        h(Icon, { name: "chevron-down", className: "sz-select-chev" }));
    });
  }

  function choiceText(id, label, hint) {
    if (!label && !hint) return null;
    return h("span", { className: "sz-check-text" },
      label ? h("label", { htmlFor: id, id: id + "-l", className: "sz-check-label" }, label) : null,
      hint ? h("span", { id: id + "-hint", className: "sz-check-hint" }, hint) : null);
  }

  function Checkbox(p) {
    var id = useSzId(p.id), ref = React.useRef(null);
    React.useEffect(function () { if (ref.current) ref.current.indeterminate = !!p.indeterminate; });
    var rest = omit(p, ["label", "hint", "className", "id", "indeterminate"]);
    return h("div", { className: cx("sz-check", p.disabled && "sz-check-disabled", p.className) },
      h("span", { className: "sz-check-box" },
        h("input", Object.assign({ ref: ref, id: id, type: "checkbox", className: "sz-check-input", "aria-describedby": p.hint ? id + "-hint" : undefined }, rest)),
        h(Icon, { name: p.indeterminate ? "subtract" : "checkmark", className: "sz-check-mark" })),
      choiceText(id, p.label, p.hint));
  }

  function RadioGroup(p) {
    var name = useSzId(p.name);
    var opts = normOpts(p.options);
    var c = useControlled(p.value, p.defaultValue !== undefined ? p.defaultValue : null, p.onChange), value = c[0], set = c[1];
    return h("div", { role: "radiogroup", "aria-labelledby": p.label ? name + "-gl" : undefined, "aria-label": p.label ? undefined : p["aria-label"],
        className: cx("sz-radios", p.inline && "sz-radios-inline", p.className) },
      p.label ? h("div", { id: name + "-gl", className: "sz-field-label" }, p.label) : null,
      h("div", { className: "sz-radios-list" }, opts.map(function (o) {
        var id = name + "-" + o.value, dis = o.disabled || p.disabled;
        return h("div", { key: o.value, className: cx("sz-check", dis && "sz-check-disabled") },
          h("span", { className: "sz-check-box" },
            h("input", { type: "radio", id: id, name: name, value: o.value, className: "sz-check-input sz-radio-input", checked: value === o.value, disabled: dis,
              "aria-describedby": o.hint ? id + "-hint" : undefined, onChange: function () { set(o.value); } }),
            h("span", { className: "sz-radio-dot", "aria-hidden": "true" })),
          choiceText(id, o.label, o.hint));
      })));
  }

  function Switch(p) {
    var id = useSzId(p.id);
    var c = useControlled(p.checked, !!p.defaultChecked, p.onChange), on = c[0], set = c[1];
    return h("div", { className: cx("sz-check", "sz-switch-row", p.disabled && "sz-check-disabled", p.className) },
      h("button", { type: "button", role: "switch", id: id, "aria-checked": on ? "true" : "false", disabled: p.disabled, className: "sz-switch",
        "aria-label": p.label ? undefined : p["aria-label"], "aria-describedby": p.hint ? id + "-hint" : undefined, onClick: function () { set(!on); } },
        h("span", { className: "sz-switch-knob" })),
      choiceText(id, p.label, p.hint));
  }

  /* ---------- Navigation ---------- */
  function Tabs(p) {
    var base = useSzId(p.id);
    var tabs = p.tabs || [];
    var c = useControlled(p.value, p.defaultValue !== undefined ? p.defaultValue : (tabs[0] && tabs[0].value), p.onChange), value = c[0], set = c[1];
    var refs = React.useRef([]);
    var idx = tabs.findIndex(function (t) { return t.value === value; });
    function go(i) { var t = tabs[i]; if (!t || t.disabled) return; set(t.value); if (refs.current[i]) refs.current[i].focus(); }
    function onKey(e) {
      var n = tabs.length, i = idx, d = 0;
      if (e.key === "ArrowRight") d = 1; else if (e.key === "ArrowLeft") d = -1;
      else if (e.key === "Home") { e.preventDefault(); i = -1; d = 1; } else if (e.key === "End") { e.preventDefault(); i = n; d = -1; } else return;
      e.preventDefault();
      for (var k = 0; k < n; k++) { i = (i + d + n) % n; if (!tabs[i].disabled) break; }
      go(i);
    }
    var cur = tabs[idx];
    return h("div", { className: cx("sz-tabs", p.className) },
      h("div", { role: "tablist", "aria-label": p.label, className: "sz-tablist", onKeyDown: onKey }, tabs.map(function (t, i) {
        var on = i === idx;
        return h("button", { key: t.value, type: "button", role: "tab", id: base + "-t-" + t.value, "aria-selected": on ? "true" : "false", "aria-controls": base + "-p-" + t.value,
            tabIndex: on ? 0 : -1, disabled: t.disabled, className: "sz-tab", ref: function (el) { refs.current[i] = el; }, onClick: function () { go(i); } },
          t.icon ? h(Icon, { name: t.icon }) : null, t.label,
          t.count != null ? h("span", { className: "sz-tab-count" }, t.count) : null);
      })),
      cur && cur.content !== undefined ? h("div", { role: "tabpanel", id: base + "-p-" + cur.value, "aria-labelledby": base + "-t-" + cur.value, tabIndex: 0, className: "sz-tabpanel" }, cur.content) : null);
  }

  function Breadcrumbs(p) {
    var items = p.items || [];
    return h("nav", { "aria-label": p.label || "Breadcrumb", className: cx("sz-crumbs-nav", p.className) },
      h("ol", { className: "sz-crumbs" }, items.map(function (it, i) {
        var last = i === items.length - 1;
        return h("li", { key: i, className: "sz-crumb" },
          last ? h("span", { className: "sz-crumb-current", "aria-current": "page" }, it.label)
               : h(it.href ? "a" : "button", { className: "sz-crumb-link", href: it.href, type: it.href ? undefined : "button", onClick: it.onClick }, it.label),
          last ? null : h("span", { className: "sz-crumb-sep", "aria-hidden": "true" }, "/"));
      })));
  }

  function pageList(page, count, sib) {
    var out = [1], start = Math.max(2, page - sib), end = Math.min(count - 1, page + sib), i;
    if (start === 3) out.push(2); else if (start > 3) out.push("gap-a");
    for (i = start; i <= end; i++) out.push(i);
    if (end === count - 2) out.push(count - 1); else if (end < count - 2) out.push("gap-b");
    if (count > 1) out.push(count);
    return out;
  }
  function Pagination(p) {
    var count = Math.max(1, p.pageCount || 1);
    var c = useControlled(p.page, p.defaultPage || 1, p.onChange), page = c[0], set = c[1];
    function go(n) { if (n >= 1 && n <= count && n !== page) set(n); }
    return h("nav", { "aria-label": p.label || "Pagination", className: cx("sz-pages", p.className) },
      h(Button, { variant: "ghost", size: "sm", icon: "chevron-left", "aria-label": "Previous page", title: "Previous page", disabled: page <= 1, onClick: function () { go(page - 1); } }),
      pageList(page, count, p.siblings != null ? p.siblings : 1).map(function (x) {
        if (typeof x === "string") return h("span", { key: x, className: "sz-pages-gap", "aria-hidden": "true" }, "…");
        return h("button", { key: x, type: "button", className: "sz-pg", "aria-current": x === page ? "page" : undefined, "aria-label": "Page " + x, onClick: function () { go(x); } }, x);
      }),
      h("span", { className: "sz-pages-count" }, page + " / " + count),
      h(Button, { variant: "ghost", size: "sm", icon: "chevron-right", "aria-label": "Next page", title: "Next page", disabled: page >= count, onClick: function () { go(page + 1); } }));
  }

  function Menu(p) {
    var st = React.useState(!!p.defaultOpen), open = st[0], setOpen = st[1];
    var wrap = React.useRef(null), list = React.useRef(null), wantFocus = React.useRef(false);
    var items = p.items || [];
    function trigger() { return wrap.current && wrap.current.querySelector(".sz-menu-trigger"); }
    function close(refocus) { setOpen(false); if (refocus && trigger()) trigger().focus(); }
    function itemsEls() { return list.current ? Array.prototype.slice.call(list.current.querySelectorAll('.sz-menu-item:not([disabled])')) : []; }
    React.useEffect(function () {
      if (!open) return;
      function out(e) { if (wrap.current && !wrap.current.contains(e.target)) setOpen(false); }
      document.addEventListener("mousedown", out);
      if (wantFocus.current) { wantFocus.current = false; var els = itemsEls(); if (els[0]) els[0].focus(); }
      return function () { document.removeEventListener("mousedown", out); };
    }, [open]);
    function onKey(e) {
      var els = itemsEls(), i = els.indexOf(document.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); (els[(i + 1) % els.length] || els[0]).focus(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); (els[i <= 0 ? els.length - 1 : i - 1]).focus(); }
      else if (e.key === "Home") { e.preventDefault(); els[0].focus(); }
      else if (e.key === "End") { e.preventDefault(); els[els.length - 1].focus(); }
      else if (e.key === "Escape") { e.preventDefault(); close(true); }
      else if (e.key === "Tab") { setOpen(false); }
    }
    var iconOnly = !p.label;
    return h("div", { className: cx("sz-menu-wrap", p.className), ref: wrap },
      h(Button, { className: "sz-menu-trigger", variant: p.variant || (iconOnly ? "ghost" : "secondary"), size: p.size, icon: p.icon || (iconOnly ? "more-vertical" : undefined),
        iconEnd: iconOnly ? undefined : "chevron-down", "aria-haspopup": "menu", "aria-expanded": open ? "true" : "false",
        "aria-label": iconOnly ? (p["aria-label"] || "More") : undefined, title: iconOnly ? (p["aria-label"] || "More") : undefined,
        onClick: function () { wantFocus.current = !open; setOpen(!open); },
        onKeyDown: function (e) { if (e.key === "ArrowDown" && !open) { e.preventDefault(); wantFocus.current = true; setOpen(true); } } }, p.label),
      open ? h("div", { role: "menu", ref: list, className: cx("sz-menu", p.align === "end" && "sz-menu-end"), onKeyDown: onKey }, items.map(function (it, i) {
        if (it.separator) return h("div", { key: "s" + i, role: "separator", className: "sz-menu-sep" });
        return h("button", { key: it.label, type: "button", role: "menuitem", tabIndex: -1, disabled: it.disabled, className: cx("sz-menu-item", it.danger && "sz-menu-danger"),
            onClick: function () { close(true); if (it.onSelect) it.onSelect(); } },
          it.icon ? h(Icon, { name: it.icon }) : null,
          h("span", { className: "sz-menu-label" }, it.label),
          it.kbd ? h("span", { className: "sz-kbd" }, it.kbd) : null);
      })) : null);
  }

  /* ---------- Data ---------- */
  function cmp(a, b) {
    if (typeof a === "number" && typeof b === "number") return a - b;
    return String(a == null ? "" : a).localeCompare(String(b == null ? "" : b), undefined, { numeric: true });
  }
  function Table(p) {
    var cols = p.columns || [];
    var c = useControlled(p.sort, p.defaultSort || null, p.onSort), sort = c[0], setSort = c[1];
    var rows = (p.rows || []).slice();
    if (sort && !p.onSort) {
      var col = cols.filter(function (x) { return x.key === sort.key; })[0];
      var val = function (r) { return col && col.sortValue ? col.sortValue(r) : r[sort.key]; };
      rows.sort(function (a, b) { var r = cmp(val(a), val(b)); return sort.dir === "desc" ? -r : r; });
    }
    function toggle(key) { setSort(sort && sort.key === key ? { key: key, dir: sort.dir === "asc" ? "desc" : "asc" } : { key: key, dir: "asc" }); }
    var primary = cols.findIndex(function (x) { return x.primary; });
    if (primary < 0 && p.onRowClick) primary = 0;
    var rk = p.rowKey || "id";
    return h("div", { className: cx("sz-table-wrap", p.className) },
      h("table", { className: cx("sz-table", p.dense && "sz-table-dense") },
        p.caption ? h("caption", { className: "sz-table-caption" }, p.caption) : null,
        h("thead", null, h("tr", null, cols.map(function (col) {
          var s = sort && sort.key === col.key ? sort.dir : null;
          return h("th", { key: col.key, scope: "col", style: { width: col.width, textAlign: col.align || "left" },
              "aria-sort": s ? (s === "asc" ? "ascending" : "descending") : (col.sortable ? "none" : undefined) },
            col.sortable ? h("button", { type: "button", className: "sz-th-sort", onClick: function () { toggle(col.key); } },
              col.label, h(Icon, { name: s === "asc" ? "chevron-up" : s === "desc" ? "chevron-down" : "chevron-up-down" })) : col.label);
        }))),
        h("tbody", null, rows.length ? rows.map(function (r, i) {
          var k = r[rk] != null ? r[rk] : i;
          var click = p.onRowClick ? function () { p.onRowClick(r); } : undefined;
          return h("tr", { key: k, className: cx(click && "sz-tr-click"), "aria-selected": p.selectedKey !== undefined ? (p.selectedKey === k ? "true" : "false") : undefined,
              tabIndex: click ? 0 : undefined, onClick: click, onKeyDown: click ? function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); click(); } } : undefined },
            cols.map(function (col, j) {
              return h("td", { key: col.key, className: cx(col.mono && "sz-td-mono", j === primary && "sz-td-primary"), style: { textAlign: col.align || "left" } },
                col.render ? col.render(r[col.key], r) : r[col.key]);
            }));
        }) : h("tr", null, h("td", { colSpan: cols.length, className: "sz-td-empty" }, p.empty || "Nothing to show.")))));
  }

  function KeyValue(p) {
    return h("dl", { className: cx("sz-kv", p.className) }, (p.items || []).map(function (it, i) {
      return h(React.Fragment, { key: i },
        h("dt", { className: "sz-kv-k" }, it.label),
        h("dd", { className: cx("sz-kv-v", it.mono && "sz-kv-mono") }, it.value));
    }));
  }

  function Accordion(p) {
    var base = useSzId(p.id);
    var items = p.items || [];
    var init = p.defaultOpen == null ? [] : [].concat(p.defaultOpen);
    var st = React.useState(init), open = st[0], setOpen = st[1];
    function toggle(v) {
      var on = open.indexOf(v) >= 0;
      setOpen(on ? open.filter(function (x) { return x !== v; }) : (p.multiple ? open.concat([v]) : [v]));
    }
    return h("div", { className: cx("sz-acc", p.className) }, items.map(function (it) {
      var on = open.indexOf(it.value) >= 0, id = base + "-" + it.value;
      return h("div", { key: it.value, className: cx("sz-acc-item", on && "sz-acc-open") },
        h("h3", { className: "sz-acc-h" },
          h("button", { type: "button", id: id + "-b", className: "sz-acc-btn", "aria-expanded": on ? "true" : "false", "aria-controls": id + "-p", onClick: function () { toggle(it.value); } },
            h(Icon, { name: on ? "chevron-down" : "chevron-right", className: "sz-acc-chev" }),
            h("span", { className: "sz-acc-title" }, it.title),
            it.meta ? h("span", { className: "sz-acc-meta" }, it.meta) : null)),
        h("div", { id: id + "-p", role: "region", "aria-labelledby": id + "-b", className: "sz-acc-panel", hidden: !on }, it.content));
    }));
  }

  /* ---------- Overlays ---------- */
  function Modal(p) {
    var id = useSzId(p.id), box = React.useRef(null);
    React.useEffect(function () {
      if (!p.open) return;
      var prev = document.activeElement, body = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      var els = box.current ? box.current.querySelectorAll(FOCUSABLE) : [];
      var first = Array.prototype.filter.call(els, function (el) { return !el.classList.contains("sz-modal-x"); })[0] || els[0] || box.current;
      if (first) first.focus();
      function onKey(e) {
        if (e.key === "Escape" && p.onClose && p.dismissable !== false) { e.preventDefault(); p.onClose(); }
        if (e.key === "Tab" && box.current) {
          var f = box.current.querySelectorAll(FOCUSABLE); if (!f.length) return;
          var a = f[0], z = f[f.length - 1];
          if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
          else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
        }
      }
      document.addEventListener("keydown", onKey);
      return function () { document.removeEventListener("keydown", onKey); document.body.style.overflow = body; if (prev && prev.focus) prev.focus(); };
    }, [p.open]);
    if (!p.open) return null;
    var dialog = h("div", { className: "sz-scrim", onMouseDown: function (e) { if (e.target === e.currentTarget && p.onClose && p.dismissable !== false) { e.preventDefault(); p.onClose(); } } },
      h("div", { role: p.alert ? "alertdialog" : "dialog", "aria-modal": "true", "aria-labelledby": id + "-t", "aria-describedby": id + "-d", tabIndex: -1, ref: box,
          className: cx("sz-modal", "sz-modal-" + (p.size || "md"), p.className) },
        h("div", { className: "sz-modal-head" },
          h("h2", { id: id + "-t", className: "sz-modal-title" }, p.title),
          p.onClose && p.dismissable !== false ? h(Button, { className: "sz-modal-x", variant: "ghost", size: "sm", icon: "dismiss", "aria-label": "Close", title: "Close (esc)", onClick: p.onClose }) : null),
        h("div", { id: id + "-d", className: "sz-modal-body" }, p.children),
        p.actions ? h("div", { className: "sz-modal-actions" }, p.actions) : null));
    return window.ReactDOM && window.ReactDOM.createPortal ? window.ReactDOM.createPortal(dialog, document.body) : dialog;
  }

  /* A tooltip waits half a second, and not at all if another one was just open or the keyboard is on it. */
  var tipClosed = 0;
  function Tooltip(p) {
    var id = useSzId(p.id);
    var st = React.useState(false), show = st[0], set = st[1];
    var visible = p.open !== undefined ? p.open : !!show;
    function enter() { set(Date.now() - tipClosed < 300 ? "0ms" : "500ms"); }
    function leave() { if (show) tipClosed = Date.now(); set(false); }
    var child = React.Children.only(p.children);
    return h("span", { className: "sz-tip-wrap", onMouseEnter: enter, onMouseLeave: leave,
        onFocus: function () { set("0ms"); }, onBlur: function () { set(false); }, onKeyDown: function (e) { if (e.key === "Escape") set(false); } },
      React.cloneElement(child, { "aria-describedby": id }),
      h("span", { role: "tooltip", id: id, hidden: !visible, style: { "--tip-wait": show || "0ms" }, className: cx("sz-tip", "sz-tip-" + (p.side || "top")) }, p.content));
  }

  function ToastRegion(p) {
    var region = h("div", { className: cx("sz-toasts", p.className), "aria-live": "polite" }, p.children);
    return p.inline || !(window.ReactDOM && window.ReactDOM.createPortal) ? region : window.ReactDOM.createPortal(region, document.body);
  }

  /* ---------- Feedback ---------- */
  function Progress(p) {
    var id = useSzId(p.id), max = p.max || 100;
    var pct = Math.max(0, Math.min(100, ((p.value || 0) / max) * 100));
    var showValue = p.showValue !== false;
    var on = Math.round(pct / 100 * 16);
    return h("div", { className: cx("sz-progress", p.tone && "sz-progress-" + p.tone, p.className) },
      p.label ? h("span", { id: id + "-l", className: "sz-progress-label" }, p.label) : null,
      h("div", { className: "sz-progress-row" }, h("div", { className: "sz-progress-track", role: "progressbar", "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": p.value || 0,
          "aria-valuetext": p.valueText, "aria-labelledby": p.label ? id + "-l" : undefined, "aria-label": p.label ? undefined : (p["aria-label"] || "Progress") },
        Array.from({ length: 16 }, function (_, i) { return h("i", { key: i, className: i < on ? "on" : undefined }); })),
        showValue ? h("span", { className: "sz-progress-value" }, p.valueText || Math.round(pct) + "%") : null));
  }

  function Spinner(p) {
    return h("span", { role: "status", className: cx("sz-spinner", p.className) },
      h("span", { className: "sz-spinner-dots", "aria-hidden": "true" }, [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return h("i", { key: i }); })),
      p.label ? h("span", { className: "sz-spinner-label" }, p.label) : h("span", { className: "sz-sr" }, "Loading"));
  }

  function EmptyState(p) {
    return h("div", { className: cx("sz-empty", p.className) },
      h(AsciiField, { clear: 0.8 }),
      h(Glyph, { name: p.icon || "mail-inbox", size: 96, className: "sz-empty-icon" }),
      p.title ? h("div", { className: "sz-empty-title" }, p.title) : null,
      p.children ? h("div", { className: "sz-empty-text" }, p.children) : null,
      p.action ? h("div", { className: "sz-empty-action" }, p.action) : null);
  }

  /* ---------- Terminal ---------- */
  function Kbd(p) { return h("kbd", { className: cx("sz-kbd", p.className) }, p.children); }

  function CodeBlock(p) {
    var st = React.useState(false), copied = st[0], set = st[1];
    var code = p.code || "";
    var canCopy = p.copy !== false;
    function copy() {
      try { navigator.clipboard.writeText(code).then(function () { set(true); setTimeout(function () { set(false); }, 2000); }); } catch (e) {}
    }
    var lines = code.replace(/\n$/, "").split("\n");
    return h("figure", { className: cx("sz-code", p.className) },
      (p.title || p.lang || canCopy) ? h("figcaption", { className: "sz-code-head" },
        h("span", { className: "sz-code-meta" }, p.title ? h(Name, null, p.title) : null, p.lang ? h("span", { className: "sz-code-lang" }, p.lang) : null),
        canCopy ? h(Button, { variant: "ghost", size: "sm", icon: copied ? "checkmark" : "copy", onClick: copy }, copied ? "Copied" : "Copy") : null) : null,
      h("pre", { className: cx("sz-code-pre", p.wrap && "sz-code-wrap") }, h("code", null,
        p.lineNumbers ? lines.map(function (l, i) {
          return h("span", { key: i, className: "sz-code-line" }, h("span", { className: "sz-code-ln", "aria-hidden": "true" }, i + 1), l + "\n");
        }) : code)));
  }

  function ThemeToggle(p) {
    var st = React.useState(function () { return document.documentElement.getAttribute("data-theme") || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); }), theme = st[0], set = st[1];
    var next = theme === "dark" ? "light" : "dark";
    return h(Button, { variant: "ghost", size: p.size || "sm", icon: theme === "dark" ? "weather-sunny" : "weather-moon", "aria-label": "Switch to " + next + " theme", title: "Switch to " + next + " theme",
      onClick: function () { setTheme(next); set(next); } });
  }

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("szatomi-theme", theme); } catch (e) {}
  }

  window.Szatomi = Object.assign(window.Szatomi || {}, {
    Button: Button, Icon: Icon, Glyph: Glyph, AsciiField: AsciiField, Scramble: Scramble, ThemeToggle: ThemeToggle, Input: Input, Prompt: Prompt, Panel: Panel, Tag: Tag,
    ListRow: ListRow, List: List, NavBar: NavBar, StatusLine: StatusLine, Name: Name, Toggle: Toggle,
    Textarea: Textarea, Select: Select, Checkbox: Checkbox, RadioGroup: RadioGroup, Switch: Switch, Tabs: Tabs, Breadcrumbs: Breadcrumbs, Pagination: Pagination, Menu: Menu, Table: Table, KeyValue: KeyValue, Accordion: Accordion, Modal: Modal, Tooltip: Tooltip, ToastRegion: ToastRegion, Progress: Progress, Spinner: Spinner, EmptyState: EmptyState, Kbd: Kbd, CodeBlock: CodeBlock,
    setTheme: setTheme
  });
})();
