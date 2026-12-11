__d(function(g,r,i,a,module,exports,d){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = DealerHubCalendar;
var _react = _interopRequireWildcard(r(d[0]));
var _reactNative = r(d[1]);
var _FleetAttention = _interopRequireDefault(r(d[2]));
var _PlanSequenceNotice = _interopRequireDefault(r(d[3]));
var _AssetKaiConversation = _interopRequireDefault(r(d[4]));
var _supabaseClient = r(d[5]);
var _orchestration = r(d[6]);
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const today = () => new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Detroit'
}).format(new Date());
const format = (d, options) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', {
  ...options,
  timeZone: 'UTC'
});
function Button({
  title,
  onPress,
  selected,
  disabled,
  primary
}) {
  return /*#__PURE__*/_react.default.createElement(_reactNative.TouchableOpacity, {
    accessibilityRole: "button",
    accessibilityState: {
      selected: !!selected,
      disabled: !!disabled
    },
    disabled: disabled,
    onPress: onPress,
    style: [s.button, selected && s.selected, primary && s.primary, disabled && {
      opacity: .45
    }]
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: [s.buttonText, (selected || primary) && {
      color: 'white'
    }]
  }, title));
}
const empty = {
  rows: [],
  plans: [],
  prepared: [],
  boats: [],
  gaps: []
};
function DealerHubCalendar({
  organizationId: org,
  assetId = null,
  navigation,
  refreshToken = 0,
  day,
  onDay,
  schedule,
  onOpen
}) {
  const {
      width
    } = (0, _reactNative.useWindowDimensions)(),
    [kaiContext, setKaiContext] = (0, _react.useState)(null),
    [view, setView] = (0, _react.useState)('workWeek'),
    [filter, setFilter] = (0, _react.useState)('attention'),
    [search, setSearch] = (0, _react.useState)(''),
    [pages, setPages] = (0, _react.useState)([null]),
    [snapshot, setSnapshot] = (0, _react.useState)(null),
    [error, setError] = (0, _react.useState)(''),
    [version, setVersion] = (0, _react.useState)(0),
    [loading, setLoading] = (0, _react.useState)(true),
    [selected, setSelected] = (0, _react.useState)(null),
    [start, setStart] = (0, _react.useState)(''),
    [end, setEnd] = (0, _react.useState)(''),
    [notes, setNotes] = (0, _react.useState)(''),
    [approval, setApproval] = (0, _react.useState)(null),
    [reviewError, setReviewError] = (0, _react.useState)(''),
    [saving, setSaving] = (0, _react.useState)(false),
    [notice, setNotice] = (0, _react.useState)(''),
    [kaiMode, setKaiMode] = (0, _react.useState)('next'),
    [coord, setCoord] = (0, _react.useState)(null),
    [assignee, setAssignee] = (0, _react.useState)(null),
    [coordState, setCoordState] = (0, _react.useState)('ready'),
    [coordNote, setCoordNote] = (0, _react.useState)('');
  const lock = (0, _react.useRef)(false),
    request = (0, _react.useRef)(0),
    scope = JSON.stringify(search.trim() ? [org, assetId, pages.at(-1), search.trim()] : [org, assetId, pages.at(-1)]),
    cursor = pages.at(-1);
  (0, _react.useEffect)(() => {
    request.current++;
    setPages([null]);
    setSelected(null);
    setSnapshot(null);
    setKaiContext(null);
  }, [org, assetId, search.trim()]);
  (0, _react.useEffect)(() => {
    let active = true;
    setLoading(true);
    setError('');
    const timer = setTimeout(() => (0, _orchestration.readOrchestration)((n, a) => _supabaseClient.supabase.rpc(n, a), org, {
      asset: assetId,
      cursor,
      search: search.trim()
    }).then(value => {
      if (active) setSnapshot({
        scope,
        value
      });
    }).catch(e => {
      if (active) setError(e.message);
    }).finally(() => {
      if (active) setLoading(false);
    }), search.trim() ? 250 : 0);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [scope, version, refreshToken]);
  const data = snapshot?.scope === scope ? snapshot.value : empty,
    summary = (0, _orchestration.briefing)(data, today());
  const term = search.trim().toLowerCase(),
    matches = data.rows.filter(r => (!term || [r.title, r.asset_name, r.owner_name, r.plan_name, r.responsible_party, r.kac_id, r.hin, r.location].some(v => String(v || '').toLowerCase().includes(term))) && (filter === 'all' || filter === 'attention' && r.care?.bucket !== 'upcoming' && r.is_next || filter === 'upcoming' && r.care?.bucket === 'upcoming' || filter === 'planning' && r.care?.bucket === 'planning' || filter === 'next' && r.is_next || filter === 'owner' && r.is_next && r.actor === 'owner' || filter === 'undated' && !r.day || filter === 'blocked' && r.blocked || filter === 'dates' && r.date_gap || filter === 'review' && r.needs_review));
  const appointments = new Map((schedule?.items || []).filter(r => r.category === 'confirmed').map(r => [r.action_id, r]));
  const calendarRows = data.rows.filter(r => !term || [r.title, r.asset_name, r.owner_name, r.plan_name, r.kac_id, r.hin, r.location].some(v => String(v || '').toLowerCase().includes(term)));
  const currentDay = (0, _orchestration.calendarDay)(day) || today(),
    dow = new Date(currentDay + 'T12:00:00Z').getUTCDay(),
    weekStart = (0, _orchestration.shiftDay)(currentDay, -((dow + 6) % 7)),
    monthStart = currentDay.slice(0, 7) + '-01';
  const gridStart = view === 'month' ? (0, _orchestration.shiftDay)(monthStart, -new Date(monthStart + 'T12:00:00Z').getUTCDay()) : weekStart;
  const length = view === 'day' ? 1 : view === 'workWeek' ? 5 : view === 'month' ? 42 : 7;
  const days = Array.from({
    length
  }, (_, i) => view === 'day' ? currentDay : (0, _orchestration.shiftDay)(gridStart, i));
  const [calendarFeed, setCalendarFeed] = (0, _react.useState)(null),
    [calendarError, setCalendarError] = (0, _react.useState)('');
  const feedKey = JSON.stringify([org, assetId, view === 'month' || view === 'lanes' ? [] : days]);
  (0, _react.useEffect)(() => {
    let active = true;
    setCalendarError('');
    if (view === 'month' || view === 'lanes') {
      setCalendarFeed(null);
      return;
    }
    const rows = [];
    let i = 0;
    Promise.all(Array.from({
      length: Math.min(3, days.length)
    }, async () => {
      while (i < days.length) {
        const d = days[i++];
        const result = await _supabaseClient.supabase.rpc('fleet_ops_plan_schedule', {
          p_org: org,
          p_day: d,
          p_asset: assetId || null
        });
        if (result.error) throw Error(result.error.message || 'Appointment calendar unavailable.');
        if (!Array.isArray(result.data?.items)) throw Error('Appointment calendar response is incomplete.');
        rows.push(...result.data.items.map(r => ({
          ...r,
          day: d
        })));
      }
    })).then(() => {
      if (active) setCalendarFeed({
        key: feedKey,
        rows
      });
    }).catch(e => {
      if (active) setCalendarError(e.message);
    }).finally(() => {});
    return () => {
      active = false;
    };
  }, [feedKey, version, refreshToken]);
  const feed = calendarFeed?.key === feedKey ? calendarFeed.rows : [];
  const timeOf = value => {
    const match = String(value || '').match(/^(\d{1,2}):(\d{2})(?::\d{2})?\s*(AM|PM)?$/i);
    if (!match) return null;
    let hour = Number(match[1]);
    const minute = Number(match[2]);
    if (match[3]) {
      if (hour < 1 || hour > 12) return null;
      hour = hour % 12 + (match[3].toUpperCase() === 'PM' ? 12 : 0);
    }
    if (hour > 23 || minute > 59) return null;
    return hour * 60 + minute;
  };
  const clock = minutes => String(Math.floor(minutes / 60)).padStart(2, '0') + ':' + String(minutes % 60).padStart(2, '0');
  const confirmed = feed.filter(r => r.category === 'confirmed');
  const planTimes = calendarRows.filter(r => r.day && days.includes(r.day) && timeOf(r.time) !== null && !confirmed.some(a => a.action_id === r.action_id && a.day === r.day));
  const allTimes = [...confirmed.map(r => timeOf(r.appointment_time)), ...planTimes.map(r => timeOf(r.time))].filter(n => n !== null);
  const firstHour = Math.min(7, ...allTimes.map(n => Math.floor(n / 60))),
    lastHour = Math.max(19, ...allTimes.map(n => Math.min(24, Math.ceil((n + 30) / 60))));
  const slots = Array.from({
    length: (lastHour - firstHour) * 2
  }, (_, i) => firstHour * 60 + i * 30);
  const hourCalendar = () => _react.default.createElement('div', {
    style: {
      display: 'grid',
      gridTemplateColumns: '54px repeat(' + days.length + ',minmax(110px,1fr))',
      width: '100%',
      minWidth: days.length * 110 + 54,
      border: '1px solid #dce6e9',
      borderRadius: 10,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    key: "time-head",
    style: s.timeHead
  }, "Detroit"), ...days.map(d => /*#__PURE__*/_react.default.createElement(_reactNative.TouchableOpacity, {
    key: 'head' + d,
    accessibilityRole: "button",
    accessibilityLabel: 'View ' + d,
    onPress: () => onDay?.(d),
    style: [s.timeHead, d === currentDay && s.currentDay]
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.dayNumber
  }, format(d, {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  })))), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    key: "all-label",
    style: s.timeHead
  }, "Plan dates"), ...days.map(d => /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    key: 'all' + d,
    style: [s.allDay, d === currentDay && s.currentDay]
  }, calendarRows.filter(r => r.day === d && timeOf(r.time) === null).map(r => card(r, true)), confirmed.filter(r => r.day === d && timeOf(r.appointment_time) === null).map(r => /*#__PURE__*/_react.default.createElement(Button, {
    key: r.action_id,
    title: 'Confirmed · time unavailable · ' + r.title,
    onPress: () => onOpen?.(r)
  })))), ...slots.flatMap(minute => [/*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    key: 'label' + minute,
    style: s.timeLabel
  }, minute % 60 === 0 ? clock(minute) : ''), ...days.map(d => {
    const content = /*#__PURE__*/_react.default.createElement(_reactNative.View, {
      style: s.timeSlot
    }, planTimes.filter(r => r.day === d && Math.floor(timeOf(r.time) / 30) === Math.floor(minute / 30)).map(r => /*#__PURE__*/_react.default.createElement(_reactNative.View, {
      key: r.id
    }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
      style: s.small
    }, "Planned ", r.time), card(r, true))), confirmed.filter(r => r.day === d && timeOf(r.appointment_time) !== null && Math.floor(timeOf(r.appointment_time) / 30) === Math.floor(minute / 30)).map(r => /*#__PURE__*/_react.default.createElement(_reactNative.TouchableOpacity, {
      key: r.action_id,
      accessibilityRole: "button",
      onPress: () => onOpen?.(r),
      style: s.appointment
    }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
      style: s.cardBoat
    }, r.asset_name), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
      style: s.cardTitle
    }, r.title), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
      style: s.small
    }, "Confirmed start \xB7 ", r.appointment_time, " ", r.appointment_zone || ''))));
    return _react.default.createElement('div', {
      key: d + minute,
      onDragOver: e => e.preventDefault(),
      onDrop: e => drop(e, d, clock(minute)),
      style: {
        minWidth: 0,
        borderLeft: '1px solid #e1e8eb',
        borderTop: minute % 60 === 0 ? '1px solid #dce6e9' : '1px dotted #e1e8eb',
        background: d === currentDay ? '#f4faf8' : 'white'
      }
    }, content);
  })]));
  const visibleRows = matches.filter(r => r.day && days.includes(r.day));
  const prepared = (data.prepared || []).filter(p => !term || [p.asset_name, p.owner_name, p.plan_name].some(v => String(v || '').toLowerCase().includes(term)));
  const scopeParams = {
    organizationId: org,
    workspaceId: 'org:' + org
  };
  const openPlan = row => navigation?.navigate('KeeprSpaceModule', {
    screen: 'KeeprSpacePlaybooks',
    params: {
      ...scopeParams,
      assetId: row.asset_id,
      assetName: row.asset_name,
      playbookId: row.plan_id,
      carePlan: true
    }
  });
  const review = async (row, targetDay, targetTime) => {
    if (lock.current) return;
    const id = ++request.current;
    setSelected({
      ...row,
      scope
    });
    setStart(targetDay || row.day || currentDay);
    setEnd(targetDay || row.day || currentDay);
    setNotes(targetTime ? 'Preferred start: ' + targetTime + ' America/Detroit. Time to agree with the owner.' : '');
    setApproval(null);
    setReviewError('');
    setNotice('');
    setCoord(null);
    setAssignee(null);
    setCoordNote('');
    if (row.action_id) {
      const [a, c] = await Promise.all([_supabaseClient.supabase.rpc('plan_action_approval', {
        p_action: row.action_id
      }), _supabaseClient.supabase.rpc('fleet_ops_detail', {
        p_org: org,
        p_kind: 'action',
        p_target: row.action_id
      })]);
      if (id !== request.current) return;
      if (a.error) setReviewError('Approval context is unavailable. Open the existing Action to review its permissions.');else setApproval(a.data);
      if (!c.error && c.data?.item) {
        setCoord(c.data.item);
        setAssignee(c.data.item.assigned_user_id || null);
        setCoordState(c.data.item.state || 'ready');
        setCoordNote(c.data.item.coordination_note || '');
      }
    }
  };
  const close = () => {
    if (lock.current) return;
    request.current++;
    setSelected(null);
    setApproval(null);
    setReviewError('');
  };
  const send = async () => {
    if (lock.current || !selected || selected.scope !== scope) return;
    lock.current = true;
    setSaving(true);
    setReviewError('');
    try {
      await (0, _orchestration.sendProposal)((n, a) => _supabaseClient.supabase.rpc(n, a), org, selected, approval, start, end, notes);
      setNotice('Proposal saved for owner review on the existing Action. The appointment and care due date are unchanged.');
      setSelected(null);
      setVersion(v => v + 1);
    } catch (e) {
      setReviewError(e.message);
    } finally {
      lock.current = false;
      setSaving(false);
    }
  };
  const saveCoord = async () => {
    if (lock.current || !coord?.can_manage || selected?.scope !== scope) return;
    lock.current = true;
    setSaving(true);
    setReviewError('');
    try {
      const r = await _supabaseClient.supabase.rpc('fleet_ops_coordinate', {
        p_org: org,
        p_kind: 'action',
        p_target: selected.action_id,
        p_expected: coord.coordination_updated_at || null,
        p_value: {
          assigned_user_id: assignee,
          state: coordState,
          note: coordNote
        }
      });
      if (r.error) throw r.error;
      setNotice('Team responsibility saved.');
      const fresh = await _supabaseClient.supabase.rpc('fleet_ops_detail', {
        p_org: org,
        p_kind: 'action',
        p_target: selected.action_id
      });
      if (!fresh.error && fresh.data?.item) setCoord(fresh.data.item);
      setVersion(v => v + 1);
    } catch (e) {
      setReviewError(e.message);
    } finally {
      lock.current = false;
      setSaving(false);
    }
  };
  const drop = (event, d, time) => {
    event.preventDefault();
    const id = event.dataTransfer?.getData('text/keepr-step');
    const row = calendarRows.find(r => r.id === id);
    if (row) review(row, d, time);
  };
  const card = (row, compact = false) => {
    const content = /*#__PURE__*/_react.default.createElement(_reactNative.TouchableOpacity, {
      accessibilityRole: "button",
      accessibilityLabel: `Coordinate ${row.title} for ${row.asset_name}`,
      onPress: () => review(row),
      style: [s.card, compact && s.compact, row.is_next && s.nextCard]
    }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
      numberOfLines: compact ? 1 : 2,
      style: s.cardBoat
    }, row.asset_name), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
      numberOfLines: compact ? 2 : 3,
      style: s.cardTitle
    }, row.title), !compact && /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
      style: s.small
    }, row.owner_name, " \xB7 ", row.responsible_party), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
      style: s.small
    }, row.plan_name, " \xB7 ", row.complete, "/", row.total, " complete")), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
      style: s.tags
    }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
      style: [s.tag, row.actor === 'owner' && s.ownerTag]
    }, row.needs_review ? 'Needs reconciliation' : row.is_next ? row.actor === 'owner' ? 'Owner next' : 'Team next' : 'Planned step'), row.blocked && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
      style: [s.tag, s.warning]
    }, "Dependency"), row.date_gap && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
      style: [s.tag, s.warning]
    }, "Timing to reconcile"), appointments.has(row.action_id) && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
      style: [s.tag, s.good]
    }, "Confirmed appointment")));
    return _reactNative.Platform.OS === 'web' ? _react.default.createElement('div', {
      key: row.id,
      style: {
        minWidth: 0
      }
    }, row.action_id ? _react.default.createElement('div', {
      draggable: true,
      role: 'button',
      tabIndex: 0,
      'aria-label': 'Drag ' + row.title + ' for ' + row.asset_name + ' to calendar, or press Enter to choose dates',
      onDragStart: e => {
        e.dataTransfer.setData('text/keepr-step', row.id);
        e.dataTransfer.effectAllowed = 'move';
      },
      onKeyDown: e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          review(row);
        }
      },
      onClick: () => review(row),
      style: {
        cursor: 'grab',
        userSelect: 'none',
        padding: '8px 10px',
        background: '#e4eff3',
        color: '#24546a',
        fontSize: 12,
        fontWeight: 700,
        borderRadius: '8px 8px 0 0'
      }
    }, '⠿ Drag to calendar') : null, content) : /*#__PURE__*/_react.default.createElement(_reactNative.View, {
      key: row.id
    }, content);
  };
  const cell = d => {
    const items = calendarRows.filter(r => r.day === d),
      contents = /*#__PURE__*/_react.default.createElement(_reactNative.View, {
        style: [s.dayCell, d === currentDay && s.currentDay]
      }, /*#__PURE__*/_react.default.createElement(_reactNative.TouchableOpacity, {
        accessibilityRole: "button",
        accessibilityLabel: `View ${d}`,
        onPress: () => onDay?.(d)
      }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
        style: s.dayNumber
      }, format(d, {
        weekday: 'short',
        day: 'numeric'
      }))), items.slice(0, view === 'month' ? 2 : 8).map(r => card(r, true)), items.length > (view === 'month' ? 2 : 8) && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
        style: s.small
      }, "+", items.length - (view === 'month' ? 2 : 8), " more \xB7 open day"), !items.length && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
        style: s.emptyDay
      }, "Open planning space"));
    return _reactNative.Platform.OS === 'web' ? _react.default.createElement('div', {
      key: d,
      onDragOver: e => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
      },
      onDrop: e => drop(e, d),
      style: {
        minWidth: 0
      }
    }, contents) : /*#__PURE__*/_react.default.createElement(_reactNative.View, {
      key: d,
      style: {
        flex: 1,
        minWidth: 130
      }
    }, contents);
  };
  let draft = '';
  try {
    if (selected) draft = (0, _orchestration.proposalFor)(selected, start, end, notes).proposal;
  } catch {}
  return /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.root
  }, /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.hero
  }, /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: {
      flex: 1,
      minWidth: 230
    }
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.eyebrow
  }, "OWNERSHIP \xB7 IN MOTION"), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    accessibilityRole: "header",
    style: s.title
  }, "Ownership calendar"), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.heroCopy
  }, "Plan the work. Coordinate the people. Keep every boat connected.")), /*#__PURE__*/_react.default.createElement(Button, {
    title: "Refresh orchestration",
    onPress: () => setVersion(v => v + 1),
    disabled: loading
  })), error && /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.alert
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    accessibilityRole: "alert"
  }, error), /*#__PURE__*/_react.default.createElement(Button, {
    title: "Retry workspace review",
    onPress: () => setVersion(v => v + 1)
  })), loading && /*#__PURE__*/_react.default.createElement(_reactNative.ActivityIndicator, {
    accessibilityLabel: "Reviewing authorized Plans and next moves"
  }), !!notice && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    accessibilityLiveRegion: "polite",
    style: s.notice
  }, notice), /*#__PURE__*/_react.default.createElement(_reactNative.TextInput, {
    accessibilityLabel: "Find a boat",
    placeholder: "Find a boat by name, owner, HIN or KeeprCode\u2026",
    value: search,
    onChangeText: value => {
      setSearch(value);
      setFilter(value.trim() ? 'all' : 'attention');
    },
    style: s.input
  }), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: [s.workingLayout, width < 1150 && {
      flexDirection: 'column'
    }]
  }, /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.calendarPane
  }, /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.toolbar
  }, [['day', 'Day'], ['workWeek', 'Work week'], ['week', 'Week'], ['month', 'Month'], ['lanes', 'Plan lanes']].map(([v, label]) => /*#__PURE__*/_react.default.createElement(Button, {
    key: v,
    title: label,
    selected: view === v,
    onPress: () => setView(v)
  }))), view !== 'lanes' && /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.toolbar
  }, /*#__PURE__*/_react.default.createElement(Button, {
    title: "Previous period",
    onPress: () => onDay(view === 'month' ? (0, _orchestration.shiftDay)(monthStart, -1).slice(0, 7) + '-01' : (0, _orchestration.shiftDay)(currentDay, view === 'day' ? -1 : -7))
  }), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    accessibilityRole: "header",
    style: s.heading
  }, format(currentDay, {
    month: 'long',
    year: 'numeric'
  })), /*#__PURE__*/_react.default.createElement(Button, {
    title: "Next period",
    onPress: () => onDay(view === 'month' ? (0, _orchestration.shiftDay)(monthStart, 32).slice(0, 7) + '-01' : (0, _orchestration.shiftDay)(currentDay, view === 'day' ? 1 : 7))
  }), /*#__PURE__*/_react.default.createElement(Button, {
    title: "Today",
    onPress: () => onDay(today())
  }), _reactNative.Platform.OS === 'web' && _react.default.createElement('input', {
    type: 'date',
    value: currentDay,
    'aria-label': 'Go to calendar date',
    onChange: e => {
      const d = (0, _orchestration.calendarDay)(e.target.value);
      if (d) onDay(d);
    },
    style: {
      padding: 10,
      border: '1px solid #cbd9df',
      borderRadius: 8,
      color: '#24546a',
      background: 'white'
    }
  })), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.small
  }, "Plan dates \xB7 drag to propose a service window, or open a card to choose dates. Moving a card never silently changes an agreed appointment."), calendarError && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    accessibilityRole: "alert",
    style: s.alert
  }, calendarError, " \xB7 Calendar coverage is incomplete."), view !== 'month' && !calendarError && calendarFeed?.key !== feedKey && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.small
  }, "Refreshing appointments\u2026"), /*#__PURE__*/_react.default.createElement(_reactNative.ScrollView, {
    horizontal: true,
    style: {
      flexGrow: 0
    },
    contentContainerStyle: {
      flexGrow: 1
    }
  }, _reactNative.Platform.OS === 'web' && view !== 'month' ? /*#__PURE__*/_react.default.createElement(_reactNative.ScrollView, {
    nestedScrollEnabled: true,
    style: {
      maxHeight: 560
    }
  }, hourCalendar()) : _reactNative.Platform.OS === 'web' ? _react.default.createElement('div', {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(' + (view === 'day' ? 1 : view === 'workWeek' ? 5 : 7) + ',minmax(0,1fr))',
      gap: 5,
      width: '100%',
      minWidth: width < 740 && view !== 'day' ? 650 : 0
    }
  }, days.map(cell)) : /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.grid
  }, days.map(cell)))), view === 'lanes' && data.plans.map(p => /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    key: p.plan_id,
    style: s.lane
  }, /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.toolbar
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.heading
  }, p.asset_name), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.small
  }, p.plan_name, " \xB7 ", p.complete, "/", p.total, " complete")), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.laneCards
  }, matches.filter(r => r.plan_id === p.plan_id).map(r => /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    key: r.id,
    style: {
      width: 260,
      gap: 5
    }
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.small
  }, (0, _orchestration.dayLabel)(r.day)), card(r)))))), view !== 'lanes' && /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.lane
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.heading
  }, "Selected day \xB7 ", (0, _orchestration.dayLabel)(currentDay)), calendarRows.filter(r => r.day === currentDay).map(r => card(r)), !calendarRows.some(r => r.day === currentDay) && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.small
  }, "No matching Plan steps on this day."), (schedule?.items || []).filter(r => !calendarRows.some(x => x.action_id === r.action_id)).map(r => /*#__PURE__*/_react.default.createElement(Button, {
    key: r.action_id,
    title: `${r.category === 'confirmed' ? 'Confirmed appointment' : 'Action calendar'} · ${r.title}`,
    onPress: () => onOpen(r)
  })))), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: [s.companion, width < 1150 && {
      width: '100%'
    }]
  }, !!term && /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.lane
  }, /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.toolbar
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    accessibilityRole: "header",
    style: s.heading
  }, "Matching boats"), /*#__PURE__*/_react.default.createElement(Button, {
    title: "Clear boat search",
    onPress: () => {
      setSearch('');
      setFilter('attention');
    }
  })), loading ? /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    accessibilityLiveRegion: "polite",
    style: s.small
  }, "Searching Wilson\u2019s connected boats\u2026") : error ? /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.small
  }, "Boat search could not be completed. Retry above.") : /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    accessibilityLiveRegion: "polite",
    style: s.small
  }, data.fleet_total ?? 0, " matching boats \xB7 ", data.boats.length, " shown", data.has_more ? ' · use Next boats for more' : ''), data.boats.map(boat => /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    key: boat.id,
    style: s.card
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.heading
  }, boat.name), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.small
  }, boat.owner_name || 'Owner not recorded', " \xB7 ", [boat.kac_id, boat.serial_number].filter(Boolean).join(' · ')), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.toolbar
  }, /*#__PURE__*/_react.default.createElement(Button, {
    title: 'Open boat ' + boat.name,
    onPress: () => navigation?.navigate('KeeprSpaceModule', {
      screen: 'KeeprSpaceBoat',
      params: {
        ...scopeParams,
        assetId: boat.id,
        kac: boat.kac_id,
        stewardshipId: boat.stewardship_id || null,
        parentRoute: 'KeeprSpaceFleet'
      }
    })
  }), /*#__PURE__*/_react.default.createElement(Button, {
    title: 'View calendar for ' + boat.name,
    onPress: () => navigation?.navigate('KeeprSpaceModule', {
      screen: 'KeeprSpaceFleet',
      params: {
        ...scopeParams,
        assetId: boat.id,
        fleetOpsView: 'schedule',
        scheduleDay: currentDay
      }
    })
  })), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.small
  }, "Actions for this boat"), data.rows.filter(r => r.asset_id === boat.id).slice(0, 8).map(r => card(r, true)), !data.rows.some(r => r.asset_id === boat.id) && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.small
  }, "No active Plan Actions recorded. Open the boat to prepare care."))), !data.boats.length && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.small
  }, "No matching boats. Try the boat name, owner, HIN or KeeprCode."))), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.lane
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    accessibilityRole: "header",
    style: s.heading
  }, "Work to place"), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.small
  }, "Grab the handle and drop onto a day or time. Review the proposed window before sending."), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.toolbar
  }, [['attention', 'Now'], ['upcoming', 'Future care'], ['all', 'All work']].map(([key, label]) => /*#__PURE__*/_react.default.createElement(Button, {
    key: key,
    title: label,
    selected: filter === key,
    onPress: () => setFilter(key)
  }))), /*#__PURE__*/_react.default.createElement(_reactNative.ScrollView, {
    style: {
      maxHeight: 450
    },
    contentContainerStyle: {
      gap: 10
    }
  }, matches.slice(0, 24).map(r => /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    key: r.id
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.small
  }, r.day ? (0, _orchestration.dayLabel)(r.day) : 'Date to agree'), card(r))), !matches.length && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.small
  }, "No work in this view. Choose Future care or All work."))), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.toolbar
  }, [['attention', 'Needs attention now'], ['planning', 'Planning windows'], ['upcoming', 'Future care'], ['review', 'Earlier records'], ['all', 'All open work'], ['next', 'Next moves'], ['owner', 'Owner next'], ['undated', 'Dates to agree'], ['blocked', 'Dependencies'], ['dates', 'Timing gaps']].map(([f, label]) => /*#__PURE__*/_react.default.createElement(Button, {
    key: f,
    title: label,
    selected: filter === f,
    onPress: () => setFilter(f)
  }))), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.lane
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    accessibilityRole: "header",
    style: s.heading
  }, "Prepare for ownership \xB7 ", prepared.length), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.small
  }, "Saved care drafts. Review the boat and agree timing before activation."), prepared.slice(0, 12).map(p => /*#__PURE__*/_react.default.createElement(_reactNative.TouchableOpacity, {
    key: p.plan_id,
    accessibilityRole: "button",
    accessibilityLabel: 'Review prepared Plan ' + p.plan_name + ' for ' + p.asset_name,
    onPress: () => openPlan(p),
    style: s.card
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.cardBoat
  }, p.asset_name), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.cardTitle
  }, p.plan_name), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.small
  }, p.total, " steps \xB7 ", p.dated, " dated \xB7 ", p.owner_name), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.tag
  }, "Prepared \xB7 awaiting activation"))), !prepared.length && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.small
  }, "No prepared drafts on this fleet page.")), /*#__PURE__*/_react.default.createElement(_FleetAttention.default, {
    organizationId: org,
    navigation: navigation
  }), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.metrics
  }, [[summary.activePlans.length, 'Active care', 'attention'], [summary.planningPlans.length, 'Planning window open', 'planning'], [summary.upcomingPlans.length, 'Future care', 'upcoming'], [summary.reviewPlans.length, 'Earlier record gaps', 'review']].map(([n, label, f]) => /*#__PURE__*/_react.default.createElement(_reactNative.TouchableOpacity, {
    key: label,
    accessibilityRole: "button",
    onPress: () => setFilter(f),
    style: s.metric
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.metricValue
  }, n), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.small
  }, label)))), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.kai
  }, /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.toolbar
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    accessibilityRole: "header",
    style: s.heading
  }, "KAI \xB7 Coordination brief"), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.small
  }, "Based on the same Plans shown below")), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.body
  }, summary.text), /*#__PURE__*/_react.default.createElement(Button, {
    title: "Ask KAI across this fleet",
    onPress: () => setKaiContext({})
  }), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.toolbar
  }, /*#__PURE__*/_react.default.createElement(Button, {
    title: "Review next moves",
    selected: kaiMode === 'next',
    onPress: () => {
      setKaiMode('next');
      setFilter('next');
    }
  }), /*#__PURE__*/_react.default.createElement(Button, {
    title: "Find timing gaps",
    selected: kaiMode === 'dates',
    onPress: () => {
      setKaiMode('dates');
      setFilter('dates');
    }
  }), /*#__PURE__*/_react.default.createElement(Button, {
    title: "Prepare spring care",
    selected: kaiMode === 'spring',
    onPress: () => {
      setKaiMode('spring');
      setSearch('');
      setFilter('upcoming');
    }
  })), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.small
  }, kaiMode === 'spring' ? 'Review the spring cohort, then drag an Action into a proposed window. Each owner reviews their own proposal.' : kaiMode === 'dates' ? 'A Plan date is a care commitment. A confirmed appointment is separate. Reconcile differences before changing either.' : 'Open a next move to review readiness, responsibility, and owner approval.')), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.small
  }, "Reviewing ", data.boats.length, " of ", data.fleet_total ?? 0, " connected boats", data.has_more ? ' · more boats on the next page' : '', ". Counts describe this page."), data.gaps.length > 0 && /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.alert
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, null, data.gaps.length, " context reads could not be refreshed. Review may be incomplete."), data.gaps.slice(0, 3).map((g, i) => /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    key: i,
    style: s.small
  }, g.asset_name, ": ", g.message))), data.plans.slice(0, 4).map(plan => /*#__PURE__*/_react.default.createElement(_PlanSequenceNotice.default, {
    key: plan.plan_id,
    assessment: plan.care,
    onOpenStep: () => openPlan(plan)
  })))), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.toolbar
  }, /*#__PURE__*/_react.default.createElement(Button, {
    title: "Previous boats",
    disabled: pages.length === 1 || loading,
    onPress: () => setPages(p => p.slice(0, -1))
  }), /*#__PURE__*/_react.default.createElement(Button, {
    title: "Next boats",
    disabled: !data.has_more || loading,
    onPress: () => setPages(p => [...p, data.next_cursor])
  })), /*#__PURE__*/_react.default.createElement(_reactNative.Modal, {
    visible: !!selected && selected.scope === scope,
    transparent: true,
    onRequestClose: close
  }, /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.scrim
  }, /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    accessibilityViewIsModal: true,
    style: s.dialog
  }, /*#__PURE__*/_react.default.createElement(_reactNative.ScrollView, {
    contentContainerStyle: {
      padding: 24,
      gap: 14
    }
  }, selected && /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.toolbar
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    accessibilityRole: "header",
    style: s.heading
  }, "Schedule Action"), /*#__PURE__*/_react.default.createElement(Button, {
    title: "Close coordination",
    onPress: close,
    disabled: saving
  })), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.titleDark
  }, selected.title), !!notice && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    accessibilityLiveRegion: "polite",
    style: s.notice
  }, notice), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.body
  }, selected.asset_name, " \xB7 ", selected.owner_name), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.small
  }, selected.plan_name, " \xB7 ", selected.complete, "/", selected.total, " complete"), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.small
  }, [selected.kac_id, selected.hin, selected.location].filter(Boolean).join(' · ')), /*#__PURE__*/_react.default.createElement(_reactNative.Text, null, "Responsible: ", selected.responsible_party, " \xB7 ", selected.is_next ? 'Current next move' : 'Later Plan step'), selected.needs_review && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.alert
  }, selected.review_reason, " Review the existing Action before choosing the next move."), selected.blocked && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.alert
  }, "Readiness depends on: ", selected.blocker), selected.date_gap && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.alert
  }, "Plan: ", (0, _orchestration.dayLabel)(selected.day), " \xB7 Action: ", (0, _orchestration.dayLabel)(selected.action_day), ". These dates need reconciliation."), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.toolbar
  }, /*#__PURE__*/_react.default.createElement(Button, {
    title: "Open existing Plan",
    onPress: () => {
      const row = selected;
      close();
      openPlan(row);
    }
  }), selected.action_id && /*#__PURE__*/_react.default.createElement(Button, {
    title: "Open shared Action",
    onPress: () => {
      const row = selected;
      close();
      onOpen(row);
    }
  })), /*#__PURE__*/_react.default.createElement(Button, {
    title: "Ask KAI about this boat",
    onPress: () => {
      const row = selected;
      close();
      setKaiContext({
        assetId: row.asset_id,
        assetName: row.asset_name
      });
    }
  }), coord?.can_manage && /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.lane
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.heading
  }, "Team coordination"), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.small
  }, "Assign the next move inside your organization."), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.toolbar
  }, /*#__PURE__*/_react.default.createElement(Button, {
    title: "Unassigned",
    selected: !assignee,
    onPress: () => setAssignee(null)
  }), (data.staff || []).map(person => /*#__PURE__*/_react.default.createElement(Button, {
    key: person.id,
    title: person.name,
    selected: assignee === person.id,
    onPress: () => setAssignee(person.id)
  }))), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: s.toolbar
  }, [['ready', 'Ready'], ['in_progress', 'In progress'], ['waiting_owner', 'Waiting on owner']].map(([key, title]) => /*#__PURE__*/_react.default.createElement(Button, {
    key: key,
    title: title,
    selected: coordState === key,
    onPress: () => setCoordState(key)
  }))), /*#__PURE__*/_react.default.createElement(_reactNative.TextInput, {
    accessibilityLabel: "Internal coordination note",
    placeholder: "Internal next step",
    value: coordNote,
    onChangeText: setCoordNote,
    maxLength: 1000,
    style: s.input
  }), /*#__PURE__*/_react.default.createElement(Button, {
    title: "Save team coordination",
    disabled: saving,
    onPress: saveCoord
  })), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.heading
  }, "Propose a service window"), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.small
  }, "The owner reviews the proposal on this Action. Confirmation remains a separate step."), approval?.appointment && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.alert
  }, "Existing appointment: ", approval.appointment.date, " \xB7 ", approval.appointment.time, ". A new proposal requires renewed owner approval."), /*#__PURE__*/_react.default.createElement(_reactNative.TextInput, {
    accessibilityLabel: "Proposed window start YYYY-MM-DD",
    placeholder: "Window start \xB7 YYYY-MM-DD",
    value: start,
    onChangeText: setStart,
    style: s.input
  }), /*#__PURE__*/_react.default.createElement(_reactNative.TextInput, {
    accessibilityLabel: "Proposed window end YYYY-MM-DD",
    placeholder: "Window end \xB7 YYYY-MM-DD",
    value: end,
    onChangeText: setEnd,
    style: s.input
  }), /*#__PURE__*/_react.default.createElement(_reactNative.TextInput, {
    accessibilityLabel: "Proposal readiness and access notes",
    placeholder: "Readiness, pickup, access, or questions for the owner",
    value: notes,
    onChangeText: setNotes,
    multiline: true,
    maxLength: 2000,
    style: s.input
  }), !!draft && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.draft
  }, draft), /*#__PURE__*/_react.default.createElement(Button, {
    title: saving ? 'Saving…' : 'Send proposal for owner review',
    primary: true,
    disabled: saving || !draft || approval?.can_propose !== true,
    onPress: send
  }), approval?.can_propose !== true && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: s.small
  }, !selected.action_id ? 'This Plan step has no linked Action. Open its Plan to activate work.' : 'Proposals require the existing Action permission. Open the Action to review available controls.'), !!reviewError && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    accessibilityRole: "alert",
    style: s.error
  }, reviewError)))))), /*#__PURE__*/_react.default.createElement(_AssetKaiConversation.default, {
    visible: !!kaiContext,
    onClose: () => setKaiContext(null),
    assetId: kaiContext?.assetId,
    assetName: kaiContext?.assetName
  }));
}
const s = _reactNative.StyleSheet.create({
  timeHead: {
    padding: 8,
    fontSize: 11,
    backgroundColor: '#edf3f6',
    minHeight: 46
  },
  allDay: {
    padding: 5,
    gap: 5,
    minHeight: 72,
    borderLeftWidth: 1,
    borderColor: '#dce6e9',
    backgroundColor: '#f9fbfc'
  },
  timeLabel: {
    padding: 7,
    fontSize: 11,
    color: '#526776',
    borderTopWidth: 1,
    borderColor: '#e1e8eb'
  },
  timeSlot: {
    minHeight: 34,
    padding: 3,
    gap: 3
  },
  appointment: {
    padding: 8,
    backgroundColor: '#dff3e9',
    borderRadius: 6,
    borderLeftWidth: 3,
    borderColor: '#26735d'
  },
  root: {
    gap: 16
  },
  workingLayout: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 18
  },
  calendarPane: {
    flex: 1,
    minWidth: 0,
    gap: 12
  },
  companion: {
    width: 280,
    gap: 14
  },
  hero: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 18,
    padding: 15,
    borderRadius: 12,
    backgroundColor: '#142e45'
  },
  eyebrow: {
    color: '#9ed8cb',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2
  },
  title: {
    fontSize: 23,
    fontWeight: '800',
    color: '#fff',
    marginVertical: 7
  },
  titleDark: {
    fontSize: 25,
    fontWeight: '800',
    color: '#142e45'
  },
  heroCopy: {
    fontSize: 15,
    color: '#deebf2'
  },
  toolbar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8
  },
  button: {
    paddingHorizontal: 13,
    paddingVertical: 11,
    minHeight: 44,
    borderRadius: 9,
    backgroundColor: '#edf2f5'
  },
  buttonText: {
    color: '#24546a',
    fontSize: 13,
    fontWeight: '700'
  },
  selected: {
    backgroundColor: '#24546a'
  },
  primary: {
    backgroundColor: '#176f61'
  },
  metrics: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10
  },
  metric: {
    flex: 1,
    minWidth: 120,
    padding: 10,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#dce6e9',
    backgroundColor: '#fff'
  },
  metricValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#163f52'
  },
  small: {
    fontSize: 12,
    color: '#526776',
    lineHeight: 18
  },
  body: {
    fontSize: 14,
    color: '#244253',
    lineHeight: 22
  },
  heading: {
    fontSize: 18,
    fontWeight: '800',
    color: '#183d51'
  },
  kai: {
    padding: 13,
    gap: 12,
    backgroundColor: '#eff8f4',
    borderWidth: 1,
    borderColor: '#c9e3d7',
    borderRadius: 14
  },
  input: {
    minHeight: 46,
    padding: 12,
    borderWidth: 1,
    borderColor: '#cbd9df',
    borderRadius: 9,
    backgroundColor: 'white',
    color: '#193d50'
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5
  },
  dayCell: {
    padding: 8,
    gap: 8,
    minHeight: 110,
    borderWidth: 1,
    borderColor: '#e0e8ec',
    borderRadius: 10,
    backgroundColor: '#f8fafb'
  },
  currentDay: {
    borderColor: '#539a91',
    backgroundColor: '#f1f9f6'
  },
  dayNumber: {
    fontSize: 12,
    fontWeight: '800',
    color: '#34586b',
    marginBottom: 5
  },
  emptyDay: {
    fontSize: 11,
    color: '#73858e',
    paddingVertical: 12
  },
  card: {
    padding: 13,
    gap: 6,
    borderWidth: 1,
    borderColor: '#dbe5e9',
    borderRadius: 10,
    backgroundColor: 'white'
  },
  compact: {
    padding: 9
  },
  nextCard: {
    borderLeftWidth: 3,
    borderLeftColor: '#338979'
  },
  cardBoat: {
    fontSize: 11,
    fontWeight: '800',
    color: '#4c6b7a'
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#173d52',
    lineHeight: 19
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4
  },
  tag: {
    fontSize: 10,
    color: '#245f55',
    backgroundColor: '#e8f4ef',
    borderRadius: 5,
    paddingHorizontal: 6,
    paddingVertical: 4
  },
  ownerTag: {
    color: '#8b5d22',
    backgroundColor: '#fff2de'
  },
  warning: {
    color: '#8a5722',
    backgroundColor: '#fff0db'
  },
  good: {
    color: '#1b6b4b',
    backgroundColor: '#dff3e9'
  },
  lane: {
    gap: 11,
    padding: 16,
    borderWidth: 1,
    borderColor: '#dbe5ea',
    borderRadius: 12,
    backgroundColor: '#fafcfd'
  },
  laneCards: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10
  },
  alert: {
    padding: 12,
    gap: 6,
    borderRadius: 8,
    backgroundColor: '#fff1db',
    color: '#714d24'
  },
  notice: {
    padding: 13,
    borderRadius: 9,
    color: '#1d6651',
    backgroundColor: '#e6f5ed'
  },
  error: {
    color: '#9b2838'
  },
  scrim: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#142d4677'
  },
  dialog: {
    width: '100%',
    maxWidth: 740,
    maxHeight: '90%',
    backgroundColor: 'white',
    borderRadius: 18
  },
  draft: {
    padding: 14,
    borderRadius: 8,
    backgroundColor: '#f0f6f9',
    color: '#294c60',
    lineHeight: 22
  }
});
},3864,[11,7802,7807,7804,2347,407,7800]);
