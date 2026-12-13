/* @ds-bundle: {"format":4,"namespace":"NatalieWongDesignSystem_c747a7","components":[{"name":"Accordion","sourcePath":"components/content/Accordion.jsx"},{"name":"BioBlock","sourcePath":"components/content/BioBlock.jsx"},{"name":"HighlightCard","sourcePath":"components/content/HighlightCard.jsx"},{"name":"PerformanceRow","sourcePath":"components/content/PerformanceRow.jsx"},{"name":"SectionHeader","sourcePath":"components/content/SectionHeader.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"DraftMarker","sourcePath":"components/core/DraftMarker.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"Monogram","sourcePath":"components/core/Monogram.jsx"},{"name":"StringDivider","sourcePath":"components/core/StringDivider.jsx"},{"name":"Wordmark","sourcePath":"components/core/Wordmark.jsx"},{"name":"Segmented","sourcePath":"components/forms/Segmented.jsx"},{"name":"TextField","sourcePath":"components/forms/TextField.jsx"},{"name":"AudioCard","sourcePath":"components/media/AudioCard.jsx"},{"name":"GalleryTile","sourcePath":"components/media/GalleryTile.jsx"},{"name":"Lightbox","sourcePath":"components/media/Lightbox.jsx"},{"name":"PhotoFrame","sourcePath":"components/media/PhotoFrame.jsx"},{"name":"PressPhotoTile","sourcePath":"components/media/PressPhotoTile.jsx"},{"name":"VideoCard","sourcePath":"components/media/VideoCard.jsx"},{"name":"MobileMenu","sourcePath":"components/navigation/MobileMenu.jsx"},{"name":"SiteFooter","sourcePath":"components/navigation/SiteFooter.jsx"},{"name":"SiteNav","sourcePath":"components/navigation/SiteNav.jsx"}],"sourceHashes":{"components/content/Accordion.jsx":"173481e8a9c2","components/content/BioBlock.jsx":"63442f98eede","components/content/HighlightCard.jsx":"9bf63efb46ac","components/content/PerformanceRow.jsx":"6fd2f331d699","components/content/SectionHeader.jsx":"7e0130c677d0","components/core/Button.jsx":"5c334b6e0365","components/core/DraftMarker.jsx":"b7ab14a93000","components/core/Icon.jsx":"914c3c4c0b14","components/core/Monogram.jsx":"10f3e44d837a","components/core/StringDivider.jsx":"b09b689ce8c7","components/core/Wordmark.jsx":"68be12faa173","components/forms/Segmented.jsx":"27408ac7e129","components/forms/TextField.jsx":"e19ac4b741b7","components/media/AudioCard.jsx":"acb31b70c348","components/media/GalleryTile.jsx":"00d4995f01b8","components/media/Lightbox.jsx":"acba84eb165f","components/media/PhotoFrame.jsx":"d6dc4d0e759e","components/media/PressPhotoTile.jsx":"63c3c7d1ffb2","components/media/VideoCard.jsx":"26e4b394b91d","components/navigation/MobileMenu.jsx":"72dd11284f03","components/navigation/SiteFooter.jsx":"ffddbffee07b","components/navigation/SiteNav.jsx":"322f0201b30e","site/site.js":"8f9bd791e943"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.NatalieWongDesignSystem_c747a7 = window.NatalieWongDesignSystem_c747a7 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/DraftMarker.jsx
try { (() => {
function DraftMarker({
  children = 'To confirm'
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: "nw-tbc"
  }, children);
}
Object.assign(__ds_scope, { DraftMarker });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/DraftMarker.jsx", error: String((e && e.message) || e) }); }

// components/content/HighlightCard.jsx
try { (() => {
function HighlightCard({
  label,
  title,
  body,
  href,
  confirm,
  forceState
}) {
  const Tag = href ? 'a' : 'article';
  return /*#__PURE__*/React.createElement(Tag, {
    className: 'nw-hl' + (forceState ? ' is-' + forceState : ''),
    href: href
  }, /*#__PURE__*/React.createElement("span", {
    className: "nw-label"
  }, label), /*#__PURE__*/React.createElement("h3", {
    className: "nw-hl__title"
  }, title), body && /*#__PURE__*/React.createElement("p", {
    className: "nw-hl__body"
  }, body), confirm && /*#__PURE__*/React.createElement(__ds_scope.DraftMarker, null));
}
Object.assign(__ds_scope, { HighlightCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/HighlightCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Icon({
  name,
  size = 18,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: `nw-icon nw-i-${name}`,
    "aria-hidden": "true",
    style: {
      width: size,
      height: size,
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/content/Accordion.jsx
try { (() => {
function Accordion({
  groups = [],
  openIndex = 0
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "nw-acc",
    "data-fx": "239-accordion"
  }, groups.map((g, i) => /*#__PURE__*/React.createElement("details", {
    className: "nw-acc__item",
    key: g.title,
    open: i === openIndex
  }, /*#__PURE__*/React.createElement("summary", {
    className: "nw-acc__sum"
  }, /*#__PURE__*/React.createElement("span", {
    className: "nw-acc__title"
  }, g.title), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "plus"
  }), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "minus"
  })), /*#__PURE__*/React.createElement("div", {
    className: "nw-acc__body"
  }, g.children))));
}
Object.assign(__ds_scope, { Accordion });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Accordion.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Button({
  variant = 'solid',
  size = 'md',
  icon,
  iconFirst = false,
  href,
  state,
  current = false,
  pressed,
  disabled,
  forceState,
  children,
  className = '',
  ...rest
}) {
  const cls = ['nw-btn', `nw-btn--${variant}`, size === 'sm' && 'nw-btn--sm', forceState && `is-${forceState}`, className].filter(Boolean).join(' ');
  const ic = state === 'loading' ? 'loader' : state === 'success' ? 'check' : state === 'error' ? 'alert' : icon;
  const inner = /*#__PURE__*/React.createElement(React.Fragment, null, ic && iconFirst && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: ic
  }), /*#__PURE__*/React.createElement("span", {
    className: "nw-btn__label"
  }, children), ic && !iconFirst && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: ic
  }));
  const a = {
    className: cls,
    'data-state': state,
    'aria-current': current ? 'page' : undefined,
    'aria-pressed': pressed,
    ...rest
  };
  if (href) return /*#__PURE__*/React.createElement("a", _extends({
    href: href,
    "aria-disabled": disabled || undefined
  }, a), inner);
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled || state === 'loading'
  }, a), inner);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/content/BioBlock.jsx
