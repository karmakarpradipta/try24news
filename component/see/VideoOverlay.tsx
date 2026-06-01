import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import Slider from "@react-native-community/slider";
import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import React from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated from "react-native-reanimated";
import { Colors } from "../../constants/Theme";

// Helper to format raw seconds into MM:SS format
const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
};

const VideoOverlay = ({
  currentTime,
  duration,
  handleSliderValueChange,
  slidingStart,
  slidingComplete,
  visible,
  animatedStyle,
  handleSkipForward,
  handlePlayPause,
  handleSkipBack,
  hideControls,
  isPlaying,
}: {
  currentTime: number;
  duration: number;
  handleSliderValueChange: (value: number) => void;
  slidingStart: () => void;
  slidingComplete: () => void;
  visible: boolean;
  animatedStyle: any;
  handleSkipForward: () => void;
  handlePlayPause: () => void;
  handleSkipBack: () => void;
  hideControls: () => void;
  isPlaying: boolean;
}) => {
  return (
    <View style={styles.container}>
      {/* Top Gradient */}
      <LinearGradient
        colors={[
          "rgba(0,0,0,0.65)",
          "rgba(0,0,0,0.30)",
          "rgba(0,0,0,0.08)",
          "transparent",
        ]}
        locations={[0, 0.3, 0.65, 1]} // ← this is the key easing curve
        style={styles.topGradient}
      />
      {/* Top Right Header */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "flex-end",
          height: 56,
          paddingHorizontal: 16,
        }}
      >
        <Link href={"/(home)/read"} asChild>
          <TouchableOpacity style={styles.readMoreBtn}>
            <MaterialIcons name="article" size={16} color="white" />
            <Text style={styles.readMoreText}>Read</Text>
          </TouchableOpacity>
        </Link>
      </View>
      {/* Right Side Actions */}
      <View style={styles.rightActionsContainer}>
        <TouchableOpacity style={styles.actionButton}>
          <MaterialIcons name="share" size={28} color="white" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="logo-whatsapp" size={28} color="#25D366" />
        </TouchableOpacity>
      </View>

      <Animated.View
        pointerEvents={visible ? "auto" : "none"}
        style={[styles.controlsContainer, animatedStyle]}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={hideControls} />
        <View style={styles.controls}>
          <TouchableOpacity onPress={handleSkipBack} style={styles.skipBtn}>
            <MaterialIcons name="replay-5" size={28} color="white" />
          </TouchableOpacity>

          <TouchableOpacity onPress={handlePlayPause} style={styles.playBtn}>
            <MaterialIcons
              name={isPlaying ? "pause" : "play-arrow"}
              size={38}
              color="white"
            />
          </TouchableOpacity>

          <TouchableOpacity onPress={handleSkipForward} style={styles.skipBtn}>
            <MaterialIcons name="forward-5" size={28} color="white" />
          </TouchableOpacity>
        </View>
      </Animated.View>

      {
        /* Bottom Section */
        <View style={styles.bottomSection}>
          <LinearGradient
            colors={[
              "transparent",
              "rgba(0,0,0,0.08)",
              "rgba(0,0,0,0.30)",
              "rgba(0,0,0,0.65)",
            ]}
            locations={[0, 0.35, 0.7, 1]}
            style={styles.bottomGradient}
          />
          <Text style={styles.timeText}>{formatTime(currentTime)}</Text>
          <Slider
            thumbTintColor="white"
            minimumTrackTintColor={Colors.orange}
            maximumTrackTintColor="rgba(255, 255, 255, 0.5)"
            minimumValue={0}
            maximumValue={duration}
            value={currentTime}
            onValueChange={handleSliderValueChange}
            onSlidingStart={slidingStart}
            onSlidingComplete={slidingComplete}
            style={styles.slider}
          />
          <Text style={styles.timeText}>{formatTime(duration)}</Text>
        </View>
      }
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#f1ecec10",
  },
  topGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 120,
  },
  rightActionsContainer: {
    position: "absolute",
    right: 16,
    bottom: 120,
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
    height: 64,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  slider: {
    flex: 1,
    height: 4,
  },
  bottomGradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 120,
  },
  timeText: {
    color: "#fff",
    minWidth: 42,
    textAlign: "center",
  },
  controlsContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  playBtn: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "center",
    alignItems: "center",
  },
  skipBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "rgba(0,0,0,0.28)",
    justifyContent: "center",
    alignItems: "center",
  },
  readMoreBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
  },
  readMoreText: {
    color: "white",
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 0.3,
  },
});

export default VideoOverlay;
