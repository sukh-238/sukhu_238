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
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
     
      <View style={styles.headerRow}>
       
        <View style={styles.logoContainer}>
          <Ionicons
            name="pulse-outline"
            size={28}
            color="rgba(38, 166, 154, 1)"
            style={{ marginRight: 6 }}
          />
          <Text style={styles.logo}>HealthCast</Text>
        </View>

        
        <TouchableOpacity onPress={() => navigation.navigate("Profile")}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
            }}
            style={styles.profileImage}
          />
        </TouchableOpacity>
      </View>

      <Text style={styles.header}>Homepg</Text>
      <Text style={styles.subHeader}>Doctor-approved audio episodes</Text>

      
      <View style={styles.searchContainer}>
        <Ionicons
          name="search-outline"
          size={20}
          color="rgba(117, 117, 117, 1)"
        />
        <TextInput
          placeholder="Search for symptom or condition..."
          placeholderTextColor="rgba(117, 117, 117, 1)"
          style={styles.searchInput}
        />
      </View>

      
      <View style={styles.filterRow}>
        {["Categories", "Symptoms", "Duration"].map((item, i) => (
          <TouchableOpacity key={i} style={styles.filterButton}>
            <Text style={styles.filterText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

     
      <EpisodeCard
        icon="leaf-outline"
        title="Body Systems"
        updated="3 Jun"
        episodes={12}
        items={["How your heart works", "Breathing and the lungs"]}
        color1="rgba(232, 245, 233, 1)"
        color2="rgba(200, 230, 201, 1)"
        iconColor="rgba(46, 125, 50, 1)"
      />
      <EpisodeCard
        icon="medkit-outline"
        title="Medical Conditions"
        updated="1 Jun"
        episodes={27}
        items={["Managing high blood pressure", "Understanding depression"]}
        color1="rgba(255, 243, 224, 1)"
        color2="rgba(255, 224, 178, 1)"
        iconColor="rgba(239, 108, 0, 1)"
      />
      <EpisodeCard
        icon="pulse-outline"
        title="Diagnostics"
        updated="29 May"
        episodes={12}
        items={["Understanding your ECG report", "What an MRI can tell you"]}
        color1="rgba(243, 229, 245, 1)"
        color2="rgba(225, 190, 231, 1)"
        iconColor="rgba(142, 36, 170, 1)"
      />
    </ScrollView>
  );
};

const EpisodeCard = ({
  icon,
  title,
  updated,
  episodes,
  items,
  color1,
  color2,
  iconColor,
}) => (
  <View style={styles.cardShadow}>
    <View
      style={[
        styles.card,
        {
          backgroundColor: "rgba(255, 255, 255, 1)",
          borderLeftWidth: 6,
          borderLeftColor: color2,
        },
      ]}
    >
      <View style={[styles.iconBox, { backgroundColor: color1 }]}>
        <Ionicons name={icon} size={28} color={iconColor} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardSub}>
          {episodes} Episodes • Updated {updated}
        </Text>
        {items.map((item, index) => (
          <Text key={index} style={styles.cardItem}>
            • {item}
          </Text>
        ))}
        <Text style={styles.more}>+ more</Text>
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgba(250, 250, 250, 1)",
    paddingHorizontal: 18,
    paddingTop: 25,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    fontSize: 26,
    fontWeight: "800",
    color: "rgba(38, 166, 154, 1)",
    letterSpacing: 0.5,
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(38, 166, 154, 0.5)",
  },
  header: {
    fontSize: 26,
    fontWeight: "700",
    color: "rgba(33, 33, 33, 1)",
    marginTop: 15,
  },
  subHeader: {
    color: "rgba(117, 117, 117, 1)",
    marginBottom: 20,
    fontSize: 14,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 1)",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    shadowColor: "rgba(0, 0, 0, 1)",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 18,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: "rgba(51, 51, 51, 1)",
  },
  filterRow: { flexDirection: "row", marginBottom: 20 },
  filterButton: {
    backgroundColor: "rgba(224, 242, 241, 1)",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 10,
  },
  filterText: { fontWeight: "600", color: "rgba(38, 166, 154, 1)" },
  cardShadow: {
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: "rgba(0, 0, 0, 1)",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  card: {
    flexDirection: "row",
    borderRadius: 16,
    padding: 16,
  },
  iconBox: {
    width: 54,
    height: 54,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  cardTitle: { fontSize: 17, fontWeight: "700", color: "rgba(33, 33, 33, 1)" },
  cardSub: { fontSize: 12, color: "rgba(117, 117, 117, 1)", marginBottom: 6 },
  cardItem: { fontSize: 14, color: "rgba(66, 66, 66, 1)" },
  more: { color: "rgba(38, 166, 154, 1)", marginTop: 6, fontWeight: "600" },
});

export default HomeScreen;
