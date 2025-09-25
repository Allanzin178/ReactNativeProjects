import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  ViewStyle,
} from "react-native";

type buttonStyles = {
  button?: StyleProp<ViewStyle>;
  buttonText?: StyleProp<TextStyle>;
};

type fokusButton = {
  onPress?: () => any;
  title: string;
  icon?: React.JSX.Element;
  style?: buttonStyles;
  outline?: boolean;
};

export default function FokusButton({
  onPress,
  title,
  icon,
  style,
  outline,
}: fokusButton) {
  return (
    <Pressable
      style={[styles.button, style?.button, outline && styles.buttonOuline]}
      onPress={onPress}
    >
      {icon}
      <Text
        style={[
          styles.buttonText,
          style?.buttonText,
          outline && styles.buttonTextOutline,
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#B872FF",
    borderRadius: 32,
    padding: 8,
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonOuline: {
    backgroundColor: "#021123",
    borderColor: "#B872FF",
    borderWidth: 2,
  },
  buttonText: {
    textAlign: "center",
    fontSize: 18,
    color: "#021123",
  },
  buttonTextOutline: {
    color: "#B872FF",
  },
});
