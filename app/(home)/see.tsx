import React, { useCallback, useRef, useState } from "react";
import { Dimensions, FlatList, View, ViewToken } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Header from "../../component/see/Header";
import StoryItem from "../../component/see/StoryItem";

const { height: SCREEN_HEIGHT } = Dimensions.get("screen");

interface Video {
  id: string;
  videoUrl: string;
  title: string;
  username: string;
  userId: string;
  viewCount: number;
  likeCount: number;
}

const videosData: Video[] = [
  {
    id: "1",
    videoUrl:
      "https://videos.bhaskarassets.com/2026/05/20/05-modi-photo-video-story1_1779266598/mp4/v360.mp4",
    title: "Modi Photo Video Story",
    username: "NewsReporter",
    userId: "user001",
    viewCount: 12500,
    likeCount: 845,
  },
  {
    id: "2",
    videoUrl:
      "https://videos.bhaskarassets.com/2026/05/19/updateaaj-ka-explainerprofile-meloni19051_1779200691/mp4/v360.mp4",
    title: "Aaj Ka Explainer",
    username: "Explainer",
    userId: "user002",
    viewCount: 8930,
    likeCount: 672,
  },
  {
    id: "3",
    videoUrl:
      "https://videos.bhaskarassets.com/2026/05/20/07-iran-israel1_1779258247/mp4/v360.mp4",
    title: "Iran Israel Update",
    username: "WorldNews",
    userId: "user003",
    viewCount: 15600,
    likeCount: 1203,
  },
  {
    id: "4",
    videoUrl:
      "https://videos.bhaskarassets.com/2026/05/20/04-putin-china-trip2_1779259881/mp4/v360.mp4",
    title: "Putin China Trip",
    username: "GlobalNews",
    userId: "user004",
    viewCount: 10200,
    likeCount: 756,
  },
  {
    id: "5",
    videoUrl:
      "https://videos.bhaskarassets.com/2026/05/19/milavati-milk-4_1779205555/mp4/v360.mp4",
    title: "Milavati Milk Story",
    username: "BusinessDesk",
    userId: "user005",
    viewCount: 7450,
    likeCount: 543,
  },
  {
    id: "6",
    videoUrl:
      "https://videos.bhaskarassets.com/2026/05/19/jammu-kashmir-train_1779207097/mp4/v360.mp4",
    title: "Jammu Kashmir Train",
    username: "LocalNews",
    userId: "user006",
    viewCount: 9870,
    likeCount: 621,
  },
  {
    id: "7",
    videoUrl:
      "https://videos.bhaskarassets.com/2026/05/20/09-summer-201_1779263472/mp4/v360.mp4",
    title: "Summer 201 Report",
    username: "WeatherDesk",
    userId: "user007",
    viewCount: 11340,
    likeCount: 845,
  },
  {
    id: "8",
    videoUrl:
      "https://videos.bhaskarassets.com/2026/05/20/ee750576-7fa7-4126-8479-2c119af1f522_1779253992285/mp4/v360.mp4",
    title: "Feature Story",
    username: "FeatureHost",
    userId: "user008",
    viewCount: 14200,
    likeCount: 1089,
  },
  {
    id: "9",
    videoUrl:
      "https://videos.bhaskarassets.com/2026/05/20/ee750576-7fa7-4126-8479-2c119af1f522_1779253992285/mp4/v360.mp4",
    title: "Feature Story Repeat",
    username: "FeatureHost",
    userId: "user009",
    viewCount: 7800,
    likeCount: 652,
  },
  {
    id: "10",
    videoUrl:
      "https://videos.bhaskarassets.com/2026/05/20/01-virat-kohli-ipl-kamai1_1779249613/mp4/v360.mp4",
    title: "Virat Kohli IPL Highlights",
    username: "SportsReporter",
    userId: "user010",
    viewCount: 13450,
    likeCount: 987,
  },
  {
    id: "11",
    videoUrl:
      "https://videos.bhaskarassets.com/2026/05/20/sona-chandi_1779263616/mp4/v360.mp4",
    title: "Sona Chandi Update",
    username: "CultureNews",
    userId: "user011",
    viewCount: 9100,
    likeCount: 730,
  },
  {
    id: "12",
    videoUrl:
      "https://videos.bhaskarassets.com/2026/05/19/n-t-rama-rao-jr-update_1779196783/mp4/v360.mp4",
    title: "NTR Jr Update",
    username: "CelebBuzz",
    userId: "user012",
    viewCount: 10980,
    likeCount: 810,
  },
  {
    id: "13",
    videoUrl:
      "https://videos.bhaskarassets.com/2026/05/20/kkr-vs-mi_1779226392/mp4/v360.mp4",
    title: "KKR vs MI Highlights",
    username: "CricketZone",
    userId: "user013",
    viewCount: 14700,
    likeCount: 1120,
  },
  {
    id: "14",
    videoUrl:
      "https://videos.bhaskarassets.com/2026/05/20/02-vo-rr-lsg-moments1_1779249468/mp4/v360.mp4",
    title: "RR vs LSG Moments",
    username: "SportsMoment",
    userId: "user014",
    viewCount: 10320,
    likeCount: 765,
  },
  {
    id: "15",
    videoUrl:
      "https://videos.bhaskarassets.com/2026/05/19/19-v-1_1779202446/mp4/v360.mp4",
    title: "Top 19 Update",
    username: "DailyBrief",
    userId: "user015",
    viewCount: 8700,
    likeCount: 590,
  },
  {
    id: "16",
    videoUrl:
      "https://videos.bhaskarassets.com/2026/05/19/morning-mantra-20-may_1779188339/mp4/v360.mp4",
    title: "Morning Mantra",
    username: "Inspiration",
    userId: "user016",
    viewCount: 11850,
    likeCount: 930,
  },
  {
    id: "17",
    videoUrl:
      "https://videos.bhaskarassets.com/2026/05/19/relationship-advice_1779197291/mp4/v360.mp4",
    title: "Relationship Advice",
    username: "LifeCoach",
    userId: "user017",
    viewCount: 9700,
    likeCount: 710,
  },
  {
    id: "18",
    videoUrl:
      "https://videos.bhaskarassets.com/2026/05/20/update-mnb_1779227097/mp4/v360.mp4",
    title: "Market News Bulletin",
    username: "FinanceDaily",
    userId: "user018",
    viewCount: 10350,
    likeCount: 802,
  },
  {
    id: "19",
    videoUrl:
      "https://videos.bhaskarassets.com/2026/05/20/indian-company1_1779226661/mp4/v360.mp4",
    title: "Indian Company News",
    username: "BizToday",
    userId: "user019",
    viewCount: 8950,
    likeCount: 659,
  },
  {
    id: "20",
    videoUrl:
      "https://videos.bhaskarassets.com/2026/05/20/02-iran-israel1_1779219542/mp4/v360.mp4",
    title: "Iran Israel Follow Up",
    username: "GlobalUpdate",
    userId: "user020",
    viewCount: 9500,
    likeCount: 712,
  },
  {
    id: "21",
    videoUrl:
      "https://videos.bhaskarassets.com/2026/05/20/vo-lsg-vs-rr-live1_1779219088/mp4/v360.mp4",
    title: "LSG vs RR Live",
    username: "LiveSports",
    userId: "user021",
    viewCount: 12800,
    likeCount: 905,
  },
];

