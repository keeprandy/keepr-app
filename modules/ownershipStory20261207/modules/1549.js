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
  }), _e.assetHeroIdentity = y;
  var t = r(d[0]);
  r(d[1]), r(d[2]);
  var l = e(r(d[3])),
    n = e(r(d[4])),
    o = e(r(d[5])),
    s = e(r(d[6])),
    c = e(r(d[7])),
    h = r(d[8]);
  r(d[9]);
  var f = r(d[10]),
    u = e(r(d[11])),
    b = e(r(d[12])),
    p = r(d[13]);
  function y({
    assetType: e = "other",
    meta: t = {},
    name: l,
    kac: n
  }) {
    const o = e => null != e && '' !== String(e).trim(),
      s = [],
      c = (e, t, l = "") => {
        o(t) && s.push({
          label: e,
          value: `${t}${l}`
        });
      };
    'boat' === e && (c('Length', t.lengthFeet, ' ft'), c('Engine', t.engineType)), 'vehicle' === e && (c('Trim', t.trim), c('Odometer', t.mileage)), 'home' === e && (c('Area', t.squareFeet, ' sq ft'), c('Bedrooms', t.beds), c('Bathrooms', t.baths));
    return c('boat' === e ? 'HIN / Serial' : 'vehicle' === e ? 'VIN / Serial' : 'Serial', 'vehicle' === e && t.vin || t.serialNumber), s.length || c('Keepr identity', n), {
      title: o(l) ? l : o(t.model) ? t.model : 'Your asset',
      brand: t.make || t.brand || null,
      year: t.year || t.yearBuilt || null,
      specs: s
    };
  }
  function x({
    icon: e,
    label: t,
    onPress: l
  }) {
    return l ? (0, p.jsx)(o.default, {
      accessibilityRole: "button",
      accessibilityLabel: t,
      onPress: l,
      style: F.command,
      children: (0, p.jsx)(h.Ionicons, {
        name: e,
        size: 22,
        color: "#fff"
      })
    }) : null;
  }
  function j({
    assetType: e,
    meta: j,
    name: w,
    kac: C,
    image: S,
    brandImage: k,
    onGallery: v,
    onMore: z,
    moreLabel: keeprMoreLabel = "Manage and share",
    onShare: I
  }) {
    const {
        width: W
      } = (0, c.default)(),
      [H, B] = (0, t.useState)(null),
      T = H || W,
      E = T < 600,
      L = T < 900,
      [D, M] = (0, t.useState)(null),
      [O, P] = (0, t.useState)(null),
      [R, A] = (0, t.useState)(null),
      _ = y({
        assetType: e,
        meta: j,
        name: w,
        kac: C
      }),
      G = (0, b.default)(_.brand);
    k = k || G;
    const K = S?.uri || S,
      N = !!S,
      V = R?.key === K ? Math.max(.9, Math.min(2.4, R.width / R.height)) : 1.5;
    return (0, p.jsxs)(s.default, {
      style: F.hero,
      testID: "asset-hero",
      onLayout: e => B(e.nativeEvent.layout.width),
      children: [(0, p.jsxs)(s.default, {
        style: [F.heading, E && F.headingCompact],
        children: [(0, p.jsxs)(s.default, {
          style: F.identity,
          children: [(0, p.jsx)(n.default, {
            style: F.eyebrow,
            children: [_.year, _.brand].filter(Boolean).join('  /  ') || 'Keepr ownership'
          }), (0, p.jsx)(n.default, {
            accessibilityRole: "header",
            style: [F.title, L && F.titleCompact, E && F.titlePhone],
            children: _.title
          })]
        }), (0, p.jsxs)(s.default, {
          style: F.right,
          children: [(0, p.jsxs)(s.default, {
            style: F.commands,
            children: [(0, p.jsx)(x, {
              icon: "share-outline",
              label: "Share",
              onPress: I
            }), (0, p.jsx)(x, {
              icon: "ellipsis-horizontal",
              label: keeprMoreLabel,
              onPress: z
            })]
          }), k ? (0, p.jsx)(u.default, {
            accessibilityLabel: `${_.brand || 'Asset'} brand`,
            source: k,
            resizeMode: "contain",
            style: [F.brandImage, L && F.brandImageCompact]
          }) : !L && (0, p.jsx)(n.default, {
            style: F.wordmark,
            children: _.brand || 'Keepr.'
          })]
        })]
      }), (0, p.jsxs)(s.default, {
        style: [F.media, F.mediaCompact, {
          height: E ? Math.max(220, Math.min(420, T / V)) : Math.max(280, Math.min(560, T / 2)),
          aspectRatio: undefined
        }],
        children: [N && (0, p.jsxs)(p.Fragment, {
          children: [(0, p.jsx)(u.default, {
            accessibilityLabel: w || _.title,
            source: S,
            resizeMode: "contain",
            onLoad: e => {
              const t = e.nativeEvent?.source;
              t?.width && t?.height && A({
                key: K,
                width: t.width,
                height: t.height
              });
            },
            style: F.image
          })]
        }), !N && (0, p.jsxs)(s.default, {
          style: F.fallback,
          children: [(0, p.jsx)(h.Ionicons, {
            name: "image-outline",
            size: 42,
            color: "#8BA5C8"
          }), (0, p.jsx)(n.default, {
            style: F.fallbackText,
            children: "Your asset. Your story."
          })]
        })]
      }), (0, p.jsxs)(s.default, {
        style: [F.foot, E && F.footCompact],
        children: [(0, p.jsx)(s.default, {
          style: F.specs,
          children: _.specs.map(e => (0, p.jsxs)(s.default, {
            style: F.spec,
            children: [(0, p.jsx)(n.default, {
              style: F.value,
              selectable: !0,
              children: e.value
            }), (0, p.jsx)(n.default, {
              style: F.label,
              children: e.label
            })]
          }, e.label))
        }), v && (0, p.jsxs)(o.default, {
          accessibilityRole: "button",
          accessibilityLabel: "Explore gallery",
          onPress: v,
          style: [F.gallery, E && F.galleryCompact],
          children: [(0, p.jsx)(h.Ionicons, {
            name: "images-outline",
            size: 21,
            color: "#fff"
          }), !E && (0, p.jsxs)(p.Fragment, {
            children: [(0, p.jsx)(n.default, {
              style: F.galleryText,
              children: N ? 'Explore gallery' : 'Add a photo'
            }), (0, p.jsx)(h.Ionicons, {
              name: "arrow-forward",
              size: 18,
              color: "#fff"
            })]
          })]
        })]
      })]
    });
  }
  const F = l.default.create({
    hero: {
      backgroundColor: '#16283D',
      width: '100%',
      overflow: 'hidden'
    },
    backdrop: Object.assign({}, l.default.absoluteFillObject),
    heading: {
      padding: 32,
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 20,
      alignItems: 'flex-start',
      zIndex: 1
    },
    headingCompact: {
      padding: 20,
      gap: 12
    },
    identity: {
      flex: 1,
      minWidth: 0
    },
    eyebrow: {
      color: '#E1EAF4',
      fontSize: 14,
      lineHeight: 22,
      fontWeight: '600'
    },
    title: {
      color: '#FFFFFF',
      fontSize: 56,
      lineHeight: 62,
      fontWeight: '700',
      marginTop: 8,
      flexShrink: 1,
      textShadowColor: '#00000040',
      textShadowOffset: {
        width: 0,
        height: 2
      },
      textShadowRadius: 8
    },
    titleCompact: {
      fontSize: 38,
      lineHeight: 44
    },
    titlePhone: {
      fontSize: 30,
      lineHeight: 36
    },
    right: {
      alignItems: 'flex-end',
      gap: 14,
      maxWidth: '35%'
    },
    commands: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'flex-end',
      gap: 8
    },
    command: {
      width: 44,
      height: 44,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 22,
      backgroundColor: '#13263D88',
      borderWidth: 1,
      borderColor: '#FFFFFF40'
    },
    wordmark: {
      color: '#FFFFFF',
      fontSize: 22,
      lineHeight: 28,
      fontWeight: '500'
    },
    brandImage: {
      width: 140,
      height: 64
    },
    brandImageCompact: {
      width: 80,
      height: 48
    },
    media: {
      width: '100%',
      aspectRatio: 3.5,
      minHeight: 220
    },
    mediaCompact: {
      minHeight: 220,
      backgroundColor: '#F4F6F8'
    },
    image: {
      width: '100%',
      height: '100%'
    },
    fallback: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 16
    },
    fallbackText: {
      color: '#B7CBE3',
      fontSize: 18
    },
    foot: {
      margin: 24,
      marginTop: 0,
      padding: 18,
      flexDirection: 'row',
      gap: 18,
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: '#13263DBB',
      borderRadius: 8,
      borderWidth: 1,
      borderColor: '#FFFFFF30'
    },
    footCompact: {
      margin: 14,
      marginTop: 14,
      padding: 14,
      gap: 12
    },
    specs: {
      flex: 1,
      minWidth: 0,
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 16
    },
    spec: {
      minWidth: 0,
      flexBasis: 110,
      flexGrow: 1,
      flexShrink: 1,
      maxWidth: '100%'
    },
    value: Object.assign({
      fontSize: 15,
      lineHeight: 22,
      color: '#fff',
      fontWeight: '600'
    }, {
      overflowWrap: 'anywhere'
    }),
    label: {
      fontSize: 11,
      lineHeight: 18,
      color: '#B7CBE3',
      marginTop: 3
    },
    gallery: {
      minHeight: 44,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderRadius: 6,
      borderWidth: 1,
      borderColor: '#8CA1B655',
      backgroundColor: '#FFFFFF0A'
    },
    galleryCompact: {
      width: 44,
      height: 44,
      paddingHorizontal: 0,
      paddingVertical: 0
    },
    galleryText: {
      color: '#fff',
      fontSize: 13,
      fontWeight: '600'
    }
  });
}, 1549, [11, 272, 17, 86, 281, 480, 79, 406, 811, 783, 1550, 1478, 1553, 202]);
