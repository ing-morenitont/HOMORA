import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GroupStackParamList } from '../types';

import GroupsListScreen from '../screens/group/GroupsListScreen';
import GroupDetailScreen from '../screens/group/GroupDetailScreen';
import CreateGroupScreen from '../screens/group/CreateGroupScreen';
import GroupSettingsScreen from '../screens/group/GroupSettingsScreen';
import JoinGroupScreen from '../screens/group/JoinGroupScreen';
import ChatScreen from '../screens/chat/ChatScreen';

const Stack = createNativeStackNavigator<GroupStackParamList>();

export default function GroupsNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="GroupsList" component={GroupsListScreen} />
      <Stack.Screen name="GroupDetail" component={GroupDetailScreen} />
      <Stack.Screen name="CreateGroup" component={CreateGroupScreen} />
      <Stack.Screen name="GroupSettings" component={GroupSettingsScreen} />
      <Stack.Screen name="JoinGroup" component={JoinGroupScreen} />
    </Stack.Navigator>
  );
}
