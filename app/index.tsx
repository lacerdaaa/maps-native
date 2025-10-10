import * as Location from "expo-location";
import { useEffect, useState } from "react";
import { ActivityIndicator, Dimensions, StyleSheet } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        console.warn("Permissão de localização negada");
        setLoading(false);
        return;
      }

      const currentLocation = await Location.getCurrentPositionAsync({});
      setLocation(currentLocation);
      setLoading(false);
    })();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={s.container}>
        <ActivityIndicator size="large" color="#007AFF" style={{ flex: 1, justifyContent: "center" }} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.container}>
      <MapView
        style={s.map}
        showsUserLocation
        followsUserLocation
        initialRegion={{
          latitude: location?.coords.latitude || -22.902603,
          longitude: location?.coords.longitude || -47.061679,
          latitudeDelta: 0.04,
          longitudeDelta: 0.03,
        }}
      >
        <Marker
          coordinate={{ latitude: -22.816833, longitude: -47.170336 }}
          title="Campinas, Cambuí"
          description="Escola Técnica Estadual 'Bento Quirino'"
        />
      </MapView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: Dimensions.get("window").width,
    height: Dimensions.get("window").height,
  },
});