const See = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const previousIndexRef = useRef(0);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const insets = useSafeAreaInsets();

  // The video should be between top and tab bar
  const ITEM_HEIGHT = SCREEN_HEIGHT - insets.bottom - insets.top;

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0) {
        const index = viewableItems[0].index;
        if (index !== null) {
          if (debounceTimerRef.current) {
            clearTimeout(debounceTimerRef.current);
          }
          debounceTimerRef.current = setTimeout(() => {
            previousIndexRef.current = index;
            setCurrentIndex(index);
          }, 100);
        }
      }
    },
    [],
  );

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50, // Item is "visible" when 50% is on screen
  }).current;

  return (
    <View style={{ flex: 1, position: "relative"}}>
      <View style={{ position: "absolute", top: 0, left: 0, right: 0,height:56,zIndex: 100 }}>
        <Header />
      </View>
      <FlatList
        ref={flatListRef}
        data={videosData}
        renderItem={({ item, index }) => (
          <StoryItem
            video={item}
            isActive={index === currentIndex}
            height={ITEM_HEIGHT}
          />
        )}
        keyExtractor={(item) => item.id}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={ITEM_HEIGHT}
        snapToAlignment="start"
        viewabilityConfig={viewabilityConfig}
        decelerationRate="fast"
        onViewableItemsChanged={onViewableItemsChanged}
        getItemLayout={(data, index) => ({
          length: ITEM_HEIGHT,
          offset: ITEM_HEIGHT * index,
          index,
        })}
        initialNumToRender={1}
        windowSize={3}
        maxToRenderPerBatch={2}
        removeClippedSubviews={false}
      />
    </View>
  );
};

export default See;
