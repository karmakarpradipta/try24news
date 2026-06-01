// import { VideoView, useVideoPlayer } from "expo-video";
import { useFocusEffect } from "@react-navigation/native";
import { useEvent } from "expo";
import { VideoPlayer, VideoView, useVideoPlayer } from "expo-video";
import React, { useEffect, useRef, useState } from "react";
import { Dimensions, Pressable, StyleSheet, View } from "react-native";
import {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import VideoOverlay from "./VideoOverlay";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const HIDE_DELAY = 2500;

interface StoryItemProps {
  video: any;
  isActive: boolean;
  height: number;
}

const StoryItem = ({ video, isActive, height }: StoryItemProps) => {
  const wasPlayingBeforeSlide = useRef(false);
  const mountedRef = useRef(true);
  const [visible, setVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const player: VideoPlayer = useVideoPlayer(
    { uri: video.videoUrl },
    (player) => {
      if (player) {
        player.loop = true;
        player.timeUpdateEventInterval = 1;
      }
    },
  );

  useEffect(() => {
    return () => {
      mountedRef.current = false;
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const safePlayerCall = (fn: () => void) => {
    if (!mountedRef.current) return;
    try {
      fn();
    } catch {}
  };

  const timeUpdate = useEvent(player, "timeUpdate", {
    currentTime: 0,
    currentLiveTimestamp: null,
    currentOffsetFromLive: null,
    bufferedPosition: 0,
  });

  const currentTime = timeUpdate?.currentTime ?? 0;
  const duration = player.duration ?? 1;

  const handleSliderValueChange = (value: number) => {
    safePlayerCall(() => { player.currentTime = value; });
  };

  const slidingStart = () => {
    safePlayerCall(() => {
      wasPlayingBeforeSlide.current = player.playing;
      if (player.playing) {
        player.pause();
      }
    });
  };
  const slidingComplete = () => {
    if (wasPlayingBeforeSlide.current) {
      safePlayerCall(() => { player.play(); });
    }
  };

  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.95);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const animateOut = () => {
    opacity.value = withTiming(0, {
      duration: 250,
    });
    scale.value = withTiming(0.95, {
      duration: 250,
    });
    setVisible(false);
  };

  const resetTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      animateOut();
    }, HIDE_DELAY);
  };

  const showControls = () => {
    setVisible(true);
    opacity.value = withTiming(1, {
      duration: 180,
    });
    scale.value = withTiming(1, {
      duration: 180,
    });
    resetTimer();
  };

  const handlePlayPause = () => {
    if (isPlaying) {
      setIsPlaying(false);
      safePlayerCall(() => { player.pause(); });
    } else {
      setIsPlaying(true);
      safePlayerCall(() => { player.play(); });
    }
    showControls();
  };

  const handleSkipForward = () => {
    safePlayerCall(() => {
      const nextTime = Math.min(player.currentTime + 5, duration);
      player.currentTime = nextTime;
    });
    showControls();
  };

  const handleSkipBack = () => {
    safePlayerCall(() => {
      const prevTime = Math.max(player.currentTime - 10, 0);
      player.currentTime = prevTime;
    });
    showControls();
  };
  const hideControls = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    opacity.value = withTiming(0, {
      duration: 200,
    });
    scale.value = withTiming(0.95, {
      duration: 200,
    });
    setVisible(false);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  useEffect(() => {
    if (isActive) {
      safePlayerCall(() => { player.play(); });
      setIsPlaying(true);
    } else {
      safePlayerCall(() => {
        player.pause();
        player.currentTime = 0;
      });
      setIsPlaying(false);
    }
  }, [isActive, player]);

  useFocusEffect(
    React.useCallback(() => {
      if (isActive) {
        safePlayerCall(() => { player.play(); });
        setIsPlaying(true);
      }

      return () => {
        safePlayerCall(() => { player.pause(); });
        setIsPlaying(false);
      };
    }, [isActive, player]),
  );

  return (
    <Pressable onPress={showControls}>
      <View
        style={{ width: SCREEN_WIDTH, height: height, backgroundColor: "#000" }}
      >
        <VideoView
          player={player}
          contentFit="cover"
          nativeControls={false}
          showsTimecodes={false}
          style={StyleSheet.absoluteFill}
        />

        <VideoOverlay
          currentTime={currentTime}
          duration={duration}
          handleSliderValueChange={handleSliderValueChange}
          slidingStart={slidingStart}
          slidingComplete={slidingComplete}
          handleSkipForward={handleSkipForward}
          handleSkipBack={handleSkipBack}
          handlePlayPause={handlePlayPause}
          visible={visible}
          animatedStyle={animatedStyle}
          hideControls={hideControls}
          isPlaying={isPlaying}
        />
      </View>
    </Pressable>
  );
};

export default StoryItem;
