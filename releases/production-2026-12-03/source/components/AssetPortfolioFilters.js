import React from 'react';
import {ScrollView,StyleSheet,Text,TouchableOpacity,View}from'react-native';
import {PORTFOLIO_VIEWS}from'../lib/assetPortfolioProjection.mjs';
import {colors}from'../styles/theme';
export default function AssetPortfolioFilters({ value, onChange, counts = {}, incomingHandoffCount = 0, disabled = false }) {
  return (
    <View style={s.wrap}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.row}>
        {PORTFOLIO_VIEWS.map(({ key, label }) => {
          const selected = value === key;
          const needsReview = key === "handoffs" && incomingHandoffCount > 0;
          const count = key === "handoffs" ? (needsReview ? incomingHandoffCount : null) : counts[key];
          return (
            <TouchableOpacity key={key} accessibilityRole="tab"
              accessibilityLabel={needsReview ? `Handoffs, ${incomingHandoffCount} need review` : label}
              accessibilityState={{ selected, disabled }} aria-selected={selected}
              disabled={disabled} onPress={() => onChange(key)}
              style={[s.tab, needsReview && s.attention, selected && s.selected, disabled && s.disabled]}>
              <Text style={[s.label, selected && s.selectedText]}>{label}</Text>
              {Number.isFinite(count) && (
                <Text style={[s.count, needsReview && s.attentionCount, selected && s.selectedText]}>{count}</Text>
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}
const s=StyleSheet.create({attention:{borderColor:colors.brandBlue,backgroundColor:colors.surfaceSubtle},attentionCount:{color:colors.brandBlue,fontWeight:'800'},wrap:{marginVertical:12},row:{gap:8,paddingVertical:2},tab:{minHeight:42,paddingHorizontal:13,paddingVertical:10,borderRadius:11,borderWidth:1,borderColor:colors.border,backgroundColor:'#fff',flexDirection:'row',alignItems:'center',justifyContent:'center',gap:7},selected:{backgroundColor:colors.brandNavy,borderColor:colors.brandNavy},label:{fontSize:13,fontWeight:'600',color:colors.textSecondary},count:{fontSize:11,fontWeight:'600',color:colors.textMuted},selectedText:{color:'#fff'},disabled:{opacity:.55}});
