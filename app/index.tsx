import { useRef, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import ActionButton from '../components/ActionButton';
import FokusButton from '../components/FokusButton';
import { Pause, Play } from '../components/Icons';
import Timer from '../components/Timer';

type pomodoroType = {
  id: string,
  initialValue: number,
  image: any,
  display: string
}

const pomodoro: pomodoroType[] = [
  {
    id: 'focus',
    initialValue: 25 * 60,
    image: require('../assets/images/foco.png'),
    display: 'Foco'
  },
  {
    id: 'short',
    initialValue: 5 * 60,
    image: require('../assets/images/curto.png'),
    display: 'Pausa curta'
  },
  {
    id: 'long',
    initialValue: 15 * 60,
    image: require('../assets/images/longo.png'),
    display: 'Pausa longa'
  },
]

export default function Index() {

  const [timerType, setTimerType] = useState<pomodoroType>(pomodoro[0])
  const [timerRunning, setTimerRunning] = useState<boolean>(false)

  const [seconds, setSeconds] = useState<number>(pomodoro[0].initialValue)

  const timerRef = useRef<number | null>(null)

  function clear(){
    if (timerRef.current){
      clearInterval(timerRef.current)
      timerRef.current = null
      setTimerRunning(false)
    }
  }

  function toggleTimer(){
    if (timerRef.current){
      clear()
      return
    }

    setTimerRunning(true)

    const interval = setInterval(() => {
      setSeconds(oldState => {
        if (oldState === 0){
          clear()
          return timerType.initialValue
        }
        return oldState - 1
      })
    }, 1000)
    timerRef.current = interval
  }

  // 
  function changeTimerType(newTimerType: pomodoroType) {
    setTimerType(newTimerType)
    setSeconds(newTimerType.initialValue)
    clear()
  }


  return (
    <View
      style={styles.container}
    >
      <Image source={timerType.image} style={{width: '80%', maxHeight: 300, resizeMode: 'contain'}} ></Image>
      <View style={styles.actions}>

        <View style={styles.context}>
          {pomodoro.map(p => (
            <ActionButton
              key = {p.id} 
              active = {timerType.id === p.id}
              onPress = {() => changeTimerType(p)}
              display = {p.display}
            />
          ))}
        </View>

        <Timer totalSeconds={seconds}/>

        <FokusButton 
          onPress={toggleTimer} 
          title={timerRunning ? 'Pausar' : 'Começar'}
          icon={timerRunning ? <Pause /> : <Play />}
        />

      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Projeto ficticio e sem fins comerciais.
        </Text>
      </View>
    </View>
  );
}

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: '#021123',
    gap: 40
  },
  actions: {
    padding: 24,
    backgroundColor: '#14448080',
    width: '80%',
    borderRadius: 32,
    borderWidth: 2,
    borderColor: '#144480',
    gap: 32
  },
  context:{
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignContent: 'center',
    alignItems: 'center'
  },
  footer: {
    width: '80%'
  },
  footerText: {
    textAlign: 'center',
    color: '#98A0A8',
    fontSize: 12.5
  }
})