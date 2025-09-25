import { StyleSheet, View } from "react-native";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <View style={styles.container}>
        <View style={styles.wrapper}>
            {children}
        </View>
    </View>
  );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#021123',
        alignItems: 'center'
    },
    wrapper: {
        gap: 30,
        width: '90%',
    },
})