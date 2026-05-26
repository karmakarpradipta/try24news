import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { StyleSheet, TouchableOpacity, View, Text } from "react-native";
import {
  Menu,
  MenuOption,
  MenuOptions,
  MenuTrigger,
} from "react-native-popup-menu";

interface VideoOverlayProps {
  position: number;
  duration: number;
}

const VideoOverlay = ({
  position,
  duration,
}: VideoOverlayProps) => {
  // Calculate progress percentage
  const progress = duration > 0 ? (position / duration) * 100 : 0;

  return (
    <View style={styles.container}>
      {/* Top Gradient */}
      <LinearGradient
        colors={["rgba(0,0,0,0.5)", "transparent"]}
        style={styles.topGradient}
      />
      
      {/* Top Right Dropdown Menu */}
      <View style={styles.topRightContainer}>
        <Menu>
          <MenuTrigger>
            <View style={styles.iconButton}>
              <Ionicons name="ellipsis-vertical" size={24} color="white" />
            </View>
          </MenuTrigger>
          <MenuOptions customStyles={menuOptionsStyles}>
            <MenuOption onSelect={() => console.log("Save Video")}>
              <View style={styles.menuOptionRow}>
                <Ionicons name="bookmark-outline" size={20} color="black" />
                <Text style={styles.menuText}>Save Video</Text>
              </View>
            </MenuOption>
            <View style={styles.menuDivider} />
            <MenuOption onSelect={() => console.log("Share Video")}>
              <View style={styles.menuOptionRow}>
                <Ionicons name="share-social-outline" size={20} color="black" />
                <Text style={styles.menuText}>Share Video</Text>
              </View>
            </MenuOption>
          </MenuOptions>
        </Menu>
      </View>

      {/* Right Side Actions */}
      <View style={styles.rightActionsContainer}>
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="download-outline" size={28} color="white" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="logo-whatsapp" size={28} color="#25D366" />
        </TouchableOpacity>
      </View>

      {/* Bottom Progress Bar */}
      <View style={styles.bottomSection}>
        <View style={styles.progressBarContainer}>
          <View 
            style={[
              styles.progressBarActive, 
              { width: `${progress}%` }
            ]} 
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "transparent",
    pointerEvents: "box-none",
  },
  topGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 100,
  },
  topRightContainer: {
    position: "absolute",
    top: 16,
    right: 16,
    zIndex: 100,
  },
  rightActionsContainer: {
    position: "absolute",
    right: 16,
    bottom: 24,
    gap: 20,
    zIndex: 10,
    alignItems: "center",
  },
  iconButton: {
    padding: 8,
  },
  actionButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  bottomSection: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
  },
  progressBarContainer: {
    width: "100%",
    height: 2,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
  },
  progressBarActive: {
    height: "100%",
    backgroundColor: "#FF0000",
  },
  menuOptionRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    gap: 12,
  },
  menuText: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
  menuDivider: {
    height: 1,
    backgroundColor: "#eee",
    marginHorizontal: 10,
  },
});

const menuOptionsStyles = {
  optionsContainer: {
    backgroundColor: "white",
    borderRadius: 12,
    width: 180,
    marginTop: 35,
    paddingVertical: 4,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
};

export default VideoOverlay;
