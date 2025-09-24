import { Pressable, StyleSheet, Text } from "react-native";

type fokusButton = {
  onPress: () => any,
  title: string,
  icon: React.JSX.Element
}

export default function FokusButton({ onPress, title, icon }: fokusButton){
    return (
        <Pressable style={styles.button} onPress={onPress}>
            {icon}
            <Text style={styles.buttonText}>
              {title}
            </Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#B872FF',
    borderRadius: 32,
    padding: 8,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    justifyContent: 'center'
  },
  buttonText: {
    textAlign: 'center',
    fontSize: 18,
    color: '#021123'
  }
})