import { StatusBar } from "expo-status-bar";
import React from "react";
import { StyleSheet, View, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { NewsTopic } from "../../component/read/CategoryTabs";
import ExclusiveNews from "../../component/read/ExclusiveNews";
import Header from "../../component/read/Header";
import TrendingNews from "../../component/read/TrendingNews";
import { Colors} from "../../constants/Theme";

import Animated, {
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import Devider from "./../../component/common/Devider";
import Spacer from "./../../component/common/Spacer";

const LOGO_SECTION_HEIGHT = 56;
const TABS_SECTION_HEIGHT = 36;
const HEADER_TOTAL_HEIGHT = LOGO_SECTION_HEIGHT + TABS_SECTION_HEIGHT;

const Read = () => {
  const insets = useSafeAreaInsets();
  const [selectedCategory, setSelectedCategory] = React.useState(1);
  const newsTopic: NewsTopic[] = [
    { id: 1, name: "Top News", icon: "megaphone-outline" },
    { id: 2, name: "Election 2026", icon: "person-outline" },
    { id: 3, name: "Business", icon: "business-outline" },
    { id: 4, name: "Sports", icon: "football-outline" },
    { id: 5, name: "State City", icon: "location-outline" },
    { id: 6, name: "IPL 2026", icon: "trophy-outline" },
  ];

  const scrollY = useSharedValue(0);
  const headerTranslateY = useSharedValue(0);
  const lastScrollY = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      const currentY = event.contentOffset.y;
      const diff = currentY - lastScrollY.value;

      scrollY.value = currentY;

      if (currentY <= 0) {
        headerTranslateY.value = 0;
      } else {
        headerTranslateY.value = Math.max(
          -LOGO_SECTION_HEIGHT,
          Math.min(0, headerTranslateY.value - diff)
        );
      }

      lastScrollY.value = currentY;
    },
  });

  const animatedHeaderStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: headerTranslateY.value }],
    };
  });

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      {/* Status Bar Background Filler - keeps header content from showing in status area */}
      <View style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: insets.top,
        backgroundColor: '#fff',
        zIndex: 2000,
      }} />

      <Header 
        animatedHeaderStyle={animatedHeaderStyle} 
        data={newsTopic} 
        topInset={insets.top}
        selectedId={selectedCategory}
        onSelect={(item) => setSelectedCategory(item.id)}
      />

      <Animated.ScrollView
        style={styles.content}
        contentContainerStyle={{ paddingTop: HEADER_TOTAL_HEIGHT + insets.top }}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
      >
        {/* Trending News Links */}
        <View
          style={{
            paddingHorizontal: 16,
            borderBottomWidth: 1,
            borderBottomColor: Colors.border,
            paddingBottom: 4,
            backgroundColor: '#fff',
          }}
        >
          <TrendingNews />
        </View>
        <ExclusiveNews
          title={`How to Navigate the "Green Revolution" as a Small Business`}
          gifUrl="https://images.bhaskarassets.com/web2images/521/2026/05/17/gr-cover-18-05-2026_1779039575.gif"
          style={{ marginHorizontal: 16 }}
        />
        <Devider />
        <Spacer height={12} />
        {Array.from({ length: 30 }).map((_, index) => (
          <View key={index} style={styles.card}>
            <Text>Body Content Item {index + 1}</Text>
          </View>
        ))}
      </Animated.ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgPage,
  },
  content: {
    flex: 1,
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 8,
    marginHorizontal: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
});

export default Read;
