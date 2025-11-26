import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Index() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const movies = [
    { id: 1, title: "Pride & Prejudice", genre: "Romance, Drama", rating: "9.5", year: "2005", cover: require("../assets/images/pride-and-prejudice.jpeg") },
    { id: 2, title: "Julie & Julia", genre: "Comedy, Drama, Biography", rating: "9.2", year: "2009", cover: require("../assets/images/julie-and-julia.jpg") },
    { id: 3, title: "Persuasion", genre: "Romance, Drama", rating: "8.8", year: "2022", cover: require("../assets/images/persuasion.jpg") },
    { id: 4, title: "The Greatest Showman", genre: "Musical, Drama, Biography", rating: "9.0", year: "2017", cover: require("../assets/images/the-greatest-showmman.jpg") },
    { id: 5, title: "One More Chance", genre: "Romance, Drama", rating: "9.3", year: "2007", cover: require("../assets/images/one-more-chance.jpeg") },
  ];

  return (
    <View style={styles.container}>
      {/* Header with Gradient */}
      <LinearGradient
        colors={['#ff416c', '#ff4b2b']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.header, { paddingTop: insets.top + 20 }]}
      >
        <Text style={styles.headerTitle}>Bazoomie</Text>
        <Text style={styles.headerSubtitle}>My Favorite Movies</Text>
      </LinearGradient>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {movies.map((movie) => (
          <TouchableOpacity 
            key={movie.id} 
            style={styles.movieCard}
            activeOpacity={0.8}
            onPress={() => router.push(`/movie/${movie.id}`)}
          >
            <View style={styles.movieCardContent}>
              <View style={styles.movieInfo}>
                <Text style={styles.movieTitle}>{movie.title}</Text>
                <Text style={styles.movieGenre}>{movie.genre}</Text>
                <View style={styles.movieMeta}>
                  <View style={styles.ratingBadge}>
                    <Text style={styles.ratingText}>⭐ {movie.rating}</Text>
                  </View>
                  <Text style={styles.movieYear}>{movie.year}</Text>
                </View>
              </View>
              <View style={styles.moviePoster}>
                <Image 
                  source={movie.cover} 
                  style={styles.posterImage}
                  contentFit="cover"
                />
              </View>
            </View>
          </TouchableOpacity>
        ))}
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
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  headerTitle: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 5,
    letterSpacing: 1,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#ffffff',
    opacity: 0.9,
    fontWeight: '300',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 30,
  },
  movieCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  movieCardContent: {
    flexDirection: 'row',
    padding: 16,
  },
  movieInfo: {
    flex: 1,
    paddingRight: 12,
  },
  movieTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 6,
  },
  movieGenre: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
    fontWeight: '500',
  },
  movieMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  ratingBadge: {
    backgroundColor: '#ffd700',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  movieYear: {
    fontSize: 14,
    color: '#999',
    fontWeight: '500',
  },
  moviePoster: {
    width: 80,
    height: 120,
  },
  posterImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
});
