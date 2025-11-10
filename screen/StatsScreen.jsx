import React from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

const HomeScreen = () => {
  const navigation = useNavigation();

  return (
    <ScrollView style={styles.container}>

      <View style={styles.headerRow}>
        <View style={styles.logoContainer}>
          <View style={styles.logoIcon}>
            <View style={[styles.logoBar, { height: 12 }]} />
            <View style={[styles.logoBar, { height: 18 }]} />
            <View style={[styles.logoBar, { height: 24 }]} />
          </View>
          <Text style={styles.logo}>HealthCast</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate("Profile")}>
          <Image
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' }}
            style={styles.profileImage}
          />
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>
        Understand medical conditions with{"\n"}
        <Text style={{ color: "rgba(30, 136, 229, 1)" }}>doctor-approved audio</Text>
      </Text>


      <TouchableOpacity
        style={styles.browseButton}
        onPress={() => navigation.navigate("Library")}
      >
        <Text style={styles.browseText}>Browse Library</Text>
      </TouchableOpacity>

    
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color="rgba(108, 117, 125, 1)" />
        <TextInput
          placeholder="Search for symptom or condition..."
          placeholderTextColor="rgba(108, 117, 125, 1)"
          style={styles.searchInput}
        />
      </View>

     
      <View style={styles.tagRow}>
        <Tag label="Asthma" color="rgba(163, 228, 215, 1)" />
        <Tag label="Chest pain" color="rgba(250, 219, 216, 1)" />
        <Tag label="Heart diseases" color="rgba(245, 183, 177, 1)" />
      </View>


      <Text style={styles.sectionHeader}>Browse by category</Text>
      <View style={styles.categoryRow}>
        <CategoryCard
          icon="body-outline"
          title="Body"
          color="rgba(227, 242, 253, 1)"
          iconColor="rgba(30, 136, 229, 1)"
        />
        <CategoryCard
          icon="heart-outline"
          title="Symptoms"
          color="rgba(253, 236, 234, 1)"
          iconColor="rgba(229, 57, 53, 1)"
        />
        <CategoryCard
          icon="medkit-outline"
          title="Treatment"
          color="rgba(237, 231, 246, 1)"
          iconColor="rgba(126, 87, 194, 1)"
        />
      </View>

      
      <View style={styles.sectionHeaderRow}>
        <Text style={styles.sectionHeader}>Doctor-curated playlists</Text>
        <Text style={styles.seeAll}>See all</Text>
      </View>

      <DoctorPlaylistCard
        color="rgba(232, 245, 233, 1)"
        icon="pulse-outline"
        title="Chronic Pain"
        episodes="8 episodes"
      />
      <DoctorPlaylistCard
        color="rgba(237, 231, 246, 1)"
        icon="moon-outline"
        title="Mindfulness for Sleep"
        episodes="6 episodes"
      />
      <DoctorPlaylistCard
        color="rgba(255, 243, 224, 1)"
        icon="heart-circle-outline"
        title="Health Heart Basics"
        episodes="12 episodes"
      />
    </ScrollView>
  );
};

const Tag = ({ label, color }) => (
  <View style={[styles.tag, { backgroundColor: color }]}>
    <Text style={styles.tagText}>{label}</Text>
  </View>
);

const CategoryCard = ({ icon, title, color, iconColor }) => (
  <TouchableOpacity style={[styles.categoryCard, { backgroundColor: color }]}>
    <Ionicons name={icon} size={24} color={iconColor} />
    <Text style={styles.categoryText}>{title}</Text>
  </TouchableOpacity>
);

const DoctorPlaylistCard = ({ color, icon, title, episodes }) => (
  <TouchableOpacity style={[styles.docCard, { backgroundColor: "rgba(255, 255, 255, 1)" }]}>
    <View style={[styles.docIconBox, { backgroundColor: color }]}>
      <Ionicons name={icon} size={22} color="rgba(30, 136, 229, 1)" />
    </View>
    <View style={{ flex: 1 }}>
      <Text style={styles.docTitle}>{title}</Text>
      <Text style={styles.docEpisodes}>{episodes}</Text>
    </View>
    <Ionicons name="chevron-forward" size={18} color="rgba(108, 117, 125, 1)" />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgba(245, 249, 255, 1)",
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  logoIcon: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginRight: 8,
    height: 24,
  },
  logoBar: {
    width: 3,
    backgroundColor: "rgba(30, 136, 229, 1)",
    borderRadius: 2,
    marginHorizontal: 2,
  },
  logo: {
    fontSize: 20,
    fontWeight: "700",
    color: "rgba(30, 136, 229, 1)",
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(224, 224, 224, 1)",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1C1C1E",
    marginTop: 16,
    marginBottom: 8,
    lineHeight: 30,
  },
  browseButton: {
    backgroundColor: "rgba(30, 136, 229, 1)",
    borderRadius: 24,
    paddingVertical: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  browseText: {
    color: "rgba(255, 255, 255, 1)",
    fontWeight: "700",
    fontSize: 16,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 1)",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
    elevation: 1,
  },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 14 },
  tagRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 20,
  },
  tag: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
  },
  tagText: {
    fontSize: 13,
    fontWeight: "500",
    color: "rgba(28, 28, 30, 1)",
  },
  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  sectionHeader: {
    fontWeight: "700",
    color: "rgba(28, 28, 30, 1)",
    fontSize: 16,
    marginBottom: 10,
  },
  seeAll: {
    color: "rgba(30, 136, 229, 1)",
    fontWeight: "500",
    fontSize: 14,
  },
  categoryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  categoryCard: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    paddingVertical: 16,
    marginHorizontal: 5,
  },
  categoryText: {
    marginTop: 6,
    fontSize: 13,
    fontWeight: "600",
    color: "rgba(28, 28, 30, 1)",
  },
  docCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
  },
  docIconBox: {
    width: 42,
    height: 42,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  docTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "rgba(28, 28, 30, 1)",
  },
  docEpisodes: {
    fontSize: 13,
    color: "rgba(108, 117, 125, 1)",
  },
});

export default HomeScreen;