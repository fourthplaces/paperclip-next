// Generated from packages/pc-dom/src/index.ts — Canonical zero-dependency Paperclip Direct-DOM runtime (pc-dom.mjs).

// ../paperclip-next/packages/pc-dom/src/targets.ts
var targetAdapters = /* @__PURE__ */ new Map();
function registerTargetAdapter(target, adapter, opts) {
  const entry = { adapter, family: opts?.family };
  targetAdapters.set(target, entry);
  return () => {
    if (targetAdapters.get(target) === entry) {
      targetAdapters.delete(target);
    }
  };
}
function createTargetRegistry() {
  const entries = /* @__PURE__ */ new Map();
  return {
    register(key, adapter, opts) {
      const entry = { adapter, family: opts?.family };
      entries.set(key, entry);
      return () => {
        if (entries.get(key) === entry) {
          entries.delete(key);
        }
      };
    },
    resolve(target, component) {
      return entries.get(`${target}:${component}`) ?? entries.get(target) ?? null;
    },
    has(key) {
      return entries.has(key);
    },
    keys() {
      return Array.from(entries.keys());
    },
    clear() {
      entries.clear();
    }
  };
}
var NOOP_MOUNT_SLOT = (_name, _outlet) => () => {
};
function isLiveSlotChild(v) {
  return v !== null && typeof v === "object" && "root" in v && typeof v.update === "function" && typeof v.destroy === "function";
}
function createLiveSlotProjector(factories, initialProps, onDiagnostic, meta) {
  let latestProps = initialProps ? { ...initialProps } : void 0;
  let disposed = false;
  let nextGen = 1;
  const active = /* @__PURE__ */ new Map();
  const detachEntry = (name, entry) => {
    active.delete(name);
    if (entry.child) {
      try {
        entry.child.destroy();
      } catch (err) {
        onDiagnostic?.({
          kind: "destroy-error",
          target: meta?.target ?? "",
          component: meta?.component ?? "",
          message: `Slot "${name}" child destroy threw`,
          error: err
        });
      }
    }
    for (let i = 0; i < entry.inserted.length; i++) {
      const n = entry.inserted[i];
      if (n.parentNode) n.parentNode.removeChild(n);
    }
    entry.inserted.length = 0;
  };
  return {
    mountSlot(name, outlet) {
      if (disposed) return () => {
      };
      const factory = factories[name];
      if (!factory) return () => {
      };
      if (active.has(name)) {
        const msg = `Duplicate active outlet attachment for slot "${name}" (only 1 active outlet per named slot is permitted)`;
        if (onDiagnostic) {
          onDiagnostic({
            kind: "duplicate-slot-outlet",
            target: meta?.target ?? "",
            component: meta?.component ?? "",
            message: msg
          });
          return () => {
          };
        }
        throw new Error(msg);
      }
      const produced = factory(latestProps);
      const child = isLiveSlotChild(produced) ? produced : null;
      const node = child ? child.root : produced;
      const inserted = [];
      if (node.nodeType === 11) {
        let ch = node.firstChild;
        while (ch) {
          inserted.push(ch);
          ch = ch.nextSibling;
        }
        outlet.appendChild(node);
      } else {
        inserted.push(node);
        outlet.appendChild(node);
      }
      const gen = nextGen++;
      const entry = { gen, outlet, inserted, child };
      active.set(name, entry);
      return () => {
        const cur = active.get(name);
        if (!cur || cur.gen !== gen) return;
        detachEntry(name, cur);
      };
    },
    update(nextProps) {
      if (disposed || !nextProps) return;
      latestProps = latestProps ? { ...latestProps, ...nextProps } : { ...nextProps };
      for (const entry of active.values()) {
        if (entry.child) {
          entry.child.update(nextProps);
        }
      }
    },
    destroy() {
      if (disposed) return;
      disposed = true;
      for (const [name, entry] of Array.from(active.entries())) {
        detachEntry(name, entry);
      }
      active.clear();
    }
  };
}
function createSlotProjector(factories) {
  return createLiveSlotProjector(factories).mountSlot;
}
function adaptBackingComponent(mountFn) {
  return (el, spec) => {
    const mode = spec.renderMode ?? "preview";
    const ctx = {
      el,
      renderMode: mode,
      mountSlot: (name, outletEl) => (spec.mountSlot ?? NOOP_MOUNT_SLOT)(name, outletEl),
      emit: (event, payload) => spec.emit?.(event, payload),
      setVariant: (name, active) => {
        el.classList?.toggle?.(`v-${name}`, active);
      },
      getSiblingRects: () => []
    };
    const res = mountFn(ctx, spec.params, {});
    if (typeof res === "function") {
      return {
        update() {
        },
        destroy() {
          res();
        }
      };
    }
    return {
      update(nextParams, nextMode) {
        if (nextMode) ctx.renderMode = nextMode;
        res?.update?.(nextParams, {}, ctx.renderMode);
      },
      snapshot: res?.snapshot ? () => res.snapshot() : void 0,
      restore: res?.restore ? (s) => res.restore(s) : void 0,
      destroy() {
        res?.unmount?.();
      }
    };
  };
}
function setControlDisabled(el, disabled) {
  if (!el) return;
  const tag = (el.tagName || "").toUpperCase();
  if (tag === "BUTTON" || tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA" || tag === "FIELDSET") {
    el.disabled = disabled;
  }
  if (disabled) {
    el.setAttribute?.("aria-disabled", "true");
    el.setAttribute?.("data-disabled", "true");
  } else {
    el.removeAttribute?.("aria-disabled");
    el.removeAttribute?.("data-disabled");
  }
}
function mountTarget(el, spec) {
  const resolved = spec.registry ? spec.registry.resolve(spec.target, spec.component) : targetAdapters.get(`${spec.target}:${spec.component}`) ?? targetAdapters.get(spec.component) ?? targetAdapters.get(spec.target) ?? null;
  if (!resolved) {
    spec.onDiagnostic?.({
      kind: "missing-adapter",
      target: spec.target,
      component: spec.component,
      message: `No target adapter registered for "${spec.target}:${spec.component}"`
    });
    return null;
  }
  let status = "initializing";
  let destroyed = false;
  const normalized = {
    ...spec,
    renderMode: spec.renderMode ?? "preview",
    mountSlot: spec.mountSlot ?? NOOP_MOUNT_SLOT
  };
  let inner = null;
  try {
    inner = resolved.adapter(el, normalized) ?? null;
    status = "mounted";
  } catch (err) {
    status = "failed";
    spec.onDiagnostic?.({
      kind: "mount-error",
      target: spec.target,
      component: spec.component,
      message: `Target adapter "${spec.target}:${spec.component}" failed during mount`,
      error: err
    });
    return null;
  }
  if (!inner) return null;
  const family = inner.family ?? resolved.family;
  return {
    get family() {
      return family;
    },
    get status() {
      return status;
    },
    update(params, renderMode, themeRevision) {
      if (destroyed || status === "failed") return;
      try {
        inner.update(params, renderMode, themeRevision);
      } catch (err) {
        status = "failed";
        spec.onDiagnostic?.({
          kind: "update-error",
          target: spec.target,
          component: spec.component,
          message: `Target adapter "${spec.target}:${spec.component}" failed during update`,
          error: err
        });
      }
    },
    dispatchCue: inner.dispatchCue ? (cue) => {
      if (destroyed || status === "failed") return;
      inner.dispatchCue(cue);
    } : void 0,
    snapshot: inner.snapshot ? () => destroyed ? void 0 : inner.snapshot() : void 0,
    restore: inner.restore ? (state) => {
      if (!destroyed) inner.restore(state);
    } : void 0,
    destroy() {
      if (destroyed) return;
      destroyed = true;
      status = "disposed";
      try {
        inner.destroy();
      } catch (err) {
        spec.onDiagnostic?.({
          kind: "destroy-error",
          target: spec.target,
          component: spec.component,
          message: `Target adapter "${spec.target}:${spec.component}" failed during destroy`,
          error: err
        });
      }
    }
  };
}

