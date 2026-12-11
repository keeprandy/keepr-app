__d(function (g, r, _i, a, m, _e, d) {
  "use strict";

  let keeprStableStoryComponent;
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
      return keeprStableStoryComponent || (keeprStableStoryComponent = function ReceivedHeroOverview(props) {
        const React = r(11);
        const hero = r(3895).useReceivedHero(props.assetId, props.hero);
        return React.createElement(T, {
          ...props,
          hero,
          continuity: React.createElement(React.Fragment, null, React.createElement(r(3895).OwnershipChapters, {
            assetId: props.assetId,
            onOpenChapter: chapter => {
              const type = chapter.identity?.type;
              const prefix = type === 'vehicle' ? 'vehicle' : type === 'other' ? 'other' : 'boat';
              window.location.assign('/' + prefix + '/' + encodeURIComponent(chapter.asset_id) + '/story?retainedChapterId=' + encodeURIComponent(chapter.id));
            }
          }), props.continuity)
        });
      });
    }
  });
  var o = r(d[0]),
    t = e(o);
  r(d[1]);
  var l = e(r(d[2])),
    n = e(r(d[3])),
    i = e(r(d[4])),
    s = e(r(d[5])),
    c = e(r(d[6])),
    u = r(d[7]),
    f = r(d[8]),
    h = r(d[9]),
    b = e(r(d[10])),
    x = e(r(d[11])),
    p = e(r(d[12])),
    y = r(d[13]),
    GalleryThumbnail = e(r(d[14]));
  function j({
    label: e,
    icon: o = "arrow-forward",
    onPress: t,
    dark: l = !1
  }) {
    return (0, y.jsxs)(s.default, {
      accessibilityRole: "button",
      accessibilityLabel: e,
      onPress: t,
      style: v.button,
      children: [(0, y.jsx)(i.default, {
        style: [v.buttonText, l && v.white],
        children: e
      }), (0, y.jsx)(f.Ionicons, {
        name: o,
        size: 17,
        color: l ? '#fff' : h.colors.brandBlue
      })]
    });
  }
  function w({
    index: e,
    title: o,
    action: t
  }) {
    return (0, y.jsxs)(c.default, {
      style: v.sectionHeading,
      children: [(0, y.jsxs)(c.default, {
        style: v.flex,
        children: [(0, y.jsx)(i.default, {
          style: v.index,
          children: e
        }), (0, y.jsx)(i.default, {
          style: v.h2,
          children: o
        })]
      }), t]
    });
  }
  function S({
    photo: e,
    index: t,
    width: l,
    onPress: n
  }) {
    const u = e.source || {
        uri: e.uri
      },
      [b, x] = (0, o.useState)(null),
      j = u?.uri;
    return (0, y.jsxs)(s.default, {
      accessibilityRole: "button",
      accessibilityLabel: `Open gallery photo ${t + 1}`,
      onPress: n,
      children: [e.attachment ? (0, y.jsx)(GalleryThumbnail.default, {
        attachment: e.attachment,
        uri: j,
        resizeMode: "contain",
        style: [v.photo, {
          width: l
        }]
      }) : j ? (0, y.jsx)(p.default, {
        source: u,
        resizeMode: "contain",
        style: [v.photo, {
          width: l
        }]
      }) : (0, y.jsxs)(c.default, {
        style: [v.photo, {
          width: l,
          alignItems: 'center',
          justifyContent: 'center'
        }],
        children: [(0, y.jsx)(f.Ionicons, {
          name: "image-outline",
          size: 28,
          color: h.colors.textMuted
        }), (0, y.jsx)(i.default, {
          style: v.caption,
          children: "Photo unavailable"
        })]
      }), (0, y.jsx)(i.default, {
        style: v.photoLabel,
        children: String(t + 1).padStart(2, '0')
      })]
    });
  }
  function T({
    assetType: e = "boat",
    assetId: keeprAssetId,
    continuity: keeprContinuity,
    meta: n,
    name: p,
    kac: T,
    hero: B,
    systems: z = [],
    documents: C = [],
    photos: W = [],
    records: I = [],
    actions: k,
    providers: P,
    publicStory: E,
    showPublicView,
    diagnostics: D,
    sourceHistory: H,
    onCurrent: M,
    onV2: N,
    onV3: R,
    onFrozenV4: V,
    onBack: F,
    onMore: O,
    onGallery: L,
    onSystems: A,
    onDocuments: K,
    onKai: G,
    onRecord: _,
    onAddStory: Y,
    onEdit: $,
    onMessages: U,
    onReports: q,
    onNotebooks: J,
    manufacturerResource,
    onSwitchBoat: switchBoat,
    onGalleryPhoto: openGalleryPhoto
  }) {
    const keeprManagementOffset = o.useRef(null),
      keeprManagementRef = o.useRef(null),
      [keeprHelpOpen, keeprSetHelpOpen] = o.useState(false),
      keeprHasContinuity = !!keeprContinuity && e !== 'home',
      keeprOpenManagement = () => {
        const scrollNode = re.current?.getScrollableNode?.(),
          target = keeprManagementRef.current;
        if (scrollNode?.getBoundingClientRect && target?.getBoundingClientRect) {
          re.current.scrollTo({
            y: target.getBoundingClientRect().top - scrollNode.getBoundingClientRect().top + scrollNode.scrollTop,
            animated: true
          });
        } else if (keeprManagementOffset.current !== null) {
          re.current?.scrollTo({
            y: keeprManagementOffset.current,
            animated: true
          });
        }
      };
    const [Q, X] = (0, o.useState)(0),
      [Z, ee] = (0, o.useState)(!1),
      [oe, te] = (0, o.useState)(!1),
      re = (0, o.useRef)(null),
      le = (0, o.useRef)(!1),
      ne = Q >= 800,
      ie = {
        boat: 'boat',
        vehicle: 'vehicle',
        home: 'home'
      }[e] || 'asset',
      se = [{
        value: z.length,
        label: 'System records',
        icon: 'layers-outline',
        press: A
      }, {
        value: I.length,
        label: 'Story records',
        icon: 'time-outline',
        press: M
      }, {
        value: W.length,
        label: 'Photos',
        icon: 'images-outline',
        press: L
      }];
    return (0, y.jsxs)(u.SafeAreaView, {
      testID: e === "home" ? "home-story-overview" : "asset-story-overview",
      style: v.screen,
      onLayout: e => X(e.nativeEvent.layout.width),
      children: [(0, y.jsxs)(l.default, {
        ref: re,
        contentContainerStyle: v.content,
        onContentSizeChange: () => {
          le.current && (le.current = !1, re.current?.scrollToEnd({
            animated: !0
          }));
        },
        children: [(0, y.jsxs)(c.default, {
          style: v.top,
          children: [(0, y.jsx)(j, {
            label: "Back",
            icon: "chevron-back",
            onPress: F
          }), (0, y.jsx)(i.default, {
            style: v.brand,
            children: "Keepr."
          }), (0, y.jsxs)(c.default, {
            style: {
              flexDirection: "row",
              alignItems: "center",
              flexWrap: "wrap"
            },
            children: [switchBoat && (0, y.jsx)(j, {
              label: e === "boat" ? "Change boat" : e === "vehicle" ? "Change vehicle" : e === "home" ? "Change home" : "Change asset",
              icon: "chevron-down",
              onPress: switchBoat
            }), (0, y.jsx)(j, {
              label: "Legacy Story",
              onPress: M
            })]
          })]
        }), (0, y.jsx)(x.default, {
          assetType: e,
          meta: n,
          name: p,
          kac: T,
          image: B,
          onGallery: L,
          moreLabel: keeprHasContinuity ? 'Manage Continuity' : 'Manage and share',
          onMore: keeprHasContinuity ? keeprOpenManagement : () => {
            le.current = !0, ee(!0), Z && re.current?.scrollToEnd({
              animated: !0
            });
          }
        }), (0, y.jsxs)(c.default, {
          style: v.quickTools,
          children: [(0, y.jsxs)(s.default, {
            accessibilityRole: "button",
            accessibilityLabel: "Ask KAI about this asset",
            onPress: G,
            activeOpacity: .85,
            style: v.kaiButton,
            children: [(0, y.jsx)(b.default, {
              size: 38,
              pulse: !1,
              rotate: !1
            }), (0, y.jsx)(i.default, {
              style: v.kaiButtonText,
              children: "Ask KAI"
            })]
          }), K && (0, y.jsx)(j, {
            label: 'Browse Documents',
            icon: 'document-text-outline',
            onPress: K
          }), (Q >= 600 || !K) && (0, y.jsx)(j, {
            label: "Messages",
            icon: "chatbubble-ellipses-outline",
            onPress: U
          }), (0, y.jsx)(j, {
            label: keeprHasContinuity ? 'Manage Continuity' : `Edit ${ie}`,
            icon: keeprHasContinuity ? 'ellipsis-horizontal' : 'create-outline',
            onPress: keeprHasContinuity ? keeprOpenManagement : $
          }), (0, y.jsx)(j, {
            label: "Reports",
            icon: "documents-outline",
            onPress: q
          })]
        }), (0, y.jsx)(c.default, {
          style: v.stats,
          children: se.map(e => (0, y.jsxs)(s.default, {
            accessibilityRole: "button",
            accessibilityLabel: e.label,
            onPress: e.press,
            style: v.stat,
            children: [(0, y.jsx)(f.Ionicons, {
              name: e.icon,
              size: 19,
              color: h.colors.brandBlue
            }), (0, y.jsx)(i.default, {
              style: v.statNumber,
              children: e.value
            }), (0, y.jsx)(i.default, {
              style: v.statLabel,
              children: e.label
            })]
          }, e.label))
        }), (0, y.jsxs)(c.default, {
          style: [v.body, ne && v.bodyWide],
          children: [showPublicView && E, y.jsxs(y.Fragment, {
            children: [(0, y.jsxs)(c.default, {
              style: v.opening,
              children: [(0, y.jsxs)(c.default, {
                style: v.flex,
                children: [(0, y.jsx)(i.default, {
                  style: v.index,
                  children: "YOUR OWNERSHIP, IN VIEW"
                }), (0, y.jsx)(i.default, {
                  style: v.openingTitle,
                  children: "The next chapter starts here."
                })]
              }), (0, y.jsx)(j, {
                label: "Add to Story",
                icon: "add",
                onPress: Y
              })]
            }), keeprAssetId && y.jsx(r(3895).ReceivedOwnershipHistory, {
              assetId: keeprAssetId,
              onDocuments: K
            })]
          }), (0, y.jsxs)(c.default, {
            style: [v.grid, !ne && v.stack],
            children: [(0, y.jsxs)(c.default, {
              style: v.main,
              children: [(0, y.jsx)(c.default, {
                style: v.actionBand,
                children: t.default.isValidElement(k) ? t.default.cloneElement(k, {
                  presentationStyle: v.embeddedCard
                }) : k
              }), (0, y.jsxs)(c.default, {
                style: v.providerBand,
                children: [null, P ? t.default.Children.map(P, e => t.default.isValidElement(e) ? t.default.cloneElement(e, {
                  presentationStyle: v.embeddedCard
                }) : e) : (0, y.jsx)(c.default, {
                  style: v.emptySurface,
                  children: (0, y.jsx)(i.default, {
                    style: v.emptyText,
                    children: "No linked service partners are available in this view."
                  })
                })]
              }), (0, y.jsx)(w, {
                index: "01 / SYSTEMS",
                title: 'boat' === e ? "Know what's on board" : 'Your systems',
                action: (0, y.jsx)(j, {
                  label: "All Systems",
                  onPress: A
                })
              }), (0, y.jsx)(c.default, {
                style: v.systemGrid,
                children: z.slice(0, 6).map(e => (0, y.jsxs)(s.default, {
                  accessibilityRole: "button",
                  onPress: A,
                  style: [v.system, !ne && v.systemMobile],
                  children: [(0, y.jsx)(f.Ionicons, {
                    name: "layers-outline",
                    size: 20,
                    color: h.colors.brandBlue
                  }), (0, y.jsx)(i.default, {
                    style: v.systemName,
                    children: e.name
                  }), (0, y.jsx)(f.Ionicons, {
                    name: "chevron-forward",
                    size: 16,
                    color: h.colors.textMuted
                  })]
                }, e.id))
              }), !z.length && (0, y.jsx)(c.default, {
                style: v.emptySurface,
                children: (0, y.jsx)(i.default, {
                  style: v.emptyText,
                  children: "No System records available."
                })
              }), (0, y.jsx)(w, {
                index: "02 / CONTINUITY",
                title: "A story worth keeping",
                action: (0, y.jsx)(j, {
                  label: "Open Story",
                  onPress: M
                })
              }), I.length ? I.slice(0, 4).map(e => (0, y.jsxs)(s.default, {
                accessibilityRole: "button",
                onPress: () => _(e),
                style: [v.record, v.rowSurface],
                children: [(0, y.jsx)(c.default, {
                  style: v.dot
                }), (0, y.jsxs)(c.default, {
                  style: v.flex,
                  children: [(0, y.jsx)(i.default, {
                    style: v.rowTitle,
                    children: e.title
                  }), (0, y.jsx)(i.default, {
                    style: v.caption,
                    children: e.attribution || e.kind
                  })]
                }), (0, y.jsx)(f.Ionicons, {
                  name: "chevron-forward",
                  size: 16,
                  color: h.colors.textMuted
                })]
              }, `${e.kind}-${e.id}`)) : (0, y.jsxs)(c.default, {
                style: [v.storyEmpty, v.emptySurface],
                children: [(0, y.jsx)(f.Ionicons, {
                  name: "book-outline",
                  size: 34,
                  color: h.colors.brandBlue
                }), (0, y.jsxs)(c.default, {
                  style: v.flex,
                  children: [(0, y.jsx)(i.default, {
                    style: v.rowTitle,
                    children: "Your story starts here."
                  }), (0, y.jsx)(i.default, {
                    style: v.description,
                    children: "No service or Story records yet."
                  }), (0, y.jsx)(j, {
                    label: "Record a moment",
                    icon: "add",
                    onPress: Y
                  })]
                })]
              })]
            }), (0, y.jsxs)(c.default, {
              style: [v.side, !ne && v.sideMobile],
              children: [J && (0, y.jsx)(j, {
                label: "Notebooks",
                icon: "book-outline",
                onPress: J
              }), (0, y.jsx)(w, {
                index: "03 / KNOWLEDGE",
                title: "The essentials",
                action: (0, y.jsx)(j, {
                  label: "Open",
                  onPress: K
                })
              }), manufacturerResource ? (0, y.jsx)(j, {
                label: manufacturerResource.title,
                icon: "open-outline",
                onPress: () => window.open(manufacturerResource.url, "_blank", "noopener,noreferrer")
              }) : null, (0, y.jsxs)(s.default, {
                accessibilityRole: "button",
                onPress: K,
                style: v.documentFeature,
                children: [(0, y.jsx)(f.Ionicons, {
                  name: "documents-outline",
                  size: 34,
                  color: h.colors.brandBlue
                }), (0, y.jsx)(i.default, {
                  style: v.documentTitle,
                  children: "Documents & evidence"
                }), (0, y.jsx)(i.default, {
                  style: v.description,
                  children: "Manuals, resources and ownership records."
                }), (0, y.jsxs)(c.default, {
                  style: v.systemBottom,
                  children: [(0, y.jsx)(i.default, {
                    style: v.buttonText,
                    children: "Browse Documents"
                  }), (0, y.jsx)(f.Ionicons, {
                    name: "arrow-forward",
                    size: 20,
                    color: h.colors.brandBlue
                  })]
                })]
              }), C.slice(0, 3).map((e, o) => (0, y.jsxs)(s.default, {
                accessibilityRole: "button",
                onPress: K,
                style: [v.documentRow, v.rowSurface, v.documentSpacing],
                children: [(0, y.jsx)(f.Ionicons, {
                  name: "document-text-outline",
                  size: 19,
                  color: h.colors.textMuted
                }), (0, y.jsx)(i.default, {
                  style: [v.rowTitle, v.flex],
                  children: e.title || e.file_name || e.name || 'Attached resource'
                })]
              }, e.id || o)), H, (0, y.jsx)(c.default, {
                style: v.intelligenceSurface,
                children: (0, y.jsx)(j, {
                  label: "Keepr Context & enrichment",
                  icon: oe ? 'chevron-up' : 'chevron-down',
                  onPress: () => te(!oe)
                })
              })]
            })]
          }), oe && (0, y.jsx)(c.default, {
            style: v.diagnostics,
            children: D
          }), (0, y.jsxs)(c.default, {
            style: [v.galleryBand, ne && v.galleryBandWide],
            children: [(0, y.jsx)(w, {
              index: "05 / IN PICTURES",
              title: "Gallery",
              action: (0, y.jsx)(j, {
                label: "View all",
                onPress: L
              })
            }), (0, y.jsx)(i.default, {
              style: v.caption,
              children: "Asset & model photos"
            }), (0, y.jsx)(l.default, {
              horizontal: !0,
              showsHorizontalScrollIndicator: !1,
              contentContainerStyle: v.gallery,
              children: (W.length ? W : B ? [{
                id: 'hero',
                source: B
              }] : []).slice(0, 8).map((e, o) => (0, y.jsx)(S, {
                photo: e,
                index: o,
                width: ne ? 300 : 260,
                onPress: openGalleryPhoto && (e.uri || e.attachment?.storage_path) ? () => openGalleryPhoto(o) : L
              }, e.id || o))
            }), keeprHasContinuity && (0, y.jsxs)(c.default, {
              ref: keeprManagementRef,
              style: v.more,
              onLayout: ({
                nativeEvent
              }) => {
                keeprManagementOffset.current = nativeEvent.layout.y;
              },
              children: [!showPublicView && E, y.jsxs(c.default, {
                style: {
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 10
                },
                children: [y.jsx(i.default, {
                  accessibilityRole: 'header',
                  style: v.h2,
                  children: 'Manage Continuity'
                }), y.jsx(s.default, {
                  accessibilityRole: 'button',
                  accessibilityLabel: 'About Manage Continuity',
                  onPress: () => keeprSetHelpOpen(true),
                  children: y.jsx(f.Ionicons, {
                    name: 'help-circle-outline',
                    size: 22,
                    color: h.colors.brandBlue
                  })
                })]
              }), y.jsxs(c.default, {
                style: [v.moreLinks, {
                  borderWidth: 1,
                  borderColor: h.colors.border,
                  borderRadius: 12,
                  padding: 12,
                  marginVertical: 12
                }],
                children: [$ && y.jsx(r(3885).AssetContinuityButton, {
                  action: 'edit',
                  onPress: $
                }), keeprContinuity]
              }), y.jsx(j, {
                label: 'All controls & reports',
                onPress: M
              })]
            }), !keeprHasContinuity && Z && (0, y.jsxs)(c.default, {
              style: v.more,
              children: [(0, y.jsx)(w, {
                index: "MANAGE & SHARE",
                title: "Your Keepr Story"
              }), !showPublicView && E, (0, y.jsxs)(c.default, {
                style: v.moreLinks,
                children: [(0, y.jsx)(j, {
                  label: "Edit Asset",
                  icon: "create-outline",
                  onPress: $
                }), (0, y.jsx)(j, {
                  label: "All controls & reports",
                  onPress: M
                })]
              })]
            }), (0, y.jsxs)(c.default, {
              style: v.footer,
              children: [(0, y.jsx)(i.default, {
                style: v.brand,
                children: "Keepr."
              }), (0, y.jsx)(i.default, {
                selectable: !0,
                style: v.caption,
                children: T
              }), !keeprHasContinuity && (0, y.jsx)(j, {
                label: "Manage & share",
                icon: "ellipsis-horizontal",
                onPress: () => ee(!Z)
              })]
            })]
          })]
        })]
      }), keeprHelpOpen && y.jsxs(r(3884).default, {
        title: 'About Manage Continuity',
        onClose: () => keeprSetHelpOpen(false),
        children: [y.jsx(i.default, {
          style: v.caption,
          children: 'Transfer reviews what can follow the asset during a handoff. Archive & restore moves an asset between your Active and Archived lists while keeping its Story. Remove shows the options available for your relationship to the asset.'
        }), y.jsx(i.default, {
          style: v.caption,
          children: 'Public View controls what anyone with a public link can see.'
        })]
      }), (0, y.jsx)(c.default, {
        style: v.nav,
        children: [['Overview', 'home-outline', () => re.current?.scrollTo({
          y: 0,
          animated: !0
        })], ['Systems', 'grid-outline', A], ['Story', 'time-outline', M], ['Documents', 'document-text-outline', K], ['More', 'ellipsis-horizontal', keeprHasContinuity ? keeprOpenManagement : O]].map(([e, o, t]) => (0, y.jsxs)(s.default, {
          accessibilityRole: "button",
          accessibilityLabel: e,
          onPress: t,
          style: v.navItem,
          children: [(0, y.jsx)(f.Ionicons, {
            name: o,
            size: 20,
            color: 'Overview' === e ? h.colors.brandBlue : h.colors.textMuted
          }), (0, y.jsx)(i.default, {
            style: v.navLabel,
            children: e
          })]
        }, e))
      })]
    });
  }
  const B = {
      backgroundColor: '#FFFFFF',
      borderWidth: 1,
      borderColor: '#DFE4EB',
      borderRadius: 8,
      shadowColor: h.colors.brandNavy,
      shadowOffset: {
        width: 0,
        height: 2
      },
      shadowOpacity: .045,
      shadowRadius: 6,
      elevation: 1
    },
    v = n.default.create({
      emptySurface: Object.assign({}, B, {
        padding: 20
      }),
      emptyText: {
        fontSize: 13,
        lineHeight: 20,
        color: h.colors.textMuted
      },
      rowSurface: Object.assign({}, B, {
        padding: 20,
        marginBottom: 10
      }),
      documentSpacing: {
        marginTop: 10,
        marginBottom: 0
      },
      intelligenceSurface: Object.assign({}, B, {
        marginTop: 22,
        padding: 20
      }),
      intelligenceRow: {
        flexDirection: 'row',
        gap: 12,
        alignItems: 'center'
      },
      galleryBand: {
        backgroundColor: '#FFFFFF',
        marginTop: 28,
        marginHorizontal: -16,
        marginBottom: -16,
        paddingHorizontal: 16,
        borderTopWidth: 1,
        borderTopColor: '#DFE4EB'
      },
      galleryBandWide: {
        marginHorizontal: -28,
        marginBottom: -28,
        paddingHorizontal: 28
      },
      embeddedCard: Object.assign({}, B, {
        padding: 22,
        marginTop: 0,
        marginBottom: 0
      }),
      kaiButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        minHeight: 54,
        paddingHorizontal: 20,
        paddingVertical: 6,
        backgroundColor: h.colors.brandNavy,
        borderRadius: 28,
        margin: 4
      },
      kaiButtonText: {
        fontSize: 18,
        fontWeight: "700",
        color: "#fff"
      },
      quickTools: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-around',
        padding: 8,
        backgroundColor: h.colors.surface,
        borderBottomWidth: 1,
        borderColor: h.colors.border
      },
      providerBand: {
        paddingTop: 8,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderColor: h.colors.border,
        gap: 8
      },
      screen: {
        flex: 1,
        backgroundColor: '#F2F4F7'
      },
      content: {
        width: '100%',
        maxWidth: 1280,
        alignSelf: 'center'
      },
      top: {
        minHeight: 58,
        paddingHorizontal: 14,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#fff',
        paddingRight: 88,
        flexWrap: "wrap",
        gap: 8
      },
      brand: {
        fontSize: 25,
        fontWeight: '800',
        color: h.colors.brandNavy
      },
      button: {
        minHeight: 44,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 7,
        paddingHorizontal: 4
      },
      buttonText: {
        fontSize: 12,
        fontWeight: '700',
        color: h.colors.brandBlue
      },
      white: {
        color: '#fff'
      },
      flex: {
        flex: 1,
        minWidth: 0
      },
      hero: {
        backgroundColor: h.colors.brandNavy,
        overflow: 'hidden'
      },
      heroImage: {
        position: 'absolute',
        width: '100%'
      },
      heroImageWide: {
        height: '100%',
        top: 0
      },
      heroImageMobile: {
        height: 240,
        top: 140
      },
      heroHeading: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        padding: 22,
        backgroundColor: h.colors.brandNavy
      },
      heroHeadingWide: {
        paddingHorizontal: 28,
        paddingVertical: 22
      },
      heroEyebrow: {
        fontSize: 11,
        fontWeight: '700',
        color: h.colors.brandBlueLight
      },
      heroTitle: {
        fontSize: 30,
        lineHeight: 34,
        fontWeight: '800',
        color: '#fff',
        marginTop: 8
      },
      heroTitleWide: {
        fontSize: 38,
        lineHeight: 42
      },
      heroRule: {
        width: 42,
        height: 3,
        backgroundColor: h.colors.brandBlue,
        marginTop: 16
      },
      heroFoot: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        paddingHorizontal: 20,
        paddingVertical: 14,
        backgroundColor: h.colors.brandNavy,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8
      },
      heroSmall: {
        fontSize: 9,
        color: h.colors.brandBlueLight
      },
      heroIdentity: {
        fontSize: 13,
        color: '#fff',
        fontWeight: '600',
        marginTop: 5
      },
      stats: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: h.colors.border
      },
      stat: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 15,
        gap: 4
      },
      statNumber: {
        fontSize: 24,
        fontWeight: '700',
        color: h.colors.brandNavy
      },
      statLabel: {
        fontSize: 11,
        color: h.colors.textMuted
      },
      body: {
        padding: 16
      },
      bodyWide: {
        padding: 28
      },
      opening: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginVertical: 8,
        marginBottom: 20
      },
      index: {
        fontSize: 10,
        fontWeight: '700',
        color: h.colors.brandBlue,
        marginBottom: 7
      },
      openingTitle: {
        fontSize: 23,
        lineHeight: 29,
        fontWeight: '700',
        color: h.colors.brandNavy
      },
      grid: {
        flexDirection: 'row',
        gap: 28
      },
      stack: {
        flexDirection: 'column',
        gap: 0
      },
      main: {
        flex: 1,
        minWidth: 0
      },
      side: {
        width: 300,
        paddingTop: 0
      },
      sideMobile: {
        width: '100%'
      },
      actionBand: {
        marginBottom: 16
      },
      sectionHeading: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingTop: 20,
        paddingBottom: 12
      },
      h2: {
        fontSize: 21,
        fontWeight: '700',
        color: h.colors.brandNavy
      },
      systemGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10
      },
      system: Object.assign({}, B, {
        flexBasis: '46%',
        flexGrow: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        padding: 20,
        minHeight: 88
      }),
      systemMobile: {
        flexBasis: '100%'
      },
      systemTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16
      },
      ordinal: {
        fontSize: 11,
        color: h.colors.textMuted
      },
      systemName: {
        fontSize: 14,
        lineHeight: 20,
        fontWeight: '600',
        color: h.colors.brandNavy,
        flex: 1
      },
      systemBottom: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 8,
        marginTop: 18
      },
      caption: {
        fontSize: 11,
        lineHeight: 17,
        color: h.colors.textMuted
      },
      empty: {
        paddingVertical: 12,
        color: h.colors.textMuted
      },
      record: {
        flexDirection: 'row',
        gap: 14,
        paddingVertical: 18,
        borderBottomWidth: 1,
        borderBottomColor: h.colors.border,
        alignItems: 'center'
      },
      dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: h.colors.brandBlue
      },
      rowTitle: {
        fontSize: 15,
        lineHeight: 21,
        fontWeight: '600',
        color: h.colors.brandNavy
      },
      storyEmpty: {
        paddingVertical: 16,
        flexDirection: 'row',
        gap: 18,
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: h.colors.border
      },
      description: {
        fontSize: 13,
        lineHeight: 20,
        color: h.colors.textMuted,
        marginTop: 8
      },
      documentFeature: Object.assign({}, B, {
        padding: 22
      }),
      documentTitle: {
        fontSize: 18,
        lineHeight: 24,
        color: h.colors.brandNavy,
        fontWeight: '700',
        marginTop: 12
      },
      documentRow: {
        paddingVertical: 16,
        flexDirection: 'row',
        gap: 12,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: h.colors.border
      },
      connectionEmpty: {
        paddingVertical: 18,
        borderTopWidth: 1,
        borderColor: h.colors.border
      },
      intelligence: {
        flexDirection: 'row',
        gap: 12,
        alignItems: 'center',
        marginTop: 22,
        paddingTop: 18,
        borderTopWidth: 1,
        borderColor: h.colors.border
      },
      diagnostics: {
        marginVertical: 20
      },
      gallery: {
        gap: 14,
        paddingVertical: 18
      },
      photo: {
        height: 200,
        backgroundColor: '#E7EDF4',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: h.colors.border
      },
      photoLabel: {
        fontSize: 9,
        fontWeight: '600',
        color: h.colors.textMuted,
        marginTop: 8
      },
      more: {
        paddingVertical: 16
      },
      moreLinks: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 14
      },
      footer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 14,
        paddingVertical: 22,
        borderTopWidth: 1,
        borderColor: h.colors.border
      },
      nav: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderColor: h.colors.border,
        paddingVertical: 8
      },
      navItem: {
        flex: 1,
        minHeight: 44,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 5
      },
      navLabel: {
        fontSize: 10,
        color: h.colors.textMuted
      }
    });
}, 1548, [11, 272, 170, 86, 281, 480, 79, 1150, 811, 783, 1305, 1549, 1478, 202, 3855]);
