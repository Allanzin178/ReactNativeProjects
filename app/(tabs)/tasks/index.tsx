import FokusButton from "@/components/FokusButton";
import { Plus } from "@/components/Icons";
import TaskItem from "@/components/Tasks/task-item";
import { StyleSheet, Text, View } from "react-native";

export default function Tasks() {
    return (
        <View style={styles.container}>
            <View style={styles.wrapper}>
                <Text style={styles.title}>
                    Lista de tarefas:
                </Text>
                <View style={styles.inner}>
                    <TaskItem 
                        completed
                        content="Estudar React"
                    />
                    <TaskItem 
                        completed
                        content="Estudar React"
                    />
                    <TaskItem 
                        completed
                        content="Estudar React"
                    />
                </View>

                <FokusButton 
                    title="Adicionar nova tarefa"
                    icon={<Plus outline/>}
                    outline
                />
            </View>
            
            
        </View>
    )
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
    title: {
        color: '#FFF',
        textAlign: 'center',
        fontSize: 26
    },
    inner: {
        gap: 8
    }
})