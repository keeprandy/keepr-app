__d(function(g,r,i,a,m,exports,d){const n=id=>r(id).default||r(id);function require(name){switch(name){case "react":return r(11);case "react-native":return {ActivityIndicator:n(405),Image:n(272),ScrollView:n(170),StyleSheet:n(86),Text:n(281),TextInput:n(314),TouchableOpacity:n(480),View:n(79),Modal:n(761),Linking:n(801),RefreshControl:n(169),Platform:n(810),Alert:n(17)};case "react-native-safe-area-context":return r(1150);case "@expo/vector-icons":return r(811);case "expo-image-picker":return r(1294);case "../components/WorkspaceBoatIntake":return r(3867);case "../components/FleetOperations":return r(3834);case "../components/MarineActivator":return r(3845);case "../components/ActivatorBreadcrumb":return r(1496);case "../context/AuthContext":return r(602);case "../context/KaiContext":return r(1311);case "@react-navigation/native":return r(481);case "expo-clipboard":return r(1383);case "../lib/assetIdentity":return r(1502);case "../lib/attachmentsApi":return r(803);case "../styles/layout":return r(1398);case "../hooks/useAssets":return r(1460);case "../context/WorkspaceContext":return r(1499);case "../lib/activatorApi":return r(1500);case "../lib/keeprspaceApi":return r(1484);case "../lib/attachmentsUploader":return r(958);case "../lib/supabaseClient":return r(407);case "../styles/theme":return r(783);case "../modules/marineActivation/maintenance.mjs":return r(3868);case "../modules/marineActivation/contract.mjs":return r(3869);case "../modules/marineActivation/client-api.mjs":return r(3870);case "../modules/marineActivation/catalog.mjs":return r(3871);case "../lib/assetIdentitySuggestions.mjs":return r(3875);case "../components/BoatCatalogReview":return r(3876);case "../components/AssetIdentityInput":return r(3874);default:throw Error('Unknown product import '+name);}}"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = AssetAIContextScreen;
var _react = _interopRequireWildcard(require("react"));
var _reactNative = require("react-native");
var _reactNativeSafeAreaContext = require("react-native-safe-area-context");
var _vectorIcons = require("@expo/vector-icons");
var _native = require("@react-navigation/native");
var Clipboard = _interopRequireWildcard(require("expo-clipboard"));
var _AuthContext = require("../context/AuthContext");
var _KaiContext = require("../context/KaiContext");
var _assetIdentity = require("../lib/assetIdentity");
var _supabaseClient = require("../lib/supabaseClient");
var _attachmentsApi = require("../lib/attachmentsApi");
var _theme = require("../styles/theme");
var _layout = require("../styles/layout");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const AI_DESTINATIONS = [{
  label: "ChatGPT",
  url: "https://chatgpt.com/"
}, {
  label: "Claude",
  url: "https://claude.ai/"
}, {
  label: "Gemini",
  url: "https://gemini.google.com/"
}];
function titleForSource(source) {
  return source?.title || source?.file_name || "Attachment";
}
function roleLabel(role) {
  return String(role || "Other").trim() || "Other";
}
function groupSources(sources, type) {
  return (sources || []).filter(source => source.ai_context === type);
}
function AssetAIContextScreen({
  navigation,
  route
}) {
  const assetId = route?.params?.assetId || route?.params?.boatId || null;
  const assetName = route?.params?.assetName || route?.params?.boatName || "Asset";
  const assetKind = route?.params?.assetKind || route?.params?.assetType || "asset";
  const {
    user
  } = (0, _AuthContext.useAuth)();
  const {
    openConversation
  } = (0, _KaiContext.useKaiContext)();
  const ownerId = user?.id;
  const [loadedSources, setLoadedSources] = (0, _react.useState)(null);
  const [loading, setLoading] = (0, _react.useState)(true);
  const [refreshing, setRefreshing] = (0, _react.useState)(false);
  const [error, setError] = (0, _react.useState)("");
  const [link, setLink] = (0, _react.useState)(null);
  const [shareStatus, setShareStatus] = (0, _react.useState)("");
  const [copyingContext, setCopyingContext] = (0, _react.useState)(false);
  const activeShare = _react.default.useRef(0);
  const cachedPublicContext = _react.default.useRef(null);
  const activeSources = _react.default.useRef(0);
  const sources = loadedSources?.assetId === assetId && loadedSources?.ownerId === ownerId ? loadedSources.rows : [];
  (0, _react.useEffect)(() => {
    const generation = ++activeShare.current;
    setLink(null);
    cachedPublicContext.current = null;
    setShareStatus("");
    setCopyingContext(false);
    if (assetId && ownerId) {
      // Resolve the link from the same RLS-scoped asset as the private source list.
      _supabaseClient.supabase.from("assets").select("kac_id").eq("id", assetId).maybeSingle().then(({
        data,
        error: linkError
      }) => {
        if (generation !== activeShare.current) return;
        const kac = (0, _assetIdentity.assetKacId)(data);
        if (linkError || !kac) {
          setShareStatus(linkError ? "KeeprLink couldn’t be loaded." : "A KeeprLink is unavailable for this asset.");
          return;
        }
        const origin = _reactNative.Platform.OS === "web" ? window.location.origin : process.env.EXPO_PUBLIC_KEEPR_BASE_URL || "https://app.keeprhome.com";
        const address = encodeURIComponent(kac);
        setLink({
          assetId,
          ownerId,
          preview: new URL(`/k/${address}/ai`, origin).href,
          context: new URL(`/api/k/${address}/context?purpose=llm_context`, origin).href
        });
      }).catch(() => {
        if (generation === activeShare.current) setShareStatus("KeeprLink couldn’t be loaded.");
      });
    }
    return () => {
      activeShare.current += 1;
    };
  }, [assetId, ownerId]);
  const publicLink = link?.assetId === assetId && link?.ownerId === ownerId ? link : null;
  async function copyPublicShare(format) {
    if (!publicLink || copyingContext) return;
    const generation = activeShare.current;
    setShareStatus("");
    setCopyingContext(true);
    try {
      let text = publicLink.preview;
      if (format === "context") {
        const retry = cachedPublicContext.current;
        if (retry?.generation !== generation || Date.now() - retry.savedAt > 15000) {
          const response = await fetch(publicLink.context, {
            credentials: "omit"
          });
          const payload = await response.json();
          if (!response.ok || payload?.instructions?.access !== "public_read_only" || payload.purpose !== "llm_context" || !payload.projection) throw Error("Public context unavailable");
          if (generation !== activeShare.current) return;
          cachedPublicContext.current = {
            generation,
            savedAt: Date.now(),
            text: JSON.stringify(payload, null, 2)
          };
        }
        text = cachedPublicContext.current.text;
      }
      if (generation !== activeShare.current) return;
      if (!(await Clipboard.setStringAsync(text))) throw Error("Clipboard unavailable");
      if (generation === activeShare.current) {
        if (format === "context") cachedPublicContext.current = null;
        setShareStatus(format === "context" ? "Public context copied." : "KeeprLink copied.");
      }
    } catch {
      if (generation === activeShare.current) {
        setShareStatus(cachedPublicContext.current?.generation === generation && format === "context" ? "Public context is ready. Tap Copy public context again." : "Couldn’t copy. Try opening the public preview.");
      }
    } finally {
      if (generation === activeShare.current) setCopyingContext(false);
    }
  }
  const openAISettings = () => navigation.navigate("PersonalModule", {
    screen: "PersonalTabs",
    params: {
      screen: "Settings",
      params: {
        section: "ai"
      }
    }
  });
  const loadSources = (0, _react.useCallback)(async (refreshing = false) => {
    const generation = ++activeSources.current;
    setLoading(!refreshing);
    setRefreshing(refreshing);
    setError("");
    try {
      if (!assetId) throw Error("Choose an asset to see its sources.");
      if (!ownerId) throw Error("Sign in to see your Keepr sources.");
      const rows = await (0, _attachmentsApi.listAssetAIContextSources)(assetId, {
        assetKind
      });
      if (generation === activeSources.current) setLoadedSources({
        rows,
        assetId,
        ownerId
      });
    } catch (e) {
      if (generation === activeSources.current) setError(e?.message || "Could not load AI context.");
    } finally {
      if (generation === activeSources.current) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }, [assetId, assetKind, ownerId]);
  (0, _native.useFocusEffect)((0, _react.useCallback)(() => {
    loadSources();
    return () => {
      activeSources.current += 1;
    };
  }, [loadSources]));
  const primary = (0, _react.useMemo)(() => groupSources(sources, _attachmentsApi.AI_CONTEXT_VALUES.PRIMARY), [sources]);
  const supporting = (0, _react.useMemo)(() => groupSources(sources, _attachmentsApi.AI_CONTEXT_VALUES.SUPPORTING), [sources]);
  const systemsCovered = (0, _react.useMemo)(() => {
    const ids = new Set();
    (sources || []).forEach(source => {
      (source.placements || []).forEach(placement => {
        if (placement?.target_type === "system" && placement?.target_id) ids.add(placement.target_id);
      });
    });
    return ids.size;
  }, [sources]);
  const openSource = (0, _react.useCallback)(source => {
    if (!source?.attachment_id) return;
    navigation.navigate("ProofBuilder", {
      assetId,
      assetName,
      assetKind,
      attachmentId: source.attachment_id,
      role: source.role,
      returnRoute: "AssetAIContext"
    });
  }, [assetId, assetKind, assetName, navigation]);
  const goBack = (0, _react.useCallback)(() => {
    if (navigation.canGoBack?.()) navigation.goBack();else navigation.navigate("Dashboard");
  }, [navigation]);
  const SourceGroup = ({
    title,
    empty,
    items
  }) => /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: styles.section
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.sectionTitle
  }, title), items.length === 0 ? /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.emptyText
  }, empty) : items.map(source => /*#__PURE__*/_react.default.createElement(_reactNative.TouchableOpacity, {
    key: source.attachment_id,
    style: styles.sourceRow,
    onPress: () => openSource(source),
    activeOpacity: 0.85
  }, /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: styles.sourceIcon
  }, /*#__PURE__*/_react.default.createElement(_vectorIcons.Ionicons, {
    name: "document-text-outline",
    size: 18,
    color: _theme.colors.primary
  })), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.sourceType,
    numberOfLines: 1
  }, source.ai_context_label), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.sourceTitle,
    numberOfLines: 2
  }, titleForSource(source)), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.sourceMeta,
    numberOfLines: 2
  }, roleLabel(source.role), " \xB7 ", source.scope_label), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.sourceAttribution,
    numberOfLines: 2
  }, "Provided by ", source.contributor), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.sourcePrivacy,
    numberOfLines: 1
  }, "Privacy: ", source.privacy_label)), /*#__PURE__*/_react.default.createElement(_vectorIcons.Ionicons, {
    name: "chevron-forward",
    size: 18,
    color: _theme.colors.textMuted
  }))));
  return /*#__PURE__*/_react.default.createElement(_reactNativeSafeAreaContext.SafeAreaView, {
    style: [_layout.layoutStyles.screen, styles.screen]
  }, /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: styles.header
  }, /*#__PURE__*/_react.default.createElement(_reactNative.TouchableOpacity, {
    style: styles.backBtn,
    onPress: goBack
  }, /*#__PURE__*/_react.default.createElement(_vectorIcons.Ionicons, {
    name: "chevron-back",
    size: 20,
    color: _theme.colors.textPrimary
  })), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.title
  }, "Ask AI"), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.subtitle,
    numberOfLines: 1
  }, assetName))), /*#__PURE__*/_react.default.createElement(_reactNative.ScrollView, {
    contentContainerStyle: styles.body,
    refreshControl: /*#__PURE__*/_react.default.createElement(_reactNative.RefreshControl, {
      refreshing: refreshing,
      onRefresh: () => loadSources(true)
    })
  }, ownerId && assetId && /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: styles.section
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.sectionTitle
  }, "Ask KAI"), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.emptyText
  }, "Ask about this asset inside Keepr."), /*#__PURE__*/_react.default.createElement(_reactNative.TouchableOpacity, {
    accessibilityRole: "button",
    style: styles.primaryButton,
    onPress: () => openConversation({
      assetId,
      assetName
    })
  }, /*#__PURE__*/_react.default.createElement(_vectorIcons.Ionicons, {
    name: "sparkles-outline",
    size: 18,
    color: "#fff"
  }), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.primaryButtonText
  }, "Ask KAI"))), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: styles.section
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.sectionTitle
  }, "KeeprLink"), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.emptyText
  }, "Preview what anyone with the link can see. Paste the link or public context into your AI and ask about this asset."), !!publicLink && /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: styles.shareButtons
  }, /*#__PURE__*/_react.default.createElement(_reactNative.TouchableOpacity, {
    accessibilityRole: "button",
    style: styles.secondaryButton,
    onPress: () => _reactNative.Linking.openURL(publicLink.preview).catch(() => setShareStatus("Couldn’t open the public preview."))
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.secondaryText
  }, "Preview as public")), /*#__PURE__*/_react.default.createElement(_reactNative.TouchableOpacity, {
    accessibilityRole: "button",
    accessibilityState: {
      disabled: copyingContext
    },
    disabled: copyingContext,
    style: styles.secondaryButton,
    onPress: () => copyPublicShare("link")
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.secondaryText
  }, "Copy KeeprLink")), /*#__PURE__*/_react.default.createElement(_reactNative.TouchableOpacity, {
    accessibilityRole: "button",
    accessibilityState: {
      disabled: copyingContext
    },
    disabled: copyingContext,
    style: styles.secondaryButton,
    onPress: () => copyPublicShare("context")
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.secondaryText
  }, "Copy public context"))), !!shareStatus && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    accessibilityLiveRegion: "polite",
    style: styles.emptyText
  }, shareStatus), !!publicLink && /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: styles.shareButtons
  }, AI_DESTINATIONS.map(({
    label,
    url
  }) => /*#__PURE__*/_react.default.createElement(_reactNative.TouchableOpacity, {
    key: label,
    accessibilityRole: "link",
    style: styles.secondaryButton,
    onPress: () => _reactNative.Linking.openURL(url).catch(() => setShareStatus(`Couldn’t open ${label}.`))
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.secondaryText
  }, "Open ", label, " \u2197"))))), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: styles.section
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.sectionTitle
  }, "Connect an AI"), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.emptyText
  }, "Manage ChatGPT access to Keepr and see how to use KeeprLink with other AI tools."), /*#__PURE__*/_react.default.createElement(_reactNative.TouchableOpacity, {
    accessibilityRole: "button",
    style: styles.secondaryButton,
    onPress: openAISettings
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.secondaryText
  }, "Open KeeprLink & AI settings"))), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: styles.summaryRow
  }, /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: styles.summaryItem
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.summaryNumber
  }, primary.length), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.summaryLabel
  }, "Primary Sources")), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: styles.summaryItem
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.summaryNumber
  }, supporting.length), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.summaryLabel
  }, "Supporting Sources")), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: styles.summaryItem
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.summaryNumber
  }, systemsCovered), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.summaryLabel
  }, "Systems Covered"))), ownerId && assetId && /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: styles.section
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.sectionTitle
  }, "Manage AI sources"), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.emptyText
  }, "Open an attachment in Proof Builder to choose its AI Context and Scope. Public KeeprLink visibility is set separately."), /*#__PURE__*/_react.default.createElement(_reactNative.TouchableOpacity, {
    accessibilityRole: "button",
    style: styles.secondaryButton,
    onPress: () => navigation.navigate("AssetAttachments", {
      assetId,
      assetName,
      sourceType: assetKind,
      initialTab: "all"
    })
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.secondaryText
  }, "Browse attachments"))), loading ? /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: styles.loading
  }, /*#__PURE__*/_react.default.createElement(_reactNative.ActivityIndicator, null), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.emptyText
  }, "Loading sources...")) : error ? /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: styles.section
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: styles.errorText
  }, error)) : /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement(SourceGroup, {
    title: "Primary Sources",
    items: primary,
    empty: "No primary sources designated yet."
  }), /*#__PURE__*/_react.default.createElement(SourceGroup, {
    title: "Supporting Sources",
    items: supporting,
    empty: "Service invoices, equipment photos, records, etc., when designated."
  }))));
}
const styles = _reactNative.StyleSheet.create({
  screen: {
    backgroundColor: _theme.colors.background
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: _theme.spacing.lg,
    paddingTop: _theme.spacing.lg,
    paddingBottom: _theme.spacing.sm,
    gap: 10
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: _theme.radius.pill,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: _theme.colors.surfaceSubtle
  },
  title: {
    fontSize: 22,
    fontWeight: "900",
    color: _theme.colors.textPrimary
  },
  subtitle: {
    marginTop: 2,
    fontSize: 13,
    color: _theme.colors.textSecondary
  },
  body: {
    padding: _theme.spacing.lg,
    paddingBottom: _theme.spacing.xl,
    gap: _theme.spacing.md
  },
  shareButtons: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 8
  },
  primaryButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 8,
    minHeight: 44,
    marginTop: 8,
    paddingHorizontal: 14,
    borderRadius: _theme.radius.md,
    backgroundColor: _theme.colors.primary
  },
  primaryButtonText: {
    color: "#fff",
    fontWeight: "800"
  },
  secondaryButton: {
    alignSelf: "flex-start",
    justifyContent: "center",
    minHeight: 44,
    marginTop: 4,
    paddingHorizontal: 12,
    borderRadius: _theme.radius.md,
    borderWidth: 1,
    borderColor: _theme.colors.border
  },
  secondaryText: {
    color: _theme.colors.primary,
    fontWeight: "800"
  },
  summaryRow: {
    flexDirection: "row",
    gap: 8
  },
  summaryItem: {
    flex: 1,
    borderWidth: 1,
    borderColor: _theme.colors.border,
    borderRadius: _theme.radius.md,
    backgroundColor: _theme.colors.surface,
    padding: 10,
    minHeight: 74
  },
  summaryNumber: {
    fontSize: 20,
    fontWeight: "900",
    color: _theme.colors.textPrimary
  },
  summaryLabel: {
    marginTop: 4,
    fontSize: 11,
    fontWeight: "800",
    color: _theme.colors.textSecondary
  },
  section: {
    borderWidth: 1,
    borderColor: _theme.colors.border,
    borderRadius: _theme.radius.md,
    backgroundColor: _theme.colors.surface,
    padding: _theme.spacing.md
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: _theme.colors.textPrimary
  },
  sourceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingTop: _theme.spacing.md,
    marginTop: _theme.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: _theme.colors.border
  },
  sourceIcon: {
    width: 36,
    height: 36,
    borderRadius: _theme.radius.md,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: _theme.colors.surfaceSubtle
  },
  sourceTitle: {
    fontSize: 14,
    fontWeight: "900",
    color: _theme.colors.textPrimary
  },
  sourceType: {
    marginBottom: 3,
    fontSize: 12,
    fontWeight: "900",
    color: _theme.colors.primary
  },
  sourceMeta: {
    marginTop: 3,
    fontSize: 12,
    fontWeight: "800",
    color: _theme.colors.textSecondary
  },
  sourceAttribution: {
    marginTop: 3,
    fontSize: 12,
    color: _theme.colors.textSecondary
  },
  sourcePrivacy: {
    marginTop: 3,
    fontSize: 11,
    color: _theme.colors.textMuted
  },
  emptyText: {
    marginTop: _theme.spacing.sm,
    fontSize: 13,
    color: _theme.colors.textSecondary,
    lineHeight: 18
  },
  loading: {
    alignItems: "center",
    paddingVertical: _theme.spacing.xl
  },
  errorText: {
    color: _theme.colors.danger || "red",
    fontWeight: "800"
  }
});},1641,[]);
