import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, View } from "react-native";
import Animated from "react-native-reanimated";
import { Colors } from "../../constants/Theme";
import CategoryTabs from "./CategoryTabs";

const LOGO_SECTION_HEIGHT = 56;
const TABS_SECTION_HEIGHT = 36;
const HEADER_TOTAL_HEIGHT = LOGO_SECTION_HEIGHT + TABS_SECTION_HEIGHT;

export interface NewsTopic {
  id: number;
  name: string;
}

const Header = ({
  animatedHeaderStyle,
  data,
  topInset,
  selectedId,
  onSelect,
}: {
  animatedHeaderStyle: any;
  data: NewsTopic[];
  topInset: number;
  selectedId?: number;
  onSelect?: (item: NewsTopic) => void;
}) => {
  return (
    <Animated.View
      style={[styles.container, { top: topInset }, animatedHeaderStyle]}
    >
      {/* icon brand */}
      <View style={styles.headerContainer}>
        <Image
          source={require("../../assets/images/try24news.png")}
          style={styles.logo}
        />
        <View style={styles.rightIcons}>
          <Ionicons
            name="search"
            size={24}
            color="#000"
            style={styles.searchIcon}
          />
          <Ionicons name="albums-outline" size={24} style={styles.albumsIcon} />
          <Ionicons name="newspaper-outline" size={24} />
        </View>
      </View>
      <CategoryTabs data={data} selectedId={selectedId} onSelect={onSelect} />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: HEADER_TOTAL_HEIGHT,
    backgroundColor: "#fff",
    zIndex: 1000,
    elevation: 4,
    display: "flex",
    flexDirection: "column",
    gap: 4,
  },
  headerContainer: {
    height: LOGO_SECTION_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingRight: 16,
  },
  logo: {
    height: 40,
    width: 144,
    resizeMode: "contain",
  },
  rightIcons: {
    display: "flex",
    flexDirection: "row",
    gap: 16,
    alignItems: "center",
  },
  searchIcon: {
    paddingRight: 16,
  },
  albumsIcon: {
    borderLeftWidth: 1,
    paddingLeft: 16,
    borderColor: Colors.border,
  },
});

export default Header;
