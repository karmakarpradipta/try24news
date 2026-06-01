import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  Menu,
  MenuOption,
  MenuOptions,
  MenuTrigger,
} from "react-native-popup-menu";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { useDispatch, useSelector } from "react-redux";
import { Colors } from "../../../constants/Theme";
import { updateProfileThunk } from "../../../redux/features/auth/authThunk";
import { AppDispatch, RootState } from "../../../redux/store";

const BASE_IMAGE_URL =
  process.env.EXPO_PUBLIC_BASE_URL || "http://192.168.29.158:3002/";

const EditProfile = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { user, submitting } = useSelector((state: RootState) => state.auth);

  const [formData, setFormData] = useState({
    first_name: user?.first_name || "",
    last_name: user?.last_name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    dob: user?.dob ? new Date(user.dob) : new Date(),
    gender: user?.gender || 1,
    address: user?.address || "",
    profile_picture: user?.profile_picture || "",
  });

  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleSave = async () => {
    try {
      const data = new FormData();
      data.append("first_name", formData.first_name);
      data.append("last_name", formData.last_name);
      data.append("dob", formData.dob.toISOString());
      data.append("gender", formData.gender.toString());
      data.append("address", formData.address || "");

      // Only append if it's a file from the device
      if (
        formData.profile_picture &&
        (formData.profile_picture.startsWith("file://") ||
          formData.profile_picture.startsWith("content://") ||
          formData.profile_picture.startsWith("assets-library://"))
      ) {
        data.append("profile_picture", {
          uri: formData.profile_picture,
          name: "photo.jpg",
          type: "image/jpeg",
        } as any);
      } else {
        // Send as null if no new picture was picked from the device
        data.append("profile_pic", "null");
      }
      await dispatch(updateProfileThunk(data)).unwrap();
      Toast.show({
        type: "success",
        text1: "Profile updated successfully!",
      });
      router.back();
    } catch (error: any) {
      Toast.show({
        type: "error",
        text1: error || "Failed to update profile",
      });
    }
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    if (!result.canceled) {
      setFormData({ ...formData, profile_picture: result.assets[0].uri });
    }
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setFormData({ ...formData, dob: selectedDate });
    }
  };

  const renderInput = (
    label: string,
    value: string,
    key: string,
    icon: keyof typeof Ionicons.glyphMap,
    placeholder: string,
    keyboardType: any = "default",
    editable: boolean = true,
  ) => (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputWrapper, !editable && styles.disabledInput]}>
        <Ionicons
          name={icon}
          size={20}
          color={editable ? Colors.text3 : "#ccc"}
          style={styles.inputIcon}
        />
        <TextInput
          style={[styles.input, !editable && { color: Colors.text3 }]}
          value={value}
          onChangeText={(text) => setFormData({ ...formData, [key]: text })}
          placeholder={placeholder}
          placeholderTextColor={Colors.text3}
          keyboardType={keyboardType}
          editable={editable}
        />
        {!editable && (
          <Ionicons
            name="lock-closed-outline"
            size={16}
            color="#ccc"
            style={{ marginRight: 12 }}
          />
        )}
      </View>
    </View>
  );

  const getProfileImage = () => {
    const { profile_picture } = formData;
    if (!profile_picture) return "https://via.placeholder.com/150";
    // // If it's a local file from device or a full web URL, show as is
    if (profile_picture.startsWith('http') || profile_picture.startsWith('file') || profile_picture.startsWith('content') || profile_picture.startsWith('assets-library')) {
      return profile_picture;
    }
    // For backend relative paths, normalize and prepend BASE_IMAGE_URL
    const normalizedPath = profile_picture?.replace(/\\/g, "/");
    return `${BASE_IMAGE_URL}/${normalizedPath}`;
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.text1} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <TouchableOpacity
          onPress={handleSave}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          disabled={submitting}
        >
          {submitting ? (
            <ActivityIndicator size="small" color={Colors.orange} />
          ) : (
            <Text style={styles.saveText}>Save</Text>
          )}
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Avatar Section */}
          <View style={styles.avatarSection}>
            <View style={styles.avatarWrapper}>
              <View style={styles.avatarBorder}>
                <Image
                  source={{
                    uri: getProfileImage(),
                  }}
                  style={styles.avatar}
                />
              </View>
              <TouchableOpacity
                style={styles.editBadge}
                onPress={pickImage}
                hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
              >
                <Ionicons name="camera" size={18} color="#fff" />
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              onPress={pickImage}
              hitSlop={{ top: 10, bottom: 10, left: 20, right: 20 }}
            >
              <Text style={styles.changePhotoText}>Change Profile Picture</Text>
            </TouchableOpacity>
          </View>

          {/* Form Fields */}
          <View style={styles.formSection}>
            <Text style={styles.sectionTitle}>Personal Information</Text>

            <View style={styles.row}>
              <View style={{ flex: 1, marginRight: 10 }}>
                {renderInput(
                  "First Name",
                  formData.first_name,
                  "first_name",
                  "person-outline",
                  "First Name",
                )}
              </View>
              <View style={{ flex: 1 }}>
                {renderInput(
                  "Last Name",
                  formData.last_name,
                  "last_name",
                  "person-outline",
                  "Last Name",
                )}
              </View>
            </View>

            {renderInput(
              "Email Address",
              formData.email,
              "email",
              "mail-outline",
              "Email Address",
              "email-address",
              !user?.email,
            )}
            {renderInput(
              "Phone Number",
              formData.phone,
              "phone",
              "call-outline",
              "Phone Number",
              "phone-pad",
              !user?.phone,
            )}

            <View style={styles.row}>
              <View style={{ flex: 1, marginRight: 10 }}>
                <Text style={styles.label}>Date of Birth</Text>
                <TouchableOpacity
                  style={styles.inputWrapper}
                  onPress={() => setShowDatePicker(true)}
                >
                  <Ionicons
                    name="calendar-outline"
                    size={20}
                    color={Colors.text3}
                    style={styles.inputIcon}
                  />
                  <Text style={styles.input}>
                    {formData.dob.toLocaleDateString()}
                  </Text>
                </TouchableOpacity>
                {showDatePicker && (
                  <DateTimePicker
                    value={formData.dob}
                    mode="date"
                    display="default"
                    onChange={onDateChange}
                    maximumDate={new Date()}
                  />
                )}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.label}>Gender</Text>
                <Menu
                  onSelect={(value) =>
                    setFormData({ ...formData, gender: value })
                  }
                >
                  <MenuTrigger>
                    <View style={styles.inputWrapper}>
                      <Ionicons
                        name="transgender-outline"
                        size={20}
                        color={Colors.text3}
                        style={styles.inputIcon}
                      />
                      <Text style={styles.input}>
                        {formData.gender === 1
                          ? "Male"
                          : formData.gender === 2
                            ? "Female"
                            : "Other"}
                      </Text>
                      <Ionicons
                        name="chevron-down"
                        size={16}
                        color={Colors.text3}
                        style={{ marginRight: 12 }}
                      />
                    </View>
                  </MenuTrigger>
                  <MenuOptions
                    customStyles={{ optionsContainer: styles.menuOptions }}
                  >
                    <MenuOption
                      value={1}
                      customStyles={{ optionWrapper: styles.menuOption }}
                    >
                      <Text style={styles.menuText}>Male</Text>
                    </MenuOption>
                    <MenuOption
                      value={2}
                      customStyles={{ optionWrapper: styles.menuOption }}
                    >
                      <Text style={styles.menuText}>Female</Text>
                    </MenuOption>
                    <MenuOption
                      value={3}
                      customStyles={{ optionWrapper: styles.menuOption }}
                    >
                      <Text style={styles.menuText}>Other</Text>
                    </MenuOption>
                  </MenuOptions>
                </Menu>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>City / Location</Text>
              <View style={styles.inputWrapper}>
                <Ionicons
                  name="location-outline"
                  size={20}
                  color={Colors.text3}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  value={formData.address}
                  onChangeText={(text) =>
                    setFormData({ ...formData, address: text })
                  }
                  placeholder="e.g. New York, USA"
                  placeholderTextColor={Colors.text3}
                />
              </View>
            </View>
          </View>

          <View style={{ height: 40 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    zIndex: 100,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.text1,
  },
  saveText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.orange,
  },
  scrollContent: {
    padding: 20,
  },
  avatarSection: {
    alignItems: "center",
    marginBottom: 32,
  },
  avatarWrapper: {
    position: "relative",
  },
  avatarBorder: {
    padding: 4,
    borderRadius: 65,
    borderWidth: 2,
    borderColor: Colors.orange,
    borderStyle: "dashed",
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.bgPage,
    borderWidth: 4,
    borderColor: "#fff",
  },
  editBadge: {
    position: "absolute",
    bottom: 5,
    right: 5,
    backgroundColor: Colors.orange,
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#fff",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  changePhotoText: {
    marginTop: 12,
    fontSize: 14,
    color: Colors.orange,
    fontWeight: "600",
  },
  formSection: {
    gap: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.text1,
    marginBottom: 4,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  inputGroup: {
    marginBottom: 0,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.text2,
    marginBottom: 8,
    marginLeft: 4,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.bgPage,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    height: 52,
  },
  disabledInput: {
    backgroundColor: "#f9f9f9",
    borderColor: "#eee",
  },
  inputIcon: {
    marginLeft: 12,
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: Colors.text1,
    paddingRight: 12,
  },
  menuOptions: {
    marginTop: 40,
    borderRadius: 12,
    padding: 8,
    width: 150,
  },
  menuOption: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  menuText: {
    fontSize: 15,
    color: Colors.text1,
    fontWeight: "500",
  },
});

export default EditProfile;
