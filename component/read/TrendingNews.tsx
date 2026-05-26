import { AntDesign } from "@expo/vector-icons";
import React, { useEffect, useRef, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Colors } from "../../constants/Theme";

type TrendingNewsItem = {
  id: number;
  name: string;
};

const trendingNews: TrendingNewsItem[] = [
  { id: 1, name: "Election 2026: Major updates from the polls" },
  { id: 2, name: "IPL Highlights" },
  { id: 3, name: "Stock market hits record high" },
  { id: 4, name: "India wins gold" },
  { id: 5, name: "Weather updates" },
  { id: 6, name: "AI technology breakthroughs" },
];

const TrendingNews = () => {
  const scrollViewRef = useRef<ScrollView>(null);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const scrollX = useRef(0);
  const contentWidth = useRef(0);

  // Auto-scroll logic
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;

    if (isAutoScrolling) {
      interval = setInterval(() => {
        if (contentWidth.current > 0) {
          scrollX.current += 1; // Speed: 1px per step
          
          // Loop back to start if we reached the end of the first set
          if (scrollX.current >= contentWidth.current / 2) {
            scrollX.current = 0;
          }

          scrollViewRef.current?.scrollTo({
            x: scrollX.current,
            animated: false,
          });
        }
      }, 30);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isAutoScrolling]);

  const onScroll = (event: any) => {
    // Keep track of where the user scrolled manually
    scrollX.current = event.nativeEvent.contentOffset.x;
  };

  return (
    <View style={styles.container}>
      <View style={styles.labelContainer}>
        <Text style={styles.title}>Trending</Text>
      </View>

      <View style={styles.tickerWrapper}>
        <ScrollView
          ref={scrollViewRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          scrollEventThrottle={16}
          onScroll={onScroll}
          // Pause auto-scroll when user starts dragging
          onScrollBeginDrag={() => setIsAutoScrolling(false)}
          // Resume auto-scroll when user stops dragging
          onScrollEndDrag={() => setIsAutoScrolling(true)}
          onContentSizeChange={(width) => {
            contentWidth.current = width;
          }}
        >
          {/* We double the data to create a seamless loop */}
          {[...trendingNews, ...trendingNews].map((item, index) => (
            <TouchableOpacity
              key={`${item.id}-${index}`}
              style={styles.itemContainer}
              activeOpacity={0.8}
              onPress={() => console.log("Pressed:", item.name)}
            >
              <Text style={styles.itemText}>{item.name}</Text>
              <AntDesign
                name="right"
                size={14}
                color={Colors.orange}
                style={{ marginLeft: 6 }}
              />
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    height: 42,
    marginVertical: 4,
    elevation: 8,
  },
  labelContainer: {
    paddingRight: 12,
    zIndex: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 14,
    fontWeight: "800",
    color: Colors.red,
    letterSpacing: 0.5,
  },
  tickerWrapper: {
    flex: 1,
  },
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: 12,
    marginVertical: 4,
  },
  itemText: {
    fontSize: 14,
    fontWeight: "600",
  },
});

export default TrendingNews;
