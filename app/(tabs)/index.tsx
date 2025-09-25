import FokusButton from "@/components/FokusButton";
import Footer from "@/components/Footer";
import { router } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/images/logo.png")}
        resizeMode="contain"
      />
      <View style={styles.inner}>
        <Text style={styles.title}>
          Otimize sua {'\n'}produtividade,{'\n'}
          <Text style={styles.bold}>
            mergulhe no que {'\n'}importa
          </Text>
        </Text>
        

        <Image source={require('@/assets/images/initial.png')} />

        <FokusButton 
          title="Quero iniciar!"
          onPress={() => router.navigate('/pomodoro')}
          style={{
            button: { width: 300 },
            buttonText: { fontWeight: '600' }
          }}
        />
      </View>

      <Footer/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: '#021123',
    gap: 40
  },
  inner: {
    alignItems: 'center',
    gap: 16
  },
  title: {
    color: '#FFFFFF',
    width: '90%',
    textAlign: 'center',
    margin: 'auto',
    fontSize: 26
  },
  bold: {
    fontWeight: 'bold'
  }
});
