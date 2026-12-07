__d(function (g, r, i, a, m, _e, d) {
  "use strict";

  function e(e) {
    return e && e.__esModule ? e : {
      default: e
    };
  }
  Object.defineProperty(_e, '__esModule', {
    value: !0
  }), Object.defineProperty(_e, "default", {
    enumerable: !0,
    get: function () {
      return j;
    }
  });
  var t = e(r(d[0]));
  r(d[1]);
  var n = r(d[2]),
    o = e(r(d[3]));
  r(d[4]);
  var l = e(r(d[5])),
    s = e(r(d[6])),
    c = e(r(d[7])),
    u = e(r(d[8])),
    h = e(r(d[9])),
    f = e(r(d[10])),
    x = r(d[11]),
    b = r(d[12]),
    p = r(d[13]),
    y = r(d[14]);
  function j({
    visible,
    photos,
    initialIndex = 0,
    onClose,
    onMakeHero: keeprMakeHero
  }) {
    const [keeprSavingHero, keeprSetSavingHero] = n.useState(false);
    const keeprHeroPending = n.useRef(false);
    const insets = (0, b.useSafeAreaInsets)();
    const items = Array.isArray(photos) ? photos.filter(photo => photo?.uri || photo?.attachment?.storage_path) : [];
    const clamp = index => Math.max(0, Math.min(index, items.length - 1));
    const [index, setIndex] = (0, n.useState)(() => clamp(Number(initialIndex) || 0));
    const gesture = (0, n.useRef)(null);
    const advance = direction => setIndex(current => clamp(current + direction));
    (0, n.useEffect)(() => {
      if (visible) setIndex(clamp(Number(initialIndex) || 0));
    }, [visible, initialIndex, items.length]);
    (0, n.useEffect)(() => {
      if (!visible || typeof window === "undefined") return;
      const onKey = event => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        const direction = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
        if (direction) {
          event.preventDefault();
          advance(direction);
        }
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, [visible, items.length]);
    if (!visible || !items.length) return null;
    const selected = clamp(index);
    const photo = items[selected];
    const navButton = (direction, label, icon, disabled) => (0, y.jsx)(u.default, {
      accessibilityRole: "button",
      accessibilityLabel: label,
      disabled,
      onPress: () => advance(direction),
      style: [I.closeButton, {
        width: 48,
        height: 48,
        backgroundColor: "rgba(30,41,59,.92)",
        opacity: disabled ? .35 : 1
      }],
      children: (0, y.jsx)(x.Ionicons, {
        name: icon,
        size: 25,
        color: p.colors.brandWhite
      })
    });
    return (0, y.jsx)(l.default, {
      visible: true,
      transparent: true,
      animationType: "fade",
      onRequestClose: onClose,
      statusBarTranslucent: true,
      children: (0, y.jsxs)(f.default, {
        style: I.backdrop,
        children: [(0, y.jsx)(f.default, {
          style: {
            flex: 1,
            paddingHorizontal: p.spacing.lg,
            touchAction: "pan-y"
          },
          onTouchStart: event => {
            const touch = event.nativeEvent.touches?.[0] || event.nativeEvent;
            gesture.current = event.nativeEvent.touches?.length > 1 ? null : {
              x: touch.pageX,
              y: touch.pageY
            };
          },
          onTouchCancel: () => {
            gesture.current = null;
          },
          onTouchEnd: event => {
            const start = gesture.current;
            gesture.current = null;
            const touch = event.nativeEvent.changedTouches?.[0] || event.nativeEvent;
            if (!start) return;
            const dx = touch.pageX - start.x,
              dy = touch.pageY - start.y;
            if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.25) advance(dx < 0 ? 1 : -1);
          },
          children: (0, y.jsx)(t.default, {
            attachment: photo.attachment,
            uri: photo.uri,
            original: true,
            style: I.image,
            resizeMode: "contain"
          }, selected)
        }), (0, y.jsxs)(f.default, {
          style: [I.topBar, {
            top: insets.top + 36,
            paddingHorizontal: p.spacing.lg
          }],
          pointerEvents: "box-none",
          children: [(0, y.jsx)(u.default, {
            onPress: onClose,
            style: I.closeButton,
            accessibilityRole: "button",
            accessibilityLabel: "Close photo viewer",
            children: (0, y.jsx)(x.Ionicons, {
              name: "close",
              size: 22,
              color: p.colors.brandWhite
            })
          }), typeof keeprMakeHero === "function" && !!photo.placement_id && !photo.isInheritedModelMedia && (0, y.jsxs)(u.default, {
            testID: "gallery-make-hero",
            accessibilityRole: "button",
            accessibilityLabel: photo.isHero ? "Current hero" : "Make hero",
            disabled: !!photo.isHero || keeprSavingHero,
            onPress: async () => {
              if (keeprHeroPending.current || photo.isHero) return;
              keeprHeroPending.current = true;
              keeprSetSavingHero(true);
              try {
                await keeprMakeHero(photo);
              } finally {
                keeprHeroPending.current = false;
                keeprSetSavingHero(false);
              }
            },
            style: [I.counterPill, {
              minWidth: 112,
              minHeight: 44,
              height: 44,
              flexDirection: "row",
              gap: 8,
              opacity: photo.isHero || keeprSavingHero ? 0.5 : 1
            }],
            children: [(0, y.jsx)(x.Ionicons, {
              name: photo.isHero ? "star" : "star-outline",
              size: 20,
              color: p.colors.brandWhite
            }), (0, y.jsx)(c.default, {
              style: I.counterText,
              children: keeprSavingHero ? "Saving…" : photo.isHero ? "Current hero" : "Make hero"
            })]
          }), (0, y.jsx)(f.default, {
            style: I.counterPill,
            children: (0, y.jsxs)(c.default, {
              style: I.counterText,
              children: [selected + 1, " / ", items.length]
            })
          })]
        }), items.length > 1 && (0, y.jsxs)(f.default, {
          pointerEvents: "box-none",
          style: {
            position: "absolute",
            left: 14,
            right: 14,
            top: "50%",
            marginTop: -24,
            flexDirection: "row",
            justifyContent: "space-between"
          },
          children: [navButton(-1, "Previous photo", "chevron-back", selected === 0), navButton(1, "Next photo", "chevron-forward", selected === items.length - 1)]
        })]
      })
    });
  }
  const I = s.default.create({
    backdrop: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.98)"
    },
    topBar: {
      position: "absolute",
      left: 0,
      right: 0,
      zIndex: 10,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between"
    },
    closeButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: "rgba(15,23,42,0.8)",
      alignItems: "center",
      justifyContent: "center"
    },
    counterPill: {
      minWidth: 64,
      height: 32,
      paddingHorizontal: 12,
      borderRadius: 16,
      backgroundColor: "rgba(15,23,42,0.8)",
      alignItems: "center",
      justifyContent: "center"
    },
    counterText: {
      color: p.colors.brandWhite,
      fontSize: 13,
      fontWeight: "700"
    },
    slide: {
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: p.spacing.lg
    },
    image: {
      width: "100%",
      height: "100%"
    }
  });
}, 1543, [3855, 1478, 11, 70, 272, 761, 86, 281, 480, 406, 79, 811, 1150, 783, 202]);
