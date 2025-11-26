import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function MovieDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();

  const movies = {
    1: { 
      id: 1, 
      title: "Pride & Prejudice", 
      genre: "Romance, Drama", 
      rating: "9.5", 
      year: "2005",
      cover: require("../../assets/images/pride-and-prejudice.jpeg"),
      comments: "Every rewatch feels like coming home. Mr. Darcy is the perfect gentleman, which is cute because he acted so rude at first, and Elizabeth is the perfect heroine. I just love an English romantic movie."
    },
    2: { 
      id: 2, 
      title: "Julie & Julia", 
      genre: "Comedy, Drama, Biography", 
      rating: "9.2", 
      year: "2009",
      cover: require("../../assets/images/julie-and-julia.jpg"),
      comments: "Such a heartwarming and inspiring film. The parallel stories of Julia and Julie are beautifully woven together. The food scenes are mouth-watering, and the film celebrates the joy of cooking, following your passion, and finding yourself. It's a feel-good movie that always leaves a smile on my face."
    },
    3: { 
      id: 3, 
      title: "Persuasion", 
      genre: "Romance, Drama", 
      rating: "8.8",
      year: "2022",
      cover: require("../../assets/images/persuasion.jpg"),
      comments: "The film captures longing and pain of lost love and second chances with such authenticity. Dakota'character is relatable and makes you want to relapse a bit about your ex."
    },
    4: { 
      id: 4, 
      title: "The Greatest Showman", 
      genre: "Musical, Drama, Biography", 
      rating: "9.0", 
      year: "2017",
      cover: require("../../assets/images/the-greatest-showmman.jpg"),
      comments: "Always love a good musical. Every song is a banger that gets stuck in your head and Hugh Jackman is phenomenal as P.T. Barnum. The entire cast's performances are outstanding. The message about celebrating differences and finding your place in the world is so powerful."
    },
    5: { 
      id: 5, 
      title: "One More Chance", 
      genre: "Romance, Drama", 
      rating: "9.3", 
      year: "2007",
      cover: require("../../assets/images/one-more-chance.jpeg"),
      comments: "A Filipino classic that always hits you even when you're not heartbroken. This film captures the complexity of relationships, second chances, and the pain of letting go so beautifully. It's a film that makes you reflect on love, forgiveness, and whether some relationships deserve one more chance. "
    },
  };

  const movie = movies[id] || movies[1];

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#ff416c', '#ff4b2b']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.header, { paddingTop: insets.top + 20 }]}
      >
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={24} color="#ffffff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Movie Details</Text>
      </LinearGradient>

      {/* Content */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        
        <View style={styles.posterContainer}>
          <Image 
            source={movie.cover} 
            style={styles.posterImage}
            contentFit="cover"
          />
        </View>


        <Text style={styles.movieTitle}>{movie.title}</Text>


        <View style={styles.ratingContainer}>
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>⭐ {movie.rating}/10</Text>
          </View>
        </View>


        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Ionicons name="film-outline" size={20} color="#ff416c" />
            <Text style={styles.infoLabel}>Genre:</Text>
            <Text style={styles.infoValue}>{movie.genre}</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Ionicons name="calendar-outline" size={20} color="#ff416c" />
            <Text style={styles.infoLabel}>Year Released:</Text>
            <Text style={styles.infoValue}>{movie.year}</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Ionicons name="star-outline" size={20} color="#ff416c" />
            <Text style={styles.infoLabel}>Rating:</Text>
            <Text style={styles.infoValue}>{movie.rating}/10</Text>
          </View>
        </View>


        <View style={styles.commentsCard}>
          <View style={styles.commentsHeader}>
            <Ionicons name="chatbubble-ellipses-outline" size={24} color="#ff416c" />
            <Text style={styles.commentsTitle}>My Comments</Text>
          </View>
          <Text style={styles.commentsText}>{movie.comments}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    letterSpacing: 0.5,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 30,
  },
  posterContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  posterImage: {
    width: 200,
    height: 300,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  movieTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a1a1a',
    textAlign: 'center',
    marginBottom: 15,
  },
  ratingContainer: {
    alignItems: 'center',
    marginBottom: 25,
  },
  ratingBadge: {
    backgroundColor: '#ffd700',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  ratingText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  infoCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    gap: 12,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    minWidth: 120,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1a1a1a',
    flex: 1,
  },
  commentsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  commentsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 15,
  },
  commentsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  commentsText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
    textAlign: 'justify',
  },
});