// ../paperclip-next/packages/pc-dom/src/slots.ts
var SVG_NS = "http://www.w3.org/2000/svg";
function tpl(html, isSvg = false) {
  let cached = null;
  return () => {
    if (!cached) {
      const t = document.createElement("template");
      if (isSvg) {
        const trimmed = html.trimStart();
        if (trimmed.startsWith("<svg")) {
          t.innerHTML = trimmed;
          cached = t.content.firstChild;
        } else {
          t.innerHTML = `<svg xmlns="${SVG_NS}">${html}</svg>`;
          cached = t.content.firstChild?.firstChild ?? null;
        }
      } else {
        t.innerHTML = html;
        cached = t.content.firstChild;
      }
    }
    return cached.cloneNode(true);
  };
}
function tplFrag(html) {
  let cached = null;
  return () => {
    if (!cached) {
      const t = document.createElement("template");
      t.innerHTML = html;
      cached = t.content;
    }
    return cached.cloneNode(true);
  };
}
function first(node) {
  return node.firstChild;
}
function next(node, count = 1) {
  let cur = node;
  for (let i = 0; i < count && cur; i++) {
    cur = cur.nextSibling;
  }
  return cur;
}
var SAFE_DATA_IMG_RE = /^data:image\/(png|jpe?g|webp|gif|avif);base64,[a-z0-9+/=\s]+$/i;
var SAFE_HTTP_RE = /^https?:/i;
var SAFE_NAV_SCHEME_RE = /^(https?:|mailto:|tel:|\/(?![/\\])|#|\.\.?\/)/i;
var SAFE_REL_PATH_RE = /^(\/(?![/\\])|\.\.?\/)/;
function safeUrl(raw, destination = "any") {
  if (raw == null) return "about:blank";
  const cleaned = String(raw).replace(/[\u0000-\u001F\u007F]+/g, "").trim();
  if (!cleaned || /^(?:\/\/|\/\\|\\)/.test(cleaned)) return "about:blank";
  const isDataImg = SAFE_DATA_IMG_RE.test(cleaned);
  const isHttp = SAFE_HTTP_RE.test(cleaned);
  const colonIdx = cleaned.indexOf(":");
  const slashIdx = cleaned.indexOf("/");
  const isPlainRelative = colonIdx === -1 || slashIdx !== -1 && slashIdx < colonIdx;
  if (destination === "navigation") {
    if (SAFE_NAV_SCHEME_RE.test(cleaned) || isPlainRelative) return cleaned;
    return "about:blank";
  }
  if (destination === "image") {
    if (isHttp || isDataImg || SAFE_REL_PATH_RE.test(cleaned) || isPlainRelative) return cleaned;
    return "about:blank";
  }
  if (destination === "bundledAsset") {
    if (isDataImg || SAFE_REL_PATH_RE.test(cleaned) || isPlainRelative) return cleaned;
    return "about:blank";
  }
  if (SAFE_NAV_SCHEME_RE.test(cleaned) || isDataImg || isPlainRelative) {
    return cleaned;
  }
  return "about:blank";
}
function faultBoundary(slot, mountFn, onError) {
  try {
    return mountFn();
  } catch (err) {
    onError?.(err);
    slot.clearRaw();
    const box = document.createElement("div");
    box.setAttribute("role", "alert");
    box.setAttribute("data-pc-fault", "true");
    box.textContent = err instanceof Error ? err.message : String(err);
    slot.insertBeforeEnd(box);
    return null;
  }
}
function createSlot(start, end, hasFallback = true, soleChild = false) {
  let fallbackNodes = null;
  let capturedFallback = !hasFallback;
  let showingFallback = hasFallback;
  let ownedText = null;
  function captureFallbackIfNeeded() {
    if (capturedFallback) return;
    capturedFallback = true;
    const nodes = [];
    let cur = start.nextSibling;
    while (cur && cur !== end) {
      const nxt = cur.nextSibling;
      cur.parentNode?.removeChild(cur);
      nodes.push(cur);
      cur = nxt;
    }
    if (nodes.length > 0) {
      fallbackNodes = nodes;
    }
  }
  function removeBetween() {
    let cur = start.nextSibling;
    while (cur && cur !== end) {
      const nxt = cur.nextSibling;
      cur.parentNode?.removeChild(cur);
      cur = nxt;
    }
    ownedText = null;
  }
  function restoreFallback() {
    removeBetween();
    if (fallbackNodes && end.parentNode) {
      for (let i = 0; i < fallbackNodes.length; i++) {
        end.parentNode.insertBefore(fallbackNodes[i], end);
      }
    }
    showingFallback = true;
  }
  function clearRaw() {
    captureFallbackIfNeeded();
    removeBetween();
    showingFallback = false;
  }
  function clear() {
    if (showingFallback) return;
    restoreFallback();
  }
  function set(value) {
    if (value === void 0 || value === null || value === false) {
      clear();
      return;
    }
    captureFallbackIfNeeded();
    if (typeof value === "string" || typeof value === "number") {
      const str = String(value);
      if (ownedText && ownedText.parentNode === end.parentNode) {
        if (ownedText.data !== str) ownedText.data = str;
      } else {
        removeBetween();
        ownedText = document.createTextNode(str);
        end.parentNode?.insertBefore(ownedText, end);
      }
      showingFallback = false;
      return;
    }
    removeBetween();
    if (Array.isArray(value)) {
      for (const n of value) {
        if (n instanceof Node) end.parentNode?.insertBefore(n, end);
        else if (n != null) end.parentNode?.insertBefore(document.createTextNode(String(n)), end);
      }
    } else if (typeof Node !== "undefined" && value instanceof Node) {
      end.parentNode?.insertBefore(value, end);
    } else {
      ownedText = document.createTextNode(String(value));
      end.parentNode?.insertBefore(ownedText, end);
    }
    showingFallback = false;
  }
  function insertBeforeEnd(node) {
    captureFallbackIfNeeded();
    showingFallback = false;
    end.parentNode?.insertBefore(node, end);
  }
  function destroy() {
    removeBetween();
    fallbackNodes = null;
  }
  return {
    start,
    end,
    soleChild,
    get parent() {
      return end.parentNode;
    },
    set,
    clear,
    clearRaw,
    insertBeforeEnd,
    destroy
  };
}

// ../paperclip-next/packages/pc-dom/src/scheduler.ts
function createScheduler(onError) {
  const dirty = /* @__PURE__ */ new Set();
  const postHooks = /* @__PURE__ */ new Set();
  let scheduled = false;
  let flushing = false;
  const reportError = (err) => {
    if (onError) onError(err);
    else if (typeof console !== "undefined" && typeof console.error === "function") {
      console.error("[pc-dom] flush error:", err);
    }
  };
  function flushSync() {
    if (flushing) return;
    flushing = true;
    scheduled = false;
    try {
      while (dirty.size > 0 || postHooks.size > 0) {
        if (dirty.size > 0) {
          const batch = Array.from(dirty).sort((a, b) => a.depth - b.depth);
          dirty.clear();
          for (let i = 0; i < batch.length; i++) {
            const task = batch[i];
            if (!task.alive || !task.preFlush) continue;
            try {
              task.preFlush();
            } catch (err) {
              reportError(err);
            }
          }
          for (let i = 0; i < batch.length; i++) {
            const task = batch[i];
            if (!task.alive) continue;
            try {
              task.flush();
            } catch (err) {
              reportError(err);
            }
            if (dirty.size > 0 && i + 1 < batch.length) {
              for (let j = i + 1; j < batch.length; j++) {
                if (batch[j].alive) dirty.add(batch[j]);
              }
              break;
            }
          }
          if (dirty.size > 0) continue;
        }
        if (postHooks.size > 0) {
          const hooks = Array.from(postHooks);
          postHooks.clear();
          for (let i = 0; i < hooks.length; i++) {
            try {
              hooks[i].read?.();
            } catch (err) {
              reportError(err);
            }
          }
          for (let i = 0; i < hooks.length; i++) {
            try {
              hooks[i].write?.();
            } catch (err) {
              reportError(err);
            }
          }
        }
      }
    } finally {
      flushing = false;
    }
  }
  function schedule(task) {
    if (!task.alive) return;
    dirty.add(task);
    if (!scheduled && !flushing) {
      scheduled = true;
      queueMicrotask(flushSync);
    }
  }
  function schedulePost(hook) {
    postHooks.add(hook);
    if (!scheduled && !flushing) {
      scheduled = true;
      queueMicrotask(flushSync);
    }
  }
  return {
    schedule,
    schedulePost,
    flushSync,
    get pendingCount() {
      return dirty.size + postHooks.size;
    }
  };
}

// ../paperclip-next/packages/pc-dom/src/interaction.ts
function unmountWithExit(handle, onFinished) {
  if (handle.hasExitAnimation === false) {
    handle.destroy();
    onFinished?.();
    return { cancel() {
    } };
  }
  const el = handle.root;
  let cancelled = false;
  let finished = false;
  let timer = null;
  const finalize = () => {
    if (finished || cancelled) return;
    finished = true;
    el.removeEventListener("transitionend", onEnd);
    el.removeEventListener("animationend", onEnd);
    if (timer !== null) clearTimeout(timer);
    handle.destroy();
    onFinished?.();
  };
  const onEnd = (ev) => {
    if (ev.target === el) finalize();
  };
  el.setAttribute("data-pc-exiting", "");
  el.classList.add("v-exiting");
  let maxMs = 0;
  if (typeof getComputedStyle === "function") {
    const cs = getComputedStyle(el);
    const parseList = (raw) => {
      if (!raw) return [0];
      return raw.split(",").map((part) => {
        const s = part.trim();
        return s.endsWith("ms") ? parseFloat(s) || 0 : s.endsWith("s") ? (parseFloat(s) || 0) * 1e3 : 0;
      });
    };
    const parseMaxCombined = (durRaw, delayRaw) => {
      const durs = parseList(durRaw);
      const delays = parseList(delayRaw);
      let m = 0;
      for (let i = 0; i < durs.length; i++) {
        const dur = durs[i];
        if (dur > 0) {
          const total = dur + Math.max(0, delays[i % delays.length] ?? 0);
          if (total > m) m = total;
        }
      }
      return m;
    };
    maxMs = Math.max(
      parseMaxCombined(cs.transitionDuration, cs.transitionDelay),
      parseMaxCombined(cs.animationDuration, cs.animationDelay)
    );
  }
  if (maxMs <= 0) {
    finalize();
  } else {
    el.addEventListener("transitionend", onEnd);
    el.addEventListener("animationend", onEnd);
    timer = setTimeout(finalize, maxMs + 50);
  }
  return {
    cancel() {
      cancelled = true;
      el.removeEventListener("transitionend", onEnd);
      el.removeEventListener("animationend", onEnd);
      if (timer !== null) clearTimeout(timer);
      el.removeAttribute("data-pc-exiting");
      el.classList.remove("v-exiting");
    }
  };
}
function bindInput(el, opts) {
  const field = el;
  let composing = false;
  let focused = false;
  let dirty = false;
  let settled = false;
  let committedValue = String(field.value ?? "");
  let lastEmittedValue = null;
  const onFocus = () => {
    focused = true;
    settled = false;
    lastEmittedValue = null;
  };
  const onCompStart = () => {
    composing = true;
    settled = false;
  };
  const onCompEnd = (ev) => {
    composing = false;
    dirty = true;
    settled = false;
    lastEmittedValue = field.value;
    opts.onInput?.(field.value, ev);
    opts.flushSync?.();
  };
  const onInputEv = (ev) => {
    if (composing) return;
    dirty = true;
    settled = false;
    lastEmittedValue = field.value;
    opts.onInput?.(field.value, ev);
    opts.flushSync?.();
  };
  const onChangeEv = (ev) => {
    if (composing) return;
    opts.onChange?.(field.value, ev);
    opts.flushSync?.();
  };
  const onKeyDown = (ev) => {
    const kev = ev;
    if (composing || kev.isComposing || kev.keyCode === 229) {
      return;
    }
    const isTextarea = field.tagName === "TEXTAREA";
    if (kev.key === "Enter" && (!isTextarea || !kev.shiftKey)) {
      if ((kev.metaKey || kev.ctrlKey) && opts.onAltEnter) {
        kev.preventDefault();
        kev.stopPropagation();
        settled = true;
        opts.onAltEnter(field.value, ev);
        opts.flushSync?.();
      } else if (opts.onEnter) {
        kev.preventDefault();
        kev.stopPropagation();
        settled = true;
        opts.onEnter(field.value, ev);
        opts.flushSync?.();
      } else if (!isTextarea && opts.onCommit) {
        kev.preventDefault();
        dirty = false;
        settled = true;
        committedValue = field.value;
        opts.onCommit(field.value, ev);
        opts.flushSync?.();
      }
    } else if (kev.key === "," && (kev.metaKey || kev.ctrlKey) && opts.onSettings) {
      kev.preventDefault();
      kev.stopPropagation();
      opts.onSettings(ev);
      opts.flushSync?.();
    } else if (kev.key === "ArrowDown" && opts.onMoveNext) {
      kev.preventDefault();
      opts.onMoveNext(ev);
      opts.flushSync?.();
    } else if (kev.key === "ArrowUp" && opts.onMovePrev) {
      kev.preventDefault();
      opts.onMovePrev(ev);
      opts.flushSync?.();
    } else if (kev.key === "Tab" && !kev.shiftKey && opts.onTab) {
      kev.preventDefault();
      kev.stopPropagation();
      opts.onTab(ev);
      opts.flushSync?.();
    } else if (kev.key === "Escape") {
      if (opts.onCancel) {
        kev.preventDefault();
        kev.stopPropagation();
        dirty = false;
        settled = true;
        field.value = committedValue;
        opts.onCancel(ev);
        opts.flushSync?.();
      }
    }
  };
  const onBlur = (ev) => {
    focused = false;
    if (settled) {
      dirty = false;
      return;
    }
    if (opts.onCommit && dirty) {
      dirty = false;
      settled = true;
      committedValue = field.value;
      opts.onCommit(field.value, ev);
      opts.flushSync?.();
    } else if (opts.onBlur && !composing) {
      dirty = false;
      settled = true;
      opts.onBlur(ev);
      opts.flushSync?.();
    }
  };
  const needsKeyDown = Boolean(
    opts.onCommit || opts.onEnter || opts.onAltEnter || opts.onCancel || opts.onMoveNext || opts.onMovePrev || opts.onTab || opts.onSettings
  );
  field.addEventListener("focus", onFocus);
  field.addEventListener("compositionstart", onCompStart);
  field.addEventListener("compositionend", onCompEnd);
  if (opts.onInput || opts.onCommit) field.addEventListener("input", onInputEv);
  if (opts.onChange) field.addEventListener("change", onChangeEv);
  if (needsKeyDown) field.addEventListener("keydown", onKeyDown);
  if (opts.onCommit || opts.onBlur) field.addEventListener("blur", onBlur);
  return {
    syncValue(next2) {
      const s = next2 ?? "";
      if (!focused && !dirty) {
        committedValue = s;
      }
      if (composing) return;
      if (focused && lastEmittedValue !== null && s === lastEmittedValue && field.value !== s) {
        return;
      }
      if (field.value !== s) {
        field.value = s;
      }
    },
    destroy() {
      field.removeEventListener("focus", onFocus);
      field.removeEventListener("compositionstart", onCompStart);
      field.removeEventListener("compositionend", onCompEnd);
      if (opts.onInput || opts.onCommit) field.removeEventListener("input", onInputEv);
      if (opts.onChange) field.removeEventListener("change", onChangeEv);
      if (needsKeyDown) field.removeEventListener("keydown", onKeyDown);
      if (opts.onCommit || opts.onBlur) field.removeEventListener("blur", onBlur);
    }
  };
}
function focusAutofocus(root) {
  const stack = [root];
  while (stack.length > 0) {
    const cur = stack.pop();
    if (cur instanceof Element) {
      if (cur.hasAttribute("autofocus") && typeof cur.focus === "function") {
        cur.focus({ preventScroll: true });
        if (typeof cur.select === "function") {
          cur.select();
        }
        return true;
      }
      for (let c = cur.lastChild; c; c = c.previousSibling) {
        stack.push(c);
      }
    }
  }
  return false;
}
var topLayerStack = [];
var globalKeyListenerAttached = false;
function nodeInside(container, target) {
  if (!target) return false;
  if (typeof container.contains === "function") return container.contains(target);
  let cur = target;
  while (cur) {
    if (cur === container) return true;
    cur = cur.parentNode;
  }
  return false;
}
function handleTopLayerPointerDown(ev) {
  if (topLayerStack.length === 0) return;
  const top = topLayerStack[topLayerStack.length - 1];
  if (!top.dismissOnOutsidePointer || !top.armed) return;
  const target = ev.target ?? null;
  if (target && !nodeInside(top.el, target)) {
    top.onDismiss();
  }
}
function handleTopLayerKeyDown(ev) {
  if (topLayerStack.length === 0) return;
  if (ev.isComposing || ev.defaultPrevented) return;
  const top = topLayerStack[topLayerStack.length - 1];
  if (ev.key === "Escape") {
    ev.preventDefault();
    ev.stopPropagation();
    top.onDismiss();
  } else if (ev.key === "Tab" && top.trapFocus) {
    const focusables = collectFocusables(top.el);
    if (focusables.length === 0) return;
    const firstEl = focusables[0];
    const lastEl = focusables[focusables.length - 1];
    const rootNode = typeof top.el.getRootNode === "function" ? top.el.getRootNode() : null;
    const active = (rootNode && "activeElement" in rootNode ? rootNode.activeElement : null) ?? document.activeElement;
    const inside = nodeInside(top.el, active);
    if (!inside) {
      ev.preventDefault();
      ev.stopPropagation();
      (ev.shiftKey ? lastEl : firstEl).focus();
    } else if (ev.shiftKey && active === firstEl) {
      ev.preventDefault();
      ev.stopPropagation();
      lastEl.focus();
    } else if (!ev.shiftKey && active === lastEl) {
      ev.preventDefault();
      ev.stopPropagation();
      firstEl.focus();
    } else {
      ev.stopPropagation();
    }
  }
}
function isHiddenNode(el) {
  if (el.hidden || el.hasAttribute("inert")) return true;
  if (el.style?.display === "none" || el.style?.visibility === "hidden") return true;
  if (typeof getComputedStyle === "function") {
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") return true;
  }
  return false;
}
function collectFocusables(root) {
  const out = [];
  const walk = (node) => {
    if (node instanceof HTMLElement) {
      if (isHiddenNode(node)) return;
      const tag = node.tagName;
      const disabled = node.disabled;
      if (!disabled && (tag === "BUTTON" || tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA" || tag === "A" && node.hasAttribute("href") || node.tabIndex >= 0)) {
        out.push(node);
      }
      for (let c = node.firstChild; c; c = c.nextSibling) walk(c);
    }
  };
  walk(root);
  return out;
}
function pushTopLayer(el, opts) {
  const prevFocus = opts.restoreFocus !== false && typeof document !== "undefined" ? document.activeElement : null;
  const entry = {
    el,
    onDismiss: opts.onDismiss,
    prevFocus,
    trapFocus: Boolean(opts.trapFocus),
    dismissOnOutsidePointer: Boolean(opts.dismissOnOutsidePointer),
    armed: false
  };
  queueMicrotask(() => {
    entry.armed = true;
  });
  topLayerStack.push(entry);
  if (!globalKeyListenerAttached && typeof document !== "undefined") {
    document.addEventListener("keydown", handleTopLayerKeyDown, false);
    document.addEventListener("pointerdown", handleTopLayerPointerDown, false);
    globalKeyListenerAttached = true;
  }
  return () => {
    entry.armed = false;
    const idx = topLayerStack.indexOf(entry);
    const wasTop = idx === topLayerStack.length - 1;
    if (idx !== -1) topLayerStack.splice(idx, 1);
    if (topLayerStack.length === 0 && globalKeyListenerAttached && typeof document !== "undefined") {
      document.removeEventListener("keydown", handleTopLayerKeyDown, false);
      document.removeEventListener("pointerdown", handleTopLayerPointerDown, false);
      globalKeyListenerAttached = false;
    }
    const prev = entry.prevFocus;
    if (wasTop && prev && prev.isConnected !== false && typeof prev.focus === "function") {
      prev.focus({ preventScroll: true });
    }
  };
}
function positionPopover(popoverEl, anchorEl, gap = 6) {
  const anchor = anchorEl.getBoundingClientRect();
  const pop = popoverEl.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const margin = 8;
  let top = anchor.bottom + gap;
  if (top + pop.height > vh - margin && anchor.top - gap - pop.height >= margin) {
    top = anchor.top - gap - pop.height;
  }
  let left = anchor.left;
  if (left + pop.width > vw - margin) {
    left = Math.max(margin, vw - pop.width - margin);
  }
  left = Math.max(margin, left);
  top = Math.max(margin, top);
  popoverEl.style.position = "fixed";
  popoverEl.style.left = `${Math.round(left)}px`;
  popoverEl.style.top = `${Math.round(top)}px`;
}
function parentHtmlElement(el) {
  if (!el) return null;
  if (el.parentElement) return el.parentElement;
  const p = el.parentNode;
  return p && (p.nodeType === 1 || typeof p.style === "object") ? p : null;
}
function scrollElementWithinNearestContainer(el) {
  if (typeof el.getBoundingClientRect !== "function") return false;
  const gcs = typeof getComputedStyle === "function" ? getComputedStyle : null;
  let cur = parentHtmlElement(el);
  while (cur) {
    const style = gcs ? gcs(cur) : cur.style;
    const oy = style?.overflowY ?? "";
    const ox = style?.overflowX ?? "";
    const canY = cur.clientHeight > 0 && cur.scrollHeight > cur.clientHeight + 1 && (oy === "auto" || oy === "scroll" || oy === "overlay");
    const canX = cur.clientWidth > 0 && cur.scrollWidth > cur.clientWidth + 1 && (ox === "auto" || ox === "scroll" || ox === "overlay" || cur.getAttribute?.("role") === "tablist");
    if (canY || canX) {
      if (typeof cur.getBoundingClientRect !== "function") return false;
      const box = el.getBoundingClientRect();
      const bounds = cur.getBoundingClientRect();
      if (canY) {
        if (box.top < bounds.top) cur.scrollTop -= Math.ceil(bounds.top - box.top);
        else if (box.bottom > bounds.bottom) cur.scrollTop += Math.ceil(box.bottom - bounds.bottom);
      }
      if (canX) {
        if (box.left < bounds.left) cur.scrollLeft -= Math.ceil(bounds.left - box.left);
        else if (box.right > bounds.right) cur.scrollLeft += Math.ceil(box.right - bounds.right);
      }
      return true;
    }
    cur = parentHtmlElement(cur);
  }
  return false;
}
function scrollIntoViewNearest(el) {
  if (!el) return;
  const h = el;
  const run = () => {
    if (h.isConnected === false) return;
    if (scrollElementWithinNearestContainer(h)) return;
    if (typeof h.scrollIntoView === "function") {
      h.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  };
  if (h.isConnected === false) {
    queueMicrotask(run);
    return;
  }
  run();
}

// ../paperclip-next/packages/pc-dom/src/keyedList.ts
function lisIndices(arr) {
  const n = arr.length;
  const tails = [];
  const prev = new Int32Array(n).fill(-1);
  for (let i = 0; i < n; i++) {
    const val = arr[i];
    if (val < 0) continue;
    let lo = 0;
    let hi = tails.length;
    while (lo < hi) {
      const mid = lo + hi >> 1;
      if (arr[tails[mid]] < val) lo = mid + 1;
      else hi = mid;
    }
    if (lo > 0) prev[i] = tails[lo - 1];
    tails[lo] = i;
  }
  const out = new Array(tails.length);
  let k = tails.length ? tails[tails.length - 1] : -1;
  for (let i = tails.length - 1; i >= 0; i--) {
    out[i] = k;
    k = prev[k];
  }
  return out;
}
function matchAndDispatchDelegate(ev, parentEl, handlers, lookup) {
  const path = typeof ev.composedPath === "function" ? ev.composedPath() : [ev.target];
  let matchedRec;
  let hitIdx = -1;
  for (let i = 0; i < path.length; i++) {
    const n = path[i];
    if (n instanceof Element) {
      const rec = lookup(n);
      if (rec) {
        matchedRec = rec;
        hitIdx = i;
        break;
      }
    }
    if (n === parentEl) break;
  }
  if (!matchedRec) return false;
  let bestDepth = hitIdx + 1;
  const matched = [];
  for (let h = 0; h < handlers.length; h++) {
    const spec = handlers[h];
    if (spec.tag && spec.tag !== matchedRec.tag) continue;
    let depth = -1;
    if (!spec.port) {
      depth = hitIdx;
    } else {
      const portEl = matchedRec.handle.nodes[spec.port];
      if (!portEl) continue;
      for (let i = 0; i <= hitIdx; i++) {
        if (path[i] === portEl) {
          depth = i;
          break;
        }
      }
    }
    if (depth === -1) continue;
    if (depth < bestDepth) {
      bestDepth = depth;
      matched.length = 0;
      matched.push(spec);
    } else if (depth === bestDepth) {
      matched.push(spec);
    }
  }
  for (let i = 0; i < matched.length; i++) {
    matched[i].handler(matchedRec.item, ev, matchedRec.handle);
  }
  return matched.length > 0;
}
function attachDelegates(parentEl, delegates, lookup, cleanups) {
  if (!delegates || !parentEl) return;
  const commitHandlers = delegates.commit;
  const cancelHandlers = delegates.cancel;
  for (const [eventType, handlers] of Object.entries(delegates)) {
    if (eventType === "commit" || eventType === "cancel") continue;
    if (eventType === "pointerover" || eventType === "mouseover") {
      let lastHoveredId = null;
      const listener2 = (ev) => {
        const path = typeof ev.composedPath === "function" ? ev.composedPath() : [ev.target];
        let hitId = null;
        for (let i = 0; i < path.length; i++) {
          const n = path[i];
          if (n instanceof Element) {
            const rec = lookup(n);
            if (rec) {
              hitId = rec.key !== void 0 ? rec.key : rec.item;
              break;
            }
          }
          if (n === parentEl) break;
        }
        if (hitId === null) {
          lastHoveredId = null;
          return;
        }
        if (hitId === lastHoveredId) return;
        lastHoveredId = hitId;
        matchAndDispatchDelegate(ev, parentEl, handlers, lookup);
      };
      const onLeave = () => {
        lastHoveredId = null;
      };
      parentEl.addEventListener(eventType, listener2);
      parentEl.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        parentEl.removeEventListener(eventType, listener2);
        parentEl.removeEventListener("pointerleave", onLeave);
      });
      continue;
    }
    const listener = (ev) => {
      matchAndDispatchDelegate(ev, parentEl, handlers, lookup);
    };
    parentEl.addEventListener(eventType, listener);
    cleanups.push(() => parentEl.removeEventListener(eventType, listener));
  }
  if (commitHandlers || cancelHandlers) {
    let composingEl = null;
    const baseline = /* @__PURE__ */ new WeakMap();
    const getVal = (el) => el && typeof el.value === "string" ? el.value : null;
    const onCompStart = (ev) => {
      composingEl = ev.target;
    };
    const onCompEnd = (ev) => {
      if (composingEl === ev.target) composingEl = null;
    };
    const onFocusIn = (ev) => {
      if (ev.target instanceof Element) {
        const v = getVal(ev.target);
        if (v !== null) baseline.set(ev.target, v);
      }
    };
    const onKeyDown = (ev) => {
      const ke = ev;
      const t = ev.target;
      if (!(t instanceof Element) || composingEl === t || ke.isComposing) return;
      const val = getVal(t);
      if (val === null) return;
      if (ke.key === "Enter" && commitHandlers) {
        baseline.set(t, val);
        matchAndDispatchDelegate(ev, parentEl, commitHandlers, lookup);
      } else if (ke.key === "Escape") {
        const prev = baseline.get(t) ?? t.defaultValue ?? "";
        t.value = prev;
        baseline.set(t, prev);
        if (cancelHandlers) {
          matchAndDispatchDelegate(ev, parentEl, cancelHandlers, lookup);
        }
      }
    };
    const onFocusOut = (ev) => {
      if (!commitHandlers) return;
      const t = ev.target;
      if (!(t instanceof Element) || composingEl === t) return;
      const val = getVal(t);
      if (val === null) return;
      const prev = baseline.get(t) ?? t.defaultValue ?? "";
      if (val !== prev) {
        baseline.set(t, val);
        matchAndDispatchDelegate(ev, parentEl, commitHandlers, lookup);
      }
    };
    const onChange = (ev) => {
      if (!commitHandlers) return;
      const t = ev.target;
      if (!(t instanceof Element) || composingEl === t) return;
      const val = getVal(t);
      if (val === null) return;
      if (baseline.get(t) !== val) {
        baseline.set(t, val);
        matchAndDispatchDelegate(ev, parentEl, commitHandlers, lookup);
      }
    };
    parentEl.addEventListener("compositionstart", onCompStart);
    parentEl.addEventListener("compositionend", onCompEnd);
    parentEl.addEventListener("focusin", onFocusIn);
    parentEl.addEventListener("keydown", onKeyDown);
    parentEl.addEventListener("focusout", onFocusOut);
    parentEl.addEventListener("change", onChange);
    cleanups.push(() => {
      parentEl.removeEventListener("compositionstart", onCompStart);
      parentEl.removeEventListener("compositionend", onCompEnd);
      parentEl.removeEventListener("focusin", onFocusIn);
      parentEl.removeEventListener("keydown", onKeyDown);
      parentEl.removeEventListener("focusout", onFocusOut);
      parentEl.removeEventListener("change", onChange);
    });
  }
}
function attachRowSignals(rec, signals) {
  if (!signals || typeof rec.handle.onSignal !== "function") return;
  for (let i = 0; i < signals.length; i++) {
    const spec = signals[i];
    if (spec.tag && spec.tag !== rec.tag) continue;
    rec.handle.onSignal(spec.signal, (payload) => {
      if (rec.visible === false) return;
      spec.handler(rec.item, payload, rec.handle);
    });
  }
}
function reconcileKeyed(slot, opts) {
  let records = [];
  const rootToRecord = /* @__PURE__ */ new WeakMap();
  const cleanups = [];
  attachDelegates(slot.parent, opts.delegates, (el) => rootToRecord.get(el), cleanups);
  function mountRow(item, tag) {
    const handle = opts.create(item, tag);
    opts.update(handle, item, void 0);
    const rec = { key: opts.key(item), tag, item, handle };
    attachRowSignals(rec, opts.signals);
    rootToRecord.set(handle.root, rec);
    return rec;
  }
  function destroyRow(rec) {
    rootToRecord.delete(rec.handle.root);
    rec.handle.destroy();
  }
  function updateRow(rec, nextItem) {
    const wasSelected = rec.handle.root.getAttribute?.("aria-selected") === "true";
    opts.update(rec.handle, nextItem, rec.item);
    rec.item = nextItem;
    if (!wasSelected && rec.handle.root.getAttribute?.("aria-selected") === "true") {
      scrollIntoViewNearest(rec.handle.root);
    }
  }
  function reconcile(items) {
    const nextLen = items.length;
    const prevLen = records.length;
    if (nextLen === 0) {
      if (prevLen > 0) {
        const parentEl = slot.parent;
        if (slot.soleChild && parentEl) {
          parentEl.textContent = "";
          parentEl.appendChild(slot.start);
          parentEl.appendChild(slot.end);
          for (let i = 0; i < prevLen; i++) {
            const rec = records[i];
            rootToRecord.delete(rec.handle.root);
            rec.handle.destroy();
          }
        } else {
          for (let i = 0; i < prevLen; i++) destroyRow(records[i]);
        }
        records = [];
        slot.clear();
      }
      return;
    }
    const parent = slot.parent;
    if (!parent) return;
    if (prevLen === 0) {
      slot.clearRaw();
      const frag = document.createDocumentFragment();
      const nextRecs = new Array(nextLen);
      for (let i = 0; i < nextLen; i++) {
        const item = items[i];
        const tag = opts.tag ? opts.tag(item) : "";
        const rec = mountRow(item, tag);
        nextRecs[i] = rec;
        frag.appendChild(rec.handle.root);
      }
      parent.insertBefore(frag, slot.end);
      records = nextRecs;
      for (let i = 0; i < nextRecs.length; i++) {
        if (focusAutofocus(nextRecs[i].handle.root)) break;
      }
      for (let i = 0; i < nextRecs.length; i++) {
        if (nextRecs[i].handle.root.getAttribute?.("aria-selected") === "true") {
          scrollIntoViewNearest(nextRecs[i].handle.root);
          break;
        }
      }
      return;
    }
    let start = 0;
    let prevEnd = prevLen - 1;
    let nextEnd = nextLen - 1;
    while (start <= prevEnd && start <= nextEnd) {
      const prevRec = records[start];
      const nextItem = items[start];
      const nextKey = opts.key(nextItem);
      const nextTag = opts.tag ? opts.tag(nextItem) : "";
      if (prevRec.key !== nextKey || prevRec.tag !== nextTag) break;
      if (prevRec.item !== nextItem) {
        updateRow(prevRec, nextItem);
      }
      start++;
    }
    while (prevEnd >= start && nextEnd >= start) {
      const prevRec = records[prevEnd];
      const nextItem = items[nextEnd];
      const nextKey = opts.key(nextItem);
      const nextTag = opts.tag ? opts.tag(nextItem) : "";
      if (prevRec.key !== nextKey || prevRec.tag !== nextTag) break;
      if (prevRec.item !== nextItem) {
        updateRow(prevRec, nextItem);
      }
      prevEnd--;
      nextEnd--;
    }
    if (start > prevEnd) {
      if (start <= nextEnd) {
        const anchor = nextEnd + 1 < nextLen && records[prevEnd + 1] ? records[prevEnd + 1].handle.root : slot.end;
        const frag = document.createDocumentFragment();
        const inserted = [];
        for (let i = start; i <= nextEnd; i++) {
          const item = items[i];
          const tag = opts.tag ? opts.tag(item) : "";
          const rec = mountRow(item, tag);
          inserted.push(rec);
          frag.appendChild(rec.handle.root);
        }
        parent.insertBefore(frag, anchor);
        records.splice(start, 0, ...inserted);
        for (let i = 0; i < inserted.length; i++) {
          if (focusAutofocus(inserted[i].handle.root)) break;
        }
      }
      return;
    }
    if (start > nextEnd) {
      for (let i = start; i <= prevEnd; i++) destroyRow(records[i]);
      records.splice(start, prevEnd - start + 1);
      return;
    }
    const midLen = nextEnd - start + 1;
    const nextKeyToIdx = /* @__PURE__ */ new Map();
    for (let i = start; i <= nextEnd; i++) {
      nextKeyToIdx.set(opts.key(items[i]), i);
    }
    const newIndexToOldIndex = new Array(midLen).fill(-1);
    const nextMid = new Array(midLen);
    let moved = false;
    let maxNewIdx = -1;
    for (let i = start; i <= prevEnd; i++) {
      const oldRec = records[i];
      const newIdx = nextKeyToIdx.get(oldRec.key);
      if (newIdx === void 0) {
        destroyRow(oldRec);
      } else {
        const nextItem = items[newIdx];
        const nextTag = opts.tag ? opts.tag(nextItem) : "";
        if (oldRec.tag !== nextTag) {
          destroyRow(oldRec);
        } else {
          if (oldRec.item !== nextItem) {
            updateRow(oldRec, nextItem);
          }
          const rel = newIdx - start;
          nextMid[rel] = oldRec;
          newIndexToOldIndex[rel] = i;
          if (newIdx < maxNewIdx) moved = true;
          else maxNewIdx = newIdx;
        }
      }
    }
    const lis = moved ? lisIndices(newIndexToOldIndex) : [];
    let lisPtr = lis.length - 1;
    let nextSiblingAnchor = prevEnd + 1 < prevLen ? records[prevEnd + 1].handle.root : slot.end;
    const finalMid = new Array(midLen);
    let newlyFocused = false;
    for (let rel = midLen - 1; rel >= 0; rel--) {
      const item = items[start + rel];
      let rec = nextMid[rel];
      if (!rec) {
        const tag = opts.tag ? opts.tag(item) : "";
        rec = mountRow(item, tag);
        parent.insertBefore(rec.handle.root, nextSiblingAnchor);
        if (!newlyFocused && focusAutofocus(rec.handle.root)) {
          newlyFocused = true;
        }
      } else if (moved) {
        if (lisPtr >= 0 && lis[lisPtr] === rel) {
          lisPtr--;
        } else {
          parent.insertBefore(rec.handle.root, nextSiblingAnchor);
        }
      }
      finalMid[rel] = rec;
      nextSiblingAnchor = rec.handle.root;
    }
    records.splice(start, prevEnd - start + 1, ...finalMid);
  }
  function destroy() {
    for (let i = 0; i < cleanups.length; i++) cleanups[i]();
    cleanups.length = 0;
    for (let i = 0; i < records.length; i++) destroyRow(records[i]);
    records = [];
  }
  return {
    reconcile,
    get size() {
      return records.length;
    },
    destroy
  };
}

// ../paperclip-next/packages/pc-dom/src/pcmRuntime.ts
function isSingleMachineCtx(v) {
  if (!v || typeof v !== "object") return false;
  const o = v;
  return typeof o.views === "object" && o.views !== null || typeof o.dispatch === "function" || typeof o.send === "function" || typeof o.subscribeView === "function";
}
function createPcmDomRuntime(ctxOrMap, components, opts) {
  const single = isSingleMachineCtx(ctxOrMap);
  const singleCtx = single ? ctxOrMap : null;
  const ctxMap = single ? null : ctxOrMap;
  const scheduler = opts?.scheduler ?? createScheduler();
  const viewCache = {};
  const dirtySet = /* @__PURE__ */ new Set();
  let allDirty = true;
  const evalSingleView = (ctx, viewName) => {
    const viewsRec = ctx.views;
    const fn = viewsRec?.[viewName];
    return typeof fn === "function" ? fn() : void 0;
  };
  const getViews = () => {
    if (singleCtx) {
      const viewsObj = singleCtx.views ?? {};
      if (allDirty) {
        for (const k of Object.keys(viewsObj)) {
          viewCache[k] = evalSingleView(singleCtx, k);
        }
        allDirty = false;
        dirtySet.clear();
      } else if (dirtySet.size > 0) {
        for (const k of dirtySet) {
          viewCache[k] = evalSingleView(singleCtx, k);
        }
        dirtySet.clear();
      }
      return viewCache;
    }
    if (ctxMap) {
      if (allDirty) {
        for (const [ctxName, ctx] of Object.entries(ctxMap)) {
          const bag = {};
          for (const k of Object.keys(ctx.views ?? {})) {
            bag[k] = evalSingleView(ctx, k);
          }
          viewCache[ctxName] = bag;
        }
        allDirty = false;
        dirtySet.clear();
      } else if (dirtySet.size > 0) {
        for (const full of dirtySet) {
          const dot = full.indexOf(".");
          if (dot > 0) {
            const ctxName = full.slice(0, dot);
            const viewName = full.slice(dot + 1);
            const ctx = ctxMap[ctxName];
            if (ctx) {
              const bag = viewCache[ctxName] ?? {};
              bag[viewName] = evalSingleView(ctx, viewName);
              viewCache[ctxName] = bag;
            }
          }
        }
        dirtySet.clear();
      }
    }
    return viewCache;
  };
  const resolveCtxAndFact = (fact) => {
    if (singleCtx) {
      const dot2 = fact.indexOf(".");
      return { ctx: singleCtx, name: dot2 > 0 ? fact.slice(dot2 + 1) : fact };
    }
    const dot = fact.indexOf(".");
    if (dot > 0 && ctxMap) {
      const ctxName = fact.slice(0, dot);
      return { ctx: ctxMap[ctxName] ?? null, name: fact.slice(dot + 1) };
    }
    return { ctx: null, name: fact };
  };
  const send = (fact, payload) => {
    const { ctx, name } = resolveCtxAndFact(fact);
    if (!ctx) return;
    const inRec = ctx.in;
    const inputFn = inRec?.[name];
    if (typeof inputFn === "function") {
      inputFn(payload);
    } else if (typeof ctx.dispatch === "function") {
      ctx.dispatch(name, payload);
    } else if (typeof ctx.send === "function") {
      ctx.send(name, payload);
    }
  };
  const canAccept = (fact) => {
    const { ctx, name } = resolveCtxAndFact(fact);
    if (!ctx || typeof ctx.canAccept !== "function") return true;
    return ctx.canAccept(name);
  };
  const subscribeView = (viewKey, listener) => {
    if (singleCtx) {
      const onDirty = () => {
        dirtySet.add(viewKey);
        listener();
      };
      if (typeof singleCtx.subscribeView === "function") {
        return singleCtx.subscribeView(viewKey, onDirty);
      }
      if (typeof singleCtx.subscribe === "function") {
        return singleCtx.subscribe(() => {
          allDirty = true;
          listener();
        });
      }
      return () => {
      };
    }
    const dot = viewKey.indexOf(".");
    if (dot > 0 && ctxMap) {
      const ctxName = viewKey.slice(0, dot);
      const viewName = viewKey.slice(dot + 1);
      const ctx = ctxMap[ctxName];
      if (!ctx) return () => {
      };
      const onDirty = () => {
        dirtySet.add(viewKey);
        listener();
      };
      if (typeof ctx.subscribeView === "function") {
        return ctx.subscribeView(viewName, onDirty);
      }
      if (typeof ctx.subscribe === "function") {
        return ctx.subscribe(() => {
          allDirty = true;
          listener();
        });
      }
    }
    return () => {
    };
  };
  const subscribe = (listener) => {
    const onAny = () => {
      allDirty = true;
      listener();
    };
    if (singleCtx) {
      return typeof singleCtx.subscribe === "function" ? singleCtx.subscribe(onAny) : () => {
      };
    }
    const unsubs = [];
    if (ctxMap) {
      for (const ctx of Object.values(ctxMap)) {
        if (typeof ctx.subscribe === "function") unsubs.push(ctx.subscribe(onAny));
      }
    }
    return () => {
      for (const u of unsubs) u();
    };
  };
  return {
    getViews,
    send,
    canAccept,
    subscribe,
    subscribeView,
    scheduler,
    components,
    externs: opts?.externs,
    transforms: opts?.transforms
  };
}
function mountPcmPanel(rootEl, mountDomFn, rootFactory, ctxOrMap, components, opts) {
  if (opts?.cssText && opts.injectCss !== false) {
    const doc = rootEl.ownerDocument ?? document;
    const rootNode = typeof rootEl.getRootNode === "function" ? rootEl.getRootNode() : doc;
    const target = rootNode.host ? rootNode : doc.head;
    if (target) {
      const id = opts.cssId ?? "pc-dom-css-pcm";
      let exists = false;
      for (let c = target.firstChild; c; c = c.nextSibling) {
        if (c.nodeType === 1 && c.getAttribute("data-pc-dom") === id) {
          exists = true;
          break;
        }
      }
      if (!exists) {
        const st = doc.createElement("style");
        st.setAttribute("data-pc-dom", id);
        st.textContent = opts.cssText;
        target.appendChild(st);
      }
    }
  }
  const scheduler = opts?.scheduler ?? createScheduler();
  const rt = createPcmDomRuntime(ctxOrMap, components, { ...opts, scheduler });
  const handle = rootFactory();
  const dispose = mountDomFn(handle, rt);
  rootEl.appendChild(handle.root);
  focusAutofocus(handle.root);
  return {
    root: handle.root,
    nodes: handle.nodes,
    flushSync: scheduler.flushSync,
    destroy() {
      dispose();
    }
  };
}
function pcmGetPath(root, segs) {
  let cur = root;
  for (let i = 0; i < segs.length; i += 1) {
    if (cur === null || cur === void 0 || typeof cur !== "object") return void 0;
    cur = cur[segs[i]];
  }
  return cur;
}
function pcmApplyTransforms(value, names, transforms) {
  let cur = value;
  for (let i = 0; i < names.length; i += 1) {
    const name = names[i];
    const fn = transforms[name];
    if (typeof fn !== "function") {
      throw new Error(`pcm: missing required transform "${name}"`);
    }
    cur = fn(cur);
  }
  return cur;
}
function pcmSafeUrl(raw) {
  if (typeof raw !== "string") return "about:blank";
  return safeUrl(raw);
}
function pcmAsCollection(raw, slot) {
  if (raw === null || raw === void 0) return [];
  if (!Array.isArray(raw)) {
    throw new Error(`pcm: expected array collection for slot "${slot}"`);
  }
  return raw;
}
function pcmCheckedKey(item, keyField, slot, seen) {
  const raw = item[keyField];
  if (raw === null || raw === void 0 || raw === "") {
    throw new Error(`pcm: missing collection key "${keyField}" in slot "${slot}"`);
  }
  const k = String(raw);
  if (seen.has(k)) {
    throw new Error(`pcm: duplicate collection key "${k}" in slot "${slot}"`);
  }
  seen.add(k);
  return k;
}
function pcmDiscriminant(raw) {
  if (raw !== null && typeof raw === "object" && "kind" in raw) {
    return String(raw.kind ?? "");
  }
  return String(raw ?? "");
}
function pcmReadPayloadField(payload, key) {
  if (payload !== null && typeof payload === "object") {
    return payload[key];
  }
  return payload;
}
function pcmCreateDomComp(rt, name) {
  const factory = rt.components?.[name];
  if (typeof factory !== "function") {
    throw new Error(`pcm: missing registered DOM component factory "${name}"`);
  }
  return factory();
}
function pcmCreateDomExtern(rt, adapter, data) {
  const factory = rt.externs?.[adapter];
  if (typeof factory !== "function") {
    throw new Error(`pcm: missing registered DOM extern adapter "${adapter}"`);
  }
  return factory(data);
}
function pcmFocusAutofocus(root) {
  const n = root;
  if (!n) return false;
  const target = n.hasAttribute?.("autofocus") ? n : n.querySelector?.("[autofocus]");
  if (target && typeof target.focus === "function") {
    target.focus();
    if (typeof target.select === "function") target.select();
    return true;
  }
  return false;
}
function pcmScrollNearest(root) {
  const n = root;
  if (!n) return;
  scrollIntoViewNearest(n);
}
function pcmIsSelected(root) {
  const n = root;
  return n?.getAttribute?.("aria-selected") === "true" || n?.getAttribute?.("data-selected") === "true" || n?.getAttribute?.("data-cursor") === "true";
}
function pcmCommitSlot(handle, slot, value, patch, changed = true) {
  const sh = handle.slots?.[slot];
  if (sh) {
    if (!changed) return;
    if (value === null || value === void 0 || Array.isArray(value) && value.length === 0) {
      sh.clear();
    } else {
      sh.set(value);
    }
  } else {
    patch[slot] = value;
  }
}
function pcmCommitSlotList(handle, slot, roots, patch, wasMounted) {
  const sh = handle.slots?.[slot];
  if (!sh) {
    patch[slot] = roots;
    return roots.length > 0;
  }
  if (roots.length === 0) {
    sh.clear();
    return false;
  }
  const parent = sh.parent;
  if (parent && typeof parent.insertBefore === "function" && sh.end && typeof sh.clearRaw === "function") {
    if (!wasMounted) {
      sh.clearRaw();
    }
    let anchor = sh.end;
    for (let i = roots.length - 1; i >= 0; i -= 1) {
      const node = roots[i];
      if (node.parentNode !== parent || node.nextSibling !== anchor) {
        parent.insertBefore(node, anchor);
      }
      anchor = node;
    }
    return true;
  }
  sh.set(roots);
  return true;
}
function pcmClearSlot(handle, slot) {
  const sh = handle.slots?.[slot];
  if (sh) sh.clear();
}

// ../paperclip-next/packages/pc-dom/src/virtualList.ts
function getActiveElementInRoot(el) {
  try {
    const root = el.getRootNode?.();
    if (root && "activeElement" in root) {
      return root.activeElement;
    }
  } catch {
  }
  return typeof document !== "undefined" ? document.activeElement : null;
}
function slotHasActiveFocus(rootEl) {
  const act = getActiveElementInRoot(rootEl);
  if (!act) return false;
  return act === rootEl || Boolean(rootEl.contains?.(act));
}
function reconcileVirtual(slot, opts) {
  const overscan = opts.overscan ?? 4;
  const gap = opts.gap ?? 0;
  const keyedMode = typeof opts.key === "function";
  const measureHeights = opts.measureHeights !== false;
  let items = [];
  let destroyed = false;
  let measurePending = false;
  const measuredByTag = /* @__PURE__ */ new Map();
  const active = [];
  const keyedSlots = /* @__PURE__ */ new Map();
  const freeByTag = /* @__PURE__ */ new Map();
  const allSlots = [];
  const rootToSlot = /* @__PURE__ */ new WeakMap();
  const cleanups = [];
  let prefixSourceItems = null;
  let prefixTotal = 0;
  let prefixOffsets = null;
  let prefixHeights = null;
  let totalHeightCache = 0;
  const viewport = document.createElement("div");
  viewport.style.position = "relative";
  viewport.style.width = "100%";
  viewport.style.flexShrink = "0";
  slot.clearRaw();
  slot.insertBeforeEnd(viewport);
  attachDelegates(viewport, opts.delegates, (el) => {
    const s = rootToSlot.get(el);
    return s && (s.visible || s.pinned) ? s : void 0;
  }, cleanups);
  function ensureGeometry(total) {
    const hasDynamicHeights = Boolean(opts.itemHeightFor) || measuredByTag.size > 0;
    if (!hasDynamicHeights) {
      prefixOffsets = null;
      prefixHeights = null;
      const stride = opts.itemHeight + gap;
      totalHeightCache = total > 0 ? total * stride - gap : 0;
      return;
    }
    if (!opts.window && prefixSourceItems === items && prefixTotal === total && prefixOffsets && prefixHeights) {
      return;
    }
    prefixSourceItems = opts.window ? null : items;
    prefixTotal = total;
    const offsets = new Float64Array(total + 1);
    const heights = new Float64Array(total);
    let y = 0;
    const allSlice = opts.window ? opts.window.slice(0, total) : items;
    for (let i = 0; i < total; i++) {
      const it = allSlice[i];
      let h = opts.itemHeight;
      if (it !== void 0) {
        const t = opts.tag ? opts.tag(it) : "";
        const measured = measuredByTag.get(t);
        h = measured !== void 0 ? measured : opts.itemHeightFor ? opts.itemHeightFor(it, i) : opts.itemHeight;
      }
      offsets[i] = y;
      heights[i] = h;
      y += h + (i + 1 < total ? gap : 0);
    }
    offsets[total] = y;
    prefixOffsets = offsets;
    prefixHeights = heights;
    totalHeightCache = y;
  }
  function maybeMeasureRow(rootEl, item, idx, tag) {
    if (!measureHeights || destroyed || !rootEl.isConnected || typeof rootEl.getBoundingClientRect !== "function") {
      return;
    }
    const rectH = rootEl.getBoundingClientRect().height;
    if (!(rectH > 0) || !Number.isFinite(rectH)) return;
    const rounded = Math.round(rectH * 2) / 2;
    const assumed = measuredByTag.get(tag) ?? (opts.itemHeightFor ? opts.itemHeightFor(item, idx) : opts.itemHeight);
    if (Math.abs(rounded - assumed) >= 1) {
      measuredByTag.set(tag, rounded);
      prefixSourceItems = null;
      if (!measurePending) {
        measurePending = true;
        queueMicrotask(() => {
          measurePending = false;
          if (!destroyed) renderWindow(false);
        });
      }
    }
  }
  function offsetOfIndex(idx) {
    if (prefixOffsets && idx >= 0 && idx < prefixOffsets.length) {
      return prefixOffsets[idx];
    }
    return idx * (opts.itemHeight + gap);
  }
  function findFirstIndexAtOrAfter(y, total) {
    if (total === 0) return 0;
    if (!prefixOffsets || !prefixHeights) {
      const stride = Math.max(1, opts.itemHeight + gap);
      return Math.max(0, Math.min(total - 1, Math.floor(y / stride)));
    }
    let lo = 0;
    let hi = total - 1;
    while (lo < hi) {
      const mid = lo + hi >>> 1;
      if (prefixOffsets[mid] + prefixHeights[mid] <= y) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }
  function findLastIndexBefore(yEnd, total) {
    if (total === 0) return 0;
    if (!prefixOffsets) {
      const stride = Math.max(1, opts.itemHeight + gap);
      return Math.min(total, Math.ceil(yEnd / stride));
    }
    let lo = 0;
    let hi = total;
    while (lo < hi) {
      const mid = lo + hi >>> 1;
      if (prefixOffsets[mid] < yEnd) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }
  function releaseSlot(s) {
    s.visible = false;
    s.pinned = false;
    s.key = void 0;
    s.autofocused = false;
    s.handle.root.style.display = "none";
    let bucket = freeByTag.get(s.tag);
    if (!bucket) {
      bucket = [];
      freeByTag.set(s.tag, bucket);
    }
    bucket.push(s);
  }
  function acquireSlot(item, tag, key) {
    const bucket = freeByTag.get(tag);
    if (bucket && bucket.length > 0) {
      const s2 = bucket.pop();
      s2.visible = true;
      s2.pinned = false;
      s2.key = key;
      s2.autofocused = false;
      s2.handle.root.style.display = "";
      return s2;
    }
    const handle = opts.create(item, tag);
    const rootEl = handle.root;
    rootEl.style.position = "absolute";
    rootEl.style.left = "0";
    rootEl.style.right = "0";
    rootEl.style.top = "0";
    viewport.appendChild(rootEl);
    const s = { handle, key, tag, item, visible: true, pinned: false, autofocused: false };
    attachRowSignals(s, opts.signals);
    allSlots.push(s);
    rootToSlot.set(handle.root, s);
    return s;
  }
  function renderWindow(forceUpdate = false) {
    if (destroyed) return;
    const total = opts.window ? opts.window.total() : items.length;
    if (total === 0) {
      if (keyedMode) {
        for (const s of keyedSlots.values()) releaseSlot(s);
        keyedSlots.clear();
      } else {
        for (let i = 0; i < active.length; i++) {
          const cur = active[i];
          if (cur) {
            releaseSlot(cur);
            active[i] = void 0;
          }
        }
        active.length = 0;
      }
      viewport.style.height = "0px";
      if (viewport.parentNode) viewport.remove();
      slot.clear();
      return;
    }
    if (!viewport.parentNode) {
      slot.clearRaw();
      slot.insertBeforeEnd(viewport);
    }
    ensureGeometry(total);
    const totalHeight = totalHeightCache;
    viewport.style.height = `${totalHeight}px`;
    const viewH = opts.scrollContainer.clientHeight || (opts.itemHeight + gap) * 10;
    const maxScroll = Math.max(0, totalHeight - viewH);
    let scrollTop = opts.scrollContainer.scrollTop || 0;
    if (scrollTop > maxScroll) {
      scrollTop = maxScroll;
      opts.scrollContainer.scrollTop = maxScroll;
    }
    const firstVis = findFirstIndexAtOrAfter(scrollTop, total);
    const lastVis = findLastIndexBefore(scrollTop + viewH, total);
    const startIdx = Math.max(0, firstVis - overscan);
    const endIdx = Math.min(total, lastVis + overscan);
    const needed = Math.max(0, endIdx - startIdx);
    const slice = opts.window ? opts.window.slice(startIdx, needed) : null;
    if (!keyedMode) {
      for (let i = needed; i < active.length; i++) {
        const cur = active[i];
        if (cur) {
          releaseSlot(cur);
          active[i] = void 0;
        }
      }
      active.length = needed;
      for (let i = 0; i < needed; i++) {
        const idx = startIdx + i;
        const item = slice ? slice[i] : items[idx];
        if (item === void 0) continue;
        const tag = opts.tag ? opts.tag(item) : "";
        let s = active[i];
        let prevItem;
        if (!s || s.tag !== tag) {
          if (s) releaseSlot(s);
          s = acquireSlot(item, tag, void 0);
          active[i] = s;
        } else {
          prevItem = s.item;
        }
        const rootEl = s.handle.root;
        rootEl.style.transform = `translate3d(0, ${offsetOfIndex(idx)}px, 0)`;
        if (forceUpdate || prevItem !== item) {
          s.item = item;
          opts.update(s.handle, item, prevItem);
        }
        maybeMeasureRow(rootEl, item, idx, tag);
      }
      return;
    }
    const getKey = opts.key;
    const wantedVisible = /* @__PURE__ */ new Map();
    for (let i = 0; i < needed; i++) {
      const idx = startIdx + i;
      const item = slice ? slice[i] : items[idx];
      if (item === void 0) continue;
      const k = getKey(item);
      const tag = opts.tag ? opts.tag(item) : "";
      wantedVisible.set(k, { idx, item, tag });
    }
    const pinnedKeep = /* @__PURE__ */ new Map();
    let keyIndexMap = null;
    const resolveKeyIndex = (k) => {
      if (opts.window?.indexOfKey) return opts.window.indexOfKey(k);
      if (!opts.window) {
        if (!keyIndexMap) {
          keyIndexMap = /* @__PURE__ */ new Map();
          for (let i = 0; i < items.length; i++) {
            keyIndexMap.set(getKey(items[i]), i);
          }
        }
        return keyIndexMap.get(k) ?? -1;
      }
      return -1;
    };
    for (const [k, existing] of keyedSlots.entries()) {
      if (wantedVisible.has(k)) continue;
      const hasFocus = slotHasActiveFocus(existing.handle.root);
      const explicitPin = opts.isPinned ? opts.isPinned(existing.item, k) : false;
      if (!hasFocus && !explicitPin) continue;
      const idx = resolveKeyIndex(k);
      if (idx < 0 || idx >= total) {
        continue;
      }
      const freshItem = opts.window ? opts.window.slice(idx, 1)[0] : items[idx];
      if (freshItem === void 0) continue;
      const freshTag = opts.tag ? opts.tag(freshItem) : "";
      if (freshTag !== existing.tag) {
        if (opts.isPinned?.(freshItem, k)) {
          pinnedKeep.set(k, { idx, item: freshItem, tag: freshTag });
        }
        continue;
      }
      if (hasFocus || opts.isPinned?.(freshItem, k)) {
        pinnedKeep.set(k, { idx, item: freshItem, tag: freshTag });
      }
    }
    for (const [k, existing] of Array.from(keyedSlots.entries())) {
      const target = wantedVisible.get(k) ?? pinnedKeep.get(k);
      if (!target || target.tag !== existing.tag) {
        keyedSlots.delete(k);
        releaseSlot(existing);
      }
    }
    const applyRow = (k, idx, item, tag, isVis) => {
      let s = keyedSlots.get(k);
      let prevItem;
      let isFresh = false;
      if (!s) {
        s = acquireSlot(item, tag, k);
        keyedSlots.set(k, s);
        isFresh = true;
      } else {
        prevItem = s.item;
        s.visible = isVis;
        s.pinned = !isVis;
      }
      const rootEl = s.handle.root;
      rootEl.style.transform = `translate3d(0, ${offsetOfIndex(idx)}px, 0)`;
      if (isFresh || forceUpdate || prevItem !== item) {
        s.item = item;
        opts.update(s.handle, item, prevItem);
      }
      if (isVis) {
        maybeMeasureRow(rootEl, item, idx, tag);
      }
      if (isFresh && !s.autofocused && isVis) {
        s.autofocused = focusAutofocus(rootEl);
      }
    };
    for (const [k, info] of wantedVisible.entries()) {
      applyRow(k, info.idx, info.item, info.tag, true);
    }
    for (const [k, info] of pinnedKeep.entries()) {
      applyRow(k, info.idx, info.item, info.tag, false);
    }
  }
  const onScroll = () => renderWindow();
  opts.scrollContainer.addEventListener("scroll", onScroll, { passive: true });
  cleanups.push(() => opts.scrollContainer.removeEventListener("scroll", onScroll));
  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => renderWindow());
    ro.observe(opts.scrollContainer);
    cleanups.push(() => ro.disconnect());
  }
  return {
    reconcile(nextItems, forceUpdate = false) {
      if (nextItems !== void 0) items = nextItems;
      renderWindow(forceUpdate);
    },
    scrollToKey(key) {
      const total = opts.window ? opts.window.total() : items.length;
      if (total === 0) return false;
      ensureGeometry(total);
      let idx = -1;
      if (opts.window?.indexOfKey) {
        idx = opts.window.indexOfKey(key);
      } else if (opts.key && !opts.window) {
        for (let i = 0; i < items.length; i++) {
          if (opts.key(items[i]) === key) {
            idx = i;
            break;
          }
        }
      }
      if (idx < 0 || idx >= total) return false;
      const y = offsetOfIndex(idx);
      const viewH = opts.scrollContainer.clientHeight || (opts.itemHeight + gap) * 10;
      const rowH = prefixHeights ? prefixHeights[idx] : opts.itemHeight;
      const curTop = opts.scrollContainer.scrollTop || 0;
      if (y < curTop) {
        opts.scrollContainer.scrollTop = y;
      } else if (y + rowH > curTop + viewH) {
        opts.scrollContainer.scrollTop = Math.max(0, y + rowH - viewH);
      }
      renderWindow();
      return true;
    },
    get poolSize() {
      return allSlots.length;
    },
    get liveCount() {
      if (keyedMode) return keyedSlots.size;
      let n = 0;
      for (let i = 0; i < active.length; i++) {
        if (active[i]?.visible) n++;
      }
      return n;
    },
    destroy() {
      destroyed = true;
      for (let i = 0; i < cleanups.length; i++) cleanups[i]();
      cleanups.length = 0;
      for (let i = 0; i < allSlots.length; i++) allSlots[i].handle.destroy();
      allSlots.length = 0;
      active.length = 0;
      keyedSlots.clear();
      freeByTag.clear();
      viewport.remove();
    }
  };
}
function resolveVirtualScrollContainer(parent) {
  let cur = parent;
  const gcs = typeof getComputedStyle === "function" ? getComputedStyle : null;
  while (cur) {
    const inlineOy = cur.style?.overflowY;
    if (inlineOy === "auto" || inlineOy === "scroll") return cur;
    if (gcs) {
      try {
        const oy = gcs(cur).overflowY;
        if (oy === "auto" || oy === "scroll") return cur;
      } catch {
      }
    }
    cur = cur.parentElement;
  }
  return parent;
}
function pcmCreateVirtualList(handle, slot, opts) {
  const sh = handle.slots?.[slot];
  const hasRealDom = Boolean(
    sh && typeof sh.insertBeforeEnd === "function" && sh.parent && typeof document !== "undefined" && typeof sh.parent.addEventListener === "function"
  );
  if (!hasRealDom) {
    const list = /* @__PURE__ */ new Map();
    let mounted = false;
    return {
      sync(views, col, patch) {
        const seen = /* @__PURE__ */ new Set();
        const roots = [];
        const newRoots = [];
        let scrollRoot = null;
        for (let i = 0; i < col.length; i += 1) {
          const row = col[i];
          const key = pcmCheckedKey(row, opts.keyField, slot, seen);
          const tag = opts.tagOf(row);
          let entry = list.get(key);
          if (entry && entry.variant !== tag) {
            entry.dispose();
            list.delete(key);
            entry = void 0;
          }
          if (!entry) {
            entry = opts.createRow(row, tag);
            try {
              entry.sync(views, row);
            } catch (err) {
              entry.dispose();
              throw err;
            }
            list.set(key, entry);
            newRoots.push(entry.handle.root);
            if (!scrollRoot && pcmIsSelected(entry.handle.root)) scrollRoot = entry.handle.root;
          } else {
            const wasSel = pcmIsSelected(entry.handle.root);
            entry.sync(views, row);
            if (!wasSel && !scrollRoot && pcmIsSelected(entry.handle.root)) scrollRoot = entry.handle.root;
          }
          roots.push(entry.handle.root);
        }
        for (const [oldKey, oldEntry] of Array.from(list.entries())) {
          if (!seen.has(oldKey)) {
            oldEntry.dispose();
            list.delete(oldKey);
          }
        }
        mounted = pcmCommitSlotList(handle, slot, roots, patch, mounted);
        for (let i = 0; i < newRoots.length; i += 1) {
          if (pcmFocusAutofocus(newRoots[i])) break;
        }
        if (scrollRoot) pcmScrollNearest(scrollRoot);
      },
      destroy() {
        for (const entry of list.values()) entry.dispose();
        list.clear();
        mounted = false;
        pcmClearSlot(handle, slot);
      }
    };
  }
  const slotHandle = sh;
  const scrollContainer = resolveVirtualScrollContainer(slotHandle.parent);
  const gap = handle.slotGaps?.[slot] ?? 0;
  let defaultHeight = 28;
  const comps = opts.rt.components;
  if (comps) {
    for (const factory of Object.values(comps)) {
      if (typeof factory?.intrinsicHeight === "number" && factory.intrinsicHeight > 0) {
        defaultHeight = factory.intrinsicHeight;
        break;
      }
    }
  }
  const heightForTag = (tag) => {
    const compName = opts.compOf(tag);
    const h = opts.rt.components?.[compName]?.intrinsicHeight;
    return typeof h === "number" && h > 0 ? h : defaultHeight;
  };
  let curViews = {};
  let prevCol = null;
  let prevSelectedKey = null;
  let pendingRevealKey = null;
  let destroyed = false;
  const handleToChild = /* @__PURE__ */ new WeakMap();
  const vl = reconcileVirtual(slotHandle, {
    scrollContainer,
    itemHeight: defaultHeight,
    gap,
    itemHeightFor: (row) => heightForTag(opts.tagOf(row)),
    key: (row) => String(row[opts.keyField]),
    tag: opts.tagOf,
    isPinned: opts.isPinned ? (row) => opts.isPinned(row, opts.tagOf(row)) : void 0,
    create(row, tag) {
      const child = opts.createRow(row, tag);
      const wrapped = {
        root: child.handle.root,
        nodes: {},
        slots: {},
        setVar() {
        },
        update() {
        },
        destroy() {
          child.dispose();
        }
      };
      handleToChild.set(wrapped, child);
      return wrapped;
    },
    update(wrapped, row) {
      const child = handleToChild.get(wrapped);
      if (child) child.sync(curViews, row);
    }
  });
  let revealRo = null;
  if (typeof ResizeObserver !== "undefined") {
    revealRo = new ResizeObserver(() => {
      if (destroyed || !pendingRevealKey) return;
      if (scrollContainer.isConnected && scrollContainer.clientHeight > 0) {
        const k = pendingRevealKey;
        pendingRevealKey = null;
        vl.scrollToKey(k);
      }
    });
    revealRo.observe(scrollContainer);
  }
  return {
    sync(views, col, _patch) {
      if (destroyed) return;
      const viewsChanged = views !== curViews;
      curViews = views;
      let selectedKey = null;
      if (col !== prevCol) {
        const seen = /* @__PURE__ */ new Set();
        for (let i = 0; i < col.length; i += 1) {
          const row = col[i];
          const k = pcmCheckedKey(row, opts.keyField, slot, seen);
          if (!selectedKey && (row["active"] === true || row["selected"] === true)) {
            selectedKey = k;
          }
        }
        prevCol = col;
      }
      vl.reconcile(col, viewsChanged);
      if (selectedKey && selectedKey !== prevSelectedKey) {
        prevSelectedKey = selectedKey;
        if (scrollContainer.isConnected && scrollContainer.clientHeight > 0) {
          pendingRevealKey = null;
          vl.scrollToKey(selectedKey);
        } else {
          pendingRevealKey = selectedKey;
          queueMicrotask(() => {
            if (!destroyed && pendingRevealKey && scrollContainer.isConnected && scrollContainer.clientHeight > 0) {
              const k = pendingRevealKey;
              pendingRevealKey = null;
              vl.scrollToKey(k);
            }
          });
        }
      } else if (!selectedKey && col.length === 0) {
        prevSelectedKey = null;
        pendingRevealKey = null;
      }
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      if (revealRo) {
        revealRo.disconnect();
        revealRo = null;
      }
      vl.destroy();
      pcmClearSlot(handle, slot);
    }
  };
}

// ../paperclip-next/packages/pc-dom/src/wasmBridge.ts
function isViewDirty(signal, name, bit) {
  if (typeof signal === "number") {
    if (typeof bit === "bigint") {
      return (BigInt(signal >>> 0) & bit) !== 0n;
    }
    return (signal & bit) !== 0;
  }
  if (typeof signal === "bigint") {
    const maskBit = typeof bit === "bigint" ? bit : BigInt(bit >>> 0);
    return (signal & maskBit) !== 0n;
  }
  return signal.includes(name);
}
function createWasmContextBridge(core, viewSpecs) {
  const entries = Object.entries(viewSpecs);
  const cache = {};
  const subs = {};
  const views = {};
  let disposed = false;
  let commitRev = typeof core.commit_revision === "function" ? core.commit_revision() : 0;
  for (let i = 0; i < entries.length; i++) {
    const [name, spec] = entries[i];
    cache[name] = spec.pull();
    subs[name] = /* @__PURE__ */ new Set();
    views[name] = () => cache[name];
  }
  function notify(signal) {
    if (disposed) return;
    const dirtyNames = [];
    for (let i = 0; i < entries.length; i++) {
      const [name, spec] = entries[i];
      if (isViewDirty(signal, name, spec.bit)) {
        cache[name] = spec.patch ? spec.patch(cache[name]) : spec.pull();
        dirtyNames.push(name);
      }
    }
    for (let i = 0; i < dirtyNames.length; i++) {
      if (disposed) return;
      const listeners = [...subs[dirtyNames[i]]];
      for (let j = 0; j < listeners.length; j++) {
        if (disposed) return;
        listeners[j]();
      }
    }
  }
  return {
    views,
    subscribeView(name, listener) {
      if (disposed) return () => {
      };
      const set = subs[name];
      if (!set) return () => {
      };
      set.add(listener);
      return () => set.delete(listener);
    },
    send(event, payload) {
      if (disposed) return;
      const res = core.dispatch(event, JSON.stringify(payload ?? {}));
      if (disposed) return;
      if (res !== null && typeof res === "object" && !Array.isArray(res) && "outcome" in res) {
        commitRev = res.commitRev;
        if (res.outcome !== "accepted") return;
        notify(res.dirtyViews);
        return;
      }
      if (typeof core.commit_revision === "function") {
        commitRev = core.commit_revision();
      } else {
        commitRev += 1;
      }
      notify(res);
    },
    canAccept(event, key) {
      if (disposed) return false;
      return core.can_accept(event, key);
    },
    getStateEpoch() {
      return core.state_epoch();
    },
    getCommitRevision() {
      return typeof core.commit_revision === "function" ? core.commit_revision() : commitRev;
    },
    refresh() {
      if (disposed) return;
      for (let i = 0; i < entries.length; i++) {
        const [name, spec] = entries[i];
        cache[name] = spec.pull();
      }
      for (let i = 0; i < entries.length; i++) {
        if (disposed) return;
        const listeners = [...subs[entries[i][0]]];
        for (let j = 0; j < listeners.length; j++) {
          if (disposed) return;
          listeners[j]();
        }
      }
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      for (let i = 0; i < entries.length; i++) {
        subs[entries[i][0]].clear();
      }
      core.dispose?.();
    }
  };
}

// ../paperclip-next/packages/pc-dom/src/scrollport.ts
var STICKY_REPIN_THRESHOLD_PX = 16;
var STICKY_AWAY_THRESHOLD_PX = 120;
function resolveScrollportViewport(content, preferHorizontal) {
  let cur = content;
  const gcs = typeof getComputedStyle === "function" ? getComputedStyle : null;
  while (cur) {
    const style = gcs ? gcs(cur) : cur.style;
    const oy = style?.overflowY ?? "";
    const ox = style?.overflowX ?? "";
    if (preferHorizontal) {
      if (ox === "auto" || ox === "scroll" || ox === "overlay" || cur.getAttribute?.("role") === "tablist") {
        return cur;
      }
    } else if (oy === "auto" || oy === "scroll" || oy === "overlay") {
      return cur;
    }
    cur = parentHtmlElement(cur);
  }
  return content;
}
function hasScrollableDescendantUp(target, boundary, win) {
  let el = target && typeof target.scrollHeight === "number" ? target : parentHtmlElement(target);
  while (el && el !== boundary) {
    if (el.scrollTop > 0 && el.scrollHeight > el.clientHeight + 1) {
      const oy = win && typeof win.getComputedStyle === "function" ? win.getComputedStyle(el).overflowY : el.style?.overflowY ?? "";
      if (oy === "auto" || oy === "scroll" || oy === "overlay") return true;
    }
    el = parentHtmlElement(el);
  }
  return false;
}
function findFirstVisibleChild(content, viewportTop) {
  const children = content.children;
  const len = children?.length ?? 0;
  if (len === 0) return null;
  let lo = 0;
  let hi = len - 1;
  let found = -1;
  while (lo <= hi) {
    const mid = lo + hi >>> 1;
    const el2 = children[mid];
    if (!el2 || typeof el2.getBoundingClientRect !== "function") break;
    const rect = el2.getBoundingClientRect();
    if (rect.height === 0 && rect.width === 0) {
      lo = mid + 1;
      continue;
    }
    if (rect.bottom > viewportTop) {
      found = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  if (found < 0) return null;
  const el = children[found];
  return { el, offset: el.getBoundingClientRect().top - viewportTop };
}
function pcmCreateScrollport(handle, slot, rt, opts) {
  const sh = handle.slots?.[slot];
  const content = sh?.parent ?? null;
  const hasRealDom = Boolean(
    content && typeof content.addEventListener === "function"
  );
  if (!hasRealDom || !content) {
    return {
      sync() {
      },
      destroy() {
      }
    };
  }
  const viewport = resolveScrollportViewport(content, opts.reveal === "selected" && opts.pin !== "bottom");
  const win = viewport.ownerDocument?.defaultView ?? (typeof window !== "undefined" ? window : null);
  let destroyed = false;
  let initialized = false;
  let pinned = opts.pin === "bottom";
  let away = false;
  let lastScope = void 0;
  let lastSnap = void 0;
  let lastSmooth = void 0;
  let lastAnchor = false;
  let lastReset = void 0;
  let lastScrollTop = 0;
  let lastScrollHeight = 0;
  let lastClientHeight = 0;
  let smoothActive = false;
  let programmaticFlush = false;
  let upwardGesture = false;
  let pointerDown = false;
  let lastTouchY = null;
  let anchorRecord = null;
  let pendingSnap = false;
  let pendingSmooth = false;
  let pendingResize = false;
  let pendingCaptureAnchor = false;
  let pendingRestoreAnchor = false;
  let pendingReset = false;
  let pendingReveal = false;
  let readScrollHeight = 0;
  let readClientHeight = 0;
  let readScrollTop = 0;
  let readAnchorDelta = 0;
  let readRevealDx = 0;
  let readRevealDy = 0;
  const emitAway = (next2) => {
    if (next2 === away) return;
    away = next2;
    opts.onAway?.(next2);
  };
  const computeAway = (scrollHeight, clientHeight, distFromBottom) => !pinned && scrollHeight > clientHeight + STICKY_AWAY_THRESHOLD_PX && distFromBottom > STICKY_AWAY_THRESHOLD_PX;
  const postHook = {
    read() {
      if (destroyed) return;
      readScrollHeight = viewport.scrollHeight;
      readClientHeight = viewport.clientHeight;
      readScrollTop = viewport.scrollTop;
      readAnchorDelta = 0;
      readRevealDx = 0;
      readRevealDy = 0;
      if (pendingCaptureAnchor && typeof viewport.getBoundingClientRect === "function") {
        anchorRecord = findFirstVisibleChild(content, viewport.getBoundingClientRect().top);
      }
      if (pendingRestoreAnchor && anchorRecord && !pinned && anchorRecord.el.isConnected && typeof viewport.getBoundingClientRect === "function" && typeof anchorRecord.el.getBoundingClientRect === "function") {
        readAnchorDelta = anchorRecord.el.getBoundingClientRect().top - viewport.getBoundingClientRect().top - anchorRecord.offset;
      }
      if (pendingReveal && typeof viewport.getBoundingClientRect === "function") {
        const children = content.children;
        let selected = null;
        for (let i = 0; i < (children?.length ?? 0); i += 1) {
          const ch = children[i];
          if (pcmIsSelected(ch)) {
            selected = ch;
            break;
          }
        }
        if (selected && typeof selected.getBoundingClientRect === "function") {
          const item = selected.getBoundingClientRect();
          const bounds = viewport.getBoundingClientRect();
          if (viewport.clientWidth > 0 && viewport.scrollWidth > viewport.clientWidth + 1) {
            if (item.left < bounds.left) readRevealDx = -Math.ceil(bounds.left - item.left);
            else if (item.right > bounds.right) readRevealDx = Math.ceil(item.right - bounds.right);
          }
          if (viewport.clientHeight > 0 && viewport.scrollHeight > viewport.clientHeight + 1) {
            if (item.top < bounds.top) readRevealDy = -Math.ceil(bounds.top - item.top);
            else if (item.bottom > bounds.bottom) readRevealDy = Math.ceil(item.bottom - bounds.bottom);
          }
        }
      }
    },
    write() {
      if (destroyed) return;
      const doReset = pendingReset;
      const doRestoreAnchor = pendingRestoreAnchor;
      const doSmooth = pendingSmooth;
      const doSnap = pendingSnap;
      const doResize = pendingResize;
      const doReveal = pendingReveal;
      pendingReset = false;
      pendingCaptureAnchor = false;
      pendingRestoreAnchor = false;
      pendingSmooth = false;
      pendingSnap = false;
      pendingResize = false;
      pendingReveal = false;
      if (doReset) {
        viewport.scrollTop = 0;
        lastScrollTop = 0;
      }
      if (doReveal) {
        if (readRevealDx !== 0) viewport.scrollLeft += readRevealDx;
        if (readRevealDy !== 0) viewport.scrollTop += readRevealDy;
      }
      if (opts.pin !== "bottom") return;
      const maxScroll = Math.max(0, readScrollHeight - readClientHeight);
      const clampedTop = Math.max(0, Math.min(readScrollTop, maxScroll));
      const distFromBottom = Math.max(0, maxScroll - clampedTop);
      if (doRestoreAnchor) {
        anchorRecord = null;
        if (!pinned && readAnchorDelta !== 0) {
          programmaticFlush = true;
          viewport.scrollTop = Math.max(0, readScrollTop + readAnchorDelta);
          const nextTop = Math.max(0, Math.min(viewport.scrollTop, maxScroll));
          lastScrollTop = nextTop;
          lastScrollHeight = readScrollHeight;
          lastClientHeight = readClientHeight;
          emitAway(computeAway(readScrollHeight, readClientHeight, Math.max(0, maxScroll - nextTop)));
          queueMicrotask(() => {
            programmaticFlush = false;
          });
          return;
        }
      }
      if (doSmooth && typeof viewport.scrollTo === "function") {
        pinned = true;
        upwardGesture = false;
        smoothActive = true;
        emitAway(false);
        viewport.scrollTo({ top: readScrollHeight, behavior: "smooth" });
        return;
      }
      if (pinned && (doSnap || doResize && distFromBottom > 1)) {
        smoothActive = false;
        upwardGesture = false;
        if (distFromBottom > 1 || doSnap) {
          programmaticFlush = true;
          viewport.scrollTop = readScrollHeight;
          lastScrollTop = maxScroll;
          lastScrollHeight = readScrollHeight;
          lastClientHeight = readClientHeight;
          emitAway(false);
          queueMicrotask(() => {
            programmaticFlush = false;
          });
          return;
        }
      }
      lastScrollTop = clampedTop;
      lastScrollHeight = readScrollHeight;
      lastClientHeight = readClientHeight;
      emitAway(computeAway(readScrollHeight, readClientHeight, distFromBottom));
    }
  };
  const schedulePost = () => {
    if (destroyed) return;
    if (typeof rt.scheduler?.schedulePost === "function") {
      rt.scheduler.schedulePost(postHook);
    } else {
      postHook.read?.();
      postHook.write?.();
    }
  };
  const onScroll = () => {
    if (destroyed || opts.pin !== "bottom") return;
    const scrollHeight = viewport.scrollHeight;
    const clientHeight = viewport.clientHeight;
    const maxScroll = Math.max(0, scrollHeight - clientHeight);
    const clampedTop = Math.max(0, Math.min(viewport.scrollTop, maxScroll));
    const distFromBottom = Math.max(0, maxScroll - clampedTop);
    if (smoothActive && distFromBottom <= 1) {
      smoothActive = false;
    }
    const userUpActive = pointerDown || upwardGesture;
    const layoutChanged = lastScrollHeight > 0 && scrollHeight !== lastScrollHeight || lastClientHeight > 0 && clientHeight !== lastClientHeight;
    const movedUp = clampedTop < lastScrollTop - 1;
    const movedDown = clampedTop > lastScrollTop + 1;
    if (pinned && (programmaticFlush || smoothActive) && !userUpActive) {
    } else if (pinned && layoutChanged && !userUpActive) {
    } else if (movedUp && distFromBottom > 1) {
      pinned = false;
      smoothActive = false;
    } else if (distFromBottom <= STICKY_REPIN_THRESHOLD_PX && (movedDown || distFromBottom <= 1 || scrollHeight <= clientHeight + 2)) {
      pinned = true;
      upwardGesture = false;
    }
    if (!pointerDown && movedUp) {
      upwardGesture = false;
    }
    lastScrollTop = clampedTop;
    lastScrollHeight = scrollHeight;
    lastClientHeight = clientHeight;
    emitAway(computeAway(scrollHeight, clientHeight, distFromBottom));
    if (lastAnchor && !pinned && typeof viewport.getBoundingClientRect === "function") {
      anchorRecord = findFirstVisibleChild(content, viewport.getBoundingClientRect().top);
    }
  };
  const onWheel = (event) => {
    if (destroyed || opts.pin !== "bottom") return;
    if (event.deltaY === 0 || Math.abs(event.deltaY) < Math.abs(event.deltaX)) return;
    if (event.deltaY < 0 && hasScrollableDescendantUp(event.target, viewport, win)) return;
    if (event.deltaY < 0 && viewport.scrollHeight > viewport.clientHeight) {
      upwardGesture = true;
      pinned = false;
      smoothActive = false;
      pendingSnap = false;
      pendingSmooth = false;
    } else if (event.deltaY > 0) {
      upwardGesture = false;
    }
  };
  const onTouchStart = (event) => {
    lastTouchY = event.touches?.[0]?.clientY ?? null;
  };
  const onTouchMove = (event) => {
    if (destroyed || opts.pin !== "bottom") return;
    const y = event.touches?.[0]?.clientY;
    if (typeof y === "number" && lastTouchY !== null) {
      if (y > lastTouchY + 2 && viewport.scrollHeight > viewport.clientHeight && !hasScrollableDescendantUp(event.target, viewport, win)) {
        upwardGesture = true;
        pinned = false;
        smoothActive = false;
        pendingSnap = false;
        pendingSmooth = false;
      } else if (y < lastTouchY - 2) {
        upwardGesture = false;
      }
      lastTouchY = y;
    }
  };
  const onTouchEnd = () => {
    lastTouchY = null;
  };
  const onPointerStart = () => {
    pointerDown = true;
  };
  const onPointerEnd = () => {
    pointerDown = false;
  };
  const onKeyDown = (event) => {
    if (destroyed || opts.pin !== "bottom") return;
    const target = event.target;
    if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) return;
    if (target && target !== viewport.ownerDocument?.body && !viewport.contains(target)) return;
    if (event.key === "ArrowUp" || event.key === "PageUp" || event.key === "Home" || event.key === " " && event.shiftKey) {
      upwardGesture = true;
    }
  };
  if (opts.pin === "bottom") {
    viewport.addEventListener("scroll", onScroll, { passive: true });
    viewport.addEventListener("wheel", onWheel, { passive: true });
    viewport.addEventListener("touchstart", onTouchStart, { passive: true });
    viewport.addEventListener("touchmove", onTouchMove, { passive: true });
    viewport.addEventListener("touchend", onTouchEnd, { passive: true });
    viewport.addEventListener("mousedown", onPointerStart, { passive: true });
    viewport.addEventListener("pointerdown", onPointerStart, { passive: true });
    win?.addEventListener("mouseup", onPointerEnd, { passive: true });
    win?.addEventListener("pointerup", onPointerEnd, { passive: true });
    win?.addEventListener("pointercancel", onPointerEnd, { passive: true });
    win?.addEventListener("keydown", onKeyDown, { passive: true });
  }
  let ro = null;
  if (typeof ResizeObserver !== "undefined" && (opts.pin === "bottom" || opts.reveal === "selected")) {
    ro = new ResizeObserver(() => {
      if (destroyed) return;
      if (opts.pin === "bottom") pendingResize = true;
      if (opts.reveal === "selected") pendingReveal = true;
      schedulePost();
    });
    ro.observe(viewport);
    if (content !== viewport) ro.observe(content);
  }
  return {
    sync(input) {
      if (destroyed) return;
      let dirty = false;
      if (!initialized) {
        initialized = true;
        lastScope = input.scope;
        lastSnap = input.snap;
        lastSmooth = input.smooth;
        lastAnchor = Boolean(input.anchor);
        lastReset = input.reset;
        if (opts.pin === "bottom") {
          pinned = true;
          pendingSnap = true;
          dirty = true;
        }
        if (opts.reveal === "selected") {
          pendingReveal = true;
          dirty = true;
        }
        if (dirty) schedulePost();
        return;
      }
      if (input.reset !== void 0 && input.reset !== lastReset) {
        lastReset = input.reset;
        pendingReset = true;
        dirty = true;
      }
      if (opts.reveal === "selected" && input.changed) {
        pendingReveal = true;
        dirty = true;
      }
      if (opts.pin === "bottom") {
        let scopeChanged = false;
        if (input.scope !== void 0 && input.scope !== lastScope) {
          lastScope = input.scope;
          scopeChanged = true;
          pinned = true;
          upwardGesture = false;
          smoothActive = false;
          anchorRecord = null;
          lastAnchor = false;
          lastScrollTop = 0;
          lastScrollHeight = 0;
          lastClientHeight = 0;
          pendingSnap = true;
          emitAway(false);
          dirty = true;
        }
        if (input.snap !== void 0 && input.snap !== lastSnap) {
          lastSnap = input.snap;
          pinned = true;
          upwardGesture = false;
          smoothActive = false;
          pendingSnap = true;
          emitAway(false);
          dirty = true;
        }
        if (input.smooth !== void 0 && input.smooth !== lastSmooth) {
          lastSmooth = input.smooth;
          pinned = true;
          upwardGesture = false;
          pendingSmooth = true;
          emitAway(false);
          dirty = true;
        }
        const nextAnchor = Boolean(input.anchor);
        const wasAnchor = lastAnchor;
        if (nextAnchor !== lastAnchor) {
          lastAnchor = nextAnchor;
          if (nextAnchor) {
            pinned = false;
            pendingCaptureAnchor = true;
            dirty = true;
          } else if (anchorRecord) {
            pendingRestoreAnchor = true;
            dirty = true;
          }
        }
        if (!scopeChanged && !wasAnchor && !nextAnchor && input.changed) {
          if (pinned) {
            pendingSnap = true;
            dirty = true;
          } else if (lastClientHeight > 0 && !upwardGesture) {
            const prevMaxScroll = Math.max(0, lastScrollHeight - lastClientHeight);
            if (prevMaxScroll - lastScrollTop <= STICKY_REPIN_THRESHOLD_PX) {
              pinned = true;
              pendingSnap = true;
              dirty = true;
            }
          }
        }
      }
      if (dirty) schedulePost();
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      ro?.disconnect();
      ro = null;
      if (opts.pin === "bottom") {
        viewport.removeEventListener("scroll", onScroll);
        viewport.removeEventListener("wheel", onWheel);
        viewport.removeEventListener("touchstart", onTouchStart);
        viewport.removeEventListener("touchmove", onTouchMove);
        viewport.removeEventListener("touchend", onTouchEnd);
        viewport.removeEventListener("mousedown", onPointerStart);
        viewport.removeEventListener("pointerdown", onPointerStart);
        win?.removeEventListener("mouseup", onPointerEnd);
        win?.removeEventListener("pointerup", onPointerEnd);
        win?.removeEventListener("pointercancel", onPointerEnd);
        win?.removeEventListener("keydown", onKeyDown);
      }
      anchorRecord = null;
    }
  };
}
export {
  adaptBackingComponent,
  bindInput,
  createLiveSlotProjector,
  createPcmDomRuntime,
  createScheduler,
  createSlot,
  createSlotProjector,
  createTargetRegistry,
  createWasmContextBridge,
  faultBoundary,
  first,
  focusAutofocus,
  mountPcmPanel,
  mountTarget,
  next,
  pcmApplyTransforms,
  pcmAsCollection,
  pcmCheckedKey,
  pcmClearSlot,
  pcmCommitSlot,
  pcmCommitSlotList,
  pcmCreateDomComp,
  pcmCreateDomExtern,
  pcmCreateScrollport,
  pcmCreateVirtualList,
  pcmDiscriminant,
  pcmFocusAutofocus,
  pcmGetPath,
  pcmIsSelected,
  pcmReadPayloadField,
  pcmSafeUrl,
  pcmScrollNearest,
  positionPopover,
  pushTopLayer,
  reconcileKeyed,
  reconcileVirtual,
  registerTargetAdapter,
  safeUrl,
  scrollIntoViewNearest,
  setControlDisabled,
  tpl,
  tplFrag,
  unmountWithExit
};
