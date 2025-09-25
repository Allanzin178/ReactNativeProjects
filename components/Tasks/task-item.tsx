import { StyleSheet, Text, View } from "react-native"

interface taskItem {
    completed?: boolean,
    content: string
}

export default function TaskItem({ completed, content }: taskItem) {
    return (
        <View style={styles.card}>
            <Text style={styles.cardText}>
                {content}
            </Text>
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        backgroundColor: '#14448080',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingVertical: 16,
        paddingHorizontal: 18,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: "#144480",
    },
    cardText: {
        color: '#ffffffda',
        fontSize: 16
    }
})