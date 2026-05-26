import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Colors } from "../../constants/Theme";

export interface NewsTopic {
  id: number;
  name: string;
  icon?: keyof typeof Ionicons.glyphMap;
}

interface CategoryTabsProps {
  data: NewsTopic[];
  onSelect?: (item: NewsTopic) => void;
  selectedId?: number;
}

const CategoryTabs = ({ data, onSelect, selectedId }: CategoryTabsProps) => {
  const flatListRef = React.useRef<FlatList>(null);

  const handlePress = (item: NewsTopic, index: number) => {
    onSelect?.(item);
    
    // Auto-scroll to ensure the next item is visible
    if (index < data.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: index + 1,
        animated: true,
        viewPosition: 1, // Ensures the next item is at the end of the view
      });
    }
  };

  const renderItem = ({ item, index }: { item: NewsTopic; index: number }) => {
    const isSelected = selectedId === item.id;

    return (
      <TouchableOpacity 
        onPress={() => handlePress(item, index)}
        style={styles.tabButton}
      >
        <View style={[styles.itemWrapper, isSelected && styles.activeItemWrapper]}>
          {item.icon && (
            <Ionicons 
              name={item.icon} 
              size={18} 
              color={isSelected ? Colors.orange : "#666"} 
              style={styles.icon}
            />
          )}
          <Text
            style={[
              styles.itemText,
              isSelected && styles.selectedText
            ]}
          >
            {item.name}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <FlatList
      ref={flatListRef}
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}
      data={data}
      renderItem={renderItem}
      keyExtractor={(item) => item.id.toString()}
      onScrollToIndexFailed={(info) => {
        // Fallback for when scroll fails (e.g. index not measured yet)
        flatListRef.current?.scrollToOffset({
          offset: info.averageItemLength * info.index,
          animated: true,
        });
      }}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 0,
    marginHorizontal: 16,
    height: 40,
    marginVertical: 4,
  },
  tabButton: {
    marginRight: 20, // Space between tabs
  },
  itemWrapper: {
    flexDirection: "row",
    alignItems: "center",
    height: "100%",
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
    paddingBottom: 4, // Adjust distance from text to line
  },
  activeItemWrapper: {
    borderBottomColor: Colors.orange,
  },
  icon: {
    marginRight: 6,
  },
  itemText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
  },
  selectedText: {
    color: Colors.orange,
    fontWeight: "800",
  },
});

export default CategoryTabs;
