import React from 'react';
import { View, Text } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { Action, AdminUpdatesView, UpdatesView } from './UpdatesViews';
import { productUpdatesService } from './service';
import { refreshProductUnread } from './unread';

export function ProductUpdatesScreen({route,navigation}) {
  const {user}=useAuth();
  if(!user?.id)return <View style={{padding:24,gap:16,backgroundColor:'white',flex:1}}><Text style={{fontSize:22,fontWeight:'700'}}>What's new in Keepr</Text><Text>Sign in to see updates and send feedback.</Text><Action onPress={()=>navigation.navigate('Auth',{returnTo:'/whats-new'})}>Sign in</Action></View>;
  return <UpdatesView key={user.id} service={productUpdatesService} postId={route?.params?.postId}
    onRead={()=>refreshProductUnread(user.id)} onBack={()=>navigation.canGoBack()?navigation.goBack():navigation.navigate('PersonalModule')}/>;
}
export function AdminProductUpdatesPanel() {
  const {user}=useAuth();
  if(!user?.id)return null;
  return <AdminUpdatesView key={user.id} service={productUpdatesService}/>;
}