try { (() => {
function BioBlock({
  short,
  long = [],
  initial = 'short',
  copiedState
}) {
  const [mode, setMode] = React.useState(initial);
  const [want, setWant] = React.useState(initial);
  const [state, setState] = React.useState(copiedState);
  // Smooth Short/Long switch: fade the old text out, swap, then glide the height and fade the new paragraphs in.
  const textRef = React.useRef(null);
  const fromH = React.useRef(null);
  const fadeOut = React.useRef(null);
  const calm = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const choose = m => {
    if (m === want) return;
    setWant(m);
    const el = textRef.current;
    if (!el || !el.animate || calm()) { setMode(m); return; }
    if (fadeOut.current) fadeOut.current.cancel();
    const a = el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, easing: 'ease-in', fill: 'forwards' });
    fadeOut.current = a;
    a.onfinish = () => { fromH.current = el.offsetHeight; setMode(m); };
  };
  React.useLayoutEffect(() => {
    const el = textRef.current, from = fromH.current;
    fromH.current = null;
    if (!el || from == null) return;
    const to = el.offsetHeight;
    el.style.overflow = 'hidden';
    const h = el.animate([{ height: from + 'px' }, { height: to + 'px' }], { duration: 520, easing: 'cubic-bezier(.22,.7,.2,1)' });
    h.onfinish = h.oncancel = () => { el.style.overflow = ''; };
    Array.from(el.children).forEach((p, i) => p.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 560, delay: 60 + Math.min(i, 6) * 70, easing: 'cubic-bezier(.22,.7,.2,1)', fill: 'backwards' }));
    if (fadeOut.current) { fadeOut.current.cancel(); fadeOut.current = null; }
  }, [mode]);
  const paras = mode === 'short' ? [short] : long;
  const words = paras.join(' ').split(/\s+/).length;
  const copy = async () => {
    const html = paras.map(p => '<p>' + p + '</p>').join('');
    try {
      await navigator.clipboard.write([new ClipboardItem({
        'text/html': new Blob([html], {
          type: 'text/html'
        }),
        'text/plain': new Blob([paras.join('\n\n')], {
          type: 'text/plain'
        })
      })]);
      setState('success');
    } catch (e) {
      setState('error');
    }
    setTimeout(() => setState(undefined), 2200);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "nw-bio",
    "data-fx": "082-copy-button"
  }, /*#__PURE__*/React.createElement("div", {
    className: "nw-bio__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "nw-label"
  }, mode === 'short' ? 'Short' : 'Long', " biography \xB7 ", words, " words"), /*#__PURE__*/React.createElement("div", {
    className: "nw-seg",
    role: "group",
    "aria-label": "Biography length"
  }, ['short', 'long'].map(m => /*#__PURE__*/React.createElement("button", {
    key: m,
    type: "button",
    className: "nw-seg__btn",
    "aria-pressed": want === m,
    onClick: () => choose(m)
  }, /*#__PURE__*/React.createElement("span", null, m === 'short' ? 'Short' : 'Long'))))), /*#__PURE__*/React.createElement("div", {
    className: "nw-bio__text nw-body",
    "aria-live": "polite",
    ref: textRef
  }, paras.map((p, i) => /*#__PURE__*/React.createElement("p", {
    key: i
  }, p))), /*#__PURE__*/React.createElement("div", {
    className: "nw-bio__foot"
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "solid",
    size: "sm",
    icon: state ? undefined : 'copy',
    iconFirst: true,
    state: state,
    onClick: copy
  }, state === 'success' ? 'Copied' : state === 'error' ? 'Copy failed' : 'Copy biography')));
}
Object.assign(__ds_scope, { BioBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/BioBlock.jsx", error: String((e && e.message) || e) }); }

// components/content/PerformanceRow.jsx
try { (() => {
function PerformanceRow({
  date,
  time = '19:30',
  title,
  venue,
  city,
  withText,
  programme = [],
  past = false,
  next = false,
  placeholder,
  onAddToCalendar
}) {
  const d = new Date(date + 'T' + time + ':00');
  const f = o => new Intl.DateTimeFormat('en-CA', o).format(d);
  return /*#__PURE__*/React.createElement("article", {
    className: 'nw-perf' + (past ? ' nw-perf--past' : '') + (next ? ' nw-perf--next' : '')
  }, /*#__PURE__*/React.createElement("div", {
    className: "nw-perf__date"
  }, /*#__PURE__*/React.createElement("span", {
    className: "nw-perf__day"
  }, f({
    day: 'numeric'
  })), /*#__PURE__*/React.createElement("span", {
    className: "nw-label"
  }, f({
    month: 'short'
  }), " ", d.getFullYear()), /*#__PURE__*/React.createElement("span", {
    className: "nw-caption"
  }, f({
    weekday: 'long'
  }), ", ", f({
    hour: 'numeric',
    minute: '2-digit'
  }))), /*#__PURE__*/React.createElement("div", {
    className: "nw-perf__main"
  }, /*#__PURE__*/React.createElement("span", {
    className: "nw-label"
  }, venue, " \xB7 ", city), /*#__PURE__*/React.createElement("h3", {
    className: "nw-perf__title"
  }, title, placeholder && /*#__PURE__*/React.createElement(__ds_scope.DraftMarker, null, "Placeholder")), withText && /*#__PURE__*/React.createElement("p", {
    className: "nw-perf__meta"
  }, withText), /*#__PURE__*/React.createElement("ul", {
    className: "nw-cone-list nw-perf__programme"
  }, programme.map((w, i) => /*#__PURE__*/React.createElement("li", {
    key: i
  }, /*#__PURE__*/React.createElement("span", null, w.composer ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("cite", null, w.work), ", ", w.composer) : w.work))))), /*#__PURE__*/React.createElement("div", null, !past && /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "outline",
    size: "sm",
    icon: "calendar-plus",
    iconFirst: true,
    onClick: onAddToCalendar
  }, "Add to calendar")));
}
Object.assign(__ds_scope, { PerformanceRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/PerformanceRow.jsx", error: String((e && e.message) || e) }); }

// components/core/Monogram.jsx
try { (() => {
function Monogram({
  size = 24,
  color,
  label,
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: "nw-monogram",
    role: label ? 'img' : undefined,
    "aria-label": label,
    "aria-hidden": label ? undefined : 'true',
    style: {
      height: size,
      color,
      ...style
    }
  });
}
Object.assign(__ds_scope, { Monogram });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Monogram.jsx", error: String((e && e.message) || e) }); }

// components/core/StringDivider.jsx
try { (() => {
function StringDivider({
  width = 72,
  vertical = false,
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: 'nw-strings' + (vertical ? ' nw-strings--vertical' : ''),
    "aria-hidden": "true",
    style: vertical ? {
      height: width,
      ...style
    } : {
      width,
      ...style
    }
  });
}
Object.assign(__ds_scope, { StringDivider });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/StringDivider.jsx", error: String((e && e.message) || e) }); }

// components/content/SectionHeader.jsx
try { (() => {
function SectionHeader({
  numeral,
  label,
  title,
  intro,
  as: Tag = 'h2',
  id
}) {
  return /*#__PURE__*/React.createElement("header", {
    className: "nw-sh"
  }, /*#__PURE__*/React.createElement("div", {
    className: "nw-sh__meta"
  }, numeral && /*#__PURE__*/React.createElement("span", {
    className: "nw-numeral"
  }, numeral), /*#__PURE__*/React.createElement(__ds_scope.StringDivider, {
    width: 48
  }), /*#__PURE__*/React.createElement("span", {
    className: "nw-label"
  }, label)), /*#__PURE__*/React.createElement(Tag, {
    className: "nw-sh__title",
    id: id,
    "data-fx": "049-blur-in-words"
  }, title), intro && /*#__PURE__*/React.createElement("p", {
    className: "nw-sh__intro"
  }, intro));
}
Object.assign(__ds_scope, { SectionHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/SectionHeader.jsx", error: String((e && e.message) || e) }); }

// components/core/Wordmark.jsx
try { (() => {
function Wordmark({
  size = 22,
  as: Tag = 'span',
  style
}) {
  return /*#__PURE__*/React.createElement(Tag, {
    className: "nw-wordmark",
    style: {
      fontSize: size,
      ...style
    }
  }, "Natalie ", /*#__PURE__*/React.createElement("em", null, "Wong"));
}
Object.assign(__ds_scope, { Wordmark });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Wordmark.jsx", error: String((e && e.message) || e) }); }

// components/forms/Segmented.jsx
try { (() => {
function Segmented({
  options = [],
  value,
  onChange,
  label,
  forceHover
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "nw-seg",
    role: "group",
    "aria-label": label
  }, options.map(o => /*#__PURE__*/React.createElement("button", {
    key: o,
    type: "button",
    className: 'nw-seg__btn' + (forceHover === o ? ' is-hover' : ''),
    "aria-pressed": o === value,
    onClick: () => onChange && onChange(o)
  }, /*#__PURE__*/React.createElement("span", null, o))));
}
Object.assign(__ds_scope, { Segmented });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Segmented.jsx", error: String((e && e.message) || e) }); }

// components/forms/TextField.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function TextField({
  id,
  label,
  type = 'text',
  multiline = false,
  required,
  value,
  defaultValue,
  error,
  hint,
  forceState,
  onChange
}) {
  const cls = 'nw-field' + (error ? ' is-invalid' : '') + (forceState ? ' is-' + forceState : '') + (value || defaultValue ? ' is-filled' : '');
  const p = {
    className: 'nw-field__input',
    id,
    name: id,
    placeholder: ' ',
    required,
    value,
    defaultValue,
    onChange,
    'aria-invalid': error ? 'true' : undefined,
    'aria-describedby': id + '-msg'
  };
  return /*#__PURE__*/React.createElement("div", {
    className: cls,
    "data-fx": "088-floating-label"
  }, multiline ? /*#__PURE__*/React.createElement("textarea", p) : /*#__PURE__*/React.createElement("input", _extends({
    type: type
  }, p)), /*#__PURE__*/React.createElement("label", {
    className: "nw-field__label",
    htmlFor: id
  }, label), hint && /*#__PURE__*/React.createElement("p", {
    className: "nw-field__hint"
  }, hint), /*#__PURE__*/React.createElement("p", {
    className: "nw-field__msg",
    id: id + '-msg'
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "alert"
  }), /*#__PURE__*/React.createElement("span", null, error)));
}
Object.assign(__ds_scope, { TextField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/TextField.jsx", error: String((e && e.message) || e) }); }

// components/media/AudioCard.jsx
try { (() => {
function AudioCard({
  src,
  work,
  movement,
  composer,
  venue,
  year,
  placeholder
}) {
  return /*#__PURE__*/React.createElement("figure", {
    className: "nw-audio"
  }, /*#__PURE__*/React.createElement("span", {
    className: "nw-label"
  }, venue, " \xB7 ", year), /*#__PURE__*/React.createElement("figcaption", {
    className: "nw-audio__title"
  }, /*#__PURE__*/React.createElement("cite", null, work), ", ", composer, movement && /*#__PURE__*/React.createElement("span", {
    className: "nw-dim"
  }, " \u2014 ", movement), placeholder && /*#__PURE__*/React.createElement(__ds_scope.DraftMarker, null, "Placeholder")), src ? /*#__PURE__*/React.createElement("audio", {
    controls: true,
    preload: "none",
    src: src
  }) : /*#__PURE__*/React.createElement("div", {
    className: "nw-audio__ph"
  }, /*#__PURE__*/React.createElement("span", {
    className: "nw-cone"
  }), "Recording to come"));
}
Object.assign(__ds_scope, { AudioCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/AudioCard.jsx", error: String((e && e.message) || e) }); }

// components/media/PhotoFrame.jsx
try { (() => {
function PhotoFrame({
  src,
  alt = '',
  ratio = '4/5',
  file,
  fx = '136-curtain-reveal',
  style
}) {
  const [missing, setMissing] = React.useState(!src);
  return /*#__PURE__*/React.createElement("span", {
    className: 'nw-ph' + (missing ? ' is-missing' : ''),
    "data-file": file || (src || '').split('/').pop(),
    "data-fx": fx,
    "data-fx-color": "#EC7A82",
    style: {
      aspectRatio: ratio,
      ...style
    }
  }, src && /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    loading: "lazy",
    onError: () => setMissing(true),
    onLoad: () => setMissing(false)
  }));
}
Object.assign(__ds_scope, { PhotoFrame });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/PhotoFrame.jsx", error: String((e && e.message) || e) }); }

// components/media/GalleryTile.jsx
try { (() => {
function GalleryTile({
  src,
  alt,
  ratio = '4/5',
  title,
  credit = 'Photo: credit to come',
  onOpen,
  forceState
}) {
  return /*#__PURE__*/React.createElement("button", {
    className: 'nw-tile' + (forceState ? ' is-' + forceState : ''),
    type: "button",
    "aria-label": 'View larger: ' + alt,
    onClick: onOpen
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.PhotoFrame, {
    src: src,
    alt: alt,
    ratio: ratio
  }), /*#__PURE__*/React.createElement("span", {
    className: "nw-tile__mark"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "plus"
  }))), /*#__PURE__*/React.createElement("span", {
    className: "nw-tile__cap"
  }, /*#__PURE__*/React.createElement("span", {
    className: "nw-tile__title"
  }, title), /*#__PURE__*/React.createElement("span", {
    className: "nw-caption"
  }, credit)));
}
Object.assign(__ds_scope, { GalleryTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/GalleryTile.jsx", error: String((e && e.message) || e) }); }

// components/media/Lightbox.jsx
try { (() => {
function Lightbox({
  src,
  alt,
  ratio = '4/5',
  title,
  meta,
  inline = false,
  onClose,
  onPrev,
  onNext
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: 'nw-lightbox' + (inline ? ' nw-lightbox--inline' : ''),
    role: "dialog",
    "aria-modal": inline ? undefined : 'true',
    "aria-label": "Photo viewer",
    "data-fx": "130-shared-lightbox"
  }, /*#__PURE__*/React.createElement("div", {
    className: "nw-lightbox__top"
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "text",
    icon: "x",
    onClick: onClose
  }, "Close")), /*#__PURE__*/React.createElement("div", {
    className: "nw-lightbox__stage"
  }, /*#__PURE__*/React.createElement(__ds_scope.PhotoFrame, {
    src: src,
    alt: alt,
    ratio: ratio,
    style: {
      '--ratio': ratio
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "nw-lightbox__bar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "nw-tile__cap"
  }, /*#__PURE__*/React.createElement("span", {
    className: "nw-label"
  }, title), /*#__PURE__*/React.createElement("span", {
    className: "nw-caption"
  }, meta)), /*#__PURE__*/React.createElement("div", {
    className: "nw-lightbox__nav"
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "outline",
    size: "sm",
    icon: "chevron-left",
    iconFirst: true,
    onClick: onPrev
  }, "Previous"), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "outline",
    size: "sm",
    icon: "chevron-right",
    onClick: onNext
  }, "Next"))));
}
Object.assign(__ds_scope, { Lightbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/Lightbox.jsx", error: String((e && e.message) || e) }); }

// components/media/PressPhotoTile.jsx
try { (() => {
function PressPhotoTile({
  src,
  alt,
  ratio = '4/5',
  title,
  credit = 'Photo: credit to come',
  forceHover,
  onCopy
}) {
  return /*#__PURE__*/React.createElement("figure", {
    className: 'nw-press' + (forceHover ? ' is-hover' : '')
  }, /*#__PURE__*/React.createElement("div", {
    className: "nw-press__frame"
  }, /*#__PURE__*/React.createElement(__ds_scope.PhotoFrame, {
    src: src,
    alt: alt,
    ratio: ratio
  }), /*#__PURE__*/React.createElement("div", {
    className: "nw-press__actions",
    "data-band": "dark"
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "solid",
    size: "sm",
    icon: "copy",
    iconFirst: true,
    onClick: onCopy
  }, "Copy"), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "outline",
    size: "sm",
    icon: "download",
    iconFirst: true,
    href: src,
    download: true
  }, "Download"))), /*#__PURE__*/React.createElement("figcaption", {
    className: "nw-tile__cap"
  }, /*#__PURE__*/React.createElement("span", {
    className: "nw-tile__title"
  }, title), /*#__PURE__*/React.createElement("span", {
    className: "nw-caption"
  }, credit)));
}
Object.assign(__ds_scope, { PressPhotoTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/PressPhotoTile.jsx", error: String((e && e.message) || e) }); }

// components/media/VideoCard.jsx
try { (() => {
function VideoCard({
  youtubeId,
  work,
  composer,
  venue,
  year,
  placeholder
}) {
  return /*#__PURE__*/React.createElement("figure", {
    className: "nw-video"
  }, /*#__PURE__*/React.createElement("div", {
    className: "nw-video__frame"
  }, youtubeId ? /*#__PURE__*/React.createElement("iframe", {
    src: 'https://www.youtube-nocookie.com/embed/' + youtubeId + '?rel=0',
    title: work + ', ' + composer,
    loading: "lazy",
    allow: "encrypted-media; picture-in-picture; fullscreen",
    allowFullScreen: true
  }) : /*#__PURE__*/React.createElement("div", {
    className: "nw-video__ph"
  }, /*#__PURE__*/React.createElement(__ds_scope.Monogram, {
    size: 28
  }), /*#__PURE__*/React.createElement("span", {
    className: "nw-label"
  }, "Video to come"))), /*#__PURE__*/React.createElement("figcaption", {
    className: "nw-media-cap"
  }, /*#__PURE__*/React.createElement("span", {
    className: "nw-label"
  }, venue, " \xB7 ", year), /*#__PURE__*/React.createElement("span", {
    className: "nw-media-cap__title"
  }, /*#__PURE__*/React.createElement("cite", null, work), ", ", composer, placeholder && /*#__PURE__*/React.createElement(__ds_scope.DraftMarker, null, "Placeholder"))));
}
Object.assign(__ds_scope, { VideoCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/VideoCard.jsx", error: String((e && e.message) || e) }); }

// components/navigation/MobileMenu.jsx
try { (() => {
const DEFAULT = [['I', 'Home', 'home.html'], ['II', 'Performances', 'performances.html'], ['III', 'Photos', 'photos.html'], ['IV', 'About', 'about.html'], ['V', 'Contact', 'contact.html']];
function MobileMenu({
  current = 'Home',
  items = DEFAULT,
  inline = false,
  onClose,
  email = 'hello@natalie-wong.example',
  city = 'Ottawa'
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: 'nw-menu' + (inline ? ' nw-menu--inline' : ''),
    role: "dialog",
    "aria-modal": inline ? undefined : 'true',
    "aria-label": "Menu",
    "data-fx": "144-overlay-menu"
  }, /*#__PURE__*/React.createElement("div", {
    className: "nw-menu__top"
  }, /*#__PURE__*/React.createElement("a", {
    className: "nw-nav__brand",
    href: "home.html"
  }, /*#__PURE__*/React.createElement(__ds_scope.Monogram, {
    size: 20
  }), /*#__PURE__*/React.createElement(__ds_scope.Wordmark, null)), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "text",
    icon: "x",
    onClick: onClose
  }, "Close")), /*#__PURE__*/React.createElement("ul", {
    className: "nw-menu__list"
  }, items.map(([n, l, h]) => /*#__PURE__*/React.createElement("li", {
    key: l
  }, /*#__PURE__*/React.createElement("a", {
    className: "nw-menu__link",
    href: h,
    "aria-current": l === current ? 'page' : undefined
  }, /*#__PURE__*/React.createElement("span", {
    className: "nw-numeral"
  }, n), /*#__PURE__*/React.createElement("span", null, l), /*#__PURE__*/React.createElement("span", {
    className: "nw-cone",
    "aria-hidden": "true"
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "nw-menu__foot"
  }, /*#__PURE__*/React.createElement("a", {
    href: 'mailto:' + email
  }, email), /*#__PURE__*/React.createElement("span", {
    className: "nw-label"
  }, "Cellist \xB7 ", city)));
}
Object.assign(__ds_scope, { MobileMenu });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/MobileMenu.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteFooter.jsx
try { (() => {
function SiteFooter({
  email = 'hello@natalie-wong.example',
  city = 'Ottawa',
  social = [{
    label: 'Instagram',
    icon: 'instagram',
    url: '#',
    placeholder: true
  }, {
    label: 'YouTube',
    icon: 'youtube',
    url: '#',
    placeholder: true
  }],
  year = new Date().getFullYear()
}) {
  return /*#__PURE__*/React.createElement("footer", {
    className: "nw-footer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "nw-container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "nw-footer__grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "nw-footer__brand"
  }, /*#__PURE__*/React.createElement(__ds_scope.Monogram, {
    size: 32
  }), /*#__PURE__*/React.createElement(__ds_scope.Wordmark, {
    size: 40
  }), /*#__PURE__*/React.createElement("span", {
    className: "nw-label"
  }, "Cellist \xB7 ", city)), /*#__PURE__*/React.createElement("div", {
    className: "nw-footer__col"
  }, /*#__PURE__*/React.createElement("span", {
    className: "nw-label"
  }, "Contact"), /*#__PURE__*/React.createElement("ul", {
    className: "nw-footer__list"
  }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: 'mailto:' + email
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "mail"
  }), /*#__PURE__*/React.createElement("span", null, email))), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "contact.html"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "arrow-right"
  }), /*#__PURE__*/React.createElement("span", null, "Booking enquiries"))))), /*#__PURE__*/React.createElement("div", {
    className: "nw-footer__col"
  }, /*#__PURE__*/React.createElement("span", {
    className: "nw-label"
  }, "Elsewhere"), /*#__PURE__*/React.createElement("ul", {
    className: "nw-footer__list"
  }, social.map(s => /*#__PURE__*/React.createElement("li", {
    key: s.label
  }, /*#__PURE__*/React.createElement("a", {
    href: s.url
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: s.icon
  }), /*#__PURE__*/React.createElement("span", null, s.label)), s.placeholder && /*#__PURE__*/React.createElement(__ds_scope.DraftMarker, null, "Placeholder")))))), /*#__PURE__*/React.createElement("div", {
    className: "nw-footer__base"
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 ", year, " Natalie Wong"), /*#__PURE__*/React.createElement(__ds_scope.StringDivider, null), /*#__PURE__*/React.createElement("a", {
    className: "backtop",
    href: "#top",
    "data-fx": "025-progress-ring"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "arrow-up"
  }), "Back to top"))));
}
Object.assign(__ds_scope, { SiteFooter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteNav.jsx
try { (() => {
const DEFAULT = [['Home', 'home.html'], ['Performances', 'performances.html'], ['Photos', 'photos.html'], ['About', 'about.html'], ['Contact', 'contact.html']];
function SiteNav({
  current = 'Home',
  items = DEFAULT,
  hidden = false,
  fixed = false,
  onMenu,
  forceHover
}) {
  return /*#__PURE__*/React.createElement("header", {
    className: 'nw-nav' + (fixed ? '' : ' nw-nav--static') + (hidden ? ' is-hidden' : ''),
    "data-fx": "153-smart-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "nw-container nw-nav__inner"
  }, /*#__PURE__*/React.createElement("a", {
    className: "nw-nav__brand",
    href: "home.html",
    "aria-label": "Natalie Wong, home"
  }, /*#__PURE__*/React.createElement(__ds_scope.Monogram, {
    size: 20
  }), /*#__PURE__*/React.createElement(__ds_scope.Wordmark, null)), /*#__PURE__*/React.createElement("nav", {
    "aria-label": "Main"
  }, /*#__PURE__*/React.createElement("ul", {
    className: "nw-nav__links"
  }, items.map(([l, h]) => /*#__PURE__*/React.createElement("li", {
    key: l
  }, /*#__PURE__*/React.createElement("a", {
    className: 'nw-nav__link' + (forceHover === l ? ' is-hover' : ''),
    href: h,
    "aria-current": l === current ? 'page' : undefined
  }, l))))), /*#__PURE__*/React.createElement("button", {
    className: "nw-nav__toggle",
    type: "button",
    "aria-expanded": "false",
    onClick: onMenu
  }, /*#__PURE__*/React.createElement(__ds_scope.StringDivider, {
    width: 18
  }), "Menu")));
}
Object.assign(__ds_scope, { SiteNav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteNav.jsx", error: String((e && e.message) || e) }); }

// site/site.js
try { (() => {
/* Natalie Wong — site.js. Renders data.json into the pages and runs the small interactions.
   Effects from the asset library attach to [data-fx] hooks later; everything here works without them. */
(() => {
  document.documentElement.classList.add('js');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const PHOTOS = 'photos/web/';
  const TZ = 'America/Toronto';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[c]);
  const tbc = (on, t = 'To confirm') => on ? `<span class="nw-tbc">${t}</span>` : '';
  const icon = n => `<span class="nw-icon nw-i-${n}" aria-hidden="true"></span>`;
  const btn = ({
    variant = 'outline',
    label,
    ic,
    attrs = '',
    size = 'sm',
    tag = 'button',
    iconFirst = false
  }) => {
    const i = ic ? icon(ic) : '';
    const type = tag === 'button' ? ' type="button"' : '';
    return `<${tag} class="nw-btn nw-btn--${variant}${size ? ' nw-btn--' + size : ''}"${type} ${attrs}>${iconFirst ? i : ''}<span class="nw-btn__label">${label}</span>${iconFirst ? '' : i}</${tag}>`;
  };
  const work = w => w.composer ? `<cite>${esc(w.work)}</cite>, ${esc(w.composer)}` : esc(w.work);
  const photo = (file, {
    alt = '',
    ratio = '',
    natural = false,
    fx = '136-curtain-reveal'
  } = {}) => `<span class="nw-ph${natural ? ' nw-ph--natural' : ''}" data-file="${esc(file)}" data-fx="${fx}" data-fx-color="#EC7A82"${ratio ? ` style="aspect-ratio:${ratio}"` : ''}><img src="${PHOTOS}${esc(file)}" alt="${esc(alt)}" loading="lazy" decoding="async"></span>`;
  function wireImages(root = document) {
    $$('.nw-ph img', root).forEach(img => {
      const f = img.closest('.nw-ph');
      const fail = () => {
        f.classList.add('is-missing');
        f.classList.remove('is-loaded');
      };
      const ok = () => {
        f.classList.remove('is-missing');
        f.classList.add('is-loaded');
        if (f.classList.contains('nw-ph--natural') && img.naturalWidth) f.style.aspectRatio = `${img.naturalWidth}/${img.naturalHeight}`;
      };
      if (img.complete) img.naturalWidth ? ok() : fail();
      img.addEventListener('error', fail, {
        once: true
      });
      img.addEventListener('load', ok, {
        once: true
      });
    });
  }

  /* Dates */
  const when = p => new Date(`${p.date}T${p.time || '19:30'}:00`);
  const endOf = p => new Date(when(p).getTime() + (p.durationMinutes || 120) * 6e4);
  const fmt = (d, o) => new Intl.DateTimeFormat('en-CA', o).format(d);
  const splitPerformances = list => {
    const now = new Date();
    const up = list.filter(p => endOf(p) >= now).sort((a, b) => when(a) - when(b));
    const past = list.filter(p => endOf(p) < now).sort((a, b) => when(b) - when(a));
    return {
      up,
      past
    };
  };

  /* .ics */
  const icsEsc = s => String(s).replace(/\\/g, '\\\\').replace(/[,;]/g, m => '\\' + m).replace(/\n/g, '\\n');
  const icsLocal = d => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`;
  function downloadIcs(p) {
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const prog = (p.programme || []).map(w => w.composer ? `${w.work}, ${w.composer}` : w.work).join('\n');
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Natalie Wong//Performances//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT', `UID:${p.id}@natalie-wong`, `DTSTAMP:${stamp}`, `DTSTART;TZID=${p.tz || TZ}:${icsLocal(when(p))}`, `DTEND;TZID=${p.tz || TZ}:${icsLocal(endOf(p))}`, `SUMMARY:${icsEsc('Natalie Wong, cello — ' + p.title)}`, `LOCATION:${icsEsc([p.venue, p.city].filter(Boolean).join(', '))}`, `DESCRIPTION:${icsEsc([p.with, prog].filter(Boolean).join('\n'))}`, p.url ? `URL:${p.url}` : '', 'END:VEVENT', 'END:VCALENDAR'].filter(Boolean);
    const blob = new Blob([lines.join('\r\n')], {
      type: 'text/calendar;charset=utf-8'
    });
    const a = Object.assign(document.createElement('a'), {
      href: URL.createObjectURL(blob),
      download: `natalie-wong-${p.date}.ics`
    });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function perfRow(p, {
    past = false,
    next = false
  } = {}) {
    const d = when(p);
    return `<article class="nw-perf${past ? ' nw-perf--past' : ''}${next ? ' nw-perf--next' : ''}" id="${esc(p.id)}" data-fx="001-reveal-on-scroll">
      <div class="nw-perf__date"><span class="nw-perf__day">${fmt(d, {
      day: 'numeric'
    })}</span><span class="nw-label">${fmt(d, {
      month: 'short'
    })} ${d.getFullYear()}</span><span class="nw-caption">${fmt(d, {
      weekday: 'long'
    })}, ${fmt(d, {
      hour: 'numeric',
      minute: '2-digit'
    })}</span></div>
      <div class="nw-perf__main"><span class="nw-label">${esc(p.venue)} · ${esc(p.city)}</span><h3 class="nw-perf__title">${esc(p.title)}${tbc(p.placeholder, 'Placeholder')}</h3>${p.with ? `<p class="nw-perf__meta">${esc(p.with)}</p>` : ''}
      <ul class="nw-cone-list nw-perf__programme">${(p.programme || []).map(w => `<li><span>${work(w)}</span></li>`).join('')}</ul>${p.url ? `<p><a href="${esc(p.url)}">Tickets and details</a></p>` : ''}</div>
      <div>${past ? '' : btn({
      label: 'Add to calendar',
      ic: 'calendar-plus',
      attrs: `data-ics="${esc(p.id)}" aria-label="Add ${esc(p.title)}, ${fmt(d, {
        dateStyle: 'long'
      })}, to calendar"`,
      iconFirst: true
    })}</div></article>`;
  }

  /* Nav: hide on scroll down, return on scroll up (hook 153). Mobile overlay (hook 144). */
  function initNav() {
    const n = $('.nw-nav');
    if (!n) return;
    let last = scrollY;
    addEventListener('scroll', () => {
      const y = scrollY;
      if (!document.body.classList.contains('menu-open')) {
        if (y > last && y > 160) n.classList.add('is-hidden');else if (y < last - 4 || y < 160) n.classList.remove('is-hidden');
      }
      last = y;
    }, {
      passive: true
    });
    n.addEventListener('focusin', () => n.classList.remove('is-hidden'));
    const t = $('.nw-nav__toggle'),
      m = $('#menu');
    if (!t || !m) return;
    const c = $('.nw-menu__close', m);
    const open = () => {
      m.hidden = false;
      t.setAttribute('aria-expanded', 'true');
      document.body.classList.add('menu-open');
      document.documentElement.style.overflow = 'hidden';
      c.focus();
    };
    const shut = () => {
      m.hidden = true;
      t.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
      document.documentElement.style.overflow = '';
      t.focus();
    };
    t.addEventListener('click', open);
    c.addEventListener('click', shut);
    m.addEventListener('keydown', e => {
      if (e.key === 'Escape') shut();
      if (e.key === 'Tab') {
        const f = $$('a,button', m);
        if (e.shiftKey && document.activeElement === f[0]) {
          e.preventDefault();
          f.at(-1).focus();
        } else if (!e.shiftKey && document.activeElement === f.at(-1)) {
          e.preventDefault();
          f[0].focus();
        }
      }
    });
    matchMedia('(min-width: 860px)').addEventListener('change', e => {
      if (e.matches && !m.hidden) shut();
    });
  }

  /* Copy helpers (hook 082) */
  async function copyRich(html, text) {
    try {
      if (window.ClipboardItem && navigator.clipboard?.write) {
        await navigator.clipboard.write([new ClipboardItem({
          'text/html': new Blob([html], {
            type: 'text/html'
          }),
          'text/plain': new Blob([text], {
            type: 'text/plain'
          })
        })]);
        return true;
      }
    } catch (e) {/* fall through */}
    const d = Object.assign(document.createElement('div'), {
      innerHTML: html,
      contentEditable: 'true'
    });
    Object.assign(d.style, {
      position: 'fixed',
      left: '-9999px'
    });
    document.body.append(d);
    const r = document.createRange();
    r.selectNodeContents(d);
    const s = getSelection();
    s.removeAllRanges();
    s.addRange(r);
    const ok = document.execCommand('copy');
    s.removeAllRanges();
    d.remove();
    return ok;
  }
  function flash(b, ok, okLabel = 'Copied', failLabel = 'Copy failed') {
    const l = $('.nw-btn__label', b),
      i = $('.nw-icon', b);
    const was = {
      l: l.textContent,
      i: i?.className
    };
    l.textContent = ok ? okLabel : failLabel;
    if (i) i.className = `nw-icon nw-i-${ok ? 'check' : 'alert'}`;
    b.dataset.state = ok ? 'success' : 'error';
    clearTimeout(b._t);
    b._t = setTimeout(() => {
      l.textContent = was.l;
      if (i) i.className = was.i;
      delete b.dataset.state;
    }, 2200);
  }

  /* Page renderers */
  const R = {};
  R.common = D => {
    if (!D.site.showDraftMarkers) document.documentElement.dataset.drafts = 'off';
    $$('[data-bind="email"]').forEach(a => {
      a.href = `mailto:${D.site.email}`;
      a.querySelector('[data-bind-text]') ? a.querySelector('[data-bind-text]').textContent = D.site.email : a.textContent = D.site.email;
      if (D.site.emailPlaceholder) a.insertAdjacentHTML('afterend', tbc(true, 'Placeholder'));
    });
    $$('[data-bind="social"]').forEach(ul => {
      ul.innerHTML = D.site.social.map(s => `<li><a href="${esc(s.url)}">${icon(s.icon)}<span>${esc(s.label)}</span></a>${tbc(s.placeholder, 'Placeholder')}</li>`).join('');
    });
    $$('[data-bind="city"]').forEach(e => e.textContent = D.site.city);
    $$('[data-bind="year"]').forEach(e => e.textContent = new Date().getFullYear());
  };
  R.home = D => {
    $('[data-render="intro"]').innerHTML = `${esc(D.intro)}${tbc(D.introConfirm)}`;
    $('[data-render="home-portrait"]').innerHTML = photo(D.homePortrait.file, {
      alt: D.homePortrait.alt
    });
    const v = D.media.featured;
    $('[data-render="video"]').innerHTML = `<div class="nw-video__frame">${v.youtubeId ? `<iframe src="https://www.youtube-nocookie.com/embed/${esc(v.youtubeId)}?rel=0" title="${esc(v.work)}, ${esc(v.composer)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>` : `<div class="nw-video__ph"><span class="nw-monogram"></span><span class="nw-label">Video to come</span></div>`}</div>
      <figcaption class="nw-media-cap"><span class="nw-label">${esc(v.venue)} · ${esc(v.year)}</span><span class="nw-media-cap__title">${work(v)}${tbc(v.placeholder, 'Placeholder')}</span></figcaption>`;
    $('[data-render="audio"]').innerHTML = D.media.audio.map(a => `<figure class="nw-audio" data-fx="001-reveal-on-scroll">
      <span class="nw-label">${esc(a.venue)} · ${esc(a.year)}</span>
      <figcaption class="nw-audio__title">${work(a)}${a.movement ? `<span class="nw-dim"> — ${esc(a.movement)}</span>` : ''}${tbc(a.placeholder, 'Placeholder')}</figcaption>
      ${a.src ? `<audio controls preload="none" src="${esc(a.src)}"></audio>` : `<div class="nw-audio__ph"><span class="nw-cone"></span>Recording to come</div>`}</figure>`).join('');
    const {
      up
    } = splitPerformances(D.performances);
    const box = $('[data-render="next"]');
    if (up.length) {
      const p = up[0],
        d = when(p);
      box.hidden = false;
      $('[data-render="next-body"]', box).innerHTML = `<div class="next-perf__date">${fmt(d, {
        day: 'numeric'
      })} <em>${fmt(d, {
        month: 'long'
      })}</em></div>
        <div class="next-perf__body"><span class="nw-label">${fmt(d, {
        weekday: 'long'
      })}, ${fmt(d, {
        hour: 'numeric',
        minute: '2-digit'
      })} · ${d.getFullYear()} · ${esc(p.venue)}, ${esc(p.city)}</span>
        <h3 class="nw-title-3">${esc(p.title)}${tbc(p.placeholder, 'Placeholder')}</h3>${p.with ? `<p>${esc(p.with)}</p>` : ''}
        <ul class="nw-cone-list">${p.programme.map(w => `<li><span>${work(w)}</span></li>`).join('')}</ul>
        <div class="next-perf__actions">${btn({
        variant: 'solid',
        label: 'Add to calendar',
        ic: 'calendar-plus',
        attrs: `data-ics="${esc(p.id)}"`,
        size: '',
        iconFirst: true
      })}${btn({
        variant: 'text',
        label: 'All performances',
        ic: 'arrow-right',
        tag: 'a',
        attrs: 'href="performances.html"',
        size: ''
      })}</div></div>`;
    }
    $('[data-render="statement"]').innerHTML = esc(D.statement);
    if (D.statementDraft) $('[data-render="statement-meta"]').insertAdjacentHTML('beforeend', tbc(true, 'Draft — Natalie to write'));
    const f = D.featurePhoto;
    $('[data-render="feature"]').innerHTML = `${photo(f.file, {
      alt: f.alt,
      fx: '008-clip-expand'
    })}<figcaption><span class="nw-label">${esc(f.caption)} · Photo: credit to come</span></figcaption>`;
    $('[data-render="highlights"]').innerHTML = D.highlights.map(h => `<article class="nw-hl" data-fx="001-reveal-on-scroll"><span class="nw-label">${esc(h.label)}${h.year ? ' · ' + esc(h.year) : ''}</span><h3 class="nw-hl__title">${esc(h.title)}</h3>${h.body ? `<p class="nw-hl__body">${esc(h.body)}</p>` : ''}${tbc(h.confirm)}</article>`).join('');
  };
  R.performances = D => {
    const {
      up,
      past
    } = splitPerformances(D.performances);
    $('[data-render="upcoming"]').innerHTML = up.length ? up.map((p, i) => perfRow(p, {
      next: i === 0
    })).join('') : `<p class="perf-empty">New dates will appear here.</p>`;
    const earlier = $('[data-render="earlier"]');
    earlier.innerHTML = past.map(p => perfRow(p, {
      past: true
    })).join('');
    earlier.closest('section').hidden = !past.length;
  };
  R.photos = D => {
    const shoots = D.photos.shoots,
      byId = Object.fromEntries(shoots.map(s => [s.id, s]));
    const groups = [['performances', 'Performances'], ['portraits', 'Portraits']];
    $('[data-render="photo-index"]').innerHTML = groups.map(([k, label]) => `<div class="photo-index__group"><span class="nw-label">${label}</span><ul class="photo-index__list">${shoots.filter(s => s.kind === k).map(s => `<li><a href="#shoot-${s.id}" data-shoot="${s.id}"><span class="photo-index__text"><span class="photo-index__title">${esc(s.title)}</span><span class="nw-caption">${esc(s.where)}${s.year ? ' · ' + esc(s.year) : ''}${tbc(!s.year, 'Details to come')}</span></span></a></li>`).join('')}</ul></div>`).join('');
    const items = shoots.flatMap(s => D.photos.items.filter(i => i.shoot === s.id));
    const seen = new Set();
    const gal = $('[data-render="gallery"]');
    gal.innerHTML = items.map((it, i) => {
      const s = byId[it.shoot];
      const anchor = seen.has(s.id) ? '' : (seen.add(s.id), `<span class="shoot-anchor" id="shoot-${s.id}"></span>`);
      return `<div class="gallery-item" data-kind="${s.kind}">${anchor}<button class="nw-tile" type="button" data-i="${i}" aria-label="View larger: ${esc(it.alt)}"><span class="nw-press__frame" style="position:relative;display:block">${photo(it.file, {
        alt: it.alt,
        ratio: it.ratio,
        natural: true
      })}<span class="nw-tile__mark">${icon('plus')}</span></span><span class="nw-tile__cap"><span class="nw-tile__title">${esc(s.title)}</span><span class="nw-caption">Photo: credit to come${tbc(!it.credit, 'Placeholder')}</span></span></button></div>`;
    }).join('');
    // Filter (hook 126)
    const seg = $('[data-render="filters"]');
    seg.addEventListener('click', e => {
      const b = e.target.closest('.nw-seg__btn');
      if (!b) return;
      $$('.nw-seg__btn', seg).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      const k = b.dataset.filter;
      $$('.gallery-item', gal).forEach(el => el.hidden = k !== 'all' && el.dataset.kind !== k);
    });
    $$('[data-shoot]').forEach(a => a.addEventListener('click', () => $('[data-filter="all"]', seg).click()));
    // Lightbox (hook 130)
    const lb = $('#lightbox');
    let cur = 0,
      opener = null;
    const visible = () => $$('.gallery-item:not([hidden]) .nw-tile', gal).map(t => +t.dataset.i);
    const show = i => {
      cur = i;
      const it = items[i],
        s = byId[it.shoot];
      $('[data-lb="stage"]', lb).innerHTML = photo(it.file, {
        alt: it.alt,
        ratio: it.ratio,
        fx: '130-shared-lightbox'
      });
      $('[data-lb="stage"] .nw-ph', lb).style.setProperty('--ratio', it.ratio);
      $('[data-lb="stage"] img', lb).loading = 'eager';
      $('[data-lb="cap"]', lb).innerHTML = `<span class="nw-label">${esc(s.title)} · ${esc(s.where)}</span><span class="nw-caption">${esc(it.alt)} · Photo: credit to come</span>`;
      wireImages(lb);
    };
    const step = d => {
      const v = visible();
      const p = v.indexOf(cur);
      show(v[(p + d + v.length) % v.length]);
    };
    const close = () => {
      lb.hidden = true;
      document.documentElement.style.overflow = '';
      opener?.focus();
    };
    gal.addEventListener('click', e => {
      const t = e.target.closest('.nw-tile');
      if (!t) return;
      opener = t;
      show(+t.dataset.i);
      lb.hidden = false;
      document.documentElement.style.overflow = 'hidden';
      $('[data-lb="close"]', lb).focus();
    });
    $('[data-lb="close"]', lb).addEventListener('click', close);
    $('[data-lb="prev"]', lb).addEventListener('click', () => step(-1));
    $('[data-lb="next"]', lb).addEventListener('click', () => step(1));
    lb.addEventListener('keydown', e => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
    lb.addEventListener('click', e => {
      if (e.target === lb || e.target.matches('[data-lb="stage"]')) close();
    });
    // Press photos
    $('[data-render="press"]').innerHTML = D.photos.press.map(p => `<figure class="nw-press" data-fx="001-reveal-on-scroll"><div class="nw-press__frame">${photo(p.file, {
      alt: p.alt
    })}<div class="nw-press__actions" data-band="dark">${btn({
      variant: 'solid',
      label: 'Copy',
      ic: 'copy',
      attrs: `data-copy-img="${PHOTOS}${esc(p.file)}" aria-label="Copy ${esc(p.title)}"`,
      iconFirst: true
    })}${btn({
      variant: 'outline',
      label: 'Download',
      ic: 'download',
      tag: 'a',
      attrs: `href="${PHOTOS}${esc(p.file)}" download aria-label="Download ${esc(p.title)}"`,
      iconFirst: true
    })}</div></div><figcaption class="nw-tile__cap"><span class="nw-tile__title">${esc(p.title)}</span><span class="nw-caption">Photo: credit to come${tbc(!p.credit, 'Placeholder')}</span></figcaption></figure>`).join('');
    $$('[data-copy-img]').forEach(b => b.addEventListener('click', async () => {
      const url = new URL(b.dataset.copyImg, location.href).href;
      try {
        const img = await new Promise((res, rej) => {
          const i = new Image();
          i.onload = () => res(i);
          i.onerror = rej;
          i.src = url;
        });
        const c = Object.assign(document.createElement('canvas'), {
          width: img.naturalWidth,
          height: img.naturalHeight
        });
        c.getContext('2d').drawImage(img, 0, 0);
        const blob = await new Promise(r => c.toBlob(r, 'image/png'));
        await navigator.clipboard.write([new ClipboardItem({
          'image/png': blob
        })]);
        flash(b, true);
      } catch (e) {
        try {
          await navigator.clipboard.writeText(url);
          flash(b, true, 'Link copied');
        } catch (e2) {
          flash(b, false);
        }
      }
    }));
  };
  R.about = D => {
    $('[data-render="bio-long"]').innerHTML = D.bio.long.map(p => `<p>${esc(p.text)}${tbc(p.confirm)}</p>`).join('');
    $('[data-render="about-photo"]').innerHTML = photo('IMG_7371.jpg', {
      alt: 'Portrait of Natalie Wong'
    });
    $('[data-render="timeline"]').innerHTML = D.timeline.map(t => `<li class="timeline__step" data-fx="001-reveal-on-scroll"><span class="nw-label">${esc(t.label)}</span><h3 class="timeline__place">${esc(t.place)}</h3><ul class="nw-cone-list nw-small">${t.items.map(x => `<li><span>${esc(x)}</span></li>`).join('')}</ul></li>`).join('');
    const T = D.teachers;
    $('[data-render="teacher-current"]').innerHTML = `<span class="nw-label">Teacher</span><p class="nw-title-3">${esc(T.current.name)}</p><p class="nw-dim">${esc(T.current.role)}</p>`;
    $('[data-render="teachers"]').innerHTML = T.others.map(n => `<li><span>${esc(n)}</span></li>`).join('');
    if (T.confirm) $('[data-render="teachers-meta"]').innerHTML = tbc(true);
    $('[data-render="repertoire"]').innerHTML = D.repertoire.map((g, i) => `<details class="nw-acc__item"${i === 0 ? ' open' : ''}><summary class="nw-acc__sum"><span class="nw-acc__title">${esc(g.group)}</span>${icon('plus')}${icon('minus')}</summary><div class="nw-acc__body"><ul class="nw-cone-list">${g.items.map(w => `<li><span>${work(w)}${tbc(w.placeholder, 'Placeholder')}</span></li>`).join('')}</ul></div></details>`).join('');
    // Biographies with copy (hook 082)
    const versions = {
      short: [D.bio.short],
      long: D.bio.long.map(p => p.text)
    };
    const box = $('[data-render="bios"]');
    const text = $('[data-bio="text"]', box),
      meta = $('[data-bio="meta"]', box);
    let mode = 'short';
    const paint = () => {
      text.innerHTML = versions[mode].map(p => `<p>${esc(p)}</p>`).join('');
      const words = versions[mode].join(' ').split(/\s+/).length;
      meta.textContent = `${mode === 'short' ? 'Short' : 'Long'} biography · ${words} words`;
      $$('.nw-seg__btn', box).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.bio === mode)));
    };
    box.addEventListener('click', async e => {
      const s = e.target.closest('[data-bio="short"],[data-bio="long"]');
      if (s) {
        mode = s.dataset.bio;
        paint();
        return;
      }
      const c = e.target.closest('[data-bio="copy"]');
      if (c) {
        const v = versions[mode];
        flash(c, await copyRich(v.map(p => `<p>${esc(p)}</p>`).join(''), v.join('\n\n')));
      }
    });
    paint();
  };
  R.contact = D => {
    const form = $('#contact-form');
    if (!form) return;
    const b = $('[type="submit"]', form),
      status = $('[data-form="status"]');
    const setBtn = (state, label, ic) => {
      b.dataset.state = state;
      $('.nw-btn__label', b).textContent = label;
      $('.nw-icon', b).className = `nw-icon nw-i-${ic}`;
      b.disabled = state === 'loading';
    };
    const say = (ic, msg) => {
      status.hidden = false;
      status.innerHTML = `${icon(ic)}<span>${msg}</span>`;
    };
    const validate = () => {
      let ok = true;
      $$('.nw-field', form).forEach(f => {
        const i = $('.nw-field__input', f);
        const bad = !i.checkValidity();
        f.classList.toggle('is-invalid', bad);
        i.setAttribute('aria-invalid', String(bad));
        if (bad && ok) {
          i.focus();
          ok = false;
        }
      });
      return ok;
    };
    $$('.nw-field__input', form).forEach(i => i.addEventListener('blur', () => {
      if (i.value) {
        const bad = !i.checkValidity();
        i.closest('.nw-field').classList.toggle('is-invalid', bad);
        i.setAttribute('aria-invalid', String(bad));
      }
    }));
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!validate()) {
        say('alert', 'Please check the marked fields.');
        return;
      }
      setBtn('loading', 'Sending', 'loader');
      status.hidden = true;
      try {
        if (/PLACEHOLDER/.test(D.site.formEndpoint)) {
          await new Promise(r => setTimeout(r, 900));
          throw new Error('placeholder');
        }
        const r = await fetch(D.site.formEndpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json'
          },
          body: new FormData(form)
        });
        if (!r.ok) throw new Error(r.status);
        setBtn('success', 'Sent', 'check');
        say('check', 'Thank you. Natalie will reply by email.');
        form.reset();
      } catch (err) {
        setBtn('error', 'Try again', 'alert');
        say('alert', err.message === 'placeholder' ? 'The form is not connected yet (placeholder address). Please email directly.' : 'The message did not send. Please try again or email directly.');
      }
    });
  };

  /* Boot */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-ics]');
    if (b && window.__NW) downloadIcs(window.__NW.performances.find(p => p.id === b.dataset.ics));
  });
  initNav();
  const page = document.body.dataset.page;
  fetch('data.json').then(r => r.json()).then(D => {
    window.__NW = D;
    R.common(D);
    R[page]?.(D);
    wireImages();
  }).catch(err => {
    console.error('data.json could not be loaded', err);
    wireImages();
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "site/site.js", error: String((e && e.message) || e) }); }

__ds_ns.Accordion = __ds_scope.Accordion;

__ds_ns.BioBlock = __ds_scope.BioBlock;

__ds_ns.HighlightCard = __ds_scope.HighlightCard;

__ds_ns.PerformanceRow = __ds_scope.PerformanceRow;

__ds_ns.SectionHeader = __ds_scope.SectionHeader;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.DraftMarker = __ds_scope.DraftMarker;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Monogram = __ds_scope.Monogram;

__ds_ns.StringDivider = __ds_scope.StringDivider;

__ds_ns.Wordmark = __ds_scope.Wordmark;

__ds_ns.Segmented = __ds_scope.Segmented;

__ds_ns.TextField = __ds_scope.TextField;

__ds_ns.AudioCard = __ds_scope.AudioCard;

__ds_ns.GalleryTile = __ds_scope.GalleryTile;

__ds_ns.Lightbox = __ds_scope.Lightbox;

__ds_ns.PhotoFrame = __ds_scope.PhotoFrame;

__ds_ns.PressPhotoTile = __ds_scope.PressPhotoTile;

__ds_ns.VideoCard = __ds_scope.VideoCard;

__ds_ns.MobileMenu = __ds_scope.MobileMenu;

__ds_ns.SiteFooter = __ds_scope.SiteFooter;

__ds_ns.SiteNav = __ds_scope.SiteNav;

})();
