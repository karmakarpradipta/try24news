import { VideoView, useVideoPlayer } from "expo-video";
import React, { useEffect, useState } from "react";
import { Dimensions, StyleSheet, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import VideoOverlay from "./VideoOverlay";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

interface StoryItemProps {
  video: any;
  isActive: boolean;
  height: number;
}

const StoryItem = ({ video, isActive, height }: StoryItemProps) => {
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(1);
  
  const player = useVideoPlayer({ uri: video.videoUrl }, (player) => {
    if (player) {
      player.loop = true;
      player.timeUpdateEventInterval = 0.25;
    }
  });

  useEffect(() => {
    if (!player) return;
    if (isActive) {
      player.play();
    } else {
      player.pause();
    }
  }, [isActive, player]);

  const singleTap = Gesture.Tap()
    .numberOfTaps(1)
    .runOnJS(true)
    .onEnd(() => {
      if (!player) return;
      if (player.playing) {
        player.pause();
      } else {
        player.play();
      }
    });

  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .runOnJS(true)
    .onEnd(() => {
      console.log("Double tap detected");
    });

  const taps = Gesture.Exclusive(doubleTap, singleTap);

  useEffect(() => {
    if (!player) return;
    const subscription = player.addListener("timeUpdate", (event) => {
      setPosition(event.currentTime);
      setDuration(player.duration || duration);
    });
    return () => subscription.remove();
  }, [player, duration]);

  useEffect(() => {
    if (!player) return;
    const sourceSubscription = player.addListener(
      "sourceLoad",
      ({ duration }) => {
        setDuration(duration || player.duration || 1);
      },
    );
    return () => sourceSubscription.remove();
  }, [player]);

  return (
    <View style={{ width: SCREEN_WIDTH, height: height, backgroundColor: "#000" }}>
      <GestureDetector gesture={taps}>
        <View style={StyleSheet.absoluteFill}>
          <VideoView
            player={player}
            contentFit="cover"
            nativeControls={false}
            showsTimecodes={false}
            style={StyleSheet.absoluteFill}
          
          />
        </View>
      </GestureDetector>
      
      <VideoOverlay
        position={position}
        duration={duration}
      />
    </View>
  );
};

export default StoryItem;
