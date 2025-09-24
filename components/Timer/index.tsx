import { StyleSheet, Text } from "react-native"

type timer = {
    totalSeconds: number,
}

const Timer = ({ totalSeconds }: timer) => {
    const date = new Date(totalSeconds * 1000)
    const dateOptions = {minute: '2-digit', second: '2-digit'} as const // https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-types
    
    return (
        <Text style={styles.timer}>
          {date.toLocaleTimeString('pt-BR', dateOptions)}
        </Text>
    )
}

const styles = StyleSheet.create({
    timer: {
        color: '#FFF',
        fontSize: 54,
        fontWeight: 'bold',
        textAlign: 'center'
    },
})

export default Timer