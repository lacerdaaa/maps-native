import { Dimensions, StyleSheet, View } from "react-native";
import MapView, { Marker } from 'react-native-maps';

export default function Index() {
  return (
    <View style={s.container}>
      <MapView style={s.map}
        initialRegion={{
          latitude: -22.902603,
          longitude: -47.061679,
          latitudeDelta: 0.4,
          longitudeDelta: 0.3,
        }}>
        <Marker
          coordinate={{ latitude: -22.816833, longitude: -47.170336 }} title={"Campinas, Cambuí"} description={"Escola Técnica Estadual 'Bento Quirino'"}></Marker>
      </MapView>
    </View>
  );
}


const s = StyleSheet.create({
  container: {
    flex: 1
  },
  map: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  }
})