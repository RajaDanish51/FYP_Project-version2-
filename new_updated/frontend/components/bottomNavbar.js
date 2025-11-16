// components/CustomBottomNav.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';

const CustomBottomNav = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const tabs = [
    { name: 'Upload', icon: 'cloud-upload-outline', type: 'Ionicons' },
    { name: 'Logs', icon: 'file-document-outline', type: 'MaterialCommunityIcons' },
    { name: 'Home', icon: 'home-outline', type: 'Ionicons' },
    { name: 'About', icon: 'information-circle-outline', type: 'Ionicons' },
    { name: 'Help', icon: 'help-circle-outline', type: 'Ionicons' },
  ];

  return (
    <View style={styles.bottomNav}>
      {tabs.map((tab, index) => {
        const isActive = route.name === tab.name;
        const color = isActive ? '#FFD700' : '#FFF';

        const IconComp =
          tab.type === 'MaterialCommunityIcons' ? MaterialCommunityIcons : Ionicons;

        return (
          <TouchableOpacity
            key={index}
            style={styles.navItem}
            onPress={() => navigation.navigate(tab.name)}
          >
            <IconComp name={tab.icon} size={26} color={color} />
            <Text style={[styles.navLabel, { color }]}>{tab.name}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 65,
    backgroundColor: '#0f9d58',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
  },
  navItem: {
    alignItems: 'center',
  },
  navLabel: {
    fontSize: 12,
    marginTop: 2,
  },
});

export default CustomBottomNav;
