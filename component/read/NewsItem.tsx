import { View, Text,Image } from 'react-native'
import React from 'react'

interface NewsItemProps {
  title: string;
  description: string;
  imageUrl: string;
  videoUrl?: string;
  shareUrl?: string;
  
}

const NewsItem = ({ title, description, imageUrl, videoUrl }: NewsItemProps) => {
  return (
    <View>
      <Text>{title}</Text>
      <Text>{description}</Text>
      <Image source={{ uri: imageUrl }} style={{ width: 200, height: 200 }} />
    </View>
  )
}

export default NewsItem