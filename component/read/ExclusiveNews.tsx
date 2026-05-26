import React from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Colors } from "../../constants/Theme";

import { AntDesign, FontAwesome5 } from "@expo/vector-icons";
import MenuButton from "../common/MenuButton";

interface ExclusiveNewsProps {
  title: string;
  gifUrl: string;
  videoUrl?: string;
  shareUrl?: string;
  style?: any;
}

const ExclusiveNews = ({
  title,
  gifUrl,
  videoUrl,
  shareUrl,
  style,
}: ExclusiveNewsProps) => {
  return (
    <View style={[styles.container, style]}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <Pressable
          onPress={() => console.log("exclusive ")}
          style={{ flex: 1 }}
        >
          <Text style={{ fontSize: 20, fontWeight: "600" }}>
            <Text
              style={{ color: Colors.greenLive }}
            >{`The Supreme Court said, "Give lethal injections to dangerous dogs ; `}</Text>
            {`Public safety is essential; any officer who disobeys the directives should be held for contempt."`}
          </Text>
        </Pressable>
      </View>
      <View style={styles.imageContainer}>
        <Image source={{ uri: gifUrl }} style={styles.gif} />
        <TouchableOpacity
          style={{
            position: "absolute",
            height: 48,
            width: 48,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            top: "50%",
            left: "50%",
            transform: [{ translateX: -12 }, { translateY: -12 }],
            backgroundColor: "rgba(0, 0, 0, 0.6)",
            borderRadius: 24,
            padding: 8,
            borderBlockColor: "#000",
            borderWidth: 2,
          }}
        >
          <FontAwesome5
            name="play"
            size={24}
            style={{ color: "#eee", opacity: 0.8 }}
          />
        </TouchableOpacity>
        <View
          style={{
            position: "absolute",
            bottom: 8,
            right: 8,
            backgroundColor: "rgba(0, 0, 0, 0.8)",
            paddingHorizontal: 6,
            paddingVertical: 2,
            borderRadius: 4,
          }}
        >
          <Text style={{ color: "#fff", fontSize: 12, fontWeight: "500" }}>
            {"0:38"}
          </Text>
        </View>
      </View>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <TouchableOpacity
          style={{
            backgroundColor: "#fff",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 12,
            paddingVertical: 6,
            borderRadius: 20,
            borderWidth: 1,
            borderColor: Colors.border,
          }}
        >
          <Text
            style={{ color: Colors.text1, fontSize: 14, fontWeight: "500" }}
          >
            Country
          </Text>
          <AntDesign
            name="right"
            size={14}
            color={Colors.orange}
            style={{ marginLeft: 6 }}
          />
        </TouchableOpacity>
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 12,
            justifyContent: "space-between",
          }}
        >
          <TouchableOpacity
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              paddingVertical: 6,
            }}
          >
            <FontAwesome5 name="whatsapp" size={20} color={Colors.greenLive} />
            <Text
              style={{
                fontWeight: "600",
                color: "#666",
                marginLeft: 6,
                fontSize: 14,
              }}
            >
              Share
            </Text>
          </TouchableOpacity>
          <MenuButton />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: "flex",
    gap: 12,
    paddingVertical: 8,
  },
  imageContainer: {
    width: "100%",
    height: 286,
    position: "relative",
    borderRadius: 8,
    overflow: "hidden", // Ensures the image inside respects the border radius
    backgroundColor: "#f0f0f0",
  },
  gif: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
    borderRadius: 8, // Explicitly applying to the image for Android support
  },
  timestamp: {
    fontSize: 12,
    color: Colors.text3,
    fontWeight: "500",
  },
});

export default ExclusiveNews;
